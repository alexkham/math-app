// Graph Studio — engine: the computing tasks of "Calculator with graph"
//
// computeTask(task, input) works out a result and says how to draw it:
//
//   task   'derivative' | 'tangent' | 'roots' | 'integral' | 'area'
//          | 'domain' | 'range' | 'asymptotes' | 'symmetry' | 'inverse'
//          | 'composition' | 'transformation' | 'piecewise'   (compute-functions.js)
//          | 'limit' | 'continuity' | 'averagerate' | 'mvt' | 'concavity'
//          | 'critical' | 'newton'                             (compute-calculus.js)
//          | 'sinusoid' | 'trigvalues' | 'inversetrig'         (compute-trig.js)
//          | 'topolar' | 'torect' | 'euler'                    (compute-complex.js)
//   input  { f: 'x^2 - 2', g: 'x', a: 0, b: 2, x0: 1, xMin: -10, xMax: 10 }
//
// It returns
//   { ok, error,
//     result: [{ label, tex }],          the answer, line by line, typeset
//     steps:  [lines],                   how it was found, short (RichText lines)
//     rows:   [{ id, text, color, tex, … }],  generated rows for the scene, read-only
//                                        (tex: what the legend says for it)
//     marks:  [annotations] }            points and shaded shapes
//
// Generated rows are written in the row language, so the scene holding
// them can be saved, linked and opened in the Calculator like any other.

import { analyzeFunction, integrate, compareFunctions, valueAt, numberText } from './analysis.js';
import { FUNCTION_TASKS, functionTask } from './compute-functions.js';
import { CALCULUS_TASKS, calculusTask } from './compute-calculus.js';
import { TRIG_TASKS, trigTask } from './compute-trig.js';
import { COMPLEX_TASKS, complexTask } from './compute-complex.js';
import { COMPLEX_ARITHMETIC_TASKS, complexArithmeticTask } from './compute-complex-arithmetic.js';
import { SHAPE_TASKS, shapeTask } from './compute-shape.js';
import { TRIG_ANGLE_TASKS, trigAngleTask } from './compute-trig-angles.js';
import { PROBABILITY_TASKS, probabilityTask } from './compute-probability.js';

export const TASKS = [
  { id: 'derivative', label: 'Derivative', needs: ['f'] },
  { id: 'tangent', label: 'Tangent line', needs: ['f', 'x0'] },
  { id: 'roots', label: 'Roots', needs: ['f', 'a', 'b'] },
  { id: 'integral', label: 'Integral', needs: ['f', 'a', 'b'] },
  { id: 'area', label: 'Area between curves', needs: ['f', 'g', 'a', 'b'] },
  // the function tasks (domain, range, asymptotes, …) live in compute-functions.js
  ...FUNCTION_TASKS,
  // the calculus tasks (limit, continuity, mean value theorem, …) live in compute-calculus.js
  ...CALCULUS_TASKS,
  // five single aspects of one function (rise and fall, sign, bounds, second derivative, antiderivative) live in compute-shape.js
  ...SHAPE_TASKS,
  // the trigonometry tasks (a wave's numbers, the functions of an angle, inverse values) live in compute-trig.js
  ...TRIG_TASKS,
  // angles, arcs, identities and triangles (no function either) live in compute-trig-angles.js
  ...TRIG_ANGLE_TASKS,
  // the complex number tasks (polar form both ways, Euler's formula) live in compute-complex.js
  ...COMPLEX_TASKS,
  // arithmetic with complex numbers (sum, product, quotient, conjugate, powers, roots) lives in compute-complex-arithmetic.js
  ...COMPLEX_ARITHMETIC_TASKS,
  // variance of data and of a distribution, the Markov and Chebyshev bounds live in compute-probability.js
  ...PROBABILITY_TASKS
];

const GEN = { amber: '#B45309', navy: '#06357A', fill: '#2563EB' };
// answers are shown with at most four decimals
const num = v => {
  if (!Number.isFinite(v)) return '—';
  const r = Number(v.toFixed(4));
  return numberText(Object.is(r, -0) || Math.abs(r) < 1e-12 ? 0 : r);
};
// m x written without a 1 in front: x, -x, 2.5x
const times = (m, x = 'x') => (m === 1 ? x : m === -1 ? `-${x}` : `${num(m)}${x}`);
// a vertical asymptote of f between a and b, if there is one
const poleIn = (d, a, b) => (d.asymptotes || []).find(x => x > Math.min(a, b) - 1e-9 && x < Math.max(a, b) + 1e-9);
const texNum = v => num(v).replace('-', '-');
// a number written into a row of text, with brackets when it is negative
// (rows keep twelve digits, so a generated line is drawn where it belongs)
const inRow = v => { const t = String(Number(v.toPrecision(12))); return v < 0 ? `(${t})` : t; };

function shape(fTop, fBottom, a, b, samples = 240) {
  const lo = Math.min(a, b), hi = Math.max(a, b);
  const top = [], bottom = [];
  for (let i = 0; i <= samples; i++) {
    const x = lo + ((hi - lo) * i) / samples;
    const yt = fTop(x), yb = fBottom(x);
    top.push([x, Number.isFinite(yt) ? yt : 0]);
    bottom.push([x, Number.isFinite(yb) ? yb : 0]);
  }
  return [...top, ...bottom.reverse()];
}

export function computeTask(task, input = {}) {
  // roots are searched between a and b when they are given
  const ranged = task === 'roots' && Number.isFinite(input.a) && Number.isFinite(input.b) && input.a !== input.b;
  const xMin = ranged ? Math.min(input.a, input.b) : input.xMin ?? -10, xMax = ranged ? Math.max(input.a, input.b) : input.xMax ?? 10;
  const out = { ok: false, error: null, result: [], steps: [], rows: [], marks: [] };
  const fail = e => ({ ...out, error: e });

  // the trigonometry tasks read their own input (two of them take no function at all)
  if (TRIG_TASKS.some(t => t.id === task)) return trigTask(task, input, { fail, out, GEN });
  // the complex number tasks take no function either
  if (TRIG_ANGLE_TASKS.some(t => t.id === task)) return trigAngleTask(task, input, { fail, out, GEN });
  if (PROBABILITY_TASKS.some(t => t.id === task)) return probabilityTask(task, input, { fail, out, GEN });
  if (COMPLEX_TASKS.some(t => t.id === task)) return complexTask(task, input, { fail, out, GEN });
  if (COMPLEX_ARITHMETIC_TASKS.some(t => t.id === task)) return complexArithmeticTask(task, input, { fail, out, GEN });

  const f = analyzeFunction(input.f || '', { xMin, xMax });
  if (f.error) return fail(`f(x): ${f.error}`);
  const F = f.formulaTex || f.formula;
  const need = n => Number.isFinite(input[n]);

  if (task === 'derivative') {
    if (f.derivStr === 'numeric only') return fail('The derivative of this function could not be written as a formula.');
    out.result.push({ label: 'Derivative', tex: `f'(x) = ${f.derivTex}` });
    out.steps.push(`Differentiate $f(x) = ${F}$ term by term with the usual rules.`, `$f'(x) = ${f.derivTex}$`);
    out.rows.push({ id: 'gen-d', text: `y = ${f.derivStr}`, color: GEN.amber, width: 2, label: "f'(x)", tex: `f'(x) = ${f.derivTex}` });
  } else if (task === 'tangent') {
    if (!need('x0')) return fail('Give the point x₀.');
    const x0 = input.x0, y0 = valueAt(f, x0), m = f.fnPrime(x0);
    if (!Number.isFinite(y0)) return fail(`f is not defined at x = ${num(x0)}.`);
    if (!Number.isFinite(m)) return fail(`f has no slope at x = ${num(x0)}.`);
    const c = y0 - m * x0;
    const mr = Number(m.toFixed(4)), cr = Number(c.toFixed(4));
    const line = mr === 0 ? num(cr) : cr === 0 ? times(mr) : `${times(mr)} ${cr < 0 ? '-' : '+'} ${num(Math.abs(cr))}`;
    out.result.push({ label: 'Tangent line', tex: `y = ${line}` });
    out.result.push({ label: 'Point of contact', tex: `(${num(x0)},\\ ${num(y0)})` });
    out.steps.push(
      `The point: $f(${num(x0)}) = ${num(y0)}$.`,
      f.derivTex ? `The slope: $f'(x) = ${f.derivTex}$, so $f'(${num(x0)}) = ${num(m)}$.` : `The slope: $f'(${num(x0)}) = ${num(m)}$.`,
      `Point and slope give $y - ${inRow(y0)} = ${num(m)}\\,(x - ${inRow(x0)})$, that is $y = ${line}$.`
    );
    out.rows.push({ id: 'gen-t', text: `y = ${inRow(y0)} + ${inRow(m)} (x - ${inRow(x0)})`, color: GEN.amber, width: 2, label: 'tangent', tex: `\\text{tangent: } y = ${line}` });
    out.marks.push({ type: 'point', x: x0, y: y0, style: 'solid', color: GEN.navy, radius: 5, label: `(${num(x0)}, ${num(y0)})` });
  } else if (task === 'roots') {
    const roots = f.roots;
    out.result.push({ label: roots.length === 1 ? 'Root' : 'Roots', tex: roots.length ? roots.map(r => `x = ${num(r)}`).join(',\\quad ') : '\\text{none between } ' + `${num(xMin)} \\text{ and } ${num(xMax)}` });
    out.steps.push(
      `Look for the $x$ where $f(x) = ${F}$ is zero, between $${num(xMin)}$ and $${num(xMax)}$.`,
      'Each root is found where the sign of $f$ changes (or where the graph just touches the axis) and then narrowed down numerically.',
      roots.length ? `${roots.length} found.` : 'None found there.'
    );
    for (const r of roots) out.marks.push({ type: 'point', x: r, y: 0, style: 'solid', color: GEN.navy, radius: 5, label: num(r) });
  } else if (task === 'integral') {
    if (!need('a') || !need('b')) return fail('Give the limits a and b.');
    const { a, b } = input;
    const pole = poleIn(f, a, b);
    if (pole !== undefined) return fail(`f has a vertical asymptote at x = ${num(pole)}, inside the interval, so this integral has no finite value.`);
    const I = integrate(f, a, b, 2000);
    if (!Number.isFinite(I)) return fail('This integral does not have a finite value on that interval.');
    out.result.push({ label: 'Integral', tex: `\\int_{${num(a)}}^{${num(b)}} ${F}\\,dx \\approx ${num(I)}` });
    out.steps.push(
      `The integral is the signed area between the graph of $f$ and the x-axis, from $x = ${num(a)}$ to $x = ${num(b)}$.`,
      'Area above the axis counts as positive, area below as negative.',
      `Worked out numerically: $${num(I)}$.`
    );
    out.marks.push({ type: 'polygon', points: shape(x => valueAt(f, x), () => 0, a, b), color: GEN.fill, opacity: 0.18, stroke: 'rgba(37, 99, 235, 0.5)' });
    out.marks.push({ type: 'vline', x: a, dashed: true, color: '#94a3b8', width: 1, label: 'a' }, { type: 'vline', x: b, dashed: true, color: '#94a3b8', width: 1, label: 'b' });
  } else if (task === 'area') {
    const g = analyzeFunction(input.g || '', { xMin, xMax });
    if (g.error) return fail(`g(x): ${g.error}`);
    if (!need('a') || !need('b')) return fail('Give the limits a and b.');
    const { a, b } = input;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const pole = poleIn(f, lo, hi) ?? poleIn(g, lo, hi);
    if (pole !== undefined) return fail(`One of the curves has a vertical asymptote at x = ${num(pole)}, inside the interval, so the area is not finite.`);
    const cmp = compareFunctions(f.fn, g.fn, lo, hi);
    const gap = { fn: x => Math.abs(f.fn(x) - g.fn(x)) };
    const A = integrate({ ...f, fn: gap.fn }, lo, hi, 2000);
    if (!Number.isFinite(A)) return fail('The area is not finite on that interval.');
    const G = g.formulaTex || g.formula;
    out.result.push({ label: 'Area', tex: `\\int_{${num(lo)}}^{${num(hi)}} \\left| f(x) - g(x) \\right| dx \\approx ${num(A)}` });
    if (cmp.crossings.length) out.result.push({ label: 'The curves meet at', tex: cmp.crossings.map(c => `x = ${num(c.x)}`).join(',\\quad ') });
    out.steps.push(
      `Between $x = ${num(lo)}$ and $x = ${num(hi)}$, the area enclosed by $f(x) = ${F}$ and $g(x) = ${G}$ is the integral of the gap between them, $|f(x) - g(x)|$.`,
      cmp.crossings.length
        ? `The curves cross at ${cmp.crossings.map(c => `$x = ${num(c.x)}$`).join(', ')}, so the upper curve changes there; the absolute value takes care of that.`
        : 'They do not cross on this interval, so one curve stays on top.',
      `Worked out numerically: $${num(A)}$.`
    );
    out.rows.push({ id: 'gen-g', text: `g(x) = ${input.g}`, color: GEN.amber, width: 2.5, label: 'g(x)' });
    out.marks.push({ type: 'polygon', points: shape(x => f.fn(x), x => g.fn(x), lo, hi), color: GEN.fill, opacity: 0.2, stroke: 'rgba(37, 99, 235, 0.5)' });
    for (const c of cmp.crossings) out.marks.push({ type: 'point', x: c.x, y: c.y, style: 'solid', color: GEN.navy, radius: 4 });
  } else if (FUNCTION_TASKS.some(t => t.id === task)) {
    return functionTask(task, input, { f, F, num, fail, out, GEN });
  } else if (CALCULUS_TASKS.some(t => t.id === task)) {
    return calculusTask(task, input, { f, F, num, fail, out, GEN });
  } else if (SHAPE_TASKS.some(t => t.id === task)) {
    return shapeTask(task, input, { f, F, num, fail, out, GEN });
  } else return fail(`Unknown task "${task}".`);

  out.ok = true;
  out.f = f;
  return out;
}

export { texNum };
