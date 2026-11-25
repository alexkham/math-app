import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'newtons method calculator',
    'newton raphson calculator',
    'newton raphson method calculator',
    'newtons method with steps',
    'root finding calculator',
    'newtons method iterations',
    'approximate a root',
    'newtons method with graph',
    'solve an equation numerically',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A', GRAY = '#94a3b8'
  const seg = (x, y, x2, y2, color = AMBER, dashed = false) => ({ type: 'segment', x, y, x2, y2, color, width: dashed ? 1.25 : 2, dashed })
  const on = (x, y, label) => ({ type: 'point', x, y, color: NAVY, radius: 4.5, ...(label ? { label } : {}) })
  const pictures = {
    step: scenePicture({ expressions: ['y = x^2 - 2'], view: { cx: 1.5, cy: 0.9, ux: 0.0045, uy: 0.009 } }, { ...size, annotations: [seg(2, 2, 1.5, 0), seg(1.5, 0, 1.5, 0.25, GRAY, true), on(2, 2, 'x₀ = 2'), on(1.5, 0.25, 'x₁ = 1.5'), { type: 'point', x: Math.SQRT2, y: 0, style: 'solid', color: AMBER, label: 'root' }] }),
    flat: scenePicture({ expressions: ['y = x^3 - 3x', { text: 'y = -2', color: AMBER, dashed: true }], view: { cx: 0.5, cy: 0, ux: 0.009, uy: 0.016 } }, { ...size, annotations: [on(1, -2, 'x₀ = 1: level tangent')] }),
    away: scenePicture({ expressions: ['y = cbrt(x)'], view: { cx: 0.5, cy: 0, ux: 0.018, uy: 0.012 } }, { ...size, annotations: [seg(1, 1, -2, 0), seg(-2, 0, -2, -Math.cbrt(2), GRAY, true), seg(-2, -Math.cbrt(2), 4, 0), on(1, 1, 'x₀ = 1'), on(-2, -Math.cbrt(2), 'x₁ = -2'), { type: 'point', x: 4, y: 0, color: NAVY, radius: 4.5, label: 'x₂ = 4' }] }),
    which: scenePicture({ expressions: ['y = x^3 - 3x'], view: { cx: 0, cy: 0, ux: 0.011, uy: 0.018 } }, { ...size, annotations: [{ type: 'point', x: -Math.sqrt(3), y: 0, style: 'solid', color: AMBER, label: '-1.732' }, { type: 'point', x: 0, y: 0, style: 'solid', color: AMBER, label: '0' }, { type: 'point', x: Math.sqrt(3), y: 0, style: 'solid', color: AMBER, label: '1.732' }] }),
  }

  const instructions = [
    'Type the function whose root you want in the $f(x)$ box. To solve an equation, move everything to one side first: for $x^2 = 2$ type x^2 - 2. [Learn more about running the method](!#running-newtons-method)',
    'Type a first guess in **Starting guess x₀**, and the number of steps (1 to 10) in **Steps**.',
    'Read the last guess under **After n steps**, how close $f$ is to $0$ there, and the **verdict**. [Learn more about reading the answer](!#reading-the-answer)',
    '**How it was found** lists every step with its numbers, so you can follow or check a calculation done by hand.',
    'On the graph each amber line is a tangent followed down to the $x$-axis, and each dashed line goes back up to the curve for the next step.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const start = 'input[aria-label="Starting guess x₀"]'
  const steps = 'input[aria-label="Steps"]'
  const demos = {
    run: {
      title: "Run Newton's method",
      initial: { f: 'x^2 - 2', x0: 2, k: 1 },
      script: [
        { say: 'f(x) = x² − 2, x₀ = 2, one step\nx₁ = 2 − 2/4 = 1.5.\nNot settled yet.' },
        { set: field, value: 'x^2 - 2' },
        { wait: 2800 },
        { say: 'SET Steps = 2\nx₂ = 1.416667.\nAlready close to √2.' },
        { set: steps, value: '2' },
        { wait: 2600 },
        { say: 'SET Steps = 5\nx₅ = 1.414214.\nSettled on a root.' },
        { set: steps, value: '5' },
        { wait: 2800 },
        { say: 'SET x₀ = −1\nA start on the other side\nfinds the other root, −1.414214.' },
        { set: steps, value: '5' },
        { set: start, value: '-1' },
        { wait: 3000 },
      ],
    },
    fail: {
      title: 'Starts that go wrong',
      initial: { f: 'x^3 - 3x', x0: 1, k: 5 },
      script: [
        { say: 'f(x) = x³ − 3x, x₀ = 1\nThe tangent at 1 is level.\nThe method cannot start.' },
        { set: field, value: 'x^3 - 3x' },
        { wait: 3000 },
        { say: 'SET x₀ = 2\nA better start:\nsettles on 1.732051.' },
        { set: start, value: '2' },
        { wait: 2800 },
        { say: 'TYPE f(x) = cbrt(x), x₀ = 1\nThe guesses double each time:\n−2, 4, −8, … moving away.' },
        { set: field, value: 'cbrt(x)' },
        { set: start, value: '1' },
        { wait: 3200 },
        { say: 'TYPE f(x) = ln(x), x₀ = 3\nThe first step lands at −0.2958,\noutside the domain.' },
        { set: field, value: 'ln(x)' },
        { set: start, value: '3' },
        { wait: 3200 },
      ],
    },
  }

  const sectionsContent = {
    run: {
      title: "Running Newton's method",
      content: `Newton's method finds a root of a function: an $x$ where $f(x) = 0$. Type the function in the $f(x)$ box, a first guess in **Starting guess x₀**, and how many steps to take in **Steps**.

To solve an equation, write it as "something $= 0$". For $x^2 = 2$ type x^2 - 2; for $\\cos(x) = x$ type cos(x) - x.

The guess should be reasonably near the root you are after. If you have no idea where the roots are, look at the graph first: they are where the curve crosses the $x$-axis.

The number of steps can be anything from $1$ to $10$. The calculator stops early if a guess hits a root exactly.`,
    },
    read: {
      title: 'Reading the answer',
      content: `- **After n steps** is the latest guess, $x_n$, with six decimals.
- **How close to a root** is $f(x_n)$. The closer to $0$, the better the guess. Very small numbers are written like $4.4 \\times 10^{-16}$.
- **Verdict** is one of: **settled on a root** (the guess has stopped changing and $f$ is practically $0$ there), **not settled yet** (ask for more steps), **moving away from the root**, or a reason why the method **stopped**.

**How it was found** writes out every step, $x_{k+1} = x_k - \\dfrac{f(x_k)}{f'(x_k)}$, with the numbers filled in.

On the graph, the hollow dots on the curve are the guesses $x_0$, $x_1$, $x_2$, and the filled dot on the axis is where the method has arrived.`,
    },
    meaning: {
      title: "How Newton's method works",
      content: `Start at a guess $x_0$. Go up to the curve at $(x_0,\\ f(x_0))$, draw the tangent line there, and follow it down to the $x$-axis. Where it lands is the next guess, $x_1$. Repeat.

The idea is that near a point a curve looks like its tangent line, and finding where a line crosses the axis is easy.

The tangent at $x_k$ is $y = f(x_k) + f'(x_k)(x - x_k)$. Setting $y = 0$ and solving for $x$ gives the formula of the method:

$$x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$$

For $f(x) = x^2 - 2$ and $x_0 = 2$: $f(2) = 2$, $f'(2) = 4$, so $x_1 = 2 - \\dfrac{2}{4} = 1.5$.`,
    },
    byhand: {
      title: 'A worked example',
      content: `Approximate $\\sqrt{2}$, the positive root of $f(x) = x^2 - 2$, with $f'(x) = 2x$ and $x_0 = 2$.

1. $x_1 = 2 - \\dfrac{2}{4} = 1.5$
2. $x_2 = 1.5 - \\dfrac{0.25}{3} = 1.416667$
3. $x_3 = 1.416667 - \\dfrac{0.006944}{2.833333} = 1.414216$
4. $x_4 = 1.414216 - \\dfrac{0.000006}{2.828431} = 1.414214$

The true value is $\\sqrt{2} = 1.41421356\\ldots$ After four steps the first six decimals are already right.

In practice you stop when two guesses in a row agree to as many decimals as you need.`,
    },
    speed: {
      title: 'How fast it closes in',
      content: `When the start is good, Newton's method is very fast. The error is roughly squared at every step, which means the number of correct digits about **doubles** each time: $1$, $2$, $4$, $8$, and so on. This is called quadratic convergence.

In the example above the errors are about $0.09$, $0.002$, $0.000002$ and then far below anything six decimals can show.

The exception is a root where the graph only touches the axis, such as $x^2$ at $0$. There $f'$ is $0$ at the root as well, and the method still works but only halves the error each step.`,
    },
    fails: {
      title: 'When the method fails',
      content: `Newton's method is not guaranteed to work. The calculator recognises the usual ways it goes wrong.

- **A level tangent.** If $f'(x_k) = 0$ the tangent never meets the axis and the formula divides by zero. $x^3 - 3x$ from $x_0 = 1$ stops at once. A nearly level tangent throws the next guess far away.
- **Leaving the domain.** For $\\ln(x)$ from $x_0 = 3$ the first step lands at a negative number, where the function has no value.
- **Moving away.** For $\\sqrt[3]{x}$ each guess is twice as far from the root as the one before, with the opposite sign, from any start.
- **Going round in circles.** Some starts bounce between the same few values for ever.

The cure is almost always a better starting guess, chosen from the graph.`,
    },
    which: {
      title: 'Which root it finds',
      content: `A function can have several roots, and the method finds one of them. Which one depends on the start.

$f(x) = x^3 - 3x$ has roots at $-\\sqrt{3}$, $0$ and $\\sqrt{3}$. From $x_0 = 2$ the method settles on $1.732051$; from $x_0 = -2$ on $-1.732051$; from $x_0 = 0.5$ on $0$.

A start close to a root usually leads to that root. Starts near a peak or a valley, where the tangent is nearly level, can land almost anywhere. To find every root, run the method from several starts, one near each crossing you see on the graph.`,
    },
    uses: {
      title: 'Where it is used',
      content: `Most equations cannot be solved exactly. $\\cos(x) = x$ has no solution in terms of familiar functions, yet five steps from $x_0 = 1$ give $0.739085$.

Newton's method, also called the **Newton-Raphson method**, is the standard tool for such equations:

- square roots and other roots: applied to $x^2 - a$, it gives the rule $x_{k+1} = \\dfrac{1}{2}\\left(x_k + \\dfrac{a}{x_k}\\right)$ for $\\sqrt{a}$;
- finding where a derivative is zero, for maxima and minima;
- solving for interest rates, break-even points and equilibrium values, where the unknown sits inside a formula that cannot be turned around.

Calculators and computers use this method, or close relatives of it, behind the scenes.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Not writing the equation as $f(x) = 0$.** For $x^3 = 2x + 5$ the function is $x^3 - 2x - 5$.
- **Adding instead of subtracting.** The formula is $x_k$ **minus** $\\dfrac{f(x_k)}{f'(x_k)}$.
- **Turning the fraction upside down.** It is $f$ over $f'$.
- **Rounding too early.** Keep extra decimals during the steps; round at the end.
- **Using degrees.** Trigonometric functions in calculus use radians.
- **Stopping after a fixed number of steps without looking.** Check that the guesses have stopped changing and that $f$ is close to $0$.`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To step through the method one tangent at a time on a prepared curve, including starts that fail, open the [Newton's Method](!/calculus/visual-tools/newtons-method) visual tool.

To find all the roots of a function in an interval at once, without choosing a start, use the [Roots of a Function Calculator](!/functions/calculators/roots-of-a-function). The tangent line used in each step is worked out by the [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator), and $f'(x)$ as a formula by the [Derivative Calculator](!/calculus/calculators/derivative-calculator).`,
    },
  }

  const seoData = {
    title: "Newton's Method Calculator | Newton-Raphson with Steps and Graph | Learn Math Class",
    description: "Run Newton's method on any function from your own starting guess: every step written out, the tangents drawn on the graph, and a verdict on whether it settled.",
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/newtons-method-calculator',
    name: "Newton's Method Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="74" y2="56" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 20 66 Q 50 60 70 8" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="63.8" y1="56" x2="63.8" y2="22.6" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="47.9" y1="56" x2="47.9" y2="48" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="63.8" y1="22.6" x2="47.9" y2="56" stroke="#FAC775" stroke-width="1.4"/><line x1="47.9" y1="48" x2="41.1" y2="56" stroke="#FAC775" stroke-width="1.4"/><circle cx="63.8" cy="22.6" r="2.3" fill="#FAC775"/><circle cx="47.9" cy="48" r="2.3" fill="#FAC775"/><circle cx="40" cy="56" r="2.8" fill="#97C459"/></svg>`,
    hubDescription: "Type any function and a starting guess and run Newton's method. Every step is written out, the tangents are drawn on the graph, and the calculator says whether the guesses settled on a root.",
    category: 'Applications of Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function NewtonsMethodCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="newton" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'running-newtons-method', title: c.run.title, link: '', content: [demo('run'), c.run.content] },
    { id: 'reading-the-answer', title: c.read.title, link: '', content: [c.read.content] },
    { id: 'how-newtons-method-works', title: c.meaning.title, link: '', content: [c.meaning.content, picture('step', 'One step for $x^2 - 2$: the tangent at $x_0 = 2$ meets the axis at $x_1 = 1.5$.')] },
    { id: 'a-worked-example', title: c.byhand.title, link: '', content: [c.byhand.content] },
    { id: 'how-fast-it-closes-in', title: c.speed.title, link: '', content: [c.speed.content] },
    { id: 'when-the-method-fails', title: c.fails.title, link: '', content: [demo('fail'), c.fails.content, picture('flat', '$x^3 - 3x$ at $x_0 = 1$: a level tangent never reaches the axis.'), picture('away', '$\\sqrt[3]{x}$: each tangent lands twice as far from the root, on the other side.')] },
    { id: 'which-root-it-finds', title: c.which.title, link: '', content: [c.which.content, picture('which', '$x^3 - 3x$ has three roots; the start decides which one is found.')] },
    { id: 'where-it-is-used', title: c.uses.title, link: '', content: [c.uses.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Newton's Method Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="newton" initial={{ f: 'x^2 - 2', x0: 2, k: 5 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
