import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "increasing and decreasing intervals calculator",
    "intervals of increase and decrease calculator",
    "increasing decreasing function calculator",
    "monotonic intervals calculator",
    "where is a function increasing",
    "first derivative test calculator",
    "local maximum and minimum calculator",
    "monotonicity calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8', GREEN = '#15803D'
  const view = (cx, cy, ux, uy) => ({ cx, cy, ux, uy })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const band = (from, to, color) => ({ type: 'xBand', from, to, color, opacity: 0.1 })
  const draw = (expressions, v, annotations = []) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    cubic: draw([{ text: 'y = x^3 - 3x', color: BLUE }], view(0, 0, 0.0175, 0.03), [band(-3.7, -1, GREEN), band(-1, 1, AMBER), band(1, 3.7, GREEN), pt(-1, 2, 'max'), pt(1, -2, 'min')]),
    flat: draw([{ text: 'y = x^3', color: BLUE }], view(0, 0, 0.0125, 0.0175), [pt(0, 0, 'slope 0, still rising')]),
  }

  const instructions = [
    'Type the function in the box $f(x) =$. Use ^ for powers, and names such as sin, ln, sqrt.',
    'Read **Increasing on** and **Decreasing on**: the intervals, written with round brackets. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **local maxima** and **minima**: the points where the direction changes.',
    'On the graph, green stretches are where the function rises and amber stretches where it falls. The dots are the turning points.',
    '**How it was found** tests the derivative on each interval. [Learn more about the method](!#the-first-derivative-test)',
  ]

  const initial = {"f": "x^3 - 3x"}
  const demos = {
    find: {
      title: "Reading where a function rises and falls",
      initial,
      script: [
        {"say": "f(x) = x³ − 3x\nRises, falls between −1 and 1,\nthen rises again."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^3 - 3x"},
        {"wait": 3400},
        {"say": "TYPE x^2 - 4x\nA parabola: falls to x = 2,\nthen rises. One minimum."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^2 - 4x"},
        {"wait": 3200},
        {"say": "TYPE e^x\nNo turning point at all:\nincreasing everywhere."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "e^x"},
        {"wait": 3200},
      ],
    },
    breaks: {
      title: "Breaks and repeating patterns",
      initial,
      script: [
        {"say": "f(x) = 1/x\nDecreasing on each side of 0,\nbut not across the break."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "1/x"},
        {"wait": 3400},
        {"say": "TYPE sin(x)\nA wave rises and falls for ever.\nOne stretch around 0 is listed."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "sin(x)"},
        {"wait": 3400},
        {"say": "TYPE abs(x)\nA corner at 0: the derivative\ndoes not exist there, yet it is a minimum."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "abs(x)"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-intervals", title: "Finding the intervals", demo: "find", picture: null, caption: null,
      content: `Type a function and the calculator finds where it is **increasing** (its values grow as $x$ grows) and where it is **decreasing** (its values shrink as $x$ grows).

The answer is a list of intervals of $x$, not of $y$. For $f(x) = x^3 - 3x$ the function increases on $(-\\infty, -1)$, decreases on $(-1, 1)$ and increases again on $(1, \\infty)$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Increasing on** and **Decreasing on** list the intervals, joined by $\\cup$ when there are several.
- **Constant on** appears only when the function is flat on a whole interval.
- **Local maximum** and **Local minimum** give the turning points as $(x,\\ y)$.
- **Derivative** is $f'(x)$, whose sign decides everything.

The intervals are written with round brackets. At a turning point the function is neither rising nor falling, so many books leave the endpoints out; others include them. Both conventions describe the same graph.` },
    { id: "the-first-derivative-test", title: "The first derivative test", demo: null, picture: "cubic", caption: '$f(x) = x^3 - 3x$: green where $f\' > 0$, amber where $f\' < 0$.',
      content: `The derivative $f'(x)$ is the slope of the graph. So:

- where $f'(x) > 0$ the function is increasing;
- where $f'(x) < 0$ the function is decreasing.

The steps are always the same:

1. Find $f'(x)$.
2. Find the points where $f'(x) = 0$ or $f'$ does not exist. These are the critical points.
3. They cut the number line into intervals. On each one $f'$ keeps a single sign.
4. Test one point in each interval.

Where the sign changes from $+$ to $-$ the function has a local maximum; from $-$ to $+$, a local minimum.` },
    { id: "a-zero-slope-is-not-always-a-turn", title: "A zero slope is not always a turn", demo: null, picture: "flat", caption: '$f(x) = x^3$ has slope $0$ at the origin and keeps rising.',
      content: `At a critical point the direction may change, but it does not have to. For $f(x) = x^3$ the derivative $3x^2$ is $0$ at $x = 0$ and positive on both sides. The function is increasing before and after, so it is increasing on the whole line and has no maximum or minimum.

That is why step 4 matters: the sign must be checked on each side.` },
    { id: "breaks-and-periodic-functions", title: "Breaks and periodic functions", demo: "breaks", picture: null, caption: null,
      content: `A point where the function is not defined also separates intervals. $f(x) = \\dfrac{1}{x}$ is decreasing on $(-\\infty, 0)$ and on $(0, \\infty)$, but it is not decreasing on the two together: its values on the right are larger than its values on the left. The answer lists the two intervals separately.

A periodic function such as $\\sin x$ repeats the same pattern of rise and fall for ever. The calculator lists one stretch around $0$ and says what the period is.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Giving intervals of $y$.** The answer is about which $x$ values, not which heights.
- **Using the sign of $f$ instead of $f'$.** A function can be negative and still increasing.
- **Assuming every zero of $f'$ is a turning point.** Check the sign on both sides.
- **Joining intervals across a break.** $\\dfrac{1}{x}$ is not decreasing on its whole domain taken as one piece.
- **Forgetting points where $f'$ does not exist.** A corner, as in $|x|$, can be a minimum.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To watch the slope change sign as a point moves along a curve, open the [Derivative](!/calculus/visual-tools/derivative) visual tool. The theory is in the lesson on [graph analysis with derivatives](!/calculus/derivatives/graph-analysis).

The turning points themselves, with the highest and lowest value on a closed interval, are worked out by the [Critical Points Calculator](!/calculus/calculators/critical-points-calculator). Bending is the job of the [Inflection Point Calculator](!/calculus/calculators/inflection-point-calculator). Everything about one function at once: the [Function Explorer](!/functions/visual-tools/function-explorer).` },
  ]

  const seoData = {
    title: "Increasing and Decreasing Intervals Calculator with Graph | Learn Math Class",
    description: "Find the intervals where a function is increasing and decreasing, with its local maxima and minima, the sign of the derivative on each interval and the graph shaded.",
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/increasing-decreasing-intervals-calculator',
    name: "Increasing and Decreasing Intervals Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="10" width="15.7" height="58" fill="#97C459" fill-opacity="0.22"/><rect x="27.7" y="10" width="22.2" height="58" fill="#FAC775" fill-opacity="0.22"/><rect x="49.9" y="10" width="20.1" height="58" fill="#97C459" fill-opacity="0.22"/><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><polygon points="22,24 17.6,27.4 22.6,29.4" fill="#97C459"/><polygon points="43,44 38.4,42.8 41.6,38.8" fill="#FAC775"/><polygon points="65,22 60.2,24 64.4,27.6" fill="#97C459"/><circle cx="27.7" cy="16.6" r="2.2" fill="#E6F1FB"/><circle cx="49.9" cy="42.6" r="2.2" fill="#E6F1FB"/></svg>`,
    hubDescription: "Type any function and get the intervals where it increases and where it decreases, with its local maxima and minima. Each interval is tested with the sign of the derivative, and the graph is shaded green where it rises and amber where it falls.",
    category: 'Applications of Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function IncreasingDecreasingIntervalsCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="monotonic" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Increasing and Decreasing Intervals Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="monotonic" initial={{"f": "x^3 - 3x"}} height={600} />
    </CalculatorPage>
  )
}
