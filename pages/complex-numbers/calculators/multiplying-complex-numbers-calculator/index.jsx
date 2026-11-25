import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "multiplying complex numbers calculator",
    "complex number multiplication calculator",
    "multiply complex numbers",
    "product of complex numbers",
    "foil complex numbers",
    "complex multiplication with steps",
    "(a+bi)(c+di) calculator",
    "multiply imaginary numbers calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    turn: draw(0.03, [seg(0, 0, 2, 1, NAVY), seg(0, 0, 1, 2, BLUE), seg(0, 0, 0, 5, AMBER, 3), pt(2, 1, 'z₁'), pt(1, 2, 'z₂', BLUE), pt(0, 5, 'z₁ z₂ = 5i', AMBER)]),
    byi: draw(0.03, [seg(0, 0, 3, 1, NAVY), seg(0, 0, -1, 3, AMBER, 3), pt(3, 1, 'z'), pt(-1, 3, 'i · z', AMBER)]),
  }

  const instructions = [
    'Type the first number $z_1$ in **Re z₁** and **Im z₁**, and the second number $z_2$ in **Re z₂** and **Im z₂**. For $2 + 3i$ type 2 and 3.',
    'Read the **product**, then its real part and imaginary part worked out separately. [Learn more about reading the answer](!#reading-the-answer)',
    'Read **Moduli multiply** and **Arguments add**: the same product seen in polar form. [Learn more about the polar view](!#multiplying-in-polar-form)',
    'On the complex plane $z_1$ is navy, $z_2$ is blue and the product is amber.',
    '**How it was found** multiplies out the brackets term by term.',
  ]

  const initial = {"a": 2, "b": 3, "h": 1, "k": -1}
  const demos = {
    mul: {
      title: "Multiplying two complex numbers",
      initial,
      script: [
        {"say": "(2 + 3i)(1 − i)\nFour products, then i² = −1.\nThe result is 5 + i."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "2"},
        {"wait": 3200},
        {"say": "TYPE z₂ = i\nMultiplying by i:\na quarter turn, −3 + 2i."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "0"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "1"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 2 − 3i\nThe conjugate of z₁:\nthe product is real, 13."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "2"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "-3"},
        {"wait": 3200},
      ],
    },
    polar: {
      title: "Moduli multiply, arguments add",
      initial,
      script: [
        {"say": "z₁ = 1 + i, z₂ = 1 + i\nEach has modulus √2 and angle 45°.\nProduct: modulus 2, angle 90°."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "1"},
        {"set": "input[aria-label=\"Im z₁\"]", "value": "1"},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "1"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "1"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 2\nA positive real number only stretches:\nthe angle stays 45°."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "2"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "0"},
        {"wait": 3200},
        {"say": "TYPE z₂ = −1\nMultiplying by −1 is a half turn."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "-1"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "multiplying-two-complex-numbers", title: "Multiplying two complex numbers", demo: "mul", picture: null, caption: null,
      content: `Type the two numbers and the calculator multiplies them. For $z_1 = a + bi$ and $z_2 = c + di$, multiply out the brackets, each term by each:

$$(a + bi)(c + di) = ac + ad\\,i + bc\\,i + bd\\,i^2$$

Since $i^2 = -1$, the last term is $-bd$, a real number. Collecting real and imaginary parts:

$$(a + bi)(c + di) = (ac - bd) + (ad + bc)\\,i$$` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Product** is the result, written as $a + bi$.
- **Real part** is $ac - bd$ and **Imaginary part** is $ad + bc$, with your numbers put in. Here $c$ and $d$ are the real and imaginary part of $z_2$.
- **Moduli multiply** and **Arguments add** describe the same product in polar form. When the sum of the angles leaves the range from $-180^\\circ$ to $180^\\circ$, the arrow shows the equivalent principal angle.` },
    { id: "multiplying-in-polar-form", title: "Multiplying in polar form", demo: "polar", picture: "turn", caption: 'Angles $26.57^\\circ$ and $63.43^\\circ$ add up to $90^\\circ$; moduli $\\sqrt{5}$ and $\\sqrt{5}$ multiply to $5$.',
      content: `Write the numbers by modulus and argument: $z_1 = r_1(\\cos\\alpha + i\\sin\\alpha)$ and $z_2 = r_2(\\cos\\beta + i\\sin\\beta)$. Then

$$z_1 z_2 = r_1 r_2\\,\\big(\\cos(\\alpha + \\beta) + i\\sin(\\alpha + \\beta)\\big)$$

The moduli multiply and the arguments add. Geometrically, multiplying by $z_2$ stretches a number by the factor $r_2$ and turns it through the angle $\\beta$.` },
    { id: "multiplying-by-i", title: "Multiplying by i", demo: null, picture: "byi", caption: 'Multiplying by $i$ turns a number a quarter turn counterclockwise.',
      content: `The number $i$ has modulus $1$ and argument $90^\\circ$. So multiplying by $i$ changes no length and turns every number a quarter turn counterclockwise:

$$i\\,(a + bi) = -b + a\\,i$$

Doing it twice is a half turn, which is multiplication by $-1$. That is the geometric meaning of $i^2 = -1$.` },
    { id: "special-products", title: "Special products", demo: null, picture: null, caption: null,
      content: `- **A number times its conjugate** is real: $(a + bi)(a - bi) = a^2 + b^2$.
- **The square**: $(a + bi)^2 = (a^2 - b^2) + 2ab\\,i$.
- **A real factor** multiplies both parts: $k(a + bi) = ka + kb\\,i$.
- **Order does not matter**: $z_1 z_2 = z_2 z_1$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Multiplying part by part.** $(a + bi)(c + di)$ is not $ac + bd\\,i$. All four products are needed.
- **Forgetting that $i^2 = -1$.** The term $bd\\,i^2$ is $-bd$ and belongs to the real part.
- **Getting the sign of $bd$ wrong.** The real part is $ac - bd$, with a minus.
- **Adding moduli or multiplying arguments.** It is the other way round: moduli multiply, arguments add.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To drag the two numbers and watch the product turn and stretch, open the [Complex Multiplication Visualizer](!/complex-numbers/visual-tools/multiplication). The theory is in the lessons on [operations with complex numbers](!/complex-numbers/operations) and the [trigonometric form](!/complex-numbers/trigonometric-form).

Repeated multiplication is handled by the [De Moivre's Theorem Calculator](!/complex-numbers/calculators/de-moivres-theorem-calculator); the reverse operation by the [Dividing Complex Numbers Calculator](!/complex-numbers/calculators/dividing-complex-numbers-calculator).` },
  ]

  const seoData = {
    title: "Multiplying Complex Numbers Calculator with Steps | Learn Math Class",
    description: "Multiply two complex numbers step by step: the four products, the i² = −1 step and the result, plus the polar view where moduli multiply and arguments add.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/multiplying-complex-numbers-calculator',
    name: "Multiplying Complex Numbers Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="20" y1="8" x2="20" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 39.4 54.8 A 20 20 0 0 0 28.6 41.9" fill="none" stroke="#C0DD97" stroke-width="1.1"/><line x1="20" y1="60" x2="54" y2="51" stroke="#85B7EB" stroke-width="1.8"/><line x1="20" y1="60" x2="36" y2="40" stroke="#97C459" stroke-width="1.8"/><line x1="20" y1="60" x2="50" y2="14" stroke="#FAC775" stroke-width="2.1"/><circle cx="54" cy="51" r="2.7" fill="#85B7EB"/><circle cx="36" cy="40" r="2.7" fill="#97C459"/><circle cx="50" cy="14" r="3" fill="#FAC775"/><text x="64" y="30" font-family="Georgia,serif" font-size="12" fill="#E6F1FB" text-anchor="middle">×</text></svg>`,
    hubDescription: "Type two complex numbers and get their product with every step: the four partial products, the step where i squared becomes −1, and the result. The polar view shows the moduli multiplying and the arguments adding, drawn on the complex plane.",
    category: 'Arithmetic',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function MultiplyingComplexNumbersCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="cmul" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Multiplying Complex Numbers Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="cmul" initial={{"a": 2, "b": 3, "h": 1, "k": -1}} height={600} />
    </CalculatorPage>
  )
}
