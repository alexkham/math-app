import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'function transformation calculator',
    'transformations of functions calculator',
    'graph transformation calculator',
    'shift a function',
    'stretch and compress a function',
    'reflect a function',
    'translate a graph',
    'a f(b(x - h)) + k',
    'transformed function with graph',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', GRAY = '#64748b', AMBER = '#B45309'
  const base = text => ({ text, color: GRAY, dashed: true, width: 1.5 })
  const pictures = {
    shifts: scenePicture({ expressions: [base('y = x^2'), { text: 'y = (x - 3)^2', color: BLUE }, { text: 'y = x^2 + 2', color: AMBER }], view: { cx: 1.5, cy: 3, ux: 0.02, uy: 0.025 } }, { ...size }),
    vertical: scenePicture({ expressions: [base('y = sin(x)'), { text: 'y = 3 sin(x)', color: BLUE }, { text: 'y = -sin(x)', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.025 } }, { ...size }),
    horizontal: scenePicture({ expressions: [base('y = sin(x)'), { text: 'y = sin(2x)', color: BLUE }], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.012 } }, { ...size }),
    reflect: scenePicture({ expressions: [base('y = sqrt(x)'), { text: 'y = sqrt(-x)', color: BLUE }, { text: 'y = -sqrt(x)', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size }),
    all: scenePicture({ expressions: [base('y = x^2'), { text: 'y = -2(x - 3)^2 + 1', color: BLUE }], view: { cx: 1.5, cy: 0, ux: 0.02, uy: 0.03 } }, { ...size, annotations: [{ type: 'point', x: 3, y: 1, style: 'solid', color: '#06357A', label: '(3, 1)' }] }),
  }

  const instructions = [
    'Type the starting function in the $f(x)$ box, for example $x^2$, $\\sqrt{x}$ or $\\sin(x)$. [Learn more about entering the function](!#transforming-a-function)',
    'Set the four numbers of $g(x) = a \\cdot f\\big(b(x - h)\\big) + k$: **Vertical scale a**, **Horizontal scale b**, **Shift right h** and **Shift up k**. Leave $a = 1$, $b = 1$, $h = 0$, $k = 0$ for the ones you do not need.',
    'Read the formula of the new function under **Transformed function**, with its domain and range below. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: the starting function is grey and dashed, the transformed one is blue. **How it was found** names every move in words.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const A = 'input[aria-label="Vertical scale a"]', B = 'input[aria-label="Horizontal scale b"]'
  const H = 'input[aria-label="Shift right h"]', K = 'input[aria-label="Shift up k"]'
  const demos = {
    find: {
      title: 'Shift, stretch, flip',
      initial: { f: 'x^2', a: 1, b: 1, h: 0, k: 0 },
      script: [
        { say: 'f(x) = x^2, all four numbers neutral.\nThe blue curve is f itself.' },
        { set: field, value: 'x^2' },
        { wait: 2200 },
        { say: 'SET Shift right h = 3\ng(x) = (x − 3)^2\nThe parabola moves 3 to the right.' },
        { set: H, value: '3' },
        { wait: 2800 },
        { say: 'SET Shift up k = 1\ng(x) = (x − 3)^2 + 1\nNow also 1 up. Range: [1, ∞).' },
        { set: K, value: '1' },
        { wait: 2800 },
        { say: 'SET Vertical scale a = -2\nTwice as steep, and upside down.\nRange: (−∞, 1].' },
        { set: A, value: '-2' },
        { wait: 3200 },
      ],
    },
    read: {
      title: 'Changes on the input side',
      initial: { f: 'sin(x)', a: 1, b: 1, h: 0, k: 0 },
      script: [
        { say: 'f(x) = sin(x)\nOne full wave every 2π.' },
        { set: field, value: 'sin(x)' },
        { wait: 2200 },
        { say: 'SET Horizontal scale b = 2\ng(x) = sin(2x)\nSqueezed: a wave every π.' },
        { set: B, value: '2' },
        { wait: 3000 },
        { say: 'SET Vertical scale a = 3\ng(x) = 3 sin(2x)\nThree times as tall: range [−3, 3].' },
        { set: A, value: '3' },
        { wait: 3000 },
        { say: 'TYPE f(x) = sqrt(x), a = 1, b = -1\ng(x) = sqrt(−x): mirrored in the y-axis.\nDomain becomes (−∞, 0].' },
        { set: field, value: 'sqrt(x)' },
        { set: A, value: '1' },
        { set: B, value: '-1' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Transforming a function',
      content: `Type any function in the $f(x)$ box and set four numbers. The calculator builds

$$g(x) = a \\cdot f\\big(b(x - h)\\big) + k,$$

writes its formula, and draws it in blue over the dashed grey graph of $f$.

Each number does one job:

- **Shift right h** moves the graph sideways: right for a positive $h$, left for a negative one.
- **Shift up k** moves it up for a positive $k$, down for a negative one.
- **Vertical scale a** stretches it away from the $x$-axis (or squeezes it, if $|a| < 1$); a negative $a$ also flips it upside down.
- **Horizontal scale b** squeezes it toward the $y$-axis (or stretches it, if $|b| < 1$); a negative $b$ also mirrors it left to right.

The neutral values are $a = 1$, $b = 1$, $h = 0$, $k = 0$. With all four neutral, $g$ is $f$.`,
    },
    read: {
      title: 'Reading the answer',
      content: `**Transformed function** gives the formula of $g$ with your numbers put in and tidied up. For $f(x) = x^2$ with $a = -2$, $h = 3$, $k = 1$ it reads $g(x) = 1 - 2(x - 3)^2$.

**Domain and range of g** gives both sets, domain first.

**How it was found** then says the same thing three ways: the general form with your four numbers, the list of moves in words in the order they are applied, and the domain and range before and after, so you can see what each move did to them.`,
    },
    shifts: {
      title: 'Shifts',
      content: `Adding a number **outside** the function moves the graph vertically: $f(x) + k$ is the graph of $f$ moved up by $k$.

Subtracting a number **inside** moves it horizontally: $f(x - h)$ is the graph of $f$ moved **right** by $h$. The direction surprises people, because of the minus sign. The reason: $g(x) = f(x - h)$ takes at $x$ the value that $f$ took $h$ earlier, so everything happens $h$ later, that is, further right.

For $f(x) = x^2$: $(x - 3)^2$ has its vertex at $x = 3$, and $x^2 + 2$ has its vertex at height $2$. To move left, use a negative $h$: $h = -3$ gives $(x + 3)^2$.`,
    },
    vertical: {
      title: 'Vertical stretches and reflections',
      content: `Multiplying the function by $a$ multiplies every height by $a$.

- $|a| > 1$ stretches the graph away from the $x$-axis: $3\\sin(x)$ runs between $-3$ and $3$.
- $0 < |a| < 1$ squeezes it toward the $x$-axis.
- A negative $a$ also reflects it in the $x$-axis: $-\\sin(x)$ is $\\sin(x)$ turned upside down.

Points on the $x$-axis do not move, since $a \\cdot 0 = 0$: the roots stay where they are.`,
    },
    horizontal: {
      title: 'Horizontal stretches and reflections',
      content: `Multiplying the input by $b$ changes how fast the function runs through its values.

- $|b| > 1$ squeezes the graph toward the $y$-axis by the factor $\\dfrac{1}{|b|}$: $\\sin(2x)$ finishes a wave in $\\pi$ instead of $2\\pi$.
- $0 < |b| < 1$ stretches it away from the $y$-axis.
- A negative $b$ also reflects it in the $y$-axis: $\\sqrt{-x}$ is $\\sqrt{x}$ mirrored to the left.

Again the effect looks backwards: a bigger $b$ makes the graph narrower, because the function reaches each value sooner. Points on the $y$-axis do not move.`,
    },
    order: {
      title: 'The order of the moves',
      content: `In $g(x) = a \\cdot f\\big(b(x - h)\\big) + k$ the moves are applied in this order:

1. horizontal scaling by $b$ (and the mirror, if $b < 0$);
2. the shift right by $h$;
3. vertical scaling by $a$ (and the flip, if $a < 0$);
4. the shift up by $k$.

Horizontal moves and vertical moves do not interfere with each other, but within each direction the order matters. Scaling after a shift also scales the shift.

That is why the form with $b(x - h)$ is used. In $f(2x - 6)$ the shift is not $6$: factor it as $f(2(x - 3))$ to see a squeeze by $\\dfrac{1}{2}$ followed by a shift of $3$ to the right.`,
    },
    sets: {
      title: 'What happens to the domain and the range',
      content: `The input numbers $b$ and $h$ act on the domain; the output numbers $a$ and $k$ act on the range.

- The domain of $g$ is the domain of $f$ divided by $b$, then moved by $h$. $\\sqrt{x}$ has domain $[0,\\ \\infty)$; $\\sqrt{x - 3}$ has $[3,\\ \\infty)$; $\\sqrt{-x}$ has $(-\\infty,\\ 0]$.
- The range of $g$ is the range of $f$ multiplied by $a$, then moved by $k$. $x^2$ has range $[0,\\ \\infty)$; $-2x^2 + 1$ has $(-\\infty,\\ 1]$.

Key points travel the same way. The vertex $(0,\\ 0)$ of $x^2$ goes to $(h,\\ k)$, which is why $a(x - h)^2 + k$ is called the vertex form of a parabola.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Shifting the wrong way.** $f(x - 3)$ moves right, $f(x + 3)$ moves left.
- **Scaling the wrong way.** $f(2x)$ is narrower, not wider.
- **Reading the shift from an unfactored input.** $f(2x - 6)$ is shifted by $3$, not by $6$.
- **Mixing up the two reflections.** $-f(x)$ flips top to bottom (in the $x$-axis); $f(-x)$ flips left to right (in the $y$-axis).
- **Applying a vertical move to the domain.** $a$ and $k$ never change the domain; $b$ and $h$ never change the range.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To move the four numbers with sliders on prepared functions and watch the graph follow, open the [Transformations of Functions](!/functions/visual-tools/transformations) visual tool; the two mirror images have their own tool, [Function Reflections](!/functions/visual-tools/reflections). The theory is in the lesson on [transformations of functions](!/functions/transformations).

A transformation is a composition with lines, which the [Composition of Functions Calculator](!/functions/calculators/composition-of-functions-calculator) shows. Whether a mirror image lands back on the graph is the question of the [Even or Odd Function Calculator](!/functions/calculators/even-odd-function-calculator).`,
    },
  }

  const seoData = {
    title: 'Function Transformation Calculator | Shift, Stretch, Reflect | Learn Math Class',
    description: 'Shift, stretch, squeeze and reflect any function. Set a, b, h and k and get the new formula, its domain and range, and both graphs drawn together. Free.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/function-transformation-calculator',
    name: 'Function Transformation Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="20" y1="8" x2="20" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 10 20 Q 26 80 42 20" fill="none" stroke="#B5D4F4" stroke-width="1.3" stroke-dasharray="2.5,2"/><path d="M 38 12 Q 54 72 70 12" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="28" y1="46" x2="47" y2="40" stroke="#FAC775" stroke-width="1.4"/><polygon points="51,38.8 45.6,37.6 47,42.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type any function, set the stretch, squeeze, shifts and reflections, and get the new formula with its domain and range. The original and the transformed graph are drawn together.",
    category: 'Transformations',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function FunctionTransformationCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="transformation" initial={demos[id].initial} input="text" height={520} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'transforming-a-function', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content, picture('all', '$x^2$ (dashed) and $-2(x - 3)^2 + 1$ (blue): the vertex has moved to $(3,\\ 1)$.')] },
    { id: 'shifts', title: c.shifts.title, link: '', content: [c.shifts.content, picture('shifts', '$x^2$ (dashed), moved right by $3$ (blue) and up by $2$ (amber).')] },
    { id: 'vertical-stretches-and-reflections', title: c.vertical.title, link: '', content: [c.vertical.content, picture('vertical', '$\\sin(x)$ (dashed), $3\\sin(x)$ (blue) and $-\\sin(x)$ (amber).')] },
    { id: 'horizontal-stretches-and-reflections', title: c.horizontal.title, link: '', content: [c.horizontal.content, picture('horizontal', '$\\sin(2x)$ (blue) runs twice as fast as $\\sin(x)$ (dashed).'), picture('reflect', '$\\sqrt{x}$ (dashed), $\\sqrt{-x}$ (blue) and $-\\sqrt{x}$ (amber).')] },
    { id: 'the-order-of-the-moves', title: c.order.title, link: '', content: [c.order.content] },
    { id: 'domain-and-range-after-a-transformation', title: c.sets.title, link: '', content: [c.sets.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Function Transformation Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="transformation" initial={{ f: 'x^2', a: -2, b: 1, h: 3, k: 1 }} calculatorHref="/functions/calculators/graphing-calculator" height={660} />
    </CalculatorPage>
  )
}
