import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'domain calculator',
    'domain of a function calculator',
    'find the domain of a function',
    'domain in interval notation',
    'domain of a rational function',
    'domain of a square root function',
    'domain of a logarithm',
    'function domain finder',
    'domain with graph',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', RED = '#dc2626'
  const stretch = (from, to, openFrom, openTo) => ({ type: 'axisX', from, to, openFrom: !!openFrom, openTo: !!openTo, color: BLUE })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = sqrt(x - 1)'], view: { cx: 2, cy: 1, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [stretch(1, 100, false, false)] }),
    division: scenePicture({ expressions: ['y = 1/(x - 2)'], view: { cx: 2, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [stretch(-100, 2, false, true), stretch(2, 100, true, false), { type: 'vline', x: 2, dashed: true, color: RED, width: 1 }] }),
    log: scenePicture({ expressions: ['y = ln(x)'], view: { cx: 2, cy: 0, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [stretch(0, 100, true, false), { type: 'vline', x: 0, dashed: true, color: RED, width: 1 }] }),
    hole: scenePicture({ expressions: ['y = (x^2 - 1)/(x - 1)'], view: { cx: 1, cy: 2, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [stretch(-100, 1, false, true), stretch(1, 100, true, false), { type: 'point', x: 1, y: 2, color: BLUE, radius: 5, label: 'hole' }] }),
    both: scenePicture({ expressions: ['y = sqrt(4 - x^2)'], view: { cx: 0, cy: 1, ux: 0.02, uy: 0.02 } }, { ...size, annotations: [stretch(-2, 2, false, false)] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $\\sqrt{x - 3}$, $\\dfrac{1}{x - 2}$ or $\\ln(x)$. [Learn more about entering the function](!#finding-the-domain)',
    'Read the domain under **Domain**, written in interval notation. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: the blue stretch along the $x$-axis is the domain. A filled end belongs to it, a hollow end does not, and a dashed red line marks an $x$ that is left out.',
    'Read **How it was found** for the reason behind every end point and every $x$ that is left out.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Find the domain',
      initial: { f: 'sqrt(x - 3)' },
      script: [
        { say: 'f(x) = sqrt(x - 3)\nA square root needs x − 3 ≥ 0.\nDomain: [3, ∞), blue on the x-axis.' },
        { set: field, value: 'sqrt(x - 3)' },
        { wait: 2600 },
        { say: 'TYPE f(x) = 1/(x - 2)\nDividing by zero at x = 2.\nDomain: every number except 2.' },
        { set: field, value: '1/(x - 2)' },
        { wait: 2600 },
        { say: 'TYPE f(x) = ln(x)\nA logarithm needs x > 0.\nDomain: (0, ∞), hollow end at 0.' },
        { set: field, value: 'ln(x)' },
        { wait: 2600 },
        { say: 'TYPE f(x) = x^2 - 4\nNothing can break.\nDomain: all real numbers.' },
        { set: field, value: 'x^2 - 4' },
        { wait: 2400 },
      ],
    },
    read: {
      title: 'Ends, holes and repeats',
      initial: { f: 'sqrt(4 - x^2)' },
      script: [
        { say: 'f(x) = sqrt(4 - x^2)\nAllowed only from −2 to 2.\nBoth ends filled: [−2, 2].' },
        { set: field, value: 'sqrt(4 - x^2)' },
        { wait: 2600 },
        { say: 'TYPE f(x) = (x^2 - 1)/(x - 1)\n0/0 at x = 1: a hole.\nOne missing point, no asymptote.' },
        { set: field, value: '(x^2 - 1)/(x - 1)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sqrt(x - 1)/(x - 3)\nTwo rules at once:\nx ≥ 1, and x is not 3.' },
        { set: field, value: 'sqrt(x - 1)/(x - 3)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = tan(x)\nLeft out again and again:\nπ/2 plus every multiple of π.' },
        { set: field, value: 'tan(x)' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the domain',
      content: `Type the function in the $f(x)$ box. The calculator works out the domain as you type, writes it under **Domain**, and paints it in blue along the $x$-axis of the graph.

You can use powers ($x^2$), roots ($\\sqrt{x}$ as sqrt(x), cube roots as cbrt(x)), fractions with a slash, $\\ln$, $\\log$, $e^x$, the trigonometric functions and their inverses, and $|x|$ as abs(x). Brackets group as usual: 1/(x - 2) is $\\dfrac{1}{x - 2}$, while 1/x - 2 is $\\dfrac{1}{x} - 2$.

The answer follows every change, so you can alter one number in the formula and watch the blue stretch move.`,
    },
    read: {
      title: 'Reading the answer',
      content: `The **Domain** box gives the set of allowed inputs in interval notation:

- $[3,\\ \\infty)$ means every $x$ from $3$ on, with $3$ itself included.
- $(0,\\ \\infty)$ means every $x$ greater than $0$; the round bracket says $0$ is left out.
- $\\mathbb{R} \\setminus \\{2\\}$ means every real number except $2$.
- $\\mathbb{R}$ means every real number.

On the graph the same set is the blue stretch on the $x$-axis. A **filled** end is in the domain, a **hollow** end is not. A dashed red vertical line stands at an $x$ where the formula grows without bound.

**How it was found** names the cause of each restriction: where the formula stops having a real value, where it divides by zero, and whether a missing point is an asymptote or a hole.`,
    },
    meaning: {
      title: 'What the domain of a function is',
      content: `The **domain** of a function is the set of all inputs for which the function gives a value. For a function given by a formula and nothing else, it is taken to be every real number $x$ for which the formula can be worked out as a real number. This is sometimes called the natural domain.

For $f(x) = \\sqrt{x - 1}$ the formula works exactly when $x - 1 \\geq 0$, so the domain is $[1,\\ \\infty)$. At $x = 1$ it gives $\\sqrt{0} = 0$; at $x = 0$ it would need $\\sqrt{-1}$, which is not a real number.

The domain is about inputs only. Which outputs come out is a different question, answered by the range.`,
    },
    breaks: {
      title: 'The three things that restrict a domain',
      content: `Among the functions met in school, only three operations can fail:

- **Division by zero.** A fraction has no value where its denominator is $0$. For $\\dfrac{1}{x - 2}$, leave out $x = 2$.
- **An even root of a negative number.** $\\sqrt{u}$ needs $u \\geq 0$. For $\\sqrt{x - 3}$, solve $x - 3 \\geq 0$ to get $x \\geq 3$.
- **A logarithm of zero or a negative number.** $\\ln(u)$ needs $u > 0$, strictly. For $\\ln(x)$, the domain is $x > 0$.

Everything else is safe: polynomials, $e^x$, $\\sin(x)$, $\\cos(x)$, $|x|$ and odd roots such as $\\sqrt[3]{x}$ accept every real number.

To find a domain by hand, look for these three in the formula, write the condition each one needs, and keep the $x$ that satisfy all the conditions at once.`,
    },
    combine: {
      title: 'Several conditions at once',
      content: `When a formula contains more than one risky operation, every condition must hold together.

Take $f(x) = \\dfrac{\\sqrt{x - 1}}{x - 3}$. The root needs $x \\geq 1$ and the denominator needs $x \\neq 3$. Together: $[1,\\ \\infty)$ with $3$ taken out, which is $[1,\\ 3) \\cup (3,\\ \\infty)$.

Take $f(x) = \\sqrt{4 - x^2}$. The condition $4 - x^2 \\geq 0$ means $x^2 \\leq 4$, so $-2 \\leq x \\leq 2$. Here one condition gives two ends, and the domain is the closed interval $[-2,\\ 2]$.

Take $f(x) = \\ln(4 - x^2)$. The same expression now has to be strictly positive, so the ends are left out: $(-2,\\ 2)$.`,
    },
    holes: {
      title: 'Holes and vertical asymptotes',
      content: `A number left out of the domain shows on the graph in one of two ways.

At a **vertical asymptote** the values grow without bound. $\\dfrac{1}{x - 2}$ shoots down on the left of $x = 2$ and up on the right.

At a **hole** the graph simply misses one point. $\\dfrac{x^2 - 1}{x - 1}$ gives $\\dfrac{0}{0}$ at $x = 1$. Away from $1$ the fraction equals $x + 1$, so the graph is a straight line with a single point missing at $(1,\\ 2)$.

Cancelling does not give the point back. The function $\\dfrac{x^2 - 1}{x - 1}$ and the function $x + 1$ agree everywhere except at $x = 1$, where the first has no value. The domain is decided by the formula as written, before any simplifying.`,
    },
    periodic: {
      title: 'Domains with infinitely many gaps',
      content: `Some functions leave out infinitely many numbers. $\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)}$ has no value wherever $\\cos(x) = 0$, which happens at $\\dfrac{\\pi}{2}$, $\\dfrac{3\\pi}{2}$, $-\\dfrac{\\pi}{2}$ and so on, one every $\\pi$.

The calculator recognises a regular pattern like this and writes it once: $x = \\dfrac{\\pi}{2} + k\\pi$ for every whole number $k$. The graph shows the asymptotes that fit in the picture.

The same happens for $\\sec(x)$, for $\\cot(x)$ and $\\csc(x)$ (left out at the multiples of $\\pi$), and for fractions such as $\\dfrac{1}{\\sin(x)}$.`,
    },
    limits: {
      title: 'What the calculator checks',
      content: `The calculator studies the formula numerically for $x$ between $-10$ and $10$. Every break inside that stretch is found and classified; a break further out, such as the one of $\\dfrac{1}{x - 50}$, is not seen, and the answer says where it looked.

End points and left-out numbers that are whole numbers, simple fractions or simple multiples of $\\pi$ are written exactly. Others are given as decimals.

A domain can also be narrowed by the problem itself: a length cannot be negative, a number of people must be a whole number. Those limits come from the setting, not from the formula, so the calculator does not know about them.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Simplifying first.** $\\dfrac{x^2 - 1}{x - 1}$ is not defined at $x = 1$ even though it simplifies to $x + 1$.
- **Using $\\geq$ for a logarithm.** $\\ln(x)$ needs $x > 0$; $\\ln(0)$ has no value.
- **Using $>$ for a square root.** $\\sqrt{0} = 0$ is fine, so $\\sqrt{x - 3}$ includes $x = 3$.
- **Restricting odd roots.** $\\sqrt[3]{x}$ accepts negative numbers; only even roots do not.
- **Forgetting the root under a fraction bar.** In $\\dfrac{1}{\\sqrt{x}}$ the root needs $x \\geq 0$ and the division needs $\\sqrt{x} \\neq 0$, so the domain is $x > 0$.
- **Mixing up domain and range.** The domain is read along the $x$-axis, the range along the $y$-axis.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To watch a domain move as a function is shifted and stretched, on prepared examples, open the [Domain of a Function](!/functions/visual-tools/domain) visual tool. The theory is in the lesson on the [domain of a function](!/functions/domain).

The outputs are the subject of the [Range Calculator](!/functions/calculators/range-calculator), and the lines the graph leans against are found by the [Asymptote Calculator](!/functions/calculators/asymptote-calculator). For the domain together with everything else about one function, use the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
  }

  const seoData = {
    title: 'Domain Calculator | Domain of a Function with Graph | Learn Math Class',
    description: 'Find the domain of any function in interval notation, with the domain marked on the graph and the reason for every restriction. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/domain-calculator',
    name: 'Domain Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="48" x2="74" y2="48" stroke="#B5D4F4" stroke-width="0.9"/><line x1="22" y1="10" x2="22" y2="56" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 34 48 Q 38 28 72 20" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="34" y1="48" x2="70" y2="48" stroke="#97C459" stroke-width="3"/><polygon points="76,48 69,44.4 69,51.6" fill="#97C459"/><circle cx="34" cy="48" r="3" fill="#97C459"/><text x="46" y="68" font-family="Georgia,serif" font-size="10" fill="#E6F1FB" text-anchor="middle" font-style="italic">[a, ∞)</text></svg>`,
    hubDescription: "Type any function and get its domain in interval notation. The domain is marked on the x-axis of the graph, and every restriction comes with its reason: division by zero, an even root of a negative number, a logarithm of a non-positive number.",
    category: 'Function Properties',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DomainCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="domain" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-domain', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-the-domain-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'The domain of $\\sqrt{x - 1}$ is $[1,\\ \\infty)$: the blue stretch of the $x$-axis.')] },
    { id: 'what-restricts-a-domain', title: c.breaks.title, link: '', content: [c.breaks.content, picture('division', '$\\frac{1}{x - 2}$: every $x$ except $2$.'), picture('log', '$\\ln(x)$: only $x > 0$, with a hollow end at $0$.')] },
    { id: 'several-conditions-at-once', title: c.combine.title, link: '', content: [c.combine.content, picture('both', '$\\sqrt{4 - x^2}$ is defined from $-2$ to $2$, ends included.')] },
    { id: 'holes-and-vertical-asymptotes', title: c.holes.title, link: '', content: [c.holes.content, picture('hole', '$\\frac{x^2 - 1}{x - 1}$ is the line $x + 1$ with one point missing.')] },
    { id: 'domains-with-many-gaps', title: c.periodic.title, link: '', content: [c.periodic.content] },
    { id: 'what-the-calculator-checks', title: c.limits.title, link: '', content: [c.limits.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Domain Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="domain" initial={{ f: 'sqrt(x - 3)' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
