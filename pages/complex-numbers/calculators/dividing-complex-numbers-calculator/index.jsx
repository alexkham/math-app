import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "dividing complex numbers calculator",
    "complex number division calculator",
    "divide complex numbers",
    "quotient of complex numbers",
    "complex division with steps",
    "rationalize complex denominator",
    "(a+bi)/(c+di) calculator",
    "divide imaginary numbers calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    back: draw(0.03, [seg(0, 0, 0, 4, NAVY), seg(0, 0, 2, 2, BLUE), seg(0, 0, 1, 1, AMBER, 3), pt(0, 4, 'z₁ = 4i'), pt(2, 2, 'z₂', BLUE), pt(1, 1, 'z₁ / z₂', AMBER)]),
  }

  const instructions = [
    'Type the number on top, $z_1$, in **Re z₁** and **Im z₁**, and the number underneath, $z_2$, in **Re z₂** and **Im z₂**.',
    'Read the **quotient**. With whole numbers it is given as exact fractions, with a decimal beside it. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the two products with the conjugate: these are the steps of the method. [Learn more about the conjugate method](!#dividing-two-complex-numbers)',
    'On the complex plane $z_1$ is navy, $z_2$ is blue and the quotient is amber.',
    '**How it was found** writes out the whole division.',
  ]

  const initial = {"a": 3, "b": 2, "h": 1, "k": -1}
  const demos = {
    div: {
      title: "Dividing two complex numbers",
      initial,
      script: [
        {"say": "(3 + 2i) / (1 − i)\nMultiply top and bottom by 1 + i.\nThe bottom becomes 2."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "3"},
        {"wait": 3400},
        {"say": "TYPE z₂ = 2i\nDividing by a multiple of i.\nThe bottom becomes 4."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "0"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "2"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 3 + 2i\nA number divided by itself is 1."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "3"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "2"},
        {"wait": 3200},
      ],
    },
    zero: {
      title: "Reciprocals and division by zero",
      initial,
      script: [
        {"say": "1 / (3 + 4i)\nThe reciprocal:\n3/25 − (4/25)i."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "1"},
        {"set": "input[aria-label=\"Im z₁\"]", "value": "0"},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "3"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "4"},
        {"wait": 3200},
        {"say": "TYPE z₂ = i\n1 / i = −i."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "0"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "1"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 0\nDivision by 0 is not defined.\nThe last answer stays, greyed."},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "0"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "dividing-two-complex-numbers", title: "Dividing two complex numbers", demo: "div", picture: null, caption: null,
      content: `To divide $z_1 = a + bi$ by $z_2 = c + di$, multiply the top and the bottom by the **conjugate** of the bottom, $c - di$:

$$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{(c + di)(c - di)} = \\dfrac{(ac + bd) + (bc - ad)\\,i}{c^2 + d^2}$$

The bottom becomes the real number $c^2 + d^2$, and a complex number is divided by a real number part by part.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Quotient** is the result. When the numbers are whole, each part is an exact fraction in lowest terms.
- **Top times the conjugate** is the new numerator.
- **Bottom times the conjugate** is the new denominator, always a positive real number.
- **Moduli divide** and **Arguments subtract** describe the same quotient in polar form.` },
    { id: "why-the-conjugate-works", title: "Why the conjugate works", demo: null, picture: null, caption: null,
      content: `A number times its conjugate has no imaginary part:

$$(c + di)(c - di) = c^2 - (di)^2 = c^2 + d^2$$

So this multiplication clears $i$ from the denominator, in the same way that multiplying by a conjugate clears a square root from a denominator. Since the top and the bottom are multiplied by the same number, the value of the fraction does not change.` },
    { id: "dividing-in-polar-form", title: "Dividing in polar form", demo: null, picture: "back", caption: 'Dividing $4i$ by $2 + 2i$: moduli $4$ and $2\\sqrt{2}$ divide, angles $90^\\circ$ and $45^\\circ$ subtract.',
      content: `With $z_1 = r_1(\\cos\\alpha + i\\sin\\alpha)$ and $z_2 = r_2(\\cos\\beta + i\\sin\\beta)$,

$$\\dfrac{z_1}{z_2} = \\dfrac{r_1}{r_2}\\,\\big(\\cos(\\alpha - \\beta) + i\\sin(\\alpha - \\beta)\\big)$$

The moduli divide and the arguments subtract. Dividing by $z_2$ undoes what multiplying by $z_2$ does: it shrinks by the factor $r_2$ and turns back through the angle $\\beta$.` },
    { id: "reciprocals-and-zero", title: "Reciprocals and division by zero", demo: "zero", picture: null, caption: null,
      content: `The **reciprocal** of $z = c + di$ is the special case with $1$ on top:

$$\\dfrac{1}{c + di} = \\dfrac{c - di}{c^2 + d^2}$$

For example $\\dfrac{1}{i} = -i$. Every complex number has a reciprocal except $0$: then $c^2 + d^2 = 0$ and the division is not defined.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Dividing part by part.** $\\dfrac{a + bi}{c + di}$ is not $\\dfrac{a}{c} + \\dfrac{b}{d}\\,i$.
- **Multiplying only the bottom by the conjugate.** The top must be multiplied too.
- **Using the conjugate of the top.** It is the conjugate of the denominator that is needed.
- **Writing $c^2 - d^2$ underneath.** $(c + di)(c - di) = c^2 + d^2$, with a plus.
- **Leaving $i$ in the denominator.** The answer should be written as $x + yi$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To drag the two numbers and watch the quotient move, open the [Complex Division Visualizer](!/complex-numbers/visual-tools/division). The theory is in the lessons on [operations with complex numbers](!/complex-numbers/operations) and the [multiplicative inverse](!/complex-numbers/multiplicative-inverse).

The conjugate itself is worked out by the [Complex Conjugate Calculator](!/complex-numbers/calculators/complex-conjugate-calculator); products by the [Multiplying Complex Numbers Calculator](!/complex-numbers/calculators/multiplying-complex-numbers-calculator).` },
  ]

  const seoData = {
    title: "Dividing Complex Numbers Calculator with Steps | Learn Math Class",
    description: "Divide two complex numbers step by step by multiplying with the conjugate of the denominator. Exact fractions, the polar view and the picture on the complex plane.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/dividing-complex-numbers-calculator',
    name: "Dividing Complex Numbers Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="30" font-family="Georgia,serif" font-size="13" fill="#E6F1FB" text-anchor="middle" font-style="italic">a + bi</text><line x1="14" y1="38" x2="66" y2="38" stroke="#FAC775" stroke-width="1.6"/><text x="40" y="56" font-family="Georgia,serif" font-size="13" fill="#C0DD97" text-anchor="middle" font-style="italic">c + di</text></svg>`,
    hubDescription: "Type two complex numbers and get their quotient as exact fractions, with every step of the conjugate method: the top and the bottom multiplied by the conjugate of the divisor, then each part divided. The polar view shows the moduli dividing and the arguments subtracting.",
    category: 'Arithmetic',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DividingComplexNumbersCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="cdiv" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Dividing Complex Numbers Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="cdiv" initial={{"a": 3, "b": 2, "h": 1, "k": -1}} height={600} />
    </CalculatorPage>
  )
}
