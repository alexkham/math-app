import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "de moivre's theorem calculator",
    "complex number power calculator",
    "roots of complex numbers calculator",
    "nth root of a complex number",
    "complex number to a power",
    "cube roots of a complex number",
    "roots of unity calculator",
    "(a+bi)^n calculator",
    "square root of a complex number calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const plane = u => ({ cx: 0, cy: 0, ux: u, uy: u })
  const seg = (x, y, x2, y2, color, width = 2.5, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width, ...(dashed ? { dashed: true } : {}) })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const draw = (u, annotations, expressions = []) => scenePicture({ expressions, view: plane(u) }, { ...size, annotations })
  const pictures = {
    powers: draw(0.03, [seg(0, 0, 1, 1, NAVY), seg(0, 0, -4, 0, AMBER, 3), pt(0, 2, 'z²', GRAY, false), pt(-2, 2, 'z³', GRAY, false), pt(1, 1, 'z = 1 + i'), pt(-4, 0, 'z⁴ = −4', AMBER)]),
    roots: draw(0.012, [seg(1, 0, -0.5, 0.866, BLUE, 1.5, true), seg(-0.5, 0.866, -0.5, -0.866, BLUE, 1.5, true), seg(-0.5, -0.866, 1, 0, BLUE, 1.5, true), seg(0, 0, 1, 0, AMBER, 2), seg(0, 0, -0.5, 0.866, AMBER, 2), seg(0, 0, -0.5, -0.866, AMBER, 2), pt(1, 0, '1', AMBER), pt(-0.5, 0.866, 'w₁', AMBER), pt(-0.5, -0.866, 'w₂', AMBER)], [{ text: 'x^2 + y^2 = 1', color: '#94a3b8' }]),
  }

  const instructions = [
    'Choose **Power** or **Roots** with the two buttons. [Learn more about the two tasks](!#raising-to-a-power)',
    'Type the number in **Real part a** and **Imaginary part b**, and the whole number $n$ in **Power n** or **Root n**.',
    'For a power, read $z^n$, then its modulus and argument. [Learn more about reading the answer](!#reading-the-answer)',
    'For roots, read the common modulus, the arguments, and each of the $n$ roots. [Learn more about roots](!#finding-the-roots)',
    'On the complex plane $z$ is navy and the answers are amber. The grey dots of a power are the powers in between.',
    '**How it was found** goes through the polar form.',
  ]

  const initial = {"a": 1, "b": 1, "x0": 4}
  const demos = {
    power: {
      title: "Raising a complex number to a power",
      initial,
      script: [
        {"say": "(1 + i)⁴\nModulus (√2)⁴ = 4,\nangle 4 · 45° = 180°: the answer is −4."},
        {"set": "input[aria-label=\"Power n\"]", "value": "4"},
        {"wait": 3400},
        {"say": "TYPE n = 8\nA full turn: (1 + i)⁸ = 16.\nThe view zooms out to show it."},
        {"set": "input[aria-label=\"Power n\"]", "value": "8"},
        {"wait": 3400},
        {"say": "TYPE n = −2\nA negative power: modulus 1/2,\nturned the other way."},
        {"set": "input[aria-label=\"Power n\"]", "value": "-2"},
        {"wait": 3200},
      ],
    },
    roots: {
      title: "Finding all the roots",
      initial,
      script: [
        {"say": "CLICK Roots\nNow n is the root:\nthe 4 fourth roots of 1 + i."},
        {"click": "button[role=\"tab\"]:nth-of-type(2)"},
        {"wait": 3000},
        {"say": "TYPE z = −8, n = 3\nThree cube roots, 120° apart.\nOne of them is −2."},
        {"set": "input[aria-label=\"Real part a\"]", "value": "-8"},
        {"set": "input[aria-label=\"Imaginary part b\"]", "value": "0"},
        {"set": "input[aria-label=\"Root n\"]", "value": "3"},
        {"wait": 3400},
        {"say": "TYPE z = 1, n = 6\nThe six sixth roots of 1:\na regular hexagon on the unit circle."},
        {"set": "input[aria-label=\"Real part a\"]", "value": "1"},
        {"set": "input[aria-label=\"Root n\"]", "value": "6"},
        {"wait": 3400},
      ],
    },
  }

  const sectionsContent = [
    { id: "raising-to-a-power", title: "Raising to a power", demo: "power", picture: "powers", caption: 'The powers of $1 + i$: each step multiplies the modulus by $\\sqrt{2}$ and adds $45^\\circ$.',
      content: `Choose **Power**, type the number and the whole number $n$. The calculator writes the number in polar form and applies **De Moivre's theorem**:

$$\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n\\big(\\cos n\\theta + i\\sin n\\theta\\big)$$

The modulus is raised to the power; the argument is multiplied by it. The power may be negative or zero, but it must be whole.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `For a power:

- **Power** is $z^n$ written as $a + bi$. With whole parts and a positive power the result is exact.
- **Modulus** is $|z|^n$ and **Argument** is $n\\theta$. When $n\\theta$ leaves the range from $-180^\\circ$ to $180^\\circ$, the arrow shows the equivalent principal angle.
- **In polar form** gives the result with that modulus and angle.

For roots:

- **Modulus of every root** is $\\sqrt[n]{|z|}$, the same for all of them.
- **Arguments** lists the $n$ angles.
- **Root 1 of n**, **Root 2 of n**, and so on give each root as $a + bi$, rounded to four decimals.` },
    { id: "why-the-theorem-holds", title: "Why the theorem holds", demo: null, picture: null, caption: null,
      content: `When two complex numbers are multiplied, their moduli multiply and their arguments add. Multiplying $z$ by itself $n$ times therefore multiplies the modulus by itself $n$ times, giving $r^n$, and adds the argument to itself $n$ times, giving $n\\theta$.

In exponential form the theorem is one line: $\\left(r\\,e^{i\\theta}\\right)^n = r^n e^{in\\theta}$.

It saves a great deal of work. Expanding $(1 + i)^8$ by hand takes many multiplications; with the theorem it is $\\left(\\sqrt{2}\\right)^8 = 16$ and $8 \\cdot 45^\\circ = 360^\\circ$, so the answer is $16$.` },
    { id: "finding-the-roots", title: "Finding the roots", demo: "roots", picture: "roots", caption: 'The three cube roots of $1$, at the corners of an equilateral triangle.',
      content: `Choose **Roots**. A number $w$ is an $n$th root of $z$ when $w^n = z$. Running the theorem backwards, $w$ must have modulus $\\sqrt[n]{r}$, and $n$ times its argument must equal $\\theta$ up to whole turns:

$$w_k = \\sqrt[n]{r}\\left(\\cos\\dfrac{\\theta + 360^\\circ k}{n} + i\\sin\\dfrac{\\theta + 360^\\circ k}{n}\\right), \\qquad k = 0, 1, \\ldots, n - 1$$

Every complex number except $0$ has exactly $n$ different $n$th roots.` },
    { id: "roots-on-a-circle", title: "Roots on a circle", demo: null, picture: null, caption: null,
      content: `All the roots have the same modulus, so they lie on one circle centred at the origin. Their arguments differ by $\\dfrac{360^\\circ}{n}$, so they are evenly spaced: the corners of a regular polygon with $n$ sides.

The $n$th roots of $1$ are called the **roots of unity**. They lie on the unit circle, one of them is always $1$, and they add up to $0$.

For $n = 2$ the two square roots are opposite each other: $w$ and $-w$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Raising each part to the power.** $(a + bi)^n$ is not $a^n + b^n i$.
- **Multiplying the modulus by $n$.** The modulus is raised to the power; it is the argument that is multiplied.
- **Using the wrong argument.** Check the quadrant of $z$ before multiplying the angle.
- **Finding only one root.** There are $n$ of them; the others come from adding whole turns before dividing the angle.
- **Dividing the modulus by $n$ for a root.** The modulus of a root is $\\sqrt[n]{r}$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `**Step-by-step methods by hand:** [repeated multiplication](!/complex-numbers/methods/de-moivre-powers) and [how to find the nth roots of a complex number](!/complex-numbers/methods/nth-roots).

To watch a power animate on the plane with its spiral of intermediate powers, open the [De Moivre's Theorem Visual Calculator](!/complex-numbers/visual-tools/demoivre-visualizer). The theory is in the lessons on [De Moivre's theorem](!/complex-numbers/demoivre-theorem) and the [trigonometric form](!/complex-numbers/trigonometric-form).

The polar form that the theorem starts from is given by the [Polar Form Calculator](!/complex-numbers/calculators/polar-form-calculator). Powers of $i$ alone have a shortcut: the [Powers of i Calculator](!/complex-numbers/calculators/powers-of-i-calculator).` },
  ]

  const seoData = {
    title: "De Moivre's Theorem Calculator | Powers and Roots of Complex Numbers | Learn Math Class",
    description: "Raise a complex number to any whole power, or find all its nth roots, by De Moivre's theorem. Modulus, argument and every step, with the roots drawn on their circle.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/de-moivres-theorem-calculator',
    name: "De Moivre's Theorem Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="42" r="24" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="10" y1="42" x2="70" y2="42" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="12" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><polygon points="62.8,34.6 40.0,18.0 17.2,34.6 25.9,61.4 54.1,61.4" fill="none" stroke="#C0DD97" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="40" y1="42" x2="62.8" y2="34.6" stroke="#85B7EB" stroke-width="1.2"/><circle cx="62.8" cy="34.6" r="2.6" fill="#FAC775"/><line x1="40" y1="42" x2="40.0" y2="18.0" stroke="#85B7EB" stroke-width="1.2"/><circle cx="40.0" cy="18.0" r="2.6" fill="#FAC775"/><line x1="40" y1="42" x2="17.2" y2="34.6" stroke="#85B7EB" stroke-width="1.2"/><circle cx="17.2" cy="34.6" r="2.6" fill="#FAC775"/><line x1="40" y1="42" x2="25.9" y2="61.4" stroke="#85B7EB" stroke-width="1.2"/><circle cx="25.9" cy="61.4" r="2.6" fill="#FAC775"/><line x1="40" y1="42" x2="54.1" y2="61.4" stroke="#85B7EB" stroke-width="1.2"/><circle cx="54.1" cy="61.4" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type a complex number and a whole number n and get the nth power by De Moivre's theorem, or all n of its nth roots. The steps show the modulus and the argument, and the roots are drawn evenly spaced on their circle.",
    category: 'Powers and Roots',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DeMoivresTheoremCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['cpower', 'croots']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="De Moivre's Theorem Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['cpower', 'croots']} initial={{"a": 1, "b": 1, "x0": 4}} height={600} />
    </CalculatorPage>
  )
}
