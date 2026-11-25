import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'trigonometric functions calculator',
    'trig calculator',
    'sin cos tan calculator',
    'six trig functions calculator',
    'reference angle calculator',
    'quadrant calculator',
    'signs of trig functions by quadrant',
    'exact trig values',
    'unit circle calculator',
    'csc sec cot calculator',
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB'
  const view = { cx: 0, cy: 0, ux: 0.0075, uy: 0.0075 }
  const circle = { text: 'x^2 + y^2 = 1', color: '#64748b' }
  const ray = t => { const c = Math.cos(t), s = Math.sin(t); return [{ type: 'segment', x: 0, y: 0, x2: c, y2: s, color: NAVY, width: 2.5 }, { type: 'segment', x: 0, y: 0, x2: c, y2: 0, color: BLUE, width: 3 }, { type: 'segment', x: c, y: 0, x2: c, y2: s, color: AMBER, width: 3 }] }
  const pt = (t, label) => ({ type: 'point', x: Math.cos(t), y: Math.sin(t), style: 'solid', color: NAVY, radius: 5, ...(label ? { label } : {}) })
  const D = d => (d * Math.PI) / 180
  const pictures = {
    point: scenePicture({ expressions: [circle], view }, { ...size, annotations: [...ray(D(60)), pt(D(60), '(cos θ, sin θ)')] }),
    quadrants: scenePicture({ expressions: [circle], view }, { ...size, annotations: [pt(D(45), 'I: all +'), pt(D(135), 'II: sin +'), pt(D(225), 'III: tan +'), pt(D(315), 'IV: cos +')] }),
    reference: scenePicture({ expressions: [circle], view }, { ...size, annotations: [...ray(D(150)), pt(D(150), '150°'), { type: 'segment', x: 0, y: 0, x2: Math.cos(D(30)), y2: Math.sin(D(30)), color: '#94a3b8', width: 1.5, dashed: true }, { type: 'point', x: Math.cos(D(30)), y: Math.sin(D(30)), color: NAVY, radius: 4.5, label: '30°' }] }),
    axis: scenePicture({ expressions: [circle], view }, { ...size, annotations: [pt(0, '0°: (1, 0)'), pt(D(90), '90°: (0, 1)'), pt(D(180), '180°: (-1, 0)'), pt(D(270), '270°: (0, -1)')] }),
  }

  const instructions = [
    'Type the angle in **Angle θ**. For degrees add deg, as in 150deg; for radians type a number or a multiple of $\\pi$, as in 5pi/6. [Learn more about entering the angle](!#finding-the-six-functions)',
    'Read the angle in both units, its **quadrant** and its **reference angle**.',
    'Read the six functions. Values at the familiar angles are written exactly, such as $\\dfrac{\\sqrt{3}}{2}$; others as decimals. [Learn more about reading the answer](!#reading-the-answer)',
    'On the unit circle the navy line is the terminal side of the angle. The blue leg is the cosine, the amber leg is the sine.',
    '**How it was found** explains the signs from the quadrant and the sizes from the reference angle.',
  ]

  const angle = 'input[aria-label="Angle θ"]'
  const demos = {
    find: {
      title: 'The six functions of an angle',
      initial: { x0: '60deg' },
      script: [
        { say: 'θ = 60°\nQuadrant I: everything positive.\nsin = √3/2, cos = 1/2, tan = √3.' },
        { set: angle, value: '60deg' },
        { wait: 3000 },
        { say: 'TYPE 150deg\nQuadrant II, reference angle 30°.\nOnly the sine stays positive.' },
        { set: angle, value: '150deg' },
        { wait: 3200 },
        { say: 'TYPE 5pi/6\nThe same angle in radians.\nThe same six values.' },
        { set: angle, value: '5pi/6' },
        { wait: 3000 },
        { say: 'TYPE 210deg\nQuadrant III: sine and cosine\nnegative, tangent positive.' },
        { set: angle, value: '210deg' },
        { wait: 3200 },
      ],
    },
    special: {
      title: 'Axes, negative angles and extra turns',
      initial: { x0: '90deg' },
      script: [
        { say: 'θ = 90°\nOn the y-axis: cos = 0,\nso tan and sec are undefined.' },
        { set: angle, value: '90deg' },
        { wait: 3200 },
        { say: 'TYPE -45deg\nA negative angle turns clockwise:\nquadrant IV, only cosine positive.' },
        { set: angle, value: '-45deg' },
        { wait: 3200 },
        { say: 'TYPE 750deg\nTwo full turns and 30° more.\nThe values of 30°.' },
        { set: angle, value: '750deg' },
        { wait: 3200 },
        { say: 'TYPE 2\nNo unit means radians:\n2 rad is about 114.59°.' },
        { set: angle, value: '2' },
        { wait: 3000 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the six functions',
      content: `Type an angle in **Angle θ** and the calculator gives $\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$, $\\csc\\theta$, $\\sec\\theta$ and $\\cot\\theta$, together with the quadrant and the reference angle.

The angle can be typed three ways:

- in degrees, with deg after the number: 150deg, -45deg, 750deg;
- in radians as a multiple of $\\pi$: pi/3, 5pi/6, -pi/4;
- in radians as a plain number: 2, 0.5.

A number with no unit is read as radians. Negative angles and angles of more than one full turn are accepted.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **The angle** is shown in degrees and in radians, whichever way you typed it.
- **Quadrant and reference angle** says where the terminal side lies, and gives the acute angle it makes with the $x$-axis. An angle that ends on an axis belongs to no quadrant.
- **Sine and cosecant**, **Cosine and secant**, **Tangent and cotangent** are the six values, each function beside its reciprocal. A function that would divide by zero is marked **undefined**.

For the angles of the $30^\\circ$ and $45^\\circ$ families the values are written exactly, with square roots. For any other angle they are rounded to four decimals.

On the picture, the point where the navy line meets the circle has coordinates $(\\cos\\theta,\\ \\sin\\theta)$.`,
    },
    circle: {
      title: 'The six functions on the unit circle',
      content: `Place the angle $\\theta$ with its vertex at the origin, starting along the positive $x$-axis and turning counterclockwise. Its terminal side meets the unit circle at a point $(x,\\ y)$. Then

- $\\cos\\theta = x$ and $\\sin\\theta = y$,
- $\\tan\\theta = \\dfrac{y}{x}$ and $\\cot\\theta = \\dfrac{x}{y}$,
- $\\sec\\theta = \\dfrac{1}{x}$ and $\\csc\\theta = \\dfrac{1}{y}$.

This definition works for every angle, not only the acute angles of a right triangle. It is also why sine and cosine never leave the interval from $-1$ to $1$: they are coordinates of a point on a circle of radius $1$.`,
    },
    signs: {
      title: 'Signs by quadrant',
      content: `The sign of each function follows from the signs of $x$ and $y$ in the quadrant where the angle ends.

- **Quadrant I** ($x > 0$, $y > 0$): all six are positive.
- **Quadrant II** ($x < 0$, $y > 0$): sine and cosecant are positive.
- **Quadrant III** ($x < 0$, $y < 0$): tangent and cotangent are positive.
- **Quadrant IV** ($x > 0$, $y < 0$): cosine and secant are positive.

A common way to remember the order is "All Students Take Calculus": All, Sine, Tangent, Cosine, going counterclockwise from quadrant I.

A function and its reciprocal always have the same sign, so it is enough to know sine, cosine and tangent.`,
    },
    reference: {
      title: 'Reference angles',
      content: `The **reference angle** of $\\theta$ is the acute angle between its terminal side and the $x$-axis. For an angle between $0^\\circ$ and $360^\\circ$:

- quadrant I: $\\theta$ itself;
- quadrant II: $180^\\circ - \\theta$;
- quadrant III: $\\theta - 180^\\circ$;
- quadrant IV: $360^\\circ - \\theta$.

The functions of $\\theta$ have the same sizes as the functions of its reference angle. Only the signs can differ, and the quadrant decides them.

Example: $150^\\circ$ is in quadrant II with reference angle $30^\\circ$. Since $\\sin 30^\\circ = \\dfrac{1}{2}$ and $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, and in quadrant II only the sine is positive, $\\sin 150^\\circ = \\dfrac{1}{2}$ and $\\cos 150^\\circ = -\\dfrac{\\sqrt{3}}{2}$.`,
    },
    exact: {
      title: 'Exact values at the familiar angles',
      content: `Three acute angles have values worth knowing by heart:

- $30^\\circ = \\dfrac{\\pi}{6}$: $\\sin = \\dfrac{1}{2}$, $\\cos = \\dfrac{\\sqrt{3}}{2}$, $\\tan = \\dfrac{\\sqrt{3}}{3}$
- $45^\\circ = \\dfrac{\\pi}{4}$: $\\sin = \\dfrac{\\sqrt{2}}{2}$, $\\cos = \\dfrac{\\sqrt{2}}{2}$, $\\tan = 1$
- $60^\\circ = \\dfrac{\\pi}{3}$: $\\sin = \\dfrac{\\sqrt{3}}{2}$, $\\cos = \\dfrac{1}{2}$, $\\tan = \\sqrt{3}$

They come from two triangles: half of an equilateral triangle, and half of a square. With reference angles they give exact values at every multiple of $30^\\circ$ and $45^\\circ$ around the circle.

The calculator recognises these and writes them exactly. For other angles there is usually no simple exact form, and it gives decimals.`,
    },
    axes: {
      title: 'Angles on the axes',
      content: `At $0^\\circ$, $90^\\circ$, $180^\\circ$ and $270^\\circ$ the terminal side lies along an axis, so one coordinate of the point is $0$ and the other is $1$ or $-1$.

- $0^\\circ$: point $(1,\\ 0)$. Cosecant and cotangent are undefined.
- $90^\\circ$: point $(0,\\ 1)$. Tangent and secant are undefined.
- $180^\\circ$: point $(-1,\\ 0)$. Cosecant and cotangent are undefined.
- $270^\\circ$: point $(0,\\ -1)$. Tangent and secant are undefined.

"Undefined" here means a division by zero. On the graphs of those functions these angles are the vertical asymptotes.`,
    },
    turns: {
      title: 'Negative angles and angles past one turn',
      content: `A negative angle turns clockwise. $-45^\\circ$ ends where $315^\\circ$ does, in quadrant IV.

Adding or subtracting a full turn, $360^\\circ$ or $2\\pi$, does not change where an angle ends. Angles that end in the same place are called **coterminal**, and all six functions agree on them. $750^\\circ = 2 \\cdot 360^\\circ + 30^\\circ$, so it has the values of $30^\\circ$.

To convert between the units, use $180^\\circ = \\pi$ radians: multiply degrees by $\\dfrac{\\pi}{180}$ to get radians, and radians by $\\dfrac{180}{\\pi}$ to get degrees.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Using the wrong unit.** $\\sin(30)$ with $30$ read as radians is about $-0.988$, not $\\dfrac{1}{2}$. In this calculator, type 30deg for degrees.
- **Forgetting the sign.** The reference angle gives the size only; the quadrant gives the sign.
- **Measuring the reference angle to the $y$-axis.** It is always measured to the $x$-axis.
- **Swapping sine and cosine.** Cosine is the $x$-coordinate, sine the $y$-coordinate.
- **Writing $0$ for undefined.** $\\tan 90^\\circ$ is not $0$; it does not exist.
- **Confusing $\\csc$ with $\\cos$.** Cosecant is the reciprocal of sine; secant is the reciprocal of cosine.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To move an angle round the circle and watch the signs of all six functions change from quadrant to quadrant, open the [Trigonometric Functions Signs by Quadrants](!/trigonometry/visual-tools/functions-signs) tool. The theory is in the lessons on the [unit circle](!/trigonometry/unit-circle) and the [trigonometric functions](!/trigonometry/functions).

Going the other way, from a value back to an angle, is the job of the [Inverse Trigonometric Functions Calculator](!/trigonometry/calculators/inverse-trig-calculator). The graphs of the six functions are drawn by the [Graphing Calculator](!/functions/calculators/graphing-calculator).`,
    },
  }

  const seoData = {
    title: 'Trigonometric Functions Calculator | Sin, Cos, Tan, Quadrant, Reference Angle | Learn Math Class',
    description: 'Type an angle in degrees or radians and get all six trigonometric functions with exact values, the quadrant, the signs and the reference angle, drawn on the unit circle.',
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/trigonometric-functions-calculator',
    name: 'Trigonometric Functions Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 48 40 A 8 8 0 0 0 45.1 33.9" fill="none" stroke="#C0DD97" stroke-width="1.1"/><line x1="40" y1="40" x2="56.7" y2="20.1" stroke="#E6F1FB" stroke-width="1.3"/><line x1="40" y1="40" x2="56.7" y2="40" stroke="#97C459" stroke-width="2.2"/><line x1="56.7" y1="40" x2="56.7" y2="20.1" stroke="#FAC775" stroke-width="2.2"/><circle cx="56.7" cy="20.1" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type an angle in degrees or radians and get all six trigonometric functions, exact where the angle allows it, with the quadrant and the reference angle. The angle is drawn on the unit circle.",
    category: 'Trigonometric Functions',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function TrigonometricFunctionsCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="trigvalues" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-six-functions', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'the-unit-circle', title: c.circle.title, link: '', content: [c.circle.content, picture('point', 'The angle ends at the point $(\\cos\\theta, \\sin\\theta)$: blue leg cosine, amber leg sine.')] },
    { id: 'signs-by-quadrant', title: c.signs.title, link: '', content: [c.signs.content, picture('quadrants', 'Which functions are positive in each quadrant.')] },
    { id: 'reference-angles', title: c.reference.title, link: '', content: [c.reference.content, picture('reference', '$150^\\circ$ and its reference angle $30^\\circ$: the same heights, mirrored.')] },
    { id: 'exact-values', title: c.exact.title, link: '', content: [c.exact.content] },
    { id: 'angles-on-the-axes', title: c.axes.title, link: '', content: [demo('special'), c.axes.content, picture('axis', 'The four angles that end on an axis.')] },
    { id: 'negative-angles-and-extra-turns', title: c.turns.title, link: '', content: [c.turns.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Trigonometric Functions Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="trigvalues" initial={{ x0: '150deg' }} height={600} />
    </CalculatorPage>
  )
}
