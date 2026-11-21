// Graph Studio — concept tool data: Continuity at a point
//
// Move the point c along the graph; the three-part checklist is worked out
// there at every move:
//   1. f(c) is defined           V(c) is a number
//   2. the limit exists          A(c − δ) and A(c + δ) agree and are finite
//   3. they are equal            V(c) = the limit
// A is the function near c, V its value at c (read unhealed, V_raw, so a
// hole stays a hole) (they differ only where a
// value is set apart, as in "wrong value at x = 1"). The teaching text is
// that of the earlier Continuity tool (app/components/functions/continuity).
//
// This file is data for <ConceptShell concept={continuity} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';

const derived = [
  { name: 'lm', value: 'A(c - 0.0000001)' },
  { name: 'lp', value: 'A(c + 0.0000001)' },
  { name: 'fc', value: 'V_raw(c)' }
];
const FIN = v => `abs(${v}) < 1000000`;
const DEF = 'abs(fc) < 1e300';
const EXISTS = `${FIN('lm')} and ${FIN('lp')} and abs(lm - lp) < 0.0001`;
const SAME = `${DEF} and ${EXISTS} and abs(fc - lm) < 0.0001`;

const CHECKS = [
  { text: '**The checklist at $c = {{c}}$**' },
  { when: DEF, text: '- 1. $f(c)$ is defined: $f({{c}}) = {{fc | 3}}$ — **passes**.' },
  { when: `not (${DEF})`, text: '- 1. $f(c)$ is defined — **fails**: $f$ has no value at ${{c}}$.' },
  { when: EXISTS, text: '- 2. The limit exists: both sides approach ${{lm | 3}}$ — **passes**.' },
  { when: `${FIN('lm')} and ${FIN('lp')} and not (abs(lm - lp) < 0.0001)`, text: '- 2. The limit exists — **fails**: from the left $f \\to {{lm | 3}}$, from the right $f \\to {{lp | 3}}$.' },
  { when: `not (${FIN('lm')}) or not (${FIN('lp')})`, text: '- 2. The limit exists — **fails**: $f$ grows without bound as $x \\to {{c}}$.' },
  { when: SAME, text: '- 3. Value equals limit — **passes**.' },
  { when: `${DEF} and ${EXISTS} and not (abs(fc - lm) < 0.0001)`, text: '- 3. Value equals limit — **fails**: $f({{c}}) = {{fc | 3}}$ but the limit is ${{lm | 3}}$.' },
  { when: `not (${DEF} and ${EXISTS})`, text: '- 3. Value equals limit — cannot pass, since 1 or 2 already fails.' },
  // verdict, exclusive
  { when: SAME, text: '**Verdict · continuous** at $c = {{c}}$.' },
  { when: `not (${DEF}) and ${EXISTS}`, text: '**Verdict · removable discontinuity.** The limit exists but $f(c)$ does not: defining $f({{c}}) = {{lm | 3}}$ would fix it.' },
  { when: `${DEF} and ${EXISTS} and not (abs(fc - lm) < 0.0001)`, text: '**Verdict · removable discontinuity.** $f(c)$ exists but has the wrong value: changing it to ${{lm | 3}}$ would fix it.' },
  { when: `${FIN('lm')} and ${FIN('lp')} and not (abs(lm - lp) < 0.0001)`, text: '**Verdict · jump discontinuity.** The two sides disagree; no single value of $f(c)$ can repair that.' },
  { when: `not (${FIN('lm')}) or not (${FIN('lp')})`, text: '**Verdict · infinite discontinuity**: a vertical asymptote. Not removable.' }
];

const fn = ({ id, label, A, V, rows, eq, intro, special = [], marks = [] }) => ({
  id, label,
  rows: { A: `A(x) = ${A}`, V: `V(x) = ${V || A}`, one: rows[0], two: rows[1] || 'y = 0/0' },
  marks,
  says: [{ text: `${intro}\n**Function** · ${eq}` + (special.length ? `\n**Points to try** · ${special.map(x => `$c = ${x}$`).join(', ')}` : '') }]
});

const continuity = {
  id: 'continuity',
  title: 'Continuity',

  scene: {
    expressions: [
      { id: 'c', text: 'c = 0.5', slider: { min: -4, max: 4, step: 0.05 }, lock: 'hidden-row' },
      { id: 'A', text: 'A(x) = x^2', hidden: true, lock: 'hidden-row' },
      { id: 'V', text: 'V(x) = x^2', hidden: true, lock: 'hidden-row' },
      { id: 'one', text: 'y = x^2', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'two', text: 'y = 0/0', color: BLUE, width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 1, ux: 0.012, uy: 0.012 }
  },
  legend: [{ row: 'one', tex: 'f(x)' }],

  sliders: { c: { label: 'the point c', default: 0.5, seconds: 12 } },
  derived,

  sections: [{
    id: 'check', label: 'Check at c', title: 'Continuity at c', formula: '\\lim_{x \\to c} f(x) = f(c)', sliders: ['c'],
    hint: 'Move c along the graph; the checklist follows.',
    general: ['$f$ is **continuous at $c$** when three things hold: $f(c)$ is defined, $\\lim_{x \\to c} f(x)$ exists, and the two are equal. Move $c$ onto the special points of each function and watch which condition breaks.'],
    notes: CHECKS
  }],
  appliedHeading: 'For this function',

  marks: [
    { type: 'vline', x: 'c', dashed: true, color: '#94a3b8', width: 1.5 },
    { type: 'point', x: 'c', y: 'lm', color: BLUE, radius: 5, when: `${FIN('lm')} and not (${SAME})` },
    { type: 'point', x: 'c', y: 'lp', color: BLUE, radius: 5, when: `${FIN('lp')} and not (${SAME})` },
    { type: 'point', x: 'c', y: 'fc', style: 'solid', color: NAVY, radius: 5, label: 'f(c)', when: DEF }
  ],
  toggles: [{ id: 'marks', label: 'Point c and its values', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### What it means to be continuous at c',
      'Three conditions must all hold:',
      '- 1. **$f(c)$ is defined** — the function has a value at the point.',
      '- 2. **$\\lim_{x \\to c} f(x)$ exists** — both one-sided limits exist and agree on one finite value.',
      '- 3. **$f(c) = \\lim_{x \\to c} f(x)$** — the value matches the limit.',
      'If all three pass, $f$ is continuous at $c$. If one fails, the way it fails names the discontinuity:',
      '- 1 fails but 2 passes: **removable** — define $f(c)$ and it is fixed.',
      '- 2 fails because the sides disagree: **jump**.',
      '- 2 fails because a side is infinite: **infinite** — a vertical asymptote.',
      '- 3 fails while 1 and 2 pass: **removable** — $f(c)$ exists but is wrong; change it and it is fixed.',
      'Removable discontinuities are special because one change, at one point, restores continuity. Jumps and infinite discontinuities cannot be patched that way.',
      '### Continuous on an interval',
      'A function is continuous on an interval when it is continuous at every point of it. Polynomials, $\\sin$, $\\cos$, $e^x$, and $\\sqrt{x}$ and $\\ln x$ on their domains are continuous everywhere they are defined. Most discontinuities sit at single points: a division by zero, the log of zero, or the seam of a piecewise definition.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn({ id: 'smooth', label: 'Smooth (x²)', A: 'x^2', rows: ['y = x^2'], eq: '$f(x) = x^2$',
      intro: 'A polynomial — continuous everywhere: the checklist passes at every $c$.' }),
    fn({ id: 'hole', label: 'Hole at x = 1', A: '(x^2 - 1)/(x - 1)', rows: ['y = (x^2 - 1)/(x - 1)'], eq: '$f(x) = \\dfrac{x^2 - 1}{x - 1}$', special: [1],
      intro: 'A hole: the formula simplifies to $x + 1$, but the original is not defined at $x = 1$.',
      marks: [{ type: 'point', x: 1, y: 2, color: BLUE, radius: 5 }] }),
    fn({ id: 'jump', label: 'Jump at x = 0', A: 'x + ceil((sign(x) + 1) / 2)', rows: ['y = x {x < 0}', 'y = x + 1 {x >= 0}'], eq: '$f(x) = x$ for $x < 0$, $x + 1$ for $x \\geq 0$', special: [0],
      intro: 'A jump: continuous everywhere except at $c = 0$.' }),
    fn({ id: 'wrong', label: 'Wrong value at x = 1', A: 'x + 1', V: 'x + 1 - 2 (1 - abs(sign(x - 1)))', rows: ['y = x + 1'], eq: '$f(x) = x + 1$ for $x \\neq 1$, and $f(1) = 0$', special: [1],
      intro: 'A line whose value at $x = 1$ was set to $0$ instead of the natural $2$: the limit exists and $f(1)$ exists, but they disagree.',
      marks: [{ type: 'point', x: 1, y: 2, color: '#ffffff', radius: 5 }, { type: 'point', x: 1, y: 0, style: 'solid', color: BLUE, radius: 4 }] }),
    fn({ id: 'asymptote', label: 'Asymptote at x = 0', A: '1/x^2', rows: ['y = 1/x^2'], eq: '$f(x) = \\dfrac{1}{x^2}$', special: [0],
      intro: 'A vertical asymptote at $c = 0$: not continuous there, and not removable.' }),
    fn({ id: 'staircase', label: 'Staircase', A: 'floor(x) + 0.5', rows: ['y = floor(x) + 0.5'], eq: '$f(x) = \\lfloor x \\rfloor + 0.5$', special: [-2, -1, 0, 1, 2],
      intro: 'Continuous on each step, with a jump at every whole number.' })
  ],
  startChoice: 'smooth'
};

export default continuity;
