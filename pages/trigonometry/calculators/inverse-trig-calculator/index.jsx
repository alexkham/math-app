import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'inverse trig calculator',
    'inverse trigonometric functions calculator',
    'arcsin calculator',
    'arccos calculator',
    'arctan calculator',
    'inverse sine calculator',
    'sin inverse in degrees and radians',
    'principal value',
    'solve sin x = a',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', AMBER = '#B45309', NAVY = '#06357A', GRAY = '#94a3b8'
  const P = Math.PI
  const band = (from, to) => ({ type: 'xBand', from, to, color: BLUE, opacity: 0.08 })
  const level = (y, label) => ({ type: 'hline', y, dashed: true, color: GRAY, width: 1.25, ...(label ? { label } : {}) })
  const solid = (x, y, color, label) => ({ type: 'point', x, y, style: 'solid', color, radius: 5, ...(label ? { label } : {}) })
  const hollow = (x, y) => ({ type: 'point', x, y, color: AMBER, radius: 4.5 })
  const pictures = {
    many: scenePicture({ expressions: ['y = sin(x)'], view: { cx: P / 2, cy: 0, ux: 0.03, uy: 0.011 } }, { ...size, annotations: [level(0.5, 'y = 0.5'), ...[-11 * P / 6, -7 * P / 6, P / 6, 5 * P / 6, 13 * P / 6, 17 * P / 6].map(x => hollow(x, 0.5))] }),
    arcsin: scenePicture({ expressions: ['y = sin(x)'], view: { cx: 0, cy: 0, ux: 0.016, uy: 0.011 } }, { ...size, annotations: [band(-P / 2, P / 2), level(0.5), solid(P / 6, 0.5, AMBER, 'arcsin(0.5) = π/6'), hollow(5 * P / 6, 0.5)] }),
    arccos: scenePicture({ expressions: ['y = cos(x)'], view: { cx: P / 2, cy: 0, ux: 0.016, uy: 0.011 } }, { ...size, annotations: [band(0, P), level(0.5), solid(P / 3, 0.5, NAVY, 'arccos(0.5) = π/3'), { type: 'point', x: -P / 3, y: 0.5, color: NAVY, radius: 4.5 }] }),
    arctan: scenePicture({ expressions: ['y = arctan(x)'], view: { cx: 0, cy: 0, ux: 0.03, uy: 0.014 } }, { ...size, annotations: [{ type: 'hline', y: P / 2, dashed: true, color: '#15803D', width: 1.25, label: 'π/2' }, { type: 'hline', y: -P / 2, dashed: true, color: '#15803D', width: 1.25, label: '-π/2' }, solid(1, P / 4, AMBER, 'arctan(1) = π/4')] }),
  }

  const instructions = [
    'Type the value in **Value x**, for example 0.5, -1 or 1/2. [Learn more about entering the value](!#finding-inverse-trig-values)',
    'Read $\\arcsin(x)$, $\\arccos(x)$ and $\\arctan(x)$, each in radians and in degrees. Familiar answers are written as multiples of $\\pi$.',
    '**Every angle with sine x** gives all the solutions of $\\sin\\theta = x$, not only the principal one. [Learn more about reading the answer](!#reading-the-answer)',
    'On the graph, the dashed level is your value. The filled amber dot is $\\arcsin(x)$, inside the blue band of principal values; the filled navy dot is $\\arccos(x)$; the hollow dots are the other angles with the same sine.',
    'For a value outside $-1$ to $1$ only the arctangent exists.',
  ]

  const value = 'input[aria-label="Value x"]'
  const demos = {
    find: {
      title: 'Find inverse trig values',
      initial: { x0: '0.5' },
      script: [
        { say: 'x = 0.5\narcsin = π/6 = 30°,\narccos = π/3 = 60°.' },
        { set: value, value: '0.5' },
        { wait: 3000 },
        { say: 'TYPE 1\narcsin(1) = π/2, arccos(1) = 0,\narctan(1) = π/4.' },
        { set: value, value: '1' },
        { wait: 3000 },
        { say: 'TYPE -1\narcsin(−1) = −π/2,\narccos(−1) = π.' },
        { set: value, value: '-1' },
        { wait: 3000 },
        { say: 'TYPE 0.3\nNo familiar angle:\narcsin(0.3) = 0.3047 = 17.46°.' },
        { set: value, value: '0.3' },
        { wait: 3000 },
      ],
    },
    limits: {
      title: 'Outside the range, and all solutions',
      initial: { x0: '2' },
      script: [
        { say: 'x = 2\nSine and cosine never reach 2.\nOnly arctan(2) exists.' },
        { set: value, value: '2' },
        { wait: 3200 },
        { say: 'TYPE 0\narcsin(0) = 0, arccos(0) = π/2.\nsin θ = 0 at every multiple of π.' },
        { set: value, value: '0' },
        { wait: 3200 },
        { say: 'TYPE -0.5\narcsin is negative: −π/6.\narccos stays positive: 2π/3.' },
        { set: value, value: '-0.5' },
        { wait: 3200 },
        { say: 'TYPE 0.5\nAll angles with sine 0.5:\nπ/6 + 2πk and 5π/6 + 2πk.' },
        { set: value, value: '0.5' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding inverse trig values',
      content: `Type a number in **Value x**. The calculator gives the three inverse functions of that number at once: the angle whose sine is $x$, the angle whose cosine is $x$, and the angle whose tangent is $x$.

The value can be a decimal, a fraction such as 1/2, or a whole number. Each answer is given in radians and in degrees.

$\\arcsin$ and $\\arccos$ need a value from $-1$ to $1$. $\\arctan$ accepts any number.

The notations $\\sin^{-1}(x)$, $\\cos^{-1}(x)$ and $\\tan^{-1}(x)$ mean the same as $\\arcsin(x)$, $\\arccos(x)$ and $\\arctan(x)$.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Inverse sine**: $\\arcsin(x)$, always between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$ ($-90^\\circ$ to $90^\\circ$).
- **Inverse cosine**: $\\arccos(x)$, always between $0$ and $\\pi$ ($0^\\circ$ to $180^\\circ$).
- **Inverse tangent**: $\\arctan(x)$, always strictly between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$.
- **Every angle with sine x**: all solutions of $\\sin\\theta = x$. The letter $k$ stands for any whole number.

An answer that is a simple multiple of $\\pi$ is written that way, such as $\\dfrac{\\pi}{6}$; others are given with four decimals.

The graph shows $\\sin(x)$ in blue and $\\cos(x)$ dashed. Where the dashed level meets the sine curve inside the blue band is $\\arcsin(x)$.`,
    },
    why: {
      title: 'Why an inverse needs a restriction',
      content: `The sine takes each value between $-1$ and $1$ infinitely many times. $\\sin\\theta = \\dfrac{1}{2}$ at $\\dfrac{\\pi}{6}$, at $\\dfrac{5\\pi}{6}$, at $\\dfrac{13\\pi}{6}$ and so on.

An inverse function has to give one answer. So before inverting, each trigonometric function is cut down to a stretch on which it takes every value exactly once:

- sine on $\\left[-\\dfrac{\\pi}{2},\\ \\dfrac{\\pi}{2}\\right]$,
- cosine on $[0,\\ \\pi]$,
- tangent on $\\left(-\\dfrac{\\pi}{2},\\ \\dfrac{\\pi}{2}\\right)$.

The answers the inverse functions give are called **principal values**. They are a convention, the same one every calculator uses.`,
    },
    arcsin: {
      title: 'Inverse sine',
      content: `$\\arcsin(x)$ is the angle between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$ whose sine is $x$.

- Domain: $-1 \\leq x \\leq 1$.
- Range: $-\\dfrac{\\pi}{2} \\leq \\arcsin(x) \\leq \\dfrac{\\pi}{2}$.
- It is odd: $\\arcsin(-x) = -\\arcsin(x)$.

Values worth knowing: $\\arcsin(0) = 0$, $\\arcsin\\left(\\dfrac{1}{2}\\right) = \\dfrac{\\pi}{6}$, $\\arcsin\\left(\\dfrac{\\sqrt{2}}{2}\\right) = \\dfrac{\\pi}{4}$, $\\arcsin\\left(\\dfrac{\\sqrt{3}}{2}\\right) = \\dfrac{\\pi}{3}$, $\\arcsin(1) = \\dfrac{\\pi}{2}$.

A positive value gives an angle in quadrant I, a negative value an angle in quadrant IV, written as a negative angle.`,
    },
    arccos: {
      title: 'Inverse cosine',
      content: `$\\arccos(x)$ is the angle between $0$ and $\\pi$ whose cosine is $x$.

- Domain: $-1 \\leq x \\leq 1$.
- Range: $0 \\leq \\arccos(x) \\leq \\pi$.
- $\\arccos(-x) = \\pi - \\arccos(x)$.

A positive value gives an angle in quadrant I, a negative value an angle in quadrant II. The answer is never negative.

The two inverse functions are tied together: $\\arcsin(x) + \\arccos(x) = \\dfrac{\\pi}{2}$ for every $x$ from $-1$ to $1$. With $x = \\dfrac{1}{2}$: $\\dfrac{\\pi}{6} + \\dfrac{\\pi}{3} = \\dfrac{\\pi}{2}$.`,
    },
    arctan: {
      title: 'Inverse tangent',
      content: `$\\arctan(x)$ is the angle strictly between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$ whose tangent is $x$.

- Domain: every real number.
- Range: $-\\dfrac{\\pi}{2} < \\arctan(x) < \\dfrac{\\pi}{2}$.
- It is odd: $\\arctan(-x) = -\\arctan(x)$.

As $x$ grows, $\\arctan(x)$ creeps up towards $\\dfrac{\\pi}{2}$ without reaching it; the lines $y = \\pm\\dfrac{\\pi}{2}$ are horizontal asymptotes.

Values worth knowing: $\\arctan(0) = 0$, $\\arctan\\left(\\dfrac{\\sqrt{3}}{3}\\right) = \\dfrac{\\pi}{6}$, $\\arctan(1) = \\dfrac{\\pi}{4}$, $\\arctan(\\sqrt{3}) = \\dfrac{\\pi}{3}$.`,
    },
    all: {
      title: 'From the principal value to every solution',
      content: `An equation such as $\\sin\\theta = \\dfrac{1}{2}$ asks for every angle, not only the principal one. Start from $\\alpha = \\arcsin(x)$ and use the symmetry of each function:

- $\\sin\\theta = x$: $\\theta = \\alpha + 2\\pi k$ or $\\theta = \\pi - \\alpha + 2\\pi k$.
- $\\cos\\theta = x$: $\\theta = \\pm\\arccos(x) + 2\\pi k$.
- $\\tan\\theta = x$: $\\theta = \\arctan(x) + \\pi k$.

Here $k$ is any whole number. For $\\sin\\theta = \\dfrac{1}{2}$: $\\theta = \\dfrac{\\pi}{6} + 2\\pi k$ or $\\theta = \\dfrac{5\\pi}{6} + 2\\pi k$.

The calculator lists the sine family, and the hollow dots on the graph show those angles.`,
    },
    compose: {
      title: 'Composing a function with its inverse',
      content: `In one order the two always cancel: $\\sin(\\arcsin(x)) = x$ for every $x$ from $-1$ to $1$.

In the other order they cancel only inside the principal range. $\\arcsin(\\sin\\theta) = \\theta$ when $\\theta$ is between $-\\dfrac{\\pi}{2}$ and $\\dfrac{\\pi}{2}$, and not otherwise:

$$\\arcsin\\left(\\sin\\frac{5\\pi}{6}\\right) = \\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}$$

The answer is the angle in the principal range that has the same sine, not the angle you started with. The same holds for cosine with $[0,\\ \\pi]$ and for tangent.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading $\\sin^{-1}(x)$ as $\\dfrac{1}{\\sin(x)}$.** The reciprocal of sine is the cosecant; $\\sin^{-1}$ is the inverse function.
- **Giving an answer outside the principal range.** $\\arcsin\\left(\\dfrac{1}{2}\\right)$ is $\\dfrac{\\pi}{6}$, never $\\dfrac{5\\pi}{6}$.
- **Giving a negative $\\arccos$.** $\\arccos\\left(-\\dfrac{1}{2}\\right) = \\dfrac{2\\pi}{3}$, not $-\\dfrac{\\pi}{3}$.
- **Asking for $\\arcsin(2)$.** No angle has sine $2$.
- **Stopping at the principal value when solving an equation.** $\\sin\\theta = \\dfrac{1}{2}$ has two families of solutions.
- **Mixing degrees and radians.** $30$ and $\\dfrac{\\pi}{6}$ are the same angle in different units.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To see how arcsin, arccos and arctan are built, by restricting the domain and reflecting the graph, open the [Inverse Trigonometric Functions Explorer](!/trigonometry/visual-tools/inverse-functions). The theory is in the lesson on [inverse trigonometric functions](!/trigonometry/inverse-functions).

Going the other way, from an angle to its six function values, is the job of the [Trigonometric Functions Calculator](!/trigonometry/calculators/trigonometric-functions-calculator). The inverse of any function, not only a trigonometric one, is worked out by the [Inverse Function Calculator](!/functions/calculators/inverse-function-calculator).`,
    },
  }

  const seoData = {
    title: 'Inverse Trig Calculator | Arcsin, Arccos, Arctan in Degrees and Radians | Learn Math Class',
    description: 'Find arcsin, arccos and arctan of any value in radians and degrees, with exact answers, every angle that has that sine, and the principal values shown on the graph.',
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/inverse-trig-calculator',
    name: 'Inverse Trigonometric Functions Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="6" x2="40" y2="74" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="14" x2="74" y2="14" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="8" y1="66" x2="74" y2="66" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 22 66 C 24 50, 56 30, 58 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><circle cx="22" cy="66" r="2.6" fill="#FAC775"/><circle cx="58" cy="14" r="2.6" fill="#FAC775"/></svg>`,
    hubDescription: "Type a number and get its arcsine, arccosine and arctangent in radians and degrees, with every other angle that has the same sine, cosine or tangent. The answers are marked on the graph.",
    category: 'Inverse Trigonometric Functions',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function InverseTrigCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="inversetrig" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-inverse-trig-values', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'why-an-inverse-needs-a-restriction', title: c.why.title, link: '', content: [c.why.content, picture('many', 'The level $y = 0.5$ meets the sine curve again and again.')] },
    { id: 'inverse-sine', title: c.arcsin.title, link: '', content: [c.arcsin.content, picture('arcsin', 'Inside the blue band the sine takes the value $0.5$ once, at $\\frac{\\pi}{6}$.')] },
    { id: 'inverse-cosine', title: c.arccos.title, link: '', content: [c.arccos.content, picture('arccos', 'Between $0$ and $\\pi$ the cosine takes the value $0.5$ once, at $\\frac{\\pi}{3}$.')] },
    { id: 'inverse-tangent', title: c.arctan.title, link: '', content: [c.arctan.content, picture('arctan', '$\\arctan(x)$ stays between $-\\frac{\\pi}{2}$ and $\\frac{\\pi}{2}$.')] },
    { id: 'every-solution', title: c.all.title, link: '', content: [demo('limits'), c.all.content] },
    { id: 'composing-with-the-inverse', title: c.compose.title, link: '', content: [c.compose.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Inverse Trigonometric Functions Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="inversetrig" initial={{ x0: '0.5' }} height={600} />
    </CalculatorPage>
  )
}
