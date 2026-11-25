import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "euler's formula calculator",
    'e^ix calculator',
    'e to the i theta calculator',
    'e^(i pi) calculator',
    'complex exponential calculator',
    'cos theta + i sin theta calculator',
    "euler's identity",
    'e^i theta to a + bi',
    'cis calculator',
    'unit circle complex number',
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB'
  const view = { cx: 0, cy: 0, ux: 0.0075, uy: 0.0075 }
  const circle = { text: 'x^2 + y^2 = 1', color: '#64748b' }
  const ray = t => { const c = Math.cos(t), s = Math.sin(t); return [{ type: 'segment', x: 0, y: 0, x2: c, y2: s, color: NAVY, width: 2.5 }, { type: 'segment', x: 0, y: 0, x2: c, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: c, y: 0, x2: c, y2: s, color: AMBER, width: 3 }] }
  const pt = (t, label, solid = true) => ({ type: 'point', x: Math.cos(t), y: Math.sin(t), ...(solid ? { style: 'solid' } : {}), color: NAVY, radius: 5, ...(label ? { label } : {}) })
  const D = d => (d * Math.PI) / 180
  const pictures = {
    point: scenePicture({ expressions: [circle], view }, { ...size, annotations: [...ray(D(60)), pt(D(60), 'cos θ + i sin θ')] }),
    four: scenePicture({ expressions: [circle], view }, { ...size, annotations: [pt(0, '1'), pt(D(90), 'i'), pt(D(180), '-1'), pt(D(270), '-i')] }),
    conjugate: scenePicture({ expressions: [circle], view }, { ...size, annotations: [...ray(D(40)), pt(D(40), 'e^(iθ)'), { type: 'segment', x: 0, y: 0, x2: Math.cos(D(40)), y2: -Math.sin(D(40)), color: '#94a3b8', width: 1.5, dashed: true }, pt(D(-40), 'e^(-iθ)', false)] }),
  }

  const instructions = [
    'Type the angle in **Angle θ**. For radians type a number or a multiple of $\\pi$, as in pi/3; for degrees add deg, as in 60deg. [Learn more about entering the angle](!#finding-e-to-the-i-theta)',
    'Read $e^{i\\theta}$ written out as $\\cos\\theta + i\\sin\\theta$, then its **value** as $a + bi$. [Learn more about reading the answer](!#reading-the-answer)',
    'Read the **conjugate** $e^{-i\\theta}$, the mirror image in the real axis.',
    'On the unit circle the navy line ends at $e^{i\\theta}$. The blue leg is $\\cos\\theta$, the amber leg is $\\sin\\theta$; the hollow dot is the conjugate.',
    '**How it was found** explains each line of the answer.',
  ]

  const angle = 'input[aria-label="Angle θ"]'
  const demos = {
    find: {
      title: 'The complex exponential on the unit circle',
      initial: { x0: 'pi/3' },
      script: [
        { say: 'θ = π/3\ne^(iπ/3) = 1/2 + (√3/2)i.\nA point on the unit circle at 60°.' },
        { set: angle, value: 'pi/3' },
        { wait: 3200 },
        { say: 'TYPE pi/2\nStraight up: e^(iπ/2) = i.' },
        { set: angle, value: 'pi/2' },
        { wait: 3000 },
        { say: "TYPE pi\nEuler's identity:\ne^(iπ) = -1." },
        { set: angle, value: 'pi' },
        { wait: 3200 },
        { say: 'TYPE 2pi\nA full turn: back at 1.\nThe values repeat every 2π.' },
        { set: angle, value: '2pi' },
        { wait: 3000 },
      ],
    },
    other: {
      title: 'Degrees, negative angles and plain numbers',
      initial: { x0: '45deg' },
      script: [
        { say: 'θ = 45°\nTyped in degrees: 45deg.\nBoth parts are √2/2.' },
        { set: angle, value: '45deg' },
        { wait: 3200 },
        { say: 'TYPE -45deg\nA negative angle turns clockwise.\nThis is the conjugate of the last one.' },
        { set: angle, value: '-45deg' },
        { wait: 3200 },
        { say: 'TYPE 2\nNo unit means radians.\ne^(2i) is about -0.4161 + 0.9093i.' },
        { set: angle, value: '2' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the complex exponential',
      content: `Type an angle in **Angle θ** and the calculator works out $e^{i\\theta}$: first as $\\cos\\theta + i\\sin\\theta$, then as a complex number $a + bi$.

The angle can be typed three ways:

- in radians as a multiple of $\\pi$: pi/3, 3pi/4, -pi/2, 2pi;
- in radians as a plain number: 1, 2, 0.5;
- in degrees, with deg after the number: 60deg, -45deg.

A number with no unit is read as radians, which is the unit Euler's formula is stated in.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Euler's formula at this angle** writes $e^{i\\theta}$ with your angle put in.
- **Value** is the result as $a + bi$. At the familiar angles it is exact, with square roots, and a decimal is given beside it.
- **The angle** is shown in radians and in degrees.
- **Modulus** is always $1$: every $e^{i\\theta}$ lies on the unit circle.
- **Conjugate** is $e^{-i\\theta}$, the same real part with the opposite imaginary part.`,
    },
    formula: {
      title: "Euler's formula",
      content: `For every real number $\\theta$,

$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$

It ties the exponential function to the two basic trigonometric functions. The real part of $e^{i\\theta}$ is $\\cos\\theta$ and the imaginary part is $\\sin\\theta$.

The angle must be in radians for the formula to hold as written. With degrees, convert first: $180^\\circ = \\pi$ radians.`,
    },
    circle: {
      title: 'A point on the unit circle',
      content: `The number $\\cos\\theta + i\\sin\\theta$ is the point $(\\cos\\theta,\\ \\sin\\theta)$ of the complex plane. Its distance from the origin is

$$\\sqrt{\\cos^2\\theta + \\sin^2\\theta} = 1$$

so $e^{i\\theta}$ always lies on the unit circle, at the angle $\\theta$ from the positive real axis. As $\\theta$ grows the point travels counterclockwise round the circle, and after $2\\pi$ it is back where it started: $e^{i(\\theta + 2\\pi)} = e^{i\\theta}$.

Four values are worth knowing: $e^{0} = 1$, $e^{i\\pi/2} = i$, $e^{i\\pi} = -1$, $e^{3i\\pi/2} = -i$.`,
    },
    identity: {
      title: "Euler's identity",
      content: `Put $\\theta = \\pi$ into the formula. Since $\\cos\\pi = -1$ and $\\sin\\pi = 0$,

$$e^{i\\pi} = -1, \\qquad \\text{that is} \\qquad e^{i\\pi} + 1 = 0$$

This is **Euler's identity**. It joins five basic numbers, $0$, $1$, $e$, $i$ and $\\pi$, in one equation. On the picture it is the point half a turn round the circle.`,
    },
    conjugate: {
      title: 'The conjugate and the formulas for sine and cosine',
      content: `Replacing $\\theta$ by $-\\theta$ keeps the cosine and flips the sine:

$$e^{-i\\theta} = \\cos\\theta - i\\sin\\theta$$

This is the conjugate of $e^{i\\theta}$, its mirror image in the real axis. Adding the two cancels the sines; subtracting cancels the cosines:

$$\\cos\\theta = \\dfrac{e^{i\\theta} + e^{-i\\theta}}{2}, \\qquad \\sin\\theta = \\dfrac{e^{i\\theta} - e^{-i\\theta}}{2i}$$

Their product is $e^{i\\theta} \\cdot e^{-i\\theta} = e^{0} = 1$, which is $\\cos^2\\theta + \\sin^2\\theta = 1$ again.`,
    },
    uses: {
      title: 'What the formula is used for',
      content: `- **Exponential form.** Any complex number with modulus $r$ and argument $\\theta$ is $z = r\\,e^{i\\theta}$.
- **Multiplying.** $e^{i\\alpha} \\cdot e^{i\\beta} = e^{i(\\alpha + \\beta)}$: multiplying by $e^{i\\beta}$ turns a number through the angle $\\beta$.
- **Powers.** $\\left(e^{i\\theta}\\right)^n = e^{in\\theta}$, which is De Moivre's theorem: $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$.
- **Trigonometric identities.** The angle-sum formulas for sine and cosine fall out of comparing real and imaginary parts of $e^{i(\\alpha + \\beta)}$.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Using degrees in the exponent.** $e^{i \\cdot 180}$ is not $-1$; $e^{i\\pi}$ is. In this calculator type 180deg and it is converted for you.
- **Thinking $e^{i\\theta}$ is large.** A real exponential grows, but $e^{i\\theta}$ never leaves the unit circle.
- **Putting $i$ on the cosine.** The cosine is the real part; the $i$ goes with the sine.
- **Writing $e^{-i\\theta} = -e^{i\\theta}$.** The minus sign in the exponent mirrors the point in the real axis; it does not send it to the opposite point.
- **Forgetting the period.** $e^{2\\pi i} = 1$, so $\\theta$ and $\\theta + 2\\pi$ give the same value.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To drag the angle round the circle and watch $e^{i\\theta}$ move, open the [Euler's Formula Explorer](!/complex-numbers/visual-tools/euler-formula). The theory is in the lessons on the [exponential form](!/complex-numbers/exponential-form) and the [trigonometric form](!/complex-numbers/trigonometric-form) of a complex number, and on [De Moivre's theorem](!/complex-numbers/demoivre-theorem).

To include a modulus, or to go from $a + bi$ to $r\\,e^{i\\theta}$, use the [Polar Form Calculator](!/complex-numbers/calculators/polar-form-calculator). The sine and cosine of an angle, with quadrant and reference angle, come from the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator).`,
    },
  }

  const seoData = {
    title: "Euler's Formula Calculator | e^(iθ) = cos θ + i sin θ | Learn Math Class",
    description: "Type an angle and get e^(iθ) as cos θ + i sin θ and as a + bi, exact at the familiar angles, with its conjugate and its point on the unit circle. Each step explained.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators/eulers-formula-calculator',
    name: "Euler's Formula Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="46" r="22" fill="none" stroke="#B5D4F4" stroke-width="1.1"/><line x1="10" y1="46" x2="70" y2="46" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="20" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 47 46 A 7 7 0 0 0 44.5 40.6" fill="none" stroke="#C0DD97" stroke-width="1.1"/><line x1="40" y1="46" x2="54.1" y2="29.1" stroke="#E6F1FB" stroke-width="1.4"/><line x1="40" y1="46" x2="54.1" y2="46" stroke="#97C459" stroke-width="2.1"/><line x1="54.1" y1="46" x2="54.1" y2="29.1" stroke="#FAC775" stroke-width="2.1"/><circle cx="54.1" cy="29.1" r="2.7" fill="#FAC775"/><circle cx="54.1" cy="62.9" r="2.4" fill="none" stroke="#B5D4F4" stroke-width="1.2"/><text x="40" y="13" font-family="Georgia,serif" font-size="10" fill="#E6F1FB" text-anchor="middle" font-style="italic">e<tspan dy="-4" font-size="7">iθ</tspan></text></svg>`,
    hubDescription: "Type an angle in radians or degrees and get e to the power iθ written as cos θ + i sin θ and as a + bi, exact at the familiar angles. The conjugate is given too, and the point is drawn on the unit circle.",
    category: 'Exponential Form',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function EulersFormulaCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="euler" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-e-to-the-i-theta', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'eulers-formula', title: c.formula.title, link: '', content: [c.formula.content] },
    { id: 'a-point-on-the-unit-circle', title: c.circle.title, link: '', content: [c.circle.content, picture('point', 'The point $e^{i\\theta}$: blue leg $\\cos\\theta$, amber leg $\\sin\\theta$.'), picture('four', 'The four values on the axes: $1$, $i$, $-1$, $-i$.')] },
    { id: 'eulers-identity', title: c.identity.title, link: '', content: [c.identity.content] },
    { id: 'the-conjugate', title: c.conjugate.title, link: '', content: [demo('other'), c.conjugate.content, picture('conjugate', '$e^{i\\theta}$ and its conjugate $e^{-i\\theta}$, mirrored in the real axis.')] },
    { id: 'what-the-formula-is-used-for', title: c.uses.title, link: '', content: [c.uses.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Euler's Formula Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="euler" initial={{ x0: 'pi/3' }} height={600} />
    </CalculatorPage>
  )
}
