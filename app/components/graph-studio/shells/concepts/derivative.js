// Graph Studio — concept tool data: The derivative as a function
//
// f and its derivative f′ on one graph, and a point x₀: the tangent to f
// at x₀, and the point (x₀, f′(x₀)) on the derivative's curve, joined by a
// dashed line — the height of f′ is the slope of f. Each function brings
// its exact derivative D. The teaching text is that of the earlier
// Derivative tool (app/components/functions/derivative).
//
// This file is data for <ConceptShell concept={derivative} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';

const derived = [
  { name: 'y0', value: 'F(x_0)' },
  { name: 'm', value: 'D(x_0)' },
  { name: 'ok', value: 'abs(y0) < 1e300 and abs(m) < 1e300 ? 1 : 0' }
];
const OK = 'ok == 1';

const NOW = [
  { when: OK, text: '**At $x_0 = {{x_0}}$** · $f(x_0) = {{y0 | 3}}$ and $f\'(x_0) = {{m | 3}}$: the tangent to $f$ has slope ${{m | 3}}$, and the derivative\'s curve is at height ${{m | 3}}$ right below or above it.' },
  { when: `${OK} and m > 0.001`, text: '$f\'(x_0) > 0$, so $f$ is **rising** here.' },
  { when: `${OK} and m < -0.001`, text: '$f\'(x_0) < 0$, so $f$ is **falling** here.' },
  { when: `${OK} and abs(m) <= 0.001`, text: '$f\'(x_0) = 0$: the tangent is **horizontal** and $f\'$ crosses or touches the x-axis — a candidate for a maximum or minimum of $f$.' },
  { when: 'ok == 0', text: '**At $x_0 = {{x_0}}$** · $f$ or $f\'$ is not defined here. Move $x_0$ into the domain.' }
];

const fn = (id, label, F, D, tex, dTex, tries) => ({
  id, label, rows: { F: `F(x) = ${F}`, D: `D(x) = ${D}` },
  says: [{ text: `**Function** · $f(x) = ${tex}$\n**Derivative** · $f'(x) = ${dTex}$` + (tries ? `\n**Points to try** · ${tries}` : '') }]
});

const derivative = {
  id: 'derivative',
  title: 'The derivative',

  scene: {
    expressions: [
      { id: 'x0', text: 'x_0 = 1', slider: { min: -5, max: 5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'F', text: 'F(x) = x^2', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = 2x', color: NAVY, width: 2, dashed: true, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.015, uy: 0.015 }
  },
  legend: [
    { row: 'F', tex: 'f(x)' },
    { row: 'D', tex: "f'(x)" }
  ],

  sliders: { x_0: { label: 'the point', default: 1, seconds: 12 } },
  derived,
  readouts: [
    { tex: 'f(x_0)', value: 'y0', decimals: 3 },
    { tex: "f'(x_0)", value: 'm', decimals: 3 }
  ],

  sections: [{
    id: 'point', label: 'Slide x₀', title: 'Slope and derivative', formula: "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}", sliders: ['x_0'],
    hint: 'The height of the derivative is the slope of the function.',
    general: ['The amber tangent touches $f$ at $x_0$; its slope is $f\'(x_0)$. The navy dot at the same $x_0$ sits on the curve of $f\'$ at exactly that height. Slide $x_0$ and the two stay in step.'],
    notes: NOW
  }],
  appliedHeading: 'For this function',

  marks: [
    { type: 'line', x: 'x_0', y: 'y0', slope: 'm', color: AMBER, width: 2, when: OK },
    { type: 'point', x: 'x_0', y: 'y0', style: 'solid', color: BLUE, radius: 5, label: 'f(x₀)', when: OK },
    { type: 'point', x: 'x_0', y: 'm', style: 'solid', color: NAVY, radius: 5, label: "f'(x₀)", when: OK },
    { type: 'vline', x: 'x_0', dashed: true, color: '#94a3b8', width: 1 }
  ],
  toggles: [
    { id: 'deriv', label: "Curve of f'", rows: ['D'], on: true },
    { id: 'marks', label: 'Tangent and points', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What is a derivative?',
      'The **derivative** of $f$ at a point is the instantaneous rate of change: how fast the output changes when the input changes a tiny bit. On the graph it is the slope of the **tangent line**, the line that just touches the curve there.',
      '### Two ways to see it',
      '- **On the graph of $f$** — pick a point, draw the tangent; its slope is the derivative there.',
      "- **As a function $f'$ of its own** — draw the derivative's value at every $x$. Its height at any $x$ is the slope of $f$ at that same $x$.",
      'This tool shows both at once.',
      '### What to look for',
      "- **Highest and lowest points of $f$** sit where $f'$ is zero: at the top of a hill the tangent is level.",
      "- **Steep stretches of $f$** push $f'$ far from zero.",
      "- **Inflection points of $f$**, where the bending changes, sit at the highest and lowest points of $f'$.",
      '### Exact and numerical',
      "For the functions here the derivative has a clean formula ($\\frac{d}{dx}x^2 = 2x$, $\\frac{d}{dx}\\sin x = \\cos x$, …). When a function has none, a calculator uses the central difference $\\frac{f(x + h) - f(x - h)}{2h}$ with a small $h$."
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn('identity', 'Identity', 'x', '1', 'x', '1', 'any — the slope is $1$ everywhere, so $f\'$ is the flat line $y = 1$.'),
    fn('quadratic', 'Quadratic', 'x^2', '2x', 'x^2', '2x', '$x_0 = 0$, the lowest point of $f$, where $f\'$ crosses zero.'),
    fn('cubic', 'Cubic', 'x^3', '3x^2', 'x^3', '3x^2', '$x_0 = 0$: $f\'(0) = 0$ but $f$ keeps rising — a level tangent without a maximum or minimum.'),
    fn('sine', 'Sine', 'sin(x)', 'cos(x)', '\\sin x', '\\cos x', '$x_0 = 1.57$ (a top of $f$, $f\' = 0$) and $x_0 = 0$ (steepest point of $f$, top of $f\'$).'),
    fn('cosine', 'Cosine', 'cos(x)', '-sin(x)', '\\cos x', '-\\sin x', '$x_0 = 0$ (a top of $f$) and $x_0 = 1.57$ (steepest descent, lowest point of $f\'$).'),
    fn('exponential', 'Exponential', 'e^x', 'e^x', 'e^x', 'e^x', 'any — $f\'$ lies exactly on $f$: the slope always equals the height.'),
    fn('logarithm', 'Logarithm', 'ln(x)', '1/x + 0 * ln(x)', '\\ln x', '\\dfrac{1}{x}', '$x_0 = 1$, where $f = 0$ and the slope is $1$; the slope shrinks as $x$ grows.')
  ],
  startChoice: 'quadratic'
};

export default derivative;
