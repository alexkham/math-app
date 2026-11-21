// Graph Studio — concept tool data: Average rate of change and the derivative
//
// f(x) = x³/3 − x and two points on it. The secant through them has slope
// Δy/Δx, the average rate of change. First tab: place P₁ and P₂ anywhere
// and the four situations of the earlier tool are recognised — rising,
// falling, straddling the peak at −1, straddling the valley at 1. Second
// tab: the points sit at c − h and c + h; shrink h and the secant turns
// into the tangent, its slope into f′(c). The teaching text is that of the
// earlier tool (app/components/calculus/visualizers/FunctionDerivativeLocal).
//
// This file is data for <ConceptShell concept={averageRate} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';
const GRAY = '#94a3b8';

const derived = [
  { name: 'p1', value: 'm == 1 ? x_1 : c - h' },
  { name: 'p2', value: 'm == 1 ? x_2 : c + h' },
  { name: 'dx', value: 'p2 - p1' },
  { name: 'dy', value: 'f(p2) - f(p1)' },
  { name: 's', value: 'abs(dx) > 0.000001 ? dy / dx : 0' }
];
const APART = 'abs(dx) > 0.000001';
const PEAK = `${APART} and min(p1, p2) < -1 and max(p1, p2) > -1 and max(p1, p2) < 1`;
const VALLEY = `${APART} and min(p1, p2) < 1 and max(p1, p2) > 1 and min(p1, p2) > -1`;

const MEANING = [
  { when: `not (${APART})`, text: 'Pull the two points apart: with $\\Delta x = 0$ there is no secant.' },
  { when: APART, text: '**Secant slope** · $\\dfrac{\\Delta y}{\\Delta x} = \\dfrac{ {{dy | 3}} }{ {{dx | 3}} } = {{s | 3}}$' },
  { when: PEAK, text: '**P₁ and P₂ straddle a peak.** Left of $x = -1$ the curve rises, right of it it falls, so somewhere between the slope passes through $0$. Squeeze the points together around the peak and the secant slope goes to $0$: $f\'(-1) = 0$ — **Fermat\'s theorem**. A zero slope alone does not prove a maximum; the change of sign of $f\'$, from $+$ to $-$, does.' },
  { when: VALLEY, text: '**P₁ and P₂ straddle a valley.** Left of $x = 1$ the curve falls, right of it it rises; squeezed around the valley the secant slope goes to $0$: $f\'(1) = 0$. The change of sign of $f\'$, from $-$ to $+$, confirms the minimum.' },
  { when: `${APART} and not (${PEAK}) and not (${VALLEY}) and s > 0.0005`, text: '**Rising.** $\\Delta y > 0$ when $\\Delta x > 0$, so the secant tilts **upward**. Shrinking $\\Delta x$ turns this average slope into the derivative, and $f\'(x) > 0$ is the formal way to say $f$ is increasing.' },
  { when: `${APART} and not (${PEAK}) and not (${VALLEY}) and s < -0.0005`, text: '**Falling.** $\\Delta y < 0$ while $\\Delta x > 0$, so the secant tilts **downward**; in the limit the derivative is negative: $f$ is decreasing.' },
  { when: `${APART} and not (${PEAK}) and not (${VALLEY}) and abs(s) <= 0.0005`, text: '**Level secant.** The two points are at the same height, so the average rate of change is $0$ — though the curve itself may rise and fall in between.' }
];

const averageRate = {
  id: 'average-rate-of-change',
  title: 'Average rate of change',

  scene: {
    expressions: [
      { id: 'x1', text: 'x_1 = -2', slider: { min: -2.6, max: 2.6, step: 0.05 }, lock: 'hidden-row' },
      { id: 'x2', text: 'x_2 = -1.3', slider: { min: -2.6, max: 2.6, step: 0.05 }, lock: 'hidden-row' },
      { id: 'c', text: 'c = -1', slider: { min: -2.4, max: 2.4, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0.6', slider: { min: 0.01, max: 1.5, step: 0.01 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^3/3 - x', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = x^2 - 1', hidden: true, lock: 'hidden-row' }
    ],
    view: { cx: 0, cy: 0, ux: 0.009, uy: 0.009 }
  },
  legend: [{ row: 'f', tex: 'f(x) = \\tfrac{1}{3}x^3 - x' }],

  sliders: {
    x_1: { label: 'first point', default: -2, seconds: 10 },
    x_2: { label: 'second point', default: -1.3, seconds: 10 },
    c: { label: 'centre', default: -1, seconds: 10 },
    h: { label: 'half-gap', default: 0.6, seconds: 8 }
  },
  derived,
  readouts: [
    { tex: '\\Delta x', value: 'dx', decimals: 3 },
    { tex: '\\Delta y', value: 'dy', decimals: 3 },
    { tex: '\\Delta y / \\Delta x', value: 's', decimals: 3 }
  ],

  sections: [
    {
      id: 'two', label: 'Two points', title: 'Average rate of change', formula: '\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}', sliders: ['x_1', 'x_2'], constants: { m: 1 },
      hint: 'Place two points; the secant slope is the average rate of change.',
      general: ['Between $P_1$ and $P_2$ the function changes by $\\Delta y$ while $x$ changes by $\\Delta x$. Their ratio is the slope of the secant: how fast $f$ changes **on average** over that stretch.'],
      notes: MEANING
    },
    {
      id: 'close', label: 'Close in on c', title: 'From secant to tangent', formula: "f'(c) = \\lim_{h \\to 0} \\frac{f(c + h) - f(c - h)}{2h}", sliders: ['h', 'c'], constants: { m: 2 },
      hint: 'Shrink the gap; the secant becomes the tangent.',
      general: ['The points sit at $c - h$ and $c + h$. Shrink $h$ and the secant (navy) closes in on the tangent at $c$ (amber, dashed): its slope tends to the derivative $f\'(c)$.'],
      notes: [
        ...MEANING.slice(0, 2),
        { when: APART, text: '**The tangent at $c = {{c}}$** has slope $f\'(c) = c^2 - 1 = {{D(c) | 4}}$; the secant is off by ${{abs(s - D(c)) | 4}}$.' },
        { when: `${APART} and abs(s - D(c)) < 0.0005`, text: 'Close enough that the two slopes agree to three decimals: that limit **is** the derivative.' }
      ]
    }
  ],
  appliedHeading: 'Now',

  marks: [
    // the slope triangle: Δx along its bottom, Δy up its side
    { type: 'polygon', points: [{ x: 'p1', y: 'f(p1)' }, { x: 'p2', y: 'f(p1)' }, { x: 'p2', y: 'f(p2)' }], color: AMBER, opacity: 0.12, stroke: GRAY, when: APART },
    { type: 'line', x: 'p1', y: 'f(p1)', slope: 's', color: NAVY, width: 2, when: APART },
    { type: 'line', x: 'c', y: 'f(c)', slope: 'D(c)', color: AMBER, width: 1.5, dashed: true, when: 'm == 2' },
    { type: 'point', x: 'p1', y: 'f(p1)', style: 'solid', color: NAVY, radius: 5, label: 'P₁' },
    { type: 'point', x: 'p2', y: 'f(p2)', style: 'solid', color: NAVY, radius: 5, label: 'P₂' },
    { type: 'point', x: 'c', y: 'f(c)', color: AMBER, radius: 4, when: 'm == 2' }
  ],
  toggles: [{ id: 'marks', label: 'Points, secant and tangent', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### Definition',
      "The derivative of $f$ at $c$ is the limit of the secant slope as the second point slides into $c$: $f'(c) = \\lim_{\\Delta x \\to 0} \\dfrac{f(c + \\Delta x) - f(c)}{\\Delta x}$.",
      '### Sign and monotonicity',
      "On an interval where $f$ is differentiable: if $f'(x) > 0$ throughout, $f$ is strictly increasing there; if $f'(x) < 0$ throughout, strictly decreasing.",
      "### Fermat's theorem",
      "If $f$ has a local maximum or minimum at an inner point $c$ and $f'(c)$ exists, then $f'(c) = 0$. That is why every smooth extremum makes the slope pass through zero — and why extrema are hunted by solving $f'(x) = 0$.",
      '### On this function',
      "For $f(x) = \\tfrac{1}{3}x^3 - x$, $f'(x) = x^2 - 1$:",
      "- $f'(x) > 0$ for $|x| > 1$ — increasing on both wings;",
      "- $f'(x) < 0$ for $|x| < 1$ — decreasing in the middle;",
      "- $f'(-1) = 0$ — the local maximum; $f'(1) = 0$ — the local minimum."
    ]
  }
};

export default averageRate;
