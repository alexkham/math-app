// Graph Studio — concept tool data: Newton's method
//
// A starting guess x₀ and a number of steps n. Each step follows the
// tangent at (xₖ, f(xₖ)) down to the x-axis:  xₖ₊₁ = xₖ − f(xₖ) / f′(xₖ).
// Up to six steps are worked out in `derived` (q1 … q6) and drawn as
// tangent segments (amber) and drops back to the curve (gray). The three
// scenes of the earlier tool (app/components/calculus/visualizers/
// FunctionNewtonMethod) — a direct hit, crossing over, a flat tangent that
// throws the guess far away — are starting values to try.
//
// This file is data for <ConceptShell concept={newton} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';
const GRAY = '#94a3b8';
const STEPS = 6;

const q = k => (k === 0 ? 'x_0' : `q${k}`);
const derived = [];
for (let k = 1; k <= STEPS; k++) derived.push({ name: `q${k}`, value: `${q(k - 1)} - f(${q(k - 1)}) / D(${q(k - 1)})` });
// the guess after n steps, and how far f is from zero there
derived.push({ name: 'xn', value: [...Array(STEPS).keys()].reduceRight((acc, k) => `n == ${k} ? ${q(k)} : ${acc}`, q(STEPS)) });
derived.push({ name: 'err', value: 'abs(f(xn))' });

// step k (k = 0 … 5): tangent from (q_k, f(q_k)) to (q_{k+1}, 0), then up to the curve
const marks = [];
for (let k = 0; k < STEPS; k++) {
  const a = q(k), b = q(k + 1);
  const when = `n > ${k} and abs(${b}) < 1000`;
  marks.push({ type: 'polygon', points: [{ x: a, y: `f(${a})` }, { x: b, y: 0 }, { x: b, y: 0 }], color: AMBER, opacity: 0, stroke: AMBER, when });
  marks.push({ type: 'polygon', points: [{ x: b, y: 0 }, { x: b, y: `f(${b})` }, { x: b, y: `f(${b})` }], color: GRAY, opacity: 0, stroke: GRAY, when });
  marks.push({ type: 'point', x: b, y: 0, style: 'solid', color: NAVY, radius: 4, label: `x${'₁₂₃₄₅₆'[k]}`, when });
}
marks.unshift(
  { type: 'point', x: 'x_0', y: 0, style: 'solid', color: NAVY, radius: 5, label: 'x₀' },
  { type: 'polygon', points: [{ x: 'x_0', y: 0 }, { x: 'x_0', y: 'f(x_0)' }, { x: 'x_0', y: 'f(x_0)' }], color: GRAY, opacity: 0, stroke: GRAY }
);

// the list of guesses so far
const ROWS = [{ text: '**Guesses** · $x_0 = {{x_0 | 4}}$' }];
for (let k = 1; k <= STEPS; k++) ROWS.push({ when: `n >= ${k}`, text: `- $x_${k} = {{q${k} | 6}}$, $\\;|f(x_${k})| = {{abs(f(q${k})) | 6}}$` });

const notes = [
  ...ROWS,
  { when: 'n == 0', text: 'Press ▶ beside $n$, or drag it, to take the first step.' },
  { when: 'n > 0 and err < 0.00001', text: '**Converged** · $f$ is within $0.00001$ of zero. Near a simple root each step roughly **doubles the number of correct digits** — quadratic convergence.' },
  { when: 'n > 0 and err >= 0.00001 and abs(xn) < 1000', text: '**Not there yet** · take more steps, or try another start.' },
  { when: 'abs(D(x_0)) < 0.3', text: '**Nearly flat tangent at $x_0$** · $f\'(x_0) = {{D(x_0) | 3}}$, so the first tangent meets the axis far away: the guess is thrown off before it can settle. This is how Newton\'s method stalls.' },
  { when: 'abs(xn) >= 1000', text: '**Diverged** · the guesses ran off to infinity. Start closer to the root.' }
];

const fn = (id, label, f, D, tex, dTex, root, tries, view) => ({
  id, label, view, rows: { f: `f(x) = ${f}`, D: `D(x) = ${D}` },
  says: [{ text: `**Function** · $f(x) = ${tex}$, $f'(x) = ${dTex}$\n**Root** · $x \\approx ${root}$\n**Starts to try** · ${tries}` }]
});

const newton = {
  id: 'newtons-method',
  title: "Newton's method",

  scene: {
    expressions: [
      { id: 'x0', text: 'x_0 = 3', slider: { min: -2, max: 4, step: 0.05 }, lock: 'hidden-row' },
      { id: 'n', text: 'n = 0', slider: { min: 0, max: STEPS, step: 1 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^3 - 2x - 5', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = 3x^2 - 2', hidden: true, lock: 'hidden-row' }
    ],
    view: { cx: 1, cy: 6, ux: 0.009, uy: 0.06 }
  },
  legend: [{ row: 'f', tex: 'f(x)' }],

  sliders: {
    x_0: { label: 'starting guess', default: 3, seconds: 12 },
    n: { label: 'steps', default: 0, seconds: 6 }
  },
  derived,
  readouts: [
    { tex: 'x_n', value: 'xn', decimals: 6 },
    { tex: '|f(x_n)|', value: 'err', decimals: 6 }
  ],

  sections: [{
    id: 'steps', label: 'Step through', title: "Newton's method", formula: "x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}", sliders: ['n', 'x_0'],
    hint: 'Each step follows the tangent down to the x-axis.',
    general: ["Replace the curve near your guess by its tangent line, and solve the tangent instead: it meets the x-axis at $x_k - \\dfrac{f(x_k)}{f'(x_k)}$. That is the next guess. Repeat."],
    notes
  }],
  appliedHeading: 'Now',

  marks,
  toggles: [{ id: 'marks', label: 'Steps', marks: true, on: true }],

  about: {
    label: 'Concepts',
    lines: [
      '### The idea',
      'To solve $f(x) = 0$, start with a guess $x_0$. Near it the curve looks like its tangent line, and the tangent is easy to solve: it crosses the axis at $x_1 = x_0 - f(x_0)/f\'(x_0)$. Use $x_1$ as the new guess and repeat.',
      '### How fast',
      'Close to a simple root (where $f\'$ is not zero) the error is roughly squared at each step: $0.1$, then $0.01$, then $0.0001$ — the number of correct digits about doubles. That is **quadratic convergence**.',
      '### When it fails',
      "- A **nearly flat tangent** ($f'(x_k) \\approx 0$) sends the next guess far away.",
      '- The guesses can **cycle** or **run off** if the start is poor.',
      '- At a **double root**, where the curve only touches the axis, convergence slows to one digit at a time.',
      'Start close enough to the root and none of this happens.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn('cubic', 'x³ − 2x − 5', 'x^3 - 2x - 5', '3x^2 - 2', 'x^3 - 2x - 5', '3x^2 - 2', '2.0945515',
      '$x_0 = 3$ (a direct hit), $x_0 = -1$ (crosses over before settling), $x_0 = 0.85$ (a nearly flat tangent stalls it).', { cx: 1, cy: 6, ux: 0.009, uy: 0.06 }),
    fn('sqrt2', 'x² − 2', 'x^2 - 2', '2x', 'x^2 - 2', '2x', '1.4142136 = \\sqrt{2}',
      '$x_0 = 1$ — this is the ancient Babylonian method for square roots; $x_0 = -1$ finds $-\\sqrt{2}$ instead.', { cx: 1, cy: 1, ux: 0.009, uy: 0.012 }),
    fn('cos', 'cos x − x', 'cos(x) - x', '-sin(x) - 1', '\\cos x - x', '-\\sin x - 1', '0.7390851',
      '$x_0 = 1$ or $x_0 = -1$: both settle on the only root.', { cx: 0.5, cy: 0, ux: 0.009, uy: 0.009 })
  ],
  startChoice: 'cubic'
};

export default newton;
