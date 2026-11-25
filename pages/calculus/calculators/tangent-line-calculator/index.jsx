import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'tangent line calculator',
    'equation of the tangent line',
    'tangent line at a point',
    'slope of the tangent',
    'point slope form',
    'tangent line with graph',
    'normal line',
    'linear approximation',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A'
  const pt = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, ...(label ? { label } : {}) })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2/2', { text: 'y = 2 + 2(x - 2)', color: AMBER }], view: { cx: 1.5, cy: 1.5, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [pt(2, 2, '(2, 2)')] }),
    flat: scenePicture({ expressions: ['y = x^3/4 - 1.5x', { text: 'y = sqrt(2)', color: AMBER }, { text: 'y = -sqrt(2)', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [pt(-Math.SQRT2, Math.SQRT2), pt(Math.SQRT2, -Math.SQRT2)] }),
    crossing: scenePicture({ expressions: ['y = x^3', { text: 'y = 0', color: AMBER }, { text: 'y = 3(x - 1) + 1', color: AMBER, dashed: true }], view: { cx: 0, cy: 0, ux: 0.012, uy: 0.012 } }, { ...size, annotations: [pt(0, 0, 'crosses here'), pt(1, 1)] }),
    approx: scenePicture({ expressions: ['y = sqrt(x)', { text: 'y = 2 + (x - 4)/4', color: AMBER }], view: { cx: 4, cy: 2, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [pt(4, 2, '(4, 2)')] })
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $\\dfrac{x^2}{2}$ or $\\sin(x)$. [Learn more about finding the tangent line](!#finding-the-tangent-line)',
    'Type the point in **At x₀**. The tangent line touches the curve at $(x_0, f(x_0))$.',
    'Read the equation $y = mx + c$ under **Tangent line**, and the point of contact. **How it was found** shows the point, the slope and the point-slope form. [Learn more about choosing the point](!#choosing-the-point)',
    'The line is drawn on the graph in amber; drag or zoom to look closely at the point where it touches.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const at = 'input[aria-label="At x₀"]'
  const demos = {
    find: {
      title: 'Find a tangent line',
      initial: { f: 'x^2/2', x0: 1 },
      script: [
        { say: 'f(x) = x²/2, x₀ = 1\nThe point is (1, 0.5), the slope is 1.\nTangent: y = x − 0.5.' },
        { set: field, value: 'x^2/2' },
        { wait: 2600 },
        { say: 'SET x₀ = 2\nPoint (2, 2), slope 2.\nTangent: y = 2x − 2.' },
        { set: at, value: '2' },
        { wait: 2600 },
        { say: 'SET x₀ = −1\nThe curve falls here:\nthe slope is −1.' },
        { set: at, value: '-1' },
        { wait: 2600 },
        { say: 'SET x₀ = 0\nThe bottom of the curve:\na horizontal tangent, y = 0.' },
        { set: at, value: '0' },
        { wait: 2600 },
      ],
    },
    point: {
      title: 'Different functions, different points',
      initial: { f: 'sin(x)', x0: 0 },
      script: [
        { say: 'f(x) = sin(x), x₀ = 0\nThe tangent is y = x:\nnear 0, sin x is almost x.' },
        { set: field, value: 'sin(x)' },
        { wait: 2600 },
        { say: 'SET x₀ = 1.5708 (π/2)\nThe top of the wave:\na horizontal tangent, y = 1.' },
        { set: at, value: '1.5708' },
        { wait: 2600 },
        { say: 'TYPE f(x) = x^3, SET x₀ = 1\nSlope 3: y = 3x − 2.\nThe line meets the curve again at x = −2.' },
        { set: field, value: 'x^3' },
        { set: at, value: '1' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sqrt(x), SET x₀ = −1\nThe square root is not defined there:\nno tangent line.' },
        { set: field, value: 'sqrt(x)' },
        { set: at, value: '-1' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the tangent line',
      content: `Type a function of $x$ and a point $x_0$. The calculator finds the point of contact $(x_0, f(x_0))$, the slope $m = f'(x_0)$, and the equation of the tangent line in the form $y = mx + c$. The line is drawn on the graph so you can see it touch the curve.

Change the function or the point and everything follows at once. **How it was found** lists the three steps: the point, the slope from the derivative, and the line through the point with that slope.`,
    },
    point: {
      title: 'Choosing the point',
      content: `Any $x_0$ where $f$ is defined and smooth gives a tangent line. A few points are worth trying:

- At a **top or bottom** of the curve the tangent is horizontal: its slope is $0$.
- Where the curve is **steepest**, the tangent is steepest too.
- At $x_0 = 0$ for $\\sin(x)$ the tangent is $y = x$, which is why $\\sin x \\approx x$ for small $x$.

If $f$ is not defined at $x_0$, or has no slope there, the calculator says so instead of drawing a line.`,
    },
    meaning: {
      title: 'What a tangent line is',
      content: `The tangent line to a curve at a point is the straight line that **touches** the curve there and has the **same direction** as the curve at that point. Zoom in far enough on a smooth curve and it looks straight; the tangent line is that straight line.

Its slope is the derivative at the point: $m = f'(x_0)$. For $f(x) = \\frac{x^2}{2}$ at $x_0 = 2$: the point is $(2, 2)$, the derivative $f'(x) = x$ gives slope $2$, and the tangent line is $y = 2x - 2$.`,
    },
    equation: {
      title: 'The equation step by step',
      content: `The tangent line through $(x_0, y_0)$ with slope $m$ is written most easily in **point-slope form**:

$$y - y_0 = m\\,(x - x_0).$$

For $f(x) = x^3 - 2x$ at $x_0 = 1$:

- The point: $y_0 = f(1) = 1 - 2 = -1$, so the point is $(1, -1)$.
- The slope: $f'(x) = 3x^2 - 2$, so $m = f'(1) = 1$.
- The line: $y - (-1) = 1\\cdot(x - 1)$, that is $y = x - 2$.

Type the same function and point into the calculator to check each number.`,
    },
    flat: {
      title: 'Horizontal tangents',
      content: `Where $f'(x_0) = 0$ the tangent line is horizontal: $y = f(x_0)$. That happens at the tops and bottoms of a smooth curve, and finding the horizontal tangents is the first step in finding a function's highest and lowest points.

For $f(x) = \\frac{x^3}{4} - 1.5x$, the derivative $\\frac{3x^2}{4} - 1.5$ is zero at $x = \\pm\\sqrt{2}$, so the curve has horizontal tangents at those two points, the local top and the local bottom.`,
    },
    crossing: {
      title: 'A tangent can cross the curve',
      content: `"Touching" does not mean the line stays on one side. At an inflection point, where the curve changes the way it bends, the tangent line passes **through** the curve: $y = x^3$ at $x = 0$ has the tangent $y = 0$, and the curve crosses it.

A tangent line can also meet the curve again elsewhere. The tangent to $y = x^3$ at $x = 1$ is $y = 3x - 2$, which meets the curve a second time at $x = -2$. What makes it a tangent is what happens **at the point**, not far away.`,
    },
    approx: {
      title: 'The tangent line as an approximation',
      content: `Near the point of contact, the tangent line stays close to the curve, so it can stand in for the function: this is **linear approximation**,

$$f(x) \\approx f(x_0) + f'(x_0)(x - x_0).$$

For $\\sqrt{x}$ at $x_0 = 4$: $f(4) = 2$ and $f'(4) = \\frac{1}{4}$, so $\\sqrt{x} \\approx 2 + \\frac{x - 4}{4}$. At $x = 4.2$ that gives $2.05$, while $\\sqrt{4.2} = 2.0494\\ldots$ — very close. The further from $x_0$, the larger the gap between the line and the curve.`,
    },
    normal: {
      title: 'The normal line',
      content: `The **normal line** at a point is perpendicular to the tangent line there. If the tangent has slope $m \\ne 0$, the normal has slope $-\\frac{1}{m}$:

$$y - y_0 = -\\frac{1}{m}(x - x_0).$$

For $\\frac{x^2}{2}$ at $(2, 2)$ the tangent has slope $2$, so the normal has slope $-\\frac{1}{2}$: $y = -\\frac{x}{2} + 3$. At a horizontal tangent the normal is the vertical line $x = x_0$.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Using $f'(x)$ instead of $f'(x_0)$.** The slope of the tangent is a number, the derivative's value at the point, not the derivative formula.
- **Forgetting the point.** $y = m x$ passes through the origin; the tangent must pass through $(x_0, f(x_0))$.
- **Sign errors in point-slope form.** $y - y_0 = m(x - x_0)$; with $x_0 = -1$ that is $x + 1$, not $x - 1$.
- **Expecting a tangent at a corner.** $|x|$ has no tangent line at $0$.`,
    },
    next: {
      title: 'Related tools',
      content: `To see the derivative of the whole function, not just its value at one point, use the [Derivative Calculator](!/calculus/calculators/derivative-calculator). To watch a secant line turn into the tangent, see the [Tangent Line visualizer](!/functions/visual-tools/tangent-line). For several curves and lines at once, use the [Graphing Calculator](!/functions/calculators/graphing-calculator).`,
    },
  }

  const seoData = {
    title: 'Tangent Line Calculator | Equation of the Tangent at a Point | Learn Math Class',
    description: 'Find the equation of the tangent line to any function at a point, with the slope, the point of contact and the line drawn on the graph. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/tangent-line-calculator',
    name: 'Tangent Line Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 56 Q 44 54 68 10" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="28" y1="58.9" x2="68" y2="17.7" stroke="#FAC775" stroke-width="1.5"/><circle cx="47.8" cy="38.5" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type any function and a point and get the equation of the tangent line there, with the slope and the point of contact. The line is drawn on the graph next to the curve.",
    category: 'Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function TangentLineCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="tangent" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-tangent-line', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'choosing-the-point', title: c.point.title, link: '', content: [demo('point'), c.point.content] },
    { id: 'what-a-tangent-line-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'The tangent to $y = \\frac{x^2}{2}$ at $(2, 2)$: $y = 2x - 2$.')] },
    { id: 'the-equation-step-by-step', title: c.equation.title, link: '', content: [c.equation.content] },
    { id: 'horizontal-tangents', title: c.flat.title, link: '', content: [c.flat.content, picture('flat', 'Horizontal tangents at the top and bottom of $\\frac{x^3}{4} - 1.5x$.')] },
    { id: 'a-tangent-can-cross-the-curve', title: c.crossing.title, link: '', content: [c.crossing.content, picture('crossing', '$y = x^3$: the tangent at $0$ crosses the curve; the tangent at $1$ meets it again at $-2$.')] },
    { id: 'the-tangent-line-as-an-approximation', title: c.approx.title, link: '', content: [c.approx.content, picture('approx', '$\\sqrt{x}$ and its tangent at $x = 4$ stay close near the point.')] },
    { id: 'the-normal-line', title: c.normal.title, link: '', content: [c.normal.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Tangent Line Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="tangent" initial={{ f: 'x^2/2', x0: 2 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
