// Graph Studio — Graph component: where the geometry is worked out
//
// A light scene is worked out at once, on the page. A scene that took
// longer than SLOW_MS there moves to a background thread (a Web Worker,
// engine/geometry.worker.js): while it works, the last picture stays on
// screen, and only the newest answer is drawn. Curves given as
// JavaScript functions (the `curves` prop) cannot be sent to a worker,
// so a graph with them always stays on the page, as does every graph in
// a browser without workers.
//
//   const geometry = useGeometry({ compiled, doc, view, size, selectedId, specialPoints, extraItems, offThread })
//   offThread: 'auto' (default) | 'never' | 'always'

import { useMemo, useEffect, useRef, useState } from 'react';
import { computeGeometry } from '../engine/index.js';

export const SLOW_MS = 12;

let shared = null;          // one worker for every graph on the page
let failed = false;
const listeners = new Map();
let nextId = 1;

function getWorker() {
  if (failed || typeof window === 'undefined' || typeof Worker === 'undefined') return null;
  if (shared) return shared;
  try {
    shared = new Worker(new URL('../engine/geometry.worker.js', import.meta.url), { type: 'module' });
    shared.onmessage = e => { const l = listeners.get(e.data && e.data.owner); if (l) l(e.data); };
    shared.onerror = () => { failed = true; shared = null; for (const l of listeners.values()) l({ error: 'worker failed' }); };
  } catch { failed = true; shared = null; }
  return shared;
}

export function useGeometry({ compiled, doc, view, size, selectedId, specialPoints, extraItems, offThread = 'auto' }) {
  const ready = size.W > 0 && size.H > 0;
  const [slow, setSlow] = useState(false);
  const [workerGeometry, setWorkerGeometry] = useState(null);
  const [workerBroke, setWorkerBroke] = useState(false);
  const owner = useRef(null);
  const latest = useRef(0);

  const canUseWorker = !workerBroke && !extraItems.length && offThread !== 'never' && typeof window !== 'undefined' && typeof Worker !== 'undefined';
  const useWorker = canUseWorker && (offThread === 'always' || slow);

  // on the page
  const pageGeometry = useMemo(
    () => (ready && !useWorker ? computeGeometry(compiled, view, size.W, size.H, { selectedId, specialPoints, extraItems }) : null),
    [ready, useWorker, compiled, view, size, selectedId, specialPoints, extraItems]
  );
  useEffect(() => {
    if (pageGeometry && pageGeometry.stats.ms > SLOW_MS && canUseWorker && offThread === 'auto') setSlow(true);
  }, [pageGeometry, canUseWorker, offThread]);

  // in the background
  useEffect(() => {
    if (owner.current === null) owner.current = 'g' + nextId++;
    const me = owner.current;
    listeners.set(me, msg => {
      if (msg.error) { setWorkerBroke(true); return; }
      if (msg.id === latest.current) setWorkerGeometry(msg.geometry);
    });
    return () => listeners.delete(me);
  }, []);
  useEffect(() => {
    if (!ready || !useWorker) return;
    const w = getWorker();
    if (!w) { setWorkerBroke(true); return; }
    const id = ++latest.current;
    w.postMessage({ owner: owner.current, id, expressions: doc.expressions, view, W: size.W, H: size.H, selectedId, specialPoints });
  }, [ready, useWorker, doc.expressions, view, size, selectedId, specialPoints]);

  if (!useWorker) return pageGeometry;
  // until the first answer arrives, work it out once on the page
  return workerGeometry || (ready ? computeGeometry(compiled, view, size.W, size.H, { selectedId, specialPoints, extraItems }) : null);
}
