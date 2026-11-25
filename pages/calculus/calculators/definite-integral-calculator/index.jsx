import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'definite integral calculator',
    'integral calculator with graph',
    'area under a curve',
    'signed area',
    'evaluate an integral',
    'integral from a to b',
    'numerical integration',
    'fundamental theorem of calculus',
  ]

  const size = { width: 560, height: 300 }
  const BLUE = '#2563EB', AMBER = '#B45309'
  const band = (f, a, b, n = 120) => {
    const pts = [[a, 0]];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push([x, f(x)]); }
    pts.push([b, 0]);
    return { type: 'polygon', points: pts, color: BLUE, opacity: 0.18, stroke: 'rgba(37, 99, 235, 0.5)' };
  }
  const bandAmber = (f, a, b) => ({ ...band(f, a, b), color: AMBER, stroke: 'rgba(180, 83, 9, 0.5)' })
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2'], view: { cx: 1.5, cy: 3, ux: 0.012, uy: 0.012 } }, { ...size, annotations: [band(x => x * x, 0, 3)] }),
    signed: scenePicture({ expressions: ['y = sin(x)'], view: { cx: 3.14, cy: 0, ux: 0.016, uy: 0.016 } }, { ...size, annotations: [band(Math.sin, 0, Math.PI), bandAmber(Math.sin, Math.PI, 2 * Math.PI)] }),
    ftc: scenePicture({ expressions: ['y = 2x', { text: 'y = x^2', color: AMBER, dashed: true }], view: { cx: 1.5, cy: 3, ux: 0.012, uy: 0.012 } }, { ...size, annotations: [band(x => 2 * x, 1, 3)] }),
    improper: scenePicture({ expressions: ['y = 1/x^2', { text: 'y = 1/sqrt(x)', color: AMBER }], view: { cx: 2, cy: 1.5, ux: 0.012, uy: 0.012 } }, size)
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^2$ or $\\sin(x)$. [Learn more about evaluating an integral](!#evaluating-an-integral)',
    'Type the limits in **From a** and **To b**.',
    'Read the value of $\\int_a^b f(x)\\,dx$ under **Integral**. The signed area is shaded on the graph: area above the $x$-axis counts as positive, below as negative. [Learn more about reading the shaded area](!#reading-the-shaded-area)',
    'Change the function or either limit and the value and the shading follow at once.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    evaluate: {
      title: 'Evaluate an integral',
      initial: { f: 'x^2', a: 0, b: 3 },
      script: [
        { say: 'f(x) = x², from 0 to 3\nThe area under the parabola is 9.' },
        { set: field, value: 'x^2' },
        { wait: 2400 },
        { say: 'SET To b = 2\nA smaller piece:\n8/3 ≈ 2.6667.' },
        { set: 'input[aria-label="To b"]', value: '2' },
        { wait: 2400 },
        { say: 'TYPE f(x) = 2x + 1\nA trapezoid from 0 to 2:\narea 6.' },
        { set: field, value: '2x + 1' },
        { wait: 2400 },
        { say: 'SET From a = −2\nPart of the line is below the axis,\nand counts as negative: total 4.' },
        { set: 'input[aria-label="From a"]', value: '-2' },
        { wait: 2600 },
      ],
    },
    read: {
      title: 'Positive and negative area',
      initial: { f: 'sin(x)', a: 0, b: 3.1416 },
      script: [
        { say: 'sin(x) from 0 to π\nOne arch above the axis:\nthe integral is 2.' },
        { set: field, value: 'sin(x)' },
        { wait: 2600 },
        { say: 'SET To b = 6.2832 (2π)\nThe second arch is below the axis.\nThey cancel: the integral is 0.' },
        { set: 'input[aria-label="To b"]', value: '6.2832' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 1/x, From a = −1, To b = 1\nThe curve has an asymptote at 0:\nno finite value, and the calculator says so.' },
        { set: field, value: '1/x' },
        { set: 'input[aria-label="From a"]', value: '-1' },
        { set: 'input[aria-label="To b"]', value: '1' },
        { wait: 3000 },
        { say: 'SET From a = 1, To b = 3\nNow it is fine: ln 3 ≈ 1.0986.' },
        { set: 'input[aria-label="From a"]', value: '1' },
        { set: 'input[aria-label="To b"]', value: '3' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    evaluate: {
      title: 'Evaluating an integral',
      content: `Type a function and the two limits. The calculator gives the value of the definite integral

$$\\int_a^b f(x)\\,dx$$

and shades the region it measures on the graph. Change the function or a limit and both update at once.

The value is worked out numerically, to many more places than the four shown, so it agrees with the exact answer where one exists: $\\int_0^3 x^2\\,dx$ shows $9$, and $\\int_0^2 x^2\\,dx$ shows $2.6667$, the decimal for $\\frac{8}{3}$.`,
    },
    read: {
      title: 'Reading the shaded area',
      content: `The shaded region lies between the curve and the $x$-axis, from $x = a$ to $x = b$. The integral is its **signed** area:

- area **above** the $x$-axis counts as **positive**;
- area **below** the $x$-axis counts as **negative**.

So a total of $0$ does not mean there is no area: $\\int_0^{2\\pi} \\sin x\\,dx = 0$ because the arch above and the arch below are the same size. To find the total area regardless of sign, integrate $|f(x)|$ instead.

If $f$ has a vertical asymptote between $a$ and $b$, the area is not finite, and the calculator says so rather than give a number.`,
    },
    meaning: {
      title: 'What a definite integral is',
      content: `The definite integral of $f$ from $a$ to $b$ adds up the values of $f$ across the interval. Picture the region under the curve cut into thin vertical strips, each of width $\\Delta x$ and height $f(x)$; the sum of their areas, $\\sum f(x)\\,\\Delta x$, gets closer and closer to one number as the strips get thinner. That number is the integral.

For $f(x) = x^2$ from $0$ to $3$ the region under the parabola has area $9$. The [Riemann Sum visualizer](!/calculus/visual-tools/riemann-sum) shows the strips getting thinner.`,
    },
    signed: {
      title: 'Signed area',
      content: `Because $f(x)\\,\\Delta x$ is negative wherever $f(x)$ is negative, the integral subtracts the area that lies below the axis. For $\\sin x$:

- $\\int_0^{\\pi} \\sin x\\,dx = 2$ (the first arch, above the axis);
- $\\int_{\\pi}^{2\\pi} \\sin x\\,dx = -2$ (the second arch, below);
- $\\int_0^{2\\pi} \\sin x\\,dx = 0$ (they cancel).

Swapping the limits changes the sign too: $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$.`,
    },
    ftc: {
      title: 'The Fundamental Theorem of Calculus',
      content: `Integrals can be found exactly with an **antiderivative**: a function $F$ with $F' = f$. The Fundamental Theorem of Calculus says

$$\\int_a^b f(x)\\,dx = F(b) - F(a).$$

For $f(x) = 2x$ an antiderivative is $F(x) = x^2$, so $\\int_1^3 2x\\,dx = 3^2 - 1^2 = 8$. The calculator gets the same $8$ by adding up thin strips, without needing $F$ — which is why it can also handle functions such as $e^{-x^2}$ whose antiderivative has no simple formula.`,
    },
    props: {
      title: 'Rules for integrals',
      content: `A few rules make integrals easier to split up and check:

- **Linearity**: $\\int_a^b \\big(c f(x) + g(x)\\big)dx = c\\int_a^b f(x)\\,dx + \\int_a^b g(x)\\,dx$.
- **Adding intervals**: $\\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx = \\int_a^c f(x)\\,dx$.
- **Same limits**: $\\int_a^a f(x)\\,dx = 0$.
- **Symmetry**: for an odd function, $\\int_{-a}^{a} f(x)\\,dx = 0$; for an even one, $\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$.

Each rule can be tried in the calculator: $\\int_{-2}^{2} x^3\\,dx$ comes out $0$.`,
    },
    improper: {
      title: 'Asymptotes and infinite areas',
      content: `When $f$ has a vertical asymptote inside $[a, b]$, the region under the curve runs up forever, and its area may or may not be finite. Such an integral is called **improper**; it is defined as a limit, and it needs to be worked out by hand.

The calculator refuses to give a number across an asymptote rather than risk a wrong one. For example $\\int_{-1}^{1} \\frac{1}{x}\\,dx$ has no finite value, even though the two halves look as if they might cancel. Between $1$ and $3$, away from the asymptote, $\\frac{1}{x}$ integrates to $\\ln 3$ without trouble.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading the integral as total area.** Area below the axis counts as negative; for the total area integrate $|f(x)|$.
- **Forgetting to subtract $F(a)$.** $\\int_1^3 2x\\,dx = 9 - 1$, not $9$.
- **Ignoring an asymptote.** $\\int_{-1}^{1}\\frac{1}{x^2}\\,dx$ is not $-2$, though the formula $\\left[-\\frac{1}{x}\\right]_{-1}^{1}$ suggests it; the area is infinite.
- **Mixing degrees and radians.** $\\int_0^{\\pi}\\sin x\\,dx = 2$ uses radians, which is what the calculator uses.`,
    },
    next: {
      title: 'Related tools',
      content: `To find the area enclosed by two curves, use the [Area Between Curves Calculator](!/calculus/calculators/area-between-curves-calculator). To see an integral as a sum of strips, use the [Riemann Sum visualizer](!/calculus/visual-tools/riemann-sum), and to see how integrals and derivatives undo each other, the [Fundamental Theorem visualizer](!/calculus/visual-tools/fundamental-theorem).`,
    },
  }

  const seoData = {
    title: 'Definite Integral Calculator with Graph | Signed Area from a to b | Learn Math Class',
    description: 'Evaluate the definite integral of any function from a to b, with the signed area shaded on the graph and a short explanation. Free, in your browser.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/definite-integral-calculator',
    name: 'Definite Integral Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="68" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 26 60 L 26 24.5 Q 41.7 12 58 20.7 L 58 60 Z" fill="#97C459" stroke="none" stroke-width="0" fill-opacity="0.45"/><path d="M 12 40 Q 40 0 70 30" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="26" y1="24.5" x2="26" y2="60" stroke="#97C459" stroke-width="1.1"/><line x1="58" y1="20.7" x2="58" y2="60" stroke="#97C459" stroke-width="1.1"/><text x="26" y="70" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">a</text><text x="58" y="70" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">b</text></svg>`,
    hubDescription: "Type any function and two limits and get the value of the definite integral. The signed area is shaded on the graph, with a short explanation of the result.",
    category: 'Integrals',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DefiniteIntegralCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="integral" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'evaluating-an-integral', title: c.evaluate.title, link: '', content: [demo('evaluate'), c.evaluate.content] },
    { id: 'reading-the-shaded-area', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-a-definite-integral-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'The area under $y = x^2$ from $0$ to $3$ is $9$.')] },
    { id: 'signed-area', title: c.signed.title, link: '', content: [c.signed.content, picture('signed', 'One arch of $\\sin x$ above the axis (positive), one below (negative).')] },
    { id: 'the-fundamental-theorem-of-calculus', title: c.ftc.title, link: '', content: [c.ftc.content, picture('ftc', '$\\int_1^3 2x\\,dx = 8$; the dashed curve is the antiderivative $x^2$.')] },
    { id: 'rules-for-integrals', title: c.props.title, link: '', content: [c.props.content] },
    { id: 'asymptotes-and-infinite-areas', title: c.improper.title, link: '', content: [c.improper.content, picture('improper', '$\\frac{1}{x^2}$ and $\\frac{1}{\\sqrt{x}}$ both run up the $y$-axis.')] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Definite Integral Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="integral" initial={{ f: 'x^2', a: 0, b: 3 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
