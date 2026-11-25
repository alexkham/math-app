import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'polar form calculator',
    'complex number to polar form calculator',
    'rectangular to polar calculator',
    'polar to rectangular calculator',
    'complex number converter',
    'modulus and argument calculator',
    'argument of a complex number calculator',
    'exponential form of a complex number',
    'trigonometric form calculator',
    'a + bi to polar form',
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB'
  const view = { cx: 0, cy: 0, ux: 0.03, uy: 0.03 }
  const number = (a, b) => [{ type: 'segment', x: 0, y: 0, x2: a, y2: b, color: NAVY, width: 2.5 }, { type: 'segment', x: 0, y: 0, x2: a, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: a, y: 0, x2: a, y2: b, color: AMBER, width: 3 }]
  const pt = (a, b, label, solid = true) => ({ type: 'point', x: a, y: b, ...(solid ? { style: 'solid' } : {}), color: NAVY, radius: 5, label })
  const pictures = {
    triangle: scenePicture({ expressions: [], view }, { ...size, annotations: [...number(3, 4), pt(3, 4, '3 + 4i')] }),
    quadrants: scenePicture({ expressions: [], view }, { ...size, annotations: [{ type: 'segment', x: 0, y: 0, x2: 3, y2: 3, color: NAVY, width: 2 }, { type: 'segment', x: 0, y: 0, x2: -3, y2: 3, color: NAVY, width: 2 }, { type: 'segment', x: 0, y: 0, x2: -3, y2: -3, color: NAVY, width: 2 }, { type: 'segment', x: 0, y: 0, x2: 3, y2: -3, color: NAVY, width: 2 }, pt(3, 3, '45°'), pt(-3, 3, '135°'), pt(-3, -3, '-135°'), pt(3, -3, '-45°')] }),
    back: scenePicture({ expressions: [], view }, { ...size, annotations: [...number(1, Math.sqrt(3)), pt(1, Math.sqrt(3), 'r = 2, θ = 60°')] }),
  }

  const instructions = [
    'Choose the direction with the two buttons: **Rectangular to polar** or **Polar to rectangular**. [Learn more about the two directions](!#converting-to-polar-form)',
    'For rectangular to polar, type the **real part a** and the **imaginary part b** of $z = a + bi$.',
    'For polar to rectangular, type the **modulus r** and the **argument θ**. For degrees add deg, as in 60deg; for radians type a number or a multiple of $\\pi$, as in pi/3. [Learn more about entering the angle](!#converting-back-to-a-bi)',
    'Read the answer: modulus and argument, the polar and exponential forms, or the real and imaginary parts. [Learn more about reading the answer](!#reading-the-answer)',
    'On the complex plane the navy line is the number. The blue leg is its real part, the amber leg its imaginary part, and the shaded wedge is the argument.',
    '**How it was found** shows each step of the conversion.',
  ]

  const A = 'input[aria-label="Real part a"]', B = 'input[aria-label="Imaginary part b"]'
  const R = 'input[aria-label="Modulus r"]', TH = 'input[aria-label="Argument θ"]'
  const tab = n => `button[role="tab"]:nth-of-type(${n})`
  const demos = {
    polar: {
      title: 'From rectangular form to polar form',
      initial: { a: 3, b: 4, h: 2, x0: '60deg' },
      script: [
        { say: 'z = 3 + 4i\nModulus 5, argument 53.13°.\nA 3-4-5 triangle on the plane.' },
        { set: A, value: '3' },
        { wait: 3000 },
        { say: 'TYPE a = -1, b = 1\nQuadrant II: the argument is\n180° minus 45°, that is 135°.' },
        { set: A, value: '-1' },
        { set: B, value: '1' },
        { wait: 3200 },
        { say: 'TYPE a = 0, b = -2\nOn the negative imaginary axis:\nargument -90°, modulus 2.' },
        { set: A, value: '0' },
        { set: B, value: '-2' },
        { wait: 3200 },
        { say: 'TYPE a = -2, b = -2\nQuadrant III: argument -135°,\nmodulus 2√2.' },
        { set: A, value: '-2' },
        { wait: 3200 },
      ],
    },
    rect: {
      title: 'From polar form back to rectangular form',
      initial: { a: 3, b: 4, h: 2, x0: '60deg' },
      script: [
        { say: 'CLICK Polar to rectangular\nNow the modulus and the argument\nare typed, and a + bi is the answer.' },
        { click: tab(2) },
        { wait: 2800 },
        { say: 'r = 2, θ = 60°\na = 2 cos 60° = 1,\nb = 2 sin 60° = 1.7321.' },
        { set: R, value: '2' },
        { set: TH, value: '60deg' },
        { wait: 3200 },
        { say: 'TYPE θ = 3pi/4\nThe angle in radians.\nBoth parts have size 2·(√2/2).' },
        { set: TH, value: '3pi/4' },
        { wait: 3200 },
        { say: 'TYPE r = 5, θ = 270deg\nStraight down the imaginary axis:\nz = -5i.' },
        { set: R, value: '5' },
        { set: TH, value: '270deg' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    polar: {
      title: 'Converting to polar form',
      content: `Choose **Rectangular to polar** and type the real part $a$ and the imaginary part $b$ of $z = a + bi$. The calculator gives

- the **modulus** $r = |z|$, the distance of the number from the origin;
- the **argument** $\\theta$, the angle from the positive real axis, in radians and in degrees;
- the **polar form** $z = r(\\cos\\theta + i\\sin\\theta)$, also called the trigonometric form;
- the **exponential form** $z = r\\,e^{i\\theta}$.

Both parts may be negative, fractions such as 1/2, or decimals.`,
    },
    rect: {
      title: 'Converting back to rectangular form',
      content: `Choose **Polar to rectangular** and type the modulus $r$ and the argument $\\theta$. The calculator gives the real part $a = r\\cos\\theta$, the imaginary part $b = r\\sin\\theta$ and the number $z = a + bi$.

The angle can be typed three ways:

- in degrees, with deg after the number: 60deg, -45deg, 270deg;
- in radians as a multiple of $\\pi$: pi/3, 3pi/4, -pi/2;
- in radians as a plain number: 2, 0.5.

A number with no unit is read as radians. The modulus cannot be negative, because it is a distance.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Modulus** is written exactly when it can be, for example $\\sqrt{2}$ or $2\\sqrt{2}$, with a decimal beside it.
- **Argument** is the principal one, between $-180^\\circ$ and $180^\\circ$. It is written as a multiple of $\\pi$ at the familiar angles and as a decimal otherwise.
- **Polar form** and **Exponential form** use that modulus and argument.
- **Where it lies** names the quadrant, or the axis when the number sits on one.

On the picture, the navy line has length $r$, the shaded wedge is the angle $\\theta$, and the two legs are $a$ and $b$.`,
    },
    modulus: {
      title: 'The modulus',
      content: `A complex number $z = a + bi$ is the point $(a,\\ b)$ of the complex plane. Its **modulus** is the distance from that point to the origin:

$$|z| = \\sqrt{a^2 + b^2}$$

This is the Pythagorean theorem for the right triangle with legs $|a|$ and $|b|$. For $z = 3 + 4i$ it gives $\\sqrt{9 + 16} = 5$.

The modulus is never negative, and it is $0$ only for $z = 0$.`,
    },
    argument: {
      title: 'The argument and its quadrant',
      content: `The **argument** is the angle from the positive real axis to the line joining the origin to the number, measured counterclockwise.

The triangle gives $\\tan\\theta = \\dfrac{b}{a}$, but $\\arctan\\dfrac{b}{a}$ alone is not enough. It only returns angles between $-90^\\circ$ and $90^\\circ$, so it cannot tell $1 + i$ from $-1 - i$: both have $\\dfrac{b}{a} = 1$. Find the acute angle $\\alpha = \\arctan\\dfrac{|b|}{|a|}$, then place it by quadrant:

- quadrant I ($a > 0$, $b > 0$): $\\theta = \\alpha$;
- quadrant II ($a < 0$, $b > 0$): $\\theta = 180^\\circ - \\alpha$;
- quadrant III ($a < 0$, $b < 0$): $\\theta = \\alpha - 180^\\circ$;
- quadrant IV ($a > 0$, $b < 0$): $\\theta = -\\alpha$.

On an axis the angle is read directly: $0^\\circ$, $90^\\circ$, $180^\\circ$ or $-90^\\circ$.`,
    },
    principal: {
      title: 'Why the argument is not unique',
      content: `Turning a full circle brings the line back to where it was, so $\\theta$, $\\theta + 360^\\circ$ and $\\theta - 360^\\circ$ all describe the same number. In radians: $\\theta + 2\\pi k$ for any whole number $k$.

To give one answer, the calculator uses the **principal argument**, the one with $-180^\\circ < \\theta \\le 180^\\circ$. Some books use $0^\\circ \\le \\theta < 360^\\circ$ instead; to change over, add $360^\\circ$ to a negative answer.

The number $0$ is the one exception: it has modulus $0$ and no argument at all.`,
    },
    forms: {
      title: 'Polar and exponential form',
      content: `From the triangle, $a = r\\cos\\theta$ and $b = r\\sin\\theta$. Putting these into $a + bi$ gives the **polar form**:

$$z = r(\\cos\\theta + i\\sin\\theta)$$

Euler's formula says $\\cos\\theta + i\\sin\\theta = e^{i\\theta}$, which shortens it to the **exponential form**:

$$z = r\\,e^{i\\theta}$$

These forms make multiplication easy: moduli multiply and arguments add. Powers and roots follow the same way, which is De Moivre's theorem.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Using $\\arctan\\dfrac{b}{a}$ without checking the quadrant.** For $-1 + i$ it gives $-45^\\circ$; the argument is $135^\\circ$.
- **Mixing degrees and radians.** $\\cos(60)$ with $60$ read as radians is about $-0.95$. In this calculator type 60deg for degrees.
- **A negative modulus.** $r$ is a distance. To point the opposite way, add $180^\\circ$ to the argument.
- **Dropping the $i$ on the sine only.** The form is $r(\\cos\\theta + i\\sin\\theta)$, with the same angle in both places and a plus sign.
- **Giving an argument for $0$.** It has none.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To drag a number round the complex plane and watch both forms change together, open the [Polar-Rectangular Converter](!/complex-numbers/visual-tools/polar-rectangular) tool. The theory is in the lessons on the [trigonometric form](!/complex-numbers/trigonometric-form), the [exponential form](!/complex-numbers/exponential-form) and the [absolute value](!/complex-numbers/absolute-value) of a complex number.

For $e^{i\\theta}$ on its own, use the [Euler's Formula Calculator](!/complex-numbers/calculators/eulers-formula-calculator). The sine and cosine of any angle, with exact values, come from the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator).`,
    },
  }

  const seoData = {
    title: 'Polar Form Calculator | Complex Number to Polar and Back | Learn Math Class',
    description: 'Convert a complex number a + bi to polar and exponential form, or polar form back to a + bi. Modulus, argument and every step, drawn on the complex plane.',
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/polar-form-calculator',
    name: 'Polar Form Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="54" x2="74" y2="54" stroke="#B5D4F4" stroke-width="0.9"/><line x1="24" y1="8" x2="24" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 36 54 A 12 12 0 0 0 32.5 45.5" fill="none" stroke="#C0DD97" stroke-width="1.2"/><line x1="24" y1="54" x2="58" y2="54" stroke="#97C459" stroke-width="2.2"/><line x1="58" y1="54" x2="58" y2="20" stroke="#FAC775" stroke-width="2.2"/><line x1="24" y1="54" x2="58" y2="20" stroke="#E6F1FB" stroke-width="1.5"/><circle cx="58" cy="20" r="2.8" fill="#FAC775"/><text x="36" y="34" font-family="Georgia,serif" font-size="9" fill="#E6F1FB" text-anchor="middle" font-style="italic">r</text><text x="42" y="50" font-family="Georgia,serif" font-size="8" fill="#C0DD97" text-anchor="middle" font-style="italic">θ</text><text x="41" y="64" font-family="Georgia,serif" font-size="8" fill="#97C459" text-anchor="middle" font-style="italic">a</text><text x="64" y="40" font-family="Georgia,serif" font-size="8" fill="#FAC775" text-anchor="middle" font-style="italic">b</text></svg>`,
    hubDescription: "Type the real and imaginary part of a complex number and get its modulus, argument, polar form and exponential form. Or type the modulus and the argument and get the number back as a + bi. Each step is shown and the number is drawn on the complex plane.",
    category: 'Forms of a Complex Number',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function PolarFormCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['topolar', 'torect']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'converting-to-polar-form', title: c.polar.title, link: '', content: [demo('polar'), c.polar.content] },
    { id: 'converting-back-to-a-bi', title: c.rect.title, link: '', content: [demo('rect'), c.rect.content, picture('back', 'Modulus $2$ and argument $60^\\circ$ give the legs $1$ and $\\sqrt{3}$.')] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'the-modulus', title: c.modulus.title, link: '', content: [c.modulus.content, picture('triangle', 'The number $3 + 4i$: legs $3$ and $4$, modulus $5$.')] },
    { id: 'the-argument-and-its-quadrant', title: c.argument.title, link: '', content: [c.argument.content, picture('quadrants', 'Four numbers with the same acute angle $45^\\circ$ and four different arguments.')] },
    { id: 'why-the-argument-is-not-unique', title: c.principal.title, link: '', content: [c.principal.content] },
    { id: 'polar-and-exponential-form', title: c.forms.title, link: '', content: [c.forms.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Polar Form Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['topolar', 'torect']} initial={{ a: 3, b: 4, h: 2, x0: '60deg' }} height={600} />
    </CalculatorPage>
  )
}
