import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "second derivative calculator",
    "second order derivative calculator",
    "f''(x) calculator",
    "double derivative calculator",
    "second derivative at a point",
    "concavity at a point calculator",
    "second derivative test calculator",
    "d2y/dx2 calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8', GREEN = '#15803D'
  const view = (cx, cy, ux, uy) => ({ cx, cy, ux, uy })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const band = (from, to, color) => ({ type: 'xBand', from, to, color, opacity: 0.1 })
  const draw = (expressions, v, annotations = []) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    bend: draw([{ text: 'y = x^3 - 3x', color: BLUE }, { text: 'y = 6x', color: AMBER }], view(0, 0, 0.0125, 0.025), [band(-3.5, 0, AMBER), band(0, 3.5, GREEN), pt(0, 0, 'bending changes')]),
    test: draw([{ text: 'y = x^3 - 3x', color: BLUE }], view(0, 0, 0.0125, 0.025), [pt(-1, 2, "f'' < 0: maximum"), pt(1, -2, "f'' > 0: minimum")]),
  }

  const instructions = [
    'Type the function in the box $f(x) =$.',
    'Type a point in **At x₀** to get the value of the second derivative there.',
    'Read $f\'(x)$ and $f\'\'(x)$, then the value at the point and the **bending** there. [Learn more about reading the answer](!#reading-the-answer)',
    'On the graph the blue curve is $f$, the dashed grey curve is $f\'$ and the amber curve is $f\'\'$.',
    '**How it was found** differentiates twice and reads the sign. [Learn more about the meaning](!#what-the-second-derivative-measures)',
  ]

  const initial = {"f": "x^3 - 3x", "x0": 1}
  const demos = {
    find: {
      title: "Differentiating twice",
      initial,
      script: [
        {"say": "f(x) = x³ − 3x\nf′(x) = 3x² − 3,\nf″(x) = 6x."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^3 - 3x"},
        {"wait": 3400},
        {"say": "TYPE x₀ = −1\nf″(−1) = −6: concave down.\nWith f′ = 0 there: a local maximum."},
        {"set": "input[aria-label=\"At x₀\"]", "value": "-1"},
        {"wait": 3400},
        {"say": "TYPE x₀ = 0\nf″(0) = 0: the bending\nchanges here."},
        {"set": "input[aria-label=\"At x₀\"]", "value": "0"},
        {"wait": 3200},
      ],
    },
    other: {
      title: "Other functions",
      initial,
      script: [
        {"say": "f(x) = sin(2x)\nf″(x) = −4 sin(2x):\nthe same wave, turned over and stretched."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "sin(2x)"},
        {"set": "input[aria-label=\"At x₀\"]", "value": "1"},
        {"wait": 3400},
        {"say": "TYPE e^x\nIts own derivative, twice:\nf″ = eˣ, always concave up."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "e^x"},
        {"wait": 3400},
        {"say": "TYPE ln(x)\nf″(x) = −1/x²: negative wherever\nthe function exists. Concave down."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "ln(x)"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-second-derivative", title: "Finding the second derivative", demo: "find", picture: null, caption: null,
      content: `Type a function and the calculator differentiates it twice. The **second derivative** $f''(x)$ is the derivative of the derivative:

$$f''(x) = \\dfrac{d}{dx}\\big[f'(x)\\big] = \\dfrac{d^2 f}{dx^2}$$

For $f(x) = x^3 - 3x$: first $f'(x) = 3x^2 - 3$, then $f''(x) = 6x$. Type a point in **At x₀** to evaluate it there.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **First derivative** is $f'(x)$, the slope of $f$.
- **Second derivative** is $f''(x)$.
- **Value at the point** is $f''(x_0)$ for the point you typed.
- **Bending there** says concave up when the value is positive and concave down when it is negative. A value of $0$ decides nothing by itself.

If the function is not defined at the point, the calculator says so instead of giving a value.` },
    { id: "what-the-second-derivative-measures", title: "What the second derivative measures", demo: null, picture: "bend", caption: '$f\'\'(x) = 6x$ is negative on the left, where $f$ bends down, and positive on the right, where it bends up.',
      content: `The first derivative is the slope. The second derivative is how fast the slope is changing.

- $f''(x) > 0$: the slope is growing. The graph bends upward, like a cup: **concave up**.
- $f''(x) < 0$: the slope is shrinking. The graph bends downward, like a cap: **concave down**.

This is independent of direction. A function can be rising and concave down (rising ever more slowly) or falling and concave up (falling ever more slowly).

In motion, if $f$ is position then $f'$ is velocity and $f''$ is acceleration.` },
    { id: "the-second-derivative-test", title: "The second derivative test", demo: null, picture: "test", caption: 'At a point where $f\' = 0$, the sign of $f\'\'$ tells a maximum from a minimum.',
      content: `At a point $c$ where $f'(c) = 0$ the graph is flat. The second derivative says which kind of flat point it is:

- $f''(c) > 0$: concave up, so $c$ is a **local minimum**;
- $f''(c) < 0$: concave down, so $c$ is a **local maximum**;
- $f''(c) = 0$: the test gives no answer; look at the sign of $f'$ on each side instead.

For $f(x) = x^3 - 3x$: $f'(\\pm 1) = 0$, $f''(1) = 6 > 0$ (minimum) and $f''(-1) = -6 < 0$ (maximum).` },
    { id: "inflection-points", title: "Inflection points", demo: "other", picture: null, caption: null,
      content: `A point where the graph changes from concave up to concave down, or the reverse, is an **inflection point**. There $f''$ changes sign, so $f''$ is $0$ or does not exist.

The converse fails: $f''(c) = 0$ alone does not make an inflection point. For $f(x) = x^4$, $f''(0) = 0$ but the graph is concave up on both sides.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Squaring the first derivative.** $f''$ is the derivative of $f'$, not $(f')^2$.
- **Reading $f''(c) = 0$ as an inflection point.** The sign must actually change.
- **Using the test where $f'(c) \\ne 0$.** The second derivative test is for flat points only.
- **Mixing up concavity and direction.** Concave up does not mean increasing.
- **Losing the chain rule the second time.** For $\\sin(2x)$: $f' = 2\\cos(2x)$ and $f'' = -4\\sin(2x)$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To watch concavity along a curve with prepared examples, open the [Inflection Points and Concavity](!/calculus/visual-tools/inflection-points) visual tool. The theory is in the lesson on [higher-order derivatives](!/calculus/derivatives/higher-order).

All the inflection points and the intervals of concavity come from the [Inflection Point Calculator](!/calculus/calculators/inflection-point-calculator). The first derivative alone, with the rules used: the [Derivative Calculator](!/calculus/calculators/derivative-calculator). Maxima and minima: the [Critical Points Calculator](!/calculus/calculators/critical-points-calculator).` },
  ]

  const seoData = {
    title: "Second Derivative Calculator with Graph | f''(x) Step by Step | Learn Math Class",
    description: "Find the second derivative of any function, its value at a point and the concavity there. The function, f' and f'' are drawn together, with each step explained.",
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/second-derivative-calculator',
    name: "Second Derivative Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 66 Q 30 -16 40 40 Q 50 96 66 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="16" y1="62" x2="64" y2="18" stroke="#FAC775" stroke-width="1.7"/><text x="70" y="14" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">f″</text><circle cx="40" cy="40" r="2.3" fill="#E6F1FB"/></svg>`,
    hubDescription: "Type any function and get its first and second derivative, the value of the second derivative at a point you choose, and whether the graph is concave up or down there. The function and both derivatives are drawn together.",
    category: 'Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function SecondDerivativeCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="secondderivative" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Second Derivative Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="secondderivative" initial={{"f": "x^3 - 3x", "x0": 1}} height={600} />
    </CalculatorPage>
  )
}
