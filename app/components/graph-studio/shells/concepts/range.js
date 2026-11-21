// Graph Studio — concept tool data: Range of a function
//
// Which outputs g(x) = a · f(b(x − h)) + k can produce: the stretch of
// the y-axis that is the range, how a and k move it, why b and h do not,
// and a test level y = q to probe single values. The teaching text is that
// of the earlier Range tool (app/components/functions/range).
//
// This file is data for <ConceptShell concept={range} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, "### " a small heading, {{…}} a value from the sliders.

const BLUE = 'rgba(37, 99, 235, 0.55)';
const RED = '#dc2626';
const NAVY = '#06357A';

// with a = 0 every output is k: the range is the single value k
const ONLY_K = 'a == 0';
const AT_K = 'abs(q - k) < 0.000001';
const POINT_K = { type: 'point', x: 0, y: 'k', style: 'solid', color: BLUE, radius: 5, when: ONLY_K };
const SAYS_K = { when: ONLY_K, text: '**Current range** · only $y = {{k}}$. With $a = 0$ every output of $f$ is multiplied by $0$, so $g$ is the constant ${{k}}$.' };

// the dot on the y-axis at the test level, navy inside the range, red outside
const probe = inside => [
  { type: 'point', x: 0, y: 'q', style: 'solid', color: NAVY, radius: 5, label: 'in the range', when: inside },
  { type: 'point', x: 0, y: 'q', style: 'solid', color: RED, radius: 5, label: 'outside', when: `not (${inside})` }
];
const verdict = inside => [
  { when: inside, text: '**Test level** · $y = {{q}}$ is **in the range**: some input gives $g(x) = {{q}}$.' },
  { when: `not (${inside})`, text: '**Test level** · $y = {{q}}$ is **outside the range**: no input gives this output.' }
];

// the four shapes a range takes here
const KINDS = {
  all: {
    group: 'Unrestricted (ℝ)', base: 'all real numbers, $\\mathbb{R}$',
    inside: `a != 0 or ${AT_K}`,
    marks: [{ type: 'axisY', from: -Infinity, to: Infinity, color: BLUE, when: 'a != 0' }],
    says: [{ when: 'a != 0', text: '**Current range** · all real numbers, $\\mathbb{R}$. Scaling and shifting all of $\\mathbb{R}$ gives all of $\\mathbb{R}$ again.' }]
  },
  atLeast: {
    group: 'Bounded below', base: '$y \\geq 0$',
    inside: `(a > 0 and q >= k) or (a < 0 and q <= k) or (a == 0 and ${AT_K})`,
    marks: [
      { type: 'axisY', from: 'k', to: Infinity, color: BLUE, when: 'a > 0' },
      { type: 'axisY', from: -Infinity, to: 'k', color: BLUE, when: 'a < 0' }
    ],
    says: [
      { when: 'a > 0', text: '**Current range** · $y \\geq {{k}}$' },
      { when: 'a < 0', text: '**Current range** · $y \\leq {{k}}$ — a negative $a$ flips the range across the line $y = {{k}}$.' }
    ]
  },
  above: {
    group: 'Bounded below', base: '$y > 0$',
    inside: `(a > 0 and q > k) or (a < 0 and q < k) or (a == 0 and ${AT_K})`,
    marks: [
      { type: 'axisY', from: 'k', to: Infinity, openFrom: true, color: BLUE, when: 'a > 0' },
      { type: 'axisY', from: -Infinity, to: 'k', openTo: true, color: BLUE, when: 'a < 0' }
    ],
    says: [
      { when: 'a > 0', text: '**Current range** · $y > {{k}}$' },
      { when: 'a < 0', text: '**Current range** · $y < {{k}}$ — a negative $a$ flips the range across the line $y = {{k}}$.' }
    ]
  },
  wave: {
    group: 'Bounded [−1, 1]', base: '$-1 \\leq y \\leq 1$',
    inside: 'abs(q - k) <= abs(a) + 0.000001',
    marks: [{ type: 'axisY', from: 'k - abs(a)', to: 'k + abs(a)', color: BLUE, when: 'a != 0' }],
    says: [{ when: 'a != 0', text: '**Current range** · ${{k - abs(a)}} \\leq y \\leq {{k + abs(a)}}$: the middle moves to ${{k}}$ and the half-height becomes $|a| = {{abs(a)}}$.' }]
  },
  allBut: {
    group: 'Excluded point', base: '$y \\neq 0$',
    inside: `(a != 0 and not (${AT_K})) or (a == 0 and ${AT_K})`,
    marks: [
      { type: 'axisY', from: -Infinity, to: 'k', openTo: true, color: BLUE, when: 'a != 0' },
      { type: 'axisY', from: 'k', to: Infinity, openFrom: true, color: BLUE, when: 'a != 0' }
    ],
    says: [{ when: 'a != 0', text: '**Current range** · $y \\neq {{k}}$: every output except the level of the horizontal asymptote.' }]
  }
};

const fn = (id, label, row, tex, kind) => {
  const K = KINDS[kind];
  return {
    id, label, group: K.group, rows: { f: row },
    marks: [...K.marks, POINT_K, ...probe(K.inside)],
    says: [
      { text: `**Base function** · $f(x) = ${tex}$\n**Base range** · ${K.base}` },
      ...K.says, SAYS_K,
      ...verdict(K.inside)
    ]
  };
};

const range = {
  id: 'function-range',
  title: 'Range of a function',

  scene: {
    expressions: [
      { id: 'a', text: 'a = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'k', text: 'k = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'q', text: 'q = 1', slider: { min: -10, max: 10, step: 0.05 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^2', color: '#64748b', width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'g', text: 'g(x) = a f(b (x - h)) + k', color: '#2563EB', width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.03, uy: 0.03 }
  },
  legend: [
    { row: 'f', tex: null },
    { row: 'g', tex: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k' }
  ],

  sliders: {
    a: { label: 'vertical scale', default: 1, seconds: 6 },
    k: { label: 'vertical shift', default: 0, seconds: 6 },
    b: { label: 'horizontal scale', default: 1, seconds: 6 },
    h: { label: 'horizontal shift', default: 0, seconds: 6 },
    q: { label: 'test level', default: 1, seconds: 10 }
  },

  sections: [
    {
      id: 'output', label: 'Output: a, k', title: 'Range', formula: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k', sliders: ['a', 'k', 'q'],
      hint: 'a and k change what comes out of f, so they can move the range.',
      general: [],
      notes: []
    },
    {
      id: 'input', label: 'Input: b, h', title: 'Range', formula: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k', sliders: ['b', 'h', 'q'],
      hint: 'b and h change which input reaches f. The range stays put.',
      general: [],
      notes: [{ text: 'Move $b$ and $h$: the curve changes, the blue stretch on the y-axis does not.' }]
    }
  ],
  appliedHeading: 'For the current setup',

  // the test level, under every choice
  marks: [{ type: 'hline', y: 'q', dashed: true, color: '#94a3b8', width: 1 }],
  toggles: [
    { id: 'base', label: 'Original function f', rows: ['f'], on: true },
    { id: 'marks', label: 'Range and test level', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What is the range?',
      'The **range** of a function is the set of outputs it can actually produce. Some functions reach every real number (linear, cubic, logarithmic). Others are stuck inside a smaller set:',
      '- $x^2$ — always $\\geq 0$; the range is $[0, \\infty)$',
      '- $e^x$ — always $> 0$; the range is $(0, \\infty)$',
      '- $\\sin(x)$, $\\cos(x)$ — always between $-1$ and $1$',
      '- $1/x$ — reaches everything except $0$',
      'On the y-axis of the graph, the blue stretch shows which outputs the function can produce. Move the test level to probe a single value: a navy dot means it is **reached** (some $x$ gives this $y$), a red dot means it is **not reached**.',
      '### Endpoints: open or closed',
      'A **closed** end (filled circle) means the boundary value is reached. $\\sqrt{x}$ at $y = 0$: yes, $\\sqrt{0} = 0$, so $y = 0$ is in the range.',
      'An **open** end (hollow circle) means the boundary is approached but never reached. $e^x$ gets as close to $0$ as you like as $x \\to -\\infty$, but never equals $0$.',
      '### Excluded values',
      'Some functions hit every output except one. $1/x$ reaches every real number except $0$ — it has a horizontal asymptote at $y = 0$. The stretch covers the whole y-axis except for a hollow circle at that value.',
      '### Why b and h don\'t matter',
      'In $g(x) = a \\cdot f(b(x - h)) + k$ the parameters $b$ and $h$ act on the input before $f$ runs — they decide which $x$ feeds into $f$. The outputs $f$ can produce are decided by $f$ alone; relabelling the inputs does not change which numbers come out. Then $a$ scales those outputs and $k$ shifts them, and those are the only operations that move the range.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn('identity', 'Identity', 'f(x) = x', 'x', 'all'),
    fn('linear', 'Linear (2x)', 'f(x) = 2x', '2x', 'all'),
    fn('cubic', 'Cubic', 'f(x) = x^3', 'x^3', 'all'),
    fn('logarithmic', 'Logarithmic', 'f(x) = ln(x)', '\\ln(x)', 'all'),
    fn('quadratic', 'Quadratic', 'f(x) = x^2', 'x^2', 'atLeast'),
    fn('absolute', 'Absolute', 'f(x) = abs(x)', '|x|', 'atLeast'),
    fn('sqrt', 'Square root', 'f(x) = sqrt(x)', '\\sqrt{x}', 'atLeast'),
    fn('exponential', 'Exponential', 'f(x) = e^x', 'e^x', 'above'),
    fn('sine', 'Sine', 'f(x) = sin(x)', '\\sin(x)', 'wave'),
    fn('cosine', 'Cosine', 'f(x) = cos(x)', '\\cos(x)', 'wave'),
    fn('reciprocal', 'Reciprocal', 'f(x) = 1/x', '\\dfrac{1}{x}', 'allBut')
  ],
  startChoice: 'quadratic'
};

// the same closing notes under both tabs
const CLOSING = [
  { text: '### How parameters affect the range' },
  { text: 'Only $a$ and $k$ can change the range. They transform the output of the base function:\n- $k$ — shifts every output up or down by the same amount\n- $a$ — scales every output by $a$; if $a < 0$, the range flips across the line $y = k$' },
  { text: '$b$ and $h$ transform the input — they change which $x$ gives each output, but the set of outputs the function can reach stays the same. Move them and the range stays put.' }
];
for (const s of range.sections) s.notes = [...s.notes, ...CLOSING];

export default range;
