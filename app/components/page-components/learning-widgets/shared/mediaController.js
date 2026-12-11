// mediaController.js
// Lets timestamps drive a video and lets lists follow it. One controller per video.
//
//   const controller = useMediaController();        // in the widget
//   <MediaView media={m} controller={controller} />  // the views report to it
//   controller.seek(125);                            // any timestamp
//   const { time, playing, started } = useMediaTime(controller);   // follow the time
//
// Several views of one video (the inline player, the modal) can be attached. The last one
// attached is active: seek() drives it and the others are paused. When the active one goes
// away (the modal closes), the previous one takes over at the same time, paused.
//
// A view is { seek(seconds, play), pause() }.

import { useEffect, useRef, useState } from 'react';

export const createMediaController = () => {
  const listeners = new Set();
  const views = [];
  let state = { time: 0, playing: false, started: false };

  const emit = () => listeners.forEach((fn) => fn());
  const set = (patch) => {
    state = { ...state, ...patch };
    emit();
  };

  return {
    getState: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    // Views call this as the video plays.
    report(time, playing) {
      if (Math.abs(time - state.time) < 0.2 && playing === state.playing) return;
      set({ time, playing, started: state.started || playing });
    },
    attach(view) {
      const current = views[views.length - 1];
      if (current && current !== view && current.pause) current.pause();
      const i = views.indexOf(view);
      if (i >= 0) views.splice(i, 1);
      views.push(view);
    },
    detach(view) {
      const i = views.indexOf(view);
      if (i < 0) return;
      const wasActive = i === views.length - 1;
      views.splice(i, 1);
      if (wasActive) {
        const next = views[views.length - 1];
        if (next && next.seek) next.seek(state.time, false);
        set({ playing: false });
      }
    },
    // Jump to `seconds` and play. With no view attached yet, only the time is stored.
    seek(seconds) {
      const t = Math.max(0, Number(seconds) || 0);
      set({ time: t, started: true });
      const view = views[views.length - 1];
      if (view && view.seek) view.seek(t, true);
    },
    hasView: () => views.length > 0,
  };
};

// One controller for the life of the component.
export const useMediaController = () => {
  const ref = useRef(null);
  if (!ref.current) ref.current = createMediaController();
  return ref.current;
};

// Re-renders the caller as the time changes. Returns { time, playing, started }.
export const useMediaTime = (controller) => {
  const [snapshot, setSnapshot] = useState(() => (controller ? controller.getState() : { time: 0, playing: false, started: false }));
  useEffect(() => {
    if (!controller) return undefined;
    setSnapshot(controller.getState());
    return controller.subscribe(() => setSnapshot(controller.getState()));
  }, [controller]);
  return snapshot;
};

// Index of the last item whose time is at or before `time`; -1 before the video has started.
export const currentIndex = (times, time, started) => {
  if (!started) return -1;
  let index = -1;
  let best = -Infinity;
  times.forEach((t, i) => {
    if (t !== null && t !== undefined && t <= time + 0.25 && t >= best) {
      best = t;
      index = i;
    }
  });
  return index;
};
