import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "bounded function calculator",
    "upper and lower bound calculator",
    "is a function bounded",
    "supremum and infimum calculator",
    "least upper bound calculator",
    "greatest lower bound calculator",
    "bounded above bounded below",
    "bounds of a function",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8', GREEN = '#15803D'
  const view = (cx, cy, ux, uy) => ({ cx, cy, ux, uy })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const band = (from, to, color) => ({ type: 'xBand', from, to, color, opacity: 0.1 })
  const draw = (expressions, v, annotations = []) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    band: draw([{ text: 'y = sin(x)', color: BLUE }], view(0, 0, 0.03, 0.0125), [{ type: 'hline', y: 1, dashed: true, color: AMBER, width: 1.5 }, { type: 'hline', y: -1, dashed: true, color: NAVY, width: 1.5 }]),
    never: draw([{ text: 'y = arctan(x)', color: BLUE }], view(0, 0, 0.03, 0.0125), [{ type: 'hline', y: Math.PI / 2, dashed: true, color: AMBER, width: 1.5 }, { type: 'hline', y: -Math.PI / 2, dashed: true, color: NAVY, width: 1.5 }]),
  }

  const instructions = [
    'Type the function in the box $f(x) =$.',
    'Read **Bounded above**, **Bounded below** and the **verdict**. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **least upper bound** and the **greatest lower bound**, and whether each is reached or only approached.',
    'On the graph the amber dashed line is the upper bound and the navy dashed line the lower bound. A dot marks a bound that is reached.',
    '**How it was found** explains each bound. [Learn more about bounds](!#upper-and-lower-bounds)',
  ]

  const initial = {"f": "1/(x^2 + 1)"}
  const demos = {
    find: {
      title: "Bounded, half bounded, unbounded",
      initial,
      script: [
        {"say": "f(x) = 1/(x² + 1)\nNever above 1, never below 0:\nbounded."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "1/(x^2 + 1)"},
        {"wait": 3400},
        {"say": "TYPE x^2\nBounded below by 0,\nbut it grows without limit."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^2"},
        {"wait": 3200},
        {"say": "TYPE x^3\nNo upper bound and no lower bound:\nunbounded."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^3"},
        {"wait": 3200},
      ],
    },
    reach: {
      title: "A bound that is reached, and one that is not",
      initial,
      script: [
        {"say": "f(x) = sin(x)\nUpper bound 1, reached at π/2.\nLower bound −1, reached at −π/2."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "sin(x)"},
        {"wait": 3400},
        {"say": "TYPE arctan(x)\nThe bounds are ±π/2,\nbut the curve never touches them."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "arctan(x)"},
        {"wait": 3400},
        {"say": "TYPE e^(-x^2)\nReaches its upper bound 1 at x = 0;\nonly approaches its lower bound 0."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "e^(-x^2)"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "checking-whether-a-function-is-bounded", title: "Checking whether a function is bounded", demo: "find", picture: null, caption: null,
      content: `Type a function and the calculator decides whether its values stay within limits.

- $f$ is **bounded above** if there is a number $M$ with $f(x) \\le M$ for every $x$ in the domain.
- $f$ is **bounded below** if there is a number $m$ with $f(x) \\ge m$ for every $x$.
- $f$ is **bounded** if both hold, and **unbounded** otherwise.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Bounded above** and **Bounded below** answer yes or no, with the bound when there is one.
- **Verdict** is one of: bounded, bounded above only, bounded below only, unbounded.
- **Least upper bound** and **Greatest lower bound** give the tightest bounds, and say whether the function reaches them.
- **Range** is the set of all values, from which the bounds are read.` },
    { id: "upper-and-lower-bounds", title: "Upper and lower bounds", demo: null, picture: "band", caption: 'The graph of $\\sin x$ lies in the band between $y = -1$ and $y = 1$.',
      content: `An upper bound is any number that the function never exceeds. If $1$ is an upper bound, so are $2$ and $100$: there are always many. The interesting one is the smallest, the **least upper bound** or supremum. In the same way the largest of the lower bounds is the **greatest lower bound** or infimum.

On a graph, a bounded function lies inside a horizontal band. The least upper bound and the greatest lower bound are the edges of the narrowest band that still holds the whole graph.` },
    { id: "reached-or-only-approached", title: "Reached or only approached", demo: "reach", picture: "never", caption: '$\\arctan x$ gets as close to $\\pm\\dfrac{\\pi}{2}$ as you like and never arrives.',
      content: `A bound may or may not be a value of the function.

- $\\sin x$ takes the value $1$, at $x = \\dfrac{\\pi}{2}$. Its least upper bound is also its **maximum**.
- $\\arctan x$ never takes the value $\\dfrac{\\pi}{2}$, although it comes as close as you like. Its least upper bound is $\\dfrac{\\pi}{2}$, and it has **no maximum**.

So a maximum is a least upper bound that is reached, and a minimum is a greatest lower bound that is reached. The calculator says which case holds.` },
    { id: "bounds-and-the-range", title: "Bounds and the range", demo: null, picture: null, caption: null,
      content: `The bounds are the ends of the range. A range of $(0, 1]$ says: least upper bound $1$, reached (square bracket); greatest lower bound $0$, not reached (round bracket). A range that runs to $\\infty$ means no upper bound, and one that runs to $-\\infty$ means no lower bound.

Boundedness is about the whole domain. Restricting a function to a smaller set can make it bounded: $x^2$ is unbounded on the whole line and bounded on $[-3, 3]$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Confusing a bound with a maximum.** A least upper bound need not be reached.
- **Calling a function bounded because it is bounded on one side.** Both sides are needed.
- **Judging from a small window.** $\\dfrac{1}{x}$ looks tame far from $0$ and is unbounded near it.
- **Confusing bounded values with a bounded domain.** $\\tan x$ on $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$ has a bounded domain and unbounded values.
- **Giving any upper bound as the least one.** $5$ is an upper bound of $\\sin x$; the least is $1$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To move a function about and watch its set of values on the $y$-axis, open the [Range of a Function](!/functions/visual-tools/range) visual tool. The theory is in the lessons on the [range](!/functions/range) and the [properties of functions](!/functions/properties).

The range itself is worked out by the [Range Calculator](!/functions/calculators/range-calculator), and the levels a graph approaches by the [Asymptote Calculator](!/functions/calculators/asymptote-calculator). The highest and lowest points on a closed interval come from the [Critical Points Calculator](!/calculus/calculators/critical-points-calculator).` },
  ]

  const seoData = {
    title: "Bounded Function Calculator | Upper and Lower Bounds with Graph | Learn Math Class",
    description: "Check whether a function is bounded above, bounded below or unbounded. Get the least upper bound and greatest lower bound, whether each is reached, and the band on the graph.",
    keywords: keyWords.join(', '),
    url: '/functions/calculators/bounded-function-calculator',
    name: "Bounded Function Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="22" width="66" height="36" fill="#85B7EB" fill-opacity="0.14"/><line x1="8" y1="22" x2="74" y2="22" stroke="#FAC775" stroke-width="1.3" stroke-dasharray="2.5,2"/><line x1="8" y1="58" x2="74" y2="58" stroke="#97C459" stroke-width="1.3" stroke-dasharray="2.5,2"/><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 8 40 Q 16.5 4 25 40 T 42 40 T 59 40 T 76 40" fill="none" stroke="#85B7EB" stroke-width="1.9"/><circle cx="16.5" cy="22" r="2.4" fill="#FAC775"/><circle cx="33.5" cy="58" r="2.4" fill="#97C459"/></svg>`,
    hubDescription: "Type any function and find out whether it is bounded above, bounded below, both or neither. The calculator gives the least upper bound and the greatest lower bound, says whether each one is actually reached, and draws the band that holds the graph.",
    category: 'Function Properties',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function BoundedFunctionCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="bounds" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Bounded Function Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="bounds" initial={{"f": "1/(x^2 + 1)"}} height={600} />
    </CalculatorPage>
  )
}
