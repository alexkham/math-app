import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "adding complex numbers calculator",
    "subtracting complex numbers calculator",
    "complex number addition calculator",
    "complex number subtraction calculator",
    "add complex numbers",
    "subtract complex numbers",
    "sum of complex numbers",
    "difference of complex numbers",
    "parallelogram rule complex numbers",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    sum: draw(0.03, [seg(3, 1, 4, 4, GRAY, 1.5, true), seg(1, 3, 4, 4, GRAY, 1.5, true), seg(0, 0, 3, 1, NAVY), seg(0, 0, 1, 3, BLUE), seg(0, 0, 4, 4, AMBER, 3), pt(3, 1, 'z₁'), pt(1, 3, 'z₂', BLUE), pt(4, 4, 'z₁ + z₂', AMBER)]),
    difference: draw(0.03, [seg(1, 3, 4, 1, AMBER, 1.75, true), seg(0, 0, 4, 1, NAVY), seg(0, 0, 1, 3, BLUE), seg(0, 0, 3, -2, AMBER, 3), pt(4, 1, 'z₁'), pt(1, 3, 'z₂', BLUE), pt(3, -2, 'z₁ − z₂', AMBER)]),
  }

  const instructions = [
    'Choose **Add** or **Subtract** with the two buttons. [Learn more about the two operations](!#adding-two-complex-numbers)',
    'Type the first number $z_1$ in **Re z₁** and **Im z₁**, and the second number $z_2$ in **Re z₂** and **Im z₂**. For $3 + 2i$ type 3 and 2.',
    'Read the result, then the real part and the imaginary part worked out separately. [Learn more about reading the answer](!#reading-the-answer)',
    'On the complex plane $z_1$ is navy, $z_2$ is blue and the result is amber.',
    '**How it was found** shows each step.',
  ]

  const initial = {"a": 3, "b": 2, "h": 1, "k": -4}
  const demos = {
    add: {
      title: "Adding two complex numbers",
      initial,
      script: [
        {"say": "(3 + 2i) + (1 − 4i)\nReal parts: 3 + 1 = 4.\nImaginary parts: 2 − 4 = −2."},
        {"set": "input[aria-label=\"Re z₁\"]", "value": "3"},
        {"wait": 3200},
        {"say": "TYPE z₂ = −2 + 3i\nThe sum becomes 1 + 5i.\nThe amber diagonal follows."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "-2"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "3"},
        {"wait": 3200},
        {"say": "TYPE z₂ = −3 − 2i\nThe opposite of z₁:\nthe sum is 0."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "-3"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "-2"},
        {"wait": 3200},
      ],
    },
    sub: {
      title: "Subtracting two complex numbers",
      initial,
      script: [
        {"say": "CLICK Subtract\nNow the second number is taken away\nfrom the first."},
        {"click": "button[role=\"tab\"]:nth-of-type(2)"},
        {"wait": 2800},
        {"say": "(3 + 2i) − (1 − 4i)\nReal parts: 3 − 1 = 2.\nImaginary parts: 2 − (−4) = 6."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "1"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "-4"},
        {"wait": 3200},
        {"say": "TYPE z₂ = 3 + 2i\nA number minus itself is 0."},
        {"set": "input[aria-label=\"Re z₂\"]", "value": "3"},
        {"set": "input[aria-label=\"Im z₂\"]", "value": "2"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "adding-two-complex-numbers", title: "Adding two complex numbers", demo: "add", picture: null, caption: null,
      content: `Choose **Add** and type the two numbers. For $z_1 = a + bi$ and $z_2 = c + di$ the sum is

$$z_1 + z_2 = (a + c) + (b + d)\\,i$$

Real parts are added to real parts, imaginary parts to imaginary parts. Nothing else happens: $i$ behaves like a letter in ordinary algebra, and like terms are collected.` },
    { id: "subtracting-two-complex-numbers", title: "Subtracting two complex numbers", demo: "sub", picture: null, caption: null,
      content: `Choose **Subtract**. The difference is found the same way:

$$z_1 - z_2 = (a - c) + (b - d)\\,i$$

Take care with the signs when the second number has a negative part: subtracting $-4i$ adds $4i$. Subtracting $z_2$ is the same as adding its opposite, $-z_2 = -c - di$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Sum** or **Difference** is the result, written as $a + bi$.
- **Real part** and **Imaginary part** show the two small calculations that produce it.
- **Modulus of the result** is its distance from the origin, exact where possible.

Each box accepts whole numbers, decimals, negative numbers and fractions such as 1/2. A purely real number has imaginary part 0; a purely imaginary one has real part 0.` },
    { id: "the-parallelogram-rule", title: "The parallelogram rule", demo: null, picture: "sum", caption: 'The sum $z_1 + z_2$ is the diagonal of the parallelogram built on $z_1$ and $z_2$.',
      content: `On the complex plane a number is an arrow from the origin. To add two numbers, place the second arrow at the tip of the first: where it ends is the sum. Doing it in the other order gives the same point, and the two paths form a parallelogram whose diagonal is $z_1 + z_2$.

This is why addition of complex numbers is the same as addition of vectors, and why the order does not matter: $z_1 + z_2 = z_2 + z_1$.` },
    { id: "the-difference-as-an-arrow", title: "The difference as an arrow", demo: null, picture: "difference", caption: 'The dashed arrow from $z_2$ to $z_1$, moved to the origin, is $z_1 - z_2$.',
      content: `The difference $z_1 - z_2$ is the arrow that leads from $z_2$ to $z_1$. Moved so that it starts at the origin, it ends at the number $z_1 - z_2$.

Its length, $|z_1 - z_2|$, is the distance between the two numbers on the plane.` },
    { id: "the-triangle-inequality", title: "The triangle inequality", demo: null, picture: null, caption: null,
      content: `The three arrows $z_1$, $z_2$ and $z_1 + z_2$ form a triangle, and one side of a triangle is never longer than the other two together:

$$|z_1 + z_2| \\le |z_1| + |z_2|$$

Equality holds only when the two numbers point in the same direction. The calculator shows both sides of this inequality for your numbers.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Adding a real part to an imaginary part.** $3 + 2i$ is not $5i$. The two parts stay separate.
- **Losing a sign in subtraction.** $(3 + 2i) - (1 - 4i)$ has imaginary part $2 - (-4) = 6$, not $-2$.
- **Adding moduli.** $|z_1 + z_2|$ is usually smaller than $|z_1| + |z_2|$.
- **Adding arguments.** Angles add when numbers are multiplied, not when they are added.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To drag the two numbers and watch the parallelogram move, open the [Complex Addition and Subtraction Visualizer](!/complex-numbers/visual-tools/addition-subtraction). The theory is in the lesson on [operations with complex numbers](!/complex-numbers/operations).

The other operations have their own calculators: [multiplying](!/complex-numbers/calculators/multiplying-complex-numbers-calculator) and [dividing](!/complex-numbers/calculators/dividing-complex-numbers-calculator) complex numbers. The length of the difference is worked out by the [Distance Between Complex Numbers Calculator](!/complex-numbers/calculators/distance-between-complex-numbers-calculator).` },
  ]

  const seoData = {
    title: "Adding and Subtracting Complex Numbers Calculator | Learn Math Class",
    description: "Add or subtract two complex numbers and see every step: real parts, imaginary parts, the result and its modulus, drawn with the parallelogram rule on the complex plane.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/adding-subtracting-complex-numbers-calculator',
    name: "Adding and Subtracting Complex Numbers Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="16" y1="8" x2="16" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="44" y1="50" x2="56" y2="16" stroke="#B5D4F4" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="28" y1="28" x2="56" y2="16" stroke="#B5D4F4" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="16" y1="62" x2="44" y2="50" stroke="#85B7EB" stroke-width="1.8"/><line x1="16" y1="62" x2="28" y2="28" stroke="#97C459" stroke-width="1.8"/><line x1="16" y1="62" x2="56" y2="16" stroke="#FAC775" stroke-width="2.1"/><circle cx="44" cy="50" r="2.7" fill="#85B7EB"/><circle cx="28" cy="28" r="2.7" fill="#97C459"/><circle cx="56" cy="16" r="3" fill="#FAC775"/></svg>`,
    hubDescription: "Type two complex numbers and get their sum or their difference, worked out part by part. The numbers and the result are drawn on the complex plane, with the parallelogram for a sum and the joining arrow for a difference.",
    category: 'Arithmetic',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function AddingSubtractingComplexNumbersCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['cadd', 'csub']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Adding and Subtracting Complex Numbers Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['cadd', 'csub']} initial={{"a": 3, "b": 2, "h": 1, "k": -4}} height={600} />
    </CalculatorPage>
  )
}
