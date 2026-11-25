import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "distance between complex numbers calculator",
    "complex number distance calculator",
    "midpoint of complex numbers calculator",
    "distance in the complex plane",
    "modulus of the difference",
    "|z1 - z2| calculator",
    "complex plane distance formula",
    "midpoint complex plane",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    triangle: draw(0.035, [seg(4, 6, 1, 6, BLUE, 2, true), seg(1, 6, 1, 2, AMBER, 2, true), seg(1, 2, 4, 6, NAVY, 2.75), pt(2.5, 4, 'midpoint', AMBER, false), pt(1, 2, 'z₁'), pt(4, 6, 'z₂')]),
    circle: draw(0.03, [seg(1, 1, 4, 1, NAVY, 2), pt(1, 1, 'centre'), pt(4, 1, 'distance 3')], [{ text: '(x - 1)^2 + (y - 1)^2 = 9', color: '#94a3b8' }]),
  }

  const instructions = [
    'Type the first number $z_1$ in **Re z₁** and **Im z₁**, and the second number $z_2$ in **Re z₂** and **Im z₂**.',
    'Read the **distance** $|z_1 - z_2|$, exact where possible with a decimal beside it. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **midpoint**, the number halfway between the two.',
    'On the complex plane the navy segment joins the two numbers; the dashed legs are the differences of the real and of the imaginary parts; the hollow dot is the midpoint.',
    '**How it was found** shows the subtraction and the modulus.',
  ]

  const initial = {"a": 1, "b": 2, "h": 4, "k": 6}
  const demos = {
    dist: {
      title: "Distance and midpoint of two numbers",
      initial,
      script: [
        {"say": "z₁ = 1 + 2i, z₂ = 4 + 6i\nLegs 3 and 4:\nthe distance is 5."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "1"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 2 + 3i\nLegs 1 and 1:\nthe distance is √2."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "2"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "3"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 1 − 4i\nSame real part: a vertical segment\nof length 6."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "1"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "-4"},
        {"wait": 3200},
      ],
    },
    origin: {
      title: "Distance from the origin",
      initial,
      script: [
        {"say": "z₂ = 0\nThe distance from 0\nis the modulus of z₁."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "3"},
        {"set": "input[aria-label=\"Im z₁\"]", "value": "4"},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "0"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "0"},
        {"wait": 3200},
        {"say": "TYPE z₂ = −3 − 4i\nThe opposite number:\ntwice the modulus, midpoint 0."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "-3"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "-4"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-distance", title: "Finding the distance", demo: "dist", picture: null, caption: null,
      content: `The distance between two complex numbers $z_1 = a + bi$ and $z_2 = c + di$ is the modulus of their difference:

$$|z_1 - z_2| = \\sqrt{(a - c)^2 + (b - d)^2}$$

Type the two numbers and the calculator subtracts them, then takes the modulus.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Distance** is $|z_1 - z_2|$. It is written exactly when the number under the root is whole, for example $\\sqrt{10}$, with a decimal beside it.
- **Difference** is $z_1 - z_2$, the arrow from $z_2$ to $z_1$.
- **Midpoint** is $\\dfrac{z_1 + z_2}{2}$, given with exact halves.` },
    { id: "the-distance-formula", title: "Where the formula comes from", demo: null, picture: "triangle", caption: 'The legs are the differences of the real parts and of the imaginary parts.',
      content: `On the complex plane $z_1$ and $z_2$ are the points $(a,\\ b)$ and $(c,\\ d)$. The horizontal gap between them is $|a - c|$ and the vertical gap is $|b - d|$. These are the legs of a right triangle whose hypotenuse is the segment joining the two points.

The Pythagorean theorem gives the length of that hypotenuse. It is the ordinary distance formula of coordinate geometry, written for complex numbers.` },
    { id: "the-midpoint", title: "The midpoint", demo: null, picture: null, caption: null,
      content: `The **midpoint** is the average of the two numbers:

$$\\dfrac{z_1 + z_2}{2} = \\dfrac{a + c}{2} + \\dfrac{b + d}{2}\\,i$$

It lies on the segment joining them, at the same distance from each. The average of the real parts gives its real part, and the average of the imaginary parts its imaginary part.` },
    { id: "distance-from-the-origin", title: "Distance from the origin and circles", demo: "origin", picture: "circle", caption: 'All numbers $z$ with $|z - (1 + i)| = 3$: a circle of radius $3$ centred at $1 + i$.',
      content: `When $z_2 = 0$ the distance is just $|z_1|$: the modulus is the distance from the origin.

More generally, the equation $|z - z_0| = r$ describes all numbers at distance $r$ from $z_0$, which is a circle of radius $r$ centred at $z_0$. The inequality $|z - z_0| < r$ describes the inside of that circle.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Subtracting the moduli.** The distance is $|z_1 - z_2|$, not $|z_1| - |z_2|$.
- **Forgetting to square.** The legs are squared before they are added.
- **Losing a sign.** With $z_2 = 1 - 4i$ the vertical gap from $2i$ is $2 - (-4) = 6$.
- **Halving the difference for the midpoint.** The midpoint is half the sum, not half the difference.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To drag the two numbers and watch the triangle change, open the [Complex Distance and Midpoint tool](!/complex-numbers/visual-tools/distance-midpoint). The theory is in the lessons on the [absolute value](!/complex-numbers/absolute-value) and the [geometric representation](!/complex-numbers/geometric-representation) of complex numbers.

The difference on its own is worked out by the [Adding and Subtracting Complex Numbers Calculator](!/complex-numbers/calculators/adding-subtracting-complex-numbers-calculator); the modulus of one number by the [Complex Conjugate Calculator](!/complex-numbers/calculators/complex-conjugate-calculator).` },
  ]

  const seoData = {
    title: "Distance Between Complex Numbers Calculator | Distance and Midpoint | Learn Math Class",
    description: "Find the distance |z₁ − z₂| between two complex numbers and their midpoint, with each step and the right triangle drawn on the complex plane.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/distance-between-complex-numbers-calculator',
    name: "Distance Between Complex Numbers Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="64" x2="74" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="26" y1="52" x2="60" y2="52" stroke="#85B7EB" stroke-width="1.2" stroke-dasharray="2.5,2"/><line x1="60" y1="52" x2="60" y2="20" stroke="#97C459" stroke-width="1.2" stroke-dasharray="2.5,2"/><line x1="26" y1="52" x2="60" y2="20" stroke="#FAC775" stroke-width="2.1"/><circle cx="43" cy="36" r="2.6" fill="none" stroke="#E6F1FB" stroke-width="1.3"/><circle cx="26" cy="52" r="3" fill="#85B7EB"/><circle cx="60" cy="20" r="3" fill="#85B7EB"/></svg>`,
    hubDescription: "Type two complex numbers and get the distance between them, exact where possible, and their midpoint. The steps show the difference and its modulus, and the right triangle is drawn on the complex plane.",
    category: 'Modulus and Conjugate',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DistanceBetweenComplexNumbersCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="cdist" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Distance Between Complex Numbers Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="cdist" initial={{"a": 1, "b": 2, "h": 4, "k": 6}} height={600} />
    </CalculatorPage>
  )
}
