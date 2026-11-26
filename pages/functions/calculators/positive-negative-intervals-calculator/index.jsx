import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "positive and negative intervals calculator",
    "sign chart calculator",
    "where is a function positive",
    "sign of a function calculator",
    "sign analysis calculator",
    "intervals where function is negative",
    "sign diagram calculator",
    "f(x) > 0 calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8', GREEN = '#15803D'
  const view = (cx, cy, ux, uy) => ({ cx, cy, ux, uy })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const band = (from, to, color) => ({ type: 'xBand', from, to, color, opacity: 0.1 })
  const draw = (expressions, v, annotations = []) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    chart: draw([{ text: 'y = (x + 2)(x - 1)(x - 3)/3', color: BLUE }], view(0.5, 0, 0.02, 0.03), [band(-2, 1, GREEN), band(1, 3, AMBER), band(3, 6, GREEN), band(-5, -2, AMBER), pt(-2, 0), pt(1, 0), pt(3, 0)]),
    touch: draw([{ text: 'y = (x - 1)^2', color: BLUE }], view(1, 1.5, 0.0125, 0.015), [pt(1, 0, 'zero, no change of sign')]),
  }

  const instructions = [
    'Type the function in the box $f(x) =$.',
    'Read **Positive on** and **Negative on**: the intervals of $x$ where the graph is above and below the axis. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **zeros**, and the points where the function is **not defined**, if any.',
    'On the graph, green stretches are where the function is positive and amber stretches where it is negative. The dots are the zeros.',
    '**How it was found** tests one point in every interval. [Learn more about the method](!#building-a-sign-chart)',
  ]

  const initial = {"f": "x^3 - 3x"}
  const demos = {
    find: {
      title: "Where a function is positive and negative",
      initial,
      script: [
        {"say": "f(x) = x³ − 3x\nThree zeros cut the line\ninto four intervals."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^3 - 3x"},
        {"wait": 3400},
        {"say": "TYPE x^2 - 4\nNegative between the zeros −2 and 2,\npositive outside."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^2 - 4"},
        {"wait": 3200},
        {"say": "TYPE x^2 + 1\nNo zeros: one sign everywhere.\nAlways positive."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^2 + 1"},
        {"wait": 3200},
      ],
    },
    breaks: {
      title: "Breaks and touching zeros",
      initial,
      script: [
        {"say": "f(x) = (x − 1)/(x + 2)\nThe sign changes at the zero x = 1\nand at the break x = −2."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "(x - 1)/(x + 2)"},
        {"wait": 3400},
        {"say": "TYPE (x - 1)^2\nA zero at 1, but the graph only\ntouches the axis: no negative interval."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "(x - 1)^2"},
        {"wait": 3400},
        {"say": "TYPE ln(x)\nDefined only for x > 0:\nnegative up to 1, positive after."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "ln(x)"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-sign", title: "Finding where a function is positive or negative", demo: "find", picture: null, caption: null,
      content: `Type a function and the calculator finds the values of $x$ for which $f(x) > 0$ and those for which $f(x) < 0$.

On a graph this is simply where the curve lies above the $x$-axis and where it lies below. For $f(x) = x^2 - 4$ the function is negative on $(-2, 2)$ and positive on $(-\\infty, -2) \\cup (2, \\infty)$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Positive on** and **Negative on** list the intervals of $x$, joined by $\\cup$ when there are several.
- **Zeros at** lists the solutions of $f(x) = 0$. At a zero the function is neither positive nor negative, so the intervals are open.
- **Not defined at** appears when the function has breaks, such as a zero of a denominator.

"Nowhere" means there is no such interval: $x^2 + 1$ is negative nowhere.` },
    { id: "building-a-sign-chart", title: "Building a sign chart", demo: null, picture: "chart", caption: 'Three zeros give four intervals; the sign alternates here because every zero is a crossing.',
      content: `A function that is continuous on an interval cannot pass from positive to negative without being $0$ in between. So the sign can change only at

- a **zero** of the function, or
- a point where the function is **not defined**.

Mark these points on the number line. They cut it into intervals, and on each interval the sign is constant. Pick any one point inside each interval and work out the value there: its sign is the sign on the whole interval.

This table of intervals and signs is the **sign chart**. It is the standard way to solve inequalities such as $f(x) > 0$.` },
    { id: "zeros-that-do-not-change-the-sign", title: "Zeros that do not change the sign", demo: "breaks", picture: "touch", caption: '$(x - 1)^2$ is $0$ at $x = 1$ and positive on both sides.',
      content: `A zero does not always change the sign. $f(x) = (x - 1)^2$ is $0$ at $x = 1$, but positive on both sides: the graph touches the axis and turns back.

This happens at a zero of even multiplicity, such as a squared factor. At a zero of odd multiplicity the graph crosses the axis and the sign does change. Testing a point in each interval, rather than assuming that signs alternate, covers both cases.` },
    { id: "breaks", title: "Points where the function is not defined", demo: null, picture: null, caption: null,
      content: `For a quotient such as $\\dfrac{x - 1}{x + 2}$ the sign depends on the numerator and the denominator together. It can change at the zero of the numerator, $x = 1$, and also at the zero of the denominator, $x = -2$, where the function has no value at all.

Such a point is never part of an answer, whatever the inequality: the function is not positive, negative or zero there. It still has to be marked on the chart.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Assuming the signs alternate.** They do not at a zero of even multiplicity.
- **Leaving out the breaks.** The zeros of a denominator separate intervals too.
- **Including a zero in a strict inequality.** At a zero, $f(x) > 0$ is false.
- **Testing a boundary point.** Test a point strictly inside each interval.
- **Mixing up sign and direction.** Positive does not mean increasing.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see an inequality solved on a graph with prepared examples, open the [Inequality Visual Explorer](!/algebra/visual-tools/inequality). The theory is in the lessons on [inequalities](!/algebra/inequalities) and on the [properties of functions](!/functions/properties).

The zeros alone are found by the [Roots of a Function Calculator](!/functions/calculators/roots-of-a-function), and the points where a function is not defined by the [Domain Calculator](!/functions/calculators/domain-calculator). Where a function rises and falls is a different question: the [Increasing and Decreasing Intervals Calculator](!/calculus/calculators/increasing-decreasing-intervals-calculator).` },
  ]

  const seoData = {
    title: "Positive and Negative Intervals Calculator | Sign Chart with Graph | Learn Math Class",
    description: "Find where a function is positive, negative and zero. The calculator builds the sign chart from the zeros and breaks, tests each interval and shades the graph.",
    keywords: keyWords.join(', '),
    url: '/functions/calculators/positive-negative-intervals-calculator',
    name: "Positive and Negative Intervals Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="11" y1="8" x2="11" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 64 Q 22 4 34 40 Q 44 70 54 40 Q 60 22 70 10" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="17.1" y1="40" x2="34" y2="40" stroke="#97C459" stroke-width="3"/><line x1="34" y1="40" x2="54" y2="40" stroke="#FAC775" stroke-width="3"/><line x1="54" y1="40" x2="72" y2="40" stroke="#97C459" stroke-width="3"/><circle cx="17.1" cy="40" r="2.3" fill="#E6F1FB"/><circle cx="34" cy="40" r="2.3" fill="#E6F1FB"/><circle cx="54" cy="40" r="2.3" fill="#E6F1FB"/><text x="25" y="34" font-family="Georgia,serif" font-size="11" fill="#97C459" text-anchor="middle">+</text><text x="44" y="36" font-family="Georgia,serif" font-size="11" fill="#FAC775" text-anchor="middle">−</text><text x="64" y="36" font-family="Georgia,serif" font-size="11" fill="#97C459" text-anchor="middle">+</text></svg>`,
    hubDescription: "Type any function and get the intervals where it is positive, the intervals where it is negative, and its zeros. The sign chart is built from the zeros and the points where the function is not defined, each interval is tested, and the graph is shaded.",
    category: 'Function Properties',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function PositiveNegativeIntervalsCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="signchart" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Positive and Negative Intervals Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="signchart" initial={{"f": "x^3 - 3x"}} height={600} />
    </CalculatorPage>
  )
}
