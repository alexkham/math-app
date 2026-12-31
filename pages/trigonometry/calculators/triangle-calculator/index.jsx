import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "triangle calculator",
    "solve a triangle calculator",
    "law of cosines calculator",
    "law of sines calculator",
    "sss triangle calculator",
    "sas triangle calculator",
    "asa triangle calculator",
    "triangle side and angle calculator",
    "triangle area calculator",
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
    labels: scenePicture({ expressions: [], view: { cx: 2.5, cy: 1.5, ux: 0.0175, uy: 0.0175 } }, { ...size, annotations: [{ type: 'polygon', points: [[0, 0], [6, 0], [3.5, 3.6]], color: BLUE, opacity: 0.1, stroke: NAVY }, { type: 'segment', x: 0, y: 0, x2: 6, y2: 0, color: NAVY, width: 2.75 }, { type: 'segment', x: 6, y: 0, x2: 3.5, y2: 3.6, color: BLUE, width: 2.75 }, { type: 'segment', x: 0, y: 0, x2: 3.5, y2: 3.6, color: AMBER, width: 2.75 }, { type: 'point', x: 0, y: 0, style: 'solid', color: NAVY, radius: 4.5, label: 'A' }, { type: 'point', x: 6, y: 0, style: 'solid', color: NAVY, radius: 4.5, label: 'B' }, { type: 'point', x: 3.5, y: 3.6, style: 'solid', color: NAVY, radius: 4.5, label: 'C' }] }),
  }

  const instructions = [
    'Choose what you know: **Three sides (SSS)**, **Two sides and the angle between (SAS)** or **A side and its two angles (ASA)**. [Learn more about the three cases](!#three-sides)',
    'Type the sides as plain numbers and the angles with deg, as in 60deg (a number with no unit is read as radians).',
    'Read all three **sides** and **angles**, the **area**, the **perimeter** and the **kind** of triangle. [Learn more about reading the answer](!#reading-the-answer)',
    'The triangle is drawn to scale. Side $a$ is blue, side $b$ amber and side $c$ navy; each lies opposite the angle with the same letter.',
    '**How it was found** names the law used at each step.',
  ]

  const initial = {"a": 3, "b": 4, "h": 5, "x0": "60deg", "k": "60deg"}
  const demos = {
    sss: {
      title: "Three sides",
      initial,
      script: [
        {"say": "SIDES 3, 4, 5\nThe law of cosines gives the angles:\n36.87°, 53.13° and 90°."},
        {"set": "input[aria-label=\"Side a\"]", "value": "3"},
        {"wait": 3400},
        {"say": "TYPE c = 6\nNow the largest angle is 117.28°:\nan obtuse triangle."},
        {"set": "input[aria-label=\"Side c\"]", "value": "6"},
        {"wait": 3400},
        {"say": "TYPE c = 9\n3 + 4 is less than 9:\nthese lengths make no triangle."},
        {"set": "input[aria-label=\"Side c\"]", "value": "9"},
        {"wait": 3400},
      ],
    },
    sas: {
      title: "Two sides and an angle, then a side and two angles",
      initial,
      script: [
        {"say": "TAP SAS\nSides 3 and 4 with 60° between them:\nthe third side is √13 ≈ 3.6056."},
        {"click": "button[role=\"tab\"]:nth-of-type(2)"},
        {"wait": 3600},
        {"say": "TYPE C = 90deg\nA right angle between 3 and 4:\nthe third side is 5."},
        {"set": "input[aria-label=\"Angle C\"]", "value": "90deg"},
        {"wait": 3400},
        {"say": "TAP ASA\nSide 3 with a 90° and a 60° angle at its ends:\nthe law of sines gives the other two sides."},
        {"click": "button[role=\"tab\"]:nth-of-type(3)"},
        {"wait": 3600},
      ],
    },
  }

  const sectionsContent = [
    { id: "three-sides", title: "Three sides (SSS)", demo: "sss", picture: "labels", caption: 'Side $a$ lies opposite angle $A$, side $b$ opposite $B$, side $c$ opposite $C$.',
      content: `With all three sides known, the **law of cosines** gives each angle:

$$\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$$

and the same with the letters rotated. The third angle can also be found from $A + B + C = 180^\\circ$.

Three lengths make a triangle only if each is shorter than the sum of the other two. Otherwise the calculator says so.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Sides** and **Angles** list all six parts, whichever three you typed.
- **Area** is $\\dfrac{1}{2}ab\\sin C$.
- **Perimeter** is $a + b + c$.
- **Kind** names the triangle by its largest angle (acute, right, obtuse) and by its sides (scalene, isosceles, equilateral).

Angles are given in degrees. Lengths are rounded to four decimals.` },
    { id: "two-sides-and-the-included-angle", title: "Two sides and the angle between them (SAS)", demo: "sas", picture: null, caption: null,
      content: `With sides $a$ and $b$ and the angle $C$ between them, the law of cosines gives the third side directly:

$$c^2 = a^2 + b^2 - 2ab\\cos C$$

For $C = 90^\\circ$ the last term vanishes and this is the Pythagorean theorem. Once $c$ is known the triangle has three known sides, and the other angles follow as in the first case.` },
    { id: "a-side-and-two-angles", title: "A side and two angles (ASA)", demo: null, picture: null, caption: null,
      content: `With side $c$ and the angles $A$ and $B$ at its ends, the third angle is $C = 180^\\circ - A - B$. The **law of sines** then gives the other sides:

$$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$$

The two angles must add up to less than $180^\\circ$, or the sides would never meet.

If the known side is not between the two angles (the case AAS), find the third angle first; then the side lies between two known angles.` },
    { id: "the-two-laws", title: "The two laws", demo: null, picture: null, caption: null,
      content: `- The **law of cosines** needs three sides, or two sides and the angle between them. It extends the Pythagorean theorem to any triangle.
- The **law of sines** needs a side and the angle opposite it, plus one more part. It says each side is proportional to the sine of the opposite angle.

The longest side is always opposite the largest angle, and the shortest side opposite the smallest.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Typing degrees without deg.** 60 alone is read as 60 radians.
- **Using the wrong angle in SAS.** The angle must be the one between the two known sides.
- **Pairing a side with the wrong angle.** Side $a$ is opposite angle $A$.
- **Forgetting the triangle inequality.** Not every three lengths make a triangle.
- **Using the Pythagorean theorem in a triangle with no right angle.** Use the law of cosines.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `**Step-by-step methods by hand:** [how to use the law of sines](!/trigonometry/methods/law-of-sines), [how to use the law of cosines](!/trigonometry/methods/law-of-cosines), [how to solve a right triangle](!/trigonometry/methods/solve-right-triangle), [how to find the area of a triangle with trigonometry](!/trigonometry/methods/triangle-area), [which method should I use to solve a triangle](!/trigonometry/methods/which-triangle-law) and [how to handle the ambiguous case (SSA)](!/trigonometry/methods/ambiguous-case).

To drag the vertices of a triangle and watch its sides, angles and laws update, open the [Triangle Explorer](!/trigonometry/visual-tools/triangle-explorer). The theory is in the lessons on the [law of sines and cosines](!/trigonometry/sines-cosines-law) and the [right triangle](!/trigonometry/right-triangle).

The sine and cosine of an angle: the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator). An angle from its sine or cosine: the [Inverse Trig Calculator](!/trigonometry/calculators/inverse-trig-calculator).` },
  ]

  const seoData = {
    title: "Triangle Calculator | Solve SSS, SAS and ASA with Steps | Learn Math Class",
    description: "Solve any triangle from three sides, two sides and the included angle, or a side and two angles. Law of sines and cosines step by step, with area, perimeter and a drawing.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/triangle-calculator',
    name: "Triangle Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="12,62 66,62 50,20" fill="#85B7EB" fill-opacity="0.16" stroke="none"/><line x1="12" y1="62" x2="66" y2="62" stroke="#E6F1FB" stroke-width="1.7"/><line x1="66" y1="62" x2="50" y2="20" stroke="#85B7EB" stroke-width="1.7"/><line x1="12" y1="62" x2="50" y2="20" stroke="#FAC775" stroke-width="1.7"/><circle cx="12" cy="62" r="2.3" fill="#E6F1FB"/><circle cx="66" cy="62" r="2.3" fill="#E6F1FB"/><circle cx="50" cy="20" r="2.3" fill="#E6F1FB"/><text x="8" y="72" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">A</text><text x="71" y="72" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">B</text><text x="51" y="14" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">C</text><text x="39" y="72" font-family="Georgia,serif" font-size="7.5" fill="#E6F1FB" text-anchor="middle" font-style="italic">c</text><text x="64" y="40" font-family="Georgia,serif" font-size="7.5" fill="#85B7EB" text-anchor="middle" font-style="italic">a</text><text x="25" y="38" font-family="Georgia,serif" font-size="7.5" fill="#FAC775" text-anchor="middle" font-style="italic">b</text></svg>`,
    hubDescription: "Solve a triangle from three sides, from two sides and the angle between them, or from one side and the angles at its ends. The calculator uses the law of cosines and the law of sines step by step, gives the area, the perimeter and the kind of triangle, and draws it to scale.",
    category: 'Triangles',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function TriangleCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['trisss', 'trisas', 'triasa']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Triangle Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['trisss', 'trisas', 'triasa']} initial={{"a": 3, "b": 4, "h": 5, "x0": "60deg", "k": "60deg"}} height={600} />
    </CalculatorPage>
  )
}
