// Graph Studio — engine: angles, arcs, identities and triangles, for "Calculator with graph"
//
// The calculator twins of the trigonometry visual tools that are not about graphs
// of functions. None takes a function (noF); angles are typed like everywhere on
// the site: 150deg, 5pi/6 or a plain number of radians.
//
//   angleinfo       x0            type, quadrant, reference angle, coterminal angles
//   anglepairs      x0            complement, supplement, explement
//   arcsector       a, x0         radius and central angle → arc length, sector area, chord, segment
//   doubleangle     x0            sin 2θ, cos 2θ, tan 2θ from sin θ and cos θ
//   halfangle       x0            sin θ/2, cos θ/2, tan θ/2, with the sign from the quadrant of θ/2
//   tripleangle     x0            sin 3θ, cos 3θ, tan 3θ
//   pythagorean     x0            the three Pythagorean identities at the angle
//   negativeangle   x0            the functions of −θ against those of θ
//   supplementary   x0            the functions of 180° − θ against those of θ
//   shiftidentity   x0            the functions of θ + 90° and θ + 180° against those of θ
//   trisss          a, b, h       three sides → the angles, area, perimeter
//   trisas          a, b, x0      two sides and the angle between them
//   triasa          a, x0, k      one side and the two angles at its ends
//
// Pure JavaScript: no React, no DOM.

import { exact, rad, deg } from './compute-trig.js';

const CIRCLE = { cx: 0, cy: 0, ux: 0.0058, uy: 0.0058 };
const ANGLE = { x0: 'Angle θ' };
export const TRIG_ANGLE_TASKS = [
  { id: 'angleinfo', label: 'Reference and coterminal angles', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'anglepairs', label: 'Complement and supplement', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'arcsector', label: 'Arc length and sector area', needs: ['a', 'x0'], noF: true, labels: { a: 'Radius r', x0: 'Angle θ' }, view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } },
  { id: 'doubleangle', label: 'Double angle', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'halfangle', label: 'Half angle', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'tripleangle', label: 'Triple angle', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'pythagorean', label: 'Pythagorean', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'negativeangle', label: 'Negative angle', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'supplementary', label: 'Supplementary angle', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'shiftidentity', label: 'Shift by 90° and 180°', needs: ['x0'], noF: true, labels: ANGLE, view: CIRCLE },
  { id: 'trisss', label: 'Three sides (SSS)', needs: ['a', 'b', 'h'], noF: true, labels: { a: 'Side a', b: 'Side b', h: 'Side c' }, view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } },
  { id: 'trisas', label: 'Two sides and the angle between (SAS)', needs: ['a', 'b', 'x0'], noF: true, labels: { a: 'Side a', b: 'Side b', x0: 'Angle C' }, view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } },
  { id: 'triasa', label: 'A side and its two angles (ASA)', needs: ['a', 'x0', 'k'], noF: true, labels: { a: 'Side c', x0: 'Angle A', k: 'Angle B' }, view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }
];

const BLUE = '#2563EB', NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8', GREEN = '#15803D';
const TWO = 2 * Math.PI;
const fin = v => typeof v === 'number' && Number.isFinite(v);
const dec = (v, n = 4) => { const r = Number(v.toFixed(n)); return String(Object.is(r, -0) ? 0 : r); };
const z = v => (Math.abs(v) < 1e-12 ? 0 : v);
const both = a => `${deg(a)} = ${rad(a)}${/\\pi|^0$/.test(rad(a)) ? '' : '\\text{ rad}'}`;
const turn = th => { let c = th - TWO * Math.floor(th / TWO); if (Math.abs(c - TWO) < 1e-9 || Math.abs(c) < 1e-9) c = 0; return c; };
const tanOf = th => { const c = z(Math.cos(th)); return c === 0 ? NaN : z(Math.sin(th)) / c; };
const P = t => (t.startsWith('-') ? `\\left(${t}\\right)` : t);
const circle = { id: 'gen-circle', text: 'x^2 + y^2 = 1', color: '#64748b', width: 1.75, label: 'unit circle', tex: '\\text{unit circle}' };
function wedge(from, to, size, color = BLUE) {
  const pts = [[0, 0]];
  for (let i = 0; i <= 48; i++) { const t = from + ((to - from) * i) / 48; pts.push([size * Math.cos(t), size * Math.sin(t)]); }
  return { type: 'polygon', points: pts, color, opacity: 0.16, stroke: color };
}
const ray = (th, color = NAVY, width = 2.5, dashed = false, len = 1) => ({ type: 'segment', x: 0, y: 0, x2: len * Math.cos(th), y2: len * Math.sin(th), color, width, ...(dashed ? { dashed: true } : {}) });
const tip = (th, label, color = NAVY, solid = true, len = 1) => ({ type: 'point', x: len * Math.cos(th), y: len * Math.sin(th), ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) });
const degLabel = a => `${dec((a * 180) / Math.PI, 2)}°`;

// ============================================================
export function trigAngleTask(task, input, ctx) {
  const { fail, out } = ctx;
  const need = n => fin(input[n]);
  const th = input.x0;
  const angleTasks = ['angleinfo', 'anglepairs', 'doubleangle', 'halfangle', 'tripleangle', 'pythagorean', 'negativeangle', 'supplementary', 'shiftidentity'];
  if (angleTasks.includes(task)) {
    if (!need('x0')) return fail('Give the angle, for example 150deg, 5pi/6 or 2.6.');
    if (Math.abs(th) > 1e6) return fail('Give a smaller angle.');
  }
  const s = fin(th) ? z(Math.sin(th)) : 0, c = fin(th) ? z(Math.cos(th)) : 0, t = fin(th) ? tanOf(th) : NaN;

  if (task === 'angleinfo') {
    const co = turn(th), d = (co * 180) / Math.PI;
    const onAxis = s === 0 || c === 0, q = onAxis ? 0 : (s > 0 ? (c > 0 ? 1 : 2) : (c < 0 ? 3 : 4));
    const ref = Math.min(co % Math.PI, Math.PI - (co % Math.PI));
    const mag = Math.abs(th), eq = (u, v) => Math.abs(u - v) < 1e-9;
    const kind = eq(mag, 0) ? 'zero angle' : mag < Math.PI / 2 - 1e-9 ? 'acute' : eq(mag, Math.PI / 2) ? 'right angle' : mag < Math.PI - 1e-9 ? 'obtuse' : eq(mag, Math.PI) ? 'straight angle' : mag < TWO - 1e-9 ? 'reflex' : eq(mag, TWO) ? 'full turn' : 'more than a full turn';
    const ROMAN = ['', 'I', 'II', 'III', 'IV'];
    const axis = s === 0 ? (c > 0 ? 'positive x-axis' : 'negative x-axis') : (s > 0 ? 'positive y-axis' : 'negative y-axis');
    out.result.push({ label: 'The angle', tex: both(th) });
    out.result.push({ label: 'Type', tex: `\\text{${kind}${th < -1e-9 ? ', measured clockwise' : ''}}` });
    out.result.push({ label: 'Quadrant', tex: onAxis ? `\\text{on the ${axis}}` : `\\text{quadrant ${ROMAN[q]}}` });
    out.result.push({ label: 'Reference angle', tex: onAxis ? (s === 0 ? '0^\\circ' : '90^\\circ') : both(ref) });
    out.result.push({ label: 'Coterminal angles', tex: `${deg(th + TWO)},\\quad ${deg(th - TWO)},\\quad \\theta + 360^\\circ k` });
    if (Math.abs(th - co) > 1e-9) out.result.push({ label: 'Between 0° and 360°', tex: both(co) });
    out.steps.push(`Draw the angle in standard position: its vertex at the origin, starting along the positive $x$-axis and turning ${th < 0 ? 'clockwise, because it is negative' : 'counterclockwise'}. The navy line is where it ends.`);
    if (Math.abs(th - co) > 1e-9) out.steps.push(`Whole turns do not change where an angle ends. ${th < 0 ? 'Adding' : 'Taking away'} $360^\\circ$ until the result lies between $0^\\circ$ and $360^\\circ$ gives $${deg(co)}$.`);
    out.steps.push(onAxis ? `The terminal side lies on the ${axis}, between two quadrants.` : `$${deg(co)}$ lies between $${(q - 1) * 90}^\\circ$ and $${q * 90}^\\circ$: **quadrant ${ROMAN[q]}**.`);
    if (!onAxis) out.steps.push(`The **reference angle** is the acute angle between the terminal side and the $x$-axis (amber): ${{ 1: `in quadrant I it is the angle itself, $${deg(ref)}$`, 2: `in quadrant II it is $180^\\circ - ${dec(d, 2)}^\\circ = ${deg(ref)}$`, 3: `in quadrant III it is $${dec(d, 2)}^\\circ - 180^\\circ = ${deg(ref)}$`, 4: `in quadrant IV it is $360^\\circ - ${dec(d, 2)}^\\circ = ${deg(ref)}$` }[q]}.`);
    out.steps.push(`**Coterminal** angles end in the same place. Add or take away any number of full turns: $${deg(th)} + 360^\\circ = ${deg(th + TWO)}$, $${deg(th)} - 360^\\circ = ${deg(th - TWO)}$, and so on.`,
      `The type is judged by the size of the turn, $${deg(Math.abs(th))}$: ${kind}.`);
    out.rows.push(circle);
    if (co > 1e-9) out.marks.push(wedge(0, co, 0.3));
    if (!onAxis) { const base = c > 0 ? (s > 0 ? 0 : TWO) : Math.PI; out.marks.push(wedge(Math.min(base, co), Math.max(base, co), 0.2, AMBER)); }
    out.marks.push(ray(0, GRAY, 1.5), ray(th), tip(th, degLabel(th)));
    out.ok = true;
    return out;
  }

  if (task === 'anglepairs') {
    const comp = Math.PI / 2 - th, supp = Math.PI - th, expl = TWO - th;
    const acute = th > 1e-9 && th < Math.PI / 2 - 1e-9, convex = th > 1e-9 && th < Math.PI - 1e-9;
    out.result.push({ label: 'The angle', tex: both(th) });
    out.result.push({ label: 'Complement', tex: `90^\\circ - \\theta = ${both(comp)}${acute ? '' : ' \\quad \\text{(not a positive angle)}'}` });
    out.result.push({ label: 'Supplement', tex: `180^\\circ - \\theta = ${both(supp)}${convex ? '' : ' \\quad \\text{(not a positive angle)}'}` });
    out.result.push({ label: 'Explement', tex: `360^\\circ - \\theta = ${both(expl)}` });
    out.result.push({ label: 'Cofunctions', tex: `\\sin\\theta = ${exact(s)} = \\cos(90^\\circ - \\theta), \\qquad \\cos\\theta = ${exact(c)} = \\sin(90^\\circ - \\theta)` });
    out.steps.push(`Two angles are **complementary** when they add up to $90^\\circ$. The complement of $${deg(th)}$ is $90^\\circ - ${P(deg(th))} = ${deg(comp)}$.`);
    if (!acute) out.steps.push('Only an acute angle has a positive complement; for other angles the subtraction still gives a number, but not an angle of a right triangle.');
    out.steps.push(`Two angles are **supplementary** when they add up to $180^\\circ$, a straight line. The supplement of $${deg(th)}$ is $180^\\circ - ${P(deg(th))} = ${deg(supp)}$.`,
      `The **explement** completes a full turn: $360^\\circ - ${P(deg(th))} = ${deg(expl)}$.`,
      `Complementary angles swap sine and cosine: $\\sin\\theta = \\cos(90^\\circ - \\theta)$. That is what the "co" in cosine means. Supplementary angles have the same sine: $\\sin(180^\\circ - \\theta) = \\sin\\theta = ${exact(s)}$.`);
    out.rows.push(circle);
    out.marks.push(wedge(0, th, 0.34), wedge(th, Math.PI / 2, 0.26, AMBER), wedge(th, Math.PI, 0.18, GREEN));
    out.marks.push(ray(0, GRAY, 1.5), ray(Math.PI / 2, AMBER, 1.5, true), ray(Math.PI, GREEN, 1.5, true), ray(th), tip(th, degLabel(th)));
    out.ok = true;
    return out;
  }

  if (task === 'arcsector') {
    if (!need('a') || !need('x0')) return fail('Give the radius and the central angle, for example 3 and 60deg.');
    const r = input.a;
    if (!(r > 0)) return fail('The radius must be a positive number.');
    if (r > 1e6) return fail('Give a smaller radius.');
    if (!(th > 0) || th > TWO + 1e-9) return fail('Give a central angle between 0 and 360deg (2pi).');
    const L = r * th, A = 0.5 * r * r * th, chord = 2 * r * Math.sin(th / 2), seg = 0.5 * r * r * (th - Math.sin(th));
    const R = dec(r), T = rad(th), piForm = v => { const k = v / Math.PI; for (const d of [1, 2, 3, 4, 6, 8, 12]) { const n = Math.round(k * d); if (n !== 0 && Math.abs(k - n / d) < 1e-9 && Math.abs(n) <= 2000) return `${d === 1 ? (n === 1 ? '' : n) + '\\pi' : `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`} \\approx ${dec(v)}`; } return dec(v); };
    out.result.push({ label: 'Arc length', tex: `s = r\\theta = ${R} \\cdot ${T} = ${piForm(L)}` });
    out.result.push({ label: 'Sector area', tex: `A = \\tfrac{1}{2}r^2\\theta = ${piForm(A)}` });
    out.result.push({ label: 'Chord', tex: `2r\\sin\\tfrac{\\theta}{2} = ${dec(chord)}` });
    out.result.push({ label: 'Segment area', tex: `\\tfrac{1}{2}r^2(\\theta - \\sin\\theta) = ${dec(seg)}` });
    out.result.push({ label: 'The angle', tex: both(th) });
    out.result.push({ label: 'Share of the circle', tex: `\\frac{\\theta}{2\\pi} = ${dec((th / TWO) * 100, 2)}\\%` });
    out.steps.push(`Both formulas need the angle in **radians**: $\\theta = ${T}$${/\\pi|^0$/.test(T) ? '' : ' rad'}, which is $${deg(th)}$.`,
      `**Arc length.** One radian is the angle whose arc is as long as the radius, so an angle of $\\theta$ radians cuts an arc $s = r\\theta = ${R} \\cdot ${T} = ${dec(L)}$.`,
      `**Sector area.** The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the whole disc $\\pi r^2$, which simplifies to $A = \\dfrac{1}{2}r^2\\theta = ${dec(A)}$.`,
      `**Chord.** The straight line joining the ends of the arc (amber) is $2r\\sin\\dfrac{\\theta}{2} = ${dec(chord)}$, always shorter than the arc.`,
      `**Segment.** The part of the sector beyond the chord: sector minus triangle, $${dec(A)} - ${dec(0.5 * r * r * Math.sin(th))} = ${dec(seg)}$.`);
    out.rows.push({ id: 'gen-circle', text: `x^2 + y^2 = ${dec(r * r, 8)}`, color: '#94a3b8', width: 1.5, label: 'circle', tex: `r = ${R}` });
    const arc = []; for (let i = 0; i <= 72; i++) { const u = (th * i) / 72; arc.push([r * Math.cos(u), r * Math.sin(u)]); }
    out.marks.push({ type: 'polygon', points: [[0, 0], ...arc], color: BLUE, opacity: 0.18, stroke: BLUE });
    for (let i = 0; i < arc.length - 1; i++) out.marks.push({ type: 'segment', x: arc[i][0], y: arc[i][1], x2: arc[i + 1][0], y2: arc[i + 1][1], color: NAVY, width: 3.5 });
    out.marks.push({ type: 'segment', x: r, y: 0, x2: r * Math.cos(th), y2: r * Math.sin(th), color: AMBER, width: 2, dashed: true });
    out.marks.push({ type: 'point', x: r * Math.cos(th / 2), y: r * Math.sin(th / 2), style: 'solid', color: NAVY, radius: 4, label: `s = ${dec(L, 2)}` });
    out.fit = r;
    out.ok = true;
    return out;
  }

  if (task === 'doubleangle' || task === 'tripleangle' || task === 'halfangle') {
    const k = task === 'doubleangle' ? 2 : task === 'tripleangle' ? 3 : 0.5, big = k * th;
    const S = z(Math.sin(big)), C = z(Math.cos(big)), T = tanOf(big);
    const name = k === 2 ? '2\\theta' : k === 3 ? '3\\theta' : '\\tfrac{\\theta}{2}';
    out.result.push({ label: 'The angle', tex: `\\theta = ${both(th)}, \\qquad ${name} = ${deg(big)}` });
    out.result.push({ label: 'Starting values', tex: `\\sin\\theta = ${exact(s)}, \\qquad \\cos\\theta = ${exact(c)}` });
    if (k === 2) {
      out.result.push({ label: 'Sine', tex: `\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = ${exact(S)}` });
      out.result.push({ label: 'Cosine', tex: `\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = ${exact(C)}` });
      out.result.push({ label: 'Tangent', tex: `\\tan 2\\theta = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta} = ${exact(T)}` });
      out.steps.push(`**Sine.** $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = 2 \\cdot ${P(exact(s))} \\cdot ${P(exact(c))} = ${exact(S)}$.`,
        `**Cosine.** $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = ${dec(c * c)} - ${dec(s * s)} = ${exact(C)}$. The same value comes from $2\\cos^2\\theta - 1$ and from $1 - 2\\sin^2\\theta$.`,
        fin(T) && fin(t) ? `**Tangent.** $\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\dfrac{${dec(2 * t)}}{${dec(1 - t * t)}} = ${exact(T)}$.` : `**Tangent.** ${fin(T) ? `$\\tan\\theta$ is undefined here, so use $\\tan 2\\theta = \\dfrac{\\sin 2\\theta}{\\cos 2\\theta} = ${exact(T)}$.` : '$\\cos 2\\theta = 0$, so $\\tan 2\\theta$ is undefined.'}`,
        `Check: $2\\theta = ${deg(big)}$, and directly $\\sin ${P(deg(big))} = ${exact(S)}$, $\\cos ${P(deg(big))} = ${exact(C)}$.`,
        'The formulas come from the angle-sum formulas with both angles equal: $\\sin(\\theta + \\theta) = \\sin\\theta\\cos\\theta + \\cos\\theta\\sin\\theta$.');
    } else if (k === 3) {
      out.result.push({ label: 'Sine', tex: `\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta = ${exact(S)}` });
      out.result.push({ label: 'Cosine', tex: `\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta = ${exact(C)}` });
      out.result.push({ label: 'Tangent', tex: `\\tan 3\\theta = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta} = ${exact(T)}` });
      out.steps.push(`**Sine.** $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta = ${dec(3 * s)} - ${P(dec(4 * s * s * s))} = ${exact(S)}$.`,
        `**Cosine.** $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta = ${dec(4 * c * c * c)} - ${P(dec(3 * c))} = ${exact(C)}$.`,
        fin(T) && fin(t) ? `**Tangent.** $\\tan 3\\theta = \\dfrac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta} = \\dfrac{${dec(3 * t - t * t * t)}}{${dec(1 - 3 * t * t)}} = ${exact(T)}$.` : `**Tangent.** ${fin(T) ? `$\\tan\\theta$ is undefined here, so use $\\dfrac{\\sin 3\\theta}{\\cos 3\\theta} = ${exact(T)}$.` : '$\\cos 3\\theta = 0$, so $\\tan 3\\theta$ is undefined.'}`,
        `Check: $3\\theta = ${deg(big)}$, and directly $\\sin ${P(deg(big))} = ${exact(S)}$, $\\cos ${P(deg(big))} = ${exact(C)}$.`,
        'The formulas come from $\\sin(2\\theta + \\theta)$ and $\\cos(2\\theta + \\theta)$, with the double-angle formulas put in and everything rewritten in one function.');
    } else {
      const half = turn(big), q = half < Math.PI / 2 ? 'I' : half < Math.PI ? 'II' : half < 1.5 * Math.PI ? 'III' : 'IV';
      const sg = v => (v < 0 ? '-' : '+');
      out.result.push({ label: 'Sine', tex: `\\sin\\tfrac{\\theta}{2} = ${sg(S)}\\sqrt{\\frac{1 - \\cos\\theta}{2}} = ${exact(S)}` });
      out.result.push({ label: 'Cosine', tex: `\\cos\\tfrac{\\theta}{2} = ${sg(C)}\\sqrt{\\frac{1 + \\cos\\theta}{2}} = ${exact(C)}` });
      out.result.push({ label: 'Tangent', tex: `\\tan\\tfrac{\\theta}{2} = \\frac{\\sin\\theta}{1 + \\cos\\theta} = ${exact(T)}` });
      out.result.push({ label: 'Where the half angle lies', tex: `\\tfrac{\\theta}{2} = ${deg(big)} \\quad \\text{quadrant ${q}}` });
      out.steps.push(`**Sine.** $\\sin\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1 - \\cos\\theta}{2}} = \\pm\\sqrt{\\dfrac{1 - ${P(dec(c))}}{2}} = \\pm ${dec(Math.abs(S))}$.`,
        `**Cosine.** $\\cos\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1 + \\cos\\theta}{2}} = \\pm\\sqrt{\\dfrac{1 + ${P(dec(c))}}{2}} = \\pm ${dec(Math.abs(C))}$.`,
        `**The sign** is not given by the formula. It comes from the quadrant of the half angle: $\\dfrac{\\theta}{2} = ${deg(big)}$ lies in quadrant ${q}, where sine is ${S < 0 ? 'negative' : 'positive'} and cosine is ${C < 0 ? 'negative' : 'positive'}.`,
        fin(T) ? `**Tangent** needs no sign choice: $\\tan\\dfrac{\\theta}{2} = \\dfrac{\\sin\\theta}{1 + \\cos\\theta}${Math.abs(1 + c) > 1e-9 ? ` = \\dfrac{${dec(s)}}{${dec(1 + c)}} = ${exact(T)}` : ` = ${exact(T)}`}$.` : '**Tangent.** $\\cos\\dfrac{\\theta}{2} = 0$, so the tangent of the half angle is undefined.',
        'The formulas are the double-angle formulas for cosine read backwards: $\\cos\\theta = 1 - 2\\sin^2\\dfrac{\\theta}{2} = 2\\cos^2\\dfrac{\\theta}{2} - 1$.');
    }
    out.rows.push(circle);
    out.marks.push(wedge(0, turn(th), 0.24), ray(0, GRAY, 1.5), ray(th, GRAY, 2, true), tip(th, 'θ', GRAY, false), ray(big, NAVY),
      { type: 'segment', x: 0, y: 0, x2: C, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: C, y: 0, x2: C, y2: S, color: AMBER, width: 3 }, tip(big, k === 2 ? '2θ' : k === 3 ? '3θ' : 'θ/2'));
    out.ok = true;
    return out;
  }

  if (task === 'pythagorean') {
    const sec = c === 0 ? NaN : 1 / c, csc = s === 0 ? NaN : 1 / s, cot = s === 0 ? NaN : c / s;
    out.result.push({ label: 'The angle', tex: both(th) });
    out.result.push({ label: 'Sine and cosine', tex: `\\sin^2\\theta + \\cos^2\\theta = ${dec(s * s)} + ${dec(c * c)} = 1` });
    out.result.push({ label: 'Tangent and secant', tex: fin(t) ? `1 + \\tan^2\\theta = 1 + ${dec(t * t)} = ${dec(sec * sec)} = \\sec^2\\theta` : '\\text{not defined here: } \\cos\\theta = 0' });
    out.result.push({ label: 'Cotangent and cosecant', tex: fin(cot) ? `1 + \\cot^2\\theta = 1 + ${dec(cot * cot)} = ${dec(csc * csc)} = \\csc^2\\theta` : '\\text{not defined here: } \\sin\\theta = 0' });
    out.result.push({ label: 'The values used', tex: `\\sin\\theta = ${exact(s)}, \\quad \\cos\\theta = ${exact(c)}, \\quad \\tan\\theta = ${exact(t)}` });
    out.steps.push('The angle ends at the point $(\\cos\\theta,\\ \\sin\\theta)$ of the unit circle. The blue leg is $\\cos\\theta$, the amber leg is $\\sin\\theta$, and the navy radius is $1$.',
      `These three form a right triangle, so by the Pythagorean theorem $\\sin^2\\theta + \\cos^2\\theta = 1$. Here: $${dec(s * s)} + ${dec(c * c)} = 1$.`,
      'Divide that identity by $\\cos^2\\theta$ to get $\\tan^2\\theta + 1 = \\sec^2\\theta$. It holds wherever $\\cos\\theta \\ne 0$.',
      'Divide it by $\\sin^2\\theta$ instead to get $1 + \\cot^2\\theta = \\csc^2\\theta$. It holds wherever $\\sin\\theta \\ne 0$.',
      'The identities hold for every angle, which is why the result does not depend on what you typed.');
    out.rows.push(circle);
    out.marks.push(wedge(0, turn(th), 0.22), ray(th), { type: 'segment', x: 0, y: 0, x2: c, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: c, y: 0, x2: c, y2: s, color: AMBER, width: 3 }, tip(th, `(${dec(c, 3)}, ${dec(s, 3)})`));
    out.ok = true;
    return out;
  }

  if (task === 'negativeangle' || task === 'supplementary') {
    const neg = task === 'negativeangle', other = neg ? -th : Math.PI - th;
    const S = z(Math.sin(other)), C = z(Math.cos(other)), T = tanOf(other), name = neg ? '-\\theta' : '180^\\circ - \\theta';
    out.result.push({ label: 'The two angles', tex: `\\theta = ${deg(th)}, \\qquad ${name} = ${deg(other)}` });
    out.result.push({ label: 'Sine', tex: `\\sin(${name}) = ${neg ? '-' : ''}\\sin\\theta: \\quad ${exact(S)} = ${neg ? '-' : ''}${P(exact(s))}` });
    out.result.push({ label: 'Cosine', tex: `\\cos(${name}) = ${neg ? '' : '-'}\\cos\\theta: \\quad ${exact(C)} = ${neg ? '' : '-'}${P(exact(c))}` });
    out.result.push({ label: 'Tangent', tex: fin(t) ? `\\tan(${name}) = -\\tan\\theta: \\quad ${exact(T)} = -${P(exact(t))}` : '\\tan\\theta \\text{ is undefined here}' });
    out.result.push({ label: 'Reciprocals', tex: neg ? '\\csc(-\\theta) = -\\csc\\theta, \\quad \\sec(-\\theta) = \\sec\\theta, \\quad \\cot(-\\theta) = -\\cot\\theta' : '\\csc(180^\\circ - \\theta) = \\csc\\theta, \\quad \\sec = -\\sec\\theta, \\quad \\cot = -\\cot\\theta' });
    if (neg) out.steps.push('A negative angle turns clockwise. On the unit circle $-\\theta$ ends at the mirror image of $\\theta$ in the $x$-axis (the hollow dot).',
      `The mirror keeps the $x$-coordinate and flips the $y$-coordinate. So the cosine is unchanged, $\\cos(-\\theta) = \\cos\\theta = ${exact(c)}$, and the sine changes sign, $\\sin(-\\theta) = -\\sin\\theta = ${exact(S)}$.`,
      'The tangent is sine over cosine, so it changes sign too.',
      'In the language of functions: cosine and secant are **even**; sine, tangent, cosecant and cotangent are **odd**.');
    else out.steps.push('The supplement $180^\\circ - \\theta$ ends at the mirror image of $\\theta$ in the $y$-axis (the hollow dot).',
      `The mirror keeps the $y$-coordinate and flips the $x$-coordinate. So the sine is unchanged, $\\sin(180^\\circ - \\theta) = \\sin\\theta = ${exact(s)}$, and the cosine changes sign, $\\cos(180^\\circ - \\theta) = -\\cos\\theta = ${exact(C)}$.`,
      'The tangent is sine over cosine, so it changes sign.',
      'This is why two different angles of a triangle can have the same sine, the source of the ambiguous case of the law of sines.');
    out.rows.push(circle);
    out.marks.push({ type: 'segment', x: c, y: s, x2: C, y2: S, color: GRAY, width: 1.5, dashed: true }, ray(0, GRAY, 1.5), ray(other, AMBER, 2.25), ray(th), tip(other, degLabel(other), AMBER, false), tip(th, degLabel(th)));
    out.ok = true;
    return out;
  }

  if (task === 'shiftidentity') {
    const q = th + Math.PI / 2, h = th + Math.PI;
    out.result.push({ label: 'The angle', tex: both(th) });
    out.result.push({ label: 'Quarter turn, sine', tex: `\\sin(\\theta + 90^\\circ) = \\cos\\theta: \\quad ${exact(z(Math.sin(q)))} = ${exact(c)}` });
    out.result.push({ label: 'Quarter turn, cosine', tex: `\\cos(\\theta + 90^\\circ) = -\\sin\\theta: \\quad ${exact(z(Math.cos(q)))} = -${P(exact(s))}` });
    out.result.push({ label: 'Half turn', tex: `\\sin(\\theta + 180^\\circ) = -\\sin\\theta = ${exact(z(Math.sin(h)))}, \\qquad \\cos(\\theta + 180^\\circ) = -\\cos\\theta = ${exact(z(Math.cos(h)))}` });
    out.result.push({ label: 'Full turn', tex: `\\sin(\\theta + 360^\\circ) = \\sin\\theta = ${exact(s)}, \\qquad \\cos(\\theta + 360^\\circ) = \\cos\\theta = ${exact(c)}` });
    out.result.push({ label: 'Tangent', tex: fin(t) ? `\\tan(\\theta + 180^\\circ) = \\tan\\theta = ${exact(t)}` : '\\tan\\theta \\text{ is undefined here}' });
    out.steps.push(`The angle $\\theta = ${deg(th)}$ ends at the point $(${exact(c)},\\ ${exact(s)})$ (navy).`,
      `A **quarter turn** more sends $(x,\\ y)$ to $(-y,\\ x)$: the amber point is $(${exact(z(Math.cos(q)))},\\ ${exact(z(Math.sin(q)))})$. Its $y$-coordinate is the old $x$, so $\\sin(\\theta + 90^\\circ) = \\cos\\theta$; its $x$-coordinate is minus the old $y$, so $\\cos(\\theta + 90^\\circ) = -\\sin\\theta$.`,
      `A **half turn** sends $(x,\\ y)$ to the opposite point $(-x,\\ -y)$ (hollow): both sine and cosine change sign.`,
      'The tangent is their ratio, so after a half turn the two minus signs cancel: the tangent has period $180^\\circ$.',
      'A **full turn** brings the point back: sine and cosine have period $360^\\circ$.');
    out.rows.push(circle);
    out.marks.push(wedge(th, q, 0.26, AMBER), ray(0, GRAY, 1.5), ray(h, GRAY, 2, true), tip(h, 'θ + 180°', GRAY, false), ray(q, AMBER, 2.25), tip(q, 'θ + 90°', AMBER), ray(th), tip(th, 'θ'));
    out.ok = true;
    return out;
  }

  if (task === 'trisss' || task === 'trisas' || task === 'triasa') {
    let a, b, cSide, A, B, C;
    if (task === 'trisss') {
      if (!need('a') || !need('b') || !need('h')) return fail('Give the three sides, for example 3, 4 and 5.');
      a = input.a; b = input.b; cSide = input.h;
      if (!(a > 0 && b > 0 && cSide > 0)) return fail('Every side must be a positive number.');
      if (a + b <= cSide + 1e-12 || a + cSide <= b + 1e-12 || b + cSide <= a + 1e-12) return fail('These lengths do not make a triangle: each side must be shorter than the other two together.');
      A = Math.acos((b * b + cSide * cSide - a * a) / (2 * b * cSide)); B = Math.acos((a * a + cSide * cSide - b * b) / (2 * a * cSide)); C = Math.PI - A - B;
      out.steps.push(`With three sides known, the **law of cosines** gives each angle: $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{${dec(b * b)} + ${dec(cSide * cSide)} - ${dec(a * a)}}{${dec(2 * b * cSide)}} = ${dec(Math.cos(A))}$, so $A = ${deg(A)}$.`,
        `In the same way $\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} = ${dec(Math.cos(B))}$, so $B = ${deg(B)}$.`,
        `The angles of a triangle add up to $180^\\circ$: $C = 180^\\circ - ${dec((A * 180) / Math.PI, 2)}^\\circ - ${dec((B * 180) / Math.PI, 2)}^\\circ = ${deg(C)}$.`);
    } else if (task === 'trisas') {
      if (!need('a') || !need('b') || !need('x0')) return fail('Give two sides and the angle between them, for example 5, 7 and 60deg.');
      a = input.a; b = input.b; C = input.x0;
      if (!(a > 0 && b > 0)) return fail('Both sides must be positive numbers.');
      if (!(C > 0 && C < Math.PI - 1e-9)) return fail('The angle must be between 0 and 180deg. For degrees type deg after the number.');
      cSide = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C));
      A = Math.acos((b * b + cSide * cSide - a * a) / (2 * b * cSide)); B = Math.PI - A - C;
      out.steps.push(`Two sides and the angle between them: the **law of cosines** gives the third side. $c^2 = a^2 + b^2 - 2ab\\cos C = ${dec(a * a)} + ${dec(b * b)} - ${dec(2 * a * b)} \\cdot ${P(dec(Math.cos(C)))} = ${dec(cSide * cSide)}$, so $c = ${dec(cSide)}$.`,
        `Now all three sides are known. The law of cosines again: $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = ${dec(Math.cos(A))}$, so $A = ${deg(A)}$.`,
        `The last angle: $B = 180^\\circ - ${dec((A * 180) / Math.PI, 2)}^\\circ - ${dec((C * 180) / Math.PI, 2)}^\\circ = ${deg(B)}$.`);
    } else {
      if (!need('a') || !need('x0') || !need('k')) return fail('Give a side and the angles at its two ends, for example 6, 50deg and 60deg.');
      cSide = input.a; A = input.x0; B = input.k;
      if (!(cSide > 0)) return fail('The side must be a positive number.');
      if (!(A > 0 && B > 0)) return fail('Both angles must be positive. For degrees type deg after the number.');
      if (A + B >= Math.PI - 1e-9) return fail('The two angles must add up to less than 180deg, or the sides never meet.');
      C = Math.PI - A - B; a = (cSide * Math.sin(A)) / Math.sin(C); b = (cSide * Math.sin(B)) / Math.sin(C);
      out.steps.push(`The angles of a triangle add up to $180^\\circ$, so the third angle is $C = 180^\\circ - ${dec((A * 180) / Math.PI, 2)}^\\circ - ${dec((B * 180) / Math.PI, 2)}^\\circ = ${deg(C)}$.`,
        `The **law of sines**, $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$, gives the other sides. The common ratio is $\\dfrac{c}{\\sin C} = \\dfrac{${dec(cSide)}}{${dec(Math.sin(C))}} = ${dec(cSide / Math.sin(C))}$.`,
        `So $a = ${dec(cSide / Math.sin(C))} \\cdot \\sin ${deg(A)} = ${dec(a)}$ and $b = ${dec(cSide / Math.sin(C))} \\cdot \\sin ${deg(B)} = ${dec(b)}$.`);
    }
    if (![a, b, cSide, A, B, C].every(fin) || Math.max(a, b, cSide) > 1e6) return fail('These numbers do not give a triangle that can be drawn.');
    const area = 0.5 * a * b * Math.sin(C), per = a + b + cSide, big = Math.max(A, B, C);
    const byAngle = Math.abs(big - Math.PI / 2) < 1e-7 ? 'right' : big > Math.PI / 2 ? 'obtuse' : 'acute';
    const eq = (u, v) => Math.abs(u - v) < 1e-7 * Math.max(1, u), bySide = eq(a, b) && eq(b, cSide) ? 'equilateral' : eq(a, b) || eq(b, cSide) || eq(a, cSide) ? 'isosceles' : 'scalene';
    out.result.push({ label: 'Sides', tex: `a = ${dec(a)}, \\quad b = ${dec(b)}, \\quad c = ${dec(cSide)}` });
    out.result.push({ label: 'Angles', tex: `A = ${deg(A)}, \\quad B = ${deg(B)}, \\quad C = ${deg(C)}` });
    out.result.push({ label: 'Area', tex: `\\tfrac{1}{2}ab\\sin C = ${dec(area)}` });
    out.result.push({ label: 'Perimeter', tex: `a + b + c = ${dec(per)}` });
    out.result.push({ label: 'Kind', tex: `\\text{${byAngle}, ${bySide}}` });
    out.steps.push(`Each side lies opposite the angle with the same letter, and the longest side is opposite the largest angle, $${deg(big)}$.`,
      `**Area**: half the product of two sides and the sine of the angle between them, $\\dfrac{1}{2}ab\\sin C = ${dec(area)}$.`);
    // A at the origin, B along the x-axis, the triangle centred on the picture
    const Bx = cSide, Cx = b * Math.cos(A), Cy = b * Math.sin(A), mx = (0 + Bx + Cx) / 3, my = Cy / 3;
    const pts = [[-mx, -my], [Bx - mx, -my], [Cx - mx, Cy - my]];
    out.marks.push({ type: 'polygon', points: pts, color: BLUE, opacity: 0.12, stroke: NAVY });
    const side = (p, q, color) => ({ type: 'segment', x: p[0], y: p[1], x2: q[0], y2: q[1], color, width: 2.75 });
    out.marks.push(side(pts[0], pts[1], NAVY), side(pts[1], pts[2], BLUE), side(pts[0], pts[2], AMBER));
    out.marks.push({ type: 'point', x: pts[0][0], y: pts[0][1], style: 'solid', color: NAVY, radius: 4.5, label: `A ${dec((A * 180) / Math.PI, 1)}°` }, { type: 'point', x: pts[1][0], y: pts[1][1], style: 'solid', color: NAVY, radius: 4.5, label: `B ${dec((B * 180) / Math.PI, 1)}°` }, { type: 'point', x: pts[2][0], y: pts[2][1], style: 'solid', color: NAVY, radius: 4.5, label: `C ${dec((C * 180) / Math.PI, 1)}°` });
    out.fit = Math.max(...pts.flat().map(Math.abs));
    out.ok = true;
    return out;
  }
  return fail(`Unknown task "${task}".`);
}
