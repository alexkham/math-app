import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'continuity calculator',
    'is the function continuous calculator',
    'discontinuity calculator',
    'find points of discontinuity',
    'removable discontinuity',
    'jump discontinuity',
    'infinite discontinuity',
    'continuity at a point',
    'continuous function checker',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A', GRAY = '#94a3b8', RED = '#DC2626'
  const hollow = (x, y, label) => ({ type: 'point', x, y, color: AMBER, radius: 5.5, ...(label ? { label } : {}) })
  const solid = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, radius: 5, ...(label ? { label } : {}) })
  const pictures = {
    yes: scenePicture({ expressions: ['y = x^2/2 - 1'], view: { cx: 0, cy: 1, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [{ type: 'vline', x: 2, dashed: true, color: GRAY, width: 1 }, solid(2, 1, '(2, 1)')] }),
    hole: scenePicture({ expressions: ['y = (x^2 - 1)/(x - 1)'], view: { cx: 1, cy: 2, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [hollow(1, 2, 'hole')] }),
    jump: scenePicture({ expressions: ['y = x + 1 {x < 1}', { text: 'y = 4 - x {x >= 1}', color: '#2563EB' }], view: { cx: 1, cy: 2, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [hollow(1, 2), solid(1, 3, 'jump of 1')] }),
    pole: scenePicture({ expressions: ['y = 1/(x - 2)'], view: { cx: 2, cy: 0, ux: 0.018, uy: 0.022 } }, { ...size, annotations: [{ type: 'vline', x: 2, dashed: true, color: RED, width: 1, label: 'x = 2' }] }),
    stairs: scenePicture({ expressions: ['y = floor(x)'], view: { cx: 0.5, cy: 0.5, ux: 0.014, uy: 0.014 } }, { ...size }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $\\dfrac{x^2 - 1}{x - 1}$ or $\\dfrac{1}{x - 2}$. [Learn more about checking a point](!#checking-a-point)',
    'Type the point to test in **Check at x =**. Fractions and pi are accepted.',
    'Read the verdict: continuous, or the kind of discontinuity. [Learn more about the three conditions](!#the-three-conditions)',
    '**Breaks between −10 and 10** lists every discontinuity of the function in that stretch, so you do not have to guess where to look.',
    '**How it was found** goes through the three conditions one by one and says which of them fails.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const at = 'input[aria-label="Check at x ="]'
  const demos = {
    check: {
      title: 'Check a point',
      initial: { f: '(x^2 - 1)/(x - 1)', x0: 1 },
      script: [
        { say: 'f(x) = (x² − 1)/(x − 1), x = 1\nThe limit is 2, f(1) is missing.\nA hole: removable.' },
        { set: field, value: '(x^2 - 1)/(x - 1)' },
        { wait: 2800 },
        { say: 'SET x = 3\nf(3) = 4 and the limit is 4.\nContinuous there.' },
        { set: at, value: '3' },
        { wait: 2600 },
        { say: 'TYPE f(x) = 1/(x - 2), x = 2\nThe values run off:\nan infinite discontinuity.' },
        { set: field, value: '1/(x - 2)' },
        { set: at, value: '2' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^2, x = 1\nAll three conditions hold.\nNo breaks anywhere.' },
        { set: field, value: 'x^2' },
        { set: at, value: '1' },
        { wait: 2600 },
      ],
    },
    kinds: {
      title: 'Jumps, ends and steps',
      initial: { f: 'abs(x)/x', x0: 0 },
      script: [
        { say: 'f(x) = |x|/x, x = 0\nLeft −1, right 1.\nA jump of 2.' },
        { set: field, value: 'abs(x)/x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = floor(x), x = 1\nA jump of 1 here,\nand at every whole number.' },
        { set: field, value: 'floor(x)' },
        { set: at, value: '1' },
        { wait: 3000 },
        { say: 'SET x = 0.5\nBetween two steps\nthe function is continuous.' },
        { set: field, value: 'floor(x)' },
        { set: at, value: '0.5' },
        { wait: 2600 },
        { say: 'TYPE f(x) = sqrt(x), x = 0\nAn end of the domain:\ncontinuous from the right.' },
        { set: field, value: 'sqrt(x)' },
        { set: at, value: '0' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    check: {
      title: 'Checking a point',
      content: `Type the function in the $f(x)$ box and the point in **Check at x =**. The verdict appears at once: **continuous**, or the kind of discontinuity found there.

You do not need to know in advance where the trouble is. The second box of the answer, **Breaks between −10 and 10**, lists every point in that stretch where the function is not continuous, each with its kind. Type one of them into **Check at x =** to see the details.

The **Domain** is shown too, because a function can only be continuous or discontinuous where it makes sense to ask.`,
    },
    read: {
      title: 'Reading the verdict',
      content: `The calculator answers with one of these:

- **Continuous.** The graph passes through the point without a break.
- **Removable discontinuity (a hole).** The limit exists, but $f$ has no value there, or a different one. A single point is missing.
- **Jump discontinuity.** The two sides close in on different numbers. The size of the jump is given.
- **Infinite discontinuity.** The values grow without bound: a vertical asymptote.
- **Discontinuous (the values do not settle).** The function swings without end near the point, as $\\sin\\left(\\dfrac{1}{x}\\right)$ does at $0$.
- **Continuous from the left** or **from the right.** The point is an end of the domain and the function behaves well on the side that exists.

On the graph, a filled dot is a value the function takes; a hollow dot is a height the curve heads for without reaching it.`,
    },
    three: {
      title: 'The three conditions',
      content: `A function $f$ is **continuous at** $x = c$ when three things are true together:

1. $f(c)$ is defined.
2. $\\lim_{x \\to c} f(x)$ exists.
3. The two are equal: $\\lim_{x \\to c} f(x) = f(c)$.

In words: the height the graph heads for is exactly the height it has. For $f(x) = \\dfrac{x^2}{2} - 1$ at $x = 2$: $f(2) = 1$, the limit is $1$, and they agree.

A function is called **continuous** when it is continuous at every point of its domain. Polynomials, $e^x$, $\\sin$, $\\cos$, roots and logarithms are all continuous on their domains, and so are sums, products, quotients and compositions of them. That is why breaks are found only where a formula divides by zero, leaves its domain, or is put together from pieces.`,
    },
    removable: {
      title: 'Removable discontinuities',
      content: `$f(x) = \\dfrac{x^2 - 1}{x - 1}$ gives $\\dfrac{0}{0}$ at $x = 1$, so condition 1 fails. Away from $1$ it equals $x + 1$, so the limit at $1$ is $2$, and condition 2 holds.

This is the mildest kind of break. It is called **removable** because one extra definition removes it: setting $f(1) = 2$ makes the function continuous. The calculator tells you which value would do it.

Typical sources: a common factor in the top and bottom of a fraction, and expressions such as $\\dfrac{\\sin(x)}{x}$ at $0$.`,
    },
    jump: {
      title: 'Jump discontinuities',
      content: `At a **jump** both one-sided limits exist but they are different numbers, so the two-sided limit does not exist and condition 2 fails. No choice of $f(c)$ can repair it.

Jumps come from functions built in pieces. The picture shows $x + 1$ for $x < 1$ and $4 - x$ for $x \\geq 1$: the left side heads for $2$, the right side starts at $3$.

$\\dfrac{|x|}{x}$ jumps from $-1$ to $1$ at $0$. The floor function $\\lfloor x \\rfloor$ jumps by $1$ at every whole number, and the calculator lists those jumps.`,
    },
    infinite: {
      title: 'Infinite discontinuities',
      content: `At an **infinite discontinuity** the values grow without bound on at least one side. $\\dfrac{1}{x - 2}$ runs down to $-\\infty$ on the left of $2$ and up to $+\\infty$ on the right.

The graph has a vertical asymptote there, drawn as a dashed red line. Both condition 1 and condition 2 fail.

To tell a hole from an asymptote by hand, look at the fraction after cancelling common factors: if the denominator is still $0$ at the point, it is an asymptote; if the zero has cancelled, it is a hole.`,
    },
    interval: {
      title: 'Continuity on an interval',
      content: `A function is continuous on an interval when it is continuous at every point of it. At a closed end, only the side inside the interval counts: $\\sqrt{x}$ is continuous on $[0,\\ \\infty)$ because at $0$ it is continuous from the right.

Continuity on a closed interval $[a,\\ b]$ is what several theorems need:

- the **Intermediate Value Theorem**: $f$ takes every value between $f(a)$ and $f(b)$;
- the **Extreme Value Theorem**: $f$ reaches a highest and a lowest value;
- the **Mean Value Theorem**, which also asks for a derivative inside the interval.

To check an interval with the calculator, look at **Breaks between −10 and 10**: if none of the listed points lies in your interval, and the interval is inside the domain, the function is continuous on it.`,
    },
    checks: {
      title: 'What the calculator checks',
      content: `The three conditions are tested numerically: the limit is read from the values of $f$ very close to the point on each side, and compared with $f(c)$.

Breaks are searched for $x$ between $-10$ and $10$. The search finds places where the formula has no value, where it grows without bound, and where the values leap, as in $\\lfloor x \\rfloor$. A break further out is not seen. When a function has more than eight breaks in that stretch, the ones nearest to $0$ are listed.

For a function such as $\\tan(x)$, whose breaks repeat without end, the pattern is written once.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Calling a function discontinuous outside its domain.** $\\dfrac{1}{x}$ is continuous at every point of its domain; $x = 0$ is simply not in it. Many courses still call $0$ a point of discontinuity, and the calculator lists it as a break, so check which wording your course uses.
- **Checking only that $f(c)$ exists.** A piecewise function can have a value at the break and still jump.
- **Checking only one side.** Both one-sided limits are needed.
- **Thinking cancelling fixes the function.** $\\dfrac{x^2 - 1}{x - 1}$ and $x + 1$ differ at $x = 1$: the first has a hole.
- **Confusing continuous with differentiable.** $|x|$ is continuous at $0$ but has a corner there and no derivative.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To move a point along prepared examples of every kind of break and watch the three conditions switch on and off, open the [Continuity Checker](!/calculus/visual-tools/continuity) visual tool. The theory is in the lesson on [continuity](!/calculus/limits/continuity).

The limit itself, with both sides, is worked out by the [Limit Calculator](!/calculus/calculators/limit-calculator). To build a function from two pieces and see whether they join, use the [Piecewise Function Calculator](!/functions/calculators/piecewise-function-calculator). Where a function is defined at all is the subject of the [Domain Calculator](!/functions/calculators/domain-calculator).`,
    },
  }

  const seoData = {
    title: 'Continuity Calculator | Find and Classify Discontinuities | Learn Math Class',
    description: 'Check whether a function is continuous at a point and find all its discontinuities: removable, jump or infinite, with the three conditions tested and the graph drawn.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/continuity-calculator',
    name: 'Continuity Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 48 Q 30 46 40 30" fill="none" stroke="#85B7EB" stroke-width="1.9"/><circle cx="40" cy="30" r="2.8" fill="#85B7EB"/><line x1="40" y1="33.5" x2="40" y2="43" stroke="#FAC775" stroke-width="1" stroke-dasharray="2.5,2"/><circle cx="40" cy="46" r="2.8" fill="none" stroke="#FAC775" stroke-width="1.6"/><path d="M 42.7 46 Q 58 46 70 22" fill="none" stroke="#85B7EB" stroke-width="1.9"/></svg>`,
    hubDescription: "Type any function and check whether it is continuous at a point, with the three conditions tested one by one. The calculator also lists every discontinuity and names its kind: removable, jump or infinite.",
    category: 'Limits and Continuity',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function ContinuityCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="continuity" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'checking-a-point', title: c.check.title, link: '', content: [demo('check'), c.check.content] },
    { id: 'reading-the-verdict', title: c.read.title, link: '', content: [demo('kinds'), c.read.content] },
    { id: 'the-three-conditions', title: c.three.title, link: '', content: [c.three.content, picture('yes', '$\\frac{x^2}{2} - 1$ at $x = 2$: the value and the limit are both $1$.')] },
    { id: 'removable-discontinuities', title: c.removable.title, link: '', content: [c.removable.content, picture('hole', '$\\frac{x^2 - 1}{x - 1}$ is the line $x + 1$ with the point $(1, 2)$ missing.')] },
    { id: 'jump-discontinuities', title: c.jump.title, link: '', content: [c.jump.content, picture('jump', 'Two pieces that do not meet at $x = 1$: a jump from $2$ to $3$.'), picture('stairs', '$\\lfloor x \\rfloor$ jumps by $1$ at every whole number.')] },
    { id: 'infinite-discontinuities', title: c.infinite.title, link: '', content: [c.infinite.content, picture('pole', '$\\frac{1}{x - 2}$ runs off on both sides of $x = 2$.')] },
    { id: 'continuity-on-an-interval', title: c.interval.title, link: '', content: [c.interval.content] },
    { id: 'what-the-calculator-checks', title: c.checks.title, link: '', content: [c.checks.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Continuity Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="continuity" initial={{ f: '(x^2 - 1)/(x - 1)', x0: 1 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
