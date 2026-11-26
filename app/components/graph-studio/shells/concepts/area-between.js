// Graph Studio — concept tool data: Area Between Curves
//
// Two curves f and g, the region between them from a to b (shaded, as 120
// thin strips), and two numbers: the area, ∫ |f − g|, and the signed
// integral ∫ (f − g), which lets stretches where g is on top cancel the
// others. Each example brings an exact antiderivative H of f − g and the
// two points p < q where its curves cross (kept as two hidden constant
// functions P and Q, which the marks and the texts can read), so both numbers are exact:
// the area is |H| taken piece by piece between the crossings.
//
// This file is data for <ConceptShell concept={areaBetween} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';
const N = 120;

// the interval [a, b] cut at the crossings p and q; on each piece f − g keeps one sign
const derived = [
  { name: 'p', value: 'P(0)' },
  { name: 'q', value: 'Q(0)' },
  { name: 'lo', value: 'min(a, b)' },
  { name: 'hi', value: 'max(a, b)' },
  { name: 'signed', value: 'H(hi) - H(lo)' },
  { name: 'left', value: 'abs(H(min(hi, p)) - H(min(lo, p)))' },
  { name: 'mid', value: 'abs(H(max(min(hi, q), p)) - H(max(min(lo, q), p)))' },
  { name: 'right', value: 'abs(H(max(hi, q)) - H(max(lo, q)))' },
  { name: 'area', value: 'left + mid + right' },
  { name: 'w', value: `(hi - lo) / ${N}` },
  { name: 'cuts', value: '(p > lo + 0.0005 and p < hi - 0.0005 ? 1 : 0) + (q > lo + 0.0005 and q < hi - 0.0005 ? 1 : 0)' }
];

const pair = (id, label, f, g, H, p, q, fTex, gTex, crossTex, note) => ({
  id, label, rows: { f: `f(x) = ${f}`, g: `g(x) = ${g}`, H: `H(x) = ${H}`, P: `P(x) = ${p}`, Q: `Q(x) = ${q}` },
  says: [{ text: `**Curves** · $f(x) = ${fTex}$ (blue) and $g(x) = ${gTex}$ (amber)\n**They cross at** · ${crossTex}` + (note ? `\n${note}` : '') }]
});

const areaBetween = {
  id: 'area-between-curves',
  title: 'Area Between Curves',

  scene: {
    expressions: [
      { id: 'a', text: 'a = -1', slider: { min: -3, max: 4, step: 0.05 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 2', slider: { min: -3, max: 4, step: 0.05 }, lock: 'hidden-row' },
      { id: 'P', text: 'P(x) = -1', hidden: true, lock: 'hidden-row' },
      { id: 'Q', text: 'Q(x) = 2', hidden: true, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x + 2', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'g', text: 'g(x) = x^2', color: AMBER, width: 2.5, lock: 'readonly' },
      { id: 'H', text: 'H(x) = x^2/2 + 2x - x^3/3', hidden: true, lock: 'hidden-row' }
    ],
    view: { cx: 0.5, cy: 2, ux: 0.0125, uy: 0.0175 }
  },
  legend: [
    { row: 'f', tex: 'f(x)' },
    { row: 'g', tex: 'g(x)' }
  ],

  sliders: {
    a: { label: 'left edge', default: -1, seconds: 10 },
    b: { label: 'right edge', default: 2, seconds: 10 }
  },
  derived,
  readouts: [
    { tex: '\\text{area}', value: 'area', decimals: 4 },
    { tex: '\\int_a^b (f - g)', value: 'signed', decimals: 4 }
  ],

  sections: [
    {
      id: 'area', label: 'Area', title: 'The area between the curves', formula: 'A = \\int_a^b \\big|f(x) - g(x)\\big|\\,dx', sliders: ['a', 'b'],
      hint: 'Top curve minus bottom curve, added up across the interval.',
      general: ['Cut the region into thin vertical strips. Each strip reaches from the lower curve to the upper one, so its height is the gap $|f(x) - g(x)|$ and its area is that gap times its width. Adding the strips up, and letting them get thinner without end, gives the integral of the gap.'],
      notes: [
        { text: '**From $x = {{lo}}$ to $x = {{hi}}$** · the shaded area is ${{area | 4}}$.' },
        { when: 'cuts < 0.5 and signed >= 0', text: 'The blue curve stays on top across the whole interval, so the gap is $f - g$ and the area is $\\int (f - g) = {{signed | 4}}$.' },
        { when: 'cuts < 0.5 and signed < 0', text: 'The amber curve stays on top across the whole interval, so the gap is $g - f$: the area is the integral of $f - g$ with its sign changed.' },
        { when: 'cuts > 0.5', text: 'The curves cross inside the interval, so the top curve changes. The area is found piece by piece, cutting at each crossing: ${{left | 4}} + {{mid | 4}} + {{right | 4}} = {{area | 4}}$.' }
      ]
    },
    {
      id: 'signed', label: 'Signed integral', title: 'What the plain integral gives', formula: '\\int_a^b \\big(f(x) - g(x)\\big)\\,dx = H(b) - H(a)', sliders: ['a', 'b'],
      hint: 'Without the absolute value, stretches where g is on top count as negative.',
      general: ['The integral of $f - g$ with no absolute value is easy to work out: take an antiderivative $H$ of $f - g$ and subtract, $H(b) - H(a)$. But it counts a strip as negative wherever $g$ lies above $f$. If the curves cross, positive and negative strips cancel, and the result is smaller than the true area.'],
      notes: [
        { text: '**Here** · $H({{hi}}) - H({{lo}}) = {{H(hi) | 4}} - ({{H(lo) | 4}}) = {{signed | 4}}$.' },
        { when: 'cuts < 0.5', text: 'No crossing lies inside the interval, so nothing cancels: the area is the size of this number, ${{area | 4}}$.' },
        { when: 'cuts > 0.5', text: 'A crossing lies inside the interval. The signed integral is ${{signed | 4}}$, but the area is ${{area | 4}}$: the difference is what cancelled.' }
      ]
    }
  ],
  appliedHeading: 'For these curves',

  marks: [
    // the region, as N thin strips from the lower curve to the upper one
    { type: 'polygon', repeat: { index: 'j', count: String(N) }, color: BLUE, opacity: 0.22,
      points: [{ x: 'lo + j w', y: 'g(lo + (j + 0.5) w)' }, { x: 'lo + j w', y: 'f(lo + (j + 0.5) w)' }, { x: 'lo + (j + 1) w', y: 'f(lo + (j + 0.5) w)' }, { x: 'lo + (j + 1) w', y: 'g(lo + (j + 0.5) w)' }] },
    { type: 'vline', x: 'a', dashed: true, color: '#94a3b8', width: 1.25 },
    { type: 'vline', x: 'b', dashed: true, color: '#94a3b8', width: 1.25 },
    { type: 'point', x: 'p', y: 'f(p)', style: 'solid', color: NAVY, radius: 4.5, label: 'cross' },
    { type: 'point', x: 'q', y: 'f(q)', style: 'solid', color: NAVY, radius: 4.5, label: 'cross' }
  ],
  toggles: [
    { id: 'marks', label: 'Shaded region and crossings', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### Area between two curves',
      'The region between the graphs of $f$ and $g$ from $x = a$ to $x = b$ has area $\\int_a^b |f(x) - g(x)|\\,dx$: the integral of the gap between them.',
      '### Top minus bottom',
      'Where $f$ is above $g$ the gap is $f - g$; where $g$ is above $f$ it is $g - f$. Either way it is the upper curve minus the lower one, never negative.',
      '### When the curves cross',
      'At a crossing the upper and lower curve swap. Find the crossings by solving $f(x) = g(x)$, cut the interval there, work out each piece with its own top curve, and add the pieces.',
      '### The region enclosed by two curves',
      'When no interval is given, the region is the one closed off by the curves themselves, and the crossings are the limits: set $a$ and $b$ on the two navy dots.',
      '### What the picture shows',
      '- Move the left and right edge and the shaded region follows.',
      '- The first number is the area; the second is the integral of $f - g$ with its sign.',
      '- With no crossing inside the interval the two agree in size.',
      '- With a crossing inside, the signed integral is smaller: part of it cancels.'
    ]
  },

  choiceLabel: 'Curves',
  choices: [
    pair('line-parabola', 'Line and parabola', 'x + 2', 'x^2', 'x^2/2 + 2x - x^3/3', '-1', '2', 'x + 2', 'x^2', '$x = -1$ and $x = 2$', 'Set the edges on the crossings: the enclosed area is exactly $\\tfrac{9}{2}$.'),
    pair('two-parabolas', 'Two parabolas', '4 - x^2', 'x^2 - 4', '8x - 2x^3/3', '-2', '2', '4 - x^2', 'x^2 - 4', '$x = -2$ and $x = 2$', 'Between the crossings the region is a lens of area $\\tfrac{64}{3} \\approx 21.33$.'),
    pair('line-parabola-2', 'Line through the origin', '2x', 'x^2', 'x^2 - x^3/3', '0', '2', '2x', 'x^2', '$x = 0$ and $x = 2$', 'From $0$ to $2$ the area is $\\tfrac{4}{3}$. Push the right edge past $2$ and the parabola takes over as the top curve.'),
    pair('sine-cosine', 'Sine and cosine', 'sin(x)', 'cos(x)', '-cos(x) - sin(x)', '0.7853981634', '3.926990817', '\\sin x', '\\cos x', '$x = \\tfrac{\\pi}{4}$ and $x = \\tfrac{5\\pi}{4}$', 'Between these crossings the sine is on top and the area is $2\\sqrt{2} \\approx 2.83$.')
  ],
  startChoice: 'line-parabola'
};

export default areaBetween;
