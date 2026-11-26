import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "double angle calculator",
    "double angle formula calculator",
    "sin 2x calculator",
    "cos 2x calculator",
    "tan 2x calculator",
    "double angle identities",
    "sin 2 theta",
    "double angle formulas",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const D = d => (d * Math.PI) / 180
  const unit = { cx: 0, cy: 0, ux: 0.0075, uy: 0.0075 }
  const circle = { text: 'x^2 + y^2 = 1', color: '#64748b' }
  const ray = (t, color = NAVY, dashed = false) => ({ type: 'segment', x: 0, y: 0, x2: Math.cos(t), y2: Math.sin(t), color, width: 2.5, ...(dashed ? { dashed: true } : {}) })
  const pt = (t, label, color = NAVY, solid = true) => ({ type: 'point', x: Math.cos(t), y: Math.sin(t), ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const onCircle = annotations => scenePicture({ expressions: [circle], view: unit }, { ...size, annotations })
  const pictures = {
    both: onCircle([ray(D(30), GRAY, true), pt(D(30), 'θ', GRAY, false), ray(D(60)), pt(D(60), '2θ')]),
  }

  const instructions = [
    'Type the angle in **Angle θ**: 30deg for degrees, pi/6 or a plain number for radians.',
    'Read $\\sin\\theta$ and $\\cos\\theta$, the starting values, then the sine, cosine and tangent of $2\\theta$. [Learn more about reading the answer](!#reading-the-answer)',
    'On the circle the dashed grey line is $\\theta$ and the navy line is $2\\theta$; the blue and amber legs are its cosine and sine.',
    '**How it was found** puts your numbers into each formula and checks the result directly. [Learn more about the formulas](!#the-formulas)',
  ]

  const initial = {"x0": "30deg"}
  const demos = {
    find: {
      title: "Doubling an angle",
      initial,
      script: [
        {"say": "θ = 30°\nsin 60° = 2 · (1/2) · (√3/2) = √3/2."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "30deg"},
        {"wait": 3400},
        {"say": "TYPE 45deg\n2θ = 90°: sine 1, cosine 0,\ntangent undefined."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "45deg"},
        {"wait": 3400},
        {"say": "TYPE 120deg\n2θ = 240°, in quadrant III:\nboth sine and cosine negative."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "120deg"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "using-the-calculator", title: "Using the calculator", demo: "find", picture: null, caption: null,
      content: `Type an angle $\\theta$ and the calculator works out the sine, cosine and tangent of **twice** that angle, using only $\\sin\\theta$ and $\\cos\\theta$.

It then checks each result against the value found directly at $2\\theta$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **The angle** gives $\\theta$ in both units and the new angle in degrees.
- **Starting values** are $\\sin\\theta$ and $\\cos\\theta$, exact at the familiar angles.
- **Sine**, **Cosine** and **Tangent** show the formula and the value it gives.

A tangent is marked **undefined** when the cosine of the new angle is $0$. When $\\tan\\theta$ itself is undefined, the tangent is taken as sine over cosine instead.` },
    { id: "the-formulas", title: "The formulas", demo: null, picture: "both", caption: 'The angle $\\theta$ (dashed) and the doubled angle $2\\theta$.',
      content: `$$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$$

$$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$$

$$\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta}$$

The three forms of the cosine formula are the same thing rewritten with $\\sin^2\\theta + \\cos^2\\theta = 1$. Pick the one that uses the function you know.` },
    { id: "where-they-come-from", title: "Where the formulas come from", demo: null, picture: null, caption: null,
      content: `They are the angle-sum formulas with both angles equal:

$$\\sin(\\theta + \\theta) = \\sin\\theta\\cos\\theta + \\cos\\theta\\sin\\theta = 2\\sin\\theta\\cos\\theta$$

$$\\cos(\\theta + \\theta) = \\cos\\theta\\cos\\theta - \\sin\\theta\\sin\\theta = \\cos^2\\theta - \\sin^2\\theta$$

Dividing the first by the second, and then top and bottom by $\\cos^2\\theta$, gives the tangent formula.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Writing $\\sin 2\\theta = 2\\sin\\theta$.** Doubling the angle does not double the sine: $\\sin 60^\\circ$ is not $2\\sin 30^\\circ = 1$.
- **Dropping a factor.** $\\sin 2\\theta$ needs both $\\sin\\theta$ and $\\cos\\theta$.
- **Getting the order wrong in the cosine.** It is $\\cos^2\\theta - \\sin^2\\theta$, cosine first.
- **Using the tangent formula where $\\tan\\theta = \\pm 1$.** The denominator is $0$ and $\\tan 2\\theta$ is undefined.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see these identities derived step by step with animated figures, open the [Double Angle Identities Explorer](!/trigonometry/visual-tools/double-angle-identities). All the identities are collected in the lesson on [trigonometric identities](!/trigonometry/identities).

The other multiples have their own calculators: [double angle](!/trigonometry/calculators/double-angle-calculator), [half angle](!/trigonometry/calculators/half-angle-calculator) and [triple angle](!/trigonometry/calculators/triple-angle-calculator). The six functions of one angle: the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator).` },
  ]

  const seoData = {
    title: "Double Angle Calculator | Sin, Cos and Tan with Steps | Learn Math Class",
    description: "Type an angle and get sin 2θ, cos 2θ and tan 2θ by the double-angle formulas, with exact values, every step and both angles drawn on the unit circle.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/double-angle-calculator',
    name: "Double Angle Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 50.0 40.0 A 10 10 0 0 0 48.2 34.3" fill="none" stroke="#C0DD97" stroke-width="1.2"/><path d="M 55.0 40.0 A 15 15 0 0 0 45.1 25.9" fill="none" stroke="#FAC775" stroke-width="1.4"/><line x1="40" y1="40" x2="61.3" y2="25.1" stroke="#B5D4F4" stroke-width="1.3" stroke-dasharray="2.5,2"/><line x1="40" y1="40" x2="48.9" y2="15.6" stroke="#E6F1FB" stroke-width="1.5"/><circle cx="48.9" cy="15.6" r="2.6" fill="#FAC775"/><circle cx="61.3" cy="25.1" r="2.5" fill="none" stroke="#B5D4F4" stroke-width="1.3"/><text x="40" y="76" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">2θ</text></svg>`,
    hubDescription: "Type an angle and get sin 2θ, cos 2θ and tan 2θ from the double-angle formulas, starting from sin θ and cos θ. Each formula is filled in with your numbers and checked against the direct value, with both angles drawn on the unit circle.",
    category: 'Identities',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DoubleAngleCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="doubleangle" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Double Angle Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="doubleangle" initial={{"x0": "30deg"}} height={600} />
    </CalculatorPage>
  )
}
