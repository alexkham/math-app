import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'piecewise function calculator',
    'piecewise function grapher',
    'graph a piecewise function',
    'piecewise continuity calculator',
    'is a piecewise function continuous',
    'jump discontinuity',
    'piecewise defined function',
    'corner on a graph',
    'two piece function',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', AMBER = '#B45309', GRAY = '#94a3b8'
  const cut = c => ({ type: 'vline', x: c, dashed: true, color: GRAY, width: 1 })
  const hollow = (x, y) => ({ type: 'point', x, y, color: BLUE, radius: 5 })
  const filled = (x, y) => ({ type: 'point', x, y, style: 'solid', color: AMBER, radius: 5 })
  const two = (l, r, c) => [{ text: `y = ${l} {x < ${c}}`, color: BLUE }, { text: `y = ${r} {x >= ${c}}`, color: AMBER }]
  const pictures = {
    meaning: scenePicture({ expressions: two('x^2', '2x - 1', 1), view: { cx: 0.5, cy: 1.5, ux: 0.015, uy: 0.015 } }, { ...size, annotations: [cut(1), filled(1, 1)] }),
    jump: scenePicture({ expressions: two('x + 1', 'x - 1', 0), view: { cx: 0, cy: 0, ux: 0.015, uy: 0.015 } }, { ...size, annotations: [cut(0), hollow(0, 1), filled(0, -1)] }),
    corner: scenePicture({ expressions: two('-x', 'x', 0), view: { cx: 0, cy: 1.2, ux: 0.015, uy: 0.012 } }, { ...size, annotations: [cut(0), filled(0, 0)] }),
    step: scenePicture({ expressions: two('1', '3', 2), view: { cx: 2, cy: 2, ux: 0.015, uy: 0.015 } }, { ...size, annotations: [cut(2), hollow(2, 1), filled(2, 3)] }),
  }

  const instructions = [
    'Type the left piece in the $L(x)$ box and the right piece in the $R(x)$ box, for example $x^2$ and $2x - 1$. [Learn more about entering the pieces](!#building-a-piecewise-function)',
    'Set **Break at x =**: the left piece is used for $x$ below this number, the right piece from this number on.',
    'Read the function written with a brace under **The function**, and the verdict under **At the break**: smooth, a corner, or a jump and its size. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: the left piece is blue and ends in a hollow dot, the right piece is amber and starts with a filled dot.',
  ]

  const L = 'input[aria-label="The function f(x)"]'
  const R = 'input[aria-label="The second function g(x)"]'
  const C = 'input[aria-label="Break at x ="]'
  const demos = {
    find: {
      title: 'Build a piecewise function',
      initial: { f: 'x^2', g: 'x + 2', x0: 1 },
      script: [
        { say: 'Left piece x^2, right piece x + 2,\nbreak at x = 1.\nLeft reaches 1, right starts at 3.' },
        { set: L, value: 'x^2' },
        { wait: 3000 },
        { say: 'A jump of 2 at the break.\nHollow dot: not included.\nFilled dot: the value at x = 1.' },
        { wait: 3000 },
        { say: 'TYPE R(x) = 2x - 1\nNow the right piece starts at 1 too.\nThe pieces join: continuous.' },
        { set: R, value: '2x - 1' },
        { wait: 3200 },
        { say: 'Both slopes are 2 at the break,\nso the join is smooth:\nno corner.' },
        { wait: 2800 },
      ],
    },
    read: {
      title: 'Jump, corner, smooth',
      initial: { f: '-x', g: 'x', x0: 0 },
      script: [
        { say: 'Left piece −x, right piece x,\nbreak at 0: this is |x|.\nContinuous, with a corner.' },
        { set: L, value: '-x' },
        { wait: 3000 },
        { say: 'TYPE L(x) = x + 1, R(x) = x - 1\nLeft heads for 1, right gives −1.\nA jump of 2.' },
        { set: L, value: 'x + 1' },
        { set: R, value: 'x - 1' },
        { wait: 3200 },
        { say: 'SET Break at x = 2\nThe break moves; the jump is still 2,\nfrom 3 down to 1.' },
        { set: C, value: '2' },
        { wait: 3000 },
        { say: 'TYPE L(x) = 2, R(x) = x\nA flat piece meets a line at (2, 2):\ncontinuous, with a corner.' },
        { set: L, value: '2' },
        { set: R, value: 'x' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Building a piecewise function',
      content: `The calculator builds a function from two pieces and one break point $c$:

$$p(x) = \\begin{cases} L(x) & x < c \\\\ R(x) & x \\geq c \\end{cases}$$

Type the formula used on the left in the $L(x)$ box, the formula used on the right in the $R(x)$ box, and the break point in **Break at x =**. Each piece can be any formula: a constant, a line, a parabola, a root, a sine.

The graph shows each piece only on its own side. Change the break point and the place where one formula hands over to the other slides along the $x$-axis.`,
    },
    read: {
      title: 'Reading the answer',
      content: `**The function** shows $p(x)$ in the usual brace notation, each formula with the condition that tells when it is used.

**At the break** gives one of three verdicts:

- **Continuous and smooth**: the pieces meet at the same height and with the same slope.
- **Continuous, with a corner**: they meet at the same height, but the slope changes suddenly.
- **Jump of** a given size: the left piece heads for one height and the right piece starts at another. The size is the distance between the two.

On the graph the left piece is blue and the right piece amber. At the break, the right piece carries a **filled** dot, because $x = c$ belongs to it; the left piece ends in a **hollow** dot, because it stops just short of $c$. When the pieces join, the two dots coincide.

**How it was found** gives the two heights at the break, the two slopes when they matter, and, for a jump, the number that would close it.`,
    },
    meaning: {
      title: 'What a piecewise function is',
      content: `A **piecewise function** is a single function defined by different formulas on different parts of its domain. To evaluate it, first decide which part the input is in, then use that part's formula.

For

$$p(x) = \\begin{cases} x^2 & x < 1 \\\\ 2x - 1 & x \\geq 1 \\end{cases}$$

$p(-2)$ uses the first line, since $-2 < 1$: $p(-2) = 4$. $p(3)$ uses the second: $p(3) = 5$. And $p(1)$ uses the second too, because the condition $x \\geq 1$ includes $1$: $p(1) = 1$.

It is still one function: every input gets exactly one output, because the conditions do not overlap.`,
    },
    ownership: {
      title: 'Who owns the break point',
      content: `Exactly one piece must include the break point, otherwise the function would have two values there, or none.

In this calculator the right piece owns it: the conditions are $x < c$ and $x \\geq c$. On the graph that is the filled dot at the start of the right piece and the hollow dot at the end of the left one.

The choice matters only when there is a jump. If the pieces meet at the same height, the value at $c$ is the same whichever piece supplies it.`,
    },
    continuity: {
      title: 'Continuity at the break',
      content: `A piecewise function is **continuous** at the break when the graph can be drawn through it without lifting the pen. That needs the two pieces to arrive at the same height:

$$\\lim_{x \\to c^-} L(x) = R(c).$$

With $L(x) = x + 1$, $R(x) = x - 1$ and $c = 0$: the left piece heads for $1$, the right piece starts at $-1$. The heights differ, so there is a **jump** of $2$, and the limit of $p$ at $0$ does not exist.

To make two pieces fit, set the heights equal and solve. For $L(x) = x^2$ and $R(x) = x + k$ at $c = 1$: $1 = 1 + k$, so $k = 0$.`,
    },
    corners: {
      title: 'Corners and smooth joins',
      content: `Meeting at the same height is not the whole story. $|x|$ is the piecewise function with $L(x) = -x$, $R(x) = x$ and break at $0$. The pieces meet at $(0,\\ 0)$, but the slope is $-1$ on the left and $1$ on the right: the graph has a **corner**, and the function has no derivative there.

A join is **smooth** when the slopes agree as well. $x^2$ and $2x - 1$ at $c = 1$ both have the value $1$ and both have the slope $2$: the line continues the parabola as its tangent, and the eye cannot find the break.

So there are two conditions, one after the other: equal heights for continuity, then equal slopes for smoothness.`,
    },
    uses: {
      title: 'Where piecewise functions appear',
      content: `- **Absolute value**: $|x|$ is $-x$ for $x < 0$ and $x$ for $x \\geq 0$.
- **Step functions**: a constant on each stretch, with a jump between them, such as a postage price by weight.
- **Rates that change at a threshold**: a tax of one percentage up to some income and a higher one above it; a phone plan with a flat fee up to a limit and a charge per unit after it.
- **Motion in stages**: a constant speed, then braking.

In each case the rule itself changes at a known point, and a single formula would hide that.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Using both formulas at the break.** Only the piece whose condition includes $c$ gives the value there.
- **Drawing each formula over the whole axis.** Each piece is drawn only where its condition holds.
- **Forgetting the dots.** A hollow dot marks a height that is approached but not taken; a filled dot marks the actual value.
- **Calling a corner a discontinuity.** $|x|$ is continuous at $0$; it is only not smooth.
- **Checking continuity with the wrong value.** Compare what the left piece heads for at $c$ with what the right piece gives at $c$, not values somewhere nearby.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To drag the break point and the pieces on prepared examples, open the [Piecewise Functions](!/functions/visual-tools/piecewise) visual tool. The theory is in the lesson on [piecewise functions](!/functions/piecewise).

To draw a function with three or more pieces, type each one as its own row with a condition in braces in the [Graphing Calculator](!/functions/calculators/graphing-calculator). The domain of each piece on its own can be checked with the [Domain Calculator](!/functions/calculators/domain-calculator).`,
    },
  }

  const seoData = {
    title: 'Piecewise Function Calculator | Graph and Continuity | Learn Math Class',
    description: 'Build and graph a piecewise function from two formulas and a break point. See whether it is continuous, has a corner, or jumps, and by how much. Free.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators/piecewise-function-calculator',
    name: 'Piecewise Function Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="58" x2="74" y2="58" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="68" stroke="#B5D4F4" stroke-width="0.9"/><line x1="38" y1="24" x2="38" y2="58" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 10 46 L 38 24" fill="none" stroke="#85B7EB" stroke-width="1.9"/><circle cx="38" cy="24" r="2.8" fill="#85B7EB"/><path d="M 40.6 44 Q 56 44 70 14" fill="none" stroke="#FAC775" stroke-width="1.9"/><circle cx="38" cy="44" r="2.8" fill="none" stroke="#FAC775" stroke-width="1.6"/></svg>`,
    hubDescription: "Build a piecewise function from two formulas and a break point and see it drawn. The calculator says whether the pieces join smoothly, meet in a corner or jump, and by how much.",
    category: 'Piecewise Functions',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function PiecewiseFunctionCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="piecewise" initial={demos[id].initial} input="text" height={500} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'building-a-piecewise-function', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-a-piecewise-function-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$x^2$ for $x < 1$ (blue), then $2x - 1$ from $1$ on (amber).')] },
    { id: 'who-owns-the-break-point', title: c.ownership.title, link: '', content: [c.ownership.content, picture('step', 'A step from $1$ to $3$ at $x = 2$: the value there is $3$, the filled dot.')] },
    { id: 'continuity-at-the-break', title: c.continuity.title, link: '', content: [c.continuity.content, picture('jump', '$x + 1$ on the left, $x - 1$ on the right: a jump of $2$ at $0$.')] },
    { id: 'corners-and-smooth-joins', title: c.corners.title, link: '', content: [c.corners.content, picture('corner', '$|x|$ as two pieces: continuous at $0$, with a corner.')] },
    { id: 'where-piecewise-functions-appear', title: c.uses.title, link: '', content: [c.uses.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Piecewise Function Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="piecewise" initial={{ f: 'x^2', g: 'x + 2', x0: 1 }} calculatorHref="/functions/calculators/graphing-calculator" height={620} />
    </CalculatorPage>
  )
}
