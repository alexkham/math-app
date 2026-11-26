import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "arc length calculator",
    "sector area calculator",
    "area of a sector calculator",
    "chord length calculator",
    "segment area calculator",
    "arc length formula",
    "central angle arc length",
    "circle sector calculator",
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
    radian: scenePicture({ expressions: [{ text: 'x^2 + y^2 = 4', color: '#94a3b8' }], view: { cx: 0, cy: 0, ux: 0.015, uy: 0.015 } }, { ...size, annotations: [{ type: 'segment', x: 0, y: 0, x2: 2, y2: 0, color: NAVY, width: 2.5 }, { type: 'segment', x: 0, y: 0, x2: 2 * Math.cos(1), y2: 2 * Math.sin(1), color: NAVY, width: 2.5 }, { type: 'point', x: 2 * Math.cos(0.5), y: 2 * Math.sin(0.5), style: 'solid', color: AMBER, radius: 5, label: 'arc = radius' }] }),
  }

  const instructions = [
    'Type the radius in **Radius r** and the central angle in **Angle θ** (60deg, pi/3 or a number of radians).',
    'Read the **arc length** and the **sector area**, exact in terms of $\\pi$ where possible. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **chord**, the **segment area** and the share of the whole circle.',
    'On the picture the navy arc is the arc, the shaded part is the sector and the dashed amber line is the chord.',
    '**How it was found** gives each formula with your numbers. [Learn more about the formulas](!#the-formulas)',
  ]

  const initial = {"a": 3, "x0": "60deg"}
  const demos = {
    find: {
      title: "Arc and sector of a circle",
      initial,
      script: [
        {"say": "r = 3, θ = 60°\nArc π ≈ 3.14,\nsector area 3π/2 ≈ 4.71."},
        {"set": "input[aria-label=\"Radius r\"]", "value": "3"},
        {"wait": 3400},
        {"say": "TYPE θ = 180deg\nHalf the circle: arc 3π,\nand the chord is the diameter, 6."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "180deg"},
        {"wait": 3400},
        {"say": "TYPE r = 2, θ = 1\nOne radian: the arc equals the radius."},
        {"set": "input[aria-label=\"Radius r\"]", "value": "2"},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "1"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-arc-length-and-sector-area", title: "Finding arc length and sector area", demo: "find", picture: null, caption: null,
      content: `Type the radius of the circle and the central angle. The calculator gives the length of the arc that the angle cuts off and the area of the sector, the "slice" between the two radii.

The angle may be typed in degrees with deg, or in radians. It must be between $0$ and a full turn.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Arc length** is $s = r\\theta$.
- **Sector area** is $A = \\dfrac{1}{2}r^2\\theta$.
- **Chord** is the straight distance between the ends of the arc.
- **Segment area** is the part of the sector between the chord and the arc.
- **Share of the circle** is the fraction $\\dfrac{\\theta}{2\\pi}$, as a percentage.

Lengths are in the units of the radius and areas in those units squared.` },
    { id: "the-formulas", title: "The formulas", demo: null, picture: "radian", caption: 'An angle of one radian cuts an arc as long as the radius.',
      content: `With $\\theta$ in **radians**:

$$s = r\\theta \\qquad A = \\dfrac{1}{2}r^2\\theta$$

Both come from proportion. A full turn is $2\\pi$ radians, the whole circumference is $2\\pi r$ and the whole area is $\\pi r^2$. An angle $\\theta$ is the fraction $\\dfrac{\\theta}{2\\pi}$ of the turn, so it takes that fraction of the circumference and of the area.

With the angle in degrees the same formulas read $s = \\dfrac{\\theta}{360^\\circ} \\cdot 2\\pi r$ and $A = \\dfrac{\\theta}{360^\\circ} \\cdot \\pi r^2$.` },
    { id: "chord-and-segment", title: "Chord and segment", demo: null, picture: null, caption: null,
      content: `The chord joins the two ends of the arc. Splitting the isosceles triangle formed by the two radii down the middle gives

$$\\text{chord} = 2r\\sin\\dfrac{\\theta}{2}$$

The **segment** is what is left of the sector when that triangle is removed:

$$\\text{segment} = \\dfrac{1}{2}r^2\\theta - \\dfrac{1}{2}r^2\\sin\\theta = \\dfrac{1}{2}r^2(\\theta - \\sin\\theta)$$

For a small angle the chord and the arc are almost equal and the segment is very thin.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Using degrees in $s = r\\theta$.** The formula needs radians. $60^\\circ$ is $\\dfrac{\\pi}{3}$, not $60$.
- **Forgetting the $\\dfrac{1}{2}$ in the area.** $A = \\dfrac{1}{2}r^2\\theta$.
- **Using the diameter for $r$.**
- **Confusing sector and segment.** The sector reaches the centre; the segment is cut off by the chord.
- **Confusing arc and chord.** The arc is curved and always the longer of the two.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To drag the angle and the radius and watch the arc and the sector grow, open the [Arc and Sector Explorer](!/trigonometry/visual-tools/arc-sector). The radian is explained in the lesson on [degrees and radians](!/trigonometry/degrees-radians).

Facts about one angle: the [Reference Angle Calculator](!/trigonometry/calculators/reference-angle-calculator). Sine and cosine of the angle: the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator).` },
  ]

  const seoData = {
    title: "Arc Length and Sector Area Calculator | Chord and Segment | Learn Math Class",
    description: "Type a radius and a central angle and get the arc length, sector area, chord length and segment area, exact in terms of pi where possible, with the sector drawn.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/arc-length-sector-area-calculator',
    name: "Arc Length and Sector Area Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 40 40 L 66.0 40.0 A 26 26 0 0 0 48.9 15.6 Z" fill="#85B7EB" fill-opacity="0.28" stroke="none"/><path d="M 66.0 40.0 A 26 26 0 0 0 48.9 15.6" fill="none" stroke="#FAC775" stroke-width="2.6"/><line x1="40" y1="40" x2="66.0" y2="40.0" stroke="#E6F1FB" stroke-width="1.3"/><line x1="40" y1="40" x2="48.9" y2="15.6" stroke="#E6F1FB" stroke-width="1.3"/><text x="64" y="22" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">s</text><text x="52" y="37" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">r</text></svg>`,
    hubDescription: "Type a radius and a central angle and get the arc length, the area of the sector, the length of the chord and the area of the segment. Results are exact in terms of π where possible, and the sector is drawn on its circle.",
    category: 'Angles',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function ArcLengthSectorAreaCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="arcsector" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Arc Length and Sector Area Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="arcsector" initial={{"a": 3, "x0": "60deg"}} height={600} />
    </CalculatorPage>
  )
}
