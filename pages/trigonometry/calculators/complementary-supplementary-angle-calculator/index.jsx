import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "complementary angle calculator",
    "supplementary angle calculator",
    "complement of an angle",
    "supplement of an angle",
    "explementary angle calculator",
    "angles that add to 90",
    "angles that add to 180",
    "cofunction identities",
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
    pair: onCircle([ray(0, GRAY), ray(D(90), AMBER, true), ray(D(180), '#15803D', true), ray(D(35)), pt(D(35), '35° + 55° = 90°')]),
  }

  const instructions = [
    'Type the angle in **Angle θ**: 35deg for degrees, pi/5 or 0.6 for radians.',
    'Read the **complement** ($90^\\circ - \\theta$), the **supplement** ($180^\\circ - \\theta$) and the **explement** ($360^\\circ - \\theta$). [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **cofunctions** line: complementary angles swap sine and cosine.',
    'On the circle the blue wedge is the angle, the amber wedge its complement and the green wedge its supplement.',
    '**How it was found** shows each subtraction.',
  ]

  const initial = {"x0": "35deg"}
  const demos = {
    find: {
      title: "Complement and supplement",
      initial,
      script: [
        {"say": "θ = 35°\nComplement 55°, supplement 145°."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "35deg"},
        {"wait": 3200},
        {"say": "TYPE 60deg\nComplement 30°: the familiar pair\nof a 30-60-90 triangle."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "60deg"},
        {"wait": 3200},
        {"say": "TYPE 120deg\nAn obtuse angle has no positive complement.\nIts supplement is 60°."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "120deg"},
        {"wait": 3400},
        {"say": "TYPE pi/4\n45° is its own complement."},
        {"set": "input[aria-label=\"Angle θ\"]", "value": "pi/4"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-complement-and-supplement", title: "Finding the complement and supplement", demo: "find", picture: null, caption: null,
      content: `Type an angle and the calculator subtracts it from $90^\\circ$, from $180^\\circ$ and from $360^\\circ$.

- **Complementary** angles add up to $90^\\circ$ (a right angle).
- **Supplementary** angles add up to $180^\\circ$ (a straight line).
- **Explementary** angles add up to $360^\\circ$ (a full turn).` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `Each result is given in degrees and radians. When a subtraction gives zero or a negative number the line says "not a positive angle": an obtuse angle has no complement in the usual sense, and an angle of more than $180^\\circ$ has no supplement.

In radians the three totals are $\\dfrac{\\pi}{2}$, $\\pi$ and $2\\pi$.` },
    { id: "where-they-appear", title: "Where these pairs appear", demo: null, picture: "pair", caption: 'The angle and its complement fill a right angle.',
      content: `- The two acute angles of a right triangle are complementary, because the three angles add up to $180^\\circ$ and one of them is $90^\\circ$.
- Two angles that form a straight line are supplementary. So are neighbouring angles of a parallelogram.
- Opposite angles of a quadrilateral inscribed in a circle are supplementary.` },
    { id: "cofunctions", title: "Cofunctions", demo: null, picture: null, caption: null,
      content: `Complementary angles swap each function with its cofunction:

$$\\sin\\theta = \\cos(90^\\circ - \\theta), \\qquad \\tan\\theta = \\cot(90^\\circ - \\theta), \\qquad \\sec\\theta = \\csc(90^\\circ - \\theta)$$

In a right triangle the side opposite one acute angle is the side adjacent to the other, which is all this says. The "co" in cosine stands for "complement".

Supplementary angles share a sine and have opposite cosines: $\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Swapping the two words.** Complementary: $90^\\circ$. Supplementary: $180^\\circ$.
- **Subtracting from the wrong total in radians.** The complement is $\\dfrac{\\pi}{2} - \\theta$, not $90 - \\theta$.
- **Giving an obtuse angle a complement.** $90^\\circ - 120^\\circ$ is negative.
- **Thinking the two angles must touch.** They only need to add up to the total.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see nine kinds of angles and angle pairs with draggable handles, open the [Angle Types Explorer](!/trigonometry/visual-tools/angle-types). Conversion between the units is covered in the lesson on [degrees and radians](!/trigonometry/degrees-radians).

Reference and coterminal angles: the [Reference Angle Calculator](!/trigonometry/calculators/reference-angle-calculator). The identities for $180^\\circ - \\theta$: the [Trig Identities Calculator](!/trigonometry/calculators/trig-identities-calculator).` },
  ]

  const seoData = {
    title: "Complementary and Supplementary Angle Calculator | Learn Math Class",
    description: "Find the complement, supplement and explement of any angle in degrees or radians, with the cofunction identities and the angles drawn on a circle.",
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/complementary-supplementary-angle-calculator',
    name: "Complementary and Supplementary Angle Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="20" y1="8" x2="20" y2="68" stroke="#B5D4F4" stroke-width="0.9"/><line x1="20" y1="60" x2="62" y2="30" stroke="#E6F1FB" stroke-width="1.6"/><path d="M 34 60 A 14 14 0 0 0 31.4 51.9" fill="none" stroke="#85B7EB" stroke-width="1.6"/><path d="M 29.3 53.4 A 11 11 0 0 0 20 49" fill="none" stroke="#FAC775" stroke-width="1.6"/><rect x="20" y="54" width="6" height="6" fill="none" stroke="#B5D4F4" stroke-width="0.9"/><text x="42" y="56" font-family="Georgia,serif" font-size="8" fill="#85B7EB" text-anchor="middle" font-style="italic">θ</text><text x="27" y="44" font-family="Georgia,serif" font-size="6.5" fill="#FAC775" text-anchor="middle" font-style="italic">90°−θ</text></svg>`,
    hubDescription: "Type an angle and get its complement, its supplement and its explement, in degrees and in radians. The calculator says when an angle has no positive complement or supplement, and shows the cofunction link between complementary angles.",
    category: 'Angles',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function ComplementarySupplementaryAngleCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="anglepairs" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Complementary and Supplementary Angle Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="anglepairs" initial={{"x0": "35deg"}} height={600} />
    </CalculatorPage>
  )
}
