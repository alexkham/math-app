import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'inverse function calculator',
    'find the inverse of a function',
    'inverse calculator with graph',
    'f inverse calculator',
    'one-to-one function',
    'horizontal line test',
    'inverse of a rational function',
    'inverse of an exponential function',
    'reflect in y = x',
  ]

  const size = { width: 560, height: 320 }
  const NAVY = '#06357A', AMBER = '#B45309', GRAY = '#94a3b8'
  const mirror = { type: 'line', x: 0, y: 0, slope: 1, dashed: true, color: GRAY, width: 1.5 }
  const pictures = {
    meaning: scenePicture({ expressions: ['y = 2x + 3', { text: 'y = (x - 3)/2', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.03, uy: 0.03 } }, { ...size, annotations: [mirror, { type: 'point', x: 1, y: 5, style: 'solid', color: NAVY, label: '(1, 5)' }, { type: 'point', x: 5, y: 1, style: 'solid', color: AMBER, label: '(5, 1)' }] }),
    mirror: scenePicture({ expressions: ['y = e^x', { text: 'y = ln(x)', color: AMBER }], view: { cx: 0.5, cy: 0.5, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [mirror] }),
    fails: scenePicture({ expressions: ['y = x^2'], view: { cx: 0, cy: 2.5, ux: 0.015, uy: 0.015 } }, { ...size, annotations: [{ type: 'hline', y: 4, dashed: true, color: '#dc2626', width: 1.5 }, { type: 'point', x: -2, y: 4, style: 'solid', color: NAVY, label: '(−2, 4)' }, { type: 'point', x: 2, y: 4, style: 'solid', color: NAVY, label: '(2, 4)' }] }),
    branch: scenePicture({ expressions: ['y = x^2 {x >= 0}', { text: 'y = sqrt(x)', color: AMBER }], view: { cx: 2, cy: 2, ux: 0.015, uy: 0.015 } }, { ...size, annotations: [mirror] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $2x + 3$, $e^{2x} - 1$ or $\\dfrac{x - 1}{x + 2}$. [Learn more about entering the function](!#finding-the-inverse)',
    'Read the formula under **Inverse**, with the domain and range of the inverse below it. If the function has no inverse, the answer says so and offers one on a branch. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: the amber curve is the mirror image of the blue graph in the dashed line $y = x$. When $f$ is one-to-one, that mirror image is the graph of $f^{-1}$.',
    'Type a number in **Undo the value y =** to find the $x$ that $f$ sends to it. The pair is marked on both curves.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const undo = 'input[aria-label="Undo the value y ="]'
  const demos = {
    find: {
      title: 'Find the inverse',
      initial: { f: '2x + 3', x0: 5 },
      script: [
        { say: 'f(x) = 2x + 3\nUndo +3, then undo ×2:\nthe inverse is (x − 3)/2.' },
        { set: field, value: '2x + 3' },
        { wait: 2800 },
        { say: 'SET Undo the value y = 7\nWhich x gives f(x) = 7?\nx = 2, so the inverse of 7 is 2.' },
        { set: undo, value: '7' },
        { wait: 2800 },
        { say: 'TYPE f(x) = e^(2x) - 1\nThe inverse: ln(x + 1)/2,\ndefined for x > −1.' },
        { set: field, value: 'e^(2x) - 1' },
        { wait: 3000 },
        { say: 'TYPE f(x) = (x - 1)/(x + 2)\nA fraction of two lines:\nthe inverse is (−2x − 1)/(x − 1).' },
        { set: field, value: '(x - 1)/(x + 2)' },
        { wait: 3000 },
      ],
    },
    read: {
      title: 'When there is no inverse',
      initial: { f: 'x^2', x0: 4 },
      script: [
        { say: 'f(x) = x^2\nf(2) = 4 and f(−2) = 4.\nNot one-to-one: no inverse.' },
        { set: field, value: 'x^2' },
        { wait: 3000 },
        { say: 'Still, on the branch x ≥ 0\nthe inverse is the square root.\nThe amber curve is a sideways parabola.' },
        { wait: 3000 },
        { say: 'TYPE f(x) = x^3\nEvery height is met once.\nThe inverse is the cube root.' },
        { set: field, value: 'x^3' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sqrt(x - 1)\nInverse: x^2 + 1, but only\nfor x ≥ 0, the range of f.' },
        { set: field, value: 'sqrt(x - 1)' },
        { wait: 3000 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the inverse',
      content: `Type the function in the $f(x)$ box. The calculator first decides whether $f$ is one-to-one. If it is, it writes the formula of $f^{-1}$ under **Inverse** and draws its graph in amber.

The formula is found by undoing the operations of $f$ in reverse order, the same way you would solve $y = f(x)$ for $x$ by hand. For some functions, such as $x^3 + x$, no formula of this kind exists; the calculator then says that the inverse exists without a simple formula, and still draws it and evaluates it.

The box **Undo the value y =** asks the inverse a single question: which $x$ does $f$ send to this number? The answer appears at the end of **How it was found**, and the two matching points are marked on the graph.`,
    },
    read: {
      title: 'Reading the answer',
      content: `For a one-to-one function there are three boxes:

- **Inverse**: the formula $f^{-1}(x)$.
- **Domain of the inverse**: the inputs $f^{-1}$ accepts. This is the range of $f$.
- **Range of the inverse**: the outputs of $f^{-1}$. This is the domain of $f$.

The domain matters as much as the formula. For $f(x) = \\sqrt{x - 1}$ the inverse is $x^2 + 1$, but only for $x \\geq 0$; the left half of that parabola does not belong to the inverse.

For a function that is not one-to-one, the **Inverse** box says there is none on the whole domain. **On one branch** then gives an inverse for a stretch of the domain where $f$ only rises or only falls, and **How it was found** lists such stretches.`,
    },
    meaning: {
      title: 'What an inverse function is',
      content: `The **inverse** of a function $f$ is the function $f^{-1}$ that undoes it: if $f$ sends $a$ to $b$, then $f^{-1}$ sends $b$ back to $a$. In symbols, $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$.

For $f(x) = 2x + 3$: $f(1) = 5$. The inverse must send $5$ back to $1$. It is $f^{-1}(x) = \\dfrac{x - 3}{2}$, and indeed $\\dfrac{5 - 3}{2} = 1$.

The notation $f^{-1}$ does not mean $\\dfrac{1}{f}$. The inverse of $2x + 3$ is $\\dfrac{x - 3}{2}$, not $\\dfrac{1}{2x + 3}$.`,
    },
    method: {
      title: 'Finding an inverse by hand',
      content: `1. Write $y = f(x)$.
2. Swap $x$ and $y$.
3. Solve for $y$.
4. Write the result as $f^{-1}(x)$ and state its domain.

For $f(x) = e^{2x} - 1$: write $x = e^{2y} - 1$. Add $1$: $x + 1 = e^{2y}$. Take the logarithm: $\\ln(x + 1) = 2y$. Divide: $y = \\dfrac{\\ln(x + 1)}{2}$. The domain is $x > -1$.

For a fraction of two lines such as $f(x) = \\dfrac{x - 1}{x + 2}$, the unknown appears twice. Write $x = \\dfrac{y - 1}{y + 2}$, multiply out to $xy + 2x = y - 1$, collect $y$: $y(x - 1) = -2x - 1$, so $f^{-1}(x) = \\dfrac{-2x - 1}{x - 1}$.

Solving undoes the operations of $f$ from the outside in: the last thing $f$ does is the first thing to undo.`,
    },
    mirror: {
      title: 'The graph of an inverse',
      content: `Swapping $x$ and $y$ turns every point $(a,\\ b)$ of the graph of $f$ into the point $(b,\\ a)$. Geometrically, that is a reflection in the line $y = x$.

So the graph of $f^{-1}$ is the mirror image of the graph of $f$ in that line. The calculator draws the line dashed, the graph of $f$ in blue and its mirror image in amber.

$e^x$ and $\\ln(x)$ are the standard pair: the horizontal asymptote $y = 0$ of the exponential becomes the vertical asymptote $x = 0$ of the logarithm, and the point $(0,\\ 1)$ becomes $(1,\\ 0)$.`,
    },
    onetoone: {
      title: 'One-to-one functions and the horizontal line test',
      content: `A function has an inverse exactly when it is **one-to-one**: different inputs always give different outputs. Otherwise some output comes from two inputs, and there is no single way back.

The **horizontal line test** checks this on a graph: $f$ is one-to-one when no horizontal line meets its graph more than once.

$f(x) = x^2$ fails: the line $y = 4$ meets the parabola at $x = -2$ and $x = 2$. Its mirror image in $y = x$ is a sideways parabola, which is not the graph of a function.

Functions that only rise or only fall are always one-to-one: lines with a slope, $x^3$, $e^x$, $\\ln(x)$, $\\sqrt{x}$.`,
    },
    branch: {
      title: 'Restricting the domain',
      content: `A function that is not one-to-one can be given an inverse by keeping only part of its domain.

Keep $x \\geq 0$ for $f(x) = x^2$. On that half the function only rises, and its inverse is $\\sqrt{x}$. Keeping $x \\leq 0$ instead gives the inverse $-\\sqrt{x}$.

The inverse trigonometric functions are built this way. $\\sin(x)$ repeats every value infinitely often; restricted to $\\left[-\\dfrac{\\pi}{2},\\ \\dfrac{\\pi}{2}\\right]$ it is one-to-one, and its inverse there is $\\arcsin(x)$.

The calculator reports such an inverse under **On one branch**.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading $f^{-1}$ as a reciprocal.** $f^{-1}(x)$ is not $\\dfrac{1}{f(x)}$.
- **Forgetting the domain of the inverse.** The inverse of $\\sqrt{x - 1}$ is $x^2 + 1$ only for $x \\geq 0$.
- **Inverting a function that is not one-to-one.** $x^2$ has no inverse on all of $\\mathbb{R}$; $\\pm\\sqrt{x}$ is two values, not a function.
- **Undoing in the wrong order.** For $2x + 3$, subtract $3$ first and then divide by $2$; the last operation is undone first.
- **Reflecting in the wrong line.** The mirror is $y = x$, not an axis.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To watch a graph being reflected in $y = x$ on prepared examples, with the horizontal line test built in, open the [Inverse Functions](!/functions/visual-tools/inverse-function) visual tool. The theory is in the lesson on [inverse functions](!/functions/inverse).

An inverse satisfies $f(f^{-1}(x)) = x$; check it with the [Composition of Functions Calculator](!/functions/calculators/composition-of-functions-calculator). The domain and range that swap places come from the [Domain Calculator](!/functions/calculators/domain-calculator) and the [Range Calculator](!/functions/calculators/range-calculator).`,
    },
  }

  const seoData = {
    title: 'Inverse Function Calculator | Formula, Domain and Graph | Learn Math Class',
    description: 'Find the inverse of any function: the formula, its domain and range, and the graph reflected in y = x. Says when no inverse exists and gives one on a branch.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/inverse-function-calculator',
    name: 'Inverse Function Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="16" y1="6" x2="16" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><line x1="10" y1="68" x2="72" y2="6" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 12 58 Q 40 56 52 10" fill="none" stroke="#85B7EB" stroke-width="1.9"/><path d="M 20 66 Q 22 38 68 26" fill="none" stroke="#FAC775" stroke-width="1.9"/></svg>`,
    hubDescription: "Type any function and get its inverse: the formula, the domain and range, and the graph reflected in the line y = x. When there is no inverse on the whole line, the calculator says so and gives one on a branch.",
    category: 'Inverse and Composition',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function InverseFunctionCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="inverse" initial={demos[id].initial} input="text" height={480} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-inverse', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-an-inverse-function-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$2x + 3$ (blue) sends $1$ to $5$; its inverse (amber) sends $5$ back to $1$.')] },
    { id: 'finding-an-inverse-by-hand', title: c.method.title, link: '', content: [c.method.content] },
    { id: 'the-graph-of-an-inverse', title: c.mirror.title, link: '', content: [c.mirror.content, picture('mirror', '$e^x$ (blue) and $\\ln(x)$ (amber) are mirror images in the line $y = x$.')] },
    { id: 'one-to-one-functions', title: c.onetoone.title, link: '', content: [c.onetoone.content, picture('fails', 'The line $y = 4$ meets $x^2$ twice, so $x^2$ is not one-to-one.')] },
    { id: 'restricting-the-domain', title: c.branch.title, link: '', content: [c.branch.content, picture('branch', 'On $x \\geq 0$, $x^2$ (blue) has the inverse $\\sqrt{x}$ (amber).')] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Inverse Function Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="inverse" initial={{ f: '2x + 3', x0: 5 }} calculatorHref="/functions/calculators/graphing-calculator" height={620} />
    </CalculatorPage>
  )
}
