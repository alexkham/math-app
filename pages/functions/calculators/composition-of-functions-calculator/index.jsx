import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'composition of functions calculator',
    'composite function calculator',
    'f of g calculator',
    'f(g(x)) calculator',
    'g(f(x)) calculator',
    'function composition',
    'domain of a composite function',
    'compose two functions',
    'fog and gof calculator',
  ]

  const size = { width: 560, height: 300 }
  const NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8'
  const pictures = {
    order: scenePicture({ expressions: [{ text: 'y = 2x^2 + 1', color: NAVY }, { text: 'y = (2x + 1)^2', color: AMBER }], view: { cx: 0, cy: 4, ux: 0.012, uy: 0.03 } }, { ...size }),
    domain: scenePicture({ expressions: [{ text: 'y = sqrt(x^2 - 4)', color: NAVY }], view: { cx: 0, cy: 2, ux: 0.025, uy: 0.02 } }, { ...size, annotations: [{ type: 'axisX', from: -100, to: -2, openFrom: false, openTo: false, color: '#2563EB' }, { type: 'axisX', from: 2, to: 100, openFrom: false, openTo: false, color: '#2563EB' }] }),
    shift: scenePicture({ expressions: [{ text: 'y = 1/x', color: GRAY, dashed: true }, { text: 'y = 1/(x - 2)', color: NAVY }, { text: 'y = 1/x - 2', color: AMBER }], view: { cx: 1, cy: -1, ux: 0.02, uy: 0.025 } }, { ...size }),
  }

  const instructions = [
    'Type the outer function in the $f(x)$ box and the inner one in the $g(x)$ box, for example $f(x) = x^2 + 1$ and $g(x) = \\sqrt{x}$. [Learn more about entering the functions](!#composing-two-functions)',
    'Read both compositions: **f after g** is $f(g(x))$ and **g after f** is $g(f(x))$. Each has its domain below it. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: $f(g(x))$ is navy and $g(f(x))$ is amber. The two starting functions are drawn thin and dashed.',
    'Type a number in **Trace x =** to follow one input through both compositions, step by step.',
  ]

  const fField = 'input[aria-label="The function f(x)"]'
  const gField = 'input[aria-label="The second function g(x)"]'
  const trace = 'input[aria-label="Trace x ="]'
  const demos = {
    find: {
      title: 'Compose two functions',
      initial: { f: '2x + 1', g: 'x^2', x0: 2 },
      script: [
        { say: 'f(x) = 2x + 1, g(x) = x^2\nf(g(x)) = 2x^2 + 1\ng(f(x)) = (2x + 1)^2' },
        { set: fField, value: '2x + 1' },
        { wait: 3000 },
        { say: 'Trace x = 2\ng(2) = 4, then f(4) = 9.\nThe other way: f(2) = 5, g(5) = 25.' },
        { set: trace, value: '2' },
        { wait: 3200 },
        { say: 'SET Trace x = -1\ng(−1) = 1, then f(1) = 3.\nf(−1) = −1, then g(−1) = 1.' },
        { set: trace, value: '-1' },
        { wait: 3000 },
        { say: 'TYPE g(x) = x - 2\nf(g(x)) = 2(x − 2) + 1 = 2x − 3\ng(f(x)) = 2x + 1 − 2 = 2x − 1' },
        { set: gField, value: 'x - 2' },
        { wait: 3000 },
      ],
    },
    read: {
      title: 'The domain of a composition',
      initial: { f: 'sqrt(x)', g: 'x^2 - 4', x0: 3 },
      script: [
        { say: 'f(x) = sqrt(x), g(x) = x^2 - 4\nf(g(x)) = sqrt(x^2 − 4)\nneeds g(x) ≥ 0: x ≤ −2 or x ≥ 2.' },
        { set: fField, value: 'sqrt(x)' },
        { wait: 3200 },
        { say: 'SET Trace x = 1\ng(1) = −3, and f(−3)\nis undefined: 1 is not in the domain.' },
        { set: trace, value: '1' },
        { wait: 3200 },
        { say: 'TYPE f(x) = 1/x and g(x) = x - 2\nf(g(x)) = 1/(x − 2): x is not 2.\ng(f(x)) = 1/x − 2: x is not 0.' },
        { set: fField, value: '1/x' },
        { set: gField, value: 'x - 2' },
        { wait: 3200 },
        { say: 'TYPE f(x) = ln(x), g(x) = x - 3\nf(g(x)) = ln(x − 3) needs x > 3.\ng(f(x)) = ln(x) − 3 needs x > 0.' },
        { set: fField, value: 'ln(x)' },
        { set: gField, value: 'x - 3' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Composing two functions',
      content: `Type one function in the $f(x)$ box and another in the $g(x)$ box. The calculator builds both compositions at once:

- $f \\circ g$, read "$f$ after $g$": $g$ acts first, then $f$ acts on the result. Its formula is $f(g(x))$.
- $g \\circ f$, read "$g$ after $f$": $f$ acts first, then $g$. Its formula is $g(f(x))$.

Each formula is written first as the plain substitution, and then, when that reads better, in a tidied form after an equals sign.

The **Trace x =** box follows a single number through both compositions. The last line of **How it was found** shows the intermediate value and the final one for each order, and the two results are marked on the graph.`,
    },
    read: {
      title: 'Reading the answer',
      content: `There are four boxes:

- **f after g**: the formula of $(f \\circ g)(x) = f(g(x))$.
- **g after f**: the formula of $(g \\circ f)(x) = g(f(x))$.
- **Domain of f ∘ g** and **Domain of g ∘ f**: the inputs each composition accepts.

On the graph, $f(g(x))$ is the navy curve and $g(f(x))$ is the amber one. The original $f$ and $g$ are thin dashed curves, so you can see what the compositions were built from.

When the traced number is outside a domain, the trace says **undefined** at the step where it fails. That is the quickest way to see why a number is left out.`,
    },
    meaning: {
      title: 'What a composition is',
      content: `To **compose** two functions is to feed the output of one into the other. The composition $f \\circ g$ is the function

$$(f \\circ g)(x) = f(g(x)).$$

The function written on the right, next to $x$, acts first. With $f(x) = 2x + 1$ and $g(x) = x^2$: to find $(f \\circ g)(2)$, first $g(2) = 4$, then $f(4) = 9$.

As a formula, put the whole of $g(x)$ in place of every $x$ in $f$: $f(g(x)) = 2(x^2) + 1 = 2x^2 + 1$.`,
    },
    order: {
      title: 'The order matters',
      content: `Swapping the order usually gives a different function. With the same $f(x) = 2x + 1$ and $g(x) = x^2$:

$$f(g(x)) = 2x^2 + 1, \\qquad g(f(x)) = (2x + 1)^2 = 4x^2 + 4x + 1.$$

At $x = 2$ the first gives $9$ and the second gives $25$.

Putting on socks and then shoes is not the same as shoes and then socks. In the same way, "square, then double and add one" is not "double and add one, then square".

Some pairs do give the same result in both orders. The most important case: a function and its inverse, where both orders return $x$.`,
    },
    domain: {
      title: 'The domain of a composition',
      content: `A number $x$ is in the domain of $f \\circ g$ when two things hold:

1. $x$ is in the domain of $g$, so that $g(x)$ exists;
2. $g(x)$ is in the domain of $f$, so that $f$ can take it.

With $f(x) = \\sqrt{x}$ and $g(x) = x^2 - 4$: $g$ accepts everything, but $f$ needs $g(x) \\geq 0$, that is $x^2 \\geq 4$. The domain of $f \\circ g$ is $(-\\infty,\\ -2] \\cup [2,\\ \\infty)$.

The other order, $g(f(x)) = (\\sqrt{x})^2 - 4$, needs $x \\geq 0$ for the inner root. Its formula simplifies to $x - 4$, but its domain stays $[0,\\ \\infty)$: the domain is decided before simplifying.`,
    },
    shifts: {
      title: 'Composition with a simple inner or outer function',
      content: `Many transformations are compositions with a line.

Let $g(x) = x - 2$ and $f(x) = \\dfrac{1}{x}$. Then $f(g(x)) = \\dfrac{1}{x - 2}$: the inner function changes the input, and the graph of $f$ moves $2$ to the right. And $g(f(x)) = \\dfrac{1}{x} - 2$: the outer function changes the output, and the graph moves $2$ down.

The same pattern holds in general. A change made **inside** acts on $x$ and moves the graph sideways; a change made **outside** acts on the value and moves the graph up or down.`,
    },
    decompose: {
      title: 'Reading a formula as a composition',
      content: `Going the other way is just as useful: a complicated formula can be split into an inner and an outer function.

$\\sqrt{x^2 + 1}$ is $f(g(x))$ with inner $g(x) = x^2 + 1$ and outer $f(x) = \\sqrt{x}$. $\\sin(3x)$ has inner $3x$ and outer $\\sin$. $(2x - 5)^4$ has inner $2x - 5$ and outer $x^4$.

To find the pieces, ask what is done last when you evaluate the formula at a number: that last step is the outer function. This reading is exactly what the chain rule of calculus needs.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Multiplying instead of composing.** $(f \\circ g)(x)$ is $f(g(x))$, not $f(x) \\cdot g(x)$.
- **Reading the order backwards.** In $f \\circ g$, the function on the right, $g$, acts first.
- **Assuming the order does not matter.** $f(g(x))$ and $g(f(x))$ are usually different.
- **Substituting into only one $x$.** Every $x$ in the outer function is replaced: for $f(x) = x^2 + x$, $f(g(x)) = g(x)^2 + g(x)$.
- **Finding the domain from the simplified formula.** $(\\sqrt{x})^2$ simplifies to $x$ but is defined only for $x \\geq 0$.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To watch a number travel through $g$ and then $f$ on prepared examples, open the [Function Composition](!/functions/visual-tools/composition) visual tool. The theory is in the lesson on the [composition of functions](!/functions/composition).

A function composed with its inverse gives back $x$; find inverses with the [Inverse Function Calculator](!/functions/calculators/inverse-function-calculator). Compositions with a line are shifts and stretches, which the [Function Transformation Calculator](!/functions/calculators/function-transformation-calculator) handles directly.`,
    },
  }

  const seoData = {
    title: 'Composition of Functions Calculator | f(g(x)) and g(f(x)) | Learn Math Class',
    description: 'Compose two functions both ways: f(g(x)) and g(f(x)) with their formulas, domains and graphs, and trace a number through each step. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/composition-of-functions-calculator',
    name: 'Composition of Functions Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="34" x2="11" y2="34" stroke="#FAC775" stroke-width="1.3"/><polygon points="14,34 10,31.6 10,36.4" fill="#FAC775"/><rect x="15" y="24" width="20" height="20" rx="4" fill="none" stroke="#85B7EB" stroke-width="1.6"/><text x="25" y="38" font-family="Georgia,serif" font-size="12" fill="#E6F1FB" text-anchor="middle" font-style="italic">g</text><line x1="35" y1="34" x2="42" y2="34" stroke="#FAC775" stroke-width="1.3"/><polygon points="45,34 41,31.6 41,36.4" fill="#FAC775"/><rect x="46" y="24" width="20" height="20" rx="4" fill="none" stroke="#85B7EB" stroke-width="1.6"/><text x="56" y="38" font-family="Georgia,serif" font-size="12" fill="#E6F1FB" text-anchor="middle" font-style="italic">f</text><line x1="66" y1="34" x2="73" y2="34" stroke="#FAC775" stroke-width="1.3"/><polygon points="77,34 73,31.6 73,36.4" fill="#FAC775"/><text x="40" y="62" font-family="Georgia,serif" font-size="10" fill="#C0DD97" text-anchor="middle" font-style="italic">f(g(x))</text></svg>`,
    hubDescription: "Type two functions and get both compositions, f(g(x)) and g(f(x)), with their formulas, domains and graphs. A number can be traced through each step to see where it lands.",
    category: 'Inverse and Composition',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function CompositionOfFunctionsCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="composition" initial={demos[id].initial} input="text" height={520} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'composing-two-functions', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-a-composition-is', title: c.meaning.title, link: '', content: [c.meaning.content] },
    { id: 'the-order-matters', title: c.order.title, link: '', content: [c.order.content, picture('order', '$f(g(x)) = 2x^2 + 1$ (navy) and $g(f(x)) = (2x + 1)^2$ (amber) are different functions.')] },
    { id: 'the-domain-of-a-composition', title: c.domain.title, link: '', content: [c.domain.content, picture('domain', '$\\sqrt{x^2 - 4}$ exists only where $x^2 - 4 \\geq 0$: left of $-2$ and right of $2$.')] },
    { id: 'inner-and-outer-changes', title: c.shifts.title, link: '', content: [c.shifts.content, picture('shift', '$\\frac{1}{x}$ (dashed): changed inside it moves right (navy), changed outside it moves down (amber).')] },
    { id: 'reading-a-formula-as-a-composition', title: c.decompose.title, link: '', content: [c.decompose.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Composition of Functions Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="composition" initial={{ f: 'x^2 + 1', g: 'sqrt(x)', x0: 4 }} calculatorHref="/functions/calculators/graphing-calculator" height={660} />
    </CalculatorPage>
  )
}
