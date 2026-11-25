import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { ExplorerShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'
import { savedScenesForTools } from '@/app/components/graph-studio/saved-scenes'


export async function getStaticProps() {

  const keyWords = [
    'function explorer',
    'function analyzer',
    'domain and range',
    'roots of a function',
    'derivative graph',
    'compare functions',
    'function properties',
    'asymptotes',
    'increasing and decreasing',
    'concavity',
  ]

  // ---------------- pictures for the sections without a demo ----------------
  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A'
  const pt = (x, y, label, extra = {}) => ({ type: 'point', x, y, label, style: 'solid', color: NAVY, ...extra })
  const pictures = {
    markers: scenePicture({ expressions: ['y = x^3/4 - 3x/2'], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, {
      ...size,
      annotations: [
        { type: 'point', x: -Math.SQRT2, y: Math.SQRT2, label: 'highest', style: 'solid' },
        { type: 'point', x: Math.SQRT2, y: -Math.SQRT2, label: 'lowest', style: 'solid' },
        { type: 'point', x: 0, y: 0, label: 'root' },
        { type: 'point', x: -Math.sqrt(6), y: 0 },
        { type: 'point', x: Math.sqrt(6), y: 0 }
      ]
    }),
    compare: scenePicture({ expressions: ['y = x^2/2 - 2', { text: 'y = x', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, {
      ...size,
      annotations: [
        { type: 'point', x: 1 - Math.sqrt(5), y: 1 - Math.sqrt(5), style: 'solid', color: AMBER },
        { type: 'point', x: 1 + Math.sqrt(5), y: 1 + Math.sqrt(5), style: 'solid', color: AMBER }
      ]
    }),
    asymptote: scenePicture({ expressions: ['y = 1/(x - 2)'], view: { cx: 2, cy: 0, ux: 0.025, uy: 0.025 } }, {
      ...size,
      annotations: [
        { type: 'vline', x: 2, label: 'x = 2' },
        { type: 'hline', y: 0, label: 'y = 0' },
        pt(0, -0.5, '(0, −0.5)')
      ]
    }),
    derivative: scenePicture({ expressions: ['y = x^3 - 3x', { text: 'y = 3x^2 - 3', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.022, uy: 0.022 } }, {
      ...size,
      annotations: [pt(-1, 2, 'max'), pt(1, -2, 'min'), pt(-1, 0, '', { color: AMBER }), pt(1, 0, '', { color: AMBER })]
    }),
    inverse: scenePicture({ expressions: ['y = e^x', { text: 'y = ln(x)', color: AMBER }, { text: 'y = x', color: '#94A3B8' }], view: { cx: 0.5, cy: 0.5, ux: 0.022, uy: 0.022 } }, {
      ...size,
      annotations: [pt(0, 1, '(0, 1)'), pt(1, 0, '(1, 0)', { color: AMBER })]
    })
  }

  const instructions = [
    'Type a function of $x$ in the expression box, for example $x^3 - 3x$ or $\\dfrac{1}{x - 2}$. The graph, the family badge and every panel update as you type. [Learn more about what the explorer shows](!#what-the-explorer-shows)',
    'Use the tabs on the right edge: **Properties** (domain, range, roots, symmetry, continuity, asymptotes, rising and falling, bending, boundedness, inverse), **Transformations**, **Calculus** (derivatives, antiderivative, tangent line) and **Theory** (pages to read next).',
    'The switches on the left draw $f\'$, $f\'\'$, the antiderivative and the inverse, and mark roots, highest and lowest points, inflection points, asymptotes, the tangent line and a shaded area. [Learn more about the marks on the graph](!#marks-on-the-graph)',
    'A letter other than $x$, such as $a$ in $a\\sin(x)$, gets a slider under the expression box. [Learn more about parameters](!#parameters)',
    '**Compare** opens a second box for a function $g$: both are drawn, their meeting points are marked, and the Compare tab says which is higher where. [Learn more about comparing](!#comparing-two-functions)',
    '**Animate** sends a point along the graph. [Learn more about the moving point](!#a-point-that-moves-along-the-graph)',
    '**Open in Calculator** takes the function, with its sliders, to the [Graphing Calculator](!/functions/calculators/graphing-calculator).',
  ]

  // ---------------- recorded demos (ToolDemoPlayer v3) ----------------
  // Each demo is its own explorer with plain-text boxes (input="text") and no
  // link read, so it never touches the reader's explorer above.
  const F = 'input[aria-label="Function of x"]'
  const G = 'input[aria-label="Second function of x, to compare with"]'
  const demos = {
    read: {
      title: 'Reading the Properties tab',
      expression: 'x^3 - 3x',
      script: [
        { say: 'f(x) = x³ − 3x\nA cubic. Domain and range: all real numbers.' },
        { wait: 2400 },
        { say: 'ROOTS −1.732, 0, 1.732\nThat is −√3, 0 and √3.\nThe sign chart shows − + − +.' },
        { wait: 2800 },
        { say: 'RISING AND FALLING\nUp to x = −1, down to x = 1, then up.\nLocal max (−1, 2), local min (1, −2).' },
        { wait: 3000 },
        { say: 'TYPE 1/(x - 2)\nA rational function.' },
        { set: F, value: '1/(x - 2)' },
        { wait: 2200 },
        { say: 'DOMAIN ℝ \\ {2}\nNo roots; y-intercept (0, −0.5);\none vertical asymptote.' },
        { wait: 3000 },
      ],
    },
    marks: {
      title: 'Marks on the graph',
      expression: 'x^3/4 - 3x/2',
      script: [
        { say: 'ON FROM THE START\nRoots, the highest and lowest points,\nand the tangent at the pointer.' },
        { wait: 2600 },
        { say: 'PRESS Inflection points\nWhere the bending changes: x = 0.' },
        { click: 'button[aria-label="Inflection points"]' },
        { wait: 2000 },
        { say: 'PRESS Derivative\nThe curve of f′ is drawn too.\nIt is 0 under the max and the min.' },
        { click: 'button[aria-label="Derivative"]' },
        { wait: 2600 },
        { say: 'PRESS Second derivative\nf″ crosses 0 under\nthe inflection point.' },
        { click: 'button[aria-label="Second derivative"]' },
        { wait: 2600 },
        { say: 'PRESS Reset\nEvery mark and extra curve goes.' },
        { click: 'button[aria-label="Reset"]' },
        { wait: 1600 },
      ],
    },
    calculus: {
      title: 'The Calculus tab',
      expression: 'x^3 - 3x',
      script: [
        { say: 'OPEN the Calculus tab\nThe derivative as a formula.' },
        { click: 'button[aria-label="Calculus tab"]' },
        { wait: 2000 },
        { say: "f′(x) = 3x² − 3\nZero at x = −1 and x = 1:\nthe critical points." },
        { wait: 2800 },
        { say: "SECOND DERIVATIVE f″(x) = 6x\nNegative left of 0, positive right of it." },
        { wait: 2600 },
        { say: 'TYPE x^4 - 2x^2\nThe panel follows at once:\nf′(x) = 4x³ − 4x.' },
        { set: F, value: 'x^4 - 2x^2' },
        { wait: 2800 },
      ],
    },
    params: {
      title: 'Sliders for parameters',
      expression: 'a sin(b x)',
      script: [
        { say: 'f(x) = a sin(bx)\nTwo letters, two sliders.' },
        { wait: 2000 },
        { say: 'DRAG a → 3\nThe wave is three times as tall.\nRange: −3 to 3.' },
        { slide: { range: 0 }, to: 3, ms: 1600 },
        { wait: 2000 },
        { say: 'DRAG b → 2\nTwice as many waves:\nthe period halves to π.' },
        { slide: { range: 1 }, to: 2, ms: 1600 },
        { wait: 2400 },
      ],
    },
    compare: {
      title: 'Comparing two functions',
      expression: 'x^2/2 - 2',
      script: [
        { say: 'PRESS Compare\nA second box opens with g(x) = x,\nand the Compare tab opens.' },
        { click: { button: 'Compare' } },
        { wait: 2400 },
        { say: 'WHERE THEY MEET\n1 − √5 and 1 + √5,\nabout −1.236 and 3.236.' },
        { wait: 2800 },
        { say: 'WHICH IS HIGHER\ng between the meeting points,\nf outside them.' },
        { wait: 2800 },
        { say: 'TYPE g(x) = x + 4\nThe line moves up; now they meet\nat 1 ± √13: −2.606 and 4.606.' },
        { set: G, value: 'x + 4' },
        { wait: 3000 },
      ],
    },
    move: {
      title: 'A point that moves along the graph',
      expression: 'sin(x)',
      script: [
        { say: 'PRESS Animate\nA point sets off along sin x,\nshowing x, f(x) and f′(x).' },
        { click: { button: 'Animate' } },
        { wait: 3600 },
        { say: 'PRESS ❚❚\nThe point stops where it is.' },
        { click: 'button[aria-label="Pause the moving point"]' },
        { wait: 1600 },
        { say: 'DRAG the bar to x = 1.57\nThe top of the wave:\nf(x) = 1 and f′(x) = 0.' },
        { slide: { range: 0 }, to: 1.5708, ms: 1600 },
        { wait: 2400 },
      ],
    },
  }

  // ---------------- the sections ----------------
  const sectionsContent = {
    shows: {
      title: 'What the explorer shows',
      content: `The explorer looks at one function of $x$ in depth. Everything it reports comes from one analysis of the function, so the panels and the marks on the graph always agree.

The badge beside the expression box names the family: linear, quadratic, cubic, rational, exponential, trigonometric and so on. The **Properties** tab answers, one heading at a time, the questions a lesson asks about a function, and each heading opens to show the details and links to the pages that explain them. The **Calculus** tab gives derivatives and the antiderivative, the **Transformations** tab lists the operations that build new functions from $f$, and the **Theory** tab lists pages worth reading next.`,
    },
    domain: {
      title: 'Domain and range',
      content: `The **domain** is the set of inputs the formula accepts. The explorer finds where the formula breaks down — a zero in a denominator, a negative number under a square root, a non-positive number inside a logarithm — and leaves those inputs out. For $\\dfrac{1}{x - 2}$ the domain is $\\mathbb{R} \\setminus \\{2\\}$; for $\\sqrt{x}$ it is $[0, \\infty)$.

The **range** is the set of outputs the function actually reaches. For $x^3 - 3x$ both are all real numbers; for $\\sin x$ the range is $[-1, 1]$. The range is worked out from the graph's values, so very large or very small outputs are reported as far as the window allows. The [Domain of a Function](!/functions/visual-tools/domain) and [Range of a Function](!/functions/visual-tools/range) tools show both ideas step by step.`,
    },
    roots: {
      title: 'Roots, intercepts and sign',
      content: `The **roots** are the inputs where $f(x) = 0$, the points where the graph meets the $x$-axis. The **$y$-intercept** is $(0, f(0))$, when $0$ is in the domain. For $x^3 - 3x = x(x^2 - 3)$ the roots are $-\\sqrt{3} \\approx -1.732$, $0$ and $\\sqrt{3} \\approx 1.732$, and the $y$-intercept is $(0, 0)$.

Under the numbers, a sign chart shows where $f$ is positive and where it is negative. The signs change only at roots and at breaks in the domain, so the chart for $x^3 - 3x$ reads $-, +, -, +$. To find roots on an interval with the steps shown, use the [Roots of a Function Calculator](!/functions/calculators/roots-of-a-function).`,
    },
    symmetry: {
      title: 'Symmetry and periodicity',
      content: `A function is **even** when $f(-x) = f(x)$, so its graph is a mirror image in the $y$-axis, like $x^2$ or $\\cos x$. It is **odd** when $f(-x) = -f(x)$, so turning the graph half a turn about the origin gives the same graph, like $x^3 - 3x$ or $\\sin x$. Most functions are neither.

A function is **periodic** when its graph repeats: $\\sin x$ and $\\cos x$ repeat every $2\\pi$, $\\tan x$ every $\\pi$. The explorer reports the period it finds. The [Symmetry of Functions](!/functions/visual-tools/symmetry) tool shows the mirror and the half turn on the graph.`,
    },
    asymptotes: {
      title: 'Continuity and asymptotes',
      content: `The explorer says whether $f$ is **continuous** — drawn without lifting the pen — or has gaps, and where they are.

A **vertical asymptote** is a line $x = c$ that the graph climbs or falls along without end, usually where a denominator is zero. A **horizontal asymptote** is a level $y = L$ that the graph settles towards far to the left or right. For $\\dfrac{1}{x - 2}$ the vertical asymptote is $x = 2$ and the horizontal one is $y = 0$: the function is never zero, and it has no value at $2$. The **Asymptotes** switch on the left draws them as dashed lines.`,
    },
    shape: {
      title: 'Rising, falling and bending',
      content: `**Monotonicity** says where the function rises and where it falls. For $x^3 - 3x$ it rises up to $x = -1$, falls between $-1$ and $1$, and rises again after $1$. Where rising turns to falling there is a **local maximum**, here $(-1, 2)$; where falling turns to rising there is a **local minimum**, here $(1, -2)$.

**Concavity** says which way the graph bends: up, like a cup, or down, like a cap. The point where the bending changes is an **inflection point**; for $x^3 - 3x$ it is the origin. These are the facts a sketch of a curve is built on, and the [Graph Analysis](!/calculus/derivatives/graph-analysis) page explains how derivatives find them.`,
    },
    bounded: {
      title: 'Boundedness and the inverse',
      content: `A function is **bounded** when all its values stay between two fixed numbers: $\\sin x$ stays between $-1$ and $1$, while $x^3 - 3x$ does not.

A function has an **inverse** when no two inputs share an output — it is **one-to-one**. Then the inverse undoes it, and the graph of the inverse is the mirror image of the graph in the line $y = x$. The explorer says whether $f$ is one-to-one; when it is, the **Inverse** switch draws $f^{-1}$. When it is not, like $x^2$, the panel suggests restricting the domain: $x^2$ on $[0, \\infty)$ has the inverse $\\sqrt{x}$. More on this in [Inverse Functions](!/functions/inverse).`,
    },
    marks: {
      title: 'Marks on the graph',
      content: `The switches on the left of the graph add to the picture. The first group draws other curves beside $f$: its derivative $f'$, its second derivative $f''$, its antiderivative, and its inverse when there is one. The second group marks points and lines: roots, highest and lowest points, inflection points, asymptotes, the tangent line at the pointer, and a shaded area under the curve. **Reset** at the bottom turns them all off.

Roots, the highest and lowest points and the tangent line are on when the explorer opens. Each mark matches a line of the Properties tab, so the same root or maximum can be read as a number in the panel and seen as a dot on the graph.`,
    },
    calculus: {
      title: 'The Calculus tab',
      content: `The **Calculus** tab turns the properties into formulas. It gives the derivative $f'(x)$, its value at the pointer and the critical points where it is zero; the second derivative $f''(x)$; the antiderivative and the area under the curve; and the tangent line at the pointer.

For $f(x) = x^3 - 3x$:

$$f'(x) = 3x^2 - 3, \\qquad f''(x) = 6x.$$

$f'$ is zero at $x = \\pm 1$, the maximum and minimum of $f$, and $f''$ changes sign at $0$, the inflection point. For the derivative of any function with the steps, use the [Derivative Calculator](!/calculus/calculators/derivative-calculator).`,
    },
    params: {
      title: 'Parameters',
      content: `Any letter other than $x$ is treated as a number you can change. Type $a\\sin(bx)$ and two sliders appear under the expression box, one for each letter. Every panel follows the sliders, so you can watch the range, the period or the roots change as you move them, or press ▶ to let a slider run on its own.

This is the quickest way to see what each number in a formula does: in $a\\sin(bx)$, $a$ stretches the wave up and down and sets the range $[-|a|, |a|]$, while $b$ squeezes it sideways and sets the period $\\dfrac{2\\pi}{|b|}$.`,
    },
    compare: {
      title: 'Comparing two functions',
      content: `Press **Compare** and a second box opens for a function $g$, filled with $g(x) = x$ to start with; type any function in its place. Both curves are drawn, the points where they meet are marked, and a fifth tab, **Compare**, shows where they meet, which one is higher on each stretch, both values at the pointer, and their main properties side by side.

For $f(x) = \\frac{x^2}{2} - 2$ and $g(x) = x$, the curves meet where $\\frac{x^2}{2} - 2 = x$, that is $x^2 - 2x - 4 = 0$, so $x = 1 \\pm \\sqrt{5}$. The line is higher between the two meeting points and the parabola is higher outside them. To find the area between them, use the [Area Between Curves Calculator](!/calculus/calculators/area-between-curves-calculator).`,
    },
    move: {
      title: 'A point that moves along the graph',
      content: `**Animate** puts a point on the graph of $f$ and sends it along the curve, showing its $x$, the value $f(x)$ and the slope $f'(x)$. ❚❚ stops it and ▶ starts it again, the button beside them changes the speed, and the bar lets you place the point by hand. The tangent line and the values in the Calculus tab follow the same point, which makes the link between the curve and its slope easy to see: the tangent is level at the highest and lowest points and steepest where the curve bends the other way.`,
    },
    views: {
      title: 'Table and map views',
      content: `The buttons above the graph switch between three views of the same function. **Graph** is the usual picture. **Table** lists inputs and outputs, which is useful for checking values by hand. **Map** draws arrows from a row of inputs to a row of outputs, which shows how a function can send two inputs to the same output — the reason some functions have no inverse.`,
    },
    examples: {
      title: 'Examples to try',
      content: `Type these one at a time and read the Properties tab for each:
- $x^2 - 4$: even, two roots, a lowest point, not one-to-one.
- $\\dfrac{x + 1}{x - 1}$: a vertical asymptote at $x = 1$ and a horizontal one at $y = 1$.
- $\\sqrt{x - 3}$: a domain that starts at $3$.
- $e^{-x^2}$: bounded, even, with two inflection points.
- $\\ln x$: domain $(0, \\infty)$, one root at $x = 1$, always rising.
- $\\tan x$: periodic with period $\\pi$, with asymptotes between the branches.
- $|x - 2|$: continuous, but with a sharp corner at $x = 2$.`,
    },
    related: {
      title: 'Related tools',
      content: `To draw several functions, equations and regions on one graph, use the [Graphing Calculator](!/functions/calculators/graphing-calculator). For one property at a time, the visual tools on [domain](!/functions/visual-tools/domain), [range](!/functions/visual-tools/range), [asymptotes](!/functions/visual-tools/asymptotes) and [transformations](!/functions/visual-tools/transformations) explain each step. For calculus, the [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator) and the [Definite Integral Calculator](!/calculus/calculators/definite-integral-calculator) work out the answer with the steps.`,
    },
  }

  const seoData = {
    title: 'Function Explorer | Domain, Range, Roots, Derivative | Learn Math Class',
    description: 'Explore any function of x: domain, range, roots, symmetry, asymptotes, increasing and decreasing intervals, concavity, derivatives and comparison with a second function.',
    keywords: keyWords.join(', '),
    url: '/functions/visual-tools/function-explorer',
    name: 'Function Explorer',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`,
    hubDescription: "Type any function of x and read everything about it in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, concavity and derivatives. A second function can be added for comparison.",
    category: 'All-in-One Tools',
    subCategory: '',
  }

  return {
    props: {
      seoData,
      instructions,
      sectionsContent,
      pictures,
      demos,
      savedScenes: savedScenesForTools(),
    },
  }
}


export default function FunctionExplorerPage({ seoData, instructions, sectionsContent, pictures, demos, savedScenes }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <ExplorerShell initialExpression={demos[id].expression} input="text" linkParam={null} height={600} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'what-the-explorer-shows', title: c.shows.title, link: '', content: [demo('read'), c.shows.content] },
    { id: 'domain-and-range', title: c.domain.title, link: '', content: [c.domain.content] },
    { id: 'roots-intercepts-and-sign', title: c.roots.title, link: '', content: [c.roots.content] },
    { id: 'symmetry-and-periodicity', title: c.symmetry.title, link: '', content: [c.symmetry.content] },
    { id: 'continuity-and-asymptotes', title: c.asymptotes.title, link: '', content: [c.asymptotes.content, picture('asymptote', '$y = \\frac{1}{x - 2}$ with its asymptotes $x = 2$ and $y = 0$.')] },
    { id: 'rising-falling-and-bending', title: c.shape.title, link: '', content: [c.shape.content] },
    { id: 'boundedness-and-the-inverse', title: c.bounded.title, link: '', content: [c.bounded.content, picture('inverse', '$e^x$ and its inverse $\\ln x$ are mirror images in the line $y = x$.')] },
    { id: 'marks-on-the-graph', title: c.marks.title, link: '', content: [demo('marks'), c.marks.content, picture('markers', 'Roots and the highest and lowest points of $y = \\frac{x^3}{4} - \\frac{3x}{2}$.')] },
    { id: 'the-calculus-tab', title: c.calculus.title, link: '', content: [demo('calculus'), c.calculus.content, picture('derivative', '$f(x) = x^3 - 3x$ and $f\'(x) = 3x^2 - 3$: $f\'$ is zero under the maximum and the minimum.')] },
    { id: 'parameters', title: c.params.title, link: '', content: [demo('params'), c.params.content] },
    { id: 'comparing-two-functions', title: c.compare.title, link: '', content: [demo('compare'), c.compare.content, picture('compare', 'Comparing $f(x) = \\frac{x^2}{2} - 2$ with $g(x) = x$: the two meeting points.')] },
    { id: 'a-point-that-moves-along-the-graph', title: c.move.title, link: '', content: [demo('move'), c.move.content] },
    { id: 'table-and-map-views', title: c.views.title, link: '', content: [c.views.content] },
    { id: 'examples-to-try', title: c.examples.title, link: '', content: [c.examples.content] },
    { id: 'related-tools', title: c.related.title, link: '', content: [c.related.content] },
  ]

  return (
    <CalculatorPage seoData={seoData} title="Function Explorer" instructions={instructions} sections={sections}>
      <ExplorerShell
        initialExpression="x^3 - 3x"
        calculatorHref="/functions/calculators/graphing-calculator"
        savedScenes={savedScenes}
      />
    </CalculatorPage>
  )
}
