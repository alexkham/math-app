// Graph Studio — concept tool data: Domain of a function
//
// Where g(x) = a · f(b(x − h)) + k accepts inputs: the stretch of the
// x-axis that is the domain, how b and h move it, why a and k do not,
// and a test point to probe single values. The teaching text is that of
// the earlier Domain tool (app/components/functions/domain).
//
// This file is data for <ConceptShell concept={domain} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, "### " a small heading, {{…}} a value from the sliders.

const BLUE = 'rgba(37, 99, 235, 0.55)';
const RED = '#dc2626';

// the three shapes a domain takes here
const everywhere = [{ type: 'axisX', from: -Infinity, to: Infinity, color: BLUE }];

const ALL_REALS = {
  marks: everywhere,
  says: tex => [
    { text: `**Base function** · $f(x) = ${tex}$\n**Base domain** · all real numbers, $\\mathbb{R}$` },
    { text: '**Current domain** · all real numbers, $\\mathbb{R}$. No value of $b$ or $h$ takes anything away from it.' }
  ]
};

const unrestricted = (id, label, row, tex) => ({
  id, label, group: 'Unrestricted', rows: { f: row }, marks: ALL_REALS.marks, says: ALL_REALS.says(tex)
});

const domain = {
  id: 'function-domain',
  title: 'Domain of a function',

  scene: {
    expressions: [
      { id: 'b', text: 'b = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'a', text: 'a = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'k', text: 'k = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'p', text: 'p = 1', slider: { min: -10, max: 10, step: 0.05 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = ln(x)', color: '#64748b', width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'g', text: 'g(x) = a f(b (x - h)) + k', color: '#2563EB', width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.03, uy: 0.03 }
  },
  legend: [
    { row: 'f', tex: null },
    { row: 'g', tex: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k' }
  ],

  sliders: {
    b: { label: 'horizontal scale', default: 1, seconds: 6 },
    h: { label: 'horizontal shift', default: 0, seconds: 6 },
    a: { label: 'vertical scale', default: 1, seconds: 6 },
    k: { label: 'vertical shift', default: 0, seconds: 6 },
    p: { label: 'test point', default: 1, seconds: 10 }
  },

  derived: [
    { name: 'gp', value: 'g(p)' },
    { name: 'inside', value: 'abs(g(p)) < 1e300 ? 1 : 0' }
  ],
  readouts: [{ tex: 'g(p)', value: 'gp', decimals: 3 }],

  sections: [
    {
      id: 'input', label: 'Input: b, h', title: 'Domain', formula: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k', sliders: ['b', 'h', 'p'],
      hint: 'b and h change what reaches f, so they can move the domain.',
      general: [],
      notes: []
    },
    {
      id: 'output', label: 'Output: a, k', title: 'Domain', formula: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k', sliders: ['a', 'k', 'p'],
      hint: 'a and k change what comes out of f. The domain stays put.',
      general: [],
      notes: [{ text: 'Move $a$ and $k$: the curve changes, the blue stretch on the x-axis does not.' }]
    }
  ],
  appliedHeading: 'For the current setup',

  // said under every choice
  marks: [
    { type: 'vline', x: 'p', dashed: true, color: '#94a3b8', width: 1 },
    { type: 'point', x: 'p', y: 'gp', style: 'solid', color: '#06357A', radius: 4, when: 'inside == 1' },
    { type: 'point', x: 'p', y: 0, style: 'solid', color: '#06357A', radius: 5, label: 'in the domain', when: 'inside == 1' },
    { type: 'point', x: 'p', y: 0, style: 'solid', color: RED, radius: 5, label: 'outside', when: 'inside == 0' }
  ],
  toggles: [
    { id: 'base', label: 'Original function f', rows: ['f'], on: true },
    { id: 'marks', label: 'Domain and test point', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What is the domain?',
      'The **domain** of a function is the set of inputs where it is defined. Some functions accept every real number (polynomials, sine, cosine, $e^x$). Others come with restrictions baked in:',
      '- $\\ln(x)$ — only defined for $x > 0$',
      '- $\\sqrt{x}$ — only defined for $x \\geq 0$',
      '- $1/x$ — defined everywhere except $x = 0$',
      'On the x-axis of the graph, the thick blue stretch shows where the function accepts an input. Move the test point to probe a specific value — a dark dot means **in the domain**, a red one means **outside**.',
      '### Half-line endpoints: open vs closed',
      'A **closed** endpoint (filled circle) means the boundary value is included. $\\sqrt{x}$ at $x = 0$: yes, $\\sqrt{0} = 0$, so $x = 0$ is in the domain. Closed.',
      'An **open** endpoint (hollow circle) means the boundary is excluded. $\\ln(x)$ at $x = 0$: $\\ln(0)$ is undefined (the limit is $-\\infty$), so $x = 0$ is not in the domain. Open.',
      '### Excluded points',
      'Some functions are defined everywhere except a single value — like $1/x$ at $x = 0$. The stretch covers the whole axis except for a hollow circle at the excluded point.',
      '### Why a and k do not matter',
      'Think about the formula $g(x) = a \\cdot f(b(x - h)) + k$. The input that reaches the inner $f$ is $b(x - h)$ — only $b$ and $h$ appear there. After $f$ produces its output, $a$ and $k$ scale and shift it, but by that point the question "is this input legal?" has already been answered. Multiplying or shifting the output cannot make a forbidden input suddenly legal.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    {
      id: 'logarithmic', label: 'Logarithmic', group: 'Restricted', rows: { f: 'f(x) = ln(x)' },
      marks: [
        { type: 'axisX', from: 'h', to: Infinity, openFrom: true, color: BLUE, when: 'b > 0' },
        { type: 'axisX', from: -Infinity, to: 'h', openTo: true, color: BLUE, when: 'b < 0' }
      ],
      says: [
        { text: '**Base function** · $f(x) = \\ln(x)$\n**Base domain** · $x > 0$' },
        { when: 'b > 0', text: '**Current domain** · $x > {{h}}$' },
        { when: 'b < 0', text: '**Current domain** · $x < {{h}}$ — a negative $b$ flips the direction of the inequality.' },
        { when: 'b == 0', text: '**Current domain** · empty. With $b = 0$ the input that reaches $\\ln$ is always $0$, and $\\ln(0)$ is not defined.' }
      ]
    },
    {
      id: 'sqrt', label: 'Square root', group: 'Restricted', rows: { f: 'f(x) = sqrt(x)' },
      marks: [
        { type: 'axisX', from: 'h', to: Infinity, color: BLUE, when: 'b > 0' },
        { type: 'axisX', from: -Infinity, to: 'h', color: BLUE, when: 'b < 0' },
        { type: 'axisX', from: -Infinity, to: Infinity, color: BLUE, when: 'b == 0' }
      ],
      says: [
        { text: '**Base function** · $f(x) = \\sqrt{x}$\n**Base domain** · $x \\geq 0$' },
        { when: 'b > 0', text: '**Current domain** · $x \\geq {{h}}$' },
        { when: 'b < 0', text: '**Current domain** · $x \\leq {{h}}$ — a negative $b$ flips the direction of the inequality.' },
        { when: 'b == 0', text: '**Current domain** · all real numbers. With $b = 0$ the input that reaches the root is always $0$, and $\\sqrt{0} = 0$.' }
      ]
    },
    {
      id: 'reciprocal', label: 'Reciprocal', group: 'Restricted', rows: { f: 'f(x) = 1/x' },
      marks: [
        { type: 'axisX', from: -Infinity, to: 'h', openTo: true, color: BLUE, when: 'b != 0' },
        { type: 'axisX', from: 'h', to: Infinity, openFrom: true, color: BLUE, when: 'b != 0' }
      ],
      says: [
        { text: '**Base function** · $f(x) = \\dfrac{1}{x}$\n**Base domain** · $x \\neq 0$' },
        { when: 'b != 0', text: '**Current domain** · $x \\neq {{h}}$' },
        { when: 'b == 0', text: '**Current domain** · empty. With $b = 0$ the input that reaches $f$ is always $0$, and $1/0$ is not defined.' }
      ]
    },
    unrestricted('identity', 'Identity', 'f(x) = x', 'x'),
    unrestricted('linear', 'Linear (2x)', 'f(x) = 2x', '2x'),
    unrestricted('quadratic', 'Quadratic', 'f(x) = x^2', 'x^2'),
    unrestricted('cubic', 'Cubic', 'f(x) = x^3', 'x^3'),
    unrestricted('exponential', 'Exponential', 'f(x) = e^x', 'e^x'),
    unrestricted('sine', 'Sine', 'f(x) = sin(x)', '\\sin(x)'),
    unrestricted('cosine', 'Cosine', 'f(x) = cos(x)', '\\cos(x)'),
    unrestricted('absolute', 'Absolute', 'f(x) = abs(x)', '|x|')
  ],
  startChoice: 'logarithmic'
};

// the same closing notes under both tabs
const CLOSING = [
  { when: 'inside == 1', text: '**Test point** · $x = {{p}}$ is **in the domain**: $g({{p}}) = {{gp | 3}}$.' },
  { when: 'inside == 0', text: '**Test point** · $x = {{p}}$ is **outside the domain**: $g$ has no value there.' },
  { text: '### How parameters affect the domain' },
  { text: 'Only $b$ and $h$ can change the domain. They transform the input to the base function:\n- $h$ — shifts the domain boundary along the x-axis by the same amount\n- $b$ — scales the domain boundary by $1/b$; if $b < 0$, the inequality direction flips' },
  { text: '$a$ and $k$ transform the output — they shift and scale what comes out of the function, not where it accepts input. Move them and the domain stays put.' }
];
for (const s of domain.sections) s.notes = [...s.notes, ...CLOSING];

export default domain;
