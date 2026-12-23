// useAnchorSettle.js — added in this project.
// A link like /page#some-id is scrolled once by the browser, before the page has its final
// height: pictures, math and late components above the target still move it afterwards.
// This hook keeps the target in place: when the address ends with #id, it re-aligns the
// element a few times while the page settles, and stops as soon as the reader scrolls.
//   useAnchorSettle(id, { offset })   offset: distance from the top of the window (default 120)

import { useEffect } from 'react';

const TIMES = [150, 600, 1200, 2200, 3500, 5000, 7000, 9000];

export const settleOn = (id, offset = 120) => {
  if (typeof window === 'undefined' || !id) return () => {};
  let stopped = false;
  const stop = () => { stopped = true; };
  const align = () => {
    if (stopped) return;
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (Math.abs(top - offset) > 4) window.scrollTo({ top: top + window.pageYOffset - offset, behavior: 'auto' });
  };
  const timers = TIMES.map((t) => setTimeout(align, t));
  const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
  events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
  return () => {
    stopped = true;
    timers.forEach(clearTimeout);
    events.forEach((e) => window.removeEventListener(e, stop));
  };
};

export const useAnchorSettle = (id, { offset = 120 } = {}) => {
  useEffect(() => {
    if (typeof window === 'undefined' || !id) return undefined;
    let cleanup = () => {};
    const run = () => {
      cleanup();
      cleanup = decodeURIComponent(window.location.hash.slice(1)) === id ? settleOn(id, offset) : () => {};
    };
    run();
    window.addEventListener('hashchange', run);
    return () => { cleanup(); window.removeEventListener('hashchange', run); };
  }, [id, offset]);
};
