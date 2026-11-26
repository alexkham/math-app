import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "triple angle calculator",
    "triple angle formula calculator",
    "sin 3x calculator",
    "cos 3x calculator",
    "tan 3x calculator",
    "triple angle identities",
    "sin 3 theta formula",
    "cos 3 theta formula",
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
    both: onCircle([ray(D(20), GRAY, true), pt(D(20), 'θ', GRAY, false), ray(D(60)), pt(D(60), '3θ')]),
  }

  const instructions = [
    'Type the angle in **Angle θ**: 30deg for degrees, pi/6 or a plain number for radians.',
    'Read $\\sin\\theta$ and $\\cos\\theta$, the starting values, then the sine, cosine and tangent of $3\\theta$. [Learn more about reading the answer](!#reading-the-answer)',
    'On the circle the dashed grey line is $\\theta$ and the navy line is $3\\theta$; the blue and amber legs are its cosine and sine.',
    '**How it was found** puts your numbers into each formula and checks the result directly. [Learn more about the formulas](!#the-formulas)',
  ]

  const initial = {"x0": "20deg"}
  const demos = {
    find: {
      title: "Tripling an angle",
      initial,
      script: [
        {"say": "θ = 20°\n3θ = 60°: the formulas return\n√3/2 and 1/2."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "20deg"},
        {"wait": 3400},
        {"say": "TYPE 30deg\n3θ = 90°: sine 1, cosine 0,\ntangent undefined."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "30deg"},
        {"wait": 3400},
        {"say": "TYPE 60deg\n3θ = 180°: sine 0, cosine −1."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "60deg"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "using-the-calculator", title: "Using the calculator", demo: "find", picture: null, caption: null,
      content: `Type an angle $\\theta$ and the calculator works out the sine, cosine and tangent of **three times** that angle, each from a single function of $\\theta$.

It then checks each result against the value found directly at $3\\theta$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **The angle** gives $\\theta$ in both units and the new angle in degrees.
- **Starting values** are $\\sin\\theta$ and $\\cos\\theta$, exact at the familiar angles.
- **Sine**, **Cosine** and **Tangent** show the formula and the value it gives.

A tangent is marked **undefined** when the cosine of the new angle is $0$. When $\\tan\\theta$ itself is undefined, the tangent is taken as sine over cosine instead.` },
    { id: "the-formulas", title: "The formulas", demo: null, picture: "both", caption: 'The angle $\\theta$ (dashed) and the tripled angle $3\\theta$.',
      content: `$$\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$$

$$\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$$

$$\\tan 3\\theta = \\dfrac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta}$$

Each formula uses one function only: the sine of the triple angle from the sine, the cosine from the cosine.` },
    { id: "where-they-come-from", title: "Where the formulas come from", demo: null, picture: null, caption: null,
      content: `Write $3\\theta = 2\\theta + \\theta$ and use the angle-sum formula:

$$\\sin 3\\theta = \\sin 2\\theta\\cos\\theta + \\cos 2\\theta\\sin\\theta$$

Put in $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ and $\\cos 2\\theta = 1 - 2\\sin^2\\theta$, then replace $\\cos^2\\theta$ by $1 - \\sin^2\\theta$. Everything collects into $3\\sin\\theta - 4\\sin^3\\theta$. The cosine formula is found the same way.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Writing $\\sin 3\\theta = 3\\sin\\theta$.** The cubic term is essential.
- **Swapping the two patterns.** Sine: $3s - 4s^3$. Cosine: $4c^3 - 3c$. The coefficients trade places.
- **Cubing the angle instead of the value.** $\\sin^3\\theta$ means $(\\sin\\theta)^3$.
- **Using the tangent formula where $\\tan^2\\theta = \\dfrac{1}{3}$.** That is $\\theta = 30^\\circ$: $3\\theta = 90^\\circ$ and the tangent is undefined.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see these identities derived step by step with animated figures, open the [Triple Angle Identities Explorer](!/trigonometry/visual-tools/triple-angle-identities). All the identities are collected in the lesson on [trigonometric identities](!/trigonometry/identities).

The other multiples have their own calculators: [double angle](!/trigonometry/calculators/double-angle-calculator), [half angle](!/trigonometry/calculators/half-angle-calculator) and [triple angle](!/trigonometry/calculators/triple-angle-calculator). The six functions of one angle: the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator).` },
  ]

  const seoData = {
    title: "Triple Angle Calculator | Sin, Cos and Tan with Steps | Learn Math Class",
    description: "Type an angle and get sin 3θ, cos 3θ and tan 3θ by the triple-angle formulas, with every step, a direct check and both angles drawn on the unit circle.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/triple-angle-calculator',
    name: "Triple Angle Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 49.0 40.0 A 9 9 0 0 0 47.8 35.5" fill="none" stroke="#C0DD97" stroke-width="1.2"/><path d="M 55.0 40.0 A 15 15 0 0 0 40.0 25.0" fill="none" stroke="#FAC775" stroke-width="1.4"/><line x1="40" y1="40" x2="62.5" y2="27.0" stroke="#B5D4F4" stroke-width="1.3" stroke-dasharray="2.5,2"/><line x1="40" y1="40" x2="53.0" y2="17.5" stroke="#B5D4F4" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="40" y1="40" x2="40.0" y2="14.0" stroke="#E6F1FB" stroke-width="1.5"/><circle cx="40.0" cy="14.0" r="2.6" fill="#FAC775"/><circle cx="62.5" cy="27.0" r="2.5" fill="none" stroke="#B5D4F4" stroke-width="1.3"/><text x="40" y="76" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">3θ</text></svg>`,
    hubDescription: "Type an angle and get sin 3θ, cos 3θ and tan 3θ from the triple-angle formulas, starting from sin θ, cos θ and tan θ. Each formula is filled in with your numbers and checked against the direct value on the unit circle.",
    category: 'Identities',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function TripleAngleCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="tripleangle" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Triple Angle Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="tripleangle" initial={{"x0": "20deg"}} height={600} />
    </CalculatorPage>
  )
}
