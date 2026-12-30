import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "reference angle calculator",
    "coterminal angle calculator",
    "quadrant calculator",
    "angle type calculator",
    "find the reference angle",
    "coterminal angles",
    "standard position angle",
    "reference angle in radians",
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
    ref: onCircle([ray(D(150)), pt(D(150), '150°'), ray(D(30), GRAY, true), pt(D(30), '30°', GRAY, false)]),
    coterminal: onCircle([ray(D(40)), pt(D(40), '40°, 400°, −320°')]),
  }

  const instructions = [
    'Type the angle in **Angle θ**. For degrees add deg, as in 150deg; for radians type a number or a multiple of $\\pi$, as in 5pi/6.',
    'Read the angle in both units, its **type** and its **quadrant**. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **reference angle** and the **coterminal angles**.',
    'On the circle the navy line is the terminal side. The blue wedge is the angle; the amber wedge is the reference angle.',
    '**How it was found** gives the rule for the quadrant. [Learn more about the rules](!#reference-angle-by-quadrant)',
  ]

  const initial = {"x0": "150deg"}
  const demos = {
    find: {
      title: "Reference angles in the four quadrants",
      initial,
      script: [
        {"say": "θ = 150°\nQuadrant II:\nreference angle 180° − 150° = 30°."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "150deg"},
        {"wait": 3200},
        {"say": "TYPE 225deg\nQuadrant III:\n225° − 180° = 45°."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "225deg"},
        {"wait": 3200},
        {"say": "TYPE 300deg\nQuadrant IV:\n360° − 300° = 60°."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "300deg"},
        {"wait": 3200},
      ],
    },
    other: {
      title: "Negative angles, extra turns, radians",
      initial,
      script: [
        {"say": "θ = −45°\nClockwise. It ends where 315° ends:\nquadrant IV, reference angle 45°."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "-45deg"},
        {"wait": 3400},
        {"say": "TYPE 750deg\nTwo full turns and 30° more."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "750deg"},
        {"wait": 3200},
        {"say": "TYPE 5pi/6\nThe same as 150°, typed in radians."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "5pi/6"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-reference-angle", title: "Finding the reference angle", demo: "find", picture: null, caption: null,
      content: `Type an angle and the calculator gives its **reference angle**: the acute angle between its terminal side and the $x$-axis. It also gives the quadrant, the type of the angle and its coterminal angles.

The angle can be typed in degrees (150deg), in radians as a multiple of $\\pi$ (5pi/6), or as a plain number of radians (2.6). A number with no unit is read as radians.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **The angle** is shown in degrees and radians.
- **Type** is acute, right, obtuse, straight or reflex, judged by the size of the turn.
- **Quadrant** says where the terminal side lies. An angle that ends on an axis belongs to no quadrant.
- **Reference angle** is always between $0^\\circ$ and $90^\\circ$.
- **Coterminal angles** are the nearest ones, one full turn more and one less.
- **Between 0° and 360°** appears when the angle you typed is outside that range.` },
    { id: "reference-angle-by-quadrant", title: "The reference angle by quadrant", demo: null, picture: "ref", caption: '$150^\\circ$ and its reference angle $30^\\circ$.',
      content: `First bring the angle between $0^\\circ$ and $360^\\circ$. Then:

- quadrant I: the angle itself;
- quadrant II: $180^\\circ - \\theta$;
- quadrant III: $\\theta - 180^\\circ$;
- quadrant IV: $360^\\circ - \\theta$.

In radians replace $180^\\circ$ by $\\pi$ and $360^\\circ$ by $2\\pi$. The reference angle is measured to the $x$-axis, never to the $y$-axis.` },
    { id: "why-it-matters", title: "Why the reference angle matters", demo: null, picture: null, caption: null,
      content: `The six trigonometric functions of $\\theta$ have the same sizes as those of its reference angle. Only the signs can differ, and the quadrant decides them.

So $\\sin 150^\\circ$ has the size of $\\sin 30^\\circ = \\dfrac{1}{2}$, and since sine is positive in quadrant II, $\\sin 150^\\circ = \\dfrac{1}{2}$. In the same way $\\cos 150^\\circ = -\\cos 30^\\circ = -\\dfrac{\\sqrt{3}}{2}$.

This reduces every angle to one between $0^\\circ$ and $90^\\circ$.` },
    { id: "coterminal-angles", title: "Coterminal angles", demo: "other", picture: "coterminal", caption: '$40^\\circ$, $400^\\circ$ and $-320^\\circ$ end on the same ray.',
      content: `Two angles are **coterminal** when they end on the same ray. They differ by a whole number of full turns:

$$\\theta + 360^\\circ k \\qquad \\text{or} \\qquad \\theta + 2\\pi k$$

for any whole number $k$. Coterminal angles have the same reference angle and the same values of all six functions. A negative angle turns clockwise: $-45^\\circ$ is coterminal with $315^\\circ$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Measuring to the $y$-axis.** The reference angle is the angle to the $x$-axis.
- **A negative reference angle.** It is always positive and acute.
- **Skipping the reduction.** For $750^\\circ$ or $-45^\\circ$, find the coterminal angle between $0^\\circ$ and $360^\\circ$ first.
- **Mixing units.** $180 - \\theta$ only works when $\\theta$ is in degrees.
- **Giving a quadrant to an angle on an axis.** $90^\\circ$ is in no quadrant.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To turn an angle by hand and watch its reference angle, complement and coterminal partners, open the [Angle Explorer](!/trigonometry/visual-tools/angle-explorer). The theory is in the lesson on the [unit circle](!/trigonometry/unit-circle). To drag a point and read all six values of its angle, use the [interactive unit circle](!/visual-tools/unit-circle).

The six functions of an angle, built on its reference angle, come from the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator). Complements and supplements: the [Complementary and Supplementary Angle Calculator](!/trigonometry/calculators/complementary-supplementary-angle-calculator).` },
  ]

  const seoData = {
    title: "Reference Angle Calculator | Quadrant and Coterminal Angles | Learn Math Class",
    description: "Type an angle in degrees or radians and get its reference angle, quadrant, type and coterminal angles, with each step and the angle drawn in standard position.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/reference-angle-calculator',
    name: "Reference Angle Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 49.0 40.0 A 9 9 0 0 0 32.2 35.5" fill="none" stroke="#C0DD97" stroke-width="1.2"/><path d="M 27.0 32.5 A 15 15 0 0 0 25.0 40.0" fill="none" stroke="#FAC775" stroke-width="1.6"/><line x1="40" y1="40" x2="17.5" y2="27.0" stroke="#E6F1FB" stroke-width="1.5"/><circle cx="17.5" cy="27.0" r="2.6" fill="#FAC775"/><text x="26" y="31" font-family="Georgia,serif" font-size="8" fill="#FAC775" text-anchor="middle" font-style="italic">θᵣ</text></svg>`,
    hubDescription: "Type any angle in degrees or radians and get its reference angle, its quadrant, its type and its coterminal angles. Negative angles and angles of more than a full turn are reduced first, and the angle is drawn in standard position.",
    category: 'Angles',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function ReferenceAngleCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="angleinfo" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Reference Angle Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="angleinfo" initial={{"x0": "150deg"}} height={600} />
    </CalculatorPage>
  )
}
