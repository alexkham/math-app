// Graph Studio — concept tool data: Optimization — critical points and their tests
//
// Within a search interval [a, b] (shaded), every critical point of f is
// found and classified. As in the Mean Value Theorem data, the interval is
// cut into 400 pieces and repeated marks appear only where something
// happens: f′ changing from + to − (a local maximum), from − to + (a local
// minimum), or touching 0 without changing sign (a level point that is
// neither, like x³ at 0). Each function brings exact f′ (D) and f″ (S), so
// the second-derivative test is stated too. The teaching text is that of
// the earlier Optimization tool (app/components/functions/optimization).
//
// This file is data for <ConceptShell concept={optimization} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';
const GRAY = '#64748b';
const N = 400;

const X = j => `(a + (${j}) * (b - a) / ${N})`;
const Dj = `D(${X('j')})`, Dk = `D(${X('j + 1')})`, Dh = `D(${X('j - 1')})`;
// where f′ crosses zero inside piece j (straight-line interpolation)
const C = `${X('j')} - ${Dj} * ((b - a) / ${N}) / (${Dk} - ${Dj})`;
// a sign change inside piece j, or f' exactly 0 on its left end with the sign changing across it
const MAX = `((${Dj} > 0 and ${Dk} < 0) or (j > 0 and abs(${Dj}) < 1e-12 and ${Dh} > 0 and ${Dk} < 0))`;
const MIN = `((${Dj} < 0 and ${Dk} > 0) or (j > 0 and abs(${Dj}) < 1e-12 and ${Dh} < 0 and ${Dk} > 0))`;
// f′ touches 0 at a sample point without changing sign
const TOUCH = `j > 0 and abs(${Dj}) < 0.001 and abs(${Dj}) <= abs(${Dh}) and abs(${Dj}) < abs(${Dk}) and ${Dh} * ${Dk} > 0`;

const derived = [
  { name: 'nmax', sum: `${MAX} ? 1 : 0`, index: 'j', count: String(N) },
  { name: 'nmin', sum: `${MIN} ? 1 : 0`, index: 'j', count: String(N) },
  { name: 'nlevel', sum: `${TOUCH} ? 1 : 0`, index: 'j', count: String(N) }
];

const rep = { index: 'j', count: String(N) };
const marks = [
  { type: 'xBand', from: 'a', to: 'b', color: BLUE, opacity: 0.06 },
  { type: 'point', repeat: rep, x: C, y: `f(${C})`, style: 'solid', color: NAVY, radius: 6, label: 'max', when: MAX },
  { type: 'point', repeat: rep, x: C, y: `f(${C})`, style: 'solid', color: AMBER, radius: 6, label: 'min', when: MIN },
  { type: 'point', repeat: rep, x: X('j'), y: `f(${X('j')})`, style: 'solid', color: GRAY, radius: 6, label: 'level, neither', when: TOUCH },
  { type: 'line', repeat: rep, x: C, y: `f(${C})`, slope: 0, color: '#94a3b8', width: 1, dashed: true, when: `${MAX} or ${MIN}` }
];

const COUNT = [
  { when: 'abs(b - a) < 0.2', text: 'Widen the interval: it is too narrow to search.' },
  { when: 'abs(b - a) >= 0.2 and nmax + nmin + nlevel == 0', text: '**No critical points** in $[{{a}}, {{b}}]$: $f\'$ keeps one sign, so $f$ only rises or only falls here, and its largest and smallest values sit at the ends.' },
  { when: 'abs(b - a) >= 0.2 and nmax + nmin + nlevel > 0', text: '**In $[{{a}}, {{b}}]$** · local maxima: {{nmax | 0}} (navy) · local minima: {{nmin | 0}} (amber) · level points that are neither: {{nlevel | 0}} (gray).' }
];

const fn = (id, label, f, D, S, tex, dTex, sTex, note) => ({
  id, label, rows: { f: `f(x) = ${f}`, D: `D(x) = ${D}`, S: `S(x) = ${S}` },
  says: [{ text: `**Function** · $f(x) = ${tex}$\n$f'(x) = ${dTex}$, $f''(x) = ${sTex}$` + (note ? `\n${note}` : '') }]
});

const optimization = {
  id: 'optimization',
  title: 'Optimization',

  scene: {
    expressions: [
      { id: 'a', text: 'a = -3', slider: { min: -5, max: 5, step: 0.1 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 3', slider: { min: -5, max: 5, step: 0.1 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^3 - 3x', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'D', text: 'D(x) = 3x^2 - 3', color: NAVY, width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'S', text: 'S(x) = 6x', color: '#94a3b8', width: 1.5, dashed: true, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.015, uy: 0.015 }
  },
  legend: [
    { row: 'f', tex: 'f(x)' },
    { row: 'D', tex: "f'(x)" },
    { row: 'S', tex: "f''(x)" }
  ],

  sliders: {
    a: { label: 'left end', default: -3, seconds: 10 },
    b: { label: 'right end', default: 3, seconds: 10 }
  },
  derived,

  sections: [
    {
      id: 'first', label: 'First-derivative test', title: 'First-derivative test', formula: "f'(c) = 0", sliders: ['a', 'b'],
      hint: 'Watch the sign of f′ on either side of each critical point.',
      general: ["At a local maximum or minimum of a smooth function the tangent is level, so $f'(c) = 0$. Then the sign of $f'$ on either side decides:", "- $f'$ goes from $+$ to $-$: **local maximum**.", "- $f'$ goes from $-$ to $+$: **local minimum**.", "- $f'$ keeps its sign: **neither** — a level point, like $x^3$ at $0$."],
      notes: COUNT
    },
    {
      id: 'second', label: 'Second-derivative test', title: 'Second-derivative test', formula: "f'(c) = 0, \\; f''(c) \\gtrless 0", sliders: ['a', 'b'],
      hint: 'The bending at a critical point tells its kind.',
      general: ["Often faster: at a point where $f'(c) = 0$,", "- $f''(c) > 0$ — bending up, like a cup — **local minimum**;", "- $f''(c) < 0$ — bending down, like a cap — **local maximum**;", "- $f''(c) = 0$ — **no verdict**: go back to the first-derivative test.", 'Switch on $f\'\'$ under the controls (gray dashed) and check its sign under each dot.'],
      notes: COUNT
    }
  ],
  appliedHeading: 'For this function',

  marks,
  toggles: [
    { id: 'd1', label: "f'", rows: ['D'], on: true },
    { id: 'd2', label: "f''", rows: ['S'], on: false },
    { id: 'marks', label: 'Interval and critical points', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### Optimization with derivatives',
      'Finding the largest and smallest values of a smooth function rests on two facts:',
      "- at a local maximum or minimum the tangent is level, so $f'(x) = 0$;",
      '- the bending there tells which kind it is.',
      '### On a closed interval',
      'The largest and smallest values of $f$ on $[a, b]$ are found among the critical points inside **and the two ends**: compare $f$ at all of them.',
      '### Inflection points',
      "A separate idea: where $f''$ changes sign, the bending flips from cup to cap or back. An inflection point may or may not be a critical point.",
      '### Why it matters',
      'The largest area a fence can enclose, the cheapest box of a given volume, the fastest path through a medium: write the quantity as a function and find its critical points.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn('quadratic', 'Quadratic', 'x^2', '2x', '2', 'x^2', '2x', '2', 'One minimum at $0$; $f\'\' = 2 > 0$ everywhere.'),
    fn('cubic-3x', 'x³ − 3x', 'x^3 - 3x', '3x^2 - 3', '6x', 'x^3 - 3x', '3x^2 - 3', '6x', 'A maximum at $-1$ ($f\'\' = -6$) and a minimum at $1$ ($f\'\' = 6$).'),
    fn('cubic', 'x³', 'x^3', '3x^2', '6x', 'x^3', '3x^2', '6x', '$f\'(0) = 0$ and $f\'\'(0) = 0$: the second test is silent, the first shows $f\'$ never changes sign — neither.'),
    fn('quartic', 'x⁴ − 4x²', 'x^4 - 4x^2', '4x^3 - 8x', '12x^2 - 8', 'x^4 - 4x^2', '4x^3 - 8x', '12x^2 - 8', 'Two minima at $\\pm\\sqrt{2}$ and a maximum at $0$.'),
    fn('sine', 'sin(x)', 'sin(x)', 'cos(x)', '-sin(x)', '\\sin x', '\\cos x', '-\\sin x', 'Maxima at $\\frac{\\pi}{2} + 2k\\pi$, minima at $-\\frac{\\pi}{2} + 2k\\pi$.'),
    fn('bell', 'e^(−x²)', 'e^(-x^2)', '-2x e^(-x^2)', '(4x^2 - 2) e^(-x^2)', 'e^{-x^2}', '-2x e^{-x^2}', '(4x^2 - 2) e^{-x^2}', 'One maximum at $0$; inflection points at $\\pm\\frac{1}{\\sqrt{2}}$.')
  ],
  startChoice: 'cubic-3x'
};

export default optimization;
