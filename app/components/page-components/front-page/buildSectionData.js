
/**
 * buildSectionData
 *
 * Auto-discovers sections from the filesystem and optionally merges
 * developer-authored custom prose content per section.
 *
 * Usage:
 *   const { sections, sectionData } = await buildSectionData('/algebra', {
 *     customSections: { ... }
 *   });
 *
 * customSections shape (all fields optional unless noted):
 * {
 *   '<sectionId>': {
 *     mode: 'augment' | 'replace' | 'prose-only',  // REQUIRED
 *     body: string,                                // REQUIRED — markdown / HTML string
 *
 *     // augment only:
 *     position: 'before' | 'after',                // default: 'before'
 *
 *     // prose-only only (synthesizes a NEW section that doesn't exist on disk):
 *     title: string,
 *     navIcon: string,                             // e.g. 'subsection', 'formulas'
 *     link: string,                                // optional "learn more" href
 *     linkText: string,
 *     insertAfter: '<sectionId>',                  // place after this auto section
 *     insertBefore: '<sectionId>',                 // OR before this one
 *   }
 * }
 *
 * Modes:
 *   - augment      : auto content + your prose (before or after the grid)
 *   - replace      : your prose replaces the auto grid; header/footer/nav stay
 *   - prose-only   : a brand new narrative section, no auto-pulled content
 *   - (absent)     : default behavior — pure auto-discovery
 *
 * Flattened-URL directories ("[view].jsx-only"):
 *   Some hub directories have no index.jsx and contain only a Next.js
 *   dynamic route file like [view].jsx with a `viewConfig` object
 *   inside. The directory route itself is not a real URL; each
 *   viewConfig entry represents a real view URL of its own (e.g.
 *   /algebra/calculators/equations/linear,
 *   /algebra/calculators/equations/quadratic, ...).
 *
 *   For such directories we DO NOT create one hub card. We expand the
 *   directory into one card per viewConfig entry — each card with its
 *   own title and description pulled from that entry, and an href
 *   pointing to its specific view URL.
 */

import fs from 'fs';
import path from 'path';


/* ================================================================
   CONFIGURATION
   ================================================================ */

const TYPE_MAP = {
  'formulas': 'formulas',
  'definitions': 'definitions',
  'calculators': 'calculators',
  'visual-tools': 'visual-tools',
};

const TYPE_ICONS = {
  'formulas': 'formulas',
  'definitions': 'definitions',
  'calculators': 'calculators',
  'visual-tools': 'visual-tools',
  'subsection': 'subsection',
  'prose-only': 'subsection',
};

// TYPE_ORDER moved here from SectionsContainer so prose-only insertion
// is respected. Component now renders sections in the order received.
const TYPE_ORDER = {
  'visual-tools': 0,
  'formulas': 1,
  'definitions': 2,
  'editorial': 3,
  'standalone': 4,
  'subsection': 5,
  'calculators': 6,
};

function getCamelSlug(parentSlug) {
  return parentSlug.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

/* ================================================================
   FILESYSTEM UTILITIES
   ================================================================ */

function getPagesDir() {
  return path.join(process.cwd(), 'pages');
}

const INDEX_FILES = ['index.js', 'index.jsx', 'index.ts', 'index.tsx'];
const PAGE_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx'];
const DYNAMIC_ROUTE_RE = /^\[.+\]\.(js|jsx|ts|tsx)$/;

function getChildSlugs(parentRoute) {
  const dir = path.join(getPagesDir(), parentRoute);
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir).filter((entry) => {
    if (entry.startsWith('_') || entry.startsWith('[') || entry.startsWith('.')) return false;
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      // Accept a directory if it has a static index page (the usual
      // hub case) OR if it contains a Next.js dynamic route file like
      // [view].jsx. The latter is a flattened-URL hub: the directory
      // itself isn't a URL, but each viewConfig entry inside the
      // dynamic file IS a URL, and we'll expand them into individual
      // cards downstream.
      const inside = fs.readdirSync(full);
      const hasIndex = inside.some(f => INDEX_FILES.includes(f));
      const hasDynamicRoute = inside.some(f => DYNAMIC_ROUTE_RE.test(f));
      return hasIndex || hasDynamicRoute;
    }
    if (stat.isFile()) {
      const ext = path.extname(entry);
      const name = path.basename(entry, ext);
      if (!PAGE_EXTENSIONS.includes(ext)) return false;
      if (name === 'index') return false;
      return true;
    }
    return false;
  }).map((entry) => {
    const full = path.join(dir, entry);
    return fs.statSync(full).isDirectory() ? entry : path.basename(entry, path.extname(entry));
  });
}

function findPageFile(route) {
  const pagesDir = getPagesDir();
  const candidates = [
    path.join(pagesDir, route, 'index.js'),
    path.join(pagesDir, route, 'index.jsx'),
    path.join(pagesDir, route, 'index.ts'),
    path.join(pagesDir, route, 'index.tsx'),
    path.join(pagesDir, route + '.js'),
    path.join(pagesDir, route + '.jsx'),
    path.join(pagesDir, route + '.ts'),
    path.join(pagesDir, route + '.tsx'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}


/* ================================================================
   SEO DATA EXTRACTION
   ================================================================ */

function cleanTitle(rawTitle) {
  if (!rawTitle) return null;
  const pipeIndex = rawTitle.indexOf('|');
  return pipeIndex > 0 ? rawTitle.substring(0, pipeIndex).trim() : rawTitle.trim();
}

/**
 * Strip JS line and block comments without touching string or template
 * literal contents.
 *
 * A naive `\/\/.*$` strip mangles URL-like substrings inside string
 * literals (e.g. `xmlns="http://www.w3.org/2000/svg"`), which broke
 * inline SVG on hub cards. An earlier fix protected literals first and
 * stripped comments after, but then an apostrophe inside a comment
 * ("this file's seoData") opened a fake string and swallowed real
 * code, so the page's hub metadata was lost. The single pass below
 * handles both cases.
 */
function stripComments(source) {
  // One left-to-right pass: whichever starts first, a string literal or
  // a comment, wins. So quotes inside comments (e.g. "this file's") no
  // longer open a fake string, and "//" inside strings is not a comment.
  // '...' and "..." may not cross a line break; a stray apostrophe in
  // JSX text therefore stays a plain character.
  return source.replace(
    /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
    (match, literal) => (literal !== undefined ? literal : '')
  );
}

// Quote-aware string capture: the value runs to the matching closing
// quote, so apostrophes inside "..." or `...` strings no longer cut it.
// unq() drops the backslash from escaped quotes only (\' \" \`);
// every other escape is kept raw, as before.
function unq(value) {
  return value.replace(/\\(['"`])/g, '$1');
}

// Placeholder text left over from page templates — never shown as a title.
const PLACEHOLDER_TITLES = new Set(['name', 'title', 'page title', 'tool section title', 'metadescription', 'description']);
function isPlaceholderTitle(value) {
  return PLACEHOLDER_TITLES.has(String(value).trim().toLowerCase());
}

function decodeEntities(text) {
  return text.replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
}

/**
 * Read the top-level string fields of one object literal in `content`.
 * `startRe` must match up to and including the object's opening "{".
 * Only direct string values are read (nested objects are skipped).
 */
function readObjectFields(content, startRe) {
  const fields = {};
  const m = content.match(startRe);
  if (!m) return fields;
  const open = m.index + m[0].length - 1;
  const close = findClosingBrace(content, open);
  if (close === -1) return fields;
  const body = content.substring(open + 1, close);

  // Walk the body at depth 0 only.
  let depth = 0;
  let top = '';
  let inStr = null;
  let esc = false;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (inStr) {
      if (depth === 0) top += ch;
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; if (depth === 0) top += ch; continue; }
    if (ch === '{' || ch === '[' || ch === '(') { depth++; continue; }
    if (ch === '}' || ch === ']' || ch === ')') { depth--; continue; }
    if (depth === 0) top += ch;
  }

  const re = /(?:^|[,\s{])["']?([A-Za-z_$][\w$]*)["']?\s*:\s*(["'`])((?:\\.|(?!\2)[^\\])*)\2/g;
  let f;
  while ((f = re.exec(top)) !== null) {
    if (!(f[1] in fields)) fields[f[1]] = unq(f[3]);
  }
  return fields;
}

function extractSeoData(filePath) {
  if (!filePath) return {};

  let content;
  try {
    content = fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    return {};
  }

  content = stripComments(content);
  const result = {};

  const titleMatch = content.match(
    /(?:seoData|seo)\s*[:{]\s*[^}]*?title\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){5,200})\1/s
  );
  if (titleMatch) result.title = cleanTitle(unq(titleMatch[2]));

  if (!result.title) {
    const headTitleMatch = content.match(
      /(?:pageTitle|title)\s*[:=]\s*(["'`])((?:\\.|(?!\1)[^\\]){5,200})\1/
    );
    if (headTitleMatch) result.title = cleanTitle(unq(headTitleMatch[2]));
  }

  const descMatch = content.match(
    /(?:description)\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){10,500})\1/
  );
  if (descMatch) result.description = unq(descMatch[2]);

  const hubDescMatch = content.match(
    /hubDescription\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){10,2000})\1/
  );
  if (hubDescMatch) result.hubDescription = unq(hubDescMatch[2]);

  const nameMatch = content.match(
    /(?:name)\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){3,100})\1/
  );
  if (nameMatch) result.name = unq(nameMatch[2]);

  const urlMatch = content.match(
    /(?:url)\s*:\s*["'`](\/[^"'`]{1,200})["'`]/
  );
  if (urlMatch) result.url = urlMatch[1];

  const navIconMatch = content.match(
    /(?:navIcon)\s*:\s*["'`]([^"'`]{1,20})["'`]/
  );
  if (navIconMatch) result.navIcon = navIconMatch[1];

  const imageMatch = content.match(
    /image\s*:\s*["'`](\/[^"'`]{3,200})["'`]/
  );
  if (imageMatch) result.image = imageMatch[1];

  const imageAltMatch = content.match(
    /imageAlt\s*:\s*["'`]([^"'`]{3,200})["'`]/
  );
  if (imageAltMatch) result.imageAlt = imageAltMatch[1];

  const svgMatch = content.match(
    /svg\s*:\s*["'`](<svg[\s\S]*?<\/svg>)["'`]/
  );
  if (svgMatch) result.svg = svgMatch[1];

  const iconMatch = content.match(
    /icon\s*:\s*["'`]([^"'`]{1,20})["'`]/
  );
  if (iconMatch) result.icon = iconMatch[1];

  const introLayoutMatch = content.match(
    /introLayout\s*:\s*["'`](horizontal|vertical)["'`]/
  );
  if (introLayoutMatch) result.introLayout = introLayoutMatch[1];

  const introImagePositionMatch = content.match(
    /introImagePosition\s*:\s*["'`](left|right|top|bottom)["'`]/
  );
  if (introImagePositionMatch) result.introImagePosition = introImagePositionMatch[1];

  if (content.includes('"WebApplication"') || content.includes("'WebApplication'")) {
    result.schemaType = 'WebApplication';
  } else if (content.includes('"LearningResource"') || content.includes("'LearningResource'")) {
    result.schemaType = 'LearningResource';
  }


  // ── Reliable title / description sources ──────────────────────────
  // The loose regexes above take the FIRST `name:` / `description:` in
  // the whole file, which on lesson pages is usually a section heading,
  // a key term or a color. Prefer, in order:
  //   1. the page's `hubMeta` object (hub-only overrides),
  //   2. the page's `seoData` object,
  //   3. the page's <h1> text (name only).
  const hub = readObjectFields(content, /\bhubMeta\s*=\s*\{/);
  const seo = readObjectFields(content, /\bseoData\s*[:=]\s*\{/);
  const h1Match = content.match(/<h1[^>]*>\s*([^<{]+?)\s*<\/h1>/);
  const h1 = h1Match ? decodeEntities(h1Match[1]) : null;

  const reliableName = [hub.name, seo.name, h1].find((v) => v && !isPlaceholderTitle(v));
  if (reliableName) result.name = reliableName;
  else delete result.name;

  const seoTitle = seo.title ? cleanTitle(seo.title) : null;
  if (seoTitle && !isPlaceholderTitle(seoTitle)) result.title = seoTitle;

  const reliableHubDesc = hub.hubDescription || seo.hubDescription;
  if (reliableHubDesc) result.hubDescription = reliableHubDesc;
  if (seo.description && !isPlaceholderTitle(seo.description)) result.description = seo.description;

  for (const key of ['svg', 'image', 'imageAlt', 'icon']) {
    if (hub[key]) result[key] = hub[key];
    else if (seo[key]) result[key] = seo[key];
  }
  return result;
}


/* ================================================================
   DYNAMIC ROUTE VIEW EXTRACTION
   ================================================================ */

/**
 * String-aware brace matching. `source[openIdx]` must be '{'. Returns
 * the index of the matching '}'. Braces inside single-quote,
 * double-quote, and template-literal strings do not count toward the
 * depth. Returns -1 if no match is found.
 */
function findClosingBrace(source, openIdx) {
  let depth = 0;
  let inString = null;
  let escape = false;

  for (let i = openIdx; i < source.length; i++) {
    const ch = source[i];

    if (escape) { escape = false; continue; }

    if (inString) {
      if (ch === '\\') escape = true;
      else if (ch === inString) inString = null;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch;
      continue;
    }

    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }

  return -1;
}

/**
 * Walk the text between the braces of a `viewConfig = { ... }` object
 * and pull out each top-level entry. Returns an array of `{ key,
 * block }` pairs where `block` is the raw text inside that entry's
 * own braces. Entries whose value isn't an object literal are
 * skipped — viewConfig is expected to map each view key to an
 * options object.
 */
function parseViewConfigBody(body) {
  const results = [];
  let i = 0;

  while (i < body.length) {
    while (i < body.length && /[\s,]/.test(body[i])) i++;
    if (i >= body.length) break;

    let key = null;

    if (body[i] === '"' || body[i] === "'" || body[i] === '`') {
      const quote = body[i];
      i++;
      const start = i;
      while (i < body.length && body[i] !== quote) {
        if (body[i] === '\\') i++;
        i++;
      }
      key = body.substring(start, i);
      if (i < body.length) i++;
    } else if (/[a-zA-Z_$]/.test(body[i])) {
      const start = i;
      while (i < body.length && /[\w$]/.test(body[i])) i++;
      key = body.substring(start, i);
    } else {
      break;
    }

    if (!key) break;

    while (i < body.length && /\s/.test(body[i])) i++;
    if (body[i] !== ':') break;
    i++;
    while (i < body.length && /\s/.test(body[i])) i++;

    if (body[i] !== '{') {
      // Non-object value — skip until the next top-level comma so we
      // can continue scanning for the next key.
      let depth = 0;
      let inStr = null;
      let esc = false;
      while (i < body.length) {
        const ch = body[i];
        if (esc) { esc = false; i++; continue; }
        if (inStr) {
          if (ch === '\\') esc = true;
          else if (ch === inStr) inStr = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; i++; continue; }
        if (ch === ',' && depth === 0) break;
        if (ch === '{' || ch === '[' || ch === '(') depth++;
        else if (ch === '}' || ch === ']' || ch === ')') depth--;
        i++;
      }
      continue;
    }

    const blockEnd = findClosingBrace(body, i);
    if (blockEnd === -1) break;

    const block = body.substring(i + 1, blockEnd);
    results.push({ key, block });

    i = blockEnd + 1;
  }

  return results;
}

/**
 * For a directory containing only a dynamic route file (e.g.
 * [view].jsx), extract one record per `viewConfig` entry. Each
 * record has the view's slug plus whichever metadata fields could
 * be pulled from its block.
 *
 * Returns [] if there's no dynamic file or no parseable viewConfig.
 */
function extractViewsFromDynamicRoute(directoryPath) {
  if (!fs.existsSync(directoryPath)) return [];

  let entries;
  try {
    entries = fs.readdirSync(directoryPath);
  } catch (e) {
    return [];
  }

  const dynamicFile = entries.find(f => DYNAMIC_ROUTE_RE.test(f));
  if (!dynamicFile) return [];

  let content;
  try {
    content = fs.readFileSync(path.join(directoryPath, dynamicFile), 'utf-8');
  } catch (e) {
    return [];
  }
  content = stripComments(content);

  const startMatch = content.match(/viewConfig\s*=\s*\{/);
  if (!startMatch) return [];

  const braceStart = startMatch.index + startMatch[0].length - 1;
  const braceEnd = findClosingBrace(content, braceStart);
  if (braceEnd === -1) return [];

  const viewConfigBody = content.substring(braceStart + 1, braceEnd);
  const rawEntries = parseViewConfigBody(viewConfigBody);

  return rawEntries.map(({ key, block }) => {
    const fields = { key };

    const titleMatch = block.match(/title\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){5,500})\1/);
    if (titleMatch) fields.title = cleanTitle(unq(titleMatch[2]));

    const descMatch = block.match(/description\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){10,1000})\1/);
    if (descMatch) fields.description = unq(descMatch[2]);

    const hubDescMatch = block.match(/hubDescription\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){10,2000})\1/);
    if (hubDescMatch) fields.hubDescription = unq(hubDescMatch[2]);

    const nameMatch = block.match(/name\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){3,200})\1/);
    if (nameMatch) fields.name = unq(nameMatch[2]);

    const h1Match = block.match(/h1\s*:\s*(["'`])((?:\\.|(?!\1)[^\\]){3,200})\1/);
    if (h1Match) fields.h1 = unq(h1Match[2]);

    const svgMatch = block.match(/svg\s*:\s*["'`](<svg[\s\S]*?<\/svg>)["'`]/);
    if (svgMatch) fields.svg = svgMatch[1];

    const iconMatch = block.match(/icon\s*:\s*["'`]([^"'`]{1,20})["'`]/);
    if (iconMatch) fields.icon = iconMatch[1];

    const imageMatch = block.match(/image\s*:\s*["'`](\/[^"'`]{3,200})["'`]/);
    if (imageMatch) fields.image = imageMatch[1];

    const imageAltMatch = block.match(/imageAlt\s*:\s*["'`]([^"'`]{3,200})["'`]/);
    if (imageAltMatch) fields.imageAlt = imageAltMatch[1];

    return fields;
  });
}

/**
 * Build card records for a single child directory inside a tool/
 * subsection section. If the directory has a static index page, this
 * returns a one-element array with the hub card. If the directory is
 * a flattened-URL hub (only [view].jsx, no index), this returns one
 * card per viewConfig entry.
 */
function buildChildCards(parentRoute, childSlug) {
  const href = `${parentRoute}/${childSlug}`;
  const filePath = findPageFile(href);

  if (filePath) {
    const seo = extractSeoData(filePath);
    return [{
      title: seo.name || seo.title || slugToTitle(childSlug),
      description: seo.hubDescription || seo.description || null,
      href,
      image: seo.image || null,
      imageAlt: seo.imageAlt || null,
      svg: seo.svg || null,
      icon: seo.icon || null,
    }];
  }

  const childDir = path.join(getPagesDir(), parentRoute, childSlug);
  const views = extractViewsFromDynamicRoute(childDir);

  if (views.length > 0) {
    return views.map((view) => ({
      title: view.name || view.h1 || view.title || slugToTitle(view.key),
      description: view.hubDescription || view.description || null,
      href: `${href}/${view.key}`,
      image: view.image || null,
      imageAlt: view.imageAlt || null,
      svg: view.svg || null,
      icon: view.icon || null,
    }));
  }

  // Degraded fallback: directory was discovered (has a [*].jsx) but
  // no viewConfig pattern matched. Still show one card so the entry
  // is visible — the link will almost certainly 404, but the
  // discoverability is better than silent omission.
  return [{
    title: slugToTitle(childSlug),
    description: null,
    href,
    image: null,
    imageAlt: null,
    svg: null,
  }];
}


/* ================================================================
   SLUG UTILITIES
   ================================================================ */

function slugToTitle(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function classifySlug(slug) {
  return TYPE_MAP[slug] || 'subsection';
}

function getNavIcon(seo, typeOrSlug) {
  if (seo.navIcon) return seo.navIcon;
  return TYPE_ICONS[typeOrSlug] || TYPE_ICONS['subsection'];
}

function extractVisualProps(seo) {
  const props = {};
  if (seo.image) props.image = seo.image;
  if (seo.imageAlt) props.imageAlt = seo.imageAlt;
  if (seo.svg) props.svg = seo.svg;
  if (seo.icon) props.icon = seo.icon;
  if (seo.introLayout) props.introLayout = seo.introLayout;
  if (seo.introImagePosition) props.introImagePosition = seo.introImagePosition;
  return props;
}


/* ================================================================
   TYPE-SPECIFIC PROCESSORS
   ================================================================ */

// Anchor ids on the formulas/definitions child pages are generated from
// item.name via this exact transform (see DefinitionsGlossary.jsx and
// FormulaAccordionWrapper.jsx) — keep them in sync.
function toAnchorId(name) {
  return String(name || '').toLowerCase().replace(/\s+/g, '_');
}

// Formula item anchors come from FormulaTOC.jsx's toId, which also drops
// apostrophes and parentheses — keep in sync with it.
function toFormulaAnchorId(name) {
  return String(name || '').toLowerCase().replace(/['’()]/g, '').replace(/\s+/g, '_');
}

async function processFormulas(parentSlug) {
  // The template literal must be inline in import() — webpack needs the
  // static path prefix to build a module context; a fully dynamic
  // variable path fails to resolve at runtime.
  let formulasList;
  try {
    const mod = await import(`../../../api/db/formulas/${parentSlug}/${getCamelSlug(parentSlug)}Formulas`);
    formulasList = mod.default;
  } catch (e) {
    console.warn(`buildSectionData: could not import formulas module for ${parentSlug}:`, e.message);
    return { categories: [], items: [], totalCount: 0 };
  }
  const categoryMap = {};
  const items = [];
  formulasList.forEach((item) => {
    const catKey = item.category || 'uncategorized';
    const catName = item.categoryName || slugToTitle(catKey);
    if (!categoryMap[catKey]) categoryMap[catKey] = { key: catKey, name: catName, count: 0, anchor: `category_${toAnchorId(catName)}` };
    categoryMap[catKey].count++;
    items.push({
      title: item.title || item.name || '',
      formula: item.formula || item.latex || item.tex || '',
      category: catKey,
      anchor: toFormulaAnchorId(item.name || item.title || ''),
    });
  });
  return { categories: Object.values(categoryMap), items, totalCount: items.length };
}

async function processDefinitions(parentSlug) {
  // Inline template literal for the same webpack-context reason as
  // processFormulas above.
  let defsList;
  try {
    const mod = await import(`../../../api/db/definitions/${parentSlug}/${getCamelSlug(parentSlug)}Definitions`);
    defsList = mod.default;
  } catch (e) {
    console.warn(`buildSectionData: could not import definitions module for ${parentSlug}:`, e.message);
    return { categories: [], items: [], totalCount: 0 };
  }
  const categoryMap = {};
  const items = [];
  defsList.forEach((item) => {
    const catKey = item.category || 'uncategorized';
    const catName = item.categoryName || slugToTitle(catKey);
    if (!categoryMap[catKey]) categoryMap[catKey] = { key: catKey, name: catName, count: 0, anchor: `category_${toAnchorId(catName)}` };
    categoryMap[catKey].count++;
    items.push({
      title: item.title || item.term || item.name || '',
      // Fallback chain: DB schemas differ per section — some carry prose in
      // description/definition, others (e.g. set-theory) put the one-liner
      // in `formula` and the prose in fields.intuition.
      description: item.description || item.definition || item.formula || (item.fields && item.fields.intuition) || '',
      category: catKey,
      anchor: toAnchorId(item.name || item.title || item.term || ''),
    });
  });
  return { categories: Object.values(categoryMap), items, totalCount: items.length };
}

function processToolSection(parentRoute, slug) {
  const toolRoute = `${parentRoute}/${slug}`;
  const childSlugs = getChildSlugs(toolRoute);
  const children = [];
  for (const childSlug of childSlugs) {
    const cards = buildChildCards(toolRoute, childSlug);
    children.push(...cards);
    // Tool pages one level deeper (e.g. /probability/visual-tools/cdf/discrete)
    // are tools in their own right: list them as cards right after their parent.
    if (cards.length === 1) {
      for (const gcSlug of getChildSlugs(cards[0].href)) {
        children.push(...buildChildCards(cards[0].href, gcSlug));
      }
      // A tool with both index.jsx and [view].jsx: each view is its own URL.
      children.push(...viewCardsBesideIndex(cards[0].href));
    }
  }
  return { children };
}

/**
 * Methods leaf pages live in a data file and are served by a dynamic
 * route (e.g. /algebra/equations/methods/[view].jsx), so the filesystem
 * scan cannot see them. If `route` is such a methods hub, return one
 * card per live leaf (an item with both `slug` and `page`).
 */
/**
 * For a directory that has an index page AND a dynamic [view].jsx, return
 * one card per view URL. Titles and descriptions come from the view's
 * viewConfig entry when there is one; otherwise the slugs are read from
 * getStaticPaths and titled from the slug.
 */
function viewCardsBesideIndex(route) {
  const dir = path.join(getPagesDir(), route);
  let entries;
  try { entries = fs.readdirSync(dir); } catch (e) { return []; }
  if (!entries.some((f) => INDEX_FILES.includes(f))) return [];
  const dynamicFile = entries.find((f) => DYNAMIC_ROUTE_RE.test(f));
  if (!dynamicFile) return [];

  const views = extractViewsFromDynamicRoute(dir);
  const byKey = new Map(views.map((v) => [v.key, v]));

  let keys = views.map((v) => v.key);
  try {
    const src = stripComments(fs.readFileSync(path.join(dir, dynamicFile), 'utf-8'));
    const pathsStart = src.indexOf('getStaticPaths');
    if (pathsStart !== -1) {
      const block = src.substring(pathsStart, pathsStart + 4000);
      const re = /params\s*:\s*\{\s*view\s*:\s*(["'`])([\w-]+)\1/g;
      const fromPaths = [];
      let m;
      while ((m = re.exec(block)) !== null) fromPaths.push(m[2]);
      if (fromPaths.length > 0) keys = fromPaths;
    }
  } catch (e) { /* keep viewConfig keys */ }

  return keys.map((key) => {
    const v = byKey.get(key) || {};
    return {
      title: v.name || v.h1 || v.title || slugToTitle(key),
      description: v.hubDescription || v.description || null,
      href: `${route}/${key}`,
      image: v.image || null,
      imageAlt: v.imageAlt || null,
      svg: v.svg || null,
      icon: v.icon || null,
    };
  });
}

async function methodLeafCards(route) {
  const dir = path.join(getPagesDir(), route);
  let entries;
  try { entries = fs.readdirSync(dir); } catch (e) { return []; }
  const dynamicFile = entries.find((f) => DYNAMIC_ROUTE_RE.test(f));
  if (!dynamicFile) return [];

  let source;
  try { source = fs.readFileSync(path.join(dir, dynamicFile), 'utf-8'); } catch (e) { return []; }
  const m = source.match(/calculation-methods\/data\/([\w-]+)\/([\w-]+)\.methods['"]/);
  if (!m) return [];

  let hub;
  try {
    // Inline template literal so webpack can build the module context.
    const mod = await import(`../../calculation-methods/data/${m[1]}/${m[2]}.methods`);
    hub = mod.default;
  } catch (e) {
    console.warn(`buildSectionData: could not import methods data ${m[1]}/${m[2]}:`, e.message);
    return [];
  }
  const base = hub.hubPath || route;
  return (hub.methods || [])
    .filter((item) => item.slug && item.page)
    .map((item) => ({
      title: (item.page && item.page.h1) || item.name,
      description: (item.seo && item.seo.description) || item.description || null,
      href: `${base}/${item.slug}`,
      // Card icon for the hub (methods data field `hubSvg`).
      svg: item.hubSvg || null,
    }));
}

async function processSubsection(parentRoute, slug) {
  const sectionRoute = `${parentRoute}/${slug}`;
  const childSlugs = getChildSlugs(sectionRoute);
  const children = [];

  for (const childSlug of childSlugs) {
    const cards = buildChildCards(sectionRoute, childSlug);
    // If the child resolved to multiple cards (flattened viewConfig
    // expansion), add them all flat — no grandchildren traversal,
    // since the cards already represent the leaf URLs.
    if (cards.length > 1) {
      children.push(...cards);
      continue;
    }

    const card = cards[0];
    // For single-card children, also look for grandchildren that
    // could populate the card's nested `children` list. Grandchildren
    // get the same flattened-expansion treatment via buildChildCards.
    const childHref = card.href;
    const grandchildren = [];
    for (const gcSlug of getChildSlugs(childHref)) {
      for (const gc of buildChildCards(childHref, gcSlug)) {
        grandchildren.push({ title: gc.title, description: gc.description, href: gc.href });
      }
    }
    grandchildren.push(...(await methodLeafCards(childHref)));
    if (grandchildren.length > 0) card.children = grandchildren;
    children.push(card);
  }

  // The section itself may be a methods hub (e.g. /algebra/methods).
  children.push(...(await methodLeafCards(sectionRoute)));

  return { children };
}


/* ================================================================
   CUSTOM SECTIONS MERGE
   ================================================================ */

function validateCustomEntry(id, entry) {
  if (!entry || typeof entry !== 'object') {
    console.warn(`buildSectionData: customSections["${id}"] is not an object — skipped.`);
    return false;
  }
  const validModes = ['augment', 'replace', 'prose-only'];
  if (!validModes.includes(entry.mode)) {
    console.warn(`buildSectionData: customSections["${id}"].mode must be one of ${validModes.join(', ')} — got "${entry.mode}". Skipped.`);
    return false;
  }
  if (typeof entry.body !== 'string' || entry.body.trim().length === 0) {
    console.warn(`buildSectionData: customSections["${id}"].body must be a non-empty string — skipped.`);
    return false;
  }
  return true;
}

function applyCustomSections(sections, sectionData, customSections) {
  if (!customSections || typeof customSections !== 'object') return;

  const autoIds = new Set(sections.map((s) => s.id));

  for (const section of sections) {
    const entry = customSections[section.id];
    if (!entry) continue;
    if (!validateCustomEntry(section.id, entry)) continue;

    if (entry.mode === 'augment') {
      section.custom = {
        mode: 'augment',
        position: entry.position === 'after' ? 'after' : 'before',
        body: entry.body,
      };
    } else if (entry.mode === 'replace') {
      section.custom = {
        mode: 'replace',
        body: entry.body,
      };
    } else if (entry.mode === 'prose-only') {
      console.warn(
        `buildSectionData: customSections["${section.id}"] uses mode "prose-only" but a section with that id already exists from auto-discovery. Use mode "replace" instead — skipped.`
      );
    }
  }

  for (const [id, entry] of Object.entries(customSections)) {
    if (!entry || entry.mode !== 'prose-only') continue;
    if (autoIds.has(id)) continue;
    if (!validateCustomEntry(id, entry)) continue;

    const newSection = {
      id,
      title: entry.title || slugToTitle(id),
      type: 'prose-only',
      navIcon: entry.navIcon || TYPE_ICONS['prose-only'],
      link: entry.link || null,
      linkText: entry.linkText || null,
      custom: {
        mode: 'prose-only',
        body: entry.body,
      },
    };

    let insertIndex = sections.length;
    if (entry.insertAfter) {
      const idx = sections.findIndex((s) => s.id === entry.insertAfter);
      if (idx >= 0) insertIndex = idx + 1;
      else console.warn(`buildSectionData: insertAfter target "${entry.insertAfter}" not found for prose-only section "${id}". Appending at end.`);
    } else if (entry.insertBefore) {
      const idx = sections.findIndex((s) => s.id === entry.insertBefore);
      if (idx >= 0) insertIndex = idx;
      else console.warn(`buildSectionData: insertBefore target "${entry.insertBefore}" not found for prose-only section "${id}". Appending at end.`);
    }
    sections.splice(insertIndex, 0, newSection);
    sectionData[id] = {};
  }
}


/* ================================================================
   MAIN ENTRY POINT
   ================================================================ */

export async function buildSectionData(sectionRoute, options = {}) {
  const { customSections = {} } = options;

  const parentSlug = sectionRoute.replace(/^\//, '').split('/')[0];
  const childSlugs = getChildSlugs(sectionRoute);
  const sections = [];
  const sectionData = {};

  for (const slug of childSlugs) {
    const type = classifySlug(slug);
    const childRoute = `${sectionRoute}/${slug}`;
    const filePath = findPageFile(childRoute);
    const seo = extractSeoData(filePath);
    const visualProps = extractVisualProps(seo);

    if (type === 'formulas') {
      const data = await processFormulas(parentSlug);
      sections.push({ id: slug, title: seo.name || seo.title || slugToTitle(slug), type: 'formulas', link: childRoute, navIcon: getNavIcon(seo, 'formulas'), introContent: seo.hubDescription || seo.description || null, ...visualProps });
      sectionData[slug] = data;
    } else if (type === 'definitions') {
      const data = await processDefinitions(parentSlug);
      sections.push({ id: slug, title: seo.name || seo.title || slugToTitle(slug), type: 'definitions', link: childRoute, navIcon: getNavIcon(seo, 'definitions'), introContent: seo.hubDescription || seo.description || null, ...visualProps });
      sectionData[slug] = data;
    } else if (type === 'calculators') {
      const data = processToolSection(sectionRoute, slug);
      sections.push({ id: slug, title: seo.name || seo.title || slugToTitle(slug), type: 'calculators', link: childRoute, navIcon: getNavIcon(seo, 'calculators'), content: seo.hubDescription || seo.description || null, ...visualProps });
      sectionData[slug] = data;
    } else if (type === 'visual-tools') {
      const data = processToolSection(sectionRoute, slug);
      sections.push({ id: slug, title: seo.name || seo.title || slugToTitle(slug), type: 'visual-tools', link: childRoute, navIcon: getNavIcon(seo, 'visual-tools'), content: seo.hubDescription || seo.description || null, ...visualProps });
      sectionData[slug] = data;
    } else {
      const data = await processSubsection(sectionRoute, slug);
      sections.push({ id: slug, title: seo.name || seo.title || slugToTitle(slug), type: 'subsection', link: childRoute, navIcon: getNavIcon(seo, 'subsection'), content: seo.hubDescription || seo.description || null, ...visualProps });
      sectionData[slug] = data;
    }
  }

  sections.sort((a, b) => (TYPE_ORDER[a.type] ?? 5) - (TYPE_ORDER[b.type] ?? 5));

  applyCustomSections(sections, sectionData, customSections);

  // Learning paths of this subject (2026-11-23). SectionFrontPage shows an entrance link for each;
  // a subject without a path gets none. The key is not a section id, so nothing else reads it.
  const subjectPaths = await learningPathsForSubject(parentSlug);
  if (subjectPaths.length > 0) sectionData.learningPaths = subjectPaths;

  return { sections, sectionData };
}

/** Paths whose `subject` is this section's slug, reduced to what the entrance link shows. */
async function learningPathsForSubject(subject) {
  try {
    const { paths, totalMinutes } = await import('../../../api/db/learning-paths/index');
    return paths
      .filter((learningPath) => learningPath.subject === subject)
      .map((learningPath) => {
        const coreSteps = learningPath.steps.filter((step) => step.track !== 'extended');
        return {
          id: learningPath.id,
          title: learningPath.title,
          intent: learningPath.intent,
          totalMinutes: coreSteps.reduce((sum, step) => sum + (step.minutes || 0), 0) || totalMinutes(learningPath),
          stepIds: coreSteps.map((step) => step.id),
        };
      });
  } catch {
    return [];
  }
}

export default buildSectionData;