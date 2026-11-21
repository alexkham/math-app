// Graph Studio — concept tool data: Inverse of a function
//
// g(x) = a · p(b(x − h)) + k and its inverse, the mirror image of g in
// the line y = x:
//   g⁻¹(x) = h + u((x − k) / a) / b,   u the inverse of the base p.
// A base that is not one-to-one (x², |x|, sin, cos) is cut to the branch
// where it is (its principal branch, b(x − h) in [lo, hi]); the rest of the
// curve stays, faded. u is the principal inverse (√, arcsin, arccos), so
// the inverse lands on the right branch by itself. The teaching text is
// that of the earlier Inverse tool (app/components/functions/inverse).
//
// Note: a restriction {…} works on a drawn row (y = …), not on a named
// function, so the branch is the row g and p stays the whole base.
//
// This file is data for <ConceptShell concept={inverse} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const BLUE = '#2563EB';
const AMBER = '#B45309';
const G = 'a p(b (x - h)) + k';

// ---------- one base function ----------
// p, u: the base and its inverse as rows;  cut: the branch [lo, hi] of b(x − h) or null
const fn = ({ id, label, group, p, u, tex, invTex, domains, cut = null, note = null, self = false }) => {
  const branch = cut ? `y = ${G} {${cut[0]} <= b (x - h) <= ${cut[1]}}` : `y = ${G}`;
  const says = [
    { text: `**Base** · $f(x) = ${tex}$, so $f^{-1}(x) = ${invTex}$\n**Domains** · ${domains}` },
    { when: 'a != 0 and b != 0', text: '**The inverse** · $g^{-1}(x) = h + \\dfrac{1}{b}\\, f^{-1}\\!\\left(\\dfrac{x - k}{a}\\right)$, here with $a = {{a}}$, $k = {{k}}$, $b = {{b}}$, $h = {{h}}$.' },
    { when: 'a == 0', text: '**No inverse** · with $a = 0$, $g$ is the constant ${{k}}$: every input gives the same output, so nothing can be undone.' },
    { when: 'b == 0', text: '**No inverse** · with $b = 0$ every input reaches $f$ as $0$, so $g$ is constant.' }
  ];
  if (self) says.push({ when: 'a == 1 and b == 1 and h == 0 and k == 0', text: `**Its own inverse** · $${tex}$ undoes itself, so at the start $g = g^{-1}$ and the two curves coincide. Move any slider and they separate, still mirror images in $y = x$.` });
  if (note) says.push({ text: `**The branch** · ${note} The faded part of the curve is the piece left out; the branch moves with the sliders.` });
  return { id, label, group, rows: { f: `p(x) = ${p}`, u: `u(x) = ${u}`, g: branch, w: `y = ${G}` }, says };
};

const inverse = {
  id: 'function-inverse',
  title: 'Inverse of a function',

  scene: {
    expressions: [
      { id: 'b', text: 'b = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'a', text: 'a = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'k', text: 'k = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'f', text: 'p(x) = e^x', hidden: true, lock: 'hidden-row' },
      { id: 'u', text: 'u(x) = ln(x)', hidden: true, lock: 'hidden-row' },
      { id: 'w', text: `y = ${G}`, color: '#cbd5e1', width: 1.5, lock: 'readonly' },
      { id: 'g', text: `y = ${G}`, color: BLUE, width: 2.5, lock: 'readonly' },
      { id: 'q', text: 'y = h + u((x - k) / a) / b', color: AMBER, width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 }
  },
  legend: [
    { row: 'g', tex: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k' },
    { row: 'q', tex: 'g^{-1}(x)' }
  ],

  sliders: {
    b: { label: 'horizontal scale', default: 1, seconds: 6 },
    h: { label: 'horizontal shift', default: 0, seconds: 6 },
    a: { label: 'vertical scale', default: 1, seconds: 6 },
    k: { label: 'vertical shift', default: 0, seconds: 6 }
  },

  sections: [
    {
      id: 'input', label: 'Input of g: b, h', title: 'Inverse', formula: 'g^{-1}(x) = h + \\tfrac{1}{b}\\, f^{-1}\\!\\big(\\tfrac{x - k}{a}\\big)', sliders: ['b', 'h'],
      hint: 'What changes the input of g changes the output of the inverse.',
      general: ['Input and output swap places. Shifting $g$ right by $h$ shifts $g^{-1}$ **up** by $h$; squeezing $g$ sideways by $b$ squeezes $g^{-1}$ **vertically** by the same factor.'],
      notes: []
    },
    {
      id: 'output', label: 'Output of g: a, k', title: 'Inverse', formula: 'g^{-1}(x) = h + \\tfrac{1}{b}\\, f^{-1}\\!\\big(\\tfrac{x - k}{a}\\big)', sliders: ['a', 'k'],
      hint: 'What changes the output of g changes the input of the inverse.',
      general: ['Input and output swap places. Shifting $g$ up by $k$ shifts $g^{-1}$ **right** by $k$; stretching $g$ vertically by $a$ stretches $g^{-1}$ **sideways** by the same factor.'],
      notes: []
    }
  ],
  appliedHeading: 'For the current setup',

  marks: [{ type: 'line', x: 0, y: 0, slope: 1, color: '#94a3b8', dashed: true, width: 1.5 }],
  toggles: [
    { id: 'faded', label: 'Part left out of the branch', rows: ['w'], on: true },
    { id: 'marks', label: 'Mirror line y = x', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### The inverse is a mirror image',
      'The inverse $f^{-1}$ is the **reflection** of $f$ in the line $y = x$. Every point $(a, b)$ on $f$ becomes $(b, a)$ on $f^{-1}$: input and output swap.',
      '### Horizontal line test',
      'A function has an inverse only if no horizontal line meets its graph more than once. If a line meets it twice, two inputs share an output, and the inverse would have to send one input to two values — which a function cannot do.',
      '### Restricted branches',
      'A function that fails the test can still be inverted on a piece where it only rises or only falls:',
      '- $x^2$ on $[0, \\infty)$ gives $\\sqrt{x}$',
      '- $|x|$ on $[0, \\infty)$ gives $x$ itself',
      '- $\\sin x$ on $[-\\pi/2, \\pi/2]$ gives $\\arcsin x$',
      '- $\\cos x$ on $[0, \\pi]$ gives $\\arccos x$',
      'When $f$ is transformed, the edges of the branch move with it.',
      '### The check',
      'Where both are defined, $g(g^{-1}(x)) = x$ and $g^{-1}(g(x)) = x$: doing one and then the other gets you back where you started.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn({ id: 'identity', label: 'Identity', group: 'One-to-one', p: 'x', u: 'x', tex: 'x', invTex: 'x', domains: 'all real numbers for both', self: true }),
    fn({ id: 'linear', label: 'Linear (2x)', group: 'One-to-one', p: '2x', u: 'x / 2', tex: '2x', invTex: '\\dfrac{x}{2}', domains: 'all real numbers for both' }),
    fn({ id: 'cubic', label: 'Cubic', group: 'One-to-one', p: 'x^3', u: 'x^(1/3)', tex: 'x^3', invTex: '\\sqrt[3]{x}', domains: 'all real numbers for both' }),
    fn({ id: 'reciprocal', label: 'Reciprocal', group: 'One-to-one', p: '1/x', u: '1/x', tex: '\\dfrac{1}{x}', invTex: '\\dfrac{1}{x}', domains: '$x \\neq 0$ for both', self: true }),
    fn({ id: 'exponential', label: 'Exponential', group: 'One-to-one', p: 'e^x', u: 'ln(x)', tex: 'e^x', invTex: '\\ln x', domains: '$f$ on all real numbers, $f^{-1}$ on $x > 0$' }),
    fn({ id: 'logarithmic', label: 'Logarithmic', group: 'One-to-one', p: 'ln(x)', u: 'e^x', tex: '\\ln x', invTex: 'e^x', domains: '$f$ on $x > 0$, $f^{-1}$ on all real numbers' }),
    fn({ id: 'sqrt', label: 'Square root', group: 'One-to-one', p: 'sqrt(x)', u: 'sqrt(x)^4', tex: '\\sqrt{x}', invTex: 'x^2 \\ (x \\geq 0)', domains: '$x \\geq 0$ for both' }),
    fn({ id: 'quadratic', label: 'Quadratic', group: 'Needs a branch', p: 'x^2', u: 'sqrt(x)', tex: 'x^2', invTex: '\\sqrt{x}', domains: '$f$ cut to $x \\geq 0$, $f^{-1}$ on $x \\geq 0$', cut: ['0', '1000000000'],
      note: 'the parabola fails the horizontal line test — every positive output comes from two inputs. Keeping the right half, $x \\geq 0$, makes the inverse $\\sqrt{x}$.' }),
    fn({ id: 'absolute', label: 'Absolute', group: 'Needs a branch', p: 'abs(x)', u: 'sqrt(x)^2', tex: '|x|', invTex: 'x \\ (x \\geq 0)', domains: '$f$ cut to $x \\geq 0$, $f^{-1}$ on $x \\geq 0$', cut: ['0', '1000000000'],
      note: '$x$ and $-x$ give the same value. On $x \\geq 0$, $|x|$ is just $x$, so the inverse is $x$ again on $[0, \\infty)$.' }),
    fn({ id: 'sine', label: 'Sine', group: 'Needs a branch', p: 'sin(x)', u: 'arcsin(x)', tex: '\\sin x', invTex: '\\arcsin x', domains: '$f$ cut to $[-\\pi/2, \\pi/2]$, $f^{-1}$ on $[-1, 1]$', cut: ['-pi/2', 'pi/2'],
      note: 'sine repeats, so every output in $[-1, 1]$ is reached again and again. The **principal branch** $[-\\pi/2, \\pi/2]$, where sine only rises, is the usual choice; its inverse is $\\arcsin x$.' }),
    fn({ id: 'cosine', label: 'Cosine', group: 'Needs a branch', p: 'cos(x)', u: 'arccos(x)', tex: '\\cos x', invTex: '\\arccos x', domains: '$f$ cut to $[0, \\pi]$, $f^{-1}$ on $[-1, 1]$', cut: ['0', 'pi'],
      note: 'the principal branch is $[0, \\pi]$, where cosine only falls. Its inverse is $\\arccos x$.' })
  ],
  startChoice: 'exponential'
};

export default inverse;
