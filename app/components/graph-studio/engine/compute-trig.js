// Graph Studio — engine: the trigonometry tasks of "Calculator with graph"
//
// Three tasks, each the calculator twin of a trigonometry visual tool:
//
//   sinusoid     f                amplitude, period, phase shift and midline of a wave
//   trigvalues   x0 (an angle)    the six functions of the angle, its quadrant, the signs
//   inversetrig  x0 (a value)     arcsin, arccos, arctan and every angle with that sine
//
// The last two take no function: their entries carry noF (the shell hides the
// f box) and a `view` (the unit circle needs equal scales and a close look).
// computeTask (compute.js) hands them over here.
// Pure JavaScript: no React, no DOM.

import { analyzeFunction, valueAt } from './analysis.js';
import { tx, piTex, intervalTex } from './compute-functions.js';

export const TRIG_TASKS = [
  { id: 'sinusoid', label: 'Amplitude, period and phase shift', needs: ['f'] },
  { id: 'trigvalues', label: 'Trigonometric functions of an angle', needs: ['x0'], noF: true, labels: { x0: 'Angle θ' }, view: { cx: 0, cy: 0, ux: 0.0058, uy: 0.0058 } },
  { id: 'inversetrig', label: 'Inverse trigonometric functions', needs: ['x0'], noF: true, labels: { x0: 'Value x' }, view: { cx: 0, cy: 0, ux: 0.014, uy: 0.0075 } }
];

const BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8', TEAL = '#14B8A6';
const fin = v => typeof v === 'number' && Number.isFinite(v);
const dec = (v, n = 4) => { const r = Number(v.toFixed(n)); return String(Object.is(r, -0) ? 0 : r); };

// The values the six functions take at the angles of the 30° and 45° families, written exactly.
const EXACT = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT1_2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1'],
  [Math.sqrt(3) / 3, '\\frac{\\sqrt{3}}{3}'], [Math.sqrt(3), '\\sqrt{3}'], [Math.SQRT2, '\\sqrt{2}'], [2, '2'], [2 * Math.sqrt(3) / 3, '\\frac{2\\sqrt{3}}{3}']];
export function exact(v) {
  if (!fin(v) || Math.abs(v) > 1e9) return '\\text{undefined}';
  for (const [n, t] of EXACT) if (Math.abs(Math.abs(v) - n) < 1e-9) return (v < 0 && n !== 0 ? '-' : '') + t;
  return dec(v);
}
// an angle in radians: a multiple of π where it is one
// (also many turns round: 750° is 25π/6)
export function rad(v) {
  if (Math.abs(v) < 1e-12) return '0';
  for (const d of [1, 2, 3, 4, 6, 12]) {
    const k = Math.round((v / Math.PI) * d);
    if (k !== 0 && Math.abs(k) <= 720 && Math.abs(v - (k * Math.PI) / d) < 1e-9 * Math.max(1, Math.abs(v))) {
      const a = Math.abs(k), top = a === 1 ? '\\pi' : `${a}\\pi`;
      return (k < 0 ? '-' : '') + (d === 1 ? top : `\\frac{${top}}{${d}}`);
    }
  }
  return piTex(v) || dec(v);
}
export const deg = v => `${dec((v * 180) / Math.PI, 2)}^\\circ`;

// ============================================================
export function trigTask(task, input, ctx) {
  const { fail, out } = ctx;
  const need = n => Number.isFinite(input[n]);

  if (task === 'sinusoid') {
    const f = analyzeFunction(input.f || '');
    if (f.error) return fail(`f(x): ${f.error}`);
    const F = f.formulaTex || f.formula;
    if (!f.period || !f.period.periodic) return fail('This function does not repeat, so it has no period, amplitude or phase shift.');
    const T = f.period.T;
    const wave = f.bounded && fin(f.bounds.lo) && fin(f.bounds.hi) && f.bounds.hi > f.bounds.lo;
    out.result.push({ label: 'Period', tex: `T = ${tx(T)}` });
    out.steps.push(`$f(x) = ${F}$ repeats itself: $f(x + T) = f(x)$ for every $x$. The shortest such $T$ is the **period**, $T = ${tx(T)}$.`);
    if (wave) {
      // (a midline that is 0 up to rounding is 0)
      const tidy = v => (Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(12)));
      const hi = f.bounds.hi, lo = f.bounds.lo, A = tidy((hi - lo) / 2), D = tidy((hi + lo) / 2), B = (2 * Math.PI) / T;
      // the nearest point where the wave climbs through its midline (a sine starts there), and the nearest peak (a cosine starts there)
      const mid = analyzeFunction(`(${input.f}) - (${D})`);
      const ups = (mid.error ? [] : mid.roots).filter(x => f.fnPrime(x) > 0).sort((p, q) => Math.abs(p) - Math.abs(q));
      const peaks = f.extrema.filter(e => e.kind === 'max' && Math.abs(valueAt(f, e.x) - hi) < 1e-6 * Math.max(1, Math.abs(hi))).map(e => e.x).sort((p, q) => Math.abs(p) - Math.abs(q));
      // brought into (-T/2, T/2]
      const wrap = x => { let v = x - T * Math.round(x / T); if (v <= -T / 2 + 1e-9) v += T; return Math.abs(v) < 1e-9 ? 0 : v; };
      const h = ups.length ? wrap(ups[0]) : null, hc = peaks.length ? wrap(peaks[0]) : null;
      // is it really a sine wave? compare with A sin(B(x - h)) + D
      const pure = h !== null && [0.37, 1.13, 2.71, -0.59, -1.83, 3.47].every(x => Math.abs(valueAt(f, x) - (A * Math.sin(B * (x - h)) + D)) < 1e-6 * Math.max(1, A));
      out.result.push({ label: 'Amplitude', tex: `A = ${tx(A)}` });
      if (h !== null) out.result.push({ label: 'Phase shift', tex: `${tx(Math.abs(h))}${h === 0 ? '' : h > 0 ? ' \\text{ to the right}' : ' \\text{ to the left}'}${pure ? ' \\quad (\\text{as a sine})' : ''}` });
      out.result.push({ label: 'Midline and range', tex: `y = ${tx(D)}, \\qquad ${intervalTex(lo, hi, true, true)}` });
      const part = (name, shift) => `${tx(A) === '1' ? '' : tx(A)}\\${name}\\left(${tx(B) === '1' ? '' : `${tx(B)}\\,`}${shift === 0 ? 'x' : `${tx(B) === '1' ? '' : '\\left('}x ${shift > 0 ? '-' : '+'} ${tx(Math.abs(shift))}${tx(B) === '1' ? '' : '\\right)'}`}\\right)${D === 0 ? '' : ` ${D > 0 ? '+' : '-'} ${tx(Math.abs(D))}`}`;
      if (pure) out.result.push({ label: 'The same wave, two ways', tex: `${part('sin', h)} \\;=\\; ${part('cos', hc === null ? h + T / 4 : hc)}` });
      out.steps.push(`The highest value is $${tx(hi)}$ and the lowest is $${tx(lo)}$. The **midline** runs halfway between them, $y = \\dfrac{${tx(hi)} + ${lo < 0 ? `(${tx(lo)})` : tx(lo)}}{2} = ${tx(D)}$.`,
        `The **amplitude** is the distance from the midline to a peak: $A = \\dfrac{${tx(hi)} - ${lo < 0 ? `(${tx(lo)})` : tx(lo)}}{2} = ${tx(A)}$.`,
        `In the form $y = A\\sin\\big(B(x - h)\\big) + D$ the period is $\\dfrac{2\\pi}{B}$, so $B = \\dfrac{2\\pi}{${tx(T)}} = ${tx(B)}$.`);
      if (h !== null) out.steps.push(`A plain sine climbs through its midline at $x = 0$. This wave does so at $x = ${tx(h)}$${h === 0 ? ': **no phase shift**' : `: a **phase shift** of $${tx(Math.abs(h))}$ to the ${h > 0 ? 'right' : 'left'}`}.${hc !== null ? ` Read as a cosine, which starts at a peak, the shift is $${tx(hc)}$ (the peak nearest to $0$).` : ''}`);
      if (pure && h !== null && Math.abs(Math.abs(h) - T / 2) < 1e-9) out.steps.push('A shift of half a period is the same as turning the wave upside down: $A\\sin(x - \\pi) = -A\\sin(x)$. The amplitude is a size, so it is never negative.');
      if (!pure) out.steps.push('The curve is periodic and bounded but not a single sine wave, so it cannot be written as one sine with these four numbers; they still describe its size and rhythm.');
      else out.steps.push('The phase shift is read from the factored form $B(x - h)$. In $\\sin(2x - \\pi)$ the shift is $\\dfrac{\\pi}{2}$, not $\\pi$: factor $B$ out first.');
      out.marks.push({ type: 'hline', y: D, dashed: true, color: GRAY, width: 1.25, label: 'midline' });
      out.marks.push({ type: 'hline', y: hi, dashed: true, color: '#cbd5e1', width: 1 }, { type: 'hline', y: lo, dashed: true, color: '#cbd5e1', width: 1 });
      const p0 = hc !== null ? hc : 0;
      out.marks.push({ type: 'segment', x: p0, y: D, x2: p0, y2: hi, color: AMBER, width: 2.5 });
      out.marks.push({ type: 'point', x: p0, y: hi, style: 'solid', color: AMBER, radius: 4.5, label: `amplitude ${dec(A, 2)}` });
      out.marks.push({ type: 'segment', x: p0, y: hi, x2: p0 + T, y2: hi, color: NAVY, width: 2.5 });
      out.marks.push({ type: 'point', x: p0 + T, y: hi, style: 'solid', color: NAVY, radius: 4.5, label: `period ${dec(T, 2)}` });
      if (h !== null) out.marks.push({ type: 'point', x: h, y: D, color: BLUE, radius: 5, label: h === 0 ? 'starts here' : `shift ${dec(h, 2)}` });
    } else {
      const zeros = f.roots.filter(x => f.fnPrime(x) > 0).sort((p, q) => Math.abs(p) - Math.abs(q));
      const wrap = x => { let v = x - T * Math.round(x / T); if (v <= -T / 2 + 1e-9) v += T; return Math.abs(v) < 1e-9 ? 0 : v; };
      const h = zeros.length ? wrap(zeros[0]) : null;
      out.result.push({ label: 'Amplitude', tex: '\\text{none: the values are not bounded}' });
      if (h !== null) out.result.push({ label: 'Phase shift', tex: `${tx(Math.abs(h))}${h === 0 ? '' : h > 0 ? ' \\text{ to the right}' : ' \\text{ to the left}'}` });
      const vas = f.asymptotes.slice().sort((p, q) => Math.abs(p) - Math.abs(q)).slice(0, 4).sort((p, q) => p - q);
      if (vas.length) out.result.push({ label: 'Vertical asymptotes', tex: vas.map(x => `x = ${tx(x)}`).join(',\\quad ') + ',\\ \\ldots' });
      out.steps.push('The values run off without bound (as for a tangent, secant or cosecant), so there is no highest or lowest point and **no amplitude**.',
        `For a tangent or cotangent $y = A\\tan\\big(B(x - h)\\big) + D$ the period is $\\dfrac{\\pi}{B}$; for a secant or cosecant it is $\\dfrac{2\\pi}{B}$.`);
      if (h !== null) out.steps.push(`The curve climbs through $0$ at $x = ${tx(h)}$${h === 0 ? ', where a plain tangent does: no phase shift' : `, a shift of $${tx(Math.abs(h))}$ to the ${h > 0 ? 'right' : 'left'} of where a plain tangent does`}.`);
      for (const x of f.asymptotes) out.marks.push({ type: 'vline', x, dashed: true, color: '#DC2626', width: 1 });
      const z = h === null ? 0 : h;
      out.marks.push({ type: 'segment', x: z, y: 0, x2: z + T, y2: 0, color: NAVY, width: 3 });
      out.marks.push({ type: 'point', x: z, y: 0, style: 'solid', color: NAVY, radius: 4.5 }, { type: 'point', x: z + T, y: 0, style: 'solid', color: NAVY, radius: 4.5, label: `period ${dec(T, 2)}` });
    }
    out.ok = true; out.f = f;
    return out;
  }

  if (task === 'trigvalues') {
    if (!need('x0')) return fail('Give the angle, for example 150deg, 5pi/6 or 2.6.');
    const th = input.x0;
    if (Math.abs(th) > 1e6) return fail('Give a smaller angle.');
    const TWO = 2 * Math.PI;
    let co = th - TWO * Math.floor(th / TWO);                 // the same direction, between 0 and 2π
    if (Math.abs(co - TWO) < 1e-9 || Math.abs(co) < 1e-9) co = 0;
    const s = Math.sin(th), c = Math.cos(th);
    const z = v => (Math.abs(v) < 1e-12 ? 0 : v);
    const S = z(s), C = z(c);
    const onAxis = S === 0 || C === 0;
    const q = onAxis ? 0 : (S > 0 ? (C > 0 ? 1 : 2) : (C < 0 ? 3 : 4));
    const ref = Math.min(co % Math.PI, Math.PI - (co % Math.PI));
    const vals = { sin: S, cos: C, tan: C === 0 ? NaN : S / C, csc: S === 0 ? NaN : 1 / S, sec: C === 0 ? NaN : 1 / C, cot: S === 0 ? NaN : C / S };
    const ROMAN = ['', 'I', 'II', 'III', 'IV'];
    const axis = S === 0 ? (C > 0 ? 'positive x-axis' : 'negative x-axis') : (S > 0 ? 'positive y-axis' : 'negative y-axis');
    out.result.push({ label: 'The angle', tex: `\\theta = ${deg(th)} = ${rad(th)} \\text{ rad}` });
    out.result.push({ label: 'Quadrant and reference angle', tex: onAxis ? `\\text{on the ${axis}}` : `\\text{quadrant ${ROMAN[q]}}, \\qquad \\theta_{\\text{ref}} = ${deg(ref)} = ${rad(ref)}` });
    // each function beside its reciprocal: the two always share a sign
    out.result.push({ label: 'Sine and cosecant', tex: `\\sin\\theta = ${exact(vals.sin)}, \\qquad \\csc\\theta = ${exact(vals.csc)}` });
    out.result.push({ label: 'Cosine and secant', tex: `\\cos\\theta = ${exact(vals.cos)}, \\qquad \\sec\\theta = ${exact(vals.sec)}` });
    out.result.push({ label: 'Tangent and cotangent', tex: `\\tan\\theta = ${exact(vals.tan)}, \\qquad \\cot\\theta = ${exact(vals.cot)}` });
    if (Math.abs(th - co) > 1e-9) out.steps.push(`Whole turns do not change where the angle ends: $${deg(th)}$ ends where $${deg(co)}$ does (add or take away $360^\\circ$ until it lies between $0^\\circ$ and $360^\\circ$).`);
    out.steps.push(`On the unit circle the angle ends at the point $(\\cos\\theta,\\ \\sin\\theta) = (${exact(C)},\\ ${exact(S)})$: the $x$-coordinate is the cosine (blue), the $y$-coordinate the sine (amber).`);
    if (onAxis) out.steps.push(`The point lies on the ${axis}, between two quadrants. One coordinate is $0$ there, so the functions that divide by it are **undefined**.`);
    else {
      const POS = { 1: 'all six functions are positive', 2: 'only sine and cosecant are positive', 3: 'only tangent and cotangent are positive', 4: 'only cosine and secant are positive' };
      out.steps.push(`The point is in **quadrant ${ROMAN[q]}**, where $x$ is ${C > 0 ? 'positive' : 'negative'} and $y$ is ${S > 0 ? 'positive' : 'negative'}. So ${POS[q]}.`,
        `The **reference angle** is the acute angle between the terminal side and the $x$-axis: $${deg(ref)}$. The functions of $\\theta$ have the same sizes as those of $${deg(ref)}$; the quadrant supplies the signs.`,
        `$\\sin ${deg(ref)} = ${exact(Math.sin(ref))}$ and $\\cos ${deg(ref)} = ${exact(Math.cos(ref))}$, so $\\sin\\theta = ${exact(S)}$ and $\\cos\\theta = ${exact(C)}$.`);
    }
    out.steps.push(`The other four come from these two: $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$.`);
    out.rows.push({ id: 'gen-circle', text: 'x^2 + y^2 = 1', color: '#64748b', width: 1.75, label: 'unit circle', tex: '\\text{unit circle}' });
    // the swept angle as a small arc
    const arc = [[0, 0]];
    for (let i = 0; i <= 48; i++) { const a = (co * i) / 48; arc.push([0.22 * Math.cos(a), 0.22 * Math.sin(a)]); }
    if (co > 1e-9) out.marks.push({ type: 'polygon', points: arc, color: BLUE, opacity: 0.16, stroke: 'rgba(37, 99, 235, 0.5)' });
    out.marks.push({ type: 'segment', x: 0, y: 0, x2: C, y2: S, color: NAVY, width: 2.5 });
    out.marks.push({ type: 'segment', x: 0, y: 0, x2: C, y2: 0, color: BLUE, width: 3 });
    out.marks.push({ type: 'segment', x: C, y: 0, x2: C, y2: S, color: AMBER, width: 3 });
    out.marks.push({ type: 'point', x: C, y: S, style: 'solid', color: NAVY, radius: 5.5, label: `(${dec(C, 3)}, ${dec(S, 3)})` });
    out.ok = true;
    return out;
  }

  if (task === 'inversetrig') {
    if (!need('x0')) return fail('Give the value, for example 0.5 or -1.');
    const v = input.x0, inside = Math.abs(v) <= 1 + 1e-12;
    const u = Math.max(-1, Math.min(1, v));
    const as = Math.asin(u), ac = Math.acos(u), at = Math.atan(v);
    const X = tx(v);
    const both = a => `${rad(a)} = ${deg(a)}`;
    out.result.push({ label: 'Inverse sine', tex: inside ? `\\arcsin(${X}) = ${both(as)}` : `\\arcsin(${X}) \\text{ is not defined}` });
    out.result.push({ label: 'Inverse cosine', tex: inside ? `\\arccos(${X}) = ${both(ac)}` : `\\arccos(${X}) \\text{ is not defined}` });
    out.result.push({ label: 'Inverse tangent', tex: `\\arctan(${X}) = ${both(at)}` });
    if (inside) {
      const other = Math.PI - as;
      const fam = a => `${Math.abs(a) < 1e-12 ? '' : `${rad(a)} + `}2\\pi k`;
      out.result.push({ label: `Every angle with sine ${dec(v)}`, tex: Math.abs(other - as) < 1e-9 ? `\\theta = ${fam(as)}` : `\\theta = ${fam(as)}, \\qquad \\theta = ${fam(other)}` });
    }
    out.steps.push('Sine, cosine and tangent each take the same value at many angles, so "the angle whose sine is $x$" has many answers. An inverse function must give one. Each is given a fixed interval of answers, its **principal values**.');
    if (inside) {
      out.steps.push(`$\\arcsin$ answers between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$ (the blue band). There the sine reaches $${X}$ exactly once, at $${rad(as)}$: the amber dot.`,
        `$\\arccos$ answers between $0$ and $\\pi$. There the cosine reaches $${X}$ exactly once, at $${rad(ac)}$: the navy dot. The two always add up to $\\dfrac{\\pi}{2}$: $${rad(as)} + ${ac < 0 ? `(${rad(ac)})` : rad(ac)} = \\dfrac{\\pi}{2}$.`);
    } else {
      out.steps.push(`Sine and cosine only take values from $-1$ to $1$. The level $y = ${X}$ misses both curves, so $\\arcsin(${X})$ and $\\arccos(${X})$ do not exist.`);
    }
    out.steps.push(`$\\arctan$ answers strictly between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$, and accepts every number, because the tangent takes every value: $\\arctan(${X}) = ${rad(at)}$.`);
    if (inside) out.steps.push(`The hollow dots are the other angles where the sine is $${X}$. They repeat every $2\\pi$, and come in pairs placed evenly about $\\dfrac{\\pi}{2}$, because $\\sin(\\pi - \\theta) = \\sin\\theta$.`);
    out.rows.push({ id: 'gen-sin', text: 'y = sin(x)', color: BLUE, width: 2.5, label: 'sin', tex: 'y = \\sin x' });
    out.rows.push({ id: 'gen-cos', text: 'y = cos(x)', color: TEAL, width: 1.75, dashed: true, label: 'cos', tex: 'y = \\cos x' });
    out.marks.push({ type: 'xBand', from: -Math.PI / 2, to: Math.PI / 2, color: BLUE, opacity: 0.07 });
    out.marks.push({ type: 'hline', y: v, dashed: true, color: GRAY, width: 1.25, label: `y = ${dec(v)}` });
    if (inside) {
      for (let k = -2; k <= 2; k++) for (const a of [as + 2 * Math.PI * k, Math.PI - as + 2 * Math.PI * k]) {
        if (Math.abs(a - as) < 1e-9) continue;
        out.marks.push({ type: 'point', x: a, y: v, color: AMBER, radius: 4.5 });
      }
      out.marks.push({ type: 'point', x: as, y: v, style: 'solid', color: AMBER, radius: 5.5, label: 'arcsin' });
      out.marks.push({ type: 'point', x: ac, y: v, style: 'solid', color: NAVY, radius: 5.5, label: Math.abs(ac - as) > 0.9 ? 'arccos' : null });
    }
    out.ok = true;
    return out;
  }
  return fail(`Unknown task "${task}".`);
}
