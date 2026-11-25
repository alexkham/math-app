import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'range calculator',
    'range of a function calculator',
    'find the range of a function',
    'range in interval notation',
    'range of a quadratic function',
    'range of a rational function',
    'range of an exponential function',
    'function range finder',
    'range with graph',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', GRAY = '#94a3b8'
  const stretch = (from, to, openFrom, openTo) => ({ type: 'axisY', from, to, openFrom: !!openFrom, openTo: !!openTo, color: BLUE })
  const level = y => ({ type: 'hline', y, dashed: true, color: GRAY, width: 1 })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2 - 4'], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.025 } }, { ...size, annotations: [stretch(-4, 100, false, false), { type: 'point', x: 0, y: -4, style: 'solid', color: '#06357A', label: 'lowest point' }] }),
    approach: scenePicture({ expressions: ['y = e^x'], view: { cx: 0, cy: 1.5, ux: 0.02, uy: 0.015 } }, { ...size, annotations: [stretch(0, 100, true, false), level(0)] }),
    bounded: scenePicture({ expressions: ['y = sin(x)'], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.012 } }, { ...size, annotations: [stretch(-1, 1, false, false), level(1), level(-1)] }),
    missing: scenePicture({ expressions: ['y = (x + 1)/(x - 1)'], view: { cx: 1, cy: 1, ux: 0.025, uy: 0.025 } }, { ...size, annotations: [stretch(-100, 1, false, true), stretch(1, 100, true, false), level(1)] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^2 - 4$, $e^x$ or $\\dfrac{1}{x - 2}$. [Learn more about entering the function](!#finding-the-range)',
    'Read the range under **Range**, written in interval notation. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: the blue stretch along the $y$-axis is the range. A filled end is a value the function reaches, a hollow end is a value it only approaches.',
    'Read **How it was found** for the highest and lowest points and the levels the graph settles at.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Find the range',
      initial: { f: 'x^2 - 4' },
      script: [
        { say: 'f(x) = x^2 - 4\nLowest point: f(0) = −4.\nRange: [−4, ∞), blue on the y-axis.' },
        { set: field, value: 'x^2 - 4' },
        { wait: 2600 },
        { say: 'TYPE f(x) = sin(x)\nNever below −1, never above 1.\nRange: [−1, 1].' },
        { set: field, value: 'sin(x)' },
        { wait: 2600 },
        { say: 'TYPE f(x) = x^3\nRuns off both up and down.\nRange: all real numbers.' },
        { set: field, value: 'x^3' },
        { wait: 2400 },
        { say: 'TYPE f(x) = sqrt(x)\nStarts at 0 and keeps rising.\nRange: [0, ∞).' },
        { set: field, value: 'sqrt(x)' },
        { wait: 2400 },
      ],
    },
    read: {
      title: 'Values approached but never reached',
      initial: { f: 'e^x' },
      script: [
        { say: 'f(x) = e^x\nGets close to 0 on the left,\nnever reaches it: (0, ∞).' },
        { set: field, value: 'e^x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 1/(x^2 + 1)\nHighest value 1, at x = 0.\nSettles toward 0: (0, 1].' },
        { set: field, value: '1/(x^2 + 1)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = (x + 1)/(x - 1)\nEvery value except y = 1,\nthe level it settles at.' },
        { set: field, value: '(x + 1)/(x - 1)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 2^x + 3\nThe floor moves up with the +3.\nRange: (3, ∞).' },
        { set: field, value: '2^x + 3' },
        { wait: 2600 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the range',
      content: `Type the function in the $f(x)$ box. The calculator works out the range as you type, writes it under **Range**, and paints it in blue along the $y$-axis of the graph.

You can use powers ($x^2$), roots (sqrt(x), cbrt(x)), fractions with a slash, $\\ln$, $\\log$, $e^x$, the trigonometric functions and $|x|$ as abs(x).

The range follows every change in the formula. Add a constant and watch the blue stretch slide up; multiply by $-1$ and watch it flip.`,
    },
    read: {
      title: 'Reading the answer',
      content: `The **Range** box gives the set of outputs in interval notation:

- $[-4,\\ \\infty)$ means every value from $-4$ up, with $-4$ itself reached.
- $(0,\\ \\infty)$ means every positive value; $0$ is approached but never reached.
- $[-1,\\ 1]$ means every value between $-1$ and $1$, both ends reached.
- $\\mathbb{R} \\setminus \\{1\\}$ means every real number except $1$.

On the graph the same set is the blue stretch on the $y$-axis. A **filled** end is a value the function takes at some $x$. A **hollow** end is a level the graph comes ever closer to without touching; a dashed grey line is drawn at that level.

**How it was found** lists the turning points of the graph with their heights and the levels the graph settles at far to the left and right.`,
    },
    meaning: {
      title: 'What the range of a function is',
      content: `The **range** of a function is the set of all values it actually gives: every number $y$ for which $f(x) = y$ has at least one solution $x$ in the domain.

For $f(x) = x^2 - 4$, a square is never negative, so $f(x) \\geq -4$, and every number from $-4$ up is reached: $y = 5$ comes from $x = 3$, $y = -4$ from $x = 0$. The range is $[-4,\\ \\infty)$. A number such as $-5$ is not in it, because $x^2 - 4 = -5$ would need $x^2 = -1$.

On a graph, the range is the shadow of the curve on the $y$-axis: the heights the curve occupies.`,
    },
    method: {
      title: 'How a range is found',
      content: `There is no single recipe, but the range of a function that is drawn without lifting the pen is settled by a few things:

- **Turning points.** A lowest point gives the bottom of the range and a highest point gives the top, if the graph does not go beyond them elsewhere. For a parabola $a(x - h)^2 + k$ the vertex height $k$ is the end of the range.
- **End behaviour.** If the graph climbs without bound, the range has no top; if it falls without bound, no bottom.
- **Levels approached.** If the graph settles toward a height it never touches, as $e^x$ settles toward $0$, that height is a hollow end.
- **Breaks.** Each unbroken piece of the graph gives an interval of values; the range is all of them together.

The calculator reads these from the function numerically and puts the pieces together.`,
    },
    approach: {
      title: 'Reached or only approached',
      content: `The difference between a square bracket and a round one is whether the end value is actually taken.

$\\dfrac{1}{x^2 + 1}$ equals $1$ at $x = 0$, so $1$ is in the range. As $x$ grows, the fraction shrinks toward $0$ but stays positive, so $0$ is not. The range is $(0,\\ 1]$.

$e^x$ is positive for every $x$ and can be made as small as you like by going far left, yet it never equals $0$. Its range is $(0,\\ \\infty)$.

To test a value by hand, solve $f(x) = y$ for it. If there is a solution in the domain, the value is reached.`,
    },
    rational: {
      title: 'A single value left out',
      content: `A fraction of two lines, such as $f(x) = \\dfrac{x + 1}{x - 1}$, reaches every value except one. Setting $\\dfrac{x + 1}{x - 1} = y$ and solving gives $x = \\dfrac{y + 1}{y - 1}$, which works for every $y$ except $y = 1$.

That missing value is the height of the horizontal asymptote: the graph settles toward $y = 1$ on both sides and never crosses it. The calculator writes the range as $\\mathbb{R} \\setminus \\{1\\}$ and leaves a hollow gap at $1$ on the $y$-axis.

For $\\dfrac{1}{x - 2}$ the value left out is $0$, for the same reason: a fraction with numerator $1$ is never zero.`,
    },
    families: {
      title: 'Ranges of the common functions',
      content: `- Lines $mx + c$ with $m \\neq 0$, and odd powers such as $x^3$: $\\mathbb{R}$.
- Parabolas $a(x - h)^2 + k$: $[k,\\ \\infty)$ if $a > 0$, $(-\\infty,\\ k]$ if $a < 0$.
- $\\sqrt{x}$ and $|x|$: $[0,\\ \\infty)$.
- $e^x$ and every $b^x$: $(0,\\ \\infty)$.
- $\\ln(x)$: $\\mathbb{R}$.
- $\\sin(x)$ and $\\cos(x)$: $[-1,\\ 1]$. $\\tan(x)$: $\\mathbb{R}$.
- $\\dfrac{1}{x}$: $\\mathbb{R} \\setminus \\{0\\}$.

Shifting up by $k$ adds $k$ to every end of the range; multiplying by $a$ multiplies every end by $a$ (and swaps them if $a$ is negative). Shifting or stretching sideways does not change the range at all.`,
    },
    limits: {
      title: 'What the calculator checks',
      content: `The calculator studies the function numerically for $x$ between $-10$ and $10$ and looks at where the graph is heading beyond that. A turning point further out than $10$ is not seen.

Ends of the range that are whole numbers, simple fractions or simple multiples of $\\pi$ are written exactly; others are decimals.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading the range off the $x$-axis.** The range is a set of outputs; it lives on the $y$-axis.
- **Including a level that is only approached.** $e^x$ is never $0$; $\\dfrac{1}{x}$ is never $0$.
- **Forgetting the vertex.** The range of $x^2 - 4x + 3$ is not $[3,\\ \\infty)$: the lowest point is at $x = 2$, where the value is $-1$.
- **Assuming a fraction reaches everything.** $\\dfrac{x + 1}{x - 1}$ never equals $1$.
- **Using the domain's shape.** A function with a small domain can have a large range: $\\ln(x)$ accepts only $x > 0$ but reaches every real number.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To watch a range move as a function is shifted and stretched, on prepared examples, open the [Range of a Function](!/functions/visual-tools/range) visual tool. The theory is in the lesson on the [range of a function](!/functions/range).

The inputs are the subject of the [Domain Calculator](!/functions/calculators/domain-calculator), and the levels a graph settles at are found by the [Asymptote Calculator](!/functions/calculators/asymptote-calculator). For the range together with everything else about one function, use the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
  }

  const seoData = {
    title: 'Range Calculator | Range of a Function with Graph | Learn Math Class',
    description: 'Find the range of any function in interval notation, with the range marked on the graph and the highest points, lowest points and limiting levels explained. Free.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/range-calculator',
    name: 'Range Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="18" y1="8" x2="18" y2="68" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 28 12 Q 48 84 68 12" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="18" y1="48" x2="48" y2="48" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="18" y1="48" x2="18" y2="13" stroke="#97C459" stroke-width="3"/><polygon points="18,7 14.4,14 21.6,14" fill="#97C459"/><circle cx="18" cy="48" r="3" fill="#97C459"/></svg>`,
    hubDescription: "Type any function and get its range in interval notation. The range is marked on the y-axis of the graph, with the highest and lowest points and the levels the function only approaches.",
    category: 'Function Properties',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function RangeCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="range" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-range', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-the-range-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'The range of $x^2 - 4$ is $[-4,\\ \\infty)$: the blue stretch of the $y$-axis.')] },
    { id: 'how-a-range-is-found', title: c.method.title, link: '', content: [c.method.content, picture('bounded', '$\\sin(x)$ stays between its low points at $-1$ and its high points at $1$.')] },
    { id: 'reached-or-only-approached', title: c.approach.title, link: '', content: [c.approach.content, picture('approach', '$e^x$ comes close to $0$ but never reaches it: the end at $0$ is hollow.')] },
    { id: 'a-single-value-left-out', title: c.rational.title, link: '', content: [c.rational.content, picture('missing', '$\\frac{x + 1}{x - 1}$ takes every value except $1$.')] },
    { id: 'ranges-of-common-functions', title: c.families.title, link: '', content: [c.families.content] },
    { id: 'what-the-calculator-checks', title: c.limits.title, link: '', content: [c.limits.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Range Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="range" initial={{ f: 'x^2 - 4' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
