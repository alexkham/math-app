import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "half angle calculator",
    "half angle formula calculator",
    "sin x/2 calculator",
    "cos x/2 calculator",
    "tan x/2 calculator",
    "half angle identities",
    "half angle formulas",
    "sin 15 degrees exact",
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
    both: onCircle([ray(D(120), GRAY, true), pt(D(120), 'θ', GRAY, false), ray(D(60)), pt(D(60), 'θ/2')]),
  }

  const instructions = [
    'Type the angle in **Angle θ**: 30deg for degrees, pi/6 or a plain number for radians.',
    'Read $\\sin\\theta$ and $\\cos\\theta$, the starting values, then the sine, cosine and tangent of $\\dfrac{\\theta}{2}$. [Learn more about reading the answer](!#reading-the-answer)',
    'On the circle the dashed grey line is $\\theta$ and the navy line is $\\dfrac{\\theta}{2}$; the blue and amber legs are its cosine and sine.',
    '**How it was found** puts your numbers into each formula and checks the result directly. [Learn more about the formulas](!#the-formulas)',
  ]

  const initial = {"x0": "120deg"}
  const demos = {
    find: {
      title: "Halving an angle",
      initial,
      script: [
        {"say": "θ = 120°\nHalf is 60°, in quadrant I:\nboth signs positive."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "120deg"},
        {"wait": 3400},
        {"say": "TYPE 300deg\nHalf is 150°, in quadrant II:\nthe cosine takes the minus sign."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "300deg"},
        {"wait": 3400},
        {"say": "TYPE 30deg\nExact values at 15°:\nsin 15° ≈ 0.2588."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "30deg"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "using-the-calculator", title: "Using the calculator", demo: "find", picture: null, caption: null,
      content: `Type an angle $\\theta$ and the calculator works out the sine, cosine and tangent of **half** that angle, using $\\cos\\theta$ and $\\sin\\theta$.

The square-root formulas leave the sign open. The calculator settles it from the quadrant in which $\\dfrac{\\theta}{2}$ lies.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **The angle** gives $\\theta$ in both units and the new angle in degrees.
- **Starting values** are $\\sin\\theta$ and $\\cos\\theta$, exact at the familiar angles.
- **Sine**, **Cosine** and **Tangent** show the formula and the value it gives.

A tangent is marked **undefined** when the cosine of the new angle is $0$. When $\\tan\\theta$ itself is undefined, the tangent is taken as sine over cosine instead.` },
    { id: "the-formulas", title: "The formulas", demo: null, picture: "both", caption: 'The angle $\\theta$ (dashed) and its half $\\dfrac{\\theta}{2}$.',
      content: `$$\\sin\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1 - \\cos\\theta}{2}} \\qquad \\cos\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1 + \\cos\\theta}{2}}$$

$$\\tan\\dfrac{\\theta}{2} = \\dfrac{\\sin\\theta}{1 + \\cos\\theta} = \\dfrac{1 - \\cos\\theta}{\\sin\\theta}$$

The sign in front of each root is the sign of that function in the quadrant of $\\dfrac{\\theta}{2}$, not of $\\theta$. The tangent forms need no sign choice.` },
    { id: "where-they-come-from", title: "Where the formulas come from", demo: null, picture: null, caption: null,
      content: `Start from the double-angle formulas for cosine, written for the angle $\\dfrac{\\theta}{2}$:

$$\\cos\\theta = 1 - 2\\sin^2\\dfrac{\\theta}{2} \\qquad \\cos\\theta = 2\\cos^2\\dfrac{\\theta}{2} - 1$$

Solve the first for $\\sin\\dfrac{\\theta}{2}$ and the second for $\\cos\\dfrac{\\theta}{2}$. Taking the square root is what brings in the $\\pm$.

They give exact values at new angles: with $\\theta = 30^\\circ$, $\\sin 15^\\circ = \\sqrt{\\dfrac{1 - \\frac{\\sqrt{3}}{2}}{2}} \\approx 0.2588$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Taking the sign from $\\theta$.** It comes from the quadrant of $\\dfrac{\\theta}{2}$. For $\\theta = 300^\\circ$ the half angle $150^\\circ$ is in quadrant II, so its cosine is negative.
- **Keeping both signs.** Only one of $\\pm$ is correct for a given angle.
- **Halving the value.** $\\sin\\dfrac{\\theta}{2}$ is not $\\dfrac{\\sin\\theta}{2}$.
- **Swapping the signs inside the roots.** Sine goes with $1 - \\cos\\theta$, cosine with $1 + \\cos\\theta$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see these identities derived step by step with animated figures, open the [Half Angle Identities Explorer](!/trigonometry/visual-tools/half-angle-identities). All the identities are collected in the lesson on [trigonometric identities](!/trigonometry/identities).

The other multiples have their own calculators: [double angle](!/trigonometry/calculators/double-angle-calculator), [half angle](!/trigonometry/calculators/half-angle-calculator) and [triple angle](!/trigonometry/calculators/triple-angle-calculator). The six functions of one angle: the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator).` },
  ]

  const seoData = {
    title: "Half Angle Calculator | Sin, Cos and Tan with Steps | Learn Math Class",
    description: "Type an angle and get sin θ/2, cos θ/2 and tan θ/2 by the half-angle formulas, with the correct sign from the quadrant, every step and a unit-circle picture.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/half-angle-calculator',
    name: "Half Angle Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 49.0 40.0 A 9 9 0 0 0 35.5 32.2" fill="none" stroke="#C0DD97" stroke-width="1.2"/><path d="M 55.0 40.0 A 15 15 0 0 0 47.5 27.0" fill="none" stroke="#FAC775" stroke-width="1.4"/><line x1="40" y1="40" x2="27.0" y2="17.5" stroke="#B5D4F4" stroke-width="1.3" stroke-dasharray="2.5,2"/><line x1="40" y1="40" x2="53.0" y2="17.5" stroke="#E6F1FB" stroke-width="1.5"/><circle cx="53.0" cy="17.5" r="2.6" fill="#FAC775"/><circle cx="27.0" cy="17.5" r="2.5" fill="none" stroke="#B5D4F4" stroke-width="1.3"/><text x="40" y="76" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">θ/2</text></svg>`,
    hubDescription: "Type an angle and get the sine, cosine and tangent of half of it from the half-angle formulas. The calculator picks the right sign from the quadrant of the half angle, shows each step and draws both angles on the unit circle.",
    category: 'Identities',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function HalfAngleCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="halfangle" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Half Angle Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="halfangle" initial={{"x0": "120deg"}} height={600} />
    </CalculatorPage>
  )
}
