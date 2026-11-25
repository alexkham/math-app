/**
 * progressStore.js: reading and writing learning path progress in the browser.
 * Plain functions, no React. Shape and rules: learning-paths-agent-handoff_v2.md §8.
 *
 * localStorage 'lmc-paths-v1':
 *   {
 *     activePathId: 'probability-foundations' | null,
 *     guideMode: 'open' | 'mini' | null,          // null = not chosen yet, the guide picks by window width
 *     doneSteps: { [stepId]: isoDate },           // GLOBAL: a step done in one path is done in every path
 *     paths: { [pathId]: {
 *       version, started, paused, completed, track: 'core' | 'extended',
 *       currentStepId,
 *       tasks: { [stepId]: { [taskId]: true } },
 *       checkpoints: { [stepId]: [{ score, total, at }] },
 *       lastPosition: { route, at } | null,
 *       lastReview: { route, stepId, title, at } | null,   // the review page taken after a failed checkpoint
 *       events: [{ t, stepId, data, at }],        // last 200
 *       secondsOnPath, days: ['2026-11-22', …]
 *     } }
 *   }
 * sessionStorage 'lmc-paths-came-from': { pathId, pathTitle, stepId, stepNumber, route }
 *
 * Storage can be missing or throw (private mode, blocked cookies). Then everything
 * falls back to a copy kept in memory, which lasts until the page is reloaded.
 *
 *   readStore() / writeStore(store)
 *   emptyStore() / newPathProgress(path, doneSteps)
 *   visibleSteps(path, track)                   steps of the chosen track (extended steps only when chosen)
 *   normalizePathProgress(progress, path, doneSteps)   version migration + current step
 *   firstOpenStepId(steps, doneSteps, fromIndex)
 *   nextTask(step, stepTasks)                   first task of the step that is not done, or null
 *   withEvent(progress, type, stepId, data)     progress with one more event (capped)
 *   dayKey(date)                                '2026-11-22' in local time
 *   readCameFrom() / writeCameFrom(value) / clearCameFrom()
 */

import { PATHS_STORAGE } from './pathsConfig';

let memoryStore = null; // used when localStorage is unavailable
let memoryCameFrom = null;

export function emptyStore() {
  return { activePathId: null, guideMode: null, doneSteps: {}, paths: {} };
}

function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function cleanStore(raw) {
  const store = emptyStore();
  if (!isPlainObject(raw)) return store;
  if (typeof raw.activePathId === 'string') store.activePathId = raw.activePathId;
  if (raw.guideMode === 'open' || raw.guideMode === 'mini') store.guideMode = raw.guideMode;
  if (isPlainObject(raw.doneSteps)) store.doneSteps = raw.doneSteps;
  if (isPlainObject(raw.paths)) store.paths = raw.paths;
  return store;
}

export function readStore() {
  try {
    const text = window.localStorage.getItem(PATHS_STORAGE.progressKey);
    if (text) return cleanStore(JSON.parse(text));
    return memoryStore ? cleanStore(memoryStore) : emptyStore();
  } catch {
    return memoryStore ? cleanStore(memoryStore) : emptyStore();
  }
}

export function writeStore(store) {
  memoryStore = store;
  try {
    window.localStorage.setItem(PATHS_STORAGE.progressKey, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

export function dayKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function visibleSteps(path, track = 'core') {
  if (!path || !Array.isArray(path.steps)) return [];
  if (track === 'extended') return path.steps;
  return path.steps.filter((step) => step.track !== 'extended');
}

/** Id of the first step at or after fromIndex that is not done; the last step when all are done. */
export function firstOpenStepId(steps, doneSteps, fromIndex = 0) {
  if (!steps.length) return null;
  const start = Math.max(0, fromIndex);
  for (let index = start; index < steps.length; index += 1) {
    if (!doneSteps[steps[index].id]) return steps[index].id;
  }
  return steps[steps.length - 1].id;
}

export function isPathComplete(steps, doneSteps) {
  return steps.length > 0 && steps.every((step) => step.optional || !!doneSteps[step.id]);
}

export function newPathProgress(path, doneSteps = {}) {
  const now = new Date().toISOString();
  const steps = visibleSteps(path, 'core');
  return {
    version: path.version,
    started: now,
    paused: false,
    completed: isPathComplete(steps, doneSteps),
    track: 'core',
    currentStepId: firstOpenStepId(steps, doneSteps, 0),
    tasks: {},
    checkpoints: {},
    lastPosition: null,
    lastReview: null,
    events: [],
    secondsOnPath: 0,
    days: [dayKey()],
  };
}

/**
 * Bring stored progress in line with the path data:
 *  - a changed path version drops tasks and checkpoints of steps that no longer exist,
 *  - the current step becomes the first not-done step at or after the stored one.
 * Returns the same object when nothing changed.
 */
export function normalizePathProgress(progress, path, doneSteps = {}) {
  if (!progress || !path) return progress;
  let next = progress;
  const change = (fields) => {
    next = { ...next, ...fields };
  };

  if (!isPlainObject(next.tasks)) change({ tasks: {} });
  if (!isPlainObject(next.checkpoints)) change({ checkpoints: {} });
  if (!Array.isArray(next.events)) change({ events: [] });
  if (!Array.isArray(next.days)) change({ days: [] });
  if (typeof next.secondsOnPath !== 'number') change({ secondsOnPath: 0 });
  if (next.track !== 'core' && next.track !== 'extended') change({ track: 'core' });

  if (next.version !== path.version) {
    const existing = new Set(path.steps.map((step) => step.id));
    const keep = (byStep) => Object.fromEntries(Object.entries(byStep).filter(([stepId]) => existing.has(stepId)));
    change({ version: path.version, tasks: keep(next.tasks), checkpoints: keep(next.checkpoints) });
  }

  const steps = visibleSteps(path, next.track);
  const storedIndex = steps.findIndex((step) => step.id === next.currentStepId);
  const currentStepId = firstOpenStepId(steps, doneSteps, storedIndex === -1 ? 0 : storedIndex);
  if (currentStepId !== next.currentStepId) change({ currentStepId });

  const completed = isPathComplete(steps, doneSteps);
  if (completed !== !!next.completed) change({ completed });
  return next;
}

export function nextTask(step, stepTasks = {}) {
  if (!step || !Array.isArray(step.tasks)) return null;
  return step.tasks.find((task) => !stepTasks[task.id]) || null;
}

export function withEvent(progress, type, stepId = null, data = null) {
  const event = { t: type, stepId, data, at: new Date().toISOString() };
  const events = [...(progress.events || []), event].slice(-PATHS_STORAGE.maxEvents);
  return { ...progress, events };
}

// ---------- came from an overview page ----------

export function readCameFrom() {
  try {
    const text = window.sessionStorage.getItem(PATHS_STORAGE.cameFromKey);
    return text ? JSON.parse(text) : memoryCameFrom;
  } catch {
    return memoryCameFrom;
  }
}

export function writeCameFrom(value) {
  memoryCameFrom = value;
  try {
    window.sessionStorage.setItem(PATHS_STORAGE.cameFromKey, JSON.stringify(value));
  } catch {
    /* kept in memory */
  }
}

export function clearCameFrom() {
  memoryCameFrom = null;
  try {
    window.sessionStorage.removeItem(PATHS_STORAGE.cameFromKey);
  } catch {
    /* nothing to clear */
  }
}
