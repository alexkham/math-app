// Graph Studio — concept tool data: Limits (one-sided and two-sided)
//
// A gallery of behaviours at a point x = c — continuous, a hole, a jump,
// infinite, oscillating, one-sided — and two probes at c − ε and c + ε.
// The slider d is the exponent of the distance, ε = 10^d, so very small
// distances are easy to reach. Each function brings its point c (the
// one-number row u), its one-sided limits and its value at c. The teaching
// text is that of the earlier Limit tool (app/components/functions/limit).
//
// This file is data for <ConceptShell concept={limit} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const LIGHT = '#60a5fa';
const AMBER = '#B45309';
const NAVY = '#06357A';

const derived = [
  { name: 'eps', value: '10^d' },
  { name: 'fl', value: 'F(u(0) - eps)' },
  { name: 'fr', value: 'F(u(0) + eps)' }
];

// ---------- one function ----------
// c: the point; lm, lp: one-sided limits (a number, 'inf', '-inf' or null for none);
// fc: f(c) or null; pieces: rows drawn (with restrictions); F: the function for the probes
const show = v => (v === 'inf' ? '+\\infty' : v === '-inf' ? '-\\infty' : String(v));
const side = (name, v) => (v === null ? `$${name}$ does not exist` : `$${name} = ${show(v)}$`);
const fn = ({ id, label, group, c, lm, lp, fc, F, pieces, eq, intro, verdict }) => {
  const marks = [];
  const finite = v => typeof v === 'number';
  if (finite(lm)) marks.push({ type: 'hline', y: lm, color: LIGHT, dashed: true, width: 1.5 });
  if (finite(lp) && lp !== lm) marks.push({ type: 'hline', y: lp, color: LIGHT, dashed: true, width: 1.5 });
  if (finite(lm)) marks.push({ type: 'point', x: c, y: lm, color: BLUE, radius: 5 });
  if (finite(lp) && lp !== lm) marks.push({ type: 'point', x: c, y: lp, color: BLUE, radius: 5 });
  if (fc !== null) marks.push({ type: 'point', x: c, y: fc, style: 'solid', color: NAVY, radius: 5, label: 'f(c)' });
  return {
    id, label, group,
    rows: { u: `u(x) = ${c}`, F: `F(x) = ${F}`, one: pieces[0], two: pieces[1] || 'y = 0/0' },
    marks,
    says: [
      { text: `${intro}\n**Function** · ${eq}\n**At** · $c = ${c}$` },
      { text: `**One-sided limits** · ${side('L^-', lm)}, ${side('L^+', lp)}` + (fc === null ? ', and $f(c)$ is not defined.' : `, and $f(c) = ${fc}$.`) },
      { text: `**Verdict** · ${verdict}` }
    ]
  };
};

const limit = {
  id: 'limits',
  title: 'Limits',

  scene: {
    expressions: [
      { id: 'd', text: 'd = -0.3', slider: { min: -3, max: 0.3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'u', text: 'u(x) = 1', hidden: true, lock: 'hidden-row' },
      { id: 'F', text: 'F(x) = x^2', hidden: true, lock: 'hidden-row' },
      { id: 'one', text: 'y = x^2', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'two', text: 'y = 0/0', color: BLUE, width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.012, uy: 0.012 }
  },
  legend: [{ row: 'one', tex: 'f(x)' }],

  sliders: { d: { label: 'distance (ε = 10^d)', default: -0.3, seconds: 8 } },
  derived,
  readouts: [
    { tex: '\\varepsilon', value: 'eps', decimals: 4 },
    { tex: 'f(c - \\varepsilon)', value: 'fl', decimals: 4 },
    { tex: 'f(c + \\varepsilon)', value: 'fr', decimals: 4 }
  ],

  sections: [{
    id: 'approach', label: 'Approach c', title: 'Limit at c', formula: '\\lim_{x \\to c^-} f(x) = L^- \\qquad \\lim_{x \\to c^+} f(x) = L^+', sliders: ['d'],
    hint: 'Shrink the distance and watch the two probes.',
    general: ['Slide $d$ down to shrink $\\varepsilon = 10^d$, the distance on each side of $c$ where $f$ is sampled. As $\\varepsilon$ shrinks, $f(c - \\varepsilon)$ heads for $L^-$ and $f(c + \\varepsilon)$ for $L^+$: that is what a limit means.'],
    notes: [
      { text: '**Right now** · $\\varepsilon = {{eps | 4}}$: $f(c - \\varepsilon) = {{fl | 4}}$ and $f(c + \\varepsilon) = {{fr | 4}}$.' }
    ]
  }],
  appliedHeading: 'For this function',

  marks: [
    { type: 'vline', x: 'u(0)', dashed: true, color: '#94a3b8', width: 1.5 },
    { type: 'point', x: 'u(0) - eps', y: 'fl', style: 'solid', color: AMBER, radius: 4, label: 'x → c⁻' },
    { type: 'point', x: 'u(0) + eps', y: 'fr', style: 'solid', color: AMBER, radius: 4, label: 'x → c⁺' }
  ],
  toggles: [{ id: 'marks', label: 'Limits and probes', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### One-sided and two-sided limits',
      'The **limit** of $f$ at $x = c$ asks: as $x$ gets as close to $c$ as you like, what value does $f(x)$ get close to? Split it in two:',
      '- the **left limit** $L^-$, approaching $c$ from below;',
      '- the **right limit** $L^+$, approaching $c$ from above.',
      'The two-sided limit **exists** exactly when $L^- = L^+$, and then it is that common value. When they differ, the limit does not exist.',
      '### Kinds of discontinuity',
      '- **Removable** — $L^- = L^+$, but $f(c)$ is undefined or different. One point is missing or misplaced.',
      '- **Jump** — $L^-$ and $L^+$ are finite but different. The graph leaps at $c$.',
      '- **Infinite** — at least one side goes to $\\pm\\infty$: a vertical asymptote at $c$.',
      '- **Oscillating** — no one-sided limit, because $f$ keeps swinging, like $\\sin(1/x)$ near $0$.',
      '### Why f(c) does not decide the limit',
      'The limit is about the approach, not the arrival. Whatever $f(c)$ is — if it exists — it changes neither $L^-$ nor $L^+$. That is why a removable discontinuity is a category of its own: the limit is fine, only the value at the point is wrong.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn({ id: 'continuous', label: 'Quadratic', group: 'Continuous', c: 1, lm: 1, lp: 1, fc: 1, F: 'x^2', pieces: ['y = x^2'], eq: '$f(x) = x^2$',
      intro: 'A smooth curve: the value and both one-sided limits agree.', verdict: '**continuous** at $c$: $\\lim_{x \\to 1} f(x) = 1 = f(1)$.' }),
    fn({ id: 'hole', label: 'Hole', group: 'Removable', c: 1, lm: 2, lp: 2, fc: null, F: '(x^2 - 1)/(x - 1)', pieces: ['y = (x^2 - 1)/(x - 1)'], eq: '$f(x) = \\dfrac{x^2 - 1}{x - 1}$',
      intro: 'A hole in the graph: $f(1)$ is not defined, but the curve approaches the same height from both sides.', verdict: '**removable**: the limit exists and equals $2$, but $f(1)$ does not. Defining $f(1) = 2$ would fill the hole.' }),
    fn({ id: 'jump', label: 'Step', group: 'Jump', c: 0, lm: 0, lp: 1, fc: 1, F: 'x + (1 + sign(x)) / 2', pieces: ['y = x {x < 0}', 'y = x + 1 {x >= 0}'], eq: '$f(x) = x$ for $x < 0$, $x + 1$ for $x \\geq 0$',
      intro: 'A jump: the left and right limits exist but disagree.', verdict: '**jump**: $L^- = 0 \\neq 1 = L^+$, so $\\lim_{x \\to 0} f(x)$ does not exist.' }),
    fn({ id: 'inverse-square', label: '1/x²', group: 'Infinite', c: 0, lm: 'inf', lp: 'inf', fc: null, F: '1/x^2', pieces: ['y = 1/x^2'], eq: '$f(x) = \\dfrac{1}{x^2}$',
      intro: 'A vertical asymptote: the function grows without bound from both sides.', verdict: '**infinite**: $f(x) \\to +\\infty$ on both sides. We write $\\lim_{x \\to 0} f(x) = +\\infty$, but no finite limit exists.' }),
    fn({ id: 'reciprocal', label: '1/x', group: 'Infinite', c: 0, lm: '-inf', lp: 'inf', fc: null, F: '1/x', pieces: ['y = 1/x'], eq: '$f(x) = \\dfrac{1}{x}$',
      intro: 'A vertical asymptote with a change of sign: $-\\infty$ on the left, $+\\infty$ on the right.', verdict: '**infinite**, with the two sides going opposite ways, so not even $\\pm\\infty$ describes the limit.' }),
    fn({ id: 'oscillating', label: 'sin(1/x)', group: 'Oscillating', c: 0, lm: null, lp: null, fc: null, F: 'sin(1/x)', pieces: ['y = sin(1/x)'], eq: '$f(x) = \\sin(1/x)$',
      intro: 'Near $0$ it swings between $-1$ and $1$ faster and faster.', verdict: '**oscillating**: however small $\\varepsilon$ gets, the probes keep landing anywhere between $-1$ and $1$, so neither one-sided limit exists.' }),
    fn({ id: 'one-sided', label: 'Square root', group: 'One-sided', c: 0, lm: null, lp: 0, fc: 0, F: 'sqrt(x)', pieces: ['y = sqrt(x)'], eq: '$f(x) = \\sqrt{x}$',
      intro: 'Defined on one side of $c$ only: there is nothing to approach from the left.', verdict: '**one-sided**: the right limit is $0 = f(0)$, the left limit does not exist, so only $\\lim_{x \\to 0^+} \\sqrt{x} = 0$ makes sense.' })
  ],
  startChoice: 'continuous'
};

export default limit;
