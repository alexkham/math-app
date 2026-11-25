// Graph Studio — engine: arithmetic with complex numbers, for "Calculator with graph"
//
// Nine tasks, each the calculator twin of a complex numbers visual tool.
// The first number is z₁ = a + bi, the second z₂ = h + ki, a whole number n is x0.
//
//   cadd, csub    a, b, h, k    z₁ + z₂, z₁ − z₂ with the parallelogram
//   cmul          a, b, h, k    z₁ · z₂: by parts, and by moduli and arguments
//   cdiv          a, b, h, k    z₁ / z₂ through the conjugate of the divisor
//   conj          a, b          the conjugate, the modulus, z · z̄, the reciprocal
//   cdist         a, b, h, k    the distance |z₁ − z₂| and the midpoint
//   cpower        a, b, x0      zⁿ by De Moivre's theorem
//   croots        a, b, x0      the n nth roots of z
//   ipower        x0            iⁿ from the cycle of four
//
// None takes a function (noF). Every answer carries `fit`, the size of the
// picture, and the shell zooms so that all of it is in view.
// Pure JavaScript: no React, no DOM.

import { rad, deg } from './compute-trig.js';
import { PLANE, dec, zero, paren, complex, rootTex, place, eTo } from './compute-complex.js';

const TWO = { a: 'Re z₁', b: 'Im z₁', h: 'Re z₂', k: 'Im z₂' };
const ONE = { a: 'Real part a', b: 'Imaginary part b' };
export const COMPLEX_ARITHMETIC_TASKS = [
  { id: 'cadd', label: 'Add', needs: ['a', 'b', 'h', 'k'], noF: true, labels: TWO, view: PLANE },
  { id: 'csub', label: 'Subtract', needs: ['a', 'b', 'h', 'k'], noF: true, labels: TWO, view: PLANE },
  { id: 'cmul', label: 'Multiply complex numbers', needs: ['a', 'b', 'h', 'k'], noF: true, labels: TWO, view: PLANE },
  { id: 'cdiv', label: 'Divide complex numbers', needs: ['a', 'b', 'h', 'k'], noF: true, labels: TWO, view: PLANE },
  { id: 'conj', label: 'Conjugate and modulus', needs: ['a', 'b'], noF: true, labels: ONE, view: PLANE },
  { id: 'cdist', label: 'Distance and midpoint', needs: ['a', 'b', 'h', 'k'], noF: true, labels: TWO, view: PLANE },
  { id: 'cpower', label: 'Power', needs: ['a', 'b', 'x0'], noF: true, labels: { ...ONE, x0: 'Power n' }, view: PLANE },
  { id: 'croots', label: 'Roots', needs: ['a', 'b', 'x0'], noF: true, labels: { ...ONE, x0: 'Root n' }, view: PLANE },
  { id: 'ipower', label: 'Powers of i', needs: ['x0'], noF: true, labels: { x0: 'Power n' }, view: { cx: 0, cy: 0, ux: 0.0058, uy: 0.0058 } }
];

const BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8';
const whole = v => Math.abs(v - Math.round(v)) < 1e-9;
const gcd = (p, q) => { p = Math.abs(p); q = Math.abs(q); while (q) [p, q] = [q, p % q]; return p; };
// p/q in lowest terms when both are whole numbers; a decimal otherwise
function frac(p, q) {
  if (!whole(p) || !whole(q) || Math.abs(p) > 1e9 || Math.abs(q) > 1e9) return dec(p / q);
  p = Math.round(p); q = Math.round(q);
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q) || 1; p /= g; q /= g;
  return q === 1 ? String(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}
// a + bi where the two parts are already written (the second may start with a minus)
function join(aTex, bTex) {
  const aZero = aTex === '0', bZero = bTex === '0';
  if (bZero) return aTex;
  const neg = bTex.startsWith('-'), size = neg ? bTex.slice(1) : bTex;
  const im = size === '1' ? 'i' : `${size}\\,i`;
  if (aZero) return (neg ? '-' : '') + im;
  return `${aTex} ${neg ? '-' : '+'} ${im}`;
}
const br = (a, b) => `(${complex(a, b)})`;
const label = (a, b) => complex(a, b).replace(/\\,/g, '');
const arg = (a, b) => Math.atan2(b, a);
const mod = (a, b) => Math.hypot(a, b);
const modTex = (a, b) => rootTex(a * a + b * b) || dec(mod(a, b));
const vec = (a, b, color, width = 2.5, dashed = false) => ({ type: 'segment', x: 0, y: 0, x2: a, y2: b, color, width, ...(dashed ? { dashed: true } : {}) });
const pt = (a, b, color, text, solid = true) => ({ type: 'point', x: a, y: b, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(text ? { label: text } : {}) });
// a base that needs brackets before a power is put on it
const base = t => (/^[\d.]+$/.test(t) ? t : `\\left(${t}\\right)`);
// the nth root sign (a plain one for square roots)
const nth = (n, t) => (n === 2 ? `\\sqrt{${t}}` : `\\sqrt[${n}]{${t}}`);
const size = (...v) => Math.max(1, ...v.map(Math.abs));

// ============================================================
export function complexArithmeticTask(task, input, ctx) {
  const { fail, out } = ctx;
  const need = (...names) => names.every(n => Number.isFinite(input[n]));
  const big = (...names) => names.some(n => Math.abs(input[n]) > 1e6);
  const a = zero(input.a), b = zero(input.b), h = zero(input.h), k = zero(input.k);
  const two = () => (!need('a', 'b', 'h', 'k') ? 'Give both numbers: the real and imaginary part of z₁ and of z₂.' : big('a', 'b', 'h', 'k') ? 'Give smaller numbers.' : null);
  const one = () => (!need('a', 'b') ? 'Give the real part a and the imaginary part b.' : big('a', 'b') ? 'Give smaller numbers.' : null);
  const done = (...extent) => { out.fit = size(...extent); out.ok = true; return out; };

  if (task === 'cadd' || task === 'csub') {
    const bad = two(); if (bad) return fail(bad);
    const add = task === 'cadd', s = add ? 1 : -1, sign = add ? '+' : '-';
    const x = zero(a + s * h), y = zero(b + s * k);
    out.result.push({ label: add ? 'Sum' : 'Difference', tex: `${br(a, b)} ${sign} ${br(h, k)} = ${complex(x, y)}` });
    out.result.push({ label: 'Real part', tex: `${paren(dec(a))} ${sign} ${paren(dec(h))} = ${dec(x)}` });
    out.result.push({ label: 'Imaginary part', tex: `${paren(dec(b))} ${sign} ${paren(dec(k))} = ${dec(y)}` });
    out.result.push({ label: 'Modulus of the result', tex: `|z_1 ${sign} z_2| = ${modTex(x, y)}${/sqrt/.test(modTex(x, y)) ? ` \\approx ${dec(mod(x, y))}` : ''}` });
    out.steps.push(`Complex numbers are ${add ? 'added' : 'subtracted'} part by part: real with real, imaginary with imaginary.`,
      `Real parts: $${paren(dec(a))} ${sign} ${paren(dec(h))} = ${dec(x)}$. Imaginary parts: $${paren(dec(b))} ${sign} ${paren(dec(k))} = ${dec(y)}$.`,
      `So $z_1 ${sign} z_2 = ${complex(x, y)}$.`);
    if (add) out.steps.push('On the plane this is the **parallelogram rule**: draw $z_1$ (navy) and $z_2$ (blue) from the origin, complete the parallelogram, and the sum (amber) is its diagonal.',
      `The sum is never longer than the two together: $|z_1 + z_2| = ${dec(mod(x, y))} \\le |z_1| + |z_2| = ${dec(mod(a, b) + mod(h, k))}$. This is the triangle inequality.`);
    else out.steps.push('On the plane the difference (amber) is the arrow that leads from $z_2$ to $z_1$, moved so that it starts at the origin. The dashed line is the same arrow in its place.',
      `Its length $|z_1 - z_2| = ${dec(mod(x, y))}$ is the distance between the two numbers.`);
    if (add) out.marks.push({ type: 'segment', x: a, y: b, x2: x, y2: y, color: GRAY, width: 1.5, dashed: true }, { type: 'segment', x: h, y: k, x2: x, y2: y, color: GRAY, width: 1.5, dashed: true });
    else out.marks.push({ type: 'segment', x: h, y: k, x2: a, y2: b, color: AMBER, width: 1.75, dashed: true });
    out.marks.push(vec(a, b, NAVY), vec(h, k, BLUE), vec(x, y, AMBER, 3), pt(a, b, NAVY, 'z₁'), pt(h, k, BLUE, 'z₂'), pt(x, y, AMBER, label(x, y)));
    return done(a, b, h, k, x, y);
  }

  if (task === 'cmul') {
    const bad = two(); if (bad) return fail(bad);
    const x = zero(a * h - b * k), y = zero(a * k + b * h);
    const t1 = arg(a, b), t2 = arg(h, k), nz = mod(a, b) > 0 && mod(h, k) > 0;
    out.result.push({ label: 'Product', tex: `${br(a, b)}${br(h, k)} = ${complex(x, y)}` });
    out.result.push({ label: 'Real part', tex: `ac - bd = ${paren(dec(a))} \\cdot ${paren(dec(h))} - ${paren(dec(b))} \\cdot ${paren(dec(k))} = ${dec(x)}` });
    out.result.push({ label: 'Imaginary part', tex: `ad + bc = ${paren(dec(a))} \\cdot ${paren(dec(k))} + ${paren(dec(b))} \\cdot ${paren(dec(h))} = ${dec(y)}` });
    if (nz) {
      out.result.push({ label: 'Moduli multiply', tex: `${dec(mod(a, b))} \\cdot ${dec(mod(h, k))} = ${dec(mod(x, y))}` });
      out.result.push({ label: 'Arguments add', tex: `${paren(deg(t1))} + ${paren(deg(t2))} = ${deg(t1 + t2)}${Math.abs(t1 + t2 - arg(x, y)) > 1e-9 ? ` \\;\\to\\; ${deg(arg(x, y))}` : ''}` });
    }
    out.steps.push(`Multiply out the brackets, each term by each: $${br(a, b)}${br(h, k)} = ${dec(a * h)} ${a * k < 0 ? '-' : '+'} ${dec(Math.abs(a * k))}\\,i ${b * h < 0 ? '-' : '+'} ${dec(Math.abs(b * h))}\\,i ${b * k < 0 ? '-' : '+'} ${dec(Math.abs(b * k))}\\,i^2$.`,
      `Since $i^2 = -1$, the last term becomes $${dec(-b * k)}$. Collect: real part $${dec(a * h)} ${-b * k < 0 ? '-' : '+'} ${dec(Math.abs(b * k))} = ${dec(x)}$, imaginary part $${dec(a * k)} ${b * h < 0 ? '-' : '+'} ${dec(Math.abs(b * h))} = ${dec(y)}$.`,
      `So $z_1 z_2 = ${complex(x, y)}$.`);
    if (nz) out.steps.push(`In polar form the same product is a stretch and a turn: the moduli multiply, $${dec(mod(a, b))} \\cdot ${dec(mod(h, k))} = ${dec(mod(x, y))}$, and the arguments add, $${deg(t1)} + ${paren(deg(t2))} = ${deg(t1 + t2)}$.`,
      'On the picture the product (amber) points in the direction of $z_1$ turned through the angle of $z_2$.');
    else out.steps.push('One of the numbers is $0$, so the product is $0$.');
    out.marks.push(vec(a, b, NAVY), vec(h, k, BLUE), vec(x, y, AMBER, 3), pt(a, b, NAVY, 'z₁'), pt(h, k, BLUE, 'z₂'), pt(x, y, AMBER, label(x, y)));
    return done(a, b, h, k, x, y);
  }

  if (task === 'cdiv') {
    const bad = two(); if (bad) return fail(bad);
    if (h === 0 && k === 0) return fail('The divisor z₂ is 0, and division by 0 is not defined.');
    const n = h * h + k * k, p = zero(a * h + b * k), q = zero(b * h - a * k), x = zero(p / n), y = zero(q / n);
    const exactForm = join(frac(p, n), frac(q, n)), decimal = complex(x, y);
    const t1 = arg(a, b), t2 = arg(h, k);
    out.result.push({ label: 'Quotient', tex: `\\frac{${complex(a, b)}}{${complex(h, k)}} = ${exactForm}${/frac/.test(exactForm) ? ` \\approx ${decimal}` : ''}` });
    out.result.push({ label: 'Top times the conjugate', tex: `${br(a, b)}${br(h, -k)} = ${complex(p, q)}` });
    out.result.push({ label: 'Bottom times the conjugate', tex: `${br(h, k)}${br(h, -k)} = ${dec(n)}` });
    if (mod(a, b) > 0) {
      out.result.push({ label: 'Moduli divide', tex: `\\frac{${dec(mod(a, b))}}{${dec(mod(h, k))}} = ${dec(mod(x, y))}` });
      out.result.push({ label: 'Arguments subtract', tex: `${paren(deg(t1))} - ${paren(deg(t2))} = ${deg(t1 - t2)}${Math.abs(t1 - t2 - arg(x, y)) > 1e-9 ? ` \\;\\to\\; ${deg(arg(x, y))}` : ''}` });
    }
    out.steps.push(`A complex number cannot stay in the denominator. Multiply the top and the bottom by the **conjugate** of the bottom, $${complex(h, -k)}$.`,
      `The bottom becomes real: $${br(h, k)}${br(h, -k)} = ${paren(dec(h))}^2 + ${paren(dec(k))}^2 = ${dec(n)}$.`,
      `The top is an ordinary product: $${br(a, b)}${br(h, -k)} = ${complex(p, q)}$.`,
      `Divide each part by $${dec(n)}$: $\\dfrac{${complex(p, q)}}{${dec(n)}} = ${exactForm}$.`);
    if (mod(a, b) > 0) out.steps.push(`In polar form the moduli divide and the arguments subtract: $${deg(t1)} - ${paren(deg(t2))} = ${deg(t1 - t2)}$. The quotient (amber) is $z_1$ turned back through the angle of $z_2$.`);
    out.marks.push(vec(a, b, NAVY), vec(h, k, BLUE), vec(x, y, AMBER, 3), pt(a, b, NAVY, 'z₁'), pt(h, k, BLUE, 'z₂'), pt(x, y, AMBER, label(x, y)));
    return done(a, b, h, k, x, y);
  }

  if (task === 'conj') {
    const bad = one(); if (bad) return fail(bad);
    const n = a * a + b * b, M = modTex(a, b);
    out.result.push({ label: 'Conjugate', tex: `\\overline{z} = ${complex(a, -b)}` });
    out.result.push({ label: 'Modulus', tex: `|z| = |\\overline{z}| = ${M}${/sqrt/.test(M) ? ` \\approx ${dec(Math.sqrt(n))}` : ''}` });
    out.result.push({ label: 'Product with the conjugate', tex: `z\\,\\overline{z} = ${paren(dec(a))}^2 + ${paren(dec(b))}^2 = ${dec(n)}` });
    out.result.push({ label: 'Sum and difference', tex: `z + \\overline{z} = ${dec(2 * a)}, \\qquad z - \\overline{z} = ${join('0', dec(2 * b))}` });
    if (n > 0) out.result.push({ label: 'Reciprocal', tex: `\\frac{1}{z} = \\frac{\\overline{z}}{|z|^2} = ${join(frac(a, n), frac(-b, n))}` });
    out.steps.push(`The **conjugate** keeps the real part and changes the sign of the imaginary part: $\\overline{${complex(a, b)}} = ${complex(a, -b)}$.`,
      'On the plane it is the mirror image in the real axis (the hollow dot). Both numbers are at the same distance from the origin, so they share a modulus and lie on one circle.',
      `The **modulus** is that distance: $|z| = \\sqrt{a^2 + b^2} = \\sqrt{${dec(n)}}${M === `\\sqrt{${dec(n)}}` ? '' : ` = ${M}`}$.`,
      `Multiplying a number by its conjugate removes $i$: $(a + bi)(a - bi) = a^2 + b^2 = ${dec(n)} = |z|^2$. This is what makes division possible.`,
      `Adding them leaves twice the real part, $${dec(2 * a)}$; subtracting leaves twice the imaginary part, $${join('0', dec(2 * b))}$.`);
    if (b === 0) out.steps.push('This number is real, so it is its own conjugate.');
    if (n > 0) out.rows.push({ id: 'gen-circle', text: `x^2 + y^2 = ${dec(n, 6)}`, color: '#94a3b8', width: 1.5, label: 'modulus', tex: `|z| = ${M}` });
    out.marks.push({ type: 'segment', x: a, y: b, x2: a, y2: -b, color: GRAY, width: 1.5, dashed: true }, vec(a, -b, GRAY, 1.75, true), vec(a, b, NAVY),
      { type: 'segment', x: 0, y: 0, x2: a, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: a, y: 0, x2: a, y2: b, color: AMBER, width: 3 },
      pt(a, -b, NAVY, b === 0 ? null : label(a, -b), false), pt(a, b, NAVY, label(a, b)));
    return done(a, b, Math.sqrt(n));
  }

  if (task === 'cdist') {
    const bad = two(); if (bad) return fail(bad);
    const dx = zero(a - h), dy = zero(b - k), n = dx * dx + dy * dy, M = rootTex(n) || dec(Math.sqrt(n));
    const mx = zero((a + h) / 2), my = zero((b + k) / 2);
    out.result.push({ label: 'Distance', tex: `|z_1 - z_2| = ${M}${/sqrt/.test(M) ? ` \\approx ${dec(Math.sqrt(n))}` : ''}` });
    out.result.push({ label: 'Difference', tex: `z_1 - z_2 = ${complex(dx, dy)}` });
    out.result.push({ label: 'Midpoint', tex: `\\frac{z_1 + z_2}{2} = ${join(frac(a + h, 2), frac(b + k, 2))}` });
    out.steps.push(`The distance between two complex numbers is the modulus of their difference. First subtract: $z_1 - z_2 = ${br(a, b)} - ${br(h, k)} = ${complex(dx, dy)}$.`,
      `Then take the modulus: $\\sqrt{${paren(dec(dx))}^2 + ${paren(dec(dy))}^2} = \\sqrt{${dec(n)}}${M === `\\sqrt{${dec(n)}}` ? '' : ` = ${M}`}$.`,
      'On the picture the two dashed legs are the differences of the real parts (blue) and of the imaginary parts (amber); the distance is the hypotenuse.',
      `The **midpoint** is the average of the two numbers, part by part: $\\dfrac{${paren(dec(a))} + ${paren(dec(h))}}{2} = ${dec(mx)}$ and $\\dfrac{${paren(dec(b))} + ${paren(dec(k))}}{2} = ${dec(my)}$.`,
      'The order does not matter: $|z_1 - z_2| = |z_2 - z_1|$.');
    out.marks.push({ type: 'segment', x: h, y: k, x2: a, y2: k, color: BLUE, width: 2, dashed: true }, { type: 'segment', x: a, y: k, x2: a, y2: b, color: AMBER, width: 2, dashed: true },
      { type: 'segment', x: a, y: b, x2: h, y2: k, color: NAVY, width: 2.75 }, pt(mx, my, AMBER, 'midpoint', false), pt(a, b, NAVY, 'z₁'), pt(h, k, NAVY, 'z₂'));
    return done(a, b, h, k);
  }

  if (task === 'cpower') {
    const bad = one(); if (bad) return fail(bad);
    if (!need('x0') || !whole(input.x0)) return fail('The power n must be a whole number, for example 3 or -2.');
    const n = Math.round(input.x0);
    if (Math.abs(n) > 60) return fail('Give a power between -60 and 60.');
    if (a === 0 && b === 0) {
      if (n <= 0) return fail(n === 0 ? '0 to the power 0 is not defined.' : '0 cannot be raised to a negative power: that would divide by 0.');
      out.result.push({ label: 'Power', tex: `0^{${n}} = 0` });
      out.steps.push('Zero times itself is zero.');
      out.marks.push(pt(0, 0, NAVY, '0'));
      return done(1);
    }
    const r = mod(a, b), th = arg(a, b), R = Math.pow(r, n), T = n * th;
    if (!Number.isFinite(R) || R > 1e15) return fail('The result is too large to show. Try a smaller power.');
    // whole parts and a small power: multiply exactly, so that no rounding shows
    let x, y;
    if (whole(a) && whole(b) && n >= 0 && R < 1e12) { x = 1; y = 0; for (let i = 0; i < n; i++) [x, y] = [x * a - y * b, x * b + y * a]; }
    else { x = R * Math.cos(T); y = R * Math.sin(T); if (Math.abs(x) < 1e-9 * R) x = 0; if (Math.abs(y) < 1e-9 * R) y = 0; }
    const M = modTex(a, b), Zn = `${br(a, b)}^{${n}}`;
    out.result.push({ label: 'Power', tex: `${Zn} = ${complex(x, y)}` });
    out.result.push({ label: 'Modulus', tex: `|z|^{${n}} = ${base(M)}^{${n}} = ${dec(R)}` });
    out.result.push({ label: 'Argument', tex: `${n} \\cdot ${paren(deg(th))} = ${deg(T)}${Math.abs(T - arg(x, y)) > 1e-6 && R > 0 ? ` \\;\\to\\; ${deg(arg(x, y))}` : ''}` });
    out.result.push({ label: 'In polar form', tex: `${dec(R)}\\left(\\cos ${paren(deg(T))} + i\\sin ${paren(deg(T))}\\right)` });
    out.steps.push(`Write the number in polar form: $z = ${complex(a, b)}$ has modulus $r = ${M}$ and argument $\\theta = ${deg(th)}$.`,
      "**De Moivre's theorem** says $\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta)$: raise the modulus to the power, multiply the argument by it.",
      `Modulus: $${base(M)}^{${n}} = ${dec(R)}$. Argument: $${n} \\cdot ${paren(deg(th))} = ${deg(T)}$.`,
      `Back in rectangular form: $${dec(R)}\\cos ${paren(deg(T))} = ${dec(x)}$ and $${dec(R)}\\sin ${paren(deg(T))} = ${dec(y)}$, so $z^{${n}} = ${complex(x, y)}$.`);
    if (n < 0) out.steps.push('A negative power is the reciprocal of the positive one: the modulus is inverted and the turn goes the other way.');
    if (n === 0) out.steps.push('Any number except $0$ to the power $0$ is $1$.');
    // the powers in between, as a trail
    const steps = Math.abs(n), trail = [];
    if (steps >= 2 && steps <= 24) for (let i = 2; i < steps; i++) { const m = Math.sign(n) * i; trail.push([Math.pow(r, m) * Math.cos(m * th), Math.pow(r, m) * Math.sin(m * th)]); }
    const far = Math.max(R, r, 1), shown = trail.filter(p => Math.hypot(p[0], p[1]) <= far * 1.05);
    for (const p of shown) out.marks.push({ type: 'point', x: p[0], y: p[1], color: GRAY, radius: 3.5 });
    out.marks.push(vec(a, b, NAVY), vec(x, y, AMBER, 3), pt(a, b, NAVY, 'z'), pt(x, y, AMBER, label(x, y)));
    return done(a, b, x, y);
  }

  if (task === 'croots') {
    const bad = one(); if (bad) return fail(bad);
    if (!need('x0') || !whole(input.x0) || input.x0 < 2 || input.x0 > 12) return fail('The root n must be a whole number from 2 to 12.');
    const n = Math.round(input.x0);
    if (a === 0 && b === 0) {
      out.result.push({ label: 'Roots', tex: `${nth(n, '0')} = 0` });
      out.steps.push('The only number whose power is $0$ is $0$ itself.');
      out.marks.push(pt(0, 0, NAVY, '0'));
      return done(1);
    }
    const r = mod(a, b), th = arg(a, b), R = Math.pow(r, 1 / n);
    const roots = [];
    for (let j = 0; j < n; j++) { const t = (th + 2 * Math.PI * j) / n; roots.push([zero(Number((R * Math.cos(t)).toFixed(10))), zero(Number((R * Math.sin(t)).toFixed(10))), t]); }
    out.result.push({ label: 'Modulus of every root', tex: `${nth(n, dec(r))} = ${dec(R)}` });
    out.result.push({ label: 'Arguments', tex: `\\frac{${deg(th)} + 360^\\circ k}{${n}}: \\quad ${roots.map(w => deg(w[2])).join(',\\; ')}` });
    roots.forEach((w, j) => out.result.push({ label: `Root ${j + 1} of ${n}`, tex: `w_{${j}} = ${complex(w[0], w[1])}` }));
    out.steps.push(`Write the number in polar form: $z = ${complex(a, b)}$ has modulus $r = ${dec(r)}$ and argument $\\theta = ${deg(th)}$.`,
      `A number $w$ with $w^{${n}} = z$ must have modulus $${nth(n, 'r')} = ${dec(R)}$, and ${n} times its argument must land on $\\theta$, possibly after whole turns.`,
      `So the arguments are $\\dfrac{\\theta + 360^\\circ k}{${n}}$ for $k = ${n === 2 ? '0, 1' : n === 3 ? '0, 1, 2' : `0, 1, \\ldots, ${n - 1}`}$. After that the angles repeat.`,
      `There are exactly **${n} roots**. They lie on one circle of radius $${dec(R)}$ and are spaced evenly, $${dec(360 / n, 2)}^\\circ$ apart, ${n === 2 ? 'opposite each other' : 'at the corners of a regular polygon'}.`);
    out.rows.push({ id: 'gen-circle', text: `x^2 + y^2 = ${dec(R * R, 8)}`, color: '#94a3b8', width: 1.5, label: 'roots', tex: `|w| = ${dec(R)}` });
    roots.forEach((w, j) => { const v = roots[(j + 1) % n]; if (n > 2) out.marks.push({ type: 'segment', x: w[0], y: w[1], x2: v[0], y2: v[1], color: BLUE, width: 1.5, dashed: true }); });
    out.marks.push(vec(a, b, NAVY, 2), pt(a, b, NAVY, 'z'));
    roots.forEach((w, j) => out.marks.push(vec(w[0], w[1], AMBER, 1.75), pt(w[0], w[1], AMBER, `w${String(j).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}`)));
    return done(a, b, R);
  }

  if (task === 'ipower') {
    if (!need('x0') || !whole(input.x0)) return fail('The power n must be a whole number, for example 23 or -3.');
    const n = Math.round(input.x0);
    if (Math.abs(n) > 1e9) return fail('Give a smaller power.');
    const rem = ((n % 4) + 4) % 4, q = (n - rem) / 4;
    const VAL = ['1', 'i', '-1', '-i'], P = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    out.result.push({ label: 'Power of i', tex: `i^{${n}} = ${VAL[rem]}` });
    out.result.push({ label: 'Divide the power by 4', tex: `${n} = 4 \\cdot ${paren(String(q))} + ${rem}` });
    out.result.push({ label: 'The cycle', tex: 'i^0 = 1, \\quad i^1 = i, \\quad i^2 = -1, \\quad i^3 = -i' });
    out.steps.push('The powers of $i$ repeat every four steps, because $i^4 = (i^2)^2 = (-1)^2 = 1$.',
      `So only the remainder of the power after division by $4$ matters. $${n} = 4 \\cdot ${paren(String(q))} + ${rem}$: the remainder is $${rem}$.`,
      `Therefore $i^{${n}} = (i^4)^{${q}} \\cdot i^{${rem}} = 1 \\cdot i^{${rem}} = ${VAL[rem]}$.`,
      'On the plane each multiplication by $i$ is a quarter turn counterclockwise round the unit circle: $1 \\to i \\to -1 \\to -i \\to 1$.');
    if (n < 0) out.steps.push('A negative power turns clockwise instead. The remainder is still taken between $0$ and $3$, which is why the quotient is negative.');
    out.rows.push({ id: 'gen-circle', text: 'x^2 + y^2 = 1', color: '#64748b', width: 1.75, label: 'unit circle', tex: '|z| = 1' });
    P.forEach((p, j) => { if (j !== rem) out.marks.push({ type: 'point', x: p[0], y: p[1], color: NAVY, radius: 4.5, label: VAL[j] }); });
    out.marks.push(vec(P[rem][0], P[rem][1], AMBER, 3), pt(P[rem][0], P[rem][1], AMBER, `i^${n} = ${VAL[rem]}`));
    out.ok = true;
    return out;
  }
  return fail(`Unknown task "${task}".`);
}
