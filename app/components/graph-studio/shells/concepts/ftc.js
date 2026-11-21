// Graph Studio — concept tool data: The Fundamental Theorem of Calculus
//
// The integrand f, the area under it from a to b (shaded, as 120 thin
// strips), and the accumulator F(x) = ∫ₐˣ f(t) dt = G(x) − G(a), G an exact
// antiderivative. At x = b: the height of F is the shaded area, and the
// slope of F (the amber tangent) is f(b) — Part 1. Part 2: the area is
// G(b) − G(a). The moving bound is the slider b, since x is the graph's
// own variable. The teaching text is that of the earlier FTC tool
// (app/components/functions/ftc).
//
// This file is data for <ConceptShell concept={ftc} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const NAVY = '#06357A';
const AMBER = '#B45309';
const N = 120;

const derived = [
  { name: 'area', value: 'G(b) - G(a)' },
  { name: 'fb', value: 'f(b)' },
  { name: 'w', value: `(b - a) / ${N}` }
];

const fn = (id, label, f, G, tex, gTex, Ftex, note) => ({
  id, label, rows: { f: `f(x) = ${f}`, G: `G(x) = ${G}` },
  says: [{ text: `**Integrand** · $f(t) = ${tex}$, with antiderivative $G(t) = ${gTex}$\n**Accumulator** · $F(x) = ${Ftex}$` + (note ? `\n${note}` : '') }]
});

const ftc = {
  id: 'fundamental-theorem',
  title: 'Fundamental Theorem of Calculus',

  scene: {
    expressions: [
      { id: 'a', text: 'a = 0', slider: { min: -5, max: 5, step: 0.1 }, lock: 'hidden-row' },
      { id: 'b', text: 'b = 2', slider: { min: -5, max: 5, step: 0.05 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x', color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'G', text: 'G(x) = x^2/2', hidden: true, lock: 'hidden-row' },
      { id: 'F', text: 'y = G(x) - G(a)', color: NAVY, width: 2.5, dashed: true, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 1, ux: 0.015, uy: 0.015 }
  },
  legend: [
    { row: 'f', tex: 'f(t)' },
    { row: 'F', tex: 'F(x) = \\int_a^x f(t)\\,dt' }
  ],

  sliders: {
    a: { label: 'lower bound', default: 0, seconds: 10 },
    b: { label: 'upper bound', default: 2, seconds: 10 }
  },
  derived,
  readouts: [
    { tex: '\\int_a^b f', value: 'area', decimals: 4 },
    { tex: 'f(b)', value: 'fb', decimals: 4 }
  ],

  sections: [
    {
      id: 'part1', label: 'Part 1: F′ = f', title: 'Part 1', formula: "F'(x) = f(x)", sliders: ['b', 'a'],
      hint: 'The slope of the accumulator is the integrand.',
      general: ['Push $b$ a little to the right by $\\Delta x$ and the shaded area grows by a thin sliver about $f(b)$ high and $\\Delta x$ wide, so $\\Delta F \\approx f(b)\\,\\Delta x$. In the limit, $F\'(b) = f(b)$: differentiating the accumulator gives back the integrand.'],
      notes: [
        { text: '**At $x = {{b}}$** · the slope of $F$ — the amber tangent — is ${{fb | 4}}$, exactly the height $f({{b}})$ of the blue curve.' },
        { when: 'abs(fb) < 0.0005', text: '$f(b) = 0$, so $F$ is level here: a highest or lowest point of $F$.' },
        { when: 'fb >= 0.0005', text: '$f(b) > 0$: the area is still growing, so $F$ rises.' },
        { when: 'fb <= -0.0005', text: '$f(b) < 0$: the strip being added lies below the axis and counts as negative, so $F$ falls.' }
      ]
    },
    {
      id: 'part2', label: 'Part 2: area = G(b) − G(a)', title: 'Part 2', formula: '\\int_a^b f(t)\\,dt = G(b) - G(a)', sliders: ['a', 'b'],
      hint: 'Any antiderivative turns the area into a subtraction.',
      general: ['Because $F\' = f$, the accumulator is an antiderivative of $f$. Any two antiderivatives differ by a constant, so for any antiderivative $G$ the area is $G(b) - G(a)$: no rectangles to add up, one subtraction.'],
      notes: [
        { when: 'G(a) >= 0', text: '**Here** · $\\int_{ {{a}} }^{ {{b}} } f(t)\\,dt = G({{b}}) - G({{a}}) = {{G(b) | 4}} - {{G(a) | 4}} = {{area | 4}}$.' },
        { when: 'G(a) < 0', text: '**Here** · $\\int_{ {{a}} }^{ {{b}} } f(t)\\,dt = G({{b}}) - G({{a}}) = {{G(b) | 4}} + {{-G(a) | 4}} = {{area | 4}}$.' },
        { text: 'The shaded area, counted with sign (below the axis is negative), and the height of $F$ at $x = {{b}}$ are this same number.' }
      ]
    }
  ],
  appliedHeading: 'For this function',

  marks: [
    // the shaded area, as N thin strips from a to b (signed: below the axis they hang down)
    { type: 'polygon', repeat: { index: 'j', count: String(N) }, color: BLUE, opacity: 0.22,
      points: [{ x: 'a + j w', y: 0 }, { x: 'a + j w', y: 'f(a + (j + 0.5) w)' }, { x: 'a + (j + 1) w', y: 'f(a + (j + 0.5) w)' }, { x: 'a + (j + 1) w', y: 0 }] },
    { type: 'vline', x: 'a', dashed: true, color: '#94a3b8', width: 1 },
    { type: 'vline', x: 'b', dashed: true, color: '#94a3b8', width: 1.5 },
    { type: 'point', x: 'b', y: 'fb', style: 'solid', color: BLUE, radius: 5, label: 'f(b)' },
    { type: 'point', x: 'b', y: 'area', style: 'solid', color: NAVY, radius: 5, label: 'F(b)' },
    { type: 'line', x: 'b', y: 'area', slope: 'fb', color: AMBER, width: 1.5 }
  ],
  toggles: [
    { id: 'acc', label: 'Accumulator F', rows: ['F'], on: true },
    { id: 'marks', label: 'Area and tangent', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### The Fundamental Theorem of Calculus',
      'Differentiation (the slope of a curve) and integration (the area under a curve) look unrelated. The theorem says they undo each other — the bridge on which all of calculus stands.',
      '### The accumulator F',
      'Fix a starting point $a$ and define $F(x) = \\int_a^x f(t)\\,dt$: the signed area under $f$ from $a$ to $x$. It is a new function built out of $f$.',
      "### Part 1: F'(x) = f(x)",
      'Move $x$ a little to the right by $\\Delta x$ and you pick up a sliver of area about $f(x)$ high and $\\Delta x$ wide. So $\\Delta F \\approx f(x)\\,\\Delta x$, and $F\'(x) = f(x)$.',
      '### Part 2: the area by subtraction',
      "To find $\\int_a^b f(t)\\,dt$, take any antiderivative $G$ (any function with $G' = f$) and work out $G(b) - G(a)$. No more adding up thousands of rectangles.",
      '### What the picture shows',
      '- Move $b$ and the shaded area changes.',
      '- The height of $F$ at $b$ equals that area.',
      '- The slope of $F$ at $b$ equals $f(b)$.',
      '- Where $f$ crosses zero, $F$ is level: a highest or lowest point.',
      '- Where $f$ is large $F$ climbs fast; where $f$ is negative $F$ goes down.'
    ]
  },

  choiceLabel: 'Integrand',
  choices: [
    fn('identity', 'Identity', 'x', 'x^2/2', 't', '\\tfrac{t^2}{2}', '\\tfrac{x^2}{2} - \\tfrac{a^2}{2}'),
    fn('quadratic', 'Quadratic', 'x^2', 'x^3/3', 't^2', '\\tfrac{t^3}{3}', '\\tfrac{x^3}{3} - \\tfrac{a^3}{3}'),
    fn('cubic', 'Cubic', 'x^3', 'x^4/4', 't^3', '\\tfrac{t^4}{4}', '\\tfrac{x^4}{4} - \\tfrac{a^4}{4}'),
    fn('sine', 'Sine', 'sin(x)', '-cos(x)', '\\sin t', '-\\cos t', '\\cos a - \\cos x', 'Try $a = 0$, $b = \\pi \\approx 3.14$: the area of one arch is exactly $2$, and $F$ peaks there.'),
    fn('cosine', 'Cosine', 'cos(x)', 'sin(x)', '\\cos t', '\\sin t', '\\sin x - \\sin a'),
    fn('exponential', 'Exponential', 'e^x', 'e^x', 'e^t', 'e^t', 'e^x - e^a', '$F$ has the same shape as $f$, shifted down by $e^a$: $e^x$ is its own antiderivative.')
  ],
  startChoice: 'identity'
};

export default ftc;
