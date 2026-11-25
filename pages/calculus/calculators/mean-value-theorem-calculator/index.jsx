import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'mean value theorem calculator',
    'mvt calculator',
    'find c mean value theorem',
    'mean value theorem with graph',
    'rolles theorem calculator',
    'tangent parallel to secant',
    'mean value theorem for derivatives',
    'does the mean value theorem apply',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A'
  const end = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: NAVY, ...(label ? { label } : {}) })
  const cpt = (x, y, label) => ({ type: 'point', x, y, style: 'solid', color: AMBER, ...(label ? { label } : {}) })
  const R3 = 2 / Math.sqrt(3)
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2', { text: 'y = 2x', color: AMBER }, { text: 'y = 2x - 1', color: NAVY, dashed: true }], view: { cx: 1, cy: 2, ux: 0.011, uy: 0.02 } }, { ...size, annotations: [end(0, 0, '(0, 0)'), end(2, 4, '(2, 4)'), cpt(1, 1, 'c = 1')] }),
    two: scenePicture({ expressions: ['y = x^3 - 3x', { text: 'y = x', color: AMBER }, { text: `y = ${R3 ** 3 - 3 * R3} + (x - ${R3})`, color: NAVY, dashed: true }, { text: `y = ${-(R3 ** 3) + 3 * R3} + (x + ${R3})`, color: NAVY, dashed: true }], view: { cx: 0, cy: 0, ux: 0.012, uy: 0.02 } }, { ...size, annotations: [end(-2, -2), end(2, 2), cpt(R3, R3 ** 3 - 3 * R3, 'c = 1.15'), cpt(-R3, -(R3 ** 3) + 3 * R3, 'c = -1.15')] }),
    rolle: scenePicture({ expressions: ['y = 4x - x^2', { text: 'y = 3', color: AMBER }, { text: 'y = 4', color: NAVY, dashed: true }], view: { cx: 2, cy: 2.5, ux: 0.012, uy: 0.014 } }, { ...size, annotations: [end(1, 3, '(1, 3)'), end(3, 3, '(3, 3)'), cpt(2, 4, 'c = 2')] }),
    corner: scenePicture({ expressions: ['y = abs(x)', { text: 'y = 1 + (x + 1)/3', color: AMBER }], view: { cx: 0.5, cy: 1.2, ux: 0.011, uy: 0.011 } }, { ...size, annotations: [end(-1, 1, '(-1, 1)'), end(2, 2, '(2, 2)')] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^2$ or $x^3 - 3x$. [Learn more about finding the point](!#finding-the-point-c)',
    'Type the ends of the interval in **From a** and **To b**.',
    'Read the slope of the secant, then the points $c$ where the curve has that same slope. [Learn more about reading the answer](!#reading-the-answer)',
    '**Does the theorem apply?** says whether $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, and names the point that spoils it when it does not.',
    'On the graph the secant is amber and the tangent at each point $c$ is dashed navy. They are parallel.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const from = 'input[aria-label="From a"]'
  const to = 'input[aria-label="To b"]'
  const demos = {
    find: {
      title: 'Find the point c',
      initial: { f: 'x^2', a: 0, b: 2 },
      script: [
        { say: 'f(x) = x², from 0 to 2\nSecant slope: 4 / 2 = 2.\nf′(c) = 2c = 2, so c = 1.' },
        { set: field, value: 'x^2' },
        { wait: 2800 },
        { say: 'SET a = 1, b = 4\nSecant slope: 15 / 3 = 5.\nc = 2.5, the midpoint.' },
        { set: from, value: '1' },
        { set: to, value: '4' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^3 - 3x, from −2 to 2\nSecant slope 1.\nTwo points: c = ±1.1547.' },
        { set: field, value: 'x^3 - 3x' },
        { set: from, value: '-2' },
        { set: to, value: '2' },
        { wait: 3000 },
        { say: 'TYPE f(x) = sqrt(x), from 0 to 4\nSecant slope 1/2.\nc = 1.' },
        { set: field, value: 'sqrt(x)' },
        { set: from, value: '0' },
        { set: to, value: '4' },
        { wait: 2800 },
      ],
    },
    fails: {
      title: 'When the theorem does not apply',
      initial: { f: 'abs(x)', a: -1, b: 2 },
      script: [
        { say: 'f(x) = |x|, from −1 to 2\nA corner at 0: not differentiable.\nNo c with slope 1/3.' },
        { set: field, value: 'abs(x)' },
        { wait: 3000 },
        { say: 'TYPE f(x) = 1/x, from −1 to 1\nA break at 0: not continuous.\nNo c with slope 1.' },
        { set: field, value: '1/x' },
        { set: from, value: '-1' },
        { set: to, value: '1' },
        { wait: 3000 },
        { say: 'SET a = 1, b = 4\nNo break in [1, 4]:\nthe theorem applies, c = 2.' },
        { set: field, value: '1/x' },
        { set: from, value: '1' },
        { set: to, value: '4' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 2x + 1\nA straight line:\nevery c works.' },
        { set: field, value: '2x + 1' },
        { set: from, value: '1' },
        { set: to, value: '4' },
        { wait: 2600 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the point c',
      content: `Type the function in the $f(x)$ box and the interval in **From a** and **To b**. The calculator finds the slope of the secant through the two end points, and then every point $c$ strictly between $a$ and $b$ where the derivative equals that slope.

There may be one such point, as for $x^2$, several, as for $x^3 - 3x$ on $[-2,\\ 2]$, or, for a straight line, every point of the interval.

The ends can be whole numbers, decimals, fractions, or multiples of $\\pi$ typed as pi or 2pi.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **Slope of the secant** is $\\dfrac{f(b) - f(a)}{b - a}$, shown with your numbers.
- **Points c** lists the solutions of $f'(c) =$ that slope inside the interval.
- **Does the theorem apply?** is **yes** when $f$ is continuous on the closed interval and differentiable inside it. Otherwise it names what goes wrong: a break, a gap in the domain, a corner, or an upright tangent.

On the graph, the amber line is the secant. At each point $c$ a dashed navy tangent is drawn. The theorem says exactly that these lines are parallel.

When the theorem does not apply, the calculator still looks for points $c$. Sometimes there are some anyway, sometimes none; either way nothing is contradicted.`,
    },
    meaning: {
      title: 'What the Mean Value Theorem says',
      content: `**Mean Value Theorem.** If $f$ is continuous on $[a,\\ b]$ and differentiable on $(a,\\ b)$, then there is at least one point $c$ in $(a,\\ b)$ with

$$f'(c) = \\frac{f(b) - f(a)}{b - a}$$

The right side is the average rate of change over the interval. The left side is the instantaneous rate at $c$. The theorem says that somewhere inside the interval the instantaneous rate equals the average rate.

On the road: if you cover $120$ kilometres in $2$ hours, your average speed is $60$ kilometres per hour, and at some moment your speedometer showed exactly $60$.

For $f(x) = x^2$ on $[0,\\ 2]$ the secant has slope $2$, and $f'(c) = 2c = 2$ gives $c = 1$.`,
    },
    byhand: {
      title: 'Finding c by hand',
      content: `1. **Check the conditions.** Is $f$ continuous on $[a,\\ b]$? Does $f'$ exist at every point of $(a,\\ b)$?
2. **Find the secant slope** $m = \\dfrac{f(b) - f(a)}{b - a}$.
3. **Differentiate** to get $f'(x)$.
4. **Solve** $f'(c) = m$.
5. **Keep only the solutions inside** $(a,\\ b)$.

Example: $f(x) = x^3 - 3x$ on $[-2,\\ 2]$. $f(-2) = -2$ and $f(2) = 2$, so $m = \\dfrac{2 - (-2)}{4} = 1$. $f'(x) = 3x^2 - 3$, and $3c^2 - 3 = 1$ gives $c^2 = \\dfrac{4}{3}$, so $c = \\pm \\dfrac{2}{\\sqrt{3}} \\approx \\pm 1.1547$. Both lie in $(-2,\\ 2)$.`,
    },
    rolle: {
      title: "Rolle's Theorem",
      content: `When the two ends are at the same height, $f(a) = f(b)$, the secant is level and its slope is $0$. The theorem then promises a point with $f'(c) = 0$: a level tangent. This special case is **Rolle's Theorem**.

For $f(x) = 4x - x^2$ on $[1,\\ 3]$: $f(1) = f(3) = 3$, and $f'(c) = 4 - 2c = 0$ at $c = 2$, the top of the parabola.

To see it in the calculator, choose an interval whose ends have the same value: the secant slope reads $0$ and the points $c$ are the peaks and valleys in between.`,
    },
    fails: {
      title: 'Why both conditions are needed',
      content: `Take away either condition and the conclusion can fail.

**Not differentiable.** $f(x) = |x|$ on $[-1,\\ 2]$ is continuous, but has a corner at $0$. The secant slope is $\\dfrac{2 - 1}{3} = \\dfrac{1}{3}$, while the slope of $|x|$ is only ever $-1$ or $1$. No $c$ exists.

**Not continuous.** $f(x) = \\dfrac{1}{x}$ on $[-1,\\ 1]$ breaks at $0$. The secant slope is $1$, while $f'(x) = -\\dfrac{1}{x^2}$ is always negative. No $c$ exists.

The conditions are enough, not necessary: $\\sqrt[3]{x}$ on $[-1,\\ 1]$ has an upright tangent at $0$, so the theorem does not apply, and still two points with the right slope exist. The calculator tells you so.`,
    },
    uses: {
      title: 'What the theorem is used for',
      content: `The Mean Value Theorem is the link between a derivative and the function it came from. It is how these facts are proved:

- If $f'(x) = 0$ on an interval, $f$ is constant there.
- If $f'(x) > 0$ on an interval, $f$ is increasing there; if $f'(x) < 0$, decreasing.
- Two functions with the same derivative differ by a constant, which is why an antiderivative is written with $+ C$.
- A bound on the derivative bounds the change: if $|f'(x)| \\leq M$, then $|f(b) - f(a)| \\leq M\\,|b - a|$.

Each of them applies the theorem to two points and reads off what the slope in between allows.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Skipping the conditions.** Solving $f'(c) = m$ without checking continuity and differentiability can give an answer the theorem does not support, or none at all.
- **Keeping solutions outside the interval.** $c$ must lie strictly between $a$ and $b$.
- **Including the end points.** The theorem places $c$ in the open interval $(a,\\ b)$.
- **Expecting exactly one point.** "At least one" can be two, three, or all of them.
- **Reporting $f(c)$ instead of $c$.** The theorem asks for the input.
- **Mixing up the two rates.** The secant slope uses $f$; the equation to solve uses $f'$.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To slide the two ends along prepared curves and watch the points $c$ appear and merge, open the [Mean Value Theorem](!/calculus/visual-tools/mean-value-theorem) visual tool. Where a derivative exists is discussed in the lesson on [differentiability](!/calculus/derivatives/differentiability).

The secant slope on its own is worked out, step by step, by the [Average Rate of Change Calculator](!/calculus/calculators/average-rate-of-change-calculator). The derivative as a formula comes from the [Derivative Calculator](!/calculus/calculators/derivative-calculator), and the tangent at a chosen point from the [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator).`,
    },
  }

  const seoData = {
    title: 'Mean Value Theorem Calculator | Find c with Graph | Learn Math Class',
    description: 'Find every point c of the Mean Value Theorem for any function and interval, check whether the theorem applies, and see the secant and the parallel tangents drawn.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/mean-value-theorem-calculator',
    name: 'Mean Value Theorem Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="10" y1="8" x2="10" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 54 Q 30 -4 68 22" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="14" y1="54" x2="68" y2="22" stroke="#C0DD97" stroke-width="1.1" stroke-dasharray="2.5,2"/><line x1="35.5" y1="17" x2="35.5" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="20" y1="26.2" x2="54" y2="6" stroke="#FAC775" stroke-width="1.5"/><circle cx="35.5" cy="17" r="2.6" fill="#FAC775"/><circle cx="14" cy="54" r="2.2" fill="#E6F1FB"/><circle cx="68" cy="22" r="2.2" fill="#E6F1FB"/><text x="35.5" y="72" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">c</text></svg>`,
    hubDescription: "Type any function and an interval and get every point c promised by the Mean Value Theorem. The calculator first checks that the theorem applies, then draws the secant and the tangents parallel to it.",
    category: 'Applications of Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function MeanValueTheoremCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="mvt" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-point-c', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'what-the-theorem-says', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', '$x^2$ on $[0, 2]$: the tangent at $c = 1$ (dashed) is parallel to the secant.')] },
    { id: 'finding-c-by-hand', title: c.byhand.title, link: '', content: [c.byhand.content, picture('two', '$x^3 - 3x$ on $[-2, 2]$: two points where the tangent is parallel to the secant.')] },
    { id: 'rolles-theorem', title: c.rolle.title, link: '', content: [c.rolle.content, picture('rolle', '$4x - x^2$ on $[1, 3]$: equal heights at the ends, a level tangent at $c = 2$.')] },
    { id: 'why-both-conditions-are-needed', title: c.fails.title, link: '', content: [demo('fails'), c.fails.content, picture('corner', '$|x|$ on $[-1, 2]$: the secant has slope $\\frac{1}{3}$, a slope the curve never has.')] },
    { id: 'what-the-theorem-is-used-for', title: c.uses.title, link: '', content: [c.uses.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Mean Value Theorem Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="mvt" initial={{ f: 'x^3 - 3x', a: -2, b: 2 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
