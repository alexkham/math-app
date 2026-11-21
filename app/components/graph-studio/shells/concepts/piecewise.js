// Graph Studio — concept tool data: Piecewise functions
//
// Two formulas glued at a break point x = k: the left piece L(x) for x < k
// and the right piece R(x) + c beyond it. Slide k and the lift c and watch
// the seam: continuous, a jump, or (second tab, where the value at the break
// is set on its own as v) a removable hole. The earlier Piecewise tool
// (app/components/functions/piecewise) was a free builder of pieces; its
// presets are the choices here and its rules for the seam are the verdicts.
//
// This file is data for <ConceptShell concept={piecewise} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const TOL = '0.001';

// the two one-sided values at the break, and the value there
const LV = 'L(k)';
const RV = '(R(k) + c)';
const MEET = `abs(${LV} - ${RV}) < ${TOL}`;

const glue = {
  id: 'glue', label: 'Glue the pieces', title: 'Piecewise function', sliders: ['k', 'c'], constants: { m: 1 },
  formula: 'f(x) = \\begin{cases} L(x) & x < k \\\\ R(x) + c & x \\geq k \\end{cases}',
  rows: { right: 'y = R(x) + c {x >= k}' },
  hint: 'Move the break point and lift the right piece until the two ends meet.',
  general: ['The right piece **owns** the break: $f(k) = R(k) + c$ (filled dot), while the left piece stops just short of it (hollow dot).'],
  notes: [
    { text: '**At the break $x = {{k}}$** · from the left $f(x) \\to {{L(k)}}$; from the right, and at the point itself, $f = {{R(k) + c}}$.' },
    { when: MEET, text: '**Verdict · continuous.** The two ends meet, so the pieces glue into one unbroken curve.' },
    { when: `not (${MEET})`, text: '**Verdict · jump** of size ${{abs(R(k) + c - L(k))}}$. The two one-sided limits differ, so $\\lim_{x \\to k} f(x)$ does not exist. Change $c$ by ${{L(k) - R(k) - c}}$ to close it.' }
  ]
};

const hole = {
  id: 'value', label: 'Value at the break', title: 'Piecewise function', sliders: ['k', 'v', 'c'], constants: { m: 2 },
  formula: 'f(x) = \\begin{cases} L(x) & x < k \\\\ v & x = k \\\\ R(x) + c & x > k \\end{cases}',
  rows: { right: 'y = R(x) + c {x > k}' },
  hint: 'Give the break point a value of its own.',
  general: ['Now neither piece owns the break: both stop short of it (hollow dots), and the value $f(k) = v$ is set on its own (filled dot).'],
  notes: [
    { text: '**At the break $x = {{k}}$** · from the left $f(x) \\to {{L(k)}}$, from the right $f(x) \\to {{R(k) + c}}$, and $f({{k}}) = {{v}}$.' },
    { when: `${MEET} and abs(v - ${LV}) < ${TOL}`, text: '**Verdict · continuous.** Both one-sided limits equal the value at the point.' },
    { when: `${MEET} and not (abs(v - ${LV}) < ${TOL})`, text: '**Verdict · removable.** The limit exists, ${{L(k)}}$, but the value at the point is ${{v}}$: a hole with a stray dot. Set $v = {{L(k)}}$ and it disappears.' },
    { when: `not (${MEET})`, text: '**Verdict · jump.** The one-sided limits differ, so no value of $v$ can make $f$ continuous here. Lift the right piece with $c$ first.' }
  ]
};

const fn = (id, label, left, right, leftTex, rightTex, note) => ({
  id, label, rows: { L: `L(x) = ${left}`, R: `R(x) = ${right}` },
  says: [{ text: `**Left piece** · $L(x) = ${leftTex}$\n**Right piece** · $R(x) = ${rightTex}$` + (note ? `\n${note}` : '') }]
});

const piecewise = {
  id: 'piecewise-functions',
  title: 'Piecewise functions',

  scene: {
    expressions: [
      { id: 'k', text: 'k = 0', slider: { min: -4, max: 4, step: 0.1 }, lock: 'hidden-row' },
      { id: 'c', text: 'c = 0', slider: { min: -4, max: 4, step: 0.1 }, lock: 'hidden-row' },
      { id: 'v', text: 'v = 0', slider: { min: -4, max: 4, step: 0.1 }, lock: 'hidden-row' },
      { id: 'L', text: 'L(x) = -x', hidden: true, lock: 'hidden-row' },
      { id: 'R', text: 'R(x) = x', hidden: true, lock: 'hidden-row' },
      { id: 'left', text: 'y = L(x) {x < k}', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'right', text: 'y = R(x) + c {x >= k}', color: BLUE, width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 }
  },
  legend: [{ row: 'left', tex: 'f(x)' }],

  sliders: {
    k: { label: 'break point', default: 0, seconds: 8 },
    c: { label: 'lift of the right piece', default: 0, seconds: 8 },
    v: { label: 'value at the break', default: 0, seconds: 8 }
  },
  sections: [glue, hole],
  appliedHeading: 'For the current setup',

  marks: [
    { type: 'vline', x: 'k', dashed: true, color: '#94a3b8', width: 1 },
    // first tab: the left end is open, the right end owns the point
    { type: 'point', x: 'k', y: 'L(k)', color: BLUE, radius: 5, when: 'm == 1' },
    { type: 'point', x: 'k', y: 'R(k) + c', style: 'solid', color: BLUE, radius: 5, when: 'm == 1' },
    // second tab: both ends open, the value v on its own
    { type: 'point', x: 'k', y: 'L(k)', color: BLUE, radius: 5, when: 'm == 2' },
    { type: 'point', x: 'k', y: 'R(k) + c', color: BLUE, radius: 5, when: 'm == 2' },
    { type: 'point', x: 'k', y: 'v', style: 'solid', color: NAVY, radius: 5, label: 'f(k)', when: 'm == 2' }
  ],
  toggles: [{ id: 'marks', label: 'Break point and ends', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### What makes a piecewise function a function',
      'A piecewise function glues several formulas together, each on its own interval. Two things must hold:',
      '- **No overlaps.** No $x$ may be claimed by two pieces, or $f(x)$ would have two values.',
      '- **No gaps** on the intended domain: every $x$ there belongs to exactly one piece.',
      'Open and closed ends are the bookkeeping. At a break $x = k$ exactly one piece owns the point $k$: its end is a filled dot, the other an empty one.',
      '### Continuity at a break',
      'Even when the pieces fit together without gaps, the graph may jump at the seam. At $x = k$:',
      '- $f(k^-) = f(k^+) = f(k)$: **continuous**, the pieces glue smoothly.',
      '- $f(k^-) = f(k^+) \\neq f(k)$: **removable**, the limit exists and only the value at the point is off.',
      '- $f(k^-) \\neq f(k^+)$: **jump**, the limit does not exist.',
      '### Continuous is not the same as smooth',
      'Two pieces can meet and still form a corner, like $|x|$ at $0$. They join without a corner only when their slopes agree too: $x^2$ and $2x - 1$ meet at $x = 1$ with the same slope $2$.'
    ]
  },

  choiceLabel: 'Pieces',
  choices: [
    fn('abs', 'Absolute value', '-x', 'x', '-x', 'x', 'Together they make $|x|$: they meet at $0$, with a corner.'),
    fn('step', 'Step', '0', '1', '0', '1', 'The Heaviside step: $0$ on the left, $1$ on the right. A jump of $1$ wherever the break is, until $c$ closes it.'),
    fn('sign', 'Sign', '-1', '1', '-1', '1', 'The sign function: $-1$, then $1$. In the second tab, $v = 0$ gives $\\operatorname{sgn}(0) = 0$.'),
    fn('hole', 'Removable hole', 'x', 'x', 'x', 'x', 'The same line on both sides. In the second tab, move $v$ off the line and the point jumps out, leaving a hole.'),
    fn('jump', 'Jump', 'x + 1', 'x - 1', 'x + 1', 'x - 1', 'Parallel lines two apart: a jump of $2$ at every break, until $c = 2$ closes it.'),
    fn('smooth', 'Parabola and line', 'x^2', '2x - 1', 'x^2', '2x - 1', 'They meet only at $x = 1$, and there they also have the same slope: move $k$ to $1$ and the join is smooth.')
  ],
  startChoice: 'abs'
};

export default piecewise;
