import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'even or odd function calculator',
    'even odd function calculator',
    'is the function even or odd',
    'function symmetry calculator',
    'even function',
    'odd function',
    'symmetry about the y-axis',
    'symmetry about the origin',
    'f(-x) calculator',
  ]

  const size = { width: 560, height: 300 }
  const NAVY = '#06357A', AMBER = '#B45309'
  const dot = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, ...(label ? { label } : {}) })
  const pictures = {
    even: scenePicture({ expressions: ['y = x^2 - 2'], view: { cx: 0, cy: 1, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [dot(-2, 2, '(−2, 2)'), dot(2, 2, '(2, 2)')] }),
    odd: scenePicture({ expressions: ['y = x^3 - x'], view: { cx: 0, cy: 0, ux: 0.012, uy: 0.012 } }, { ...size, annotations: [dot(1.5, 1.875, '(1.5, 1.875)'), dot(-1.5, -1.875, '(−1.5, −1.875)')] }),
    neither: scenePicture({ expressions: ['y = x^2 + x', { text: 'y = (-x)^2 + (-x)', color: AMBER, dashed: true }], view: { cx: 0, cy: 1.5, ux: 0.015, uy: 0.015 } }, { ...size }),
    waves: scenePicture({ expressions: ['y = cos(x)', { text: 'y = sin(x)', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.025, uy: 0.012 } }, { ...size }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^4 - 2x^2$, $x^3 - x$ or $x\\cos(x)$. [Learn more about entering the function](!#testing-a-function)',
    'Read the verdict under **Symmetry**: even, odd, or neither. A function that repeats also gets its **Period**. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph. The dashed amber curve is $f(-x)$, the mirror image in the $y$-axis; the dashed teal curve is $-f(-x)$, the half turn about the origin. The one that lies on the blue graph tells you the symmetry.',
    'Read **How it was found** for $f(-x)$ written out and a check with numbers.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Even, odd or neither',
      initial: { f: 'x^4 - 2x^2' },
      script: [
        { say: 'f(x) = x^4 - 2x^2\nOnly even powers: f(−x) = f(x).\nEven. Amber lies on blue.' },
        { set: field, value: 'x^4 - 2x^2' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^3 - x\nOnly odd powers: f(−x) = −f(x).\nOdd. Teal lies on blue.' },
        { set: field, value: 'x^3 - x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^2 + x\nAn even power and an odd one.\nNeither: both dashed curves differ.' },
        { set: field, value: 'x^2 + x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = e^x\nf(1) ≈ 2.72, f(−1) ≈ 0.37.\nNeither even nor odd.' },
        { set: field, value: 'e^x' },
        { wait: 2600 },
      ],
    },
    read: {
      title: 'Beyond polynomials',
      initial: { f: 'cos(x)' },
      script: [
        { say: 'f(x) = cos(x)\nEven, and it repeats:\nperiod 2π.' },
        { set: field, value: 'cos(x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x*cos(x)\nOdd times even is odd.\nThe verdict: odd.' },
        { set: field, value: 'x*cos(x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 1/x\nf(−x) = −1/x = −f(x).\nOdd, even with a break at 0.' },
        { set: field, value: '1/x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sqrt(x)\nNo values left of 0 at all,\nso it cannot be even or odd.' },
        { set: field, value: 'sqrt(x)' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Testing a function',
      content: `Type the function in the $f(x)$ box. The calculator replaces $x$ with $-x$, compares the result with $f(x)$ and with $-f(x)$, and gives the verdict under **Symmetry**.

Next to the blue graph of $f$ it draws two dashed curves: $f(-x)$ in amber and $-f(-x)$ in teal. If the function is even, the amber curve lies exactly on the blue one. If it is odd, the teal curve does. If neither does, the function is neither even nor odd, and you can see where the curves part.

The verdict follows every change. Add a constant to an odd function and watch it stop being odd.`,
    },
    read: {
      title: 'Reading the answer',
      content: `The **Symmetry** box says one of three things:

- **Even**: $f(-x) = f(x)$ for every $x$. The graph is its own mirror image in the $y$-axis.
- **Odd**: $f(-x) = -f(x)$ for every $x$. A half turn about the origin puts the graph back on itself.
- **Neither even nor odd**: neither equation holds for every $x$.

If the function repeats, a **Period** box gives the length after which it does: $2\\pi$ for $\\sin(x)$, $\\pi$ for $\\tan(x)$.

**How it was found** shows $f(-x)$ with $-x$ put in place of every $x$, and then a check with numbers: the values of $f$ at $1$ and $-1$, and at $2$ and $-2$. Equal pairs point to an even function; pairs with opposite signs point to an odd one.`,
    },
    even: {
      title: 'Even functions',
      content: `A function is **even** when $f(-x) = f(x)$ for every $x$ in its domain: opposite inputs give the same output.

For $f(x) = x^2 - 2$: $f(-x) = (-x)^2 - 2 = x^2 - 2 = f(x)$. So the points $(2,\\ 2)$ and $(-2,\\ 2)$ are both on the graph, and in general every point has a partner at the same height on the other side of the $y$-axis. The graph is symmetric about the $y$-axis.

Examples: $x^2$, $x^4$, $|x|$, $\\cos(x)$, any constant, and any polynomial with even powers only.`,
    },
    odd: {
      title: 'Odd functions',
      content: `A function is **odd** when $f(-x) = -f(x)$ for every $x$ in its domain: opposite inputs give opposite outputs.

For $f(x) = x^3 - x$: $f(-x) = (-x)^3 - (-x) = -x^3 + x = -(x^3 - x) = -f(x)$. Every point $(x,\\ y)$ on the graph has a partner $(-x,\\ -y)$, straight across the origin. The graph is symmetric about the origin.

If an odd function is defined at $0$, then $f(0) = -f(0)$, so $f(0) = 0$: its graph passes through the origin.

Examples: $x$, $x^3$, $\\dfrac{1}{x}$, $\\sin(x)$, $\\tan(x)$, and any polynomial with odd powers only.`,
    },
    neither: {
      title: 'Most functions are neither',
      content: `Being even or odd is special. $f(x) = x^2 + x$ gives $f(-x) = x^2 - x$, which is neither $x^2 + x$ nor $-x^2 - x$. One check with numbers is enough to rule both out: $f(1) = 2$ and $f(-1) = 0$ are neither equal nor opposite.

Other examples: $e^x$, $\\ln(x)$, $\\sqrt{x}$, $x^3 + 1$.

A function whose domain is not symmetric about $0$ cannot be even or odd. $\\sqrt{x}$ has no value at any negative number, so $f(-x)$ cannot be compared with anything.

Only one function is both even and odd: the constant $0$.`,
    },
    algebra: {
      title: 'The test by hand',
      content: `To test a function by hand:

1. Write $f(-x)$ by replacing every $x$ with $(-x)$, keeping the brackets.
2. Simplify. Even powers swallow the sign, $(-x)^2 = x^2$; odd powers keep it, $(-x)^3 = -x^3$.
3. Compare. If you get $f(x)$ back, the function is even. If you get $-f(x)$, it is odd. Otherwise it is neither.

For a polynomial this comes down to its powers: only even powers (a constant counts as $x^0$) make it even, only odd powers make it odd, a mixture makes it neither.

Useful facts for products and sums: even times even is even, odd times odd is even, even times odd is odd. A sum of two even functions is even, of two odd functions is odd.`,
    },
    waves: {
      title: 'Symmetry of the trigonometric functions',
      content: `$\\cos(x)$ is even: $\\cos(-x) = \\cos(x)$. $\\sin(x)$ and $\\tan(x)$ are odd: $\\sin(-x) = -\\sin(x)$ and $\\tan(-x) = -\\tan(x)$.

Combinations follow the product rules. $x\\cos(x)$ is odd (odd times even), $x\\sin(x)$ is even (odd times odd), and $\\sin(x) + \\cos(x)$ is neither.

A shift usually destroys the symmetry: $\\sin(x)$ is odd, but $\\sin(x) + 1$ is neither, because its graph no longer passes through the origin.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Dropping the brackets.** $(-x)^2$ is $x^2$, but $-x^2$ is not. Always substitute $(-x)$ with brackets.
- **Deciding by the highest power only.** $x^3 + x^2$ has an odd leading power and is still neither.
- **Thinking a function must be one or the other.** Most functions are neither.
- **Checking a single pair of numbers.** One pair can rule a symmetry out but cannot prove it; the equation must hold for every $x$.
- **Confusing odd with "symmetric about the $x$-axis".** A graph of a function cannot be symmetric about the $x$-axis (unless it is $y = 0$); odd means symmetric about the origin.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To see the mirror image and the half turn drawn step by step on prepared examples, open the [Function Symmetry](!/functions/visual-tools/symmetry) visual tool. Even and odd functions are covered with the other [properties of functions](!/functions/properties).

The mirror images themselves are transformations; build any of them with the [Function Transformation Calculator](!/functions/calculators/function-transformation-calculator). For the symmetry together with everything else about one function, use the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
  }

  const seoData = {
    title: 'Even or Odd Function Calculator | Symmetry with Graph | Learn Math Class',
    description: 'Check whether any function is even, odd or neither. The calculator works out f(-x), tests it with numbers and draws both mirror images on the graph. Free.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/even-odd-function-calculator',
    name: 'Even or Odd Function Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="58" x2="74" y2="58" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="68" stroke="#FAC775" stroke-width="1" stroke-dasharray="2.5,2"/><path d="M 14 14 Q 40 98 66 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="22" y1="36" x2="58" y2="36" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><circle cx="22" cy="36" r="2.6" fill="#FAC775"/><circle cx="58" cy="36" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type any function and find out whether it is even, odd or neither. The calculator works out f(-x), checks it with numbers and draws both mirror images on the graph.",
    category: 'Function Properties',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function EvenOddFunctionCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="symmetry" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'testing-a-function', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'even-functions', title: c.even.title, link: '', content: [c.even.content, picture('even', '$x^2 - 2$ is even: $(-2,\\ 2)$ and $(2,\\ 2)$ are at the same height.')] },
    { id: 'odd-functions', title: c.odd.title, link: '', content: [c.odd.content, picture('odd', '$x^3 - x$ is odd: each point has a partner straight across the origin.')] },
    { id: 'neither-even-nor-odd', title: c.neither.title, link: '', content: [c.neither.content, picture('neither', '$x^2 + x$ (blue) and its mirror image $f(-x)$ (dashed) are different curves.')] },
    { id: 'the-test-by-hand', title: c.algebra.title, link: '', content: [c.algebra.content] },
    { id: 'trigonometric-functions', title: c.waves.title, link: '', content: [c.waves.content, picture('waves', '$\\cos(x)$ (blue) is even; $\\sin(x)$ (amber) is odd.')] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Even or Odd Function Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="symmetry" initial={{ f: 'x^3 - x' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
