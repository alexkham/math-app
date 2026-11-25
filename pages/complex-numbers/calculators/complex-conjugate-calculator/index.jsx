import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "complex conjugate calculator",
    "conjugate of a complex number",
    "modulus of a complex number calculator",
    "absolute value of a complex number calculator",
    "z times z bar",
    "reciprocal of a complex number",
    "complex number modulus",
    "conjugate calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    mirror: draw(0.03, [seg(3, 2, 3, -2, GRAY, 1.5, true), seg(0, 0, 3, 2, NAVY), seg(0, 0, 3, -2, GRAY, 1.75, true), pt(3, 2, 'z = 3 + 2i'), pt(3, -2, 'conjugate 3 − 2i', NAVY, false)]),
    modulus: draw(0.03, [seg(0, 0, 3, 4, NAVY), seg(0, 0, 3, 0, BLUE, 3), seg(3, 0, 3, 4, AMBER, 3), pt(3, 4, '|z| = 5')], [{ text: 'x^2 + y^2 = 25', color: '#94a3b8' }]),
  }

  const instructions = [
    'Type the real part in **Real part a** and the imaginary part in **Imaginary part b**. For $3 + 4i$ type 3 and 4.',
    'Read the **conjugate** and the **modulus**. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the product $z\\,\\overline{z}$, the sum and difference, and the reciprocal.',
    'On the complex plane the solid dot is $z$ and the hollow dot is its conjugate. Both lie on the grey circle, whose radius is the modulus.',
    '**How it was found** explains each line.',
  ]

  const initial = {"a": 3, "b": 4}
  const demos = {
    conj: {
      title: "A number and its conjugate",
      initial,
      script: [
        {"say": "z = 3 + 4i\nConjugate 3 − 4i, modulus 5.\nz times its conjugate is 25."},
        {"set": "input[aria-label=\"Real part a\"]", "value": "3"},
        {"wait": 3200},
        {"say": "TYPE b = −4\nBelow the axis now.\nThe conjugate jumps above."},
        {"set": "input[aria-label=\"Imaginary part b\"]", "value": "-4"},
        {"wait": 3200},
        {"say": "TYPE a = 1, b = 1\nModulus √2,\nreciprocal 1/2 − (1/2)i."},
        {"set": "input[aria-label=\"Real part a\"]", "value": "1"},
        {"set": "input[aria-label=\"Imaginary part b\"]", "value": "1"},
        {"wait": 3200},
      ],
    },
    real: {
      title: "Real and imaginary numbers",
      initial,
      script: [
        {"say": "z = 5\nA real number is its own conjugate."},
        {"set": "input[aria-label=\"Real part a\"]", "value": "5"},
        {"set": "input[aria-label=\"Imaginary part b\"]", "value": "0"},
        {"wait": 3200},
        {"say": "TYPE a = 0, b = 2\nA purely imaginary number:\nthe conjugate is its opposite."},
        {"set": "input[aria-label=\"Real part a\"]", "value": "0"},
        {"set": "input[aria-label=\"Imaginary part b\"]", "value": "2"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-the-conjugate", title: "Finding the conjugate", demo: "conj", picture: null, caption: null,
      content: `The **conjugate** of $z = a + bi$ keeps the real part and changes the sign of the imaginary part:

$$\\overline{z} = a - bi$$

Type the two parts and the calculator gives the conjugate together with the quantities that are built from it.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Conjugate** is $\\overline{z} = a - bi$.
- **Modulus** is $|z| = \\sqrt{a^2 + b^2}$, exact where possible. A number and its conjugate have the same modulus.
- **Product with the conjugate** is $z\\,\\overline{z} = a^2 + b^2$, always real and never negative.
- **Sum and difference**: $z + \\overline{z} = 2a$ and $z - \\overline{z} = 2bi$.
- **Reciprocal** is $\\dfrac{1}{z} = \\dfrac{\\overline{z}}{|z|^2}$.` },
    { id: "a-mirror-image", title: "A mirror image in the real axis", demo: null, picture: "mirror", caption: 'The conjugate is the reflection of $z$ in the real axis.',
      content: `On the complex plane $z$ is the point $(a,\\ b)$ and $\\overline{z}$ is the point $(a,\\ -b)$: the reflection in the real axis.

Reflecting twice brings the point back, so $\\overline{\\overline{z}} = z$. A number is equal to its own conjugate exactly when it lies on the real axis, that is, when it is real.` },
    { id: "the-modulus", title: "The modulus", demo: null, picture: "modulus", caption: 'The modulus of $3 + 4i$ is the hypotenuse of a $3$-$4$-$5$ triangle.',
      content: `The **modulus** $|z|$ is the distance from the origin to the number. By the Pythagorean theorem

$$|z| = \\sqrt{a^2 + b^2}$$

It is the complex version of the absolute value. All numbers with the same modulus lie on one circle centred at the origin, and a number and its conjugate are two of them.` },
    { id: "the-product", title: "The product of a number and its conjugate", demo: null, picture: null, caption: null,
      content: `Multiplying out,

$$z\\,\\overline{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 + b^2 = |z|^2$$

The imaginary terms cancel. This one identity does a lot of work: dividing it by $|z|^2$ gives the reciprocal $\\dfrac{1}{z} = \\dfrac{\\overline{z}}{|z|^2}$, and it is the reason division of complex numbers multiplies by the conjugate of the denominator.` },
    { id: "rules-for-conjugates", title: "Rules for conjugates", demo: "real", picture: null, caption: null,
      content: `The conjugate goes through every arithmetic operation:

- $\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$
- $\\overline{z_1 z_2} = \\overline{z_1}\\;\\overline{z_2}$
- $\\overline{\\left(\\dfrac{z_1}{z_2}\\right)} = \\dfrac{\\overline{z_1}}{\\overline{z_2}}$
- $|\\overline{z}| = |z|$, and the argument of $\\overline{z}$ is the opposite of the argument of $z$.

Because of these rules, the non-real roots of a polynomial with real coefficients come in conjugate pairs.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Changing both signs.** $\\overline{3 + 4i}$ is $3 - 4i$, not $-3 - 4i$. That would be the opposite number.
- **Changing the sign of the real part.** Only the imaginary part flips.
- **Writing $|z| = a + b$.** The modulus is $\\sqrt{a^2 + b^2}$.
- **Putting $i$ inside the modulus.** $|3 + 4i| = \\sqrt{3^2 + 4^2}$, not $\\sqrt{3^2 + (4i)^2}$.
- **Expecting $z\\,\\overline{z}$ to be complex.** It is always a real number.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To drag a number and watch its conjugate mirror it, open the [Complex Conjugate and Modulus Visualizer](!/complex-numbers/visual-tools/complex-conjugate). The theory is in the lessons on the [complex conjugate](!/complex-numbers/complex-conjugate) and the [absolute value](!/complex-numbers/absolute-value).

The conjugate is put to use in the [Dividing Complex Numbers Calculator](!/complex-numbers/calculators/dividing-complex-numbers-calculator). The modulus together with the argument is given by the [Polar Form Calculator](!/complex-numbers/calculators/polar-form-calculator).` },
  ]

  const seoData = {
    title: "Complex Conjugate Calculator | Conjugate, Modulus, Reciprocal | Learn Math Class",
    description: "Find the conjugate of a complex number, its modulus, the product z·z̄ and the reciprocal 1/z, with each step and the mirror image drawn on the complex plane.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/complex-conjugate-calculator',
    name: "Complex Conjugate Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="20" y1="8" x2="20" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="54" y1="18" x2="54" y2="62" stroke="#C0DD97" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="20" y1="40" x2="54" y2="18" stroke="#85B7EB" stroke-width="1.9"/><line x1="20" y1="40" x2="54" y2="62" stroke="#B5D4F4" stroke-width="1.3" stroke-dasharray="2.5,2"/><circle cx="54" cy="18" r="3" fill="#FAC775"/><circle cx="54" cy="62" r="2.8" fill="none" stroke="#FAC775" stroke-width="1.3"/><text x="64" y="16" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">z</text><text x="65" y="68" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">z̅</text></svg>`,
    hubDescription: "Type a complex number and get its conjugate, its modulus, the product of the number with its conjugate, their sum and difference, and the reciprocal. The number and its mirror image are drawn on the complex plane with the modulus circle.",
    category: 'Modulus and Conjugate',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function ComplexConjugateCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="conj" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Complex Conjugate Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="conj" initial={{"a": 3, "b": 4}} height={600} />
    </CalculatorPage>
  )
}
