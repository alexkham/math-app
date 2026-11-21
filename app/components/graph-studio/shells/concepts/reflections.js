// Graph Studio — concept tool data: Reflections of a function
//
// Seven ways to mirror the graph of f: across the x-axis, the y-axis, the
// line y = x, a horizontal line y = c, a vertical line x = c, and the two
// partial reflections |f(x)| and f(|x|). Each tab replaces the row of g
// (section.rows); c is the one slider. The teaching text is that of the
// earlier Reflections tool (app/components/functions/reflections).
//
// This file is data for <ConceptShell concept={reflections} />.
// In the texts: $…$ is math, **…** is bold, a line starting with "- " is
// a list item, {{…}} a value from the sliders. Every tab carries its number
// m (constants), so a choice can say something different under each tab.

const AMBER = '#B45309';

// ---------- the seven tabs ----------
const tab = (m, id, label, title, formula, row, general, sliders = []) => ({
  id, label, title, formula, sliders, constants: { m }, rows: { g: row }, general, notes: []
});

const sections = [
  tab(1, 'x-axis', 'x-axis', 'Across the x-axis', 'g(x) = -f(x)', 'g(x) = -f(x)', [
    'Negates every output. The whole curve flips upside down: every point $(x, y)$ becomes $(x, -y)$.',
    '- Roots of $f$ stay roots of $g$ — they are on the x-axis already.',
    '- Local maxima become local minima, and the other way round.',
    '- For **odd functions** this gives the same result as reflecting across the y-axis.'
  ]),
  tab(2, 'y-axis', 'y-axis', 'Across the y-axis', 'g(x) = f(-x)', 'g(x) = f(-x)', [
    'Replaces every input by its negative. Left and right swap: every point $(x, y)$ becomes $(-x, y)$.',
    '- For **even functions** like $x^2$, $|x|$, $\\cos x$, the curve maps onto itself.',
    '- For **odd functions** like $x$, $x^3$, $\\sin x$, the result equals the x-axis reflection.',
    '- For one-sided functions like $\\sqrt{x}$ and $\\ln x$, the domain itself moves to the other side.'
  ]),
  tab(3, 'y-equals-x', 'y = x', 'Across the line y = x', '(x, y) \\to (y, x)', 'x = f(y)', [
    'Every point $(x, y)$ on $f$ becomes $(y, x)$. The reflected set is the graph of $x = f(y)$, the mirror image of $f$ in the diagonal.',
    '- For **one-to-one** functions the reflection is itself a function — the **inverse** $f^{-1}$.',
    '- For functions that are **not one-to-one** (like $x^2$, $|x|$, $\\sin x$, $\\cos x$) the reflection has several $y$ values for one $x$; all branches are drawn.',
    '- Points on the line $y = x$, where $f(x) = x$, stay where they are.'
  ]),
  tab(4, 'y-equals-c', 'y = c', 'Across the horizontal line y = c', 'g(x) = 2c - f(x)', 'g(x) = 2c - f(x)', [
    'The horizontal line $y = c$ becomes the mirror. Every point of $f$ has a partner on $g$ at the same vertical distance from the line, on the other side: $(x, y)$ becomes $(x, 2c - y)$.',
    '- The same as **reflecting across the x-axis, then shifting up by $2c$**.',
    '- With $c = 0$ it is the x-axis reflection.',
    '- Points where $f(x) = c$ sit on the line and do not move.'
  ], ['c']),
  tab(5, 'x-equals-c', 'x = c', 'Across the vertical line x = c', 'g(x) = f(2c - x)', 'g(x) = f(2c - x)', [
    'The vertical line $x = c$ becomes the mirror. Every point of $f$ ends up at the same height on the other side of the line: $(x, y)$ becomes $(2c - x, y)$.',
    '- The same as **shifting left by $c$, reflecting across the y-axis, then shifting right by $c$**.',
    '- With $c = 0$ it is the y-axis reflection.',
    '- Points on the line $x = c$ do not move.'
  ], ['c']),
  tab(6, 'abs-f', '|f|', '|f(x)| — absolute value of the output', 'g(x) = |f(x)|', 'g(x) = abs(f(x))', [
    'A **partial reflection**: only the pieces of $f$ below the x-axis are flipped up. The rest stays.',
    '- Where $f(x) \\geq 0$, $g(x) = f(x)$.',
    '- Where $f(x) < 0$, $g(x) = -f(x)$.',
    '- Where $f$ crosses the axis, $g$ has a **corner**: the curve touches the axis and bounces.'
  ]),
  tab(7, 'f-abs', 'f(|x|)', 'f(|x|) — absolute value of the input', 'g(x) = f(|x|)', 'g(x) = f(abs(x))', [
    'For each input $x$, $f$ is evaluated at $|x|$ instead. The right half of $f$ (for $x \\geq 0$) is used on **both** sides.',
    '- For $x \\geq 0$, $g(x) = f(x)$.',
    '- For $x < 0$, $g(x) = f(-x)$ — the right half mirrored over.',
    '- The result is **always an even function**, whatever $f$ is.'
  ])
];

// ---------- what each function says under each tab ----------
// sym: 'odd' | 'even' | 'right' (defined for x ≥ 0 or x > 0 only) | 'none'
const fn = ({ id, label, group, row, name, sym, oneToOne, nonNegative, inverse, yAxis }) => {
  const lower = name.toLowerCase();
  const says = [];
  // 1 x-axis
  says.push(sym === 'odd'
    ? { when: 'm == 1', text: `**${name}** is an **odd function**, $f(-x) = -f(x)$: flipping across the x-axis gives the same curve as reflecting across the y-axis.` }
    : { when: 'm == 1', text: `Every output of the ${lower} function changes sign. The curve flips upside down through the x-axis.` });
  // 2 y-axis
  if (sym === 'even') says.push({ when: 'm == 2', text: `**${name}** is an **even function**, $f(-x) = f(x)$: the y-axis reflection leaves it unchanged, and the two curves lie on top of each other.` });
  else if (sym === 'odd') says.push({ when: 'm == 2', text: `**${name}** is an **odd function**: the y-axis reflection gives the same curve as the x-axis reflection. Switch tabs to compare.` });
  else says.push({ when: 'm == 2', text: yAxis || 'Left and right swap. Where the curve was on one side, it now lies on the other.' });
  // 3 y = x
  says.push(oneToOne
    ? { when: 'm == 3', text: `**${name}** is one-to-one, so the reflection is a function — the inverse $f^{-1}(x) = ${inverse}$.` }
    : { when: 'm == 3', text: `**${name}** is not one-to-one: the reflection has **several $y$ values for one $x$** and is not itself a function. All branches are drawn: $${inverse}$.` });
  // 4, 5 the lines
  says.push({ when: 'm == 4', text: `Reflecting the ${lower} function across the line $y = {{c}}$ (amber). Where $f$ crosses that line, the point does not move.` });
  says.push({ when: 'm == 5', text: `Reflecting the ${lower} function across the vertical line $x = {{c}}$ (amber). Each point of $f$ ends up at the same height on the other side of the line.` });
  // 6 |f|
  says.push(nonNegative
    ? { when: 'm == 6', text: `**${name}** is never negative where it is defined, so $|f(x)| = f(x)$ — nothing changes.` }
    : { when: 'm == 6', text: `Wherever the ${lower} function dips below the x-axis, that part flips up. Look for the **corners** where $f$ crosses the axis.` });
  // 7 f(|x|)
  if (sym === 'even') says.push({ when: 'm == 7', text: `**${name}** is already even, so $f(|x|) = f(x)$ — nothing changes.` });
  else if (sym === 'right') says.push({ when: 'm == 7', text: `**${name}** is defined only for non-negative $x$. $f(|x|)$ uses that right-hand curve on both sides, so $g$ is defined on both sides of the y-axis.` });
  else says.push({ when: 'm == 7', text: `The right half of the ${lower} function (for $x \\geq 0$) is mirrored to the left. The result is symmetric about the y-axis.` });
  return { id, label, ...(group ? { group } : {}), rows: { f: row }, says };
};

const reflections = {
  id: 'function-reflections',
  title: 'Reflections of a function',

  scene: {
    expressions: [
      { id: 'c', text: 'c = 1', slider: { min: -6, max: 6, step: 0.1 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^2', color: '#64748b', width: 1.5, dashed: true, lock: 'readonly' },
      { id: 'g', text: 'g(x) = -f(x)', color: '#2563EB', width: 2.5, lock: 'readonly' }
    ],
    view: { cx: 0, cy: 0, ux: 0.03, uy: 0.03 }
  },
  legend: [{ row: 'f', tex: null }, { row: 'g', tex: null }],

  sliders: { c: { label: 'line offset', default: 1, seconds: 8 } },
  sections,
  appliedHeading: 'Applied to {choice}',

  // the mirror line of the tab
  marks: [
    { type: 'line', x: 0, y: 0, slope: 1, color: AMBER, dashed: true, width: 1.5, when: 'm == 3' },
    { type: 'hline', y: 'c', color: AMBER, dashed: true, width: 1.5, when: 'm == 4' },
    { type: 'vline', x: 'c', color: AMBER, dashed: true, width: 1.5, when: 'm == 5' }
  ],
  toggles: [
    { id: 'base', label: 'Original function f', rows: ['f'], on: true },
    { id: 'marks', label: 'Mirror line', marks: true, on: true }
  ],

  about: {
    label: 'Concepts',
    lines: [
      '### What is a reflection?',
      'A **reflection** mirrors a graph in a line. Every point moves straight across the line to the same distance on the other side; points on the line stay put. The shape is kept, only turned over.',
      '### The two basic ones',
      '- Across the **x-axis**: $g(x) = -f(x)$, the outputs change sign.',
      '- Across the **y-axis**: $g(x) = f(-x)$, the inputs change sign.',
      'They are the transformations $a = -1$ and $b = -1$ of $a \\cdot f(b(x - h)) + k$.',
      '### Symmetry',
      'An **even** function is its own y-axis reflection: $f(-x) = f(x)$. An **odd** function gives the same curve under both basic reflections: $f(-x) = -f(x)$.',
      '### The line y = x',
      'Reflecting in $y = x$ swaps the roles of $x$ and $y$. When $f$ is one-to-one the result is the inverse function $f^{-1}$; otherwise it is not a function at all.',
      '### Partial reflections',
      '$|f(x)|$ flips only the parts below the x-axis; $f(|x|)$ throws away the left half and replaces it with a mirror copy of the right half.'
    ]
  },

  choiceLabel: 'Function',
  choices: [
    fn({ id: 'linear', label: 'Linear', row: 'f(x) = x', name: 'Linear', sym: 'odd', oneToOne: true, nonNegative: false, inverse: 'x' }),
    fn({ id: 'quadratic', label: 'Quadratic', row: 'f(x) = x^2', name: 'Quadratic', sym: 'even', oneToOne: false, nonNegative: true, inverse: 'y = \\pm\\sqrt{x}\\ (x \\geq 0)' }),
    fn({ id: 'cubic', label: 'Cubic', row: 'f(x) = x^3', name: 'Cubic', sym: 'odd', oneToOne: true, nonNegative: false, inverse: '\\sqrt[3]{x}' }),
    fn({ id: 'reciprocal', label: 'Reciprocal', row: 'f(x) = 1/x', name: 'Reciprocal', sym: 'odd', oneToOne: true, nonNegative: false, inverse: '\\dfrac{1}{x}' }),
    fn({ id: 'exponential', label: 'Exponential', row: 'f(x) = e^x', name: 'Exponential', sym: 'none', oneToOne: true, nonNegative: true, inverse: '\\ln(x)',
      yAxis: '$e^{-x}$ is the classic **decay** curve — the same shape as $e^x$, falling instead of rising.' }),
    fn({ id: 'logarithmic', label: 'Logarithmic', row: 'f(x) = ln(x)', name: 'Logarithmic', sym: 'right', oneToOne: true, nonNegative: false, inverse: 'e^x',
      yAxis: '$\\ln(x)$ is defined only for $x > 0$. The reflection $\\ln(-x)$ is defined for $x < 0$ — the same shape, on the left instead of the right.' }),
    fn({ id: 'sine', label: 'Sine', group: 'Trigonometric', row: 'f(x) = sin(x)', name: 'Sine', sym: 'odd', oneToOne: false, nonNegative: false, inverse: 'y = \\arcsin(x) + 2\\pi k \\text{ or } \\pi - \\arcsin(x) + 2\\pi k' }),
    fn({ id: 'cosine', label: 'Cosine', group: 'Trigonometric', row: 'f(x) = cos(x)', name: 'Cosine', sym: 'even', oneToOne: false, nonNegative: false, inverse: 'y = \\pm\\arccos(x) + 2\\pi k' }),
    fn({ id: 'absolute', label: 'Absolute value', row: 'f(x) = abs(x)', name: 'Absolute value', sym: 'even', oneToOne: false, nonNegative: true, inverse: 'y = \\pm x\\ (x \\geq 0)' }),
    fn({ id: 'sqrt', label: 'Square root', row: 'f(x) = sqrt(x)', name: 'Square root', sym: 'right', oneToOne: true, nonNegative: true, inverse: 'x^2\\ (x \\geq 0)',
      yAxis: '$\\sqrt{x}$ is defined only for $x \\geq 0$. The reflection $\\sqrt{-x}$ moves the domain to $x \\leq 0$ — the curve now lies on the left.' })
  ],
  startChoice: 'quadratic'
};

export default reflections;
