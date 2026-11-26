import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "trig identities calculator",
    "trigonometric identities calculator",
    "pythagorean identity calculator",
    "negative angle identities",
    "supplementary angle identities",
    "cofunction and shift identities",
    "verify trig identity",
    "sin^2 + cos^2 = 1",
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
    pyth: onCircle([ray(D(60)), { type: 'segment', x: 0, y: 0, x2: 0.5, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: 0.5, y: 0, x2: 0.5, y2: Math.sin(D(60)), color: AMBER, width: 3 }, pt(D(60), 'radius 1')]),
    mirrors: onCircle([ray(D(40)), pt(D(40), 'θ'), ray(D(-40), AMBER, true), pt(D(-40), '−θ', AMBER, false), ray(D(140), GRAY, true), pt(D(140), '180° − θ', GRAY, false)]),
  }

  const instructions = [
    'Choose a family with the buttons: **Pythagorean**, **Negative angle**, **Supplementary angle** or **Shift by 90° and 180°**. [Learn more about the four families](!#the-pythagorean-identities)',
    'Type the angle in **Angle θ**: 60deg for degrees, pi/3 or a number for radians.',
    'Read each identity with the two sides worked out for your angle. [Learn more about reading the answer](!#reading-the-answer)',
    'On the unit circle the navy line is $\\theta$; the amber or hollow marks are the related angle.',
    '**How it was found** explains the identity from the picture.',
  ]

  const initial = {"x0": "60deg"}
  const demos = {
    pyth: {
      title: "The Pythagorean identities",
      initial,
      script: [
        {"say": "θ = 60°\n0.75 + 0.25 = 1,\nand 1 + 3 = 4 = sec² θ."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "60deg"},
        {"wait": 3400},
        {"say": "TYPE 90deg\ncos θ = 0: the identity with tangent\nand secant has nothing to say here."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "90deg"},
        {"wait": 3400},
        {"say": "TYPE 2\nAny angle at all:\nthe first sum is still 1."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "2"},
        {"wait": 3200},
      ],
    },
    mirror: {
      title: "Negative, supplementary and shifted angles",
      initial,
      script: [
        {"say": "TAP Negative angle\n60° and −60°: mirror images\nin the x-axis. Cosine is kept."},
        {"click": "button[role=\"tab\"]:nth-of-type(2)"},
        {"wait": 3400},
        {"say": "TAP Supplementary angle, TYPE 30deg\n150° has the same sine as 30°\nand the opposite cosine."},
        {"click": "button[role=\"tab\"]:nth-of-type(3)"},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "30deg"},
        {"wait": 3400},
        {"say": "TAP Shift by 90° and 180°\nA quarter turn swaps sine and cosine;\na half turn changes both signs."},
        {"click": "button[role=\"tab\"]:nth-of-type(4)"},
        {"wait": 3600},
      ],
    },
  }

  const sectionsContent = [
    { id: "the-pythagorean-identities", title: "The Pythagorean identities", demo: "pyth", picture: "pyth", caption: 'Legs $\\cos\\theta$ and $\\sin\\theta$, hypotenuse $1$.',
      content: `$$\\sin^2\\theta + \\cos^2\\theta = 1 \\qquad 1 + \\tan^2\\theta = \\sec^2\\theta \\qquad 1 + \\cot^2\\theta = \\csc^2\\theta$$

The first is the Pythagorean theorem for the triangle inside the unit circle. Dividing it by $\\cos^2\\theta$ gives the second, and dividing by $\\sin^2\\theta$ the third.

The first holds for every angle. The second needs $\\cos\\theta \\ne 0$ and the third $\\sin\\theta \\ne 0$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `Each line states an identity and then both sides as numbers for your angle, so you can see them agree. Values at the familiar angles are exact.

When a function in an identity is undefined at your angle, the line says so. That is not a failure of the identity: it only applies where both sides exist.` },
    { id: "negative-angles", title: "Negative angles", demo: "mirror", picture: "mirrors", caption: '$-\\theta$ mirrors $\\theta$ in the $x$-axis; $180^\\circ - \\theta$ mirrors it in the $y$-axis.',
      content: `$$\\sin(-\\theta) = -\\sin\\theta \\qquad \\cos(-\\theta) = \\cos\\theta \\qquad \\tan(-\\theta) = -\\tan\\theta$$

Turning by $-\\theta$ reaches the mirror image of the point for $\\theta$ in the $x$-axis: the same $x$, the opposite $y$. So cosine is an **even** function, and sine and tangent are **odd**.` },
    { id: "supplementary-angles", title: "Supplementary angles", demo: null, picture: null, caption: null,
      content: `$$\\sin(180^\\circ - \\theta) = \\sin\\theta \\qquad \\cos(180^\\circ - \\theta) = -\\cos\\theta \\qquad \\tan(180^\\circ - \\theta) = -\\tan\\theta$$

The supplement reaches the mirror image in the $y$-axis: the same $y$, the opposite $x$. Two angles of a triangle can therefore have the same sine, which is behind the ambiguous case of the law of sines.` },
    { id: "shifts", title: "Shifts by a quarter and a half turn", demo: null, picture: null, caption: null,
      content: `$$\\sin(\\theta + 90^\\circ) = \\cos\\theta \\qquad \\cos(\\theta + 90^\\circ) = -\\sin\\theta$$

$$\\sin(\\theta + 180^\\circ) = -\\sin\\theta \\qquad \\cos(\\theta + 180^\\circ) = -\\cos\\theta \\qquad \\tan(\\theta + 180^\\circ) = \\tan\\theta$$

A quarter turn sends the point $(x,\\ y)$ to $(-y,\\ x)$; a half turn sends it to $(-x,\\ -y)$. A full turn changes nothing, so sine and cosine have period $360^\\circ$ and the tangent $180^\\circ$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Writing $\\sin^2\\theta + \\cos^2\\theta = 1$ as $\\sin\\theta + \\cos\\theta = 1$.** The squares are essential.
- **Giving cosine a minus sign for a negative angle.** $\\cos(-\\theta) = \\cos\\theta$.
- **Changing the sine of a supplement.** $\\sin(180^\\circ - \\theta) = +\\sin\\theta$.
- **Losing the minus in $\\cos(\\theta + 90^\\circ) = -\\sin\\theta$.**
- **Checking an identity at one angle and calling it proved.** One angle can only disprove; a proof needs the general argument.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `Each family has a visual explorer with prepared examples: [Pythagorean](!/trigonometry/visual-tools/pythagorean-identities), [negative angle](!/trigonometry/visual-tools/negative-angle-identities), [supplementary angle](!/trigonometry/visual-tools/supplementary-angle-identities) and [shift](!/trigonometry/visual-tools/shift-identities) identities. The full list is in the lesson on [trigonometric identities](!/trigonometry/identities).

Multiples of an angle: the [double angle](!/trigonometry/calculators/double-angle-calculator), [half angle](!/trigonometry/calculators/half-angle-calculator) and [triple angle](!/trigonometry/calculators/triple-angle-calculator) calculators.` },
  ]

  const seoData = {
    title: "Trig Identities Calculator | Pythagorean, Negative Angle, Shift | Learn Math Class",
    description: "Check the basic trigonometric identities at any angle: Pythagorean, negative angle, supplementary angle and shifts by 90° and 180°, with numbers and a unit-circle picture.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/trig-identities-calculator',
    name: "Trig Identities Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="44" r="22" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="12" y1="44" x2="68" y2="44" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="16" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="44" x2="53.2" y2="44" stroke="#97C459" stroke-width="2.2"/><line x1="53.2" y1="44" x2="53.2" y2="26.4" stroke="#FAC775" stroke-width="2.2"/><line x1="40" y1="44" x2="53.2" y2="26.4" stroke="#E6F1FB" stroke-width="1.5"/><circle cx="53.2" cy="26.4" r="2.6" fill="#FAC775"/><text x="40" y="12" font-family="Georgia,serif" font-size="8.5" fill="#E6F1FB" text-anchor="middle" font-style="italic">sin² + cos² = 1</text></svg>`,
    hubDescription: "Pick a family of identities and type an angle: the calculator evaluates both sides with your numbers and shows why they agree on the unit circle. It covers the Pythagorean identities, negative angles, supplementary angles and shifts by 90° and 180°.",
    category: 'Identities',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function TrigIdentitiesCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['pythagorean', 'negativeangle', 'supplementary', 'shiftidentity']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Trig Identities Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['pythagorean', 'negativeangle', 'supplementary', 'shiftidentity']} initial={{"x0": "60deg"}} height={600} />
    </CalculatorPage>
  )
}
