import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'average rate of change calculator',
    'average rate of change of a function',
    'secant line calculator',
    'slope of the secant line',
    'difference quotient calculator',
    'average rate of change over an interval',
    'average rate of change with graph',
    'average velocity calculator',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A'
  const pt = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, ...(label ? { label } : {}) })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2', { text: 'y = 4x - 3', color: AMBER }], view: { cx: 1.5, cy: 4, ux: 0.014, uy: 0.036 } }, { ...size, annotations: [pt(1, 1, '(1, 1)'), pt(3, 9, '(3, 9)')] }),
    zero: scenePicture({ expressions: ['y = x^3/3 - x', { text: 'y = -2/3', color: AMBER }], view: { cx: -0.3, cy: 0, ux: 0.013, uy: 0.013 } }, { ...size, annotations: [pt(-2, -2 / 3, '(-2, -0.67)'), pt(1, -2 / 3, '(1, -0.67)')] }),
    closing: scenePicture({ expressions: ['y = x^2', { text: 'y = 1 + 3(x - 1)', color: AMBER }, { text: 'y = 1 + 2.5(x - 1)', color: AMBER, dashed: true }, { text: 'y = 1 + 2(x - 1)', color: NAVY }], view: { cx: 1.3, cy: 2, ux: 0.009, uy: 0.016 } }, { ...size, annotations: [pt(1, 1), pt(2, 4), pt(1.5, 2.25)] }),
    line: scenePicture({ expressions: ['y = 2x - 1'], view: { cx: 1, cy: 1, ux: 0.014, uy: 0.02 } }, { ...size, annotations: [pt(-1, -3), pt(0, -1), pt(2, 3), pt(3, 5)] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^2$ or $\\sqrt{x}$. [Learn more about finding the rate](!#finding-the-average-rate-of-change)',
    'Type the two ends of the interval in **From a** and **To b**.',
    'Read the rate under **Average rate of change**, worked out as $\\dfrac{f(b) - f(a)}{b - a}$ with your numbers filled in. [Learn more about reading the answer](!#reading-the-answer)',
    'On the graph the two points are marked and the secant line through them is drawn in amber. Its slope is the rate.',
    '**How it was found** shows $\\Delta y$, $\\Delta x$ and their ratio, and compares the rate with the slope of the curve at the two ends.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const from = 'input[aria-label="From a"]'
  const to = 'input[aria-label="To b"]'
  const demos = {
    find: {
      title: 'Find an average rate of change',
      initial: { f: 'x^2', a: 1, b: 3 },
      script: [
        { say: 'f(x) = x², from 1 to 3\nf goes from 1 to 9: Δy = 8, Δx = 2.\nRate: 8 / 2 = 4.' },
        { set: field, value: 'x^2' },
        { wait: 2800 },
        { say: 'SET b = 2\nf(2) = 4: Δy = 3, Δx = 1.\nRate: 3.' },
        { set: to, value: '2' },
        { wait: 2600 },
        { say: 'SET a = −1, b = 2\nf(−1) = 1, f(2) = 4.\nRate: 3 / 3 = 1.' },
        { set: from, value: '-1' },
        { set: to, value: '2' },
        { wait: 2800 },
        { say: 'SET a = −2, b = 2\nSame height at both ends.\nRate: 0.' },
        { set: from, value: '-2' },
        { set: to, value: '2' },
        { wait: 2600 },
      ],
    },
    closer: {
      title: 'Shrink the interval',
      initial: { f: 'x^2', a: 1, b: 2 },
      script: [
        { say: 'f(x) = x², from 1 to 2\nRate: 3.\nNow bring b towards 1.' },
        { set: field, value: 'x^2' },
        { wait: 2600 },
        { say: 'SET b = 1.5\nRate: 2.5.' },
        { set: to, value: '1.5' },
        { wait: 2400 },
        { say: 'SET b = 1.1\nRate: 2.1.' },
        { set: to, value: '1.1' },
        { wait: 2400 },
        { say: 'SET b = 1.01\nRate: 2.01, closing in on 2,\nthe slope of the curve at 1.' },
        { set: to, value: '1.01' },
        { wait: 3000 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the average rate of change',
      content: `Type the function in the $f(x)$ box and the two ends of the interval in **From a** and **To b**. The rate appears at once, together with the secant line on the graph.

The ends can be whole numbers, decimals, fractions such as 1/2, or multiples of $\\pi$ typed as pi or pi/2. The order does not matter for the result: swapping $a$ and $b$ changes the sign of both $\\Delta y$ and $\\Delta x$, and the ratio stays the same.

Both ends must be in the domain of $f$, and they must be different numbers.`,
    },
    read: {
      title: 'Reading the answer',
      content: `The first box shows the whole calculation in one line: the formula, your numbers, and the result. For $x^2$ from $1$ to $3$ it reads $\\dfrac{f(3) - f(1)}{3 - 1} = \\dfrac{9 - 1}{2} = 4$.

The second box gives the two changes separately: $\\Delta x = b - a$ and $\\Delta y = f(b) - f(a)$.

The third box is the equation of the **secant line**, the straight line through the two points. Its slope is the average rate of change.

A positive rate means $f$ ends higher than it started, a negative rate lower, and $0$ means it ends at the same height.`,
    },
    meaning: {
      title: 'What the average rate of change is',
      content: `The **average rate of change** of $f$ from $a$ to $b$ is the change in the output divided by the change in the input:

$$\\frac{\\Delta y}{\\Delta x} = \\frac{f(b) - f(a)}{b - a}$$

It tells how much $f$ changes per unit of $x$, on average, across the interval. For $f(x) = x^2$ from $1$ to $3$, the output goes up by $8$ while the input goes up by $2$: on average, $4$ units of output for each unit of input.

Geometrically it is the slope of the secant line through $(a,\\ f(a))$ and $(b,\\ f(b))$.`,
    },
    hides: {
      title: 'What the average hides',
      content: `The average looks at the two ends only. Whatever $f$ does in between is not seen.

For $f(x) = \\dfrac{x^3}{3} - x$ from $-2$ to $1$ the rate is exactly $0$: both ends are at height $-\\dfrac{2}{3}$. In between, the function climbs to a peak at $x = -1$ and comes back down. An average of $0$ does not mean nothing happened.

For the same reason, a positive average does not mean the function rises all the way. It means only that it ends higher than it began.`,
    },
    limit: {
      title: 'From average rate to instantaneous rate',
      content: `Keep one end fixed and move the other one towards it. The secant line turns about the fixed point, and its slope settles on a number.

For $f(x) = x^2$ with $a = 1$:

- $b = 2$: rate $3$
- $b = 1.5$: rate $2.5$
- $b = 1.1$: rate $2.1$
- $b = 1.01$: rate $2.01$

The rates close in on $2$. That limit is the **instantaneous rate of change** at $x = 1$, the derivative $f'(1)$, and the secant line becomes the tangent line.

Written with $h = b - a$, the average rate is the **difference quotient** $\\dfrac{f(a + h) - f(a)}{h}$, and the derivative is its limit as $h \\to 0$.`,
    },
    line: {
      title: 'Linear functions have one rate',
      content: `For a straight line $f(x) = mx + c$, the average rate of change is $m$ on every interval:

$$\\frac{(mb + c) - (ma + c)}{b - a} = \\frac{m(b - a)}{b - a} = m$$

That is what makes a line a line. For any other function the rate depends on which interval you choose, and comparing the rates on neighbouring intervals shows where the function is speeding up or slowing down.`,
    },
    uses: {
      title: 'Where it is used',
      content: `Whenever one quantity depends on another, the average rate of change has a name of its own:

- position against time: **average velocity**;
- velocity against time: **average acceleration**;
- cost against number of items: **average cost of each extra item**;
- population against time: **average growth per year**.

If a car's position is $s(t) = t^2$ metres after $t$ seconds, its average velocity between $t = 1$ and $t = 3$ is $\\dfrac{9 - 1}{3 - 1} = 4$ metres per second. The units of the rate are always the units of the output divided by the units of the input.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Subtracting in different orders.** $\\dfrac{f(b) - f(a)}{a - b}$ has the wrong sign. Top and bottom must start from the same end.
- **Dividing the function values instead of subtracting.** The rate is a difference over a difference, not $\\dfrac{f(b)}{f(a)}$.
- **Averaging the two values.** $\\dfrac{f(a) + f(b)}{2}$ is the average height at the ends, a different thing.
- **Forgetting brackets with negative numbers.** $f(-2)$ for $f(x) = x^2$ is $(-2)^2 = 4$, not $-4$.
- **Using the derivative formula.** $f'(a)$ is the rate at one point; the average rate needs two.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To drag the two points along a curve and watch the secant turn into the tangent, open the [Average Rate of Change](!/calculus/visual-tools/average-rate-of-change) visual tool. The theory of the limit of these rates is in the lessons on [derivatives](!/calculus/derivatives).

The rate at a single point is found by the [Derivative Calculator](!/calculus/calculators/derivative-calculator), and the line that touches the curve there by the [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator). The point where the curve's own slope equals the average rate is found by the [Mean Value Theorem Calculator](!/calculus/calculators/mean-value-theorem-calculator).`,
    },
  }

  const seoData = {
    title: 'Average Rate of Change Calculator | Secant Slope with Graph | Learn Math Class',
    description: 'Find the average rate of change of any function over an interval, with every step, the secant line drawn on the graph and its equation. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/average-rate-of-change-calculator',
    name: 'Average Rate of Change Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 56 Q 50 54 70 12" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="32.1" y1="52.5" x2="63.7" y2="52.5" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="63.7" y1="52.5" x2="63.7" y2="23.7" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="24" y1="59.9" x2="72" y2="16.1" stroke="#FAC775" stroke-width="1.5"/><circle cx="32.1" cy="52.5" r="2.6" fill="#FAC775"/><circle cx="63.7" cy="23.7" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type any function and two points and get its average rate of change between them, step by step. The secant line is drawn on the graph and its equation is given.",
    category: 'Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function AverageRateCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="averagerate" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-average-rate-of-change', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'what-the-average-rate-of-change-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$x^2$ from $1$ to $3$: the secant through $(1, 1)$ and $(3, 9)$ has slope $4$.')] },
    { id: 'what-the-average-hides', title: c.hides.title, link: '', content: [c.hides.content, picture('zero', '$\\frac{x^3}{3} - x$ from $-2$ to $1$: a level secant, although the curve rises and falls in between.')] },
    { id: 'from-average-to-instantaneous-rate', title: c.limit.title, link: '', content: [demo('closer'), c.limit.content, picture('closing', 'Secants of $x^2$ from $1$ to $2$ and from $1$ to $1.5$, and the tangent at $1$ (navy) they close in on.')] },
    { id: 'linear-functions', title: c.line.title, link: '', content: [c.line.content, picture('line', 'On the line $2x - 1$ every pair of points gives the rate $2$.')] },
    { id: 'where-it-is-used', title: c.uses.title, link: '', content: [c.uses.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Average Rate of Change Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="averagerate" initial={{ f: 'x^2', a: 1, b: 3 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
