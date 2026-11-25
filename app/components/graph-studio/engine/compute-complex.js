// Graph Studio — engine: the complex number tasks of "Calculator with graph"
//
// Three tasks, each the calculator twin of a complex numbers visual tool:
//
//   topolar   a, b         a + bi  →  modulus, argument, polar and exponential form
//   torect    h, x0        modulus r and argument θ  →  a + bi
//   euler     x0 (angle)   e^{iθ} = cos θ + i sin θ, its point on the unit circle
//
// None of them takes a function: the entries carry noF (the shell hides the
// f box) and a `view` with equal scales, because the picture is the complex
// plane. computeTask (compute.js) hands them over here.
// Pure JavaScript: no React, no DOM.

import { exact, rad, deg } from './compute-trig.js';

export const PLANE = { cx: 0, cy: 0, ux: 0.02, uy: 0.02 };
export const COMPLEX_TASKS = [
  { id: 'topolar', label: 'Rectangular to polar', needs: ['a', 'b'], noF: true, labels: { a: 'Real part a', b: 'Imaginary part b' }, view: PLANE },
  { id: 'torect', label: 'Polar to rectangular', needs: ['h', 'x0'], noF: true, labels: { h: 'Modulus r', x0: 'Argument θ' }, view: PLANE },
  { id: 'euler', label: "Euler's formula", needs: ['x0'], noF: true, labels: { x0: 'Angle θ' }, view: { cx: 0, cy: 0, ux: 0.0058, uy: 0.0058 } }
];

const BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309';
export const dec = (v, n = 4) => { const r = Number(v.toFixed(n)); return String(Object.is(r, -0) ? 0 : r); };
export const zero = v => (Math.abs(v) < 1e-12 ? 0 : v);
export const paren = t => (t.startsWith('-') ? `(${t})` : t);
// e to the power iθ, from the angle as it is written: e^{i\pi}, e^{-i\frac{\pi}{3}}, e^{2i}, e^{i}
export function eTo(t) {
  if (t === '0') return 'e^{0}';
  const neg = t.startsWith('-'), size = neg ? t.slice(1) : t;
  if (/^[\d.]+$/.test(size)) return `e^{${neg ? '-' : ''}${size === '1' ? '' : size}i}`;
  // a fraction is written on one line in the exponent, where a stacked one would be too small to read
  return `e^{${neg ? '-' : ''}i\\,${size.replace(/^\\frac\{(.+)\}\{(\d+)\}$/, '$1/$2')}}`;
}

// a + bi from two pieces of TeX that are already written (b may start with a minus)
function plus(aTex, bTex, aZero, bZero) {
  if (bZero) return aTex;
  const neg = bTex.startsWith('-'), size = neg ? bTex.slice(1) : bTex;
  const im = size === '1' ? 'i' : `${size}\\,i`;
  if (aZero) return (neg ? '-' : '') + im;
  return `${aTex} ${neg ? '-' : '+'} ${im}`;
}
export const complex = (a, b) => plus(dec(a), dec(b), zero(a) === 0, zero(b) === 0);

// the square root of n, exactly where n is a whole number: √8 = 2√2, √25 = 5
export function rootTex(n) {
  const N = Math.round(n);
  if (Math.abs(n - N) > 1e-9 || N > 1e7) return null;
  if (N === 0) return '0';
  let k = 1, m = N;
  for (let d = Math.floor(Math.sqrt(N)); d > 1; d--) if (N % (d * d) === 0) { k = d; m = N / (d * d); break; }
  if (m === 1) return String(k);
  return k === 1 ? `\\sqrt{${m}}` : `${k}\\sqrt{${m}}`;
}

// the angle from the positive real axis, drawn as a thin wedge
function wedge(theta, size) {
  const pts = [[0, 0]];
  for (let i = 0; i <= 48; i++) { const t = (theta * i) / 48; pts.push([size * Math.cos(t), size * Math.sin(t)]); }
  return { type: 'polygon', points: pts, color: BLUE, opacity: 0.16, stroke: 'rgba(37, 99, 235, 0.5)' };
}
function picture(out, a, b, theta, label) {
  const r = Math.hypot(a, b);
  if (Math.abs(theta) > 1e-9 && r > 0) out.marks.push(wedge(theta, Math.min(0.28 * r, 0.9)));
  out.marks.push({ type: 'segment', x: 0, y: 0, x2: a, y2: b, color: NAVY, width: 2.5 });
  out.marks.push({ type: 'segment', x: 0, y: 0, x2: a, y2: 0, color: BLUE, width: 3 });
  out.marks.push({ type: 'segment', x: a, y: 0, x2: a, y2: b, color: AMBER, width: 3 });
  out.marks.push({ type: 'point', x: a, y: b, style: 'solid', color: NAVY, radius: 5.5, label });
}
const ROMAN = ['', 'I', 'II', 'III', 'IV'];
export function place(a, b) {
  if (a === 0 && b === 0) return 'at the origin';
  if (b === 0) return a > 0 ? 'on the positive real axis' : 'on the negative real axis';
  if (a === 0) return b > 0 ? 'on the positive imaginary axis' : 'on the negative imaginary axis';
  return `in quadrant ${ROMAN[b > 0 ? (a > 0 ? 1 : 2) : (a < 0 ? 3 : 4)]}`;
}

// ============================================================
export function complexTask(task, input, ctx) {
  const { fail, out } = ctx;
  const need = n => Number.isFinite(input[n]);

  if (task === 'topolar') {
    if (!need('a') || !need('b')) return fail('Give the real part a and the imaginary part b, for example 3 and 4.');
    const a = zero(input.a), b = zero(input.b);
    if (Math.abs(a) > 1e6 || Math.abs(b) > 1e6) return fail('Give smaller numbers.');
    const Z = complex(a, b);
    if (a === 0 && b === 0) {
      out.result.push({ label: 'Modulus', tex: '|z| = 0' });
      out.result.push({ label: 'Argument', tex: '\\text{not defined for } z = 0' });
      out.steps.push('The number $0$ sits at the origin. Its distance from the origin is $0$, and it points in no direction, so it has a modulus but **no argument**.');
      out.marks.push({ type: 'point', x: 0, y: 0, style: 'solid', color: NAVY, radius: 5.5, label: '0' });
      out.ok = true;
      return out;
    }
    const n = a * a + b * b, r = Math.sqrt(n), th = Math.atan2(b, a);
    const R = rootTex(n) || dec(r), exactR = rootTex(n) !== null;
    const T = rad(th);
    out.result.push({ label: 'Modulus', tex: `|z| = ${R}${exactR && !/^\d+$/.test(R) ? ` \\approx ${dec(r)}` : ''}` });
    out.result.push({ label: 'Argument', tex: `\\theta = ${T}${/\\pi|^0$/.test(T) ? '' : ' \\text{ rad}'} = ${deg(th)}` });
    out.result.push({ label: 'Polar form', tex: `z = ${R === '1' ? '' : R}\\left(\\cos ${paren(T)} + i\\sin ${paren(T)}\\right)` });
    out.result.push({ label: 'Exponential form', tex: `z = ${R === '1' ? '' : `${R}\\,`}${eTo(T)}` });
    out.result.push({ label: 'Where it lies', tex: `\\text{${place(a, b)}}` });
    out.steps.push(`Plot $z = ${Z}$ as the point $(${dec(a)},\\ ${dec(b)})$: the real part along the horizontal axis (blue), the imaginary part along the vertical axis (amber).`,
      `The **modulus** is the distance from the origin, by the Pythagorean theorem: $|z| = \\sqrt{a^2 + b^2} = \\sqrt{${paren(dec(a))}^2 + ${paren(dec(b))}^2} = \\sqrt{${dec(n)}}${R === `\\sqrt{${dec(n)}}` ? '' : ` = ${R}`}$.`);
    if (a !== 0 && b !== 0) {
      const base = Math.atan(Math.abs(b / a));
      const fix = { 1: 'In quadrant I that is the argument itself.', 2: `In quadrant II the argument is $180^\\circ$ minus it: $${deg(th)}$.`, 3: `In quadrant III the argument is it minus $180^\\circ$: $${deg(th)}$.`, 4: `In quadrant IV the argument is its negative: $${deg(th)}$.` }[b > 0 ? (a > 0 ? 1 : 2) : (a < 0 ? 3 : 4)];
      out.steps.push(`The **argument** is the angle from the positive real axis to the navy line. The triangle gives $\\tan\\alpha = \\dfrac{|b|}{|a|} = \\dfrac{${dec(Math.abs(b))}}{${dec(Math.abs(a))}}$, so $\\alpha = ${deg(base)}$. ${fix}`);
    } else {
      out.steps.push(`The point lies ${place(a, b)}, so the **argument** can be read straight off: $\\theta = ${deg(th)}$.`);
    }
    out.steps.push(`The argument given is the **principal** one, between $-180^\\circ$ and $180^\\circ$. Adding any whole number of turns ($360^\\circ$, or $2\\pi$) gives the same number.`,
      `With $a = r\\cos\\theta$ and $b = r\\sin\\theta$ the number becomes $z = r(\\cos\\theta + i\\sin\\theta)$, the **polar form**. By Euler's formula the bracket is $e^{i\\theta}$, which gives the **exponential form** $z = r\\,e^{i\\theta}$.`);
    picture(out, a, b, th, Z.replace(/\\,/g, ''));
    out.fit = Math.max(1, Math.abs(a), Math.abs(b));
    out.ok = true;
    return out;
  }

  if (task === 'torect') {
    if (!need('h') || !need('x0')) return fail('Give the modulus r and the argument θ, for example 2 and 60deg.');
    const r = zero(input.h), th = input.x0;
    if (r < 0) return fail('The modulus is a distance, so it cannot be negative. To point the other way, add 180deg to the argument.');
    if (r > 1e6 || Math.abs(th) > 1e6) return fail('Give smaller numbers.');
    const c = zero(Math.cos(th)), s = zero(Math.sin(th)), a = zero(r * c), b = zero(r * s);
    const T = rad(th), Rr = dec(r), Rm = Rr === '1' ? '' : Rr;
    const ec = exact(c), es = exact(s);
    const through = (e, v) => (r === 1 || e === '0' ? '' : `${Rr} \\cdot ${paren(e)} = `) + dec(v);
    out.result.push({ label: 'Rectangular form', tex: `z = ${complex(a, b)}` });
    out.result.push({ label: 'Real part', tex: `a = ${Rm}\\cos ${paren(deg(th))} = ${through(ec, a)}` });
    out.result.push({ label: 'Imaginary part', tex: `b = ${Rm}\\sin ${paren(deg(th))} = ${through(es, b)}` });
    out.result.push({ label: 'The same number in polar form', tex: `z = ${Rm}\\left(\\cos ${paren(T)} + i\\sin ${paren(T)}\\right) = ${Rm ? `${Rm}\\,` : ''}${eTo(T)}` });
    out.steps.push(`The modulus $r = ${Rr}$ is the length of the navy line; the argument $\\theta = ${deg(th)}$ is the angle it makes with the positive real axis.`,
      `The line is the hypotenuse of a right triangle. The horizontal leg is the **real part**: $a = r\\cos\\theta = ${Rm}\\cos ${paren(deg(th))} = ${dec(a)}$.`,
      `The vertical leg is the **imaginary part**: $b = r\\sin\\theta = ${Rm}\\sin ${paren(deg(th))} = ${dec(b)}$.`,
      r === 0 ? 'A modulus of $0$ gives the number $0$ whatever the argument is.' : `So $z = ${complex(a, b)}$, which lies ${place(a, b)}.`,
      `Check by going back: $\\sqrt{a^2 + b^2} = ${dec(Math.hypot(a, b))}$, the modulus you started from.`);
    // the angle as it was given, brought into one turn for the wedge
    const TWO = 2 * Math.PI; let co = th - TWO * Math.floor(th / TWO); if (Math.abs(co - TWO) < 1e-9) co = 0;
    picture(out, a, b, r > 0 ? co : 0, complex(a, b).replace(/\\,/g, ''));
    out.fit = Math.max(1, Math.abs(a), Math.abs(b));
    out.ok = true;
    return out;
  }

  if (task === 'euler') {
    if (!need('x0')) return fail('Give the angle, for example pi/3, 60deg or 2.');
    const th = input.x0;
    if (Math.abs(th) > 1e6) return fail('Give a smaller angle.');
    const c = zero(Math.cos(th)), s = zero(Math.sin(th));
    const T = rad(th), ec = exact(c), es = exact(s);
    const E = eTo;
    const value = plus(ec, es, c === 0, s === 0);
    out.result.push({ label: "Euler's formula at this angle", tex: `${E(T)} = \\cos ${paren(T)} + i\\sin ${paren(T)}` });
    out.result.push({ label: 'Value', tex: `${E(T)} = ${value}${/sqrt|frac/.test(value) ? ` \\approx ${complex(c, s)}` : ''}` });
    out.result.push({ label: 'The angle', tex: `\\theta = ${T}${/\\pi|^0$/.test(T) ? '' : ' \\text{ rad}'} = ${deg(th)}` });
    out.result.push({ label: 'Modulus', tex: `\\left|${E(T)}\\right| = \\sqrt{\\cos^2\\theta + \\sin^2\\theta} = 1` });
    out.result.push({ label: 'Conjugate', tex: `${E(rad(-th))} = ${plus(ec, exact(-s), c === 0, s === 0)}` });
    out.steps.push("**Euler's formula** says $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ for every real angle $\\theta$, measured in radians.",
      `Here $\\theta = ${T}$${/\\pi|^0$/.test(T) ? '' : T === '1' || T === '-1' ? ' radian' : ' radians'}, which is $${deg(th)}$. So the real part is $\\cos\\theta = ${ec}$ (blue) and the imaginary part is $\\sin\\theta = ${es}$ (amber).`,
      `On the complex plane $e^{i\\theta}$ is the point of the unit circle at angle $\\theta$: its distance from the origin is $\\sqrt{\\cos^2\\theta + \\sin^2\\theta} = 1$, whatever the angle.`);
    if (Math.abs(c + 1) < 1e-12 && s === 0) out.steps.push("At $\\theta = \\pi$ (or any odd multiple of it) the point is $-1$. This is **Euler's identity**: $e^{i\\pi} + 1 = 0$.");
    else if (Math.abs(c - 1) < 1e-12 && s === 0 && Math.abs(th) > 1e-9) out.steps.push('A whole number of full turns brings the point back to $1$: $e^{2\\pi i} = 1$.');
    else if (c === 0) out.steps.push(`The point is on the imaginary axis: $e^{i\\pi/2} = i$ and $e^{-i\\pi/2} = -i$.`);
    out.steps.push('Turning by the opposite angle mirrors the point in the real axis: $e^{-i\\theta} = \\cos\\theta - i\\sin\\theta$, the **conjugate**. Adding and subtracting the two gives $\\cos\\theta = \\dfrac{e^{i\\theta} + e^{-i\\theta}}{2}$ and $\\sin\\theta = \\dfrac{e^{i\\theta} - e^{-i\\theta}}{2i}$.',
      'Angles that differ by a full turn give the same point, so $e^{i\\theta}$ repeats with period $2\\pi$.');
    out.rows.push({ id: 'gen-circle', text: 'x^2 + y^2 = 1', color: '#64748b', width: 1.75, label: 'unit circle', tex: '|z| = 1' });
    const TWO = 2 * Math.PI; let co = th - TWO * Math.floor(th / TWO); if (Math.abs(co - TWO) < 1e-9) co = 0;
    if (co > 1e-9) out.marks.push(wedge(co, 0.22));
    out.marks.push({ type: 'segment', x: 0, y: 0, x2: c, y2: s, color: NAVY, width: 2.5 });
    out.marks.push({ type: 'segment', x: 0, y: 0, x2: c, y2: 0, color: BLUE, width: 3 });
    out.marks.push({ type: 'segment', x: c, y: 0, x2: c, y2: s, color: AMBER, width: 3 });
    out.marks.push({ type: 'point', x: c, y: -s, color: NAVY, radius: 4.5 });
    out.marks.push({ type: 'point', x: c, y: s, style: 'solid', color: NAVY, radius: 5.5, label: complex(c, s).replace(/\\,/g, '') });
    out.ok = true;
    return out;
  }
  return fail(`Unknown task "${task}".`);
}
