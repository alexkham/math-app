// Graph Studio — concept tool data: Concavity and inflection points
//
// A point c on the curve, the tangent there, and the gap between curve and
// tangent shaded on both sides of c (24 thin strips): above the tangent the
// curve bends up, below it bends down, and at an inflection point the gap
// changes side. The verdict comes from f″(c) and the sign of f″ just left
// and right of c. Each function brings exact f′ (D) and f″ (S). The earlier
// tool (app/components/calculus/visualizers/FunctionConcavity) had only
// f(x) = x³/3 − x; x⁴ is added for "f″ = 0 is not enough", and sin x and
// e^(−x²) for more than one inflection point.
//
// This file is data for <ConceptShell concept={concavity} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';
const W = 0.8, N = 24;

const derived = [
  { name: 'd2', value: 'S(c)' },
  { name: 'sl', value: 'S(c - 0.05)' },
  { name: 'sr', value: 'S(c + 0.05)' }
];
// f'' changes sign within 0.05 of c: an inflection point at c or right beside it
const INFL = 'sl * sr < 0';
const UP = 'd2 > 0.0005 and not (sl * sr < 0)';
const DOWN = 'd2 < -0.0005 and not (sl * sr < 0)';
const FLAT = 'abs(d2) <= 0.0005';

// the tangent at c, and the strip j of the gap between it and the curve
const T = x => `(f(c) + D(c) * (${x} - c))`;
const X = j => `(c - ${W} + (${j}) * ${2 * W / N})`;
const MID = `${X('j + 0.5')}`;

const NOTES = [
  { text: '**At $c = {{c}}$** · $f\'\'(c) = {{d2 | 3}}$' },
  { when: UP, text: '**Concave up** ⌣ — $f\'\'(c) > 0$: the slope is increasing, the curve bends upward, and near $c$ the tangent lies **below** the curve.' },
  { when: DOWN, text: '**Concave down** ⌒ — $f\'\'(c) < 0$: the slope is decreasing, the curve bends downward, and near $c$ the tangent lies **above** the curve.' },
  { when: INFL, text: '**Inflection point** — $f\'\'$ is $0$ here (or within $0.05$ of $c$) **and** its sign flips across $c$. The tangent **crosses** the curve here, and the shaded gap changes side.' },
  { when: `${FLAT} and not (${INFL})`, text: '$f\'\'(c) = 0$, but the sign of $f\'\'$ does **not** change across $c$: no inflection point here. A zero second derivative is necessary, not sufficient.' }
];

const fn = (id, label, f, D, S, tex, sTex, note) => ({
  id, label, rows: { f: `f(x) = ${f}`, D: `D(x) = ${D}`, S: `S(x) = ${S}` },
  says: [{ text: `**Function** · $f(x) = ${tex}$, $f''(x) = ${sTex}$` + (note ? `\n${note}` : '') }]
});

const concavity = {
  id: 'concavity',
  title: 'Concavity and inflection points',

  scene: {
    expressions: [
      { id: 'c', text: 'c = -0.5', slider: { min: -2.5, max: 2.5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^3/3 - x', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = x^2 - 1', hidden: true, lock: 'hidden-row' },
      { id: 'S', text: 'S(x) = 2x', color: '#94a3b8', width: 1.5, dashed: true, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.009, uy: 0.009 }
  },
  legend: [
    { row: 'f', tex: 'f(x)' },
    { row: 'S', tex: "f''(x)" }
  ],

  sliders: { c: { label: 'the point c', default: -0.5, seconds: 12 } },
  derived,
  readouts: [{ tex: "f''(c)", value: 'd2', decimals: 3 }],

  sections: [{
    id: 'bend', label: 'Slide c', title: 'Concavity at c', formula: "f''(c) > 0 \\;⌣ \\qquad f''(c) < 0 \\;⌒", sliders: ['c'],
    hint: 'Watch which side of the tangent the curve stays on.',
    general: ["$f''(c)$ measures how the slope is changing. Positive: the slope grows, and the curve bends up. Negative: the slope shrinks, and it bends down. Zero **with a change of sign**: an inflection point."],
    notes: NOTES
  }],
  appliedHeading: 'For this function',

  marks: [
    // the gap between curve and tangent, blue where the curve is above, amber where below
    { type: 'polygon', repeat: { index: 'j', count: String(N) }, color: BLUE, opacity: 0.22, when: `f(${MID}) >= ${T(MID)}`,
      points: [{ x: X('j'), y: T(X('j')) }, { x: X('j'), y: `f(${X('j')})` }, { x: X('j + 1'), y: `f(${X('j + 1')})` }, { x: X('j + 1'), y: T(X('j + 1')) }] },
    { type: 'polygon', repeat: { index: 'j', count: String(N) }, color: AMBER, opacity: 0.22, when: `f(${MID}) < ${T(MID)}`,
      points: [{ x: X('j'), y: T(X('j')) }, { x: X('j'), y: `f(${X('j')})` }, { x: X('j + 1'), y: `f(${X('j + 1')})` }, { x: X('j + 1'), y: T(X('j + 1')) }] },
    { type: 'line', x: 'c', y: 'f(c)', slope: 'D(c)', color: NAVY, width: 1.5 },
    { type: 'point', x: 'c', y: 'f(c)', style: 'solid', color: NAVY, radius: 5, label: 'P' },
    { type: 'vline', x: 'c', dashed: true, color: '#94a3b8', width: 1 }
  ],
  toggles: [
    { id: 'd2', label: "f''", rows: ['S'], on: false },
    { id: 'marks', label: 'Tangent and gap', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### Definition',
      'A function is **concave up** on an interval when its graph lies above every one of its tangent lines there (except at the point of contact), and **concave down** when it lies below them.',
      '### The second-derivative test for concavity',
      "If $f$ is twice differentiable on an interval: $f''(x) > 0$ there means concave up, $f''(x) < 0$ means concave down.",
      '### Inflection points',
      "A point $c$ is an **inflection point** when the concavity changes there — the sign of $f''$ flips as $x$ passes $c$. The tangent crosses the curve instead of staying on one side. $f''(c) = 0$ (or $f''$ undefined) is necessary, **not** sufficient: $f(x) = x^4$ has $f''(0) = 0$ yet $f''(x) \\geq 0$ everywhere, so no inflection at $0$.",
      '### The second-derivative test for extrema',
      "At a critical point ($f'(c) = 0$): $f''(c) > 0$ gives a local minimum, $f''(c) < 0$ a local maximum, $f''(c) = 0$ no verdict."
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn('cubic', '⅓x³ − x', 'x^3/3 - x', 'x^2 - 1', '2x', '\\tfrac{1}{3}x^3 - x', '2x', 'Concave down for $x < 0$, up for $x > 0$, inflection at the origin. $f\'\'(-1) = -2$ confirms the maximum at $-1$, $f\'\'(1) = 2$ the minimum at $1$.'),
    fn('quartic', 'x⁴', 'x^4', '4x^3', '12x^2', 'x^4', '12x^2', 'At $c = 0$: $f\'\'(0) = 0$ but $f\'\'$ is never negative — no inflection point.'),
    fn('sine', 'sin x', 'sin(x)', 'cos(x)', '-sin(x)', '\\sin x', '-\\sin x', 'Inflection points at every multiple of $\\pi$.'),
    fn('bell', 'e^(−x²)', 'e^(-x^2)', '-2x e^(-x^2)', '(4x^2 - 2) e^(-x^2)', 'e^{-x^2}', '(4x^2 - 2)e^{-x^2}', 'Two inflection points, at $\\pm\\frac{1}{\\sqrt{2}} \\approx \\pm 0.707$.')
  ],
  startChoice: 'cubic'
};

export default concavity;
