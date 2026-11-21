// Graph Studio — engine: drawing work in a background thread
//
// The Graph component sends the scene document (plain data) with the
// view and size; this worker compiles it and works out the geometry,
// so a heavy scene does not hold up typing, sliders or scrolling.
//
//   in:  { owner, id, expressions, view, W, H, selectedId, specialPoints }
//   out: { owner, id, geometry }   or   { owner, id, error }

import { compileScene } from './scene.js';
import { computeGeometry } from './geometry.js';

// one compiled scene kept per graph on the page
const cache = new Map();

self.onmessage = e => {
  const { owner, id, expressions, view, W, H, selectedId, specialPoints } = e.data || {};
  try {
    // compiling depends on the rows only: panning reuses it
    const key = JSON.stringify(expressions);
    let c = cache.get(owner);
    if (!c || c.key !== key) { c = { key, compiled: compileScene({ expressions }) }; cache.set(owner, c); }
    const geometry = computeGeometry(c.compiled, view, W, H, { selectedId, specialPoints });
    geometry.stats = { ...geometry.stats, offThread: true };
    self.postMessage({ owner, id, geometry });
  } catch (err) {
    self.postMessage({ owner, id, error: String((err && err.message) || err) });
  }
};
