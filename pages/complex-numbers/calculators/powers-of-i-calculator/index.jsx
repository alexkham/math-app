import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "powers of i calculator",
    "i to the power calculator",
    "simplify powers of i",
    "imaginary unit powers",
    "i^n calculator",
    "powers of i cycle",
    "i to the power of 100",
    "negative powers of i",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    cycle: draw(0.0075, [pt(1, 0, 'i⁰ = 1'), pt(0, 1, 'i¹ = i'), pt(-1, 0, 'i² = −1'), pt(0, -1, 'i³ = −i')], [{ text: 'x^2 + y^2 = 1', color: '#64748b' }]),
  }

  const instructions = [
    'Type a whole number in **Power n**. It may be large, zero or negative.',
    'Read the value of $i^n$: one of $1$, $i$, $-1$, $-i$. [Learn more about reading the answer](!#reading-the-answer)',
    'Read **Divide the power by 4**: the remainder decides the answer. [Learn more about the method](!#the-remainder-method)',
    'On the unit circle the amber dot is the answer; the hollow dots are the other three values of the cycle.',
    '**How it was found** explains the steps.',
  ]

  const initial = {"x0": 23}
  const demos = {
    power: {
      title: "The cycle of four",
      initial,
      script: [
        {"say": "i²³\n23 = 4 · 5 + 3,\nso i²³ = i³ = −i."},
        {"set": "input[aria-label=\"Power n\"]", "value": "23"},
        {"wait": 3200},
        {"say": "TYPE 24\nOne more quarter turn:\ni²⁴ = 1."},
        {"set": "input[aria-label=\"Power n\"]", "value": "24"},
        {"wait": 3200},
        {"say": "TYPE 25\nAnd the cycle starts again:\ni²⁵ = i."},
        {"set": "input[aria-label=\"Power n\"]", "value": "25"},
        {"wait": 3200},
        {"say": "TYPE 100\n100 divides by 4 exactly:\ni¹⁰⁰ = 1."},
        {"set": "input[aria-label=\"Power n\"]", "value": "100"},
        {"wait": 3200},
      ],
    },
    negative: {
      title: "Zero and negative powers",
      initial,
      script: [
        {"say": "i⁰\nAny number except 0\nto the power 0 is 1."},
        {"set": "input[aria-label=\"Power n\"]", "value": "0"},
        {"wait": 3200},
        {"say": "TYPE −1\n1 / i = −i:\na quarter turn clockwise."},
        {"set": "input[aria-label=\"Power n\"]", "value": "-1"},
        {"wait": 3200},
        {"say": "TYPE −3\n−3 = 4 · (−1) + 1,\nso i⁻³ = i."},
        {"set": "input[aria-label=\"Power n\"]", "value": "-3"},
        {"wait": 3200},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-a-power-of-i", title: "Finding a power of the imaginary unit", demo: "power", picture: null, caption: null,
      content: `Type a whole number $n$ and the calculator gives $i^n$. However large the power is, the answer is always one of four numbers: $1$, $i$, $-1$ or $-i$.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Power of i** is the value of $i^n$.
- **Divide the power by 4** writes $n$ as $4q + r$ with a remainder $r$ of $0$, $1$, $2$ or $3$.
- **The cycle** lists the four basic powers. The answer is the one whose power equals the remainder.` },
    { id: "the-cycle-of-four", title: "The cycle of four", demo: null, picture: "cycle", caption: 'The four values of $i^n$, a quarter turn apart on the unit circle.',
      content: `Start from the definition $i^2 = -1$ and keep multiplying by $i$:

- $i^0 = 1$
- $i^1 = i$
- $i^2 = -1$
- $i^3 = i^2 \\cdot i = -i$
- $i^4 = i^2 \\cdot i^2 = 1$

After four steps the value is back at $1$, and everything repeats: $i^5 = i$, $i^6 = -1$, and so on. On the complex plane each multiplication by $i$ is a quarter turn counterclockwise, and four quarter turns make a full turn.` },
    { id: "the-remainder-method", title: "The remainder method", demo: null, picture: null, caption: null,
      content: `Because $i^4 = 1$, any block of four factors can be dropped. Divide the power by $4$ and keep only the remainder:

$$i^n = i^{4q + r} = (i^4)^q \\cdot i^r = i^r$$

- remainder $0$: $i^n = 1$
- remainder $1$: $i^n = i$
- remainder $2$: $i^n = -1$
- remainder $3$: $i^n = -i$

A quick way to find the remainder of a large number: only its last two digits matter. For $i^{2023}$, $23 = 4 \\cdot 5 + 3$, so the answer is $-i$.` },
    { id: "zero-and-negative-powers", title: "Zero and negative powers", demo: "negative", picture: null, caption: null,
      content: `$i^0 = 1$, as for any number other than $0$.

A negative power is a reciprocal: $i^{-1} = \\dfrac{1}{i} = -i$, because $i \\cdot (-i) = -i^2 = 1$. On the plane it is a quarter turn clockwise.

The remainder method still works if the remainder is taken between $0$ and $3$. For $n = -3$: $-3 = 4 \\cdot (-1) + 1$, so $i^{-3} = i$. Equivalently, add $4$ to the power until it is not negative.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Writing $i^2 = 1$.** It is $-1$; that is the definition of $i$.
- **Confusing $i^3$ and $i$.** $i^3 = -i$.
- **Dividing by 2 instead of 4.** The cycle has four steps, not two.
- **Using the quotient instead of the remainder.** For $i^{23}$ the quotient $5$ is thrown away; the remainder $3$ gives the answer.
- **Taking a negative remainder.** For negative powers use the remainder from $0$ to $3$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To step through the cycle and look powers up in a table, open the [Powers of i tool](!/complex-numbers/visual-tools/i-powers). The theory is in the lesson on [imaginary numbers](!/complex-numbers/imaginary-numbers).

Powers of any complex number are worked out by the [De Moivre's Theorem Calculator](!/complex-numbers/calculators/de-moivres-theorem-calculator). Multiplication by $i$ as a quarter turn is shown in the [Multiplying Complex Numbers Calculator](!/complex-numbers/calculators/multiplying-complex-numbers-calculator).` },
  ]

  const seoData = {
    title: "Powers of i Calculator | Simplify i to Any Power | Learn Math Class",
    description: "Simplify any power of i: type the exponent and get 1, i, −1 or −i, with the division by 4, the remainder and the place on the unit circle. Negative powers too.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/powers-of-i-calculator',
    name: "Powers of i Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="20" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="10" y1="40" x2="70" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="10" x2="40" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 54.1 25.9 A 20 20 0 0 0 45.2 20.7" fill="none" stroke="#C0DD97" stroke-width="1.3"/><polygon points="42.2,20.2 46.6,18 46,23.2" fill="#C0DD97"/><circle cx="60" cy="40" r="2.7" fill="#85B7EB"/><circle cx="40" cy="20" r="3" fill="#FAC775"/><circle cx="20" cy="40" r="2.7" fill="#85B7EB"/><circle cx="40" cy="60" r="2.7" fill="#85B7EB"/><text x="68" y="36" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle">1</text><text x="47" y="15" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">i</text><text x="13" y="36" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle">−1</text><text x="48" y="70" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">−i</text></svg>`,
    hubDescription: "Type any whole power of i, positive or negative, and get its value: 1, i, −1 or −i. The steps divide the power by 4 and read the remainder, and the answer is marked on the unit circle among the four values of the cycle.",
    category: 'Powers and Roots',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function PowersOfICalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="ipower" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Powers of i Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="ipower" initial={{"x0": 23}} height={600} />
    </CalculatorPage>
  )
}
