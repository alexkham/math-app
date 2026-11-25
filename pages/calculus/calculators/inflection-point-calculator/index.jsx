import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'inflection point calculator',
    'concavity calculator',
    'concave up and concave down calculator',
    'find inflection points',
    'intervals of concavity',
    'second derivative test for concavity',
    'points of inflection',
    'inflection point with graph',
    'concave up concave down intervals',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', AMBER = '#B45309', NAVY = '#06357A'
  const up = (from, to) => ({ type: 'xBand', from, to, color: BLUE, opacity: 0.07 })
  const down = (from, to) => ({ type: 'xBand', from, to, color: AMBER, opacity: 0.09 })
  const pt = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, ...(label ? { label } : {}) })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^3 - 3x'], view: { cx: 0, cy: 0, ux: 0.012, uy: 0.02 } }, { ...size, annotations: [down(-100, 0), up(0, 100), pt(0, 0, 'inflection (0, 0)')] }),
    tangent: scenePicture({ expressions: ['y = x^3 - 3x', { text: 'y = -3x', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.008, uy: 0.016 } }, { ...size, annotations: [pt(0, 0)] }),
    quartic: scenePicture({ expressions: ['y = x^4/4'], view: { cx: 0, cy: 1.5, ux: 0.01, uy: 0.012 } }, { ...size, annotations: [up(-100, 100), { type: 'point', x: 0, y: 0, color: NAVY, radius: 5, label: "f'' = 0, no inflection" }] }),
    bell: scenePicture({ expressions: ['y = e^(-x^2)'], view: { cx: 0, cy: 0.5, ux: 0.011, uy: 0.005 } }, { ...size, annotations: [up(-100, -Math.SQRT1_2), down(-Math.SQRT1_2, Math.SQRT1_2), up(Math.SQRT1_2, 100), pt(-Math.SQRT1_2, Math.exp(-0.5)), pt(Math.SQRT1_2, Math.exp(-0.5))] }),
    break: scenePicture({ expressions: ['y = 1/x'], view: { cx: 0, cy: 0, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [down(-100, 0), up(0, 100), { type: 'vline', x: 0, dashed: true, color: '#DC2626', width: 1 }] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^3 - 3x$ or $e^{-x^2}$. [Learn more about finding inflection points](!#finding-inflection-points)',
    'Read the inflection points as coordinates $(x,\\ y)$ under **Inflection points**.',
    'Read where the graph is **concave up** and where it is **concave down**, in interval notation. [Learn more about reading the answer](!#reading-the-answer)',
    'Look at the graph: blue bands are concave up, amber bands are concave down, and each inflection point is a dot on the curve where the colour changes.',
    '**How it was found** gives $f\'\'(x)$ and its sign on each interval.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Find inflection points',
      initial: { f: 'x^3 - 3x' },
      script: [
        { say: 'f(x) = x³ − 3x\nf″(x) = 6x changes sign at 0.\nInflection point: (0, 0).' },
        { set: field, value: 'x^3 - 3x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^4 - 4x^3\nf″ = 12x² − 24x: zero at 0 and 2.\nTwo inflection points.' },
        { set: field, value: 'x^4 - 4x^3' },
        { wait: 3000 },
        { say: 'TYPE f(x) = e^(-x^2)\nThe bell curve bends down\nbetween −0.7071 and 0.7071.' },
        { set: field, value: 'e^(-x^2)' },
        { wait: 3000 },
        { say: 'TYPE f(x) = sin(x)\nAn inflection point at every\nmultiple of π.' },
        { set: field, value: 'sin(x)' },
        { wait: 2800 },
      ],
    },
    none: {
      title: 'Second derivative zero is not enough',
      initial: { f: 'x^4' },
      script: [
        { say: 'f(x) = x⁴\nf″(0) = 0, but f″ ≥ 0 everywhere.\nNo inflection point.' },
        { set: field, value: 'x^4' },
        { wait: 3000 },
        { say: 'TYPE f(x) = x^2\nf″ = 2, always positive.\nConcave up everywhere.' },
        { set: field, value: 'x^2' },
        { wait: 2600 },
        { say: 'TYPE f(x) = 1/x\nThe bending changes at 0,\nbut 0 is not on the graph.' },
        { set: field, value: '1/x' },
        { wait: 3000 },
        { say: 'TYPE f(x) = cbrt(x)\nf″ does not exist at 0, yet the\nbending changes: (0, 0) counts.' },
        { set: field, value: 'cbrt(x)' },
        { wait: 3000 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding inflection points',
      content: `Type the function in the $f(x)$ box. The calculator works out the second derivative, finds where the bending of the graph changes, and lists those points with both coordinates.

It also gives the full picture of concavity: the intervals where the graph is concave up and the intervals where it is concave down. On the graph these are the blue and amber bands.

Powers, roots, fractions, $e^x$, $\\ln$, the trigonometric functions and $|x|$ can all be used. The function is studied for $x$ between $-10$ and $10$.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Inflection points** are given as points of the graph, $(x,\\ f(x))$, not just as $x$ values.
- **Concave up on** and **Concave down on** use open intervals. $(0,\\ \\infty)$ means every $x$ greater than $0$; the symbol $\\cup$ joins separate stretches.
- **Second derivative** shows $f''(x)$ when it has a reasonably short formula.

For a wave such as $\\sin(x)$ the pattern repeats without end. The calculator lists the points and intervals nearest to $0$ and ends the list with dots.

**How it was found** picks one $x$ in each interval and gives the value of $f''$ there, so you can see the sign for yourself.`,
    },
    meaning: {
      title: 'Concave up, concave down',
      content: `A graph is **concave up** on an interval when it bends upward, like a cup. Its slope is increasing, and the graph lies above its tangent lines.

A graph is **concave down** when it bends downward, like a cap. Its slope is decreasing, and the graph lies below its tangent lines.

The second derivative measures how the slope changes, so it decides which is which:

- $f''(x) > 0$ on an interval: concave up there.
- $f''(x) < 0$ on an interval: concave down there.

For $f(x) = x^3 - 3x$, $f''(x) = 6x$ is negative for $x < 0$ and positive for $x > 0$: concave down on the left, concave up on the right.`,
    },
    inflection: {
      title: 'What an inflection point is',
      content: `An **inflection point** is a point of the graph where the concavity changes, from up to down or from down to up.

At such a point the graph crosses its own tangent line: it lies on one side of the tangent before the point and on the other side after it. The picture shows $x^3 - 3x$ with its tangent at $(0,\\ 0)$.

An inflection point is also where the slope stops decreasing and starts increasing, or the reverse. So it is a point where $f'$ has a local maximum or minimum: the place where the graph is steepest, or least steep, nearby.`,
    },
    byhand: {
      title: 'Finding them by hand',
      content: `1. **Differentiate twice** to get $f''(x)$.
2. **Find the candidates**: the $x$ in the domain where $f''(x) = 0$ or $f''(x)$ does not exist.
3. **Check the sign of $f''$** on each side of every candidate, with a test value in each interval.
4. **Keep the candidates where the sign changes.** Those are the inflection points.
5. **Find the $y$ coordinate** by putting each $x$ into $f$, not into $f''$.

Example: $f(x) = x^4 - 4x^3$. $f'(x) = 4x^3 - 12x^2$ and $f''(x) = 12x^2 - 24x = 12x(x - 2)$, zero at $x = 0$ and $x = 2$. The sign of $f''$ is $+$ for $x < 0$, $-$ between $0$ and $2$, and $+$ for $x > 2$. Both candidates are inflection points: $(0,\\ 0)$ and $(2,\\ -16)$.`,
    },
    notenough: {
      title: 'A zero of the second derivative is only a candidate',
      content: `$f''(c) = 0$ does not make $c$ an inflection point. The sign of $f''$ has to change there.

For $f(x) = x^4$, $f''(x) = 12x^2$ is $0$ at $x = 0$ but positive on both sides. The graph is concave up everywhere, and there is no inflection point. The calculator says so in **How it was found**.

In the other direction, $f''$ need not be $0$ at an inflection point. For $f(x) = \\sqrt[3]{x}$ the second derivative does not exist at $0$, yet the graph is concave up on the left and concave down on the right, so $(0,\\ 0)$ is an inflection point.`,
    },
    breaks: {
      title: 'Changes of concavity that are not inflection points',
      content: `An inflection point has to be a point of the graph. If the concavity changes across an $x$ where the function has no value, there is nothing to call an inflection point.

$f(x) = \\dfrac{1}{x}$ is concave down for $x < 0$ and concave up for $x > 0$. The change happens across the vertical asymptote at $x = 0$, which is not in the domain. The answer is **none**, with both intervals still listed.

The same happens at holes and at the ends of a domain.`,
    },
    uses: {
      title: 'Concavity and the shape of a graph',
      content: `Concavity is the second half of sketching a curve. The first derivative says whether the graph rises or falls; the second says how it bends while doing so.

- Rising and concave up: climbing faster and faster.
- Rising and concave down: still climbing, but levelling off.
- Falling and concave down: dropping faster and faster.
- Falling and concave up: still dropping, but levelling off.

It also classifies critical points. If $f'(c) = 0$ and $f''(c) > 0$, the graph is cupped there and $c$ is a local minimum; if $f''(c) < 0$, a local maximum. This is the **second derivative test**.

In applications an inflection point marks a turn in the trend: the moment growth is fastest, or the point of diminishing returns.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Stopping at $f'' = 0$.** Always check that the sign changes; $x^4$ at $0$ is the standard trap.
- **Using $f'$ instead of $f''$.** Zeros of $f'$ are critical points; zeros of $f''$ are candidates for inflection points.
- **Putting $x$ into $f''$ for the $y$ coordinate.** The point is $(c,\\ f(c))$.
- **Counting a change across an asymptote.** $\\dfrac{1}{x}$ has no inflection point.
- **Using closed intervals.** Concavity is stated on open intervals; the inflection point itself belongs to neither side.
- **Confusing concave down with decreasing.** $-x^2$ for $x < 0$ is concave down and increasing.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To slide a point along a curve and see the gap between the curve and its tangent change side, open the [Inflection Points](!/calculus/visual-tools/inflection-points) visual tool. The theory is in the lessons on [higher-order derivatives](!/calculus/derivatives/higher-order) and [graph analysis](!/calculus/derivatives/graph-analysis).

Peaks and valleys are found by the [Critical Points Calculator](!/calculus/calculators/critical-points-calculator). The first derivative as a formula comes from the [Derivative Calculator](!/calculus/calculators/derivative-calculator). For concavity together with every other property of one function, use the [Function Explorer](!/functions/visual-tools/function-explorer).`,
    },
  }

  const seoData = {
    title: 'Inflection Point Calculator | Concavity Intervals with Graph | Learn Math Class',
    description: 'Find the inflection points of any function and the intervals where it is concave up or concave down, from the second derivative, with the concavity shaded on the graph.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/inflection-point-calculator',
    name: 'Inflection Point Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 54 Q 28 10 40 34" fill="none" stroke="#85B7EB" stroke-width="1.9"/><path d="M 40 34 Q 52 58 70 14" fill="none" stroke="#97C459" stroke-width="1.9"/><line x1="40" y1="34" x2="40" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><circle cx="40" cy="34" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type any function and get its inflection points and the intervals where it is concave up and concave down, worked out from the second derivative. The concavity is shaded on the graph.",
    category: 'Applications of Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function InflectionPointCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="concavity" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-inflection-points', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'concave-up-and-concave-down', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$x^3 - 3x$: concave down on the left (amber), concave up on the right (blue).')] },
    { id: 'what-an-inflection-point-is', title: c.inflection.title, link: '', content: [c.inflection.content, picture('tangent', 'At the inflection point the curve crosses its tangent $y = -3x$.')] },
    { id: 'finding-them-by-hand', title: c.byhand.title, link: '', content: [c.byhand.content] },
    { id: 'a-zero-is-only-a-candidate', title: c.notenough.title, link: '', content: [demo('none'), c.notenough.content, picture('quartic', '$\\frac{x^4}{4}$: the second derivative is $0$ at the bottom, and the curve is concave up on both sides.')] },
    { id: 'changes-that-are-not-inflection-points', title: c.breaks.title, link: '', content: [c.breaks.content, picture('break', '$\\frac{1}{x}$ changes concavity across $x = 0$, where it has no point.')] },
    { id: 'concavity-and-the-shape-of-a-graph', title: c.uses.title, link: '', content: [c.uses.content, picture('bell', '$e^{-x^2}$: concave down around the peak, concave up in the two tails.')] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Inflection Point Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="concavity" initial={{ f: 'x^3 - 3x' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
