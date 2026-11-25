import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'amplitude period phase shift calculator',
    'amplitude and period calculator',
    'phase shift calculator',
    'period of a trig function calculator',
    'sinusoidal function calculator',
    'midline and vertical shift',
    'period of sine and cosine',
    'period of tangent',
    'sine wave calculator with graph',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const P = Math.PI
  const seg = (x, y, x2, y2, color) => ({ type: 'segment', x, y, x2, y2, color, width: 2.5 })
  const dot = (x, y, color, label) => ({ type: 'point', x, y, style: 'solid', color, radius: 4.5, ...(label ? { label } : {}) })
  const level = (y, label) => ({ type: 'hline', y, dashed: true, color: GRAY, width: 1, ...(label ? { label } : {}) })
  const pictures = {
    parts: scenePicture({ expressions: ['y = 3sin(2x) + 1'], view: { cx: 1.2, cy: 1, ux: 0.014, uy: 0.022 } }, { ...size, annotations: [level(1, 'midline y = 1'), level(4), level(-2), seg(P / 4, 1, P / 4, 4, AMBER), dot(P / 4, 4, AMBER, 'amplitude 3'), seg(P / 4, 4, 5 * P / 4, 4, NAVY), dot(5 * P / 4, 4, NAVY, 'period π')] }),
    amplitude: scenePicture({ expressions: ['y = sin(x)', { text: 'y = 3sin(x)', color: AMBER }, { text: 'y = 0.5sin(x)', color: NAVY }], view: { cx: P, cy: 0, ux: 0.016, uy: 0.022 } }, { ...size }),
    period: scenePicture({ expressions: ['y = sin(x)', { text: 'y = sin(2x)', color: AMBER }, { text: 'y = sin(x/2)', color: NAVY }], view: { cx: 2 * P, cy: 0, ux: 0.026, uy: 0.011 } }, { ...size }),
    shift: scenePicture({ expressions: [{ text: 'y = sin(x)', color: GRAY, dashed: true }, 'y = sin(x - pi/2)'], view: { cx: P, cy: 0, ux: 0.016, uy: 0.011 } }, { ...size, annotations: [seg(0, 0, P / 2, 0, AMBER), { type: 'point', x: P / 2, y: 0, color: BLUE, radius: 5, label: 'starts at π/2' }] }),
    tangent: scenePicture({ expressions: ['y = tan(x)'], view: { cx: 0, cy: 0, ux: 0.016, uy: 0.022 } }, { ...size, annotations: [{ type: 'vline', x: -P / 2, dashed: true, color: '#DC2626', width: 1 }, { type: 'vline', x: P / 2, dashed: true, color: '#DC2626', width: 1 }, { type: 'vline', x: 3 * P / 2, dashed: true, color: '#DC2626', width: 1 }, seg(0, 0, P, 0, NAVY), dot(0, 0, NAVY), dot(P, 0, NAVY, 'period π')] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example 3sin(2x) + 1 or 2cos(x - pi/3). Type $\\pi$ as pi. [Learn more about entering the function](!#finding-amplitude-period-and-phase-shift)',
    'Read the **period**, the **amplitude**, the **phase shift**, and the **midline** with the range.',
    '**The same wave, two ways** writes your function once as a sine and once as a cosine, in the factored form $A\\sin\\big(B(x - h)\\big) + D$. [Learn more about reading the answer](!#reading-the-answer)',
    'On the graph the amber bar is the amplitude, the navy bar is one period, the dashed line is the midline, and the hollow dot is where the wave starts.',
    'Tangent, cotangent, secant and cosecant work too: they have a period and asymptotes but no amplitude.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Read the four numbers of a wave',
      initial: { f: 'sin(x)' },
      script: [
        { say: 'f(x) = sin(x)\nPeriod 2π, amplitude 1,\nno shift, midline y = 0.' },
        { set: field, value: 'sin(x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 3sin(x)\nThree times as tall:\namplitude 3, range [−3, 3].' },
        { set: field, value: '3sin(x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 3sin(2x)\nTwice as fast:\nthe period drops to π.' },
        { set: field, value: '3sin(2x)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 3sin(2x) + 1\nLifted by 1:\nmidline y = 1, range [−2, 4].' },
        { set: field, value: '3sin(2x) + 1' },
        { wait: 3000 },
      ],
    },
    shift: {
      title: 'Phase shift, cosine and tangent',
      initial: { f: 'sin(x - pi/2)' },
      script: [
        { say: 'f(x) = sin(x − π/2)\nThe wave starts at π/2:\na shift of π/2 to the right.' },
        { set: field, value: 'sin(x - pi/2)' },
        { wait: 3000 },
        { say: 'TYPE f(x) = sin(2x - pi)\nFactor first: 2(x − π/2).\nThe shift is π/2, not π.' },
        { set: field, value: 'sin(2x - pi)' },
        { wait: 3200 },
        { say: 'TYPE f(x) = 2cos(x - pi/3)\nAs a cosine: π/3 to the right.\nAs a sine: π/6 to the left.' },
        { set: field, value: '2cos(x - pi/3)' },
        { wait: 3200 },
        { say: 'TYPE f(x) = tan(2x)\nPeriod π/2, asymptotes,\nand no amplitude.' },
        { set: field, value: 'tan(2x)' },
        { wait: 3000 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding amplitude, period and phase shift',
      content: `Type a trigonometric function in the $f(x)$ box. The calculator reads its period, amplitude, phase shift and midline from the curve itself, so the function can be written in any form: 3sin(2x) + 1, sin(2x - pi), 2cos(x - pi/3), or even sin(x)^2.

Type $\\pi$ as pi. Multiplication signs can be left out: 3sin(2x) is $3\\sin(2x)$.

The function must repeat. For something like $x^2$ the calculator says that there is no period to find.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Period** $T$: the length of one full cycle along the $x$-axis.
- **Amplitude** $A$: the height from the midline to a peak. It is never negative.
- **Phase shift**: how far, and which way, the wave is moved sideways compared with a plain sine.
- **Midline and range**: the horizontal line the wave swings about, and the interval of values it takes.
- **The same wave, two ways**: your function written as $A\\sin\\big(B(x - h)\\big) + D$ and as $A\\cos\\big(B(x - h)\\big) + D$.

Every sine wave is also a cosine wave, moved by a quarter of a period. So the phase shift depends on which of the two you compare with; the calculator states the shift as a sine and shows the cosine form beside it.

Numbers that are simple multiples of $\\pi$ are written that way.`,
    },
    form: {
      title: 'The general form of a sine wave',
      content: `Every sine or cosine wave can be written as

$$y = A\\sin\\big(B(x - h)\\big) + D$$

and each of the four numbers does one job:

- $|A|$ is the **amplitude**.
- $B$ sets the **period**: $T = \\dfrac{2\\pi}{|B|}$.
- $h$ is the **phase shift**: positive moves the wave right, negative moves it left.
- $D$ is the **vertical shift**; the midline is $y = D$.

For $y = 3\\sin(2x) + 1$: amplitude $3$, period $\\dfrac{2\\pi}{2} = \\pi$, no phase shift, midline $y = 1$. The wave runs between $1 - 3 = -2$ and $1 + 3 = 4$.`,
    },
    amplitude: {
      title: 'Amplitude and midline',
      content: `The amplitude is half the distance between the highest and the lowest value:

$$A = \\frac{\\text{max} - \\text{min}}{2}$$

and the midline lies halfway between them:

$$D = \\frac{\\text{max} + \\text{min}}{2}$$

Multiplying a sine by $3$ makes it three times as tall; multiplying by $\\dfrac{1}{2}$ halves its height. Neither changes where it crosses its midline.

A negative factor, as in $-2\\sin(x)$, turns the wave upside down. The amplitude is still $2$. Turning a sine upside down is the same as moving it half a period sideways, which is how the calculator reports it.`,
    },
    period: {
      title: 'Period and frequency',
      content: `$\\sin(x)$ and $\\cos(x)$ complete one cycle every $2\\pi$. Multiplying $x$ by $B$ makes the cycle $B$ times as fast, so the period becomes

$$T = \\frac{2\\pi}{|B|}$$

$\\sin(2x)$ has period $\\pi$; $\\sin\\left(\\dfrac{x}{2}\\right)$ has period $4\\pi$; $\\cos(\\pi x)$ has period $2$.

The **frequency** is the number of cycles per unit of $x$: $\\dfrac{1}{T}$. A short period means a high frequency.

On the graph, the navy bar joins two neighbouring peaks. Its length is the period.`,
    },
    shift: {
      title: 'Phase shift',
      content: `Replacing $x$ by $x - h$ moves a graph $h$ units to the right. $\\sin\\left(x - \\dfrac{\\pi}{2}\\right)$ is the sine curve moved $\\dfrac{\\pi}{2}$ to the right; $\\sin\\left(x + \\dfrac{\\pi}{2}\\right)$ is moved the same distance to the left.

The trap is a formula that is not factored. In $\\sin(2x - \\pi)$ the shift is not $\\pi$. Factor the $2$ out first:

$$\\sin(2x - \\pi) = \\sin\\Big(2\\Big(x - \\frac{\\pi}{2}\\Big)\\Big)$$

so the shift is $\\dfrac{\\pi}{2}$ to the right. In general, for $\\sin(Bx - C)$ the shift is $\\dfrac{C}{B}$.

The calculator finds the shift on the curve: it looks for the point nearest to $0$ where the wave climbs through its midline, which is where a plain sine starts.`,
    },
    others: {
      title: 'Tangent, cotangent, secant and cosecant',
      content: `The other four trigonometric functions repeat as well, but their values run off without bound, so they have **no amplitude**.

- $\\tan(Bx)$ and $\\cot(Bx)$ have period $\\dfrac{\\pi}{|B|}$.
- $\\sec(Bx)$ and $\\csc(Bx)$ have period $\\dfrac{2\\pi}{|B|}$.

For these the calculator gives the period, the phase shift where one can be read, and the vertical asymptotes nearest to $0$. The navy bar on the graph still marks one period.`,
    },
    notpure: {
      title: 'Waves that are not a single sine',
      content: `Some periodic functions are bounded and repeat but are not one sine wave. $\\sin(x) + \\sin(2x)$ is an example: its period is $2\\pi$, and its highest value is about $1.76$, but no choice of $A$, $B$, $h$ and $D$ reproduces its shape.

For such a function the calculator still gives the period, the height from midline to peak, and the range, and says that the wave cannot be written as a single sine.

Some surprises go the other way. $\\sin^2(x)$ does not look like a sine formula, yet it is one: $\\sin^2(x) = \\dfrac{1}{2} - \\dfrac{1}{2}\\cos(2x)$, a wave of amplitude $\\dfrac{1}{2}$, period $\\pi$ and midline $y = \\dfrac{1}{2}$.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading the phase shift without factoring.** In $\\sin(2x - \\pi)$ the shift is $\\dfrac{\\pi}{2}$.
- **Getting the direction backwards.** $x - h$ moves right; $x + h$ moves left.
- **Calling a negative $A$ the amplitude.** The amplitude of $-2\\sin(x)$ is $2$.
- **Using $2\\pi$ for the tangent.** The period of $\\tan(Bx)$ is $\\dfrac{\\pi}{|B|}$.
- **Multiplying instead of dividing.** A larger $B$ gives a shorter period: $T = \\dfrac{2\\pi}{|B|}$.
- **Mixing up amplitude and range.** For $3\\sin(2x) + 1$ the amplitude is $3$ and the range is $[-2,\\ 4]$.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To drag $A$, $B$, $C$ and $D$ on one live curve and watch the wave respond, open the [Trigonometric Function Parameters Explorer](!/trigonometry/visual-tools/function-parameters). The six basic graphs are compared in the [Trigonometric Functions Graphs](!/trigonometry/visual-tools/functions-graphs) tool, and the theory is in the lesson on [graphs of trigonometric functions](!/trigonometry/graphs).

Shifts and stretches of any function, not only waves, are handled by the [Function Transformation Calculator](!/functions/calculators/function-transformation-calculator). To draw several waves together, use the [Graphing Calculator](!/functions/calculators/graphing-calculator).`,
    },
  }

  const seoData = {
    title: 'Amplitude, Period and Phase Shift Calculator with Graph | Learn Math Class',
    description: 'Find the amplitude, period, phase shift and midline of any sine, cosine or tangent function, see them marked on the graph, and get the wave in standard form.',
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators/amplitude-period-phase-shift-calculator',
    name: 'Amplitude, Period and Phase Shift Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="6" y1="40" x2="76" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 10 40 Q 19 6 28 40 T 46 40 T 64 40" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="19" y1="39" x2="19" y2="24" stroke="#FAC775" stroke-width="1.5"/><line x1="16.4" y1="24" x2="21.6" y2="24" stroke="#FAC775" stroke-width="1.5"/><text x="12.5" y="20" font-family="Georgia,serif" font-size="8.5" fill="#FAC775" text-anchor="middle" font-style="italic">A</text><line x1="10" y1="66" x2="46" y2="66" stroke="#97C459" stroke-width="1.5"/><line x1="10" y1="63" x2="10" y2="69" stroke="#97C459" stroke-width="1.5"/><line x1="46" y1="63" x2="46" y2="69" stroke="#97C459" stroke-width="1.5"/><text x="28" y="77" font-family="Georgia,serif" font-size="8.5" fill="#C0DD97" text-anchor="middle" font-style="italic">T</text></svg>`,
    hubDescription: "Type any sine, cosine or tangent function and get its amplitude, period, phase shift and midline. Each one is marked on the graph, and the wave is rewritten in standard form.",
    category: 'Graphs of Trigonometric Functions',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function AmplitudePeriodCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="sinusoid" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-amplitude-period-and-phase-shift', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'the-general-form', title: c.form.title, link: '', content: [c.form.content, picture('parts', '$3\\sin(2x) + 1$: amplitude $3$ (amber), period $\\pi$ (navy), midline $y = 1$.')] },
    { id: 'amplitude-and-midline', title: c.amplitude.title, link: '', content: [c.amplitude.content, picture('amplitude', '$\\sin(x)$, $3\\sin(x)$ and $\\frac{1}{2}\\sin(x)$: same period, different heights.')] },
    { id: 'period-and-frequency', title: c.period.title, link: '', content: [c.period.content, picture('period', '$\\sin(x)$, $\\sin(2x)$ and $\\sin\\left(\\frac{x}{2}\\right)$: periods $2\\pi$, $\\pi$ and $4\\pi$.')] },
    { id: 'phase-shift', title: c.shift.title, link: '', content: [demo('shift'), c.shift.content, picture('shift', '$\\sin\\left(x - \\frac{\\pi}{2}\\right)$ is the sine curve (dashed) moved $\\frac{\\pi}{2}$ to the right.')] },
    { id: 'tangent-and-the-others', title: c.others.title, link: '', content: [c.others.content, picture('tangent', '$\\tan(x)$: period $\\pi$, asymptotes, no amplitude.')] },
    { id: 'waves-that-are-not-a-single-sine', title: c.notpure.title, link: '', content: [c.notpure.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Amplitude, Period and Phase Shift Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="sinusoid" initial={{ f: '3sin(2x) + 1' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
