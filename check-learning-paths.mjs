// check-learning-paths.mjs
//
// Checks the learning path data files in app/api/db/learning-paths/.
// Run: npm run check-paths
//      npm run check-paths -- --base=http://localhost:3000   (also reads section ids from a running site)
//
// Fails on:
//   - duplicate path ids, a path file not imported by index.js
//   - missing required fields, wrong level / tier / kind / track / task type
//   - duplicate step ids or step routes inside a path
//   - a step id used in two paths with different routes
//   - more than 3 tasks, duplicate task ids, a checkpoint task that is not last,
//     a checkpoint task without questions, a task route equal to a step route of the same path
//   - a checkpoint answer out of range, passScore larger than the number of questions
//   - essence longer than 280 characters
//   - a route with no page under pages/
//   - an anchor that the target page does not have
// Warns on:
//   - a route that only matches a dynamic [param] page (not resolved against its data)
//   - an anchor that could not be checked
//
// Where anchors are read from, in this order:
//   1. --base=<url>: the rendered page of a running dev or production server
//   2. the built HTML in .next/server/pages/
//   3. the page source: a live (not commented-out) id: 'anchor' or id="anchor"
// Section ids differ by page type (short data keys on some pages, title slugs on others),
// so 1 and 2 are the reliable sources; 3 is a fallback.

import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(ROOT, 'app/api/db/learning-paths');
const PAGES_DIR = path.join(ROOT, 'pages');
const BUILT_DIR = path.join(ROOT, '.next/server/pages');
const NOT_PATH_FILES = new Set(['index.js', 'writeRuntimeFiles.js']);
const ESSENCE_MAX = 280;
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const TIERS = ['free', 'pro'];
const KINDS = ['lesson', 'checkpoint', 'milestone'];
const TRACKS = ['core', 'extended'];
const TASK_TYPES = ['read', 'tool', 'checkpoint'];

const baseArg = process.argv.find((arg) => arg.startsWith('--base='));
const BASE = baseArg ? baseArg.slice('--base='.length).replace(/\/$/, '') : '';

const errors = [];
const warnings = [];

// ---------- load ----------
async function loadPathFile(file) {
  // The data files are plain ES modules with no imports; a data: URL import works
  // whatever the package "type" is.
  const source = fs.readFileSync(file, 'utf8');
  try {
    const mod = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(source));
    return mod.default;
  } catch (dataUrlError) {
    const mod = await import(pathToFileURL(file).href);
    return mod.default;
  }
}

// ---------- routes ----------
function resolveRoute(route) {
  const parts = route.replace(/^\/|\/$/g, '').split('/');
  const direct = [
    path.join(PAGES_DIR, ...parts, 'index.jsx'),
    path.join(PAGES_DIR, ...parts, 'index.js'),
    path.join(PAGES_DIR, ...parts) + '.jsx',
    path.join(PAGES_DIR, ...parts) + '.js',
  ].find((candidate) => fs.existsSync(candidate));
  if (direct) return { file: direct, dynamic: false };

  const parent = path.join(PAGES_DIR, ...parts.slice(0, -1));
  if (fs.existsSync(parent) && fs.statSync(parent).isDirectory()) {
    const dynamicName = fs.readdirSync(parent).find((name) => /^\[[^\]]+\](\.jsx?)?$/.test(name));
    if (dynamicName) {
      const dynamicPath = path.join(parent, dynamicName);
      const file = fs.statSync(dynamicPath).isDirectory()
        ? ['index.jsx', 'index.js'].map((name) => path.join(dynamicPath, name)).find((candidate) => fs.existsSync(candidate))
        : dynamicPath;
      if (file) return { file, dynamic: true };
    }
  }
  return null;
}

// ---------- anchors ----------
const sectionIdCache = new Map();

function sectionIdsFromHtml(html) {
  const ids = new Set();
  const re = /<section\b[^>]*\bid="([^"]+)"/g;
  let match;
  while ((match = re.exec(html))) ids.add(match[1]);
  return ids;
}

async function renderedSectionIds(route) {
  if (sectionIdCache.has(route)) return sectionIdCache.get(route);
  let ids = null;
  if (BASE) {
    try {
      const response = await fetch(BASE + route);
      if (response.ok) ids = sectionIdsFromHtml(await response.text());
    } catch (fetchError) {
      ids = null;
    }
  }
  if (!ids) {
    const built = path.join(BUILT_DIR, ...route.replace(/^\//, '').split('/')) + '.html';
    if (fs.existsSync(built)) ids = sectionIdsFromHtml(fs.readFileSync(built, 'utf8'));
  }
  sectionIdCache.set(route, ids);
  return ids;
}

function sourceHasAnchor(file, anchor) {
  // Pages keep their old version in a block of // lines: look at live lines only.
  const live = fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('//'))
    .join('\n');
  const escaped = anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\bid\\s*[:=]\\s*\\{?\\s*["'\`]${escaped}["'\`]`).test(live);
}

async function checkAnchor(where, route, anchor, resolved) {
  if (!anchor) return;
  const ids = await renderedSectionIds(route);
  if (ids) {
    if (!ids.has(anchor)) errors.push(`${where}: no section with id "${anchor}" on ${route}`);
    return;
  }
  if (resolved && !resolved.dynamic && sourceHasAnchor(resolved.file, anchor)) return;
  warnings.push(`${where}: could not check anchor "${anchor}" on ${route} (no build and no --base; not found as an id in the page source)`);
}

// ---------- checks ----------
function requireFields(where, object, fields) {
  for (const field of fields) {
    const value = object[field];
    if (value === undefined || value === null || value === '') errors.push(`${where}: missing "${field}"`);
  }
}

function requireOneOf(where, field, value, allowed) {
  if (value !== undefined && !allowed.includes(value)) {
    errors.push(`${where}: "${field}" is "${value}", expected one of ${allowed.join(' | ')}`);
  }
}

async function checkRoute(where, route) {
  if (typeof route !== 'string' || !route.startsWith('/')) {
    errors.push(`${where}: route "${route}" must start with /`);
    return null;
  }
  if (/[?#]/.test(route)) errors.push(`${where}: route "${route}" must not carry a query or a hash`);
  const resolved = resolveRoute(route);
  if (!resolved) errors.push(`${where}: no page under pages/ for ${route}`);
  else if (resolved.dynamic) warnings.push(`${where}: ${route} matches a dynamic page (${path.relative(ROOT, resolved.file)}); the value is not checked against its data`);
  return resolved;
}

async function checkPath(learningPath, fileName) {
  const at = fileName;
  requireFields(at, learningPath, ['id', 'version', 'title', 'subject', 'level', 'tier', 'intent', 'audience', 'description', 'steps']);
  if (typeof learningPath.indexed !== 'boolean') errors.push(`${at}: "indexed" must be true or false`);
  if (learningPath.id && `${learningPath.id}.js` !== fileName) errors.push(`${at}: id "${learningPath.id}" does not match the file name`);
  requireOneOf(at, 'level', learningPath.level, LEVELS);
  requireOneOf(at, 'tier', learningPath.tier, TIERS);
  if (!Array.isArray(learningPath.steps) || learningPath.steps.length === 0) {
    errors.push(`${at}: "steps" must be a non-empty array`);
    return;
  }

  const stepIds = new Set();
  const stepRoutes = new Set();
  for (const step of learningPath.steps) {
    if (stepIds.has(step.id)) errors.push(`${at}: duplicate step id "${step.id}"`);
    stepIds.add(step.id);
    if (stepRoutes.has(step.route)) errors.push(`${at}: route ${step.route} is used by two steps`);
    stepRoutes.add(step.route);
  }

  for (const [index, step] of learningPath.steps.entries()) {
    const where = `${at} step ${index + 1} (${step.id || '?'})`;
    requireFields(where, step, ['id', 'title', 'route', 'minutes', 'kind', 'track', 'essence', 'outcome', 'tasks']);
    requireOneOf(where, 'kind', step.kind, KINDS);
    requireOneOf(where, 'track', step.track, TRACKS);
    if (typeof step.optional !== 'boolean') errors.push(`${where}: "optional" must be true or false`);
    if (typeof step.essence === 'string' && step.essence.length > ESSENCE_MAX) {
      errors.push(`${where}: essence is ${step.essence.length} characters (max ${ESSENCE_MAX})`);
    }
    const resolvedStep = await checkRoute(where, step.route);

    const tasks = Array.isArray(step.tasks) ? step.tasks : [];
    if (tasks.length === 0) errors.push(`${where}: no tasks`);
    if (tasks.length > 3) errors.push(`${where}: ${tasks.length} tasks (max 3)`);
    const taskIds = new Set();
    for (const [taskIndex, task] of tasks.entries()) {
      const taskWhere = `${where} task ${taskIndex + 1}`;
      requireFields(taskWhere, task, ['id', 'label', 'type']);
      requireOneOf(taskWhere, 'type', task.type, TASK_TYPES);
      if (taskIds.has(task.id)) errors.push(`${taskWhere}: duplicate task id "${task.id}"`);
      taskIds.add(task.id);
      if (task.type === 'read') {
        if (!task.anchor) errors.push(`${taskWhere}: a read task needs an anchor`);
        else await checkAnchor(taskWhere, step.route, task.anchor, resolvedStep);
      }
      if (task.type === 'tool') {
        if (!task.route) errors.push(`${taskWhere}: a tool task needs a route`);
        else {
          if (stepRoutes.has(task.route)) errors.push(`${taskWhere}: tool route ${task.route} is also a step route of this path`);
          const resolvedTool = await checkRoute(taskWhere, task.route);
          if (task.anchor) await checkAnchor(taskWhere, task.route, task.anchor, resolvedTool);
        }
      }
      if (task.type === 'checkpoint') {
        if (taskIndex !== tasks.length - 1) errors.push(`${taskWhere}: the checkpoint task must be the last task`);
        if (!step.checkpoint) errors.push(`${taskWhere}: checkpoint task but the step has no "checkpoint"`);
      }
    }

    const checkpoint = step.checkpoint;
    if (checkpoint) {
      if (!tasks.some((task) => task.type === 'checkpoint')) errors.push(`${where}: has "checkpoint" but no checkpoint task`);
      const questions = Array.isArray(checkpoint.questions) ? checkpoint.questions : [];
      if (questions.length === 0) errors.push(`${where}: checkpoint has no questions`);
      if (!(checkpoint.passScore >= 1 && checkpoint.passScore <= questions.length)) {
        errors.push(`${where}: passScore ${checkpoint.passScore} is outside 1..${questions.length}`);
      }
      const questionIds = new Set();
      for (const [questionIndex, question] of questions.entries()) {
        const questionWhere = `${where} question ${questionIndex + 1}`;
        requireFields(questionWhere, question, ['id', 'prompt', 'options', 'explain']);
        if (questionIds.has(question.id)) errors.push(`${questionWhere}: duplicate question id "${question.id}"`);
        questionIds.add(question.id);
        const options = Array.isArray(question.options) ? question.options : [];
        if (options.length < 2 || options.length > 4) errors.push(`${questionWhere}: ${options.length} options (2 to 4)`);
        if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= options.length) {
          errors.push(`${questionWhere}: answer ${question.answer} is out of range`);
        }
      }
      const review = checkpoint.onFail && checkpoint.onFail.review;
      if (!review) errors.push(`${where}: checkpoint has no onFail.review`);
      else {
        const reviewWhere = `${where} review`;
        requireFields(reviewWhere, review, ['title', 'route']);
        if (review.route) {
          if (review.route === step.route) errors.push(`${reviewWhere}: the review points back to the step's own page`);
          const resolvedReview = await checkRoute(reviewWhere, review.route);
          await checkAnchor(reviewWhere, review.route, review.anchor, resolvedReview);
        }
      }
    }
  }
}

// ---------- run ----------
const files = fs.readdirSync(DATA_DIR).filter((name) => name.endsWith('.js') && !NOT_PATH_FILES.has(name));
const registrySource = fs.existsSync(path.join(DATA_DIR, 'index.js')) ? fs.readFileSync(path.join(DATA_DIR, 'index.js'), 'utf8') : '';
const loaded = [];

for (const fileName of files) {
  let learningPath;
  try {
    learningPath = await loadPathFile(path.join(DATA_DIR, fileName));
  } catch (loadError) {
    errors.push(`${fileName}: cannot be loaded: ${loadError.message}`);
    continue;
  }
  if (!learningPath || typeof learningPath !== 'object') {
    errors.push(`${fileName}: no default export`);
    continue;
  }
  const importName = fileName.replace(/\.js$/, '');
  if (!new RegExp(`from\\s+['"]\\./${importName}(\\.js)?['"]`).test(registrySource)) {
    errors.push(`${fileName}: not imported by index.js`);
  }
  loaded.push({ fileName, learningPath });
}

const pathIds = new Map();
for (const { fileName, learningPath } of loaded) {
  if (pathIds.has(learningPath.id)) errors.push(`${fileName}: path id "${learningPath.id}" is also used by ${pathIds.get(learningPath.id)}`);
  pathIds.set(learningPath.id, fileName);
}

for (const { fileName, learningPath } of loaded) await checkPath(learningPath, fileName);

// A step id means the same concept everywhere: same id, same route.
const routeByStepId = new Map();
for (const { fileName, learningPath } of loaded) {
  for (const step of learningPath.steps || []) {
    const seen = routeByStepId.get(step.id);
    if (seen && seen.route !== step.route) {
      errors.push(`${fileName}: step id "${step.id}" points to ${step.route} here and to ${seen.route} in ${seen.fileName}`);
    }
    if (!seen) routeByStepId.set(step.id, { route: step.route, fileName });
  }
}

// differsFrom must name existing paths.
for (const { fileName, learningPath } of loaded) {
  for (const sibling of learningPath.differsFrom || []) {
    if (!pathIds.has(sibling.id)) errors.push(`${fileName}: differsFrom names "${sibling.id}", which is not a path`);
  }
}

const stepCount = loaded.reduce((sum, { learningPath }) => sum + (learningPath.steps || []).length, 0);
console.log(`Learning paths: ${loaded.length} path(s), ${stepCount} step(s). Anchors read from: ${BASE || (fs.existsSync(BUILT_DIR) ? '.next build, else page source' : 'page source')}.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((warning) => console.log('  ' + warning));
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.forEach((error) => console.log('  ' + error));
  process.exit(1);
}
console.log('\nOK');
