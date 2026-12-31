import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'asymptote calculator',
    'vertical asymptote calculator',
    'horizontal asymptote calculator',
    'slant asymptote calculator',
    'oblique asymptote',
    'find asymptotes of a function',
    'asymptotes of a rational function',
    'asymptote finder with graph',
    'end behavior of a function',
  ]

  const size = { width: 560, height: 300 }
  const RED = '#dc2626', GREEN = '#059669', AMBER = '#B45309'
  const vertical = x => ({ type: 'vline', x, dashed: true, color: RED, width: 1.5 })
  const horizontal = y => ({ type: 'hline', y, dashed: true, color: GREEN, width: 1.5 })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = (x + 1)/(x - 1)'], view: { cx: 1, cy: 1, ux: 0.025, uy: 0.025 } }, { ...size, annotations: [vertical(1), horizontal(1)] }),
    vertical: scenePicture({ expressions: ['y = x/(x^2 - 1)'], view: { cx: 0, cy: 0, ux: 0.015, uy: 0.02 } }, { ...size, annotations: [vertical(-1), vertical(1), horizontal(0)] }),
    horizontal: scenePicture({ expressions: ['y = arctan(x)'], view: { cx: 0, cy: 0, ux: 0.03, uy: 0.015 } }, { ...size, annotations: [horizontal(Math.PI / 2), horizontal(-Math.PI / 2)] }),
    slant: scenePicture({ expressions: ['y = (x^2 + 1)/(x - 1)'], view: { cx: 1, cy: 2, ux: 0.03, uy: 0.045 } }, { ...size, annotations: [vertical(1), { type: 'line', x: 0, y: 1, slope: 1, dashed: true, color: AMBER, width: 1.5 }] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $\\dfrac{x + 1}{x - 1}$ or $\\dfrac{x^2 + 1}{x - 1}$. [Learn more about entering the function](!#finding-the-asymptotes)',
    'Read the three answers: **Vertical**, **Horizontal** and **Slant**. Each lists the equations of the lines, or says there are none. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: vertical asymptotes are dashed red lines, horizontal ones dashed green, slant ones dashed amber.',
    'Read **How it was found** to see which way the function runs on each side of a vertical asymptote and what it settles toward far out.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Find the asymptotes',
      initial: { f: '(x + 1)/(x - 1)' },
      script: [
        { say: 'f(x) = (x + 1)/(x - 1)\nVertical: x = 1 (red).\nHorizontal: y = 1 (green).' },
        { set: field, value: '(x + 1)/(x - 1)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x/(x^2 - 1)\nTwo vertical lines: x = −1, x = 1.\nHorizontal: y = 0.' },
        { set: field, value: 'x/(x^2 - 1)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = (2x^2 + 1)/(x^2 - 4)\nSame degree on top and bottom:\nhorizontal at y = 2/1 = 2.' },
        { set: field, value: '(2x^2 + 1)/(x^2 - 4)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^2\nA polynomial has no asymptotes.\nAll three answers: none.' },
        { set: field, value: 'x^2' },
        { wait: 2400 },
      ],
    },
    read: {
      title: 'Slant and one-sided asymptotes',
      initial: { f: '(x^2 + 1)/(x - 1)' },
      script: [
        { say: 'f(x) = (x^2 + 1)/(x - 1)\nTop degree is one higher:\na slant asymptote, y = x + 1.' },
        { set: field, value: '(x^2 + 1)/(x - 1)' },
        { wait: 3000 },
        { say: 'TYPE f(x) = arctan(x)\nTwo different levels:\nπ/2 on the right, −π/2 on the left.' },
        { set: field, value: 'arctan(x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = e^(-x)\nLevels off on the right only:\ny = 0 as x → +∞.' },
        { set: field, value: 'e^(-x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = ln(x)\nA vertical asymptote at x = 0,\nand no horizontal one.' },
        { set: field, value: 'ln(x)' },
        { wait: 2600 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the asymptotes',
      content: `Type the function in the $f(x)$ box. The calculator looks for all three kinds of asymptote at once and draws each one it finds as a dashed line on the graph.

Rational functions are the usual case: type the numerator and the denominator in brackets with a slash between them, as in (x^2 + 1)/(x - 1). The calculator also handles exponentials, logarithms, $\\arctan$ and the trigonometric functions.

Change the formula and the lines move with it. Try changing one coefficient in the denominator and watch a vertical asymptote slide.`,
    },
    read: {
      title: 'Reading the answer',
      content: `There are three answer boxes.

- **Vertical** lists equations $x = c$: the vertical lines the graph runs up or down along.
- **Horizontal** lists equations $y = L$: the levels the graph settles at far to the right or left. If the two sides settle at different levels, each is labelled with its side.
- **Slant** lists lines $y = mx + n$ that the graph hugs far out. A side of the graph has a horizontal asymptote or a slant one, never both.

A box says **none** when the function has no asymptote of that kind.

**How it was found** tells you, for each vertical asymptote, whether the function goes to $+\\infty$ or $-\\infty$ on its left and on its right, and what the function tends to as $x \\to +\\infty$ and $x \\to -\\infty$.`,
    },
    meaning: {
      title: 'What an asymptote is',
      content: `An **asymptote** is a straight line that the graph of a function comes arbitrarily close to as the graph runs off to infinity.

For $f(x) = \\dfrac{x + 1}{x - 1}$ there are two. Near $x = 1$ the denominator is close to $0$, the values become huge, and the graph runs along the vertical line $x = 1$. Far to the right and left, the fraction is close to $1$, and the graph flattens along the horizontal line $y = 1$.

An asymptote is not part of the graph. It is a description of where the graph is heading.`,
    },
    vertical: {
      title: 'Vertical asymptotes',
      content: `The line $x = c$ is a **vertical asymptote** when $f(x)$ grows without bound as $x$ approaches $c$ from at least one side.

For a rational function, look where the denominator is zero. After cancelling any common factors, each remaining zero of the denominator gives a vertical asymptote. $\\dfrac{x}{x^2 - 1}$ has denominator $(x - 1)(x + 1)$, so the asymptotes are $x = 1$ and $x = -1$.

A zero that cancels gives a hole, not an asymptote: $\\dfrac{x^2 - 1}{x - 1}$ has no vertical asymptote at $x = 1$.

Other sources: $\\ln(x)$ has one at $x = 0$, and $\\tan(x)$ has one at every $\\dfrac{\\pi}{2} + k\\pi$. A graph never crosses its vertical asymptote, because the function has no value there.`,
    },
    horizontal: {
      title: 'Horizontal asymptotes',
      content: `The line $y = L$ is a **horizontal asymptote** when $f(x)$ tends to $L$ as $x \\to +\\infty$ or as $x \\to -\\infty$.

For a rational function, compare the degrees of the numerator and the denominator:

- **Numerator lower**: $y = 0$. Example: $\\dfrac{x}{x^2 - 1}$.
- **Equal degrees**: $y$ = the ratio of the leading coefficients. Example: $\\dfrac{2x^2 + 1}{x^2 - 4}$ gives $y = \\dfrac{2}{1} = 2$.
- **Numerator higher**: no horizontal asymptote.

A function can have two different horizontal asymptotes, one on each side: $\\arctan(x)$ tends to $\\dfrac{\\pi}{2}$ on the right and $-\\dfrac{\\pi}{2}$ on the left. It can also have one on a single side: $e^{-x}$ tends to $0$ on the right and grows without bound on the left.

Unlike a vertical asymptote, a horizontal one may be crossed; it only describes the far ends.`,
    },
    slant: {
      title: 'Slant asymptotes',
      content: `When the numerator of a rational function has degree exactly one more than the denominator, the graph follows a slanted line far out. This is a **slant** (or oblique) asymptote.

Find it by dividing. For $\\dfrac{x^2 + 1}{x - 1}$, polynomial division gives

$$\\dfrac{x^2 + 1}{x - 1} = x + 1 + \\dfrac{2}{x - 1}.$$

As $x$ grows, the last fraction goes to $0$, so the graph approaches the line $y = x + 1$.

The calculator finds the same line numerically: the slope is what $\\dfrac{f(x)}{x}$ settles at, and the intercept is what $f(x) - mx$ settles at.`,
    },
    limits: {
      title: 'What the calculator checks',
      content: `Vertical asymptotes are searched for $x$ between $-10$ and $10$; one further out is not seen. Horizontal and slant asymptotes are read from the values of the function at very large $|x|$.

When vertical asymptotes repeat in a regular pattern, as for $\\tan(x)$, the pattern is written once instead of listing every line.

Levels and positions that are whole numbers, simple fractions or simple multiples of $\\pi$ are written exactly; others are decimals.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Calling a hole an asymptote.** Cancel common factors first; only the zeros of the denominator that remain give vertical asymptotes.
- **Thinking a graph can never cross an asymptote.** That holds for vertical ones only. $\\dfrac{x}{x^2 + 1}$ crosses its horizontal asymptote $y = 0$ at the origin.
- **Looking for both a horizontal and a slant asymptote on one side.** A side has at most one of the two.
- **Using the wrong coefficients.** For equal degrees, the level is the ratio of the leading coefficients, not of the constant terms.
- **Forgetting one side.** $e^{x}$ has a horizontal asymptote on the left only.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To see the three kinds of asymptote on prepared examples, with sliders that move them, open the [Asymptotes](!/functions/visual-tools/asymptotes) visual tool. Asymptotes are discussed with the other [properties of functions](!/functions/properties). The steps by hand are in [how to find the asymptotes of a function](!/functions/methods/find-asymptotes).

A vertical asymptote is a number missing from the domain, found by the [Domain Calculator](!/functions/calculators/domain-calculator); a horizontal one is often a value missing from the range, found by the [Range Calculator](!/functions/calculators/range-calculator). For everything about one function at once, use the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
  }

  const seoData = {
    title: 'Asymptote Calculator | Vertical, Horizontal and Slant | Learn Math Class',
    description: 'Find the vertical, horizontal and slant asymptotes of any function, each drawn on the graph, with the behaviour on every side explained. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/asymptote-calculator',
    name: 'Asymptote Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="58" x2="74" y2="58" stroke="#B5D4F4" stroke-width="0.9"/><line x1="16" y1="8" x2="16" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><line x1="38" y1="8" x2="38" y2="68" stroke="#FAC775" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="8" y1="34" x2="74" y2="34" stroke="#FAC775" stroke-width="1" stroke-dasharray="2.5,2"/><path d="M 42 10 Q 44 30 72 31" fill="none" stroke="#85B7EB" stroke-width="1.9"/><path d="M 10 37 Q 34 38 35 66" fill="none" stroke="#85B7EB" stroke-width="1.9"/></svg>`,
    hubDescription: "Type any function and get its vertical, horizontal and slant asymptotes, each drawn on the graph as a dashed line. For every asymptote the calculator says how the function behaves on each side of it.",
    category: 'Function Properties',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function AsymptoteCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="asymptotes" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-asymptotes', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-an-asymptote-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$\\frac{x + 1}{x - 1}$ with its vertical asymptote $x = 1$ and horizontal asymptote $y = 1$.')] },
    { id: 'vertical-asymptotes', title: c.vertical.title, link: '', content: [c.vertical.content, picture('vertical', '$\\frac{x}{x^2 - 1}$ has vertical asymptotes at $x = -1$ and $x = 1$.')] },
    { id: 'horizontal-asymptotes', title: c.horizontal.title, link: '', content: [c.horizontal.content, picture('horizontal', '$\\arctan(x)$ settles at a different level on each side.')] },
    { id: 'slant-asymptotes', title: c.slant.title, link: '', content: [c.slant.content, picture('slant', '$\\frac{x^2 + 1}{x - 1}$ follows the line $y = x + 1$ far out.')] },
    { id: 'what-the-calculator-checks', title: c.limits.title, link: '', content: [c.limits.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Asymptote Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="asymptotes" initial={{ f: '(x + 1)/(x - 1)' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
