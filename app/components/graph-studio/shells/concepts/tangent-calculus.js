// Graph Studio — concept tool data: The tangent line (calculus)
//
// f(x) = x³/3 − x, a point c, the tangent there with slope f′(c), and the
// four situations of the earlier tool (app/components/calculus/visualizers/
// FunctionTangentLine): rising, falling, the level tangent at the peak −1
// and at the valley 1. Second tab: the tangent as the best linear
// approximation — step a distance d from c and compare L(c + d) with
// f(c + d). (The functions-section Tangent tool, tangent.js, covers ten
// base functions with transformations; this one stays with the calculus
// page's single curve.)
//
// This file is data for <ConceptShell concept={tangentCalculus} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';

const derived = [
  { name: 'y0', value: 'f(c)' },
  { name: 'm', value: 'D(c)' },
  { name: 'L', value: 'y0 + m * d' },
  { name: 'gap', value: 'f(c + d) - L' }
];
const FLAT = 'abs(m) < 0.001';

const SLOPE = [
  { text: '**At $c = {{c}}$** · $f(c) = {{y0 | 3}}$, slope $f\'(c) = c^2 - 1 = {{m | 3}}$' },
  { when: `${FLAT} and abs(c + 1) < 0.001`, text: '**Level tangent at the peak** ⌒ — $f\'(-1) = 0$: the curve rises up to $c$ and falls after it, so this is a local maximum.' },
  { when: `${FLAT} and abs(c - 1) < 0.001`, text: '**Level tangent at the valley** ⌣ — $f\'(1) = 0$: the curve falls into $c$ and rises after it, so this is a local minimum.' },
  { when: `not (${FLAT}) and m > 0`, text: '**The tangent rises to the right** ↗ — $f\'(c) > 0$, so $f$ is increasing at $c$.' },
  { when: `not (${FLAT}) and m < 0`, text: '**The tangent falls to the right** ↘ — $f\'(c) < 0$, so $f$ is decreasing at $c$.' },
  { when: FLAT, text: '**Tangent line** · $y = {{y0 | 3}}$, a horizontal line' },
  { when: 'm >= 0 and y0 - m * c >= 0 and abs(m) >= 0.001', text: '**Tangent line** · $y = {{m | 3}}\\,x + {{y0 - m * c | 3}}$' },
  { when: 'm >= 0 and y0 - m * c < 0 and abs(m) >= 0.001', text: '**Tangent line** · $y = {{m | 3}}\\,x - {{m * c - y0 | 3}}$' },
  { when: 'm < 0 and y0 - m * c >= 0 and abs(m) >= 0.001', text: '**Tangent line** · $y = -{{-m | 3}}\\,x + {{y0 - m * c | 3}}$' },
  { when: 'm < 0 and y0 - m * c < 0 and abs(m) >= 0.001', text: '**Tangent line** · $y = -{{-m | 3}}\\,x - {{m * c - y0 | 3}}$' }
];

const tangentCalculus = {
  id: 'tangent-line-calculus',
  title: 'Tangent line',

  scene: {
    expressions: [
      { id: 'c', text: 'c = -1.7', slider: { min: -2.4, max: 2.4, step: 0.05 }, lock: 'hidden-row' },
      { id: 'd', text: 'd = 0.5', slider: { min: -1.5, max: 1.5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^3/3 - x', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = x^2 - 1', hidden: true, lock: 'hidden-row' }
    ],
    view: { cx: 0, cy: 0, ux: 0.009, uy: 0.009 }
  },
  legend: [{ row: 'f', tex: 'f(x) = \\tfrac{1}{3}x^3 - x' }],

  sliders: {
    c: { label: 'the point c', default: -1.7, seconds: 12 },
    d: { label: 'step from c', default: 0.5, seconds: 8 }
  },
  derived,
  readouts: [{ tex: "f'(c)", value: 'm', decimals: 3 }],

  sections: [
    {
      id: 'slope', label: 'Slope at c', title: 'The tangent at c', formula: "y = f(c) + f'(c)\\,(x - c)", sliders: ['c'], constants: { t: 1 },
      hint: 'The derivative is the slope of the tangent.',
      general: ["The tangent at $x = c$ is the one line through $(c, f(c))$ with slope $f'(c)$. That is the geometric meaning of the derivative: $f'(c)$ **is** the slope of the tangent there."],
      notes: SLOPE
    },
    {
      id: 'approx', label: 'Linear approximation', title: 'Best linear approximation', formula: "f(c + d) \\approx L(c + d) = f(c) + f'(c)\\,d", sliders: ['d', 'c'], constants: { t: 2 },
      hint: 'Near c, the tangent stands in for the curve.',
      general: ['Close to $c$, the tangent line $L$ is the best straight-line stand-in for $f$. Step $d$ away from $c$ and compare the estimate $L(c + d)$ with the true value $f(c + d)$: the error shrinks much faster than $d$ — roughly like $d^2$.'],
      notes: [
        { text: '**At $x = c + d = {{c + d | 2}}$** · the tangent gives $L = {{L | 4}}$, the curve $f = {{f(c + d) | 4}}$; the error is ${{abs(gap) | 4}}$.' },
        { when: 'abs(d) > 0.01', text: 'Halve $d$ and the error drops to about a quarter: the tangent hugs the curve near $c$.' }
      ]
    }
  ],
  appliedHeading: 'Now',

  marks: [
    { type: 'line', x: 'c', y: 'y0', slope: 'm', color: AMBER, width: 2 },
    { type: 'point', x: 'c', y: 'y0', style: 'solid', color: NAVY, radius: 5, label: 'P' },
    { type: 'vline', x: 'c', dashed: true, color: '#94a3b8', width: 1 },
    // the approximation step: the true point and the tangent's estimate, and the gap between them
    { type: 'point', x: 'c + d', y: 'f(c + d)', style: 'solid', color: BLUE, radius: 4, label: 'f(c+d)', when: 't == 2' },
    { type: 'point', x: 'c + d', y: 'L', color: AMBER, radius: 4, label: 'L(c+d)', when: 't == 2' },
    { type: 'polygon', points: [{ x: 'c + d', y: 'L' }, { x: 'c + d', y: 'f(c + d)' }, { x: 'c + d', y: 'f(c + d)' }], color: AMBER, opacity: 0, stroke: '#dc2626', when: 't == 2' }
  ],
  toggles: [{ id: 'marks', label: 'Tangent', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### Definition',
      "The tangent line to $f$ at $x = c$ is the one line through $(c, f(c))$ with slope $f'(c)$. In point-slope form: $y = f(c) + f'(c)(x - c)$.",
      '### Derivative as slope',
      "The derivative at a point **is** the slope of the tangent there. A steep tangent means $f$ is changing fast; a level one means it is momentarily not changing at all.",
      '### Best linear approximation',
      "Near $c$, $f(x) \\approx f(c) + f'(c)(x - c)$. No other straight line fits the curve as well close to $c$: the error is small compared with the distance from $c$.",
      '### Level tangents and critical points',
      "Where $f'(c) = 0$ the tangent is horizontal. That happens at local maxima and minima — and sometimes at points that are neither, like $x^3$ at $0$.",
      '### On this function',
      "For $f(x) = \\tfrac{1}{3}x^3 - x$, $f'(x) = x^2 - 1$: positive for $|x| > 1$, negative for $|x| < 1$, zero at $-1$ (the peak) and $1$ (the valley)."
    ]
  }
};

export default tangentCalculus;
