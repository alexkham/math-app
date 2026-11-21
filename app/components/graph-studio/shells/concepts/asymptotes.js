// Graph Studio — concept tool data: Asymptotes of a function
//
// Vertical, horizontal and slant asymptotes of g(x) = a · f(b(x − h)) + k.
// The earlier Asymptotes tool (app/components/functions/asymptotes) hunted
// for them numerically; here every base function brings its own, and the
// transformation moves them exactly:
//   vertical   x = c        →  x = h + c / b          (input: b, h)
//   horizontal y = L        →  y = a L + k            (output: a, k);
//              with b < 0 the two sides swap, since x → +∞ sends b(x − h) → −∞
//   slant      y = m x + n  →  y = a m b x + (a n + k − a m b h)
//
// This file is data for <ConceptShell concept={asymptotes} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders.

const RED = '#DC2626';
const GREEN = '#15803D';
const AMBER = '#B45309';

// ---------- one base function ----------
// va: [c, …] finite vertical asymptotes;  periodic: true for tan (π/2 + nπ)
// right / left: the limit of f as x → +∞ / −∞ (a number), or null
// slant: [m, n] for y = m x + n on both sides
const fn = ({ id, label, group, row, tex, va = [], periodic = false, right = null, left = null, slant = null }) => {
  const marks = [];
  const says = [{ text: `**Base function** · $f(x) = ${tex}$` }];

  // vertical
  for (const c of va) marks.push({ type: 'vline', x: `h + (${c}) / b`, color: RED, dashed: true, width: 1.5, when: 'b != 0' });
  if (periodic) marks.push({ type: 'vline', x: 'h + (pi / 2 + (j - 8) * pi) / b', repeat: { index: 'j', count: '17' }, color: RED, dashed: true, width: 1.5, when: 'b != 0' });
  if (va.length) says.push({ when: 'b != 0', text: `**Vertical** · ${va.map(c => `$x = {{h + (${c}) / b}}$`).join(', ')}` + ' — where the input $b(x - h)$ reaches the place where $f$ blows up.' });
  if (periodic) says.push({ when: 'b != 0', text: '**Vertical** · $x = {{h + pi / (2 b)}} + n \\cdot {{pi / abs(b)}}$ for every whole number $n$ — one between each pair of branches.' });
  if (!va.length && !periodic) says.push({ text: '**Vertical** · none: $f$ is defined and finite everywhere.' });

  // horizontal: the limit on the right of g comes from f's right limit when b > 0, from its left limit when b < 0
  const ha = (L, side, bSign) => {
    if (L === null) return;
    marks.push({ type: 'hline', y: `a * (${L}) + k`, color: GREEN, dashed: true, width: 1.5, when: `b ${bSign} 0` });
    says.push({ when: `b ${bSign} 0`, text: `**Horizontal** · $y = {{a * (${L}) + k}}$ as $x \\to ${side}\\infty$` });
  };
  if (right !== null && left !== null && right === left) {
    marks.push({ type: 'hline', y: `a * (${right}) + k`, color: GREEN, dashed: true, width: 1.5, when: 'b != 0' });
    says.push({ when: 'b != 0', text: `**Horizontal** · $y = {{a * (${right}) + k}}$ on both sides` });
  } else {
    ha(right, '+', '>'); ha(left, '-', '>');
    ha(left, '+', '<'); ha(right, '-', '<');
    if (right === null && left === null) says.push({ text: '**Horizontal** · none: $f$ does not level off on either side.' });
    else if (right === null || left === null) says.push({ text: 'On the other side $f$ does not level off, so there is no horizontal asymptote there.' });
  }

  // slant
  if (slant) {
    const [m, n] = slant;
    marks.push({ type: 'line', x: 0, y: `a * (${n}) + k - a * (${m}) * b * h`, slope: `a * (${m}) * b`, color: AMBER, dashed: true, width: 1.5, when: 'a != 0 and b != 0' });
    const slope = `a * (${m}) * b`, cut = `a * (${n}) + k - a * (${m}) * b * h`;
    const after = ' on both sides: $g(x)$ minus this line goes to $0$.';
    says.push({ when: `a != 0 and b != 0 and ${cut} >= 0`, text: `**Slant** · $y = {{${slope}}}\\,x + {{${cut}}}$` + after });
    says.push({ when: `a != 0 and b != 0 and ${cut} < 0`, text: `**Slant** · $y = {{${slope}}}\\,x - {{-(${cut})}}$` + after });
  }

  says.push({ when: 'b == 0', text: 'With $b = 0$ every input reaches $f$ as $0$, so $g$ is a constant (or nowhere defined) and has no asymptotes of its own.' });
  return { id, label, group, rows: { f: row }, marks, says };
};

const asymptotes = {
  id: 'function-asymptotes',
  title: 'Asymptotes of a function',

  scene: {
    expressions: [
      { id: 'b', text: 'b = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'h', text: 'h = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'a', text: 'a = 1', slider: { min: -3, max: 3, step: 0.05 }, lock: 'hidden-row' },
      { id: 'k', text: 'k = 0', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = 1/x', color: '#64748b', width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'g', text: 'g(x) = a f(b (x - h)) + k', color: '#2563EB', width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 }
  },
  legend: [
    { row: 'f', tex: null },
    { row: 'g', tex: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k' }
  ],

  sliders: {
    b: { label: 'horizontal scale', default: 1, seconds: 6 },
    h: { label: 'horizontal shift', default: 0, seconds: 6 },
    a: { label: 'vertical scale', default: 1, seconds: 6 },
    k: { label: 'vertical shift', default: 0, seconds: 6 }
  },

  sections: [
    {
      id: 'input', label: 'Input: b, h', title: 'Asymptotes', formula: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k', sliders: ['b', 'h'],
      hint: 'b and h move the vertical asymptotes.',
      general: ['$b$ and $h$ change which input reaches $f$, so they move the **vertical** asymptotes: $x = c$ becomes $x = h + c/b$. A negative $b$ also swaps the two ends of the graph, and with them the horizontal asymptotes.'],
      notes: []
    },
    {
      id: 'output', label: 'Output: a, k', title: 'Asymptotes', formula: 'g(x) = a \\cdot f\\big(b(x - h)\\big) + k', sliders: ['a', 'k'],
      hint: 'a and k move the horizontal asymptotes.',
      general: ['$a$ and $k$ change what comes out of $f$, so they move the **horizontal** asymptotes: $y = L$ becomes $y = aL + k$. The vertical ones stay where they are.'],
      notes: []
    }
  ],
  appliedHeading: 'For the current setup',

  toggles: [
    { id: 'base', label: 'Original function f', rows: ['f'], on: true },
    { id: 'marks', label: 'Asymptotes', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What is an asymptote?',
      'An **asymptote** is a line the graph comes as close to as you like, far out or near a break. There are three kinds.',
      '### Vertical (red)',
      'The line $x = c$ is a vertical asymptote when $f(x) \\to \\pm\\infty$ as $x \\to c$ from one side or both. Typical causes:',
      '- Division by zero — $1/x$ at $x = 0$, or $(x + 1)/(x - 1)$ at $x = 1$.',
      '- The edge of the domain where the function blows up — $\\ln x$ at $x = 0$.',
      '- Repeating breaks — $\\tan x$ at $\\pi/2 + n\\pi$ for every whole number $n$.',
      'The graph never crosses a vertical asymptote: it heads off to $+\\infty$ or $-\\infty$ beside it.',
      '### Horizontal (green)',
      'The line $y = L$ is a horizontal asymptote when $f(x) \\to L$ as $x \\to +\\infty$ or $x \\to -\\infty$. A function can have none (most polynomials), one for both sides ($1/(1 + x^2) \\to 0$), two different ones ($\\arctan x \\to \\pm\\pi/2$), or one on one side only ($e^{-x} \\to 0$ on the right). A graph **may** cross a horizontal asymptote; the line is about the far ends, not about staying away.',
      '### Slant (amber)',
      'A sloping line $y = mx + n$ is a slant asymptote when $f(x) - (mx + n) \\to 0$ far out. It comes from rational functions whose top has degree one more than the bottom, such as $(x^2 - 1)/x = x - 1/x$: divide, and the quotient is the asymptote. On one side a graph has a horizontal or a slant asymptote, never both.',
      '### What the sliders do',
      'For $g(x) = a \\cdot f(b(x - h)) + k$: a vertical asymptote $x = c$ moves to $x = h + c/b$; a horizontal one $y = L$ moves to $y = aL + k$; a slant one $y = mx + n$ becomes $y = amb\\,x + (an + k - amb\\,h)$.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn({ id: 'logarithmic', label: 'Logarithmic', group: 'Vertical only', row: 'f(x) = ln(x)', tex: '\\ln x', va: [0] }),
    fn({ id: 'tangent', label: 'Tangent', group: 'Vertical only', row: 'f(x) = tan(x)', tex: '\\tan x', periodic: true }),
    fn({ id: 'decay', label: 'Exponential decay', group: 'Horizontal only', row: 'f(x) = e^(-x)', tex: 'e^{-x}', right: 0 }),
    fn({ id: 'bell', label: '1 / (1 + x²)', group: 'Horizontal only', row: 'f(x) = 1/(1 + x^2)', tex: '\\dfrac{1}{1 + x^2}', right: 0, left: 0 }),
    fn({ id: 'arctan', label: 'Arctan', group: 'Horizontal only', row: 'f(x) = arctan(x)', tex: '\\arctan x', right: 'pi / 2', left: '-pi / 2' }),
    fn({ id: 'logistic', label: 'Logistic', group: 'Horizontal only', row: 'f(x) = 1/(1 + e^(-x))', tex: '\\dfrac{1}{1 + e^{-x}}', right: 1, left: 0 }),
    fn({ id: 'reciprocal', label: 'Reciprocal', group: 'Vertical and horizontal', row: 'f(x) = 1/x', tex: '\\dfrac{1}{x}', va: [0], right: 0, left: 0 }),
    fn({ id: 'shifted', label: '(x + 1) / (x − 1)', group: 'Vertical and horizontal', row: 'f(x) = (x + 1)/(x - 1)', tex: '\\dfrac{x + 1}{x - 1}', va: [1], right: 1, left: 1 }),
    fn({ id: 'two-poles', label: 'x / (x² − 1)', group: 'Vertical and horizontal', row: 'f(x) = x/(x^2 - 1)', tex: '\\dfrac{x}{x^2 - 1}', va: [-1, 1], right: 0, left: 0 }),
    fn({ id: 'x-plus-1-over-x', label: 'x + 1/x', group: 'Slant', row: 'f(x) = x + 1/x', tex: 'x + \\dfrac{1}{x}', va: [0], slant: [1, 0] }),
    fn({ id: 'slant-rational', label: '(x² − 1) / x', group: 'Slant', row: 'f(x) = (x^2 - 1)/x', tex: '\\dfrac{x^2 - 1}{x}', va: [0], slant: [1, 0] })
  ],
  startChoice: 'reciprocal'
};

export default asymptotes;
