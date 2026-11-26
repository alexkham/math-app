// Graph Studio — engine: the calculus tasks of "Calculator with graph"
//
// Seven tasks, each the calculator twin of a calculus visual tool:
//   limit, continuity, averagerate, mvt, concavity, critical, newton.
// computeTask (compute.js) hands them over here.
//
//   calculusTask(task, input, ctx)  →  the same shape computeTask returns
//
// ctx: { f (analysis of input.f), F (its TeX), num, fail, out, GEN }
//
// Limits are read from the values of f on a run of points closing in on c
// (not powers of ten: sin(π/x) is 0 at every one of those). Breaks that the
// analysis does not report (the steps of floor(x), the corner of |x|) are
// found here by halving the stretch where the values, or the slopes, leap.
// Pure JavaScript: no React, no DOM.

import { analyzeFunction, valueAt } from './analysis.js';
import { tx, piTex, intervalTex, domainOf, tidyTex } from './compute-functions.js';

export const CALCULUS_TASKS = [
  { id: 'limit', label: 'Limit', needs: ['f', 'x0'], labels: { x0: 'As x approaches' } },
  { id: 'continuity', label: 'Continuity', needs: ['f', 'x0'], labels: { x0: 'Check at x =' } },
  { id: 'averagerate', label: 'Average rate of change', needs: ['f', 'a', 'b'] },
  { id: 'mvt', label: 'Mean value theorem', needs: ['f', 'a', 'b'] },
  { id: 'concavity', label: 'Inflection points and concavity', needs: ['f'] },
  { id: 'critical', label: 'Critical points', needs: ['f', 'a', 'b'] },
  { id: 'newton', label: "Newton's method", needs: ['f', 'x0', 'k'], labels: { x0: 'Starting guess x₀', k: 'Steps' } }
];

const GRAY = '#94a3b8', BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309';
const inRow = v => { const t = String(Number(v.toPrecision(12))); return v < 0 ? `(${t})` : t; };
const fin = v => typeof v === 'number' && Number.isFinite(v);
const median = list => { const s = list.filter(fin).map(Math.abs).sort((p, q) => p - q); return s.length ? s[Math.floor(s.length / 2)] : 0; };

// ---------- writing numbers ----------
// A number that is really a whole number, a simple fraction, a simple multiple
// of π or e is written exactly; anything else with four decimals.
export function nice(v, tol = 5e-7) {
  const t = tol * Math.max(1, Math.abs(v));
  const r = Math.round(v);
  if (Math.abs(v - r) < t) return { tex: String(Object.is(r, -0) ? 0 : r), value: r, exact: true };
  // (among large numbers a fraction is always near by, so only small ones are matched)
  for (let q = 2; q <= 12 && Math.abs(v) <= 20; q++) {
    const p = Math.round(v * q);
    if (Math.abs(v - p / q) < t) return { tex: `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`, value: p / q, exact: true };
  }
  for (const d of [1, 2, 3, 4, 6]) {
    const k = Math.round((v / Math.PI) * d);
    if (k !== 0 && Math.abs(k) <= 12 && Math.abs(v) <= 20 && Math.abs(v - (k * Math.PI) / d) < t) {
      const a = Math.abs(k), top = a === 1 ? '\\pi' : `${a}\\pi`;
      return { tex: (k < 0 ? '-' : '') + (d === 1 ? top : `\\frac{${top}}{${d}}`), value: (k * Math.PI) / d, exact: true };
    }
  }
  if (Math.abs(v - Math.E) < t) return { tex: 'e', value: Math.E, exact: true };
  const dec = Number(v.toFixed(4));
  return { tex: String(Object.is(dec, -0) ? 0 : dec), value: v, exact: false };
}
// six decimals, for the guesses of Newton's method
const six = v => { const r = Number(v.toFixed(6)); return String(Object.is(r, -0) ? 0 : r); };
// a very small or very large number: 2.1 × 10⁻¹²
function sci(v) {
  if (v === 0) return '0';
  if (Math.abs(v) >= 1e-4 && Math.abs(v) < 1e6) return six(v);
  const [m, e] = v.toExponential(1).split('e');
  return `${m} \\times 10^{${Number(e)}}`;
}

// ---------- one-sided limits ----------
// The values of f on points closing in on c from one side (dir = -1 left, +1 right).
// Returns { kind: 'finite', value } | { kind: 'inf', sign } | { kind: 'undefined' }
//       | { kind: 'none' } (the values keep swinging) | { kind: 'unsettled' } (they drift too slowly to call)
function sideLimit(fn, c, dir, pole) {
  const ys = [];
  let asked = 0;
  for (let k = 0; k <= 27; k++) {
    const h = 0.7310585 * 0.2971 ** k;
    if (h < 1e-13 * Math.abs(c)) break;
    asked++;
    let y;
    try { y = fn(c + dir * h); } catch { y = NaN; }
    if (k >= 4) ys.push(typeof y === 'number' && !Number.isNaN(y) ? y : null);
  }
  const got = ys.filter(y => y !== null);
  if (asked < 8 || got.length < Math.max(4, ys.length / 2)) return { kind: 'undefined' };
  const last = got[got.length - 1];
  const tail = got.slice(-5).map(Math.abs);
  const growing = tail.every((v, i) => i === 0 || v >= tail[i - 1]);
  if (pole || (growing && Math.abs(last) > 1e7) || !Number.isFinite(last)) return { kind: 'inf', sign: last > 0 ? 1 : -1 };
  // settled: two steps in a row that hardly move
  for (let i = 1; i + 1 < got.length; i++) {
    const scale = Math.max(1, Math.abs(got[i]));
    if (Math.abs(got[i] - got[i - 1]) <= 1e-7 * scale && Math.abs(got[i + 1] - got[i]) <= 1e-6 * scale) return { kind: 'finite', value: got[i + 1] };
  }
  // closing in steadily but slowly (√x at 0): the steps shrink by a fixed share, so the end can be worked out
  const end = got.slice(-8), d = [];
  for (let i = 1; i < end.length; i++) d.push(end[i] - end[i - 1]);
  const steady = d.length >= 5 && d.every((v, i) => v !== 0 && (i === 0 || (v * d[i - 1] > 0 && Math.abs(v) <= 0.9 * Math.abs(d[i - 1]))));
  if (steady && Math.abs(d[d.length - 1]) < 1e-3 * Math.max(1, Math.abs(last))) {
    const p = d[d.length - 2], q = d[d.length - 1];
    return { kind: 'finite', value: last - (q * q) / (q - p) };
  }
  const monotone = d.length >= 5 && d.every((v, i) => i === 0 || v * d[i - 1] > 0);
  return { kind: monotone ? 'unsettled' : 'none' };
}

const sideTex = s => (s.kind === 'finite' ? nice(s.value).tex : s.kind === 'inf' ? (s.sign > 0 ? '\\infty' : '-\\infty')
  : s.kind === 'undefined' ? '\\text{not defined on this side}' : s.kind === 'none' ? '\\text{does not exist}' : '\\text{not settled}');

// The whole picture at c: both sides, the value there, and the two-sided limit.
function limitAt(data, c) {
  const pole = data.asymptotes.some(x => Math.abs(x - c) < 1e-7);
  const left = sideLimit(data.fn, c, -1, pole), right = sideLimit(data.fn, c, 1, pole);
  const fc = valueAt(data, c);
  let two;
  const both = left.kind === 'finite' && right.kind === 'finite';
  if (both && Math.abs(left.value - right.value) <= 2e-6 * Math.max(1, Math.abs(left.value))) two = { kind: 'finite', value: nice((left.value + right.value) / 2).value };
  else if (left.kind === 'inf' && right.kind === 'inf' && left.sign === right.sign) two = { kind: 'inf', sign: left.sign };
  else if (left.kind === 'undefined' && right.kind === 'undefined') two = { kind: 'undefined' };
  else if (left.kind === 'undefined') two = { ...right, oneSide: 'right' };
  else if (right.kind === 'undefined') two = { ...left, oneSide: 'left' };
  else two = { kind: 'none' };
  if (left.kind === 'finite') left.value = nice(left.value).value;
  if (right.kind === 'finite') right.value = nice(right.value).value;
  return { left, right, two, fc };
}

// the analysis of f on a window that holds [lo, hi]
function windowFor(text, f, lo, hi) {
  if (lo >= f.xMin && hi <= f.xMax) return f;
  const pad = Math.max(1, (hi - lo) / 2);
  const wide = analyzeFunction(text, { xMin: lo - pad, xMax: hi + pad });
  return wide.error ? f : wide;
}

// ---------- breaks the analysis does not report ----------
// Places in [lo, hi] where g leaps: a stretch whose change dwarfs that of its
// neighbours is halved again and again; a real leap keeps its size, a steep but
// unbroken stretch shrinks to nothing. Returns [{ x, left, right }].
function leapsOf(g, lo, hi, n = 2000) {
  const xs = [], ys = [];
  // (the points sit off the round numbers: a leap at x = 0 must fall between two of them, not on one)
  for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * Math.min(n, Math.max(0, i - 0.382))) / n; let y; try { y = g(x); } catch { y = NaN; } xs.push(x); ys.push(fin(y) ? y : null); }
  const gap = i => (ys[i] === null || ys[i + 1] === null ? null : Math.abs(ys[i + 1] - ys[i]));
  const out = [];
  for (let i = 1; i < n - 1; i++) {
    const here = gap(i), before = gap(i - 1), after = gap(i + 1);
    if (here === null || before === null || after === null) continue;
    if (here <= 8 * ((before + after) / 2) + 1e-7 * Math.max(1, Math.abs(ys[i]))) continue;
    let l = xs[i], r = xs[i + 1], yl = ys[i], yr = ys[i + 1], lost = false;
    for (let t = 0; t < 46 && !lost; t++) {
      const m = (l + r) / 2;
      let ym; try { ym = g(m); } catch { ym = NaN; }
      if (!fin(ym)) { lost = true; break; }
      if (Math.abs(ym - yl) >= Math.abs(yr - ym)) { r = m; yr = ym; } else { l = m; yl = ym; }
    }
    if (lost || Math.abs(yr - yl) < 0.3 * here || Math.abs(yr - yl) > 1e6) continue;
    const x = Number(((l + r) / 2).toFixed(9));
    if (!out.some(o => Math.abs(o.x - x) < 1e-6)) out.push({ x, left: yl, right: yr });
  }
  return out;
}

// Places strictly inside (lo, hi) where f has no slope: a corner (the slope
// leaps) or an upright tangent (the slope grows without bound).
function roughOf(data, lo, hi) {
  const d1 = data.fnPrime, out = [];
  const inside = x => x > lo + 1e-7 && x < hi - 1e-7;
  for (const j of leapsOf(d1, lo, hi)) if (inside(j.x) && valueAt(data, j.x) !== null) out.push({ x: j.x, kind: 'corner', left: j.left, right: j.right });
  // upright tangents: |f'| peaks far above its usual size
  const n = 1000, xs = [], ys = [];
  for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * i) / n; const y = d1(x); xs.push(x); ys.push(Number.isNaN(y) ? null : Math.abs(y)); }
  const usual = median(ys.filter(y => y !== null && Number.isFinite(y)));
  for (let i = 1; i < n; i++) {
    if (ys[i] === null || ys[i - 1] === null || ys[i + 1] === null) continue;
    if (ys[i] < ys[i - 1] || ys[i] < ys[i + 1] || ys[i] <= 10 * (usual + 1e-9)) continue;
    let l = xs[i - 1], r = xs[i + 1];
    for (let t = 0; t < 70; t++) {
      const m1 = l + (r - l) / 3, m2 = r - (r - l) / 3;
      const a = Math.abs(d1(m1)), b = Math.abs(d1(m2));
      if (Number.isNaN(a) || Number.isNaN(b)) break;
      if (a > b) r = m2; else l = m1;
    }
    // the slope of f itself over a very short step on either side (a numeric f' cannot grow that tall)
    const x = Number(((l + r) / 2).toFixed(9)), y = valueAt(data, x), h = 1e-10;
    const tilt = s => { const v = valueAt(data, x + s * h); return y === null || v === null ? 0 : Math.abs((v - y) / h); };
    const top = Math.max(tilt(1), tilt(-1));
    if (top > 1e3 * (usual + 1) && inside(x) && valueAt(data, x) !== null && !data.asymptotes.some(p => Math.abs(p - x) < 1e-6) && !out.some(o => Math.abs(o.x - x) < 1e-6)) out.push({ x, kind: 'upright' });
  }
  return out.sort((p, q) => p.x - q.x);
}

// Zeros of g in (lo, hi) where g touches 0 and keeps its sign.
function touchesOf(g, lo, hi, n = 2000) {
  const xs = [], ys = [];
  for (let i = 0; i <= n; i++) { const x = lo + ((hi - lo) * i) / n; const y = g(x); xs.push(x); ys.push(fin(y) ? y : null); }
  const usual = median(ys.filter(y => y !== null));
  const out = [];
  for (let i = 1; i < n; i++) {
    const a = ys[i - 1], b = ys[i], c = ys[i + 1];
    if (a === null || b === null || c === null) continue;
    if (a * c <= 0 || Math.abs(b) > Math.abs(a) || Math.abs(b) > Math.abs(c) || Math.abs(b) > 1e-3 * (1 + usual)) continue;
    let l = xs[i - 1], r = xs[i + 1];
    for (let t = 0; t < 70; t++) {
      const m1 = l + (r - l) / 3, m2 = r - (r - l) / 3;
      if (Math.abs(g(m1)) < Math.abs(g(m2))) r = m2; else l = m1;
    }
    const x = Number(((l + r) / 2).toFixed(7));
    if (Math.abs(g(x)) < 1e-9 * (1 + usual) && !out.some(o => Math.abs(o - x) < 1e-5)) out.push(Object.is(x, -0) ? 0 : x);
  }
  return out;
}

// Zeros of g in (lo, hi) where g changes sign (a leap across 0 is not one).
function crossingsOf(g, lo, hi, n = 800) {
  const out = [];
  let px = lo, py = g(lo);
  for (let i = 1; i <= n; i++) {
    const x = lo + ((hi - lo) * i) / n, y = g(x);
    if (fin(py) && fin(y)) {
      if (py === 0 && i > 1) out.push(px);
      else if (py * y < 0) {
        let l = px, r = x, yl = py;
        for (let t = 0; t < 60; t++) { const m = (l + r) / 2, ym = g(m); if (!fin(ym)) break; if (yl * ym <= 0) r = m; else { l = m; yl = ym; } }
        const m = (l + r) / 2;
        if (Math.abs(g(m)) < 1e-6 * Math.max(1, Math.abs(py), Math.abs(y))) out.push(m);
      }
    }
    px = x; py = y;
  }
  return out.filter(x => x > lo + 1e-9 && x < hi - 1e-9).map(x => Number(x.toFixed(9)));
}

// What stops f from being continuous on [lo, hi]: the breaks the analysis found and the leaps it did not.
function breaksIn(data, lo, hi) {
  const out = data.singularities.filter(p => p.x >= lo - 1e-9 && p.x <= hi + 1e-9).map(p => ({ x: p.x, kind: p.kind }));
  for (const j of leapsOf(data.fn, lo, hi)) if (!out.some(o => Math.abs(o.x - j.x) < 1e-6)) out.push({ x: j.x, kind: 'jump' });
  return out.sort((p, q) => p.x - q.x);
}
const BREAK_WORD = { pole: 'vertical asymptote', hole: 'hole', jump: 'jump' };

// a line through (x0, y0) with slope m, written y = m x + c
function lineOf(m, x0, y0, num) {
  const c = y0 - m * x0, mr = Number(m.toFixed(4)), cr = Number(c.toFixed(4));
  const mx = mr === 1 ? 'x' : mr === -1 ? '-x' : `${num(mr)}x`;
  return mr === 0 ? num(cr) : cr === 0 ? mx : `${mx} ${cr < 0 ? '-' : '+'} ${num(Math.abs(cr))}`;
}

// ============================================================
export function calculusTask(task, input, ctx) {
  const { f, F, fail, out } = ctx;
  const need = n => Number.isFinite(input[n]);
  // numbers in formulas: a multiple of π is written as one (the reader may type pi/2 into a number box)
  const asPi = v => (fin(v) && Math.abs(v) > 1e-6 ? piTex(v) : null);
  const num = v => asPi(v) || ctx.num(v);
  // the same in plain text, for captions and point labels
  const lab = v => (asPi(v) ? asPi(v).replace(/\\frac\{(.*?)\}\{(.*?)\}/, '$1/$2').replace(/\\pi/g, 'π') : ctx.num(v));

  if (task === 'limit' || task === 'continuity') {
    if (!need('x0')) return fail('Give the point.');
    const c = input.x0, C = num(c);
    const data = windowFor(input.f, f, c - 1, c + 1);
    const L = limitAt(data, c);
    const { left, right, two } = L;
    // right on a vertical asymptote rounding may still give a (huge) number: that is not a value
    const fc = L.fc !== null && Math.abs(L.fc) > 1e12 && data.asymptotes.some(x => Math.abs(x - c) < 1e-7) ? null : L.fc;
    const near = dir => [0.1, 0.01, 0.001].map(h => { const x = c + dir * h, y = valueAt(data, x); return `$f(${num(x)}) = ${y === null ? '\\text{undefined}' : num(y)}$`; }).join(', ');
    const sameAsValue = two.kind === 'finite' && fc !== null && Math.abs(fc - two.value) <= 2e-6 * Math.max(1, Math.abs(fc));

    // the marks are the same for both tasks
    out.marks.push({ type: 'vline', x: c, dashed: true, color: GRAY, width: 1 });
    if (two.kind === 'finite') {
      out.marks.push({ type: 'hline', y: two.value, dashed: true, color: GRAY, width: 1 });
      out.marks.push({ type: 'point', x: c, y: two.value, style: sameAsValue ? 'solid' : undefined, color: AMBER, radius: 5.5, label: `(${lab(c)}, ${lab(two.value)})` });
    } else {
      if (left.kind === 'finite') out.marks.push({ type: 'point', x: c, y: left.value, style: fc !== null && Math.abs(fc - left.value) < 1e-6 ? 'solid' : undefined, color: AMBER, radius: 5.5 });
      if (right.kind === 'finite') out.marks.push({ type: 'point', x: c, y: right.value, style: fc !== null && Math.abs(fc - right.value) < 1e-6 ? 'solid' : undefined, color: AMBER, radius: 5.5 });
    }
    if (fc !== null && !sameAsValue && !(left.kind === 'finite' && Math.abs(fc - left.value) < 1e-6) && !(right.kind === 'finite' && Math.abs(fc - right.value) < 1e-6)) {
      out.marks.push({ type: 'point', x: c, y: fc, style: 'solid', color: NAVY, radius: 5 });
    }

    if (task === 'limit') {
      const twoTex = two.kind === 'finite' ? `= ${nice(two.value).tex}` : two.kind === 'inf' ? `= ${two.sign > 0 ? '\\infty' : '-\\infty'}` : '\\ \\text{does not exist}';
      out.result.push({ label: 'Limit', tex: `\\lim_{x \\to ${C}} f(x) ${two.kind === 'undefined' ? '\\ \\text{does not exist}' : twoTex}${two.oneSide ? ` \\quad (\\text{from the ${two.oneSide} only})` : ''}` });
      out.result.push({ label: 'From the left', tex: left.kind === 'undefined' || left.kind === 'none' || left.kind === 'unsettled' ? sideTex(left) : `\\lim_{x \\to ${C}^-} f(x) = ${sideTex(left)}` });
      out.result.push({ label: 'From the right', tex: right.kind === 'undefined' || right.kind === 'none' || right.kind === 'unsettled' ? sideTex(right) : `\\lim_{x \\to ${C}^+} f(x) = ${sideTex(right)}` });
      out.result.push({ label: 'Value at the point', tex: fc === null ? `f(${C}) \\text{ is not defined}` : `f(${C}) = ${nice(fc).tex}` });
      const endTex = e => (e.direction === 'converge' ? nice(e.value, 2e-4).tex : e.direction === 'diverge+' ? '\\infty' : e.direction === 'diverge-' ? '-\\infty' : null);
      const far = [[f.endLeft, '-\\infty'], [f.endRight, '\\infty']].map(([e, to]) => (e.direction === 'undefined' ? null : `\\lim_{x \\to ${to}} f(x) ${endTex(e) === null ? '\\text{ does not exist}' : `= ${endTex(e)}`}`)).filter(Boolean);
      if (far.length) out.result.push({ label: 'Far out', tex: far.join(', \\quad ') });

      out.steps.push(`A limit asks what $f(x) = ${F}$ gets close to as $x$ gets close to $${C}$, without ever using $x = ${C}$ itself.`);
      if (left.kind !== 'undefined') out.steps.push(`From the left: ${near(-1)}. ${left.kind === 'finite' ? `The values close in on $${sideTex(left)}$.` : left.kind === 'inf' ? `The values grow without bound, towards $${sideTex(left)}$.` : left.kind === 'none' ? 'The values keep swinging and close in on nothing.' : 'The values keep drifting; no number could be read off.'}`);
      else out.steps.push('From the left $f$ has no values, so there is nothing to approach.');
      if (right.kind !== 'undefined') out.steps.push(`From the right: ${near(1)}. ${right.kind === 'finite' ? `The values close in on $${sideTex(right)}$.` : right.kind === 'inf' ? `The values grow without bound, towards $${sideTex(right)}$.` : right.kind === 'none' ? 'The values keep swinging and close in on nothing.' : 'The values keep drifting; no number could be read off.'}`);
      else out.steps.push('From the right $f$ has no values, so there is nothing to approach.');
      if (two.oneSide) out.steps.push(`$f$ lives on one side of $${C}$ only, so the limit is the one from the ${two.oneSide}.`);
      else if (two.kind === 'finite') out.steps.push(`Both sides agree, so the limit **exists** and equals $${nice(two.value).tex}$.`);
      else if (two.kind === 'inf') out.steps.push(`Both sides run off the same way. We write $\\lim f(x) = ${two.sign > 0 ? '\\infty' : '-\\infty'}$, which says how the limit fails to be a number: there is a vertical asymptote at $x = ${C}$.`);
      else if (left.kind === 'finite' && right.kind === 'finite') out.steps.push(`The two sides close in on different numbers, so the two-sided limit **does not exist** (a jump of $${num(Math.abs(right.value - left.value))}$).`);
      else if (two.kind !== 'undefined') out.steps.push('The two sides do not agree on one number, so the two-sided limit **does not exist**.');
      if (two.kind === 'finite' && !two.oneSide) {
        out.steps.push(fc === null ? `Putting $x = ${C}$ into the formula gives no value (a form such as $0/0$), yet the limit exists: the graph has a **hole** at $(${C},\\ ${nice(two.value).tex})$.`
          : sameAsValue ? `Here $f(${C}) = ${nice(fc).tex}$ too, so the limit can be found by simply substituting.`
          : `$f(${C}) = ${nice(fc).tex}$ is a different number; the limit does not care about the value at the point.`);
      }
    } else {
      const checks = [fc !== null, two.kind === 'finite', sameAsValue];
      let verdict, why;
      if (two.kind === 'undefined') { verdict = fc === null ? `\\text{not defined at or around } x = ${C}` : '\\text{an isolated point}'; why = `$f$ has no values on either side of $${C}$, so continuity cannot be asked there.`; }
      else if (two.oneSide && two.kind === 'finite' && sameAsValue) { verdict = `\\text{continuous from the ${two.oneSide}}`; why = `$${C}$ is an end of the domain. From the ${two.oneSide} the values close in on $f(${C}) = ${nice(fc).tex}$, which is all that can be asked at an end point.`; }
      else if (checks[0] && checks[1] && checks[2]) { verdict = '\\text{continuous}'; why = `All three conditions hold: the graph passes through $(${C},\\ ${nice(fc).tex})$ without a break.`; }
      else if (two.kind === 'finite') { verdict = '\\text{removable discontinuity (a hole)}'; why = fc === null ? `The limit exists but $f(${C})$ does not: a single point is missing. Defining $f(${C}) = ${nice(two.value).tex}$ would mend it.` : `The limit exists but differs from $f(${C})$. Changing that one value to $${nice(two.value).tex}$ would mend it.`; }
      else if (left.kind === 'inf' || right.kind === 'inf') { verdict = '\\text{infinite discontinuity}'; why = `The values grow without bound beside $x = ${C}$: a vertical asymptote. No choice of $f(${C})$ can mend it.`; }
      else if (left.kind === 'finite' && right.kind === 'finite') { verdict = `\\text{jump discontinuity (jump of } ${num(Math.abs(right.value - left.value))}\\text{)}`; why = `The left side closes in on $${sideTex(left)}$ and the right side on $${sideTex(right)}$. The limit does not exist, so no choice of $f(${C})$ can mend it.`; }
      else { verdict = '\\text{discontinuous (the values do not settle)}'; why = `Beside $x = ${C}$ the values do not close in on any number, so the limit does not exist.`; }
      out.result.push({ label: `At x = ${lab(c)}`, tex: verdict });
      const breaks = breaksIn(f, f.xMin, f.xMax);
      const P = f.domainParts;
      // each break named from its own two sides; the ones nearest to 0 when there are many
      const nearest = breaks.slice().sort((p, q) => Math.abs(p.x) - Math.abs(q.x)).slice(0, 8).sort((p, q) => p.x - q.x);
      if (!P.family) for (const b of nearest) {
        const at = limitAt(f, b.x);
        b.kind = at.left.kind === 'inf' || at.right.kind === 'inf' ? 'pole' : at.two.kind === 'finite' ? 'hole' : at.left.kind === 'finite' && at.right.kind === 'finite' ? 'jump' : 'swing';
      }
      const groups = ['pole', 'hole', 'jump', 'swing'].map(k => [k, nearest.filter(b => b.kind === k)]).filter(([, l]) => l.length);
      const many = { pole: 'vertical asymptotes', hole: 'holes', jump: 'jumps', swing: 'the values do not settle' };
      out.result.push({ label: 'Breaks between −10 and 10', tex: !breaks.length ? '\\text{none}' : P.family ? `x = ${P.family.replace(/π/g, '\\pi ').replace(/−/g, '-')},\\ k \\in \\mathbb{Z} \\ \\text{(vertical asymptotes)}`
        : groups.map(([k, l]) => `x = ${l.map(b => tx(b.x)).join(',\\ ')}${breaks.length > nearest.length ? ',\\ \\ldots' : ''} \\ \\text{(${l.length > 1 || k === 'swing' ? many[k] : BREAK_WORD[k]})}`).join(',\\quad ') });
      out.result.push({ label: 'Domain', tex: domainOf(f).tex });
      const mark = ok => (ok ? '**yes**' : '**no**');
      out.steps.push(`$f(x) = ${F}$ is continuous at $x = ${C}$ when three things hold together.`,
        `- $f(${C})$ is defined: ${mark(checks[0])}${fc !== null ? `, $f(${C}) = ${nice(fc).tex}$` : ''}.`,
        `- $\\lim_{x \\to ${C}} f(x)$ exists: ${mark(checks[1])}${left.kind !== 'undefined' ? `; from the left $${sideTex(left)}$` : ''}${right.kind !== 'undefined' ? `, from the right $${sideTex(right)}$` : ''}.`,
        `- The two are equal: ${mark(checks[2])}.`,
        why);
      if (breaks.length) out.steps.push(`Elsewhere between $-10$ and $10$, $f$ is continuous at every point of its domain except the break${breaks.length > 1 ? 's' : ''} listed above.`);
      else out.steps.push('Between $-10$ and $10$ no break was found: $f$ is continuous at every point of its domain there.');
      for (const b of breaks) if (b.kind === 'pole' && Math.abs(b.x - c) > 1e-7) out.marks.push({ type: 'vline', x: b.x, dashed: true, color: '#DC2626', width: 1 });
    }
  } else if (task === 'averagerate' || task === 'mvt') {
    if (!need('a') || !need('b')) return fail('Give the two ends a and b.');
    if (input.a === input.b) return fail('The two ends must be different numbers.');
    const a = task === 'mvt' ? Math.min(input.a, input.b) : input.a, b = task === 'mvt' ? Math.max(input.a, input.b) : input.b;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const data = windowFor(input.f, f, lo, hi);
    const fa = valueAt(data, a), fb = valueAt(data, b);
    if (fa === null) return fail(`f is not defined at x = ${num(a)}.`);
    if (fb === null) return fail(`f is not defined at x = ${num(b)}.`);
    // (a slope that is a whole number or a simple fraction up to rounding is taken as that)
    const raw = (fb - fa) / (b - a), s = nice(raw, 1e-10).exact ? nice(raw, 1e-10).value : raw;
    // a number with at most four decimals is written as a decimal (2.5, not 5/2); 1/3 stays a fraction
    const short = v => (Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6 ? ctx.num(v) : nice(v).tex);
    const S = short(s), line = lineOf(s, a, fa, ctx.num);
    const br = v => (v < 0 ? `(${num(v)})` : num(v));
    const quotient = `\\frac{f(${num(b)}) - f(${num(a)})}{${num(b)} - ${br(a)}} = \\frac{${num(fb)} - ${br(fa)}}{${num(b - a)}} = ${S}`;
    out.rows.push({ id: 'gen-s', text: `y = ${inRow(fa)} + ${inRow(s)} (x - ${inRow(a)})`, color: AMBER, width: 2, label: 'secant', tex: `\\text{secant: } y = ${line}` });
    out.marks.push({ type: 'point', x: a, y: fa, style: 'solid', color: NAVY, radius: 5, label: `(${lab(a)}, ${lab(fa)})` });
    out.marks.push({ type: 'point', x: b, y: fb, style: 'solid', color: NAVY, radius: 5, label: `(${lab(b)}, ${lab(fb)})` });

    if (task === 'averagerate') {
      out.result.push({ label: 'Average rate of change', tex: quotient });
      out.result.push({ label: 'Change in x and in f', tex: `\\Delta x = ${num(b - a)}, \\qquad \\Delta y = ${num(fb - fa)}` });
      out.result.push({ label: 'Secant line', tex: `y = ${line}` });
      out.steps.push(`The two points: $f(${num(a)}) = ${num(fa)}$ and $f(${num(b)}) = ${num(fb)}$.`,
        `The change in the output is $\\Delta y = ${num(fb)} - ${br(fa)} = ${num(fb - fa)}$; the change in the input is $\\Delta x = ${num(b)} - ${br(a)} = ${num(b - a)}$.`,
        `Their ratio is the average rate of change: $\\dfrac{\\Delta y}{\\Delta x} = ${S}$. It is the slope of the amber secant line through the two points.`,
        s === 0 ? 'A rate of $0$ means $f$ ends at the height where it started, whatever it did in between.' : `On average, $f$ ${s > 0 ? 'rises' : 'falls'} by $${num(Math.abs(s))}$ for every unit that $x$ grows between $${num(lo)}$ and $${num(hi)}$.`);
      const ma = data.fnPrime(a), mb = data.fnPrime(b);
      if (fin(ma) && fin(mb)) out.steps.push(`The curve's own slope changes along the way: $f'(${num(a)}) = ${num(ma)}$ and $f'(${num(b)}) = ${num(mb)}$. The average rate smooths all of that into one number.`);
      const brk = breaksIn(data, lo, hi).filter(p => p.x > lo && p.x < hi);
      if (brk.length) out.steps.push(`Note: $f$ has a break at $x = ${tx(brk[0].x)}$, between the two ends. The number above is still the slope of the secant, but it no longer describes a steady trend.`);
    } else {
      const brk = breaksIn(data, a, b);
      const gaps = data.domainParts.segments.length > 1 || data.domainParts.segments.some(sg => (Number.isFinite(sg.from) && sg.from > a) || (Number.isFinite(sg.to) && sg.to < b));
      const rough = brk.length || gaps ? [] : roughOf(data, a, b);
      const e = x => data.fnPrime(x) - s;
      let spread = 0;
      for (let i = 1; i < 200; i++) { const v = e(a + ((b - a) * i) / 200); if (fin(v)) spread = Math.max(spread, Math.abs(v)); }
      const line0 = spread < 1e-9 * Math.max(1, Math.abs(s));
      const cs = line0 ? [] : [...crossingsOf(e, a, b), ...touchesOf(e, a, b)].filter((x, i, l) => l.findIndex(o => Math.abs(o - x) < 1e-6) === i).sort((p, q) => p - q);
      const applies = !brk.length && !gaps && !rough.length;
      out.result.push({ label: 'Slope of the secant', tex: quotient });
      out.result.push({ label: `Points c where f'(c) = ${lab(s)}`, tex: line0 ? `\\text{every } c \\text{ in } (${num(a)},\\ ${num(b)})` : cs.length ? cs.slice(0, 8).map(c => `c = ${asPi(c) || short(c)}`).join(',\\quad ') + (cs.length > 8 ? ',\\ \\ldots' : '') : '\\text{none}' });
      out.result.push({ label: 'Does the theorem apply?', tex: applies ? '\\text{yes}'
        : brk.length ? `\\text{no: not continuous at } x = ${tx(brk[0].x)}`
        : gaps ? `\\text{no: not defined on all of } [${num(a)},\\ ${num(b)}]`
        : `\\text{no: not differentiable at } x = ${tx(rough[0].x)}` });
      out.steps.push(`The Mean Value Theorem: if $f$ is continuous on $[${num(a)},\\ ${num(b)}]$ and differentiable on $(${num(a)},\\ ${num(b)})$, then at some point $c$ in between the tangent is parallel to the secant, $f'(c) = \\dfrac{f(b) - f(a)}{b - a}$.`,
        `The secant: $f(${num(a)}) = ${num(fa)}$, $f(${num(b)}) = ${num(fb)}$, so its slope is $${S}$.`);
      if (applies) out.steps.push(`$f(x) = ${F}$ has no break and no corner on the interval, so the theorem **applies**: at least one such $c$ must exist.`);
      else if (brk.length) out.steps.push(`$f$ is **not continuous** at $x = ${tx(brk[0].x)}$ (${BREAK_WORD[brk[0].kind] || 'a break'}), so the theorem promises nothing here.`);
      else if (gaps) out.steps.push('$f$ is **not defined** on the whole interval, so the theorem promises nothing here.');
      else out.steps.push(`$f$ is **not differentiable** at $x = ${tx(rough[0].x)}$ (${rough[0].kind === 'corner' ? `a corner: the slope leaps from $${num(rough[0].left)}$ to $${num(rough[0].right)}$` : 'the tangent stands upright there'}), so the theorem promises nothing here.`);
      if (line0) out.steps.push('The graph is a straight line on this interval: its slope equals the secant slope everywhere, so every $c$ works.');
      else if (cs.length) {
        if (data.derivTex) out.steps.push(`Solve $f'(c) = ${S}$ with $f'(x) = ${data.derivTex}$, for $c$ between $${num(a)}$ and $${num(b)}$.`);
        out.steps.push(`${cs.length === 1 ? 'One point' : `${cs.length} points`} found: ${cs.slice(0, 8).map(c => `$c = ${num(c)}$`).join(', ')}. The dashed tangent${cs.length > 1 ? 's' : ''} there ${cs.length > 1 ? 'are' : 'is'} parallel to the secant.${applies ? '' : ' The theorem did not promise this; it happens anyway.'}`);
      } else out.steps.push(applies ? 'No such point could be found numerically.' : `No point of the interval has slope $${S}$. This does not contradict the theorem, because its conditions are not met.`);
      cs.slice(0, 3).forEach((c, i) => {
        const yc = valueAt(data, c);
        if (yc === null) return;
        out.rows.push({ id: `gen-c${i}`, text: `y = ${inRow(yc)} + ${inRow(s)} (x - ${inRow(c)})`, color: NAVY, width: 1.5, dashed: true, label: 'tangent', tex: `\\text{tangent at } c = ${num(c)}` });
        out.marks.push({ type: 'point', x: c, y: yc, style: 'solid', color: AMBER, radius: 5, label: `c = ${lab(c)}` });
      });
      out.marks.push({ type: 'vline', x: a, dashed: true, color: GRAY, width: 1 }, { type: 'vline', x: b, dashed: true, color: GRAY, width: 1 });
    }
  } else if (task === 'concavity') {
    const d2 = f.fnDoublePrime;
    const wave = !!(f.period && f.period.periodic);
    // f'' as the engine differentiates it can be clumsy; the tidied form is used when it is the same function
    let d2Tex = f.deriv2Tex;
    if (f.deriv2Str && f.deriv2Str !== 'numeric only') { const own = analyzeFunction(f.deriv2Str); const t = own.error ? null : tidyTex(f.deriv2Str, own, true); if (t && (!d2Tex || t.length < d2Tex.length)) d2Tex = t; }
    if (d2Tex && (d2Tex.length > 90 || /cdot 1(?!\d)/.test(d2Tex))) d2Tex = null;
    const cuts = [...f.singularities.map(p => p.x), ...f.domainParts.segments.flatMap(sg => [sg.from, sg.to]).filter(v => Number.isFinite(v))];
    // an inflection point: f is defined there and f'' has opposite signs on its two sides
    const real = f.inflections.filter(p => {
      const l = d2(p.x - 0.02), r = d2(p.x + 0.02);
      return valueAt(f, p.x) !== null && fin(l) && fin(r) && l * r < 0 && Math.min(Math.abs(l), Math.abs(r)) > 1e-7;
    });
    const stops = [f.xMin, ...[...real.map(p => p.x), ...cuts].filter(x => x > f.xMin && x < f.xMax).sort((p, q) => p - q), f.xMax].filter((x, i, l) => i === 0 || x - l[i - 1] > 1e-9);
    const spans = [];
    for (let i = 0; i + 1 < stops.length; i++) {
      const from = stops[i], to = stops[i + 1];
      const at = [0.17, 0.5, 0.83].map(t => from + (to - from) * t).filter(x => valueAt(f, x) !== null && fin(d2(x)));
      const vs = at.map(d2);
      if (!vs.length) continue;
      // the point shown in the account: a plain one near the finite end (the middle otherwise), unless f'' is
      // all but 0 there; then the trial point where the bending is strongest, so the number is not a rounded 0
      const strongest = at.reduce((best, x) => (Math.abs(d2(x)) > Math.abs(d2(best)) ? x : best), at[0]);
      const openL = from <= f.xMin, openR = to >= f.xMax;
      const plain = openL && openR ? 1 : openL ? to - 1 : openR ? from + 1 : (from + to) / 2;
      const usable = plain > from && plain < to && valueAt(f, plain) !== null && fin(d2(plain)) && Math.abs(d2(plain)) >= 0.01 * Math.abs(d2(strongest)) && Math.abs(d2(plain)) >= 0.001;
      const show = usable ? plain : strongest;
      const up = vs.filter(v => v > 1e-9).length, down = vs.filter(v => v < -1e-9).length;
      const kind = up > down ? 'up' : down > up ? 'down' : 'flat';
      const last = spans[spans.length - 1];
      if (last && last.kind === kind && Math.abs(last.to - from) < 1e-9 && !cuts.some(x => Math.abs(x - from) < 1e-9)) last.to = to;
      else spans.push({ from, to, kind, show });
    }
    const edge = (v, low) => (!wave && ((low && v <= f.xMin) || (!low && v >= f.xMax)) ? (low ? -Infinity : Infinity) : v);
    const setTex = kind => {
      const list = spans.filter(sp => sp.kind === kind && !(wave && (sp.from <= f.xMin || sp.to >= f.xMax)));
      if (!list.length) return '\\text{nowhere}';
      const near = list.slice().sort((p, q) => Math.abs((p.from + p.to) / 2) - Math.abs((q.from + q.to) / 2)).slice(0, wave ? 4 : 5).sort((p, q) => p.from - q.from);
      return near.map(sp => intervalTex(edge(sp.from, true), edge(sp.to, false), false, false)).join(' \\cup ') + (wave || list.length > near.length ? ' \\cup \\ldots' : '');
    };
    const shownPts = real.slice().sort((p, q) => Math.abs(p.x) - Math.abs(q.x)).slice(0, 6).sort((p, q) => p.x - q.x);
    out.result.push({ label: real.length === 1 ? 'Inflection point' : 'Inflection points', tex: real.length ? shownPts.map(p => `(${tx(p.x)},\\ ${tx(valueAt(f, p.x))})`).join(',\\quad ') + (real.length > shownPts.length ? ',\\ \\ldots' : '') : '\\text{none}' });
    out.result.push({ label: 'Concave up on', tex: setTex('up') });
    out.result.push({ label: 'Concave down on', tex: setTex('down') });
    if (d2Tex) out.result.push({ label: 'Second derivative', tex: `f''(x) = ${d2Tex}` });
    out.steps.push(`Concavity is read from the second derivative of $f(x) = ${F}$${d2Tex ? `: $f''(x) = ${d2Tex}$` : ''}. Where $f'' > 0$ the graph bends upward like a cup (blue band); where $f'' < 0$ it bends downward like a cap (amber band).`);
    for (const sp of spans.slice().sort((p, q) => Math.abs((p.from + p.to) / 2) - Math.abs((q.from + q.to) / 2)).slice(0, 5).sort((p, q) => p.from - q.from)) {
      const m = Number(sp.show.toFixed(2)), v = d2(m);
      out.steps.push(`On $${intervalTex(edge(sp.from, true), edge(sp.to, false), false, false)}$: $f''(${num(m)}) = ${num(v)}$, so $f$ is ${sp.kind === 'up' ? '**concave up**' : sp.kind === 'down' ? '**concave down**' : '**straight** (no bending)'}.`);
    }
    if (real.length) out.steps.push(`The bending changes side at ${shownPts.map(p => `$x = ${tx(p.x)}$`).join(', ')}${real.length > shownPts.length ? ' and so on' : ''}: ${real.length === 1 ? 'an inflection point' : 'inflection points'}, marked on the curve.`);
    else out.steps.push('The bending never changes side on a point of the graph: no inflection point.');
    const flatZeros = touchesOf(d2, f.xMin, f.xMax).filter(x => valueAt(f, x) !== null && !real.some(p => Math.abs(p.x - x) < 1e-4));
    if (flatZeros.length && flatZeros.length <= 3) out.steps.push(`At $x = ${flatZeros.map(tx).join(', ')}$, $f'' = 0$ but keeps its sign on both sides. That is **not** an inflection point: $f'' = 0$ alone is not enough.`);
    for (const x of cuts) if (spans.some(sp => Math.abs(sp.to - x) < 1e-9 && spans.some(o => Math.abs(o.from - x) < 1e-9 && o.kind !== sp.kind))) { out.steps.push(`The bending also differs on the two sides of $x = ${tx(x)}$, but $f$ has a break there, so it is not an inflection point.`); break; }
    if (wave) out.steps.push('The pattern repeats without end; the lists show what lies nearest to $0$.');
    else out.steps.push('Checked on $-10 \\leq x \\leq 10$.');
    for (const sp of spans) if (sp.kind !== 'flat') out.marks.push({ type: 'xBand', from: sp.from, to: sp.to, color: sp.kind === 'up' ? BLUE : AMBER, opacity: sp.kind === 'up' ? 0.07 : 0.09 });
    for (const p of real) out.marks.push({ type: 'point', x: p.x, y: valueAt(f, p.x), style: 'solid', color: NAVY, radius: 5, label: shownPts.includes(p) ? `(${lab(p.x)}, ${lab(valueAt(f, p.x))})` : null });
  } else if (task === 'critical') {
    if (!need('a') || !need('b')) return fail('Give the two ends a and b.');
    if (input.a === input.b) return fail('The two ends must be different numbers.');
    const a = Math.min(input.a, input.b), b = Math.max(input.a, input.b);
    const data = windowFor(input.f, f, a, b);
    const d1 = data.fnPrime, d2 = data.fnDoublePrime;
    const inside = x => x > a + 1e-9 && x < b - 1e-9;
    const rough = roughOf(data, a, b);
    const pts = data.extrema.filter(e => inside(e.x)).map(e => ({ x: e.x, kind: e.kind }));
    for (const x of touchesOf(d1, a, b)) if (inside(x) && valueAt(data, x) !== null && !pts.some(p => Math.abs(p.x - x) < 1e-5)) pts.push({ x, kind: 'level' });
    for (const r of rough) {
      const same = pts.find(p => Math.abs(p.x - r.x) < 1e-5);
      if (same) same.rough = r.kind; else pts.push({ x: r.x, kind: 'none', rough: r.kind });
    }
    pts.sort((p, q) => p.x - q.x);
    for (const p of pts) p.y = valueAt(data, p.x);
    const many = pts.length > 8;
    const shownPts = many ? pts.slice().sort((p, q) => Math.abs(p.x - (a + b) / 2) - Math.abs(q.x - (a + b) / 2)).slice(0, 8).sort((p, q) => p.x - q.x) : pts;
    const more = many ? ',\\ \\ldots' : '';
    const fOf = x => (tx(x).includes('\\frac') ? `f\\left(${tx(x)}\\right)` : `f(${tx(x)})`);
    const list = kind => { const l = shownPts.filter(p => p.kind === kind); return l.length ? l.map(p => `${fOf(p.x)} = ${tx(p.y)}`).join(',\\quad ') + more : '\\text{none}'; };
    out.result.push({ label: pts.length === 1 ? 'Critical point' : 'Critical points', tex: pts.length ? shownPts.map(p => `x = ${tx(p.x)}`).join(',\\quad ') + more : `\\text{none between } ${num(a)} \\text{ and } ${num(b)}` });
    out.result.push({ label: 'Local maxima', tex: list('max') });
    out.result.push({ label: 'Local minima', tex: list('min') });
    const fa = valueAt(data, a), fb = valueAt(data, b);
    const brk = breaksIn(data, a, b);
    const closed = fa !== null && fb !== null && !brk.length && !(data.domainParts.segments.length > 1);
    if (closed) {
      const cands = [{ x: a, y: fa }, ...pts.filter(p => p.y !== null).map(p => ({ x: p.x, y: p.y })), { x: b, y: fb }];
      const top = Math.max(...cands.map(c => c.y)), low = Math.min(...cands.map(c => c.y));
      const at = v => cands.filter(c => Math.abs(c.y - v) <= 1e-9 * Math.max(1, Math.abs(v))).slice(0, 4).map(c => `x = ${tx(c.x)}`).join(',\\ ');
      out.result.push({ label: `Highest value on [${lab(a)}, ${lab(b)}]`, tex: `${tx(top)} \\quad \\text{at } ${at(top)}` });
      out.result.push({ label: `Lowest value on [${lab(a)}, ${lab(b)}]`, tex: `${tx(low)} \\quad \\text{at } ${at(low)}` });
    }
    out.steps.push(`A critical point of $f(x) = ${F}$ is a point of its domain where $f'(x) = 0$ or $f'$ does not exist. ${data.derivTex ? `Here $f'(x) = ${data.derivTex}$.` : ''}`);
    if (!pts.length) out.steps.push(`Between $${num(a)}$ and $${num(b)}$ the derivative is never $0$ and never missing: no critical point, so $f$ only rises or only falls on each unbroken stretch.`);
    for (const p of shownPts) {
      const v2 = d2(p.x), l = d1(p.x - 1e-3), r = d1(p.x + 1e-3);
      const sgn = v => (v > 0 ? 'positive' : 'negative');
      const X = tx(p.x);
      if (p.rough) out.steps.push(`At $x = ${X}$, $f'$ does not exist (${p.rough === 'corner' ? 'a corner' : 'an upright tangent'}). $f'$ is ${sgn(l)} on the left and ${sgn(r)} on the right: ${p.kind === 'max' ? 'a **local maximum**' : p.kind === 'min' ? 'a **local minimum**' : 'no change of direction, so **neither**'}.`);
      else if (p.kind === 'level') out.steps.push(`At $x = ${X}$, $f' = 0$ but $f'$ is ${sgn(l)} on both sides: the graph levels off and carries on. **Neither** a maximum nor a minimum.`);
      else if (fin(v2) && Math.abs(v2) > 1e-6) out.steps.push(`At $x = ${X}$, $f' = 0$ and $f''(${X}) = ${num(v2)}$ is ${sgn(v2)}: the graph bends ${v2 > 0 ? 'upward, a **local minimum**' : 'downward, a **local maximum**'}, $f(${X}) = ${tx(p.y)}$.`);
      else out.steps.push(`At $x = ${X}$, $f' = 0$ and the second derivative test says nothing ($f'' = 0$). $f'$ goes from ${sgn(l)} to ${sgn(r)}: a **local ${p.kind === 'max' ? 'maximum' : 'minimum'}**, $f(${X}) = ${tx(p.y)}$.`);
    }
    if (closed) out.steps.push(`$f$ is continuous on the closed interval $[${num(a)},\\ ${num(b)}]$, so it reaches a highest and a lowest value there. Compare $f$ at the two ends, $f(${num(a)}) = ${tx(fa)}$ and $f(${num(b)}) = ${tx(fb)}$, with $f$ at the critical points; the largest and the smallest of these are the answers.`);
    else out.steps.push(brk.length ? `$f$ has a break at $x = ${tx(brk[0].x)}$ inside the interval, so a highest or lowest value is not guaranteed and none is given.` : 'An end of the interval lies outside the domain of $f$, so a highest or lowest value is not guaranteed and none is given.');
    out.marks.push({ type: 'xBand', from: a, to: b, color: BLUE, opacity: 0.06 });
    for (const p of pts) if (p.y !== null) out.marks.push({ type: 'point', x: p.x, y: p.y, style: p.kind === 'max' || p.kind === 'min' ? 'solid' : undefined, color: p.kind === 'max' ? AMBER : NAVY, radius: 5, label: !shownPts.includes(p) ? null : p.kind === 'max' ? 'max' : p.kind === 'min' ? 'min' : 'neither' });
    if (fa !== null) out.marks.push({ type: 'point', x: a, y: fa, color: BLUE, radius: 4 });
    if (fb !== null) out.marks.push({ type: 'point', x: b, y: fb, color: BLUE, radius: 4 });
  } else if (task === 'newton') {
    if (!need('x0')) return fail('Give the starting guess.');
    const n = Math.round(input.k);
    if (!Number.isFinite(input.k) || n < 1 || n > 10) return fail('Give the number of steps, from 1 to 10.');
    const xs = [input.x0];
    let stop = null;
    for (let i = 0; i < n; i++) {
      const x = xs[i], y = valueAt(f, x), m = f.fnPrime(x);
      if (y === null) { stop = { at: i, why: 'undefined' }; break; }
      if (y === 0) { stop = { at: i, why: 'exact' }; break; }
      if (!fin(m) || Math.abs(m) < 1e-12) { stop = { at: i, why: 'flat' }; break; }
      const next = x - y / m;
      if (!fin(next) || Math.abs(next) > 1e8) { stop = { at: i, why: 'far' }; break; }
      xs.push(next);
    }
    const done = xs.length - 1, xn = xs[done], yn = valueAt(f, xn);
    const settled = yn !== null && Math.abs(yn) < 1e-9 * Math.max(1, Math.abs(xn)) && (done === 0 || Math.abs(xn - xs[done - 1]) < 1e-5 * Math.max(1, Math.abs(xn)));
    const failed = stop && stop.why !== 'exact';
    // each of the last three guesses further from a root than the one before
    const size = xs.slice(-4).map(x => { const y = valueAt(f, x); return y === null ? NaN : Math.abs(y); });
    const away = !settled && !failed && size.length === 4 && size.every((v, i) => i === 0 || v > size[i - 1]);
    out.result.push({ label: `After ${done} step${done === 1 ? '' : 's'}`, tex: `x_{${done}} ${done === 0 || (settled && Number.isInteger(xn)) ? '=' : '\\approx'} ${six(xn)}` });
    out.result.push({ label: 'How close to a root', tex: yn === null ? `f(x_{${done}}) \\text{ is not defined}` : `f(x_{${done}}) ${yn === 0 ? '=' : '\\approx'} ${sci(yn)}` });
    out.result.push({ label: 'Verdict', tex: stop && stop.why === 'flat' ? `\\text{stopped: the tangent at } x_{${stop.at}} \\text{ is level}`
      : stop && stop.why === 'undefined' ? `\\text{stopped: } f \\text{ is not defined at } x_{${stop.at}}`
      : stop && stop.why === 'far' ? '\\text{stopped: the guess was thrown far away}'
      : settled ? '\\text{settled on a root}' : away ? '\\text{moving away from the root}' : '\\text{not settled yet}' });
    out.steps.push(`Newton's method improves a guess by following the tangent down to the $x$-axis: $x_{k+1} = x_k - \\dfrac{f(x_k)}{f'(x_k)}$${f.derivTex ? `, with $f(x) = ${F}$ and $f'(x) = ${f.derivTex}$` : ''}.`);
    for (let i = 0; i < done; i++) {
      const y = valueAt(f, xs[i]), m = f.fnPrime(xs[i]);
      const neg = v => (v < 0 ? `(${sci(v)})` : sci(v));
      out.steps.push(`$x_{${i + 1}} = ${six(xs[i])} - \\dfrac{${sci(y)}}{${neg(m)}} = ${six(xs[i + 1])}$`);
    }
    if (stop && stop.why === 'flat') out.steps.push(`At $x_{${stop.at}} = ${six(xs[stop.at])}$ the slope is $0$: the tangent is level and never meets the $x$-axis, so the method cannot go on. Start somewhere else.`);
    else if (stop && stop.why === 'undefined') out.steps.push(`The guess $x_{${stop.at}} = ${six(xs[stop.at])}$ has left the domain of $f$, so the method cannot go on. Start somewhere else.`);
    else if (stop && stop.why === 'far') out.steps.push('An almost level tangent threw the next guess very far away. Start closer to the root.');
    else if (settled) out.steps.push(`The last steps no longer change the guess and $f$ is practically $0$ there: the root is $x \\approx ${six(xn)}$. Once a guess is close, each step roughly doubles the number of correct digits.`);
    else if (away) out.steps.push('Every step lands further from the root than the one before: from this start the method fails for this function. Try another start, or another method.');
    else out.steps.push(`After ${done} step${done === 1 ? '' : 's'} the guess is still moving. Ask for more steps, or start closer to the root.`);
    for (let i = 0; i < done; i++) {
      const y = valueAt(f, xs[i]), y1 = valueAt(f, xs[i + 1]);
      out.marks.push({ type: 'segment', x: xs[i], y, x2: xs[i + 1], y2: 0, color: AMBER, width: 2 });
      if (y1 !== null) out.marks.push({ type: 'segment', x: xs[i + 1], y: 0, x2: xs[i + 1], y2: y1, color: GRAY, width: 1.25, dashed: true });
      out.marks.push({ type: 'point', x: xs[i], y, color: NAVY, radius: 4.5, label: i < 3 ? `x${'₀₁₂'[i]}` : null });
    }
    if (!failed) out.marks.push({ type: 'point', x: xn, y: 0, style: 'solid', color: settled ? AMBER : NAVY, radius: 5, label: settled ? six(xn) : null });
  } else return fail(`Unknown task "${task}".`);

  out.ok = true;
  out.f = f;
  return out;
}
