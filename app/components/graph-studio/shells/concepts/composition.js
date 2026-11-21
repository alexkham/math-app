// Graph Studio — concept tool data: Composition of functions
//
// Two menus, the outer function f and the inner function g; both orders
// f(g(x)) (blue) and g(f(x)) (amber) on one graph, and a point x = p traced
// through the two steps of the order the tab shows. The teaching text is
// that of the earlier Composition tool (app/components/functions/compositions).
//
// Each choice also sets a one-number row (r for f, s for g) so the rules
// can recognise notable pairs: the same function twice, the identity,
// √ with x², e^x with ln.
//
// This file is data for <ConceptShell concept={composition} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const AMBER = '#B45309';
const TEAL = '#0F766E';
const GRAY = '#64748b';

// the ten functions: code, menu label, row body, TeX with a hole for the input
const FUNCS = [
  [1, 'identity', 'Identity', 'x', i => i],
  [2, 'quadratic', 'Quadratic', 'x^2', i => `(${i})^2`],
  [3, 'cubic', 'Cubic', 'x^3', i => `(${i})^3`],
  [4, 'reciprocal', 'Reciprocal', '1/x', i => `\\dfrac{1}{${i}}`],
  [5, 'exponential', 'Exponential', 'e^x', i => `e^{${i}}`],
  [6, 'logarithmic', 'Logarithmic', 'ln(x)', i => `\\ln(${i})`],
  [7, 'sine', 'Sine', 'sin(x)', i => `\\sin(${i})`],
  [8, 'cosine', 'Cosine', 'cos(x)', i => `\\cos(${i})`],
  [9, 'absolute', 'Absolute', 'abs(x)', i => `|${i}|`],
  [10, 'sqrt', 'Square root', 'sqrt(x)', i => `\\sqrt{${i}}`]
];
const plain = t => t('x').replace(/^\((x)\)/, '$1');

const outer = FUNCS.map(([code, id, label, body, t]) => ({
  id, label, rows: { f: `f(x) = ${body}`, r: `r(x) = ${code}` },
  says: [{ text: `**Outer** · $f(x) = ${plain(t)}$, so $g(f(x)) = g\\big(${plain(t)}\\big)$` }]
}));
const inner = FUNCS.map(([code, id, label, body, t]) => ({
  id, label, rows: { g: `g(x) = ${body}`, s: `s(x) = ${code}` },
  says: [{ text: `**Inner** · $g(x) = ${plain(t)}$, so $f(g(x)) = f\\big(${plain(t)}\\big)$` }]
}));

// notes on notable pairs, under both tabs
const PAIRS = [
  { when: 'r(0) == s(0)', text: '**Notable** · $f$ and $g$ are the **same** function, so $f \\circ g = g \\circ f$: the two curves coincide.' },
  { when: 'r(0) == 1 and s(0) != 1', text: '**Notable** · with the identity outside, $f(g(x)) = g(x)$, and with it inside, $g(f(x)) = g(x)$ too: both orders give $g$.' },
  { when: 's(0) == 1 and r(0) != 1', text: '**Notable** · with the identity as $g$, both orders give $f$: $f(g(x)) = f(x)$ and $g(f(x)) = f(x)$.' },
  { when: '(r(0) == 10 and s(0) == 2) or (r(0) == 2 and s(0) == 10)', text: '**Notable** · $\\sqrt{x^2} = |x|$ for every $x$, but $(\\sqrt{x})^2 = x$ only for $x \\geq 0$. The two orders are **not** equal, and the picture shows it: one is a V, the other half a line.' },
  { when: '(r(0) == 5 and s(0) == 6) or (r(0) == 6 and s(0) == 5)', text: '**Notable** · these are **inverses**: $e^{\\ln x} = x$ for $x > 0$, and $\\ln(e^x) = x$ for every $x$. Both orders collapse to the line $y = x$, one of them only on $x > 0$.' }
];

const ORDER = '**Why the order matters** · composition is **not commutative**: $f \\circ g$ applies $g$ first and feeds the result into $f$. Swapping the order changes what is worked out first, and usually changes the answer.';

const composition = {
  id: 'function-composition',
  title: 'Composition of functions',

  scene: {
    expressions: [
      { id: 'p', text: 'p = 1', slider: { min: -5, max: 5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'r', text: 'r(x) = 2', hidden: true, lock: 'hidden-row' },
      { id: 's', text: 's(x) = 7', hidden: true, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^2', color: GRAY, width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'g', text: 'g(x) = sin(x)', color: TEAL, width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'fg', text: 'y = f(g(x))', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'gf', text: 'y = g(f(x))', color: AMBER, width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 }
  },
  legend: [
    { row: 'f', tex: null },
    { row: 'g', tex: null },
    { row: 'fg', tex: '(f \\circ g)(x) = f(g(x))' },
    { row: 'gf', tex: '(g \\circ f)(x) = g(f(x))' }
  ],

  sliders: { p: { label: 'input to trace', default: 1, seconds: 10 } },

  sections: [
    {
      id: 'fog', label: 'Trace f ∘ g', title: 'Composition', formula: '(f \\circ g)(x) = f\\big(g(x)\\big)', sliders: ['p'], constants: { m: 1 },
      hint: 'Follow one input through g, then f.',
      general: ['Read it from the inside out: first $g$ acts on $x$, then $f$ acts on what $g$ gave.'],
      notes: [
        { when: 'abs(f(g(p))) < 1e300', text: '**Trace at $x = {{p}}$** · first $g({{p}}) = {{g(p)}}$, then $f({{g(p)}}) = {{f(g(p))}}$. The teal dot is the first step, the blue dot the answer.' },
        { when: 'not (abs(g(p)) < 1e300)', text: '**Trace at $x = {{p}}$** · $g$ is not defined at ${{p}}$, so neither is $f(g({{p}}))$.' },
        { when: 'abs(g(p)) < 1e300 and not (abs(f(g(p))) < 1e300)', text: '**Trace at $x = {{p}}$** · first $g({{p}}) = {{g(p)}}$, but $f$ is not defined at ${{g(p)}}$: this input is outside the domain of $f \\circ g$.' },
        { text: ORDER }, ...PAIRS
      ]
    },
    {
      id: 'gof', label: 'Trace g ∘ f', title: 'Composition', formula: '(g \\circ f)(x) = g\\big(f(x)\\big)', sliders: ['p'], constants: { m: 2 },
      hint: 'Follow one input through f, then g.',
      general: ['The other order: first $f$ acts on $x$, then $g$ acts on what $f$ gave.'],
      notes: [
        { when: 'abs(g(f(p))) < 1e300', text: '**Trace at $x = {{p}}$** · first $f({{p}}) = {{f(p)}}$, then $g({{f(p)}}) = {{g(f(p))}}$. The gray dot is the first step, the amber dot the answer.' },
        { when: 'not (abs(f(p)) < 1e300)', text: '**Trace at $x = {{p}}$** · $f$ is not defined at ${{p}}$, so neither is $g(f({{p}}))$.' },
        { when: 'abs(f(p)) < 1e300 and not (abs(g(f(p))) < 1e300)', text: '**Trace at $x = {{p}}$** · first $f({{p}}) = {{f(p)}}$, but $g$ is not defined at ${{f(p)}}$: this input is outside the domain of $g \\circ f$.' },
        { text: ORDER }, ...PAIRS
      ]
    }
  ],
  appliedHeading: 'For the current pair',

  marks: [
    { type: 'vline', x: 'p', dashed: true, color: '#94a3b8', width: 1 },
    { type: 'point', x: 'p', y: 'g(p)', style: 'solid', color: TEAL, radius: 4, when: 'm == 1' },
    { type: 'point', x: 'p', y: 'f(g(p))', style: 'solid', color: BLUE, radius: 5, when: 'm == 1' },
    { type: 'point', x: 'p', y: 'f(p)', style: 'solid', color: GRAY, radius: 4, when: 'm == 2' },
    { type: 'point', x: 'p', y: 'g(f(p))', style: 'solid', color: AMBER, radius: 5, when: 'm == 2' }
  ],
  toggles: [
    { id: 'parts', label: 'f and g alone', rows: ['f', 'g'], on: false },
    { id: 'marks', label: 'Traced input', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What is a composition?',
      'Composing two functions means feeding the output of one into the other. $(f \\circ g)(x) = f(g(x))$: first $g$, then $f$.',
      '### How to read the graph',
      '- $f$ (dashed gray) and $g$ (dashed teal) — each alone; switch them on under the controls',
      '- $f \\circ g$ (solid blue) — first $g$, then $f$',
      '- $g \\circ f$ (solid amber) — first $f$, then $g$',
      'By default only the two compositions are drawn, so the difference between the two orders is the main thing on screen.',
      '### Domain of a composition',
      '$f(g(x))$ is defined only where $g(x)$ is defined **and** lands in the domain of $f$. That is why $\\ln(\\sin x)$ exists only where $\\sin x > 0$, and $\\sqrt{x^2}$ exists everywhere while $(\\sqrt{x})^2$ needs $x \\geq 0$.'
    ]
  },

  choiceLabel: 'Outer f',
  choices: outer,
  startChoice: 'quadratic',
  choice2Label: 'Inner g',
  choices2: inner,
  startChoice2: 'sine',
  choiceJoin: ' ∘ '
};

export default composition;
