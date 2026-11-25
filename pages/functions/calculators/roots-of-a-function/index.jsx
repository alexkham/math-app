import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'roots of a function',
    'roots calculator',
    'zeros of a function',
    'find roots',
    'x-intercepts',
    'solve f(x) = 0',
    'root finder',
    'polynomial roots',
    'graph roots',
  ]

  const size = { width: 560, height: 300 }
  const root = (x, label) => ({ type: 'point', x, y: 0, style: 'solid', color: '#06357A', ...(label ? { label } : {}) })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2 - x - 2'], view: { cx: 0.5, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [root(-1, 'x = −1'), root(2, 'x = 2')] }),
    crossTouch: scenePicture({ expressions: ['y = (x + 2)(x - 1)^2', { text: 'y = x^2 - 4', color: '#B45309', hidden: true }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [root(-2, 'crosses'), root(1, 'touches')] }),
    degree: scenePicture({ expressions: ['y = x^3 - 4x', { text: 'y = x^3 + 2', color: '#B45309' }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [root(-2), root(0), root(2), root(-Math.cbrt(2))] }),
    breaks: scenePicture({ expressions: ['y = 1/x', { text: 'y = (x - 1)/(x + 1)', color: '#B45309' }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [root(1, 'x = 1')] })
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^3 - 3x$ or $\\sin(x) - \\dfrac{1}{2}$. [Learn more about entering the function](!#finding-the-roots)',
    'Set the range to search in **From a** and **To b**. Only roots between $a$ and $b$ are listed.',
    'Read the roots under **Roots**. They are also marked on the graph, where the curve meets the $x$-axis. [Learn more about reading the answer](!#reading-the-answer)',
    'Change the function or the range and the answer follows at once. Drag or zoom the graph to look around a root.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Find the roots',
      initial: { f: 'x^2 - 4', a: -5, b: 5 },
      script: [
        { say: 'TYPE f(x) = x^2 - 4\nTwo roots: x = −2 and x = 2.\nMarked where the curve meets the x-axis.' },
        { set: field, value: 'x^2 - 4' },
        { wait: 2200 },
        { say: 'TYPE f(x) = x^3 - 3x\nA cubic can have three roots.\n−1.7321, 0 and 1.7321.' },
        { set: field, value: 'x^3 - 3x' },
        { wait: 2400 },
        { say: 'SET From a = 0\nOnly roots from 0 to 5 are listed now.' },
        { set: 'input[aria-label="From a"]', value: '0' },
        { wait: 2400 },
        { say: 'SET From a = −5 again\nAll three roots are back.' },
        { set: 'input[aria-label="From a"]', value: '-5' },
        { wait: 2200 },
      ],
    },
    read: {
      title: 'No roots, touching roots',
      initial: { f: 'x^2 + 1', a: -5, b: 5 },
      script: [
        { say: 'f(x) = x^2 + 1\nThe curve stays above the x-axis.\nNo roots between −5 and 5.' },
        { set: field, value: 'x^2 + 1' },
        { wait: 2400 },
        { say: 'TYPE f(x) = (x - 1)^2\nThe curve only touches the axis.\nx = 1 is still a root.' },
        { set: field, value: '(x - 1)^2' },
        { wait: 2600 },
        { say: 'TYPE f(x) = 1/x\nIt changes sign at x = 0,\nbut jumps there: no root.' },
        { set: field, value: '1/x' },
        { wait: 2600 },
        { say: 'TYPE f(x) = sin(x)\nA wave crosses again and again:\nevery multiple of π in range.' },
        { set: field, value: 'sin(x)' },
        { wait: 2600 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the roots',
      content: `Type the function in the $f(x)$ box and the calculator lists every root it finds between **From a** and **To b**, and marks each one on the graph. The roots are worked out again as you type, so you can change one number in the formula and watch the roots move.

The range matters. A function such as $\\sin(x)$ has infinitely many roots; the calculator reports the ones inside the range you set. If a root you expect is missing, widen the range.`,
    },
    read: {
      title: 'Reading the answer',
      content: `The **Roots** box lists the roots from left to right, each written as $x = \\ldots$ with up to four decimals. Below it, **How it was found** says where the calculator looked and how many roots it found.

Three cases are worth knowing:

- **No roots**: the curve stays on one side of the $x$-axis, as $x^2 + 1$ does. The answer says so.
- **A touching root**: the curve comes down to the axis and goes back up, as $(x - 1)^2$ does at $x = 1$. It is still a root, and it is found.
- **A break is not a root**: $\\dfrac{1}{x}$ is negative left of $0$ and positive right of it, but it never equals $0$; it jumps. The calculator does not list such a point.`,
    },
    meaning: {
      title: 'What a root is',
      content: `A **root** (or **zero**) of a function $f$ is a number $x$ with $f(x) = 0$. On the graph of $y = f(x)$ the roots are the points where the curve meets the $x$-axis, because that is where $y = 0$. They are also called the **$x$-intercepts**.

For $f(x) = x^2 - x - 2$, the roots are $x = -1$ and $x = 2$: indeed $(-1)^2 - (-1) - 2 = 0$ and $2^2 - 2 - 2 = 0$. Factoring shows the same thing, since $x^2 - x - 2 = (x + 1)(x - 2)$, and a product is zero exactly when one of its factors is.

Solving any equation can be turned into finding roots: $g(x) = h(x)$ holds exactly where $g(x) - h(x) = 0$.`,
    },
    method: {
      title: 'How the roots are found',
      content: `The calculator works numerically. It samples the function many times across the range and looks for two kinds of places:

- **A change of sign**: where $f$ goes from negative to positive or back, the curve must cross the axis in between, as long as it does not jump. The crossing is then narrowed down by halving the interval again and again until it is pinned to many decimals.
- **A lowest or highest point at zero**: a curve such as $(x - 1)^2$ touches the axis without changing sign. The calculator also checks the turning points of $f$ and keeps those where the value is zero.

A change of sign across a jump or a vertical asymptote is thrown away, because the value never actually reaches zero there.`,
    },
    polynomials: {
      title: 'Roots of polynomials',
      content: `A polynomial of degree $n$ has at most $n$ real roots. A line has at most one, a parabola at most two, a cubic at most three.

An odd degree guarantees at least one real root, because the two ends of the graph go in opposite directions: $x^3 + 2$ falls to $-\\infty$ on the left and rises to $+\\infty$ on the right, so it must cross the axis once, at $x = -\\sqrt[3]{2} \\approx -1.26$. An even degree can have none at all.

A root found twice, as in $(x - 1)^2$, counts twice: it is a **double root**, and the graph touches the axis there instead of crossing it.`,
    },
    breaks: {
      title: 'Functions with breaks and asymptotes',
      content: `A rational function such as $\\dfrac{x - 1}{x + 1}$ has its roots where the **numerator** is zero and its denominator is not: here $x = 1$. Where the denominator is zero, at $x = -1$, the function is not defined at all, and its graph has a vertical asymptote.

Near an asymptote the values jump from very negative to very positive. That change of sign is not a root, and the calculator does not report one. The same goes for $\\tan(x)$ at $\\dfrac{\\pi}{2}$, or for $\\dfrac{1}{x}$ at $0$.`,
    },
    exact: {
      title: 'Exact and decimal answers',
      content: `The calculator gives decimal answers, rounded to four places: the roots of $x^3 - 3x$ appear as $-1.7321$, $0$ and $1.7321$. The exact values are $-\\sqrt{3}$, $0$ and $\\sqrt{3}$; the decimals agree with them to the places shown.

A root that is a whole number is shown as one, so the roots of $x^2 - 4$ come out as $-2$ and $2$; the roots of $\\sin(x)$ come out as $0$, $3.1416$, $6.2832$, which are $0$, $\\pi$ and $2\\pi$. To get an exact form for other roots, factor the function or use the quadratic formula, then compare with the decimals here.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading the $y$-intercept as a root.** The $y$-intercept is $f(0)$, where the curve meets the $y$-axis. A root is where it meets the $x$-axis.
- **Counting an asymptote as a root.** A sign change across a break is not a zero.
- **Missing roots outside the range.** Only roots between $a$ and $b$ are listed; a cubic may hide a root just past the edge.
- **Forgetting touching roots.** $x^2 - 2x + 1 = (x - 1)^2$ has a root at $x = 1$ even though the curve never crosses the axis.
- **Dividing by $x$ when solving.** Solving $x^3 = x$ by dividing both sides by $x$ loses the root $x = 0$; writing it as $x^3 - x = 0$ keeps all three.`,
    },
    next: {
      title: 'Related tools',
      content: `To see the roots together with the rest of a function's behaviour — its domain, highest and lowest points, symmetry and derivative — open it in the [Function Explorer](!/functions/visual-tools/function-explorer). To draw several functions at once, or roots of equations in $x$ and $y$, use the [Graphing Calculator](!/functions/calculators/graphing-calculator).`,
    },
  }

  const seoData = {
    title: 'Roots of a Function Calculator | Find Zeros and x-Intercepts | Learn Math Class',
    description: 'Find the roots of any function between two numbers, with every root marked on the graph and a short account of how they were found. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/roots-of-a-function',
    name: 'Roots of a Function Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="11" y1="8" x2="11" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 64 Q 22 4 34 40 Q 44 70 54 40 Q 60 22 70 10" fill="none" stroke="#85B7EB" stroke-width="1.9"/><circle cx="17.1" cy="40" r="2.6" fill="#FAC775"/><circle cx="34" cy="40" r="2.6" fill="#FAC775"/><circle cx="54" cy="40" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type any function and two numbers and get every root between them, each marked on the graph where the curve meets the x-axis, with a short account of how the roots were found.",
    category: 'Roots and Zeros',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function RootsOfAFunctionPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="roots" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-roots', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-a-root-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'The roots of $x^2 - x - 2$: where the curve meets the $x$-axis.')] },
    { id: 'how-the-roots-are-found', title: c.method.title, link: '', content: [c.method.content, picture('crossTouch', '$(x + 2)(x - 1)^2$ crosses the axis at $-2$ and touches it at $1$.')] },
    { id: 'roots-of-polynomials', title: c.polynomials.title, link: '', content: [c.polynomials.content, picture('degree', '$x^3 - 4x$ has three roots; $x^3 + 2$ has one.')] },
    { id: 'functions-with-breaks-and-asymptotes', title: c.breaks.title, link: '', content: [c.breaks.content, picture('breaks', '$\\frac{1}{x}$ has no root; $\\frac{x - 1}{x + 1}$ has one, at $x = 1$.')] },
    { id: 'exact-and-decimal-answers', title: c.exact.title, link: '', content: [c.exact.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Roots of a Function Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="roots" initial={{ f: 'x^3 - 3x', a: -5, b: 5 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
