// Graph Studio — scenario data: From secant to tangent
//
// The slope of a curve at a point, found as the limit of the slopes of
// secant lines. This file is data for <ScenarioShell scenario={…} />.
// In the texts: $…$ is math, **…** bold, "- " a list item, {{…}} a value
// of this moment ({{m | 3}} with three decimals).
//
// f(x) = x²/2, the point P = (1, f(1)), the second point Q = (1 + h, f(1 + h)).

const secantToTangent = {
  id: 'secant-to-tangent',
  title: 'From secant to tangent',

  scene: {
    expressions: [
      { id: 'h', text: 'h = 2', slider: { min: 0.01, max: 3 }, lock: 'hidden-row' },
      { id: 'f', text: 'f(x) = x^2/2', color: '#2563EB', width: 2.5 },
      { id: 'sec', text: 'y = f(1) + (f(1 + h) - f(1))/h (x - 1)', color: '#B45309', width: 2, hidden: true },
      { id: 'tan', text: 'y = f(1) + (x - 1)', color: '#06357A', width: 2, dashed: true, hidden: true }
    ],
    view: { cx: 1.5, cy: 1.5, ux: 0.012, uy: 0.012 }
  },
  legend: [
    { row: 'f', tex: 'f(x) = \\tfrac{x^2}{2}' },
    { row: 'sec', tex: '\\text{secant through } P \\text{ and } Q' },
    { row: 'tan', tex: '\\text{tangent at } P' }
  ],

  derived: [
    { name: 'm', value: '(f(1 + h) - f(1)) / h' }
  ],

  steps: [
    {
      title: 'The question',
      text: [
        'How steep is the curve $f(x) = \\dfrac{x^2}{2}$ at $x = 1$?',
        'A straight line has one slope everywhere. A curve bends, so its steepness changes from point to point. We need a way to measure it **at a single point**.'
      ],
      hold: 5
    },
    {
      title: 'One point',
      text: ['Mark the point $P = (1, f(1)) = (1, 0.5)$.', 'A slope needs two points, and one point alone gives us nothing to divide by.'],
      marks: [{ type: 'point', x: 1, y: 'f(1)', label: 'P', style: 'solid' }]
    },
    {
      title: 'A second point',
      text: [
        'Take a second point $Q$ a step $h$ further along: $Q = (1 + h, f(1 + h))$. Here $h = {{h}}$.',
        'The line through $P$ and $Q$ is a **secant**. Its slope is rise over run:',
        '$m = \\dfrac{f(1 + h) - f(1)}{h} = {{m | 3}}$'
      ],
      show: ['sec'],
      marks: [
        { type: 'point', x: 1, y: 'f(1)', label: 'P', style: 'solid' },
        { type: 'point', x: '1 + h', y: 'f(1 + h)', label: 'Q', style: 'solid' }
      ],
      hold: 6
    },
    {
      title: 'Bring Q closer',
      text: [
        'Now slide $Q$ toward $P$ by making $h$ smaller.',
        '$h = {{h | 2}}$, and the secant slope is $m = {{m | 3}}$.',
        'The secant turns as $Q$ moves, and its slope settles.'
      ],
      animate: { h: { to: 0.5, seconds: 4 } },
      hold: 6
    },
    {
      title: 'Look closer',
      text: [
        'Zoom in around $P$ and keep shrinking $h$.',
        '$h = {{h | 3}}$, $m = {{m | 3}}$.',
        'Close up, the curve looks almost straight, and the secant lies almost on top of it.'
      ],
      view: { cx: 1, cy: 0.5, ux: 0.0025, uy: 0.0025 },
      animate: { h: { to: 0.02, seconds: 5 } },
      hold: 7
    },
    {
      title: 'The limit',
      text: [
        'As $h$ goes to $0$ the secant slopes go to one number:',
        '$\\displaystyle \\lim_{h \\to 0} \\frac{f(1 + h) - f(1)}{h} = 1$',
        'The line through $P$ with that slope is the **tangent**. Its slope, $1$, is the slope of the curve at $x = 1$: the derivative $f\'(1)$.'
      ],
      show: ['tan'],
      hold: 7
    },
    {
      title: 'Step back',
      text: [
        'Zoom back out. The tangent touches the curve at $P$ and has the curve\'s steepness there.',
        'For this curve, $f\'(x) = x$ at every point: the same limit, taken at any $x$.'
      ],
      view: { cx: 1.5, cy: 1.5, ux: 0.012, uy: 0.012 },
      hide: ['sec'],
      marks: [{ type: 'point', x: 1, y: 'f(1)', label: 'P', style: 'solid' }],
      hold: 6
    }
  ],

  readouts: [
    { tex: 'h', value: 'h', decimals: 3, steps: [3, 6] },
    { tex: 'm', value: 'm', decimals: 3, steps: [3, 6] }
  ]
};

export default secantToTangent;
