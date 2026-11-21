// Graph Studio — concept tool data: The Mean Value Theorem
//
// The secant from (a, f(a)) to (b, f(b)), slope s, and every point c in
// (a, b) where the curve's slope equals it: f′(c) = s. The engine does not
// solve equations, so the points are found by a repeated mark: (a, b) is cut
// into 400 pieces, and a piece where f′(x) − s changes sign holds a c
// (placed by straight-line interpolation, close to exact at this fineness).
// A line has f′ = s everywhere; that case is said in words. The teaching
// text is that of the earlier MVT tool (app/components/functions/mvt).
//
// This file is data for <ConceptShell concept={mvt} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const LIGHT = '#B45309';
const N = 400;

// piece j runs from X(j) to X(j + 1); E(x) = f'(x) − s
const X = j => `(a + (${j}) * (b - a) / ${N})`;
const E = x => `(D(${x}) - s)`;
// a sign change inside the piece, or c landing exactly on its left end (not at a itself)
const CROSS = `(${E(X('j'))} * ${E(X('j + 1'))} < 0 or (j > 0 and abs(${E(X('j'))}) < 1e-12))`;
const C = `${X('j')} - ${E(X('j'))} * ((b - a) / ${N}) / (${E(X('j + 1'))} - ${E(X('j'))})`;

const derived = [
  { name: 's', value: '(f(b) - f(a)) / (b - a)' },
  { name: 'count', sum: `${CROSS} ? 1 : 0`, index: 'j', count: String(N) },
  { name: 'spread', sum: `abs(${E(X('j'))})`, index: 'j', count: String(N) }
];
const LINEAR = 'spread < 0.000001';

const fn = (id, label, f, D, tex, dTex, note) => ({
  id, label, rows: { f: `f(x) = ${f}`, D: `D(x) = ${D}` },
  says: [{ text: `**Function** · $f(x) = ${tex}$, $f'(x) = ${dTex}$` + (note ? `\n${note}` : '') }]
});

const mvt = {
  id: 'mean-value-theorem',
  title: 'Mean Value Theorem',

  scene: {
    expressions: [
      { id: 'a', text: 'a = -1', slider: { min: -5, max: 5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 2', slider: { min: -5, max: 5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^3', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = 3x^2', hidden: true, lock: 'hidden-row' }
    ],
    view: { cx: 0.5, cy: 1, ux: 0.012, uy: 0.025 }
  },
  legend: [{ row: 'f', tex: 'f(x)' }],

  sliders: {
    a: { label: 'left end', default: -1, seconds: 10 },
    b: { label: 'right end', default: 2, seconds: 10 }
  },
  derived,
  readouts: [{ tex: '\\text{secant slope}', value: 's', decimals: 4 }],

  sections: [{
    id: 'mvt', label: 'Move a and b', title: 'Mean Value Theorem', formula: "f'(c) = \\frac{f(b) - f(a)}{b - a}", sliders: ['a', 'b'],
    hint: 'Somewhere between, the curve has the secant\'s slope.',
    general: ['If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there is at least one $c$ between $a$ and $b$ where the tangent (amber) is parallel to the secant (navy).'],
    notes: [
      { when: 'abs(b - a) < 0.001', text: 'Move $a$ and $b$ apart: with $a = b$ there is no secant.' },
      { when: 'abs(b - a) >= 0.001', text: '**Secant slope** · $\\dfrac{f(b) - f(a)}{b - a} = \\dfrac{ {{f(b) | 3}} - ({{f(a) | 3}}) }{ {{b}} - ({{a}}) } = {{s | 4}}$' },
      { when: `abs(b - a) >= 0.001 and ${LINEAR}`, text: '**Every** $c$ works: the curve is a straight line, so its slope is the secant slope everywhere.' },
      { when: `abs(b - a) >= 0.001 and not (${LINEAR}) and count == 1`, text: '**One point** $c$ has $f\'(c) = {{s | 4}}$: the amber tangent there runs parallel to the secant.' },
      { when: `abs(b - a) >= 0.001 and not (${LINEAR}) and count > 1`, text: '**{{count | 0}} points** $c$ have $f\'(c) = {{s | 4}}$ — the theorem promises at least one, and here there are more.' },
      { when: `abs(b - a) >= 0.001 and abs(f(b) - f(a)) < 0.0005 and not (${LINEAR})`, text: '**Rolle\'s theorem** · $f(a) = f(b)$, so the secant is level and the tangent at each $c$ is horizontal.' }
    ]
  }],
  appliedHeading: 'For this function',

  marks: [
    { type: 'vline', x: 'a', dashed: true, color: '#94a3b8', width: 1 },
    { type: 'vline', x: 'b', dashed: true, color: '#94a3b8', width: 1 },
    // the secant: the line through (a, f(a)) with slope s, and its two ends
    { type: 'line', x: 'a', y: 'f(a)', slope: 's', color: NAVY, width: 2, when: 'abs(b - a) >= 0.001' },
    { type: 'point', x: 'a', y: 'f(a)', style: 'solid', color: NAVY, radius: 5 },
    { type: 'point', x: 'b', y: 'f(b)', style: 'solid', color: NAVY, radius: 5 },
    // each c: a point and its tangent, parallel to the secant
    { type: 'point', repeat: { index: 'j', count: String(N) }, x: C, y: `f(${C})`, style: 'solid', color: LIGHT, radius: 5, label: 'c', when: `${CROSS} and not (${LINEAR})` },
    { type: 'line', repeat: { index: 'j', count: String(N) }, x: C, y: `f(${C})`, slope: 's', color: LIGHT, width: 1.5, dashed: true, when: `${CROSS} and not (${LINEAR})` }
  ],
  toggles: [{ id: 'marks', label: 'Secant and tangents', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### The Mean Value Theorem',
      "If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there is at least one $c$ in $(a, b)$ with $f'(c) = \\dfrac{f(b) - f(a)}{b - a}$.",
      'The left side is the slope of the curve at $c$; the right side is the slope of the secant through the two ends. Somewhere in between they are equal.',
      '### What it really says',
      'The secant slope is the average rate of change over $[a, b]$. The theorem promises that the curve reaches that exact rate as an instantaneous slope somewhere inside. Drive 100 km in one hour and at some moment the speedometer read exactly 100 km/h.',
      '### Why differentiability matters',
      'A function with a sharp corner can avoid the conclusion: at the corner the slope is not a single number, and the secant slope may never be matched.',
      "### Rolle's theorem",
      "When $f(a) = f(b)$ the secant is level, and the theorem gives $f'(c) = 0$: a horizontal tangent somewhere between.",
      '### What it powers',
      "If $f' = 0$ on an interval, $f$ is constant there; if $f' > 0$, $f$ is increasing; two functions with the same derivative differ by a constant. Each follows from the theorem on a well-chosen interval."
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn('identity', 'Identity', 'x', '1', 'x', '1', 'A line: every point is a valid $c$.'),
    fn('quadratic', 'Quadratic', 'x^2', '2x', 'x^2', '2x', 'For a parabola $c$ is always the midpoint $\\frac{a + b}{2}$.'),
    fn('cubic', 'Cubic', 'x^3', '3x^2', 'x^3', '3x^2', 'With $a = -2$, $b = 2$ there are two points $c = \\pm\\frac{2}{\\sqrt{3}} \\approx \\pm 1.155$.'),
    fn('sine', 'Sine', 'sin(x)', 'cos(x)', '\\sin x', '\\cos x', 'Over a wide interval several points $c$ appear.'),
    fn('cosine', 'Cosine', 'cos(x)', '-sin(x)', '\\cos x', '-\\sin x', 'Try $a = -3$, $b = 3$: $f(a) = f(b)$, and Rolle\'s theorem gives level tangents.'),
    fn('exponential', 'Exponential', 'e^x', 'e^x', 'e^x', 'e^x', 'Here $c = \\ln\\frac{e^b - e^a}{b - a}$, always exactly one point.')
  ],
  startChoice: 'cubic'
};

export default mvt;
