'use client';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { navigateToUrl } from '../site-search/navigate';
import { trackPath } from '../site-search/assistantClient';
import { breakpoints } from '@/app/lib/breakpoints';
import { PATHS_SETTINGS } from './pathsConfig';
import {
  emptyStore, readStore, writeStore, newPathProgress, normalizePathProgress, visibleSteps,
  firstOpenStepId, isPathComplete, nextTask as findNextTask, withEvent, dayKey,
  readCameFrom, clearCameFrom,
} from './progressStore';

/**
 * LearningPathProvider: the active learning path, the visitor's progress and every action on it.
 * No UI. Full description: LearningPathProviderDocs.md.
 *
 * Mounted once in pages/_app.js and once in app/layout.js (there with fullPageNavigation,
 * because the App Router cannot client-navigate into Pages Router routes).
 */

const LearningPathContext = createContext(null);

const NOOP = () => {};
const NOOP_CONTEXT = {
  ready: false, activePathId: null, path: null, loading: false, filesMissing: false,
  progress: null, doneSteps: {}, steps: [], currentIndex: -1, currentStep: null, stepTasks: {},
  nextTask: null, viewingIndex: -1, viewingStep: null, situation: 'off', reviewPage: null,
  doneCount: 0, isComplete: false, guideMode: 'mini', viewport: 'wide', checkpointOpen: false, sheetOpen: false,
  invitation: null, pathContext: null, pausedPathIds: [],
  startPath: async () => false, pausePath: NOOP, resumePath: async () => false,
  goToStep: NOOP, returnToPlace: NOOP, completeTask: NOOP, runNextTask: NOOP, finishStep: NOOP,
  recordCheckpoint: () => false, takeReview: NOOP, setTrack: NOOP, setGuideMode: NOOP,
  openCheckpoint: NOOP, closeCheckpoint: NOOP, setSheetOpen: NOOP, logEvent: NOOP, dismissInvitation: NOOP, navigate: NOOP,
};

// Path data is fetched once per page load and kept here.
const pathDataCache = new Map();

async function loadPathData(pathId) {
  if (pathDataCache.has(pathId)) return pathDataCache.get(pathId);
  try {
    const response = await fetch(`${PATHS_SETTINGS.runtimeBase}/${encodeURIComponent(pathId)}.json`);
    if (!response.ok) return null;
    const data = await response.json();
    pathDataCache.set(pathId, data);
    return data;
  } catch {
    return null;
  }
}

function cleanPathname(pathname) {
  const text = String(pathname || '').split('#')[0].split('?')[0];
  return text.length > 1 ? text.replace(/\/+$/, '') : text;
}

function readViewport() {
  if (typeof window === 'undefined') return 'wide';
  if (window.innerWidth < breakpoints.tablet) return 'mobile';
  return window.innerWidth >= PATHS_SETTINGS.pushFromWidth ? 'wide' : 'narrow';
}

export function LearningPathProvider({ children, fullPageNavigation = false }) {
  const router = useRouter();
  const routerPathname = usePathname();

  const [store, setStore] = useState(emptyStore);
  const [ready, setReady] = useState(false);
  const [path, setPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filesMissing, setFilesMissing] = useState(false);
  const [viewport, setViewport] = useState('wide');
  const [checkpointOpen, setCheckpointOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false); // phone only: the guide as a bottom sheet; not stored
  const [invitation, setInvitation] = useState(null);

  const storeRef = useRef(store);
  const pathRef = useRef(null);
  const pendingSecondsRef = useRef(0);
  const situationRef = useRef('off');

  const pathname = cleanPathname(routerPathname || (ready && typeof window !== 'undefined' ? window.location.pathname : ''));

  /** Apply a change to the stored state, keep React and storage in step. */
  const update = useCallback((change) => {
    const next = change(storeRef.current);
    if (!next || next === storeRef.current) return;
    storeRef.current = next;
    setStore(next);
    writeStore(next);
  }, []);

  /** Change the progress of the active path. */
  const updateProgress = useCallback((change) => {
    update((current) => {
      const pathId = current.activePathId;
      const progress = pathId && current.paths[pathId];
      if (!progress) return current;
      const nextProgress = change(progress, current);
      if (!nextProgress || nextProgress === progress) return current;
      return { ...current, paths: { ...current.paths, [pathId]: nextProgress } };
    });
  }, [update]);

  const navigate = useCallback((url) => {
    navigateToUrl(url, { router, currentPath: pathname, fullPageNavigation });
  }, [router, pathname, fullPageNavigation]);

  // ---------- read storage once, follow other tabs ----------
  useEffect(() => {
    const initial = readStore();
    storeRef.current = initial;
    setStore(initial);
    setViewport(readViewport());
    setReady(true);

    const onStorage = (event) => {
      if (event.key !== null && event.key !== undefined && !String(event.key).startsWith('lmc-paths')) return;
      const fresh = readStore();
      storeRef.current = fresh;
      setStore(fresh);
    };
    const onResize = () => setViewport(readViewport());
    window.addEventListener('storage', onStorage);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // ---------- load the data of the active path ----------
  const activePathId = store.activePathId;
  useEffect(() => {
    if (!ready) return undefined;
    if (!activePathId) {
      pathRef.current = null;
      setPath(null);
      setLoading(false);
      return undefined;
    }
    if (pathRef.current && pathRef.current.id === activePathId) return undefined;
    let cancelled = false;
    setLoading(true);
    loadPathData(activePathId).then((data) => {
      if (cancelled) return;
      setLoading(false);
      setFilesMissing(!data);
      pathRef.current = data;
      setPath(data);
      if (!data) return;
      update((current) => {
        const stored = current.paths[activePathId];
        const progress = stored
          ? normalizePathProgress(stored, data, current.doneSteps)
          : newPathProgress(data, current.doneSteps);
        if (progress === stored) return current;
        return { ...current, paths: { ...current.paths, [activePathId]: progress } };
      });
    });
    return () => {
      cancelled = true;
    };
  }, [ready, activePathId, update]);

  // ---------- derived values ----------
  const progress = (activePathId && path && path.id === activePathId && store.paths[activePathId]) || null;
  const doneSteps = store.doneSteps;

  const derived = useMemo(() => {
    if (!progress || !path) {
      return {
        steps: [], currentIndex: -1, currentStep: null, stepTasks: {}, nextTask: null,
        viewingIndex: -1, viewingStep: null, situation: 'off', reviewPage: null, doneCount: 0, isComplete: false,
      };
    }
    const steps = visibleSteps(path, progress.track);
    const currentIndex = Math.max(0, steps.findIndex((step) => step.id === progress.currentStepId));
    const currentStep = steps[currentIndex] || null;
    const stepTasks = (currentStep && progress.tasks[currentStep.id]) || {};
    const viewingIndex = steps.findIndex((step) => step.route === pathname);
    const onTool = !!currentStep && currentStep.tasks.some((task) => task.type === 'tool' && task.route === pathname);
    const review = progress.lastReview;
    const onReviewPage = viewingIndex === -1 && !onTool && !!review && review.route === pathname;

    let situation = 'off';
    if (viewingIndex === currentIndex && viewingIndex !== -1) situation = 'current';
    else if (viewingIndex !== -1) situation = viewingIndex < currentIndex ? 'reviewing' : 'ahead';
    else if (onTool) situation = 'tool';
    else if (onReviewPage) situation = 'reviewing';
    // The hub and the overview pages belong to the feature: no "you left" message there.
    else if (pathname === PATHS_SETTINGS.hubRoute || pathname.startsWith(`${PATHS_SETTINGS.hubRoute}/`)) situation = 'overview';

    return {
      steps,
      currentIndex,
      currentStep,
      stepTasks,
      nextTask: findNextTask(currentStep, stepTasks),
      viewingIndex,
      viewingStep: viewingIndex === -1 ? null : steps[viewingIndex],
      situation,
      reviewPage: onReviewPage ? review : null,
      doneCount: steps.filter((step) => !!doneSteps[step.id]).length,
      isComplete: isPathComplete(steps, doneSteps),
    };
  }, [progress, path, pathname, doneSteps]);

  const { steps, currentIndex, currentStep, situation } = derived;
  situationRef.current = progress ? situation : 'off';

  // ---------- actions ----------
  const startPath = useCallback(async (pathId, options = {}) => {
    const goToPlace = options.navigate !== false;
    const wantedTrack = options.track === 'core' || options.track === 'extended' ? options.track : null;
    const data = await loadPathData(pathId);
    if (!data) {
      setFilesMissing(true);
      return false;
    }
    setFilesMissing(false);
    let isNew = false;
    update((current) => {
      const paths = { ...current.paths };
      const previousId = current.activePathId;
      if (previousId && previousId !== pathId && paths[previousId]) {
        paths[previousId] = { ...paths[previousId], paused: true };
      }
      if (paths[pathId]) {
        const stored = wantedTrack ? { ...paths[pathId], track: wantedTrack } : paths[pathId];
        paths[pathId] = normalizePathProgress({ ...stored, paused: false }, data, current.doneSteps);
      } else {
        isNew = true;
        const fresh = normalizePathProgress({ ...newPathProgress(data, current.doneSteps), track: wantedTrack || 'core' }, data, current.doneSteps);
        paths[pathId] = withEvent(withEvent(fresh, 'start'), 'step-start', fresh.currentStepId);
      }
      return { ...current, activePathId: pathId, paths };
    });
    pathRef.current = data;
    setPath(data);
    setCheckpointOpen(false);
    setInvitation(null);
    clearCameFrom();
    if (isNew) trackPath('path_start', { path_id: pathId });
    if (goToPlace) {
      const stored = storeRef.current.paths[pathId];
      const place = data.steps.find((step) => step.id === stored.currentStepId) || data.steps[0];
      if (place) navigate(place.route);
    }
    return true;
  }, [update, navigate]);

  const pausePath = useCallback(() => {
    update((current) => {
      const pathId = current.activePathId;
      if (!pathId) return current;
      const paths = { ...current.paths };
      if (paths[pathId]) paths[pathId] = { ...paths[pathId], paused: true };
      return { ...current, activePathId: null, paths };
    });
    setCheckpointOpen(false);
  }, [update]);

  const resumePath = useCallback((pathId, options = {}) => {
    const stored = storeRef.current.paths;
    const target = pathId || Object.keys(stored)
      .filter((id) => stored[id] && stored[id].paused)
      .sort((a, b) => String((stored[b].lastPosition || {}).at || stored[b].started).localeCompare(String((stored[a].lastPosition || {}).at || stored[a].started)))[0];
    if (!target) return Promise.resolve(false);
    return startPath(target, options);
  }, [startPath]);

  const goToStep = useCallback((index) => {
    const step = steps[index];
    if (!step) return;
    setCheckpointOpen(false);
    navigate(step.route);
  }, [steps, navigate]);

  const returnToPlace = useCallback(() => {
    if (!currentStep) return;
    const task = derived.nextTask;
    const hash = task && task.type === 'read' && task.anchor ? `#${task.anchor}` : '';
    trackPath('path_return', { path_id: activePathId, step_id: currentStep.id, from: situationRef.current });
    navigate(currentStep.route + hash);
  }, [currentStep, derived.nextTask, activePathId, navigate]);

  const completeTask = useCallback((stepId, taskId) => {
    updateProgress((current) => {
      const stepTasks = current.tasks[stepId] || {};
      if (stepTasks[taskId]) return current;
      const next = { ...current, tasks: { ...current.tasks, [stepId]: { ...stepTasks, [taskId]: true } } };
      return withEvent(next, 'task', stepId, { taskId });
    });
  }, [updateProgress]);

  const finishStep = useCallback(() => {
    const data = pathRef.current;
    if (!data || !currentStep) return;
    const finished = currentStep;
    let nextStepId = finished.id;
    update((current) => {
      const pathId = current.activePathId;
      const stored = pathId && current.paths[pathId];
      if (!stored) return current;
      const now = new Date().toISOString();
      const done = { ...current.doneSteps, [finished.id]: current.doneSteps[finished.id] || now };
      const trackSteps = visibleSteps(data, stored.track);
      const index = trackSteps.findIndex((step) => step.id === finished.id);
      const completed = isPathComplete(trackSteps, done);
      if (index + 1 < trackSteps.length) nextStepId = firstOpenStepId(trackSteps, done, index + 1);
      if (done[nextStepId] && !completed) nextStepId = firstOpenStepId(trackSteps, done, 0);
      let next = withEvent({ ...stored, completed }, 'finish-step', finished.id);
      if (nextStepId !== finished.id) next = withEvent({ ...next, currentStepId: nextStepId }, 'step-start', nextStepId);
      return { ...current, doneSteps: done, paths: { ...current.paths, [pathId]: next } };
    });
    setCheckpointOpen(false);
    trackPath('path_step_finish', { path_id: data.id, step_id: finished.id, step_number: currentIndex + 1 });
    const nextStep = data.steps.find((step) => step.id === nextStepId);
    if (nextStep && nextStep.id !== finished.id) navigate(nextStep.route);
  }, [currentStep, currentIndex, update, navigate]);

  const setGuideMode = useCallback((mode) => {
    if (mode !== 'open' && mode !== 'mini') return;
    update((current) => (current.guideMode === mode ? current : { ...current, guideMode: mode }));
  }, [update]);

  const openCheckpoint = useCallback(() => {
    setCheckpointOpen(true);
    setSheetOpen(true);
    setGuideMode('open');
  }, [setGuideMode]);

  const closeCheckpoint = useCallback(() => setCheckpointOpen(false), []);

  const runNextTask = useCallback(() => {
    if (!currentStep) return null;
    const task = derived.nextTask;
    if (!task) {
      finishStep();
      return null;
    }
    if (task.type === 'checkpoint') {
      openCheckpoint();
      return task;
    }
    completeTask(currentStep.id, task.id);
    if (task.type === 'tool' && task.route) navigate(task.route + (task.anchor ? `#${task.anchor}` : ''));
    else if (task.type === 'read') navigate(currentStep.route + (task.anchor ? `#${task.anchor}` : ''));
    return task;
  }, [currentStep, derived.nextTask, finishStep, openCheckpoint, completeTask, navigate]);

  const recordCheckpoint = useCallback((stepId, score, total) => {
    const data = pathRef.current;
    const step = data && data.steps.find((item) => item.id === stepId);
    if (!step || !step.checkpoint) return false;
    const passed = score >= step.checkpoint.passScore;
    const checkpointTask = step.tasks.find((task) => task.type === 'checkpoint');
    updateProgress((current) => {
      const attempts = [...(current.checkpoints[stepId] || []), { score, total, at: new Date().toISOString() }];
      let next = { ...current, checkpoints: { ...current.checkpoints, [stepId]: attempts } };
      if (passed && checkpointTask) {
        next = { ...next, tasks: { ...next.tasks, [stepId]: { ...(next.tasks[stepId] || {}), [checkpointTask.id]: true } } };
      }
      return withEvent(next, 'checkpoint', stepId, { score, total, passed, attempt: attempts.length });
    });
    trackPath('path_checkpoint', { path_id: data.id, step_id: stepId, score, total, passed });
    return passed;
  }, [updateProgress]);

  const takeReview = useCallback((review) => {
    if (!review || !review.route || !currentStep) return;
    const stepId = currentStep.id;
    updateProgress((current) => withEvent(
      { ...current, lastReview: { route: review.route, stepId, title: review.title || '', at: new Date().toISOString() } },
      'review', stepId, { title: review.title || '', route: review.route },
    ));
    setCheckpointOpen(false);
    navigate(review.route + (review.anchor ? `#${review.anchor}` : ''));
  }, [currentStep, updateProgress, navigate]);

  const setTrack = useCallback((track) => {
    if (track !== 'core' && track !== 'extended') return;
    const data = pathRef.current;
    update((current) => {
      const pathId = current.activePathId;
      const stored = pathId && current.paths[pathId];
      if (!stored || !data || stored.track === track) return current;
      const next = normalizePathProgress({ ...stored, track }, data, current.doneSteps);
      return { ...current, paths: { ...current.paths, [pathId]: next } };
    });
  }, [update]);

  const logEvent = useCallback((type, stepId = null, data = null) => {
    updateProgress((current) => withEvent(current, type, stepId, data));
  }, [updateProgress]);

  const dismissInvitation = useCallback(() => {
    setInvitation(null);
    clearCameFrom();
  }, []);

  // ---------- keep the place, report leaving ----------
  const currentRoute = currentStep ? currentStep.route : '';
  useEffect(() => {
    if (!progress || situation !== 'current' || !currentRoute) return;
    if (progress.lastPosition && progress.lastPosition.route === currentRoute) return;
    updateProgress((current) => ({ ...current, lastPosition: { route: currentRoute, at: new Date().toISOString() } }));
  }, [progress, situation, currentRoute, updateProgress]);

  const hasProgress = !!progress;
  const currentStepId = currentStep ? currentStep.id : '';
  useEffect(() => {
    if (!hasProgress || situation !== 'off' || !pathname) return;
    trackPath('path_off', { path_id: activePathId, step_id: currentStepId });
    // Reported once per time the visitor leaves: the effect only re-runs when the situation changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasProgress, situation]);

  // The checkpoint belongs to the current step: its lesson page or one of its tool pages.
  useEffect(() => {
    if (situation !== 'current' && situation !== 'tool') setCheckpointOpen(false);
  }, [situation, pathname]);

  // On a phone the sheet folds back to the bar on every new page.
  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  // ---------- time on path: only while the tab is visible and the page belongs to the path ----------
  useEffect(() => {
    if (!hasProgress) return undefined;
    const flush = () => {
      const seconds = pendingSecondsRef.current;
      if (seconds <= 0) return;
      pendingSecondsRef.current = 0;
      updateProgress((current) => {
        const today = dayKey();
        const days = current.days.includes(today) ? current.days : [...current.days, today];
        return { ...current, secondsOnPath: (current.secondsOnPath || 0) + seconds, days };
      });
    };
    const tick = window.setInterval(() => {
      if (document.visibilityState !== 'visible' || situationRef.current === 'off') return;
      pendingSecondsRef.current += 1;
      if (pendingSecondsRef.current >= PATHS_SETTINGS.timeFlushSeconds) flush();
    }, 1000);
    const onHide = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', flush);
    return () => {
      window.clearInterval(tick);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [hasProgress, updateProgress]);

  // ---------- arrived from an overview page without an active path ----------
  useEffect(() => {
    if (!ready || !pathname) return;
    if (activePathId) {
      setInvitation(null);
      return;
    }
    const cameFrom = readCameFrom();
    if (cameFrom && cleanPathname(cameFrom.route) === pathname) setInvitation(cameFrom);
    else {
      setInvitation(null);
      // The flag is for the next lesson page only; any other page uses it up.
      if (cameFrom && !pathname.startsWith(PATHS_SETTINGS.hubRoute)) clearCameFrom();
    }
  }, [ready, pathname, activePathId]);

  // ---------- context ----------
  const guideMode = store.guideMode || (viewport === 'wide' ? 'open' : 'mini');
  const pausedPathIds = useMemo(
    () => Object.keys(store.paths).filter((id) => id !== activePathId),
    [store.paths, activePathId],
  );
  // For Ask AI later (handoff §12): which path and step the visitor is on.
  const pathContext = useMemo(
    () => (progress && currentStep
      ? { id: activePathId, stepId: currentStep.id, stepNumber: currentIndex + 1, stepTitle: currentStep.title, essence: currentStep.essence, outcome: currentStep.outcome }
      : null),
    [progress, currentStep, activePathId, currentIndex],
  );

  const value = useMemo(() => ({
    ready, activePathId, path: progress ? path : null, loading, filesMissing,
    progress, doneSteps, ...derived,
    guideMode, viewport, checkpointOpen, sheetOpen, invitation, pathContext, pausedPathIds,
    allProgress: store.paths,
    startPath, pausePath, resumePath, goToStep, returnToPlace, completeTask, runNextTask, finishStep,
    recordCheckpoint, takeReview, setTrack, setGuideMode, openCheckpoint, closeCheckpoint, setSheetOpen,
    logEvent, dismissInvitation, navigate,
  }), [
    ready, activePathId, progress, path, loading, filesMissing, doneSteps, derived,
    guideMode, viewport, checkpointOpen, sheetOpen, invitation, pathContext, pausedPathIds, store.paths,
    startPath, pausePath, resumePath, goToStep, returnToPlace, completeTask, runNextTask, finishStep,
    recordCheckpoint, takeReview, setTrack, setGuideMode, openCheckpoint, closeCheckpoint,
    logEvent, dismissInvitation, navigate,
  ]);

  return <LearningPathContext.Provider value={value}>{children}</LearningPathContext.Provider>;
}

/** Read the learning path context. Outside a provider it returns inert values instead of throwing. */
export function useLearningPath() {
  return useContext(LearningPathContext) || NOOP_CONTEXT;
}

export default LearningPathProvider;
