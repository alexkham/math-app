import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'area between curves calculator',
    'area between two curves',
    'area enclosed by curves',
    'intersection points',
    'integral of the difference',
    'area between graphs',
    'region between curves',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A'
  const between = (f, g, a, b, n = 160) => {
    const top = [], bottom = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; top.push([x, f(x)]); bottom.push([x, g(x)]); }
    return { type: 'polygon', points: [...top, ...bottom.reverse()], color: '#2563EB', opacity: 0.2, stroke: 'rgba(37, 99, 235, 0.5)' };
  }
  const pt = (x, y) => ({ type: 'point', x, y, style: 'solid', color: NAVY })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x + 2', { text: 'y = x^2', color: AMBER }], view: { cx: 0.5, cy: 2, ux: 0.014, uy: 0.014 } }, { ...size, annotations: [between(x => x + 2, x => x * x, -1, 2), pt(-1, 1), pt(2, 4)] }),
    crossing: scenePicture({ expressions: ['y = x^3', { text: 'y = x', color: AMBER }], view: { cx: 0, cy: 0, ux: 0.009, uy: 0.009 } }, { ...size, annotations: [between(x => x ** 3, x => x, -1, 0), between(x => x, x => x ** 3, 0, 1), pt(-1, -1), pt(0, 0), pt(1, 1)] }),
    sideways: scenePicture({ expressions: ['x = y^2', { text: 'y = x - 2', color: AMBER }], view: { cx: 2, cy: 0.5, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [pt(1, -1), pt(4, 2)] })
  }

  const instructions = [
    'Type the two functions in the $f(x)$ and $g(x)$ boxes, for example $x^2$ and $x + 2$. [Learn more about finding the area](!#finding-the-area)',
    'Type the interval in **From a** and **To b**. To find the area enclosed by the two curves, use the points where they meet as $a$ and $b$; the calculator lists those points.',
    'Read the area under **Area**. The region between the curves is shaded, and the meeting points are marked. [Learn more about reading the answer](!#reading-the-answer)',
    'Change either function or either limit and the area follows at once.',
  ]

  const f = 'input[aria-label="The function f(x)"]', g = 'input[aria-label="The second function g(x)"]'
  const a = 'input[aria-label="From a"]', b = 'input[aria-label="To b"]'
  const demos = {
    find: {
      title: 'Area enclosed by two curves',
      initial: { f: 'x + 2', g: 'x^2', a: -3, b: 3 },
      script: [
        { say: 'f(x) = x + 2, g(x) = x²\nThey meet at x = −1 and x = 2.\nThe meeting points are listed.' },
        { set: f, value: 'x + 2' },
        { set: g, value: 'x^2' },
        { wait: 2600 },
        { say: 'SET From a = −1, To b = 2\nThe enclosed region only:\narea 4.5.' },
        { set: a, value: '-1' },
        { set: b, value: '2' },
        { wait: 2600 },
        { say: 'TYPE g(x) = x^2 - 1, from −3 to 3\nThe parabola moves down.\nNew meeting points: −1.3028 and 2.3028.' },
        { set: g, value: 'x^2 - 1' },
        { set: a, value: '-3' },
        { set: b, value: '3' },
        { wait: 2800 },
        { say: 'SET a and b to those points\nThe new enclosed region:\narea ≈ 7.812.' },
        { set: a, value: '-1.3028' },
        { set: b, value: '2.3028' },
        { wait: 2800 },
      ],
    },
    read: {
      title: 'When the curves cross',
      initial: { f: 'x^3', g: 'x', a: -1, b: 1 },
      script: [
        { say: 'f(x) = x³, g(x) = x, from −1 to 1\nThey cross at −1, 0 and 1.' },
        { set: f, value: 'x^3' },
        { set: g, value: 'x' },
        { wait: 2600 },
        { say: 'TWO PIECES\nf is on top on the left, g on the right.\nThe area counts both: 0.5.' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sin(x), g(x) = cos(x)\nFrom 0 to π: they cross once,\nat π/4.' },
        { set: f, value: 'sin(x)' },
        { set: g, value: 'cos(x)' },
        { set: b, value: '3.1416' },
        { set: a, value: '0' },
        { wait: 2800 },
        { say: 'AREA = 2√2 ≈ 2.8284\nBoth pieces count as positive.' },
        { wait: 2400 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the area',
      content: `Type two functions and an interval. The calculator shades the region between the two curves from $x = a$ to $x = b$, gives its area, and lists every point between $a$ and $b$ where the curves meet.

For the area **enclosed** by two curves, the interval runs from one meeting point to the next: for $x + 2$ and $x^2$ they meet at $x = -1$ and $x = 2$, and the enclosed area is $4.5$.`,
    },
    read: {
      title: 'Reading the answer',
      content: `The **Area** box gives

$$\\int_a^b |f(x) - g(x)|\\,dx,$$

the size of the shaded region, always positive. Under it, **The curves meet at** lists the meeting points inside the interval, and **How it was found** explains the steps.

When the curves cross inside the interval, the upper curve changes. The calculator takes care of that: every piece of the region counts as positive area, whichever curve is on top.`,
    },
    meaning: {
      title: 'The area between two curves',
      content: `Where $f$ lies above $g$, the vertical distance between them at $x$ is $f(x) - g(x)$. Adding up thin strips of that height across the interval gives the area between the curves:

$$A = \\int_a^b \\big(f(x) - g(x)\\big)\\,dx \\quad\\text{when } f(x) \\ge g(x) \\text{ on } [a, b].$$

For $f(x) = x + 2$ and $g(x) = x^2$ between their meeting points $-1$ and $2$:

$$A = \\int_{-1}^{2} (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^{2} = \\frac{10}{3} + \\frac{7}{6} = 4.5.$$`,
    },
    meet: {
      title: 'Finding where the curves meet',
      content: `The meeting points are the solutions of $f(x) = g(x)$, or equally the roots of $f(x) - g(x)$. For $x + 2 = x^2$: $x^2 - x - 2 = 0$, so $(x - 2)(x + 1) = 0$ and $x = -1$ or $x = 2$.

These points matter twice: they are the limits of the enclosed region, and they are where the upper curve can change. The calculator finds them numerically and lists those between $a$ and $b$.`,
    },
    crossing: {
      title: 'When the curves cross inside the interval',
      content: `If the curves cross between $a$ and $b$, the plain integral $\\int_a^b (f - g)\\,dx$ adds the piece where $f$ is on top and **subtracts** the piece where $g$ is on top. To get the true area, split the interval at each crossing and take each piece as positive — or integrate $|f - g|$, which does the same in one step.

For $x^3$ and $x$ on $[-1, 1]$: $\\int_{-1}^{1} (x^3 - x)\\,dx = 0$, but the area is $\\int_{-1}^{0}(x^3 - x)\\,dx + \\int_{0}^{1}(x - x^3)\\,dx = \\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.`,
    },
    sideways: {
      title: 'Curves that are easier sideways',
      content: `Some regions are simpler to cut into horizontal strips. The region between $x = y^2$ and the line $y = x - 2$ has a different top curve on different stretches when sliced vertically, but sliced horizontally it is one piece: the line is always on the right. With $x$ in terms of $y$,

$$A = \\int_{-1}^{2} \\big((y + 2) - y^2\\big)\\,dy = 4.5.$$

The calculator works with functions of $x$; for sideways regions, set up the integral in $y$ by hand, or draw both curves in the [Graphing Calculator](!/functions/calculators/graphing-calculator) to see the region.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Subtracting in the wrong order.** $\\int (g - f)$ where $g$ is below gives a negative number; area is never negative.
- **Ignoring a crossing.** If the curves cross inside $[a, b]$, one integral of $f - g$ lets the pieces cancel.
- **Using the wrong limits.** For the enclosed area, the limits are the meeting points, not the edges of the picture.
- **Integrating each curve separately and adding.** The area between is the difference of the two, not their sum.`,
    },
    next: {
      title: 'Related tools',
      content: `For the signed area between one curve and the $x$-axis, use the [Definite Integral Calculator](!/calculus/calculators/definite-integral-calculator). To compare two functions in depth — where they meet and which is higher — use **Compare** in the [Function Explorer](!/functions/visual-tools/function-explorer). The steps by hand are in [how to find the area between two curves](!/calculus/integrals/techniques/area-between-curves).`,
    },
  }

  const seoData = {
    title: 'Area Between Curves Calculator | Area Enclosed by Two Graphs | Learn Math Class',
    description: 'Find the area between two curves on an interval, with the region shaded, the meeting points listed and the steps explained. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/area-between-curves-calculator',
    name: 'Area Between Curves Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="6" y1="64" x2="76" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><line x1="9" y1="8" x2="9" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 56 Q 42 -20 70 56 Q 42 34 14 56 Z" fill="#97C459" stroke="none" stroke-width="0" fill-opacity="0.45"/><path d="M 14 56 Q 42 -20 70 56" fill="none" stroke="#85B7EB" stroke-width="1.9"/><path d="M 14 56 Q 42 34 70 56" fill="none" stroke="#FAC775" stroke-width="1.9"/><circle cx="14" cy="56" r="2.3" fill="#E6F1FB"/><circle cx="70" cy="56" r="2.3" fill="#E6F1FB"/></svg>`,
    hubDescription: "Type two functions and an interval and get the area enclosed between their graphs. The region is shaded, the points where the curves meet are listed, and the steps are written out.",
    category: 'Integrals',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function AreaBetweenCurvesCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="area" initial={demos[id].initial} input="text" height={480} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-area', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'the-area-between-two-curves', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'The region enclosed by $y = x + 2$ and $y = x^2$ has area $4.5$.')] },
    { id: 'finding-where-the-curves-meet', title: c.meet.title, link: '', content: [c.meet.content] },
    { id: 'when-the-curves-cross-inside-the-interval', title: c.crossing.title, link: '', content: [c.crossing.content, picture('crossing', '$x^3$ and $x$ swap places at $0$; both pieces count, total $\\frac{1}{2}$.')] },
    { id: 'curves-that-are-easier-sideways', title: c.sideways.title, link: '', content: [c.sideways.content, picture('sideways', 'The region between $x = y^2$ and $y = x - 2$, meeting at $(1, -1)$ and $(4, 2)$.')] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Area Between Curves Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="area" initial={{ f: 'x + 2', g: 'x^2', a: -1, b: 2 }} calculatorHref="/functions/calculators/graphing-calculator" height={640} />
    </CalculatorPage>
  )
}
