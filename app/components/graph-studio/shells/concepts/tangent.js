// Graph Studio — concept tool data: The tangent line to a function
//
// f(x) = a · p(b(x − h)) + k with a tangent point x₀ (the slider x_0). Each base function brings its exact
// derivative d, and the chain rule gives the slope:
//   m = f'(x_0) = a · b · d(b(x_0 − h)),   y₀ = f(x_0),   tangent y = y₀ + m(x − x_0).
// Where the slope is not a finite number — a corner (|x| at 0), a vertical
// tangent (√x at 0) or a point outside the domain — there is no tangent.
// The teaching text is that of the earlier Tangent Line tool
// (app/components/functions/tangent).
//
// This file is data for <ConceptShell concept={tangent} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const AMBER = '#B45309';
const NAVY = '#06357A';

const derived = [
  { name: 'y0', value: 'f(x_0)' },
  { name: 'm', value: 'a * b * d(b * (x_0 - h))' },
  { name: 'ok', value: 'abs(y0) < 1e300 and abs(m) < 1e300 ? 1 : 0' },
  { name: 'cut', value: 'y0 - m * x_0' }
];
const OK = 'ok == 1';

// the tangent written out, with the signs tidied
const FLAT = 'abs(m) < 0.0001';
const LINES = [
  { when: `${OK} and ${FLAT}`, text: '- $y = {{y0}}$, a horizontal line' },
  { when: `${OK} and not (${FLAT}) and m > 0 and x_0 >= 0`, text: '- Point-slope: $y = {{y0}} + {{m}}\\,(x - {{x_0}})$' },
  { when: `${OK} and not (${FLAT}) and m > 0 and x_0 < 0`, text: '- Point-slope: $y = {{y0}} + {{m}}\\,(x + {{-x_0}})$' },
  { when: `${OK} and not (${FLAT}) and m < 0 and x_0 >= 0`, text: '- Point-slope: $y = {{y0}} - {{-m}}\\,(x - {{x_0}})$' },
  { when: `${OK} and not (${FLAT}) and m < 0 and x_0 < 0`, text: '- Point-slope: $y = {{y0}} - {{-m}}\\,(x + {{-x_0}})$' },
  { when: `${OK} and not (${FLAT}) and cut >= 0`, text: '- Slope-intercept: $y = {{m}}\\,x + {{cut}}$' },
  { when: `${OK} and not (${FLAT}) and cut < 0`, text: '- Slope-intercept: $y = {{m}}\\,x - {{-cut}}$' }
];
const AT_POINT = [
  { when: OK, text: '**At this point** · $x_0 = {{x_0}}$, so $y_0 = f(x_0) = {{y0}}$, and the slope is $m = f\'(x_0) = {{m}}$.' },
  { when: OK, text: '**Tangent line**' },
  ...LINES,
  { when: `${OK} and ${FLAT}`, text: '**Critical point** · the slope is **zero**, so the tangent is horizontal. This is a candidate for a local maximum, a local minimum or neither, depending on what the curve does on either side.' },
  { when: 'ok == 0', text: '**No tangent here** · at $x_0 = {{x_0}}$ the derivative does not exist: the point is outside the domain, or the curve has a corner or a vertical tangent there. Move $x_0$ to a smooth part of the curve.' }
];

const fn = (id, label, group, p, d, tex, dTex, note) => ({
  id, label, group, rows: { P: `p(x) = ${p}`, D: `d(x) = ${d}` },
  says: [{ text: `**Base function** · $p(x) = ${tex}$, $p'(x) = ${dTex}$` + (note ? `\n${note}` : '') }]
});

const tangent = {
  id: 'tangent-line',
  title: 'Tangent line',

  scene: {
    expressions: [
      { id: 'x0', text: 'x_0 = 1', slider: { min: -10, max: 10, step: 0.05 }, lock: 'hidden-row' },
      { id: 'a', text: 'a = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'k', text: 'k = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'P', text: 'p(x) = x^2', hidden: true, lock: 'hidden-row' },
      { id: 'D', text: 'd(x) = 2x', hidden: true, lock: 'hidden-row' },
      { id: 'base', text: 'y = p(x)', color: '#64748b', width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'f', text: 'f(x) = a p(b (x - h)) + k', color: BLUE, width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 }
  },
  legend: [
    { row: 'base', tex: 'p(x)' },
    { row: 'f', tex: 'f(x) = a \\cdot p\\big(b(x - h)\\big) + k' }
  ],

  sliders: {
    x_0: { label: 'tangent point', default: 1, seconds: 12 },
    a: { label: 'vertical scale', default: 1, seconds: 6 },
    k: { label: 'vertical shift', default: 0, seconds: 6 },
    b: { label: 'horizontal scale', default: 1, seconds: 6 },
    h: { label: 'horizontal shift', default: 0, seconds: 6 }
  },
  derived,
  readouts: [
    { tex: "f'(x_0)", value: 'm', decimals: 3 }
  ],

  sections: [
    {
      id: 'point', label: 'Tangent point x₀', title: 'Tangent line', formula: "y = f(x_0) + f'(x_0)\\,(x - x_0)", sliders: ['x_0'],
      hint: 'Slide the point along the curve; the tangent follows.',
      general: ['The tangent at $x_0$ passes through $(x_0, f(x_0))$ with slope $f\'(x_0)$, the instantaneous rate of change of $f$ there. Slide $x_0$ and watch the slope change sign at the highest and lowest points.'],
      notes: AT_POINT
    },
    {
      id: 'shape', label: 'Transform f: a, k, b, h', title: 'Tangent line', formula: "f'(x) = a \\cdot b \\cdot p'\\big(b(x - h)\\big)", sliders: ['a', 'k', 'b', 'h'],
      hint: 'Change the curve; the tangent at the same x₀ follows.',
      general: ['By the chain rule, $f\'(x) = a \\cdot b \\cdot p\'(b(x - h))$: $a$ and $b$ multiply every slope, $h$ moves the slopes sideways with the curve, and $k$ lifts the curve without changing any slope.'],
      notes: AT_POINT
    }
  ],
  appliedHeading: 'For the current setup',

  marks: [
    { type: 'line', x: 'x_0', y: 'y0', slope: 'm', color: AMBER, width: 2, when: OK },
    { type: 'point', x: 'x_0', y: 'y0', style: 'solid', color: NAVY, radius: 5, when: OK },
    { type: 'vline', x: 'x_0', dashed: true, color: '#dc2626', width: 1, when: 'ok == 0' }
  ],
  toggles: [
    { id: 'base', label: 'Base function p', rows: ['base'], on: false },
    { id: 'marks', label: 'Tangent line', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What the tangent line means',
      'At a smooth point of a curve the **tangent line** is the one straight line that touches the curve there and points the same way. Its slope is the **instantaneous rate of change** of the function at that point: the derivative.',
      '### From secants to tangents',
      'The line through $(x_0, f(x_0))$ and $(x_0 + \\Delta x, f(x_0 + \\Delta x))$ is a **secant**, with slope $\\dfrac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$. As $\\Delta x \\to 0$ the secant turns into the tangent, and its slope becomes',
      "$f'(x_0) = \\lim_{\\Delta x \\to 0} \\dfrac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$.",
      '### Two forms of the tangent equation',
      "With the slope $m = f'(x_0)$ and the point $(x_0, y_0)$:",
      '- Point-slope: $y = y_0 + m(x - x_0)$',
      '- Slope-intercept: $y = mx + (y_0 - m x_0)$',
      'The same line written two ways: point-slope is what you work out, slope-intercept the tidied form.',
      '### When there is no tangent',
      '- **Corners** — $|x|$ at $0$: the slope jumps, and no single line fits.',
      '- **Vertical tangents** — $\\sqrt{x}$ at $0$: the slope is infinite.',
      '- **Outside the domain** — $\\ln x$ for $x \\leq 0$: the function itself is not defined.',
      'In all three cases the derivative does not exist at that point.'
    ]
  },

  choiceLabel: 'Base function',
  choices: [
    fn('identity', 'Identity', 'Polynomial', 'x', '1', 'x', '1'),
    fn('linear', 'Linear (2x)', 'Polynomial', '2x', '2', '2x', '2', 'A line is its own tangent at every point.'),
    fn('quadratic', 'Quadratic', 'Polynomial', 'x^2', '2x', 'x^2', '2x'),
    fn('cubic', 'Cubic', 'Polynomial', 'x^3', '3x^2', 'x^3', '3x^2', 'At $x_0 = 0$ the tangent is horizontal but crosses the curve: an inflection point, not a maximum or minimum.'),
    fn('reciprocal', 'Reciprocal', 'Other', '1/x', '-1/x^2', '\\dfrac{1}{x}', '-\\dfrac{1}{x^2}', 'Every tangent slopes downward, and there is none at $x = 0$.'),
    fn('exponential', 'Exponential', 'Other', 'e^x', 'e^x', 'e^x', 'e^x', 'The slope equals the height: $e^x$ is its own derivative.'),
    fn('logarithmic', 'Logarithmic', 'Other', 'ln(x)', '1/x', '\\ln x', '\\dfrac{1}{x}', 'Defined only for $x > 0$, so there is no tangent on the left.'),
    fn('sqrt', 'Square root', 'Other', 'sqrt(x)', '1/(2 sqrt(x))', '\\sqrt{x}', '\\dfrac{1}{2\\sqrt{x}}', 'At $x = 0$ the tangent would be vertical, so the derivative does not exist there.'),
    fn('absolute', 'Absolute', 'Other', 'abs(x)', 'x / abs(x)', '|x|', '\\dfrac{x}{|x|}', 'The V has a corner at $0$: slope $-1$ on the left, $1$ on the right, and no tangent at the corner.'),
    fn('sine', 'Sine', 'Trigonometric', 'sin(x)', 'cos(x)', '\\sin x', '\\cos x'),
    fn('cosine', 'Cosine', 'Trigonometric', 'cos(x)', '-sin(x)', '\\cos x', '-\\sin x')
  ],
  startChoice: 'quadratic'
};

export default tangent;
