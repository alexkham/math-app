// Graph Studio — concept tool data: Symmetry of a function (even, odd, neither)
//
// Three curves on one graph: f(x), its y-axis mirror f(−x) and its half
// turn about the origin −f(−x). Even → the first two coincide; odd → the
// first and the third coincide. The verdict is worked out on the
// transformed f(x) = a·p(b(x − h)) + k at every change, so shifting an
// even function turns it into "neither" at once. The teaching text is that
// of the earlier Symmetry tool (app/components/functions/symmetry).
//
// This file is data for <ConceptShell concept={symmetry} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const AMBER = '#B45309';
const TEAL = '#14B8A6';

// (each line of the notes is tested on its own, so the four verdicts
// exclude each other; an undefined sum fails every test → neither)
// how far f(x) is from f(−x), and from −f(−x), added over 60 points
// x = 1/12 … 5; an input outside the domain makes the sum undefined
const X = '(j + 1) / 12';
const TOL = '0.000001';
const derived = [
  { name: 'ev', sum: `abs(f(${X}) - f(-${X}))`, index: 'j', count: '60' },
  { name: 'od', sum: `abs(f(${X}) + f(-${X}))`, index: 'j', count: '60' }
];
const EVEN = `ev < ${TOL}`;
const ODD = `od < ${TOL}`;

const VERDICT = [
  { when: `${EVEN} and ${ODD}`, text: '**Verdict · both even and odd.** $f$ is the zero function: $f(-x) = f(x) = -f(x) = 0$. All three curves lie on the x-axis.' },
  { when: `${EVEN} and not (${ODD})`, text: '**Verdict · even.** $f(-x) = f(x)$: the blue curve and the dashed amber mirror lie on top of each other. The graph is symmetric across the y-axis.' },
  { when: `${ODD} and not (${EVEN})`, text: '**Verdict · odd.** $f(-x) = -f(x)$: the blue curve and the teal half turn lie on top of each other. The graph is symmetric about the origin.' },
  { when: `not (${EVEN}) and not (${ODD})`, text: '**Verdict · neither.** The amber mirror and the teal half turn both land somewhere else: no symmetry.' }
];

const SHIFT_NOTES = [
  { text: '### Why shifts break symmetry' },
  { text: '- $h \\neq 0$ moves the graph sideways, so its mirror line is no longer the y-axis: even symmetry is lost.\n- $k \\neq 0$ moves every output, so the centre of the half turn leaves the origin: odd symmetry is lost.' }
];
const SCALE_NOTES = [
  { text: '### Why scales keep it' },
  { text: '$a$ and $b$ stretch, squeeze or flip the graph without moving the axes, so on their own they keep whatever symmetry the base function had: an even function stays even and an odd one stays odd.' }
];

const sections = [
  {
    id: 'shift', label: 'Shifts: h, k', title: 'Symmetry', formula: 'f(x) = a \\cdot p\\big(b(x - h)\\big) + k', sliders: ['h', 'k'],
    hint: 'h and k move the graph, which usually breaks its symmetry.',
    general: ['Compare $f(x)$ with $f(-x)$ (the y-axis mirror) and with $-f(-x)$ (the half turn about the origin).'],
    notes: [...VERDICT, ...SHIFT_NOTES]
  },
  {
    id: 'scale', label: 'Scales: a, b', title: 'Symmetry', formula: 'f(x) = a \\cdot p\\big(b(x - h)\\big) + k', sliders: ['a', 'b'],
    hint: 'a and b stretch and flip the graph; the symmetry stays.',
    general: ['Compare $f(x)$ with $f(-x)$ (the y-axis mirror) and with $-f(-x)$ (the half turn about the origin).'],
    notes: [...VERDICT, ...SCALE_NOTES]
  }
];

// ---------- the base functions, each with its algebra ----------
const fn = (id, label, group, row, tex, neg, simplified, conclusion) => ({
  id, label, group, rows: { f: row },
  says: [{ text: `**Base function** · $p(x) = ${tex}$\n**Put in $-x$** · $p(-x) = ${neg} = ${simplified}$\n**So** · ${conclusion}` }]
});

const symmetry = {
  id: 'function-symmetry',
  title: 'Symmetry of a function',

  scene: {
    expressions: [
      { id: 'a', text: 'a = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'k', text: 'k = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'f', text: 'p(x) = x^2', hidden: true, lock: 'hidden-row' },
      { id: 'g', text: 'f(x) = a p(b (x - h)) + k', color: '#2563EB', width: 3, lock: 'readonly' },
      { id: 'm', text: 'y = f(-x)', color: AMBER, width: 2.5, dashed: true, lock: 'readonly' },
      { id: 'n', text: 'y = -f(-x)', color: TEAL, width: 2.5, dashed: true, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 }
  },
  legend: [
    { row: 'g', tex: 'f(x)' },
    { row: 'm', tex: 'f(-x) \\text{ — mirror in the y-axis}' },
    { row: 'n', tex: '-f(-x) \\text{ — half turn about the origin}' }
  ],

  sliders: {
    h: { label: 'horizontal shift', default: 0, seconds: 6 },
    k: { label: 'vertical shift', default: 0, seconds: 6 },
    a: { label: 'vertical scale', default: 1, seconds: 6 },
    b: { label: 'horizontal scale', default: 1, seconds: 6 }
  },
  derived,
  sections,
  appliedHeading: 'For the current setup',

  toggles: [
    { id: 'mirror', label: 'Mirror f(−x)', rows: ['m'], on: true },
    { id: 'turn', label: 'Half turn −f(−x)', rows: ['n'], on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### Even — mirror in the y-axis',
      'A function is **even** when $f(-x) = f(x)$ for every $x$. Fold the plane along the y-axis and the graph lands exactly on itself. Examples: $x^2$, $|x|$, $\\cos x$, any polynomial with only even powers.',
      '### Odd — half turn about the origin',
      'A function is **odd** when $f(-x) = -f(x)$. Turn the graph half a turn about the origin and it lands on itself; equally, reflect it in the y-axis and then in the x-axis. Examples: $x$, $x^3$, $\\sin x$, $1/x$. An odd function defined at $0$ has $f(0) = -f(0)$, so $f(0) = 0$: its graph passes through the origin.',
      '### Neither',
      'Most functions are neither. $e^x$ grows in one direction only, $\\sqrt{x}$ does not reach negative inputs, and $x^2 + x$ is a parabola whose axis is not the y-axis.',
      '### How the picture proves it',
      '- $f(x)$ — solid blue',
      '- $f(-x)$ — dashed amber, the mirror in the y-axis',
      '- $-f(-x)$ — dashed teal, the half turn about the origin',
      'Even: blue and amber coincide. Odd: blue and teal coincide. Neither: no two coincide.',
      '### Why transformations break symmetry',
      'In $f(x) = a \\cdot p(b(x - h)) + k$, a shift $h$ moves the mirror line off the y-axis and a shift $k$ moves the centre of the half turn off the origin. The scales $a$ and $b$ do not move the axes, so they keep the symmetry of $p$.'
    ]
  },

  choiceLabel: 'Base function',
  choices: [
    fn('quadratic', 'Quadratic', 'Even', 'p(x) = x^2', 'x^2', '(-x)^2', 'x^2', '$p(-x) = p(x)$: even.'),
    fn('absolute', 'Absolute', 'Even', 'p(x) = abs(x)', '|x|', '|-x|', '|x|', '$p(-x) = p(x)$: even.'),
    fn('cosine', 'Cosine', 'Even', 'p(x) = cos(x)', '\\cos x', '\\cos(-x)', '\\cos x', '$p(-x) = p(x)$: even.'),
    fn('identity', 'Identity', 'Odd', 'p(x) = x', 'x', '-x', '-x', '$p(-x) = -p(x)$: odd.'),
    fn('cubic', 'Cubic', 'Odd', 'p(x) = x^3', 'x^3', '(-x)^3', '-x^3', '$p(-x) = -p(x)$: odd.'),
    fn('sine', 'Sine', 'Odd', 'p(x) = sin(x)', '\\sin x', '\\sin(-x)', '-\\sin x', '$p(-x) = -p(x)$: odd.'),
    fn('reciprocal', 'Reciprocal', 'Odd', 'p(x) = 1/x', '\\dfrac{1}{x}', '\\dfrac{1}{-x}', '-\\dfrac{1}{x}', '$p(-x) = -p(x)$: odd.'),
    fn('sqrt', 'Square root', 'Neither', 'p(x) = sqrt(x)', '\\sqrt{x}', '\\sqrt{-x}', '\\text{undefined for } x > 0', 'the domain blocks the comparison: neither.'),
    fn('exponential', 'Exponential', 'Neither', 'p(x) = e^x', 'e^x', 'e^{-x}', '\\dfrac{1}{e^x}', 'neither $p(x)$ nor $-p(x)$: neither.'),
    fn('logarithmic', 'Logarithmic', 'Neither', 'p(x) = ln(x)', '\\ln x', '\\ln(-x)', '\\text{undefined for } x > 0', 'the domain blocks the comparison: neither.'),
    fn('tilted', 'x² + x', 'Neither', 'p(x) = x^2 + x', 'x^2 + x', '(-x)^2 + (-x)', 'x^2 - x', '$x^2 - x$ is neither $p(x)$ nor $-p(x) = -x^2 - x$: neither.')
  ],
  startChoice: 'quadratic'
};

export default symmetry;
