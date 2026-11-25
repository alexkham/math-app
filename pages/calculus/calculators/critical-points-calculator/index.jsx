import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'critical points calculator',
    'critical point calculator',
    'local maximum and minimum calculator',
    'relative extrema calculator',
    'absolute maximum and minimum calculator',
    'find critical numbers',
    'first derivative test',
    'second derivative test',
    'maximum and minimum on an interval',
    'optimization calculator',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', AMBER = '#B45309', NAVY = '#06357A'
  const band = (from, to) => ({ type: 'xBand', from, to, color: BLUE, opacity: 0.06 })
  const top = (x, y, label = 'max') => ({ type: 'point', x, y, style: 'solid', color: AMBER, label })
  const low = (x, y, label = 'min') => ({ type: 'point', x, y, style: 'solid', color: NAVY, label })
  const end = (x, y, label) => ({ type: 'point', x, y, color: BLUE, radius: 4, ...(label ? { label } : {}) })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^3 - 3x', { text: 'y = 2', color: AMBER, dashed: true }, { text: 'y = -2', color: NAVY, dashed: true }], view: { cx: 0, cy: 0, ux: 0.011, uy: 0.018 } }, { ...size, annotations: [top(-1, 2), low(1, -2)] }),
    level: scenePicture({ expressions: ['y = x^3', { text: 'y = 0', color: AMBER, dashed: true }], view: { cx: 0, cy: 0, ux: 0.008, uy: 0.014 } }, { ...size, annotations: [{ type: 'point', x: 0, y: 0, color: NAVY, radius: 5, label: 'neither' }] }),
    corner: scenePicture({ expressions: ['y = abs(x - 1) + 1'], view: { cx: 1, cy: 2, ux: 0.012, uy: 0.012 } }, { ...size, annotations: [low(1, 1, 'min at a corner')] }),
    closed: scenePicture({ expressions: ['y = x^3 - 3x'], view: { cx: 0.25, cy: 4, ux: 0.011, uy: 0.062 } }, { ...size, annotations: [band(-2, 2.5), end(-2, -2, '(-2, -2)'), top(-1, 2, '(-1, 2)'), low(1, -2, 'lowest: -2'), { type: 'point', x: 2.5, y: 8.125, style: 'solid', color: AMBER, label: 'highest: 8.125' }] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^3 - 3x$. [Learn more about finding critical points](!#finding-critical-points)',
    'Type the interval to search in **From a** and **To b**. It is shaded on the graph.',
    'Read the **critical points**, then which of them are **local maxima** and **local minima**, each with its value. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **highest** and **lowest value** of $f$ on the closed interval $[a, b]$, and where they occur. An end of the interval can win.',
    '**How it was found** names the test that classified each point.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const from = 'input[aria-label="From a"]'
  const to = 'input[aria-label="To b"]'
  const demos = {
    find: {
      title: 'Find and classify critical points',
      initial: { f: 'x^3 - 3x', a: -3, b: 3 },
      script: [
        { say: 'f(x) = x³ − 3x on [−3, 3]\nf′ = 3x² − 3 = 0 at x = ±1.\nA maximum at −1, a minimum at 1.' },
        { set: field, value: 'x^3 - 3x' },
        { wait: 3000 },
        { say: 'TYPE f(x) = x^4 - 2x^2, on [−2, 2]\nThree critical points:\nminima at ±1, a maximum at 0.' },
        { set: field, value: 'x^4 - 2x^2' },
        { set: from, value: '-2' },
        { set: to, value: '2' },
        { wait: 3000 },
        { say: 'TYPE f(x) = x^3\nf′(0) = 0, but no turn:\nneither a maximum nor a minimum.' },
        { set: field, value: 'x^3' },
        { set: from, value: '-2' },
        { set: to, value: '2' },
        { wait: 3000 },
        { say: 'TYPE f(x) = abs(x)\nNo derivative at the corner,\nstill a critical point: a minimum.' },
        { set: field, value: 'abs(x)' },
        { set: from, value: '-2' },
        { set: to, value: '2' },
        { wait: 3000 },
      ],
    },
    closed: {
      title: 'Highest and lowest value on an interval',
      initial: { f: 'x^3 - 3x', a: -2, b: 2.5 },
      script: [
        { say: 'f(x) = x³ − 3x on [−2, 2.5]\nHighest: 8.125, at the end x = 2.5.\nLowest: −2, at x = −2 and x = 1.' },
        { set: field, value: 'x^3 - 3x' },
        { wait: 3200 },
        { say: 'SET b = 1.5\nNow the peak at x = −1 wins:\nhighest value 2.' },
        { set: to, value: '1.5' },
        { wait: 3000 },
        { say: 'SET a = 0, b = 3\nOnly x = 1 is inside.\nLowest −2, highest 18 at x = 3.' },
        { set: from, value: '0' },
        { set: to, value: '3' },
        { wait: 3000 },
        { say: 'SET a = 2, b = 3\nNo critical point inside:\nthe ends decide, 2 and 18.' },
        { set: from, value: '2' },
        { set: to, value: '3' },
        { wait: 3000 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding critical points',
      content: `Type the function in the $f(x)$ box and the interval to search in **From a** and **To b**. The calculator finds every critical point strictly between $a$ and $b$, classifies each one, and marks them on the graph.

To see all the critical points of a function, choose a wide interval, such as $-10$ to $10$. To solve a problem that asks for the maximum and minimum on a given interval, type that interval.

A wave such as $\\sin(x)$ can have many critical points in a wide interval; the eight nearest to the middle are listed.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Critical points** lists the $x$ values where $f'(x) = 0$ or $f'$ does not exist.
- **Local maxima** and **Local minima** give the ones that are peaks and valleys, written as $f(x) = \\text{value}$. A critical point that appears in neither list is neither.
- **Highest value** and **Lowest value** are the absolute maximum and minimum of $f$ on the closed interval $[a,\\ b]$, with every $x$ where they are reached. They appear when $f$ is continuous on the whole interval.

On the graph a local maximum is an amber dot, a local minimum a navy dot, and a critical point that is neither is hollow. The small blue circles are the ends of the interval.`,
    },
    meaning: {
      title: 'What a critical point is',
      content: `A **critical point** of $f$ is a point $c$ of its domain where either

- $f'(c) = 0$: the tangent is level, or
- $f'(c)$ does not exist: a corner, a cusp or an upright tangent.

They matter because of **Fermat's theorem**: if $f$ has a local maximum or minimum at $c$, then $c$ is a critical point. A peak or a valley cannot sit anywhere else.

So the critical points are the complete list of candidates. For $f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3 = 0$ gives $x = -1$ and $x = 1$, and the peak and the valley are exactly there.`,
    },
    first: {
      title: 'The first derivative test',
      content: `A candidate still has to be classified. The **first derivative test** looks at the sign of $f'$ on each side of the critical point $c$:

- $f'$ changes from positive to negative: $f$ rises, then falls. **Local maximum.**
- $f'$ changes from negative to positive: $f$ falls, then rises. **Local minimum.**
- $f'$ keeps its sign: $f$ carries on in the same direction. **Neither.**

The third case is real. For $f(x) = x^3$, $f'(0) = 0$, but $f'(x) = 3x^2$ is positive on both sides: the graph levels off for an instant and keeps rising.

This test works at corners too. $|x|$ has no derivative at $0$, but $f'$ is $-1$ on the left and $1$ on the right, so $0$ is a local minimum.`,
    },
    second: {
      title: 'The second derivative test',
      content: `When $f'(c) = 0$ and the second derivative exists, there is a shortcut:

- $f''(c) > 0$: the graph is cupped upward at $c$. **Local minimum.**
- $f''(c) < 0$: the graph is capped downward at $c$. **Local maximum.**
- $f''(c) = 0$: the test says nothing. Go back to the first derivative test.

For $f(x) = x^3 - 3x$, $f''(x) = 6x$: $f''(-1) = -6$, a maximum; $f''(1) = 6$, a minimum.

The inconclusive case can be anything: $x^4$ has a minimum at $0$, $-x^4$ a maximum, $x^3$ neither, and all three have $f''(0) = 0$. The calculator uses the second derivative test where it decides and the first derivative test otherwise, and says which.`,
    },
    closed: {
      title: 'Highest and lowest value on a closed interval',
      content: `A continuous function on a closed interval $[a,\\ b]$ always reaches a highest and a lowest value (the **Extreme Value Theorem**). They are found with the **closed interval method**:

1. Find the critical points inside $(a,\\ b)$.
2. Work out $f$ at each of them, and at the two ends $a$ and $b$.
3. The largest of these numbers is the absolute maximum, the smallest the absolute minimum.

Example: $f(x) = x^3 - 3x$ on $[-2,\\ 2.5]$. The candidates are $f(-2) = -2$, $f(-1) = 2$, $f(1) = -2$ and $f(2.5) = 8.125$. The highest value is $8.125$, at the right end; the lowest is $-2$, reached twice.

The ends must be checked. An absolute extreme at an end is usually not a critical point.`,
    },
    open: {
      title: 'When no highest or lowest value is given',
      content: `The Extreme Value Theorem needs both of its conditions. If $f$ has a break inside the interval, or an end lies outside the domain, the calculator lists the critical points and local extremes but gives no highest or lowest value, and says why.

$f(x) = \\dfrac{1}{x}$ on $[-1,\\ 1]$ is the standard example: near $0$ the values run off to $+\\infty$ and to $-\\infty$, so there is neither a highest nor a lowest.

The same care is needed on open or unbounded intervals. $f(x) = x^2$ on all real numbers has a lowest value, $0$, but no highest.`,
    },
    optimization: {
      title: 'Using it for optimization problems',
      content: `Optimization problems ask for the best value of some quantity: the largest area, the least cost, the shortest time. The method is always the same:

1. Write the quantity as a function of one variable.
2. Find the interval the variable is allowed to move in.
3. Find the critical points in that interval and compare the values there and at the ends.

Example: a rectangle with perimeter $20$ has sides $x$ and $10 - x$, so its area is $A(x) = x(10 - x)$ for $x$ between $0$ and $10$. Type x(10 - x) with the interval $0$ to $10$: the only critical point is $x = 5$, a maximum, with area $25$. The best rectangle is a square.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Assuming every critical point is a maximum or minimum.** $x^3$ at $0$ is neither.
- **Forgetting the points where $f'$ does not exist.** Corners and cusps are critical points.
- **Forgetting the ends of the interval.** The absolute extreme is often there.
- **Reading $f''(c) = 0$ as "neither".** It means the second derivative test is silent.
- **Giving $x$ when the value is asked, or the value when $x$ is asked.** "Where" is $x = c$; "what" is $f(c)$.
- **Counting points outside the domain.** $\\dfrac{1}{x}$ has no critical point at $0$, because $0$ is not in its domain.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To move a search interval over prepared curves and watch the critical points be counted and classified, open the [Optimization Visualizer](!/calculus/visual-tools/optimization). The theory is in the lesson on [graph analysis](!/calculus/derivatives/graph-analysis).

The derivative itself comes from the [Derivative Calculator](!/calculus/calculators/derivative-calculator). Where the bending of the graph changes is found by the [Inflection Point Calculator](!/calculus/calculators/inflection-point-calculator). For critical points together with every other property of one function, use the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
  }

  const seoData = {
    title: 'Critical Points Calculator | Local and Absolute Maxima and Minima | Learn Math Class',
    description: 'Find the critical points of any function, classify them as local maxima or minima, and get the highest and lowest value on a closed interval, marked on the graph.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/critical-points-calculator',
    name: 'Critical Points Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.4"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.4"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/></svg>`,
    hubDescription: "Type any function and get its critical points, each named as a local maximum, a local minimum or neither. On a closed interval the calculator also gives the highest and lowest value, marked on the graph.",
    category: 'Applications of Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function CriticalPointsCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="critical" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-critical-points', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'what-a-critical-point-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$x^3 - 3x$: level tangents at the peak $(-1, 2)$ and the valley $(1, -2)$.')] },
    { id: 'the-first-derivative-test', title: c.first.title, link: '', content: [c.first.content, picture('level', '$x^3$ at $0$: a level tangent, and the graph keeps rising.'), picture('corner', '$|x - 1| + 1$: a minimum at a corner, where no derivative exists.')] },
    { id: 'the-second-derivative-test', title: c.second.title, link: '', content: [c.second.content] },
    { id: 'highest-and-lowest-value', title: c.closed.title, link: '', content: [demo('closed'), c.closed.content, picture('closed', '$x^3 - 3x$ on $[-2, 2.5]$: the highest value is at the right end, the lowest at $x = -2$ and $x = 1$.')] },
    { id: 'when-no-value-is-given', title: c.open.title, link: '', content: [c.open.content] },
    { id: 'optimization-problems', title: c.optimization.title, link: '', content: [c.optimization.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Critical Points Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="critical" initial={{ f: 'x^3 - 3x', a: -3, b: 3 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
