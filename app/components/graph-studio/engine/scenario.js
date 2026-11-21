// Graph Studio — engine: a scenario, step by step
//
// A scenario is a scene and an ordered list of steps. Each step changes
// the scene a little and says something about it:
//
//   { title, text,                      what is said
//     show: [ids], hide: [ids],         rows that appear or go
//     rows: { id: 'new text' },         rows that are rewritten
//     set: { h: 2 },                    slider values that jump
//     animate: { h: { from, to, seconds } },   slider values that move
//     view: { cx, cy, ux, uy },         where the graph looks
//     marks: [ … ],                     teaching marks from here on
//     hold: seconds }                   how long the step stays when played
//
// Steps add up: the state at step k is the scene with steps 0 … k
// applied in order. Nothing here assumes the rows are functions, so the
// same steps can carry a proof or a construction.

import { createScene, compileScene } from './scene.js';

const VIEW_SECONDS = 0.8;       // a change of view takes this long
const DEFAULT_HOLD = 4;         // a step stays this long when played, unless it says otherwise

// The state when step `index` has finished: rows, slider values, view, marks.
export function scenarioState(scenario, index) {
  const base = createScene(scenario.scene);
  const steps = scenario.steps || [];
  const last = Math.max(0, Math.min(index, steps.length - 1));
  const text = {}, hidden = {};
  for (const e of base.expressions) { text[e.id] = e.text; hidden[e.id] = !!e.hidden; }
  // the sliders start at the values their rows give
  const values = {};
  const rows = compileScene(base).rows;
  for (const id of Object.keys(rows)) if (rows[id].kind === 'slider') values[rows[id].name] = rows[id].value;
  let view = base.view;
  let marks = scenario.marks || [];
  for (let k = 0; k <= last && k < steps.length; k++) {
    const s = steps[k];
    for (const id of s.show || []) if (id in hidden) hidden[id] = false;
    for (const id of s.hide || []) if (id in hidden) hidden[id] = true;
    for (const id of Object.keys(s.rows || {})) if (id in text) text[id] = s.rows[id];
    Object.assign(values, s.set || {});
    for (const name of Object.keys(s.animate || {})) values[name] = s.animate[name].to;
    if (s.view) view = { ...view, ...s.view };
    if (s.marks) marks = s.marks;
  }
  const expressions = base.expressions.map(e => ({ ...e, text: text[e.id], hidden: hidden[e.id] }));
  return { index: last, step: steps[last] || null, expressions, values, view, marks, base };
}

// How long step `index` runs: its moving parts, and the whole stay when played.
export function scenarioTiming(scenario, index) {
  const steps = scenario.steps || [];
  const s = steps[index];
  if (!s) return { moving: 0, stay: 0 };
  let moving = 0;
  for (const name of Object.keys(s.animate || {})) moving = Math.max(moving, s.animate[name].seconds || 3);
  if (s.view) moving = Math.max(moving, VIEW_SECONDS);
  const hold = s.hold === undefined ? DEFAULT_HOLD : s.hold;
  return { moving, stay: Math.max(moving + 1, hold) };
}

const ease = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// The scene to draw `clock` seconds after arriving at a step.
//   state       scenarioState(scenario, index)
//   from        { values, view } as they were on arrival (the end of the step before)
//   clock       seconds since arrival; Infinity for "the step has finished"
// Returns { scene, values, view }: slider rows carry the values of this moment.
export function scenarioFrame(state, from = {}, clock = Infinity) {
  const step = state.step || {};
  const values = { ...(from.values || {}), ...state.values };
  for (const name of Object.keys(step.animate || {})) {
    const a = step.animate[name];
    const start = a.from !== undefined ? a.from : from.values && from.values[name] !== undefined ? from.values[name] : a.to;
    const t = ease(clock / (a.seconds || 3));
    values[name] = start + (a.to - start) * t;
  }
  let view = state.view;
  if (step.view && from.view && Number.isFinite(clock)) {
    const t = ease(clock / VIEW_SECONDS), a = from.view, b = state.view;
    view = {
      cx: a.cx + (b.cx - a.cx) * t, cy: a.cy + (b.cy - a.cy) * t,
      ux: a.ux * Math.pow(b.ux / a.ux, t), uy: a.uy * Math.pow(b.uy / a.uy, t)      // zooming at a steady rate
    };
  }
  // write the values into the rows that hold them ("h = 2")
  const expressions = state.expressions.map(e => {
    const m = /^\s*([A-Za-z][A-Za-z0-9_]*)\s*=/.exec(e.text || '');
    if (!m || !(m[1] in values) || !Number.isFinite(values[m[1]])) return e;
    return { ...e, text: `${m[1]} = ${Number(values[m[1]].toFixed(6))}` };
  });
  return { scene: { ...state.base, expressions, view }, values, view };
}
