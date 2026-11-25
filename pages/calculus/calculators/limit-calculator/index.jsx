import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'limit calculator',
    'limit of a function calculator',
    'one sided limit calculator',
    'left and right limits',
    'limit with graph',
    'limit at a point',
    'limits at infinity',
    'does the limit exist',
    'find the limit of a function',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', GRAY = '#94a3b8'
  const hollow = (x, y, label) => ({ type: 'point', x, y, color: AMBER, radius: 5.5, ...(label ? { label } : {}) })
  const dash = x => ({ type: 'vline', x, dashed: true, color: GRAY, width: 1 })
  const pictures = {
    hole: scenePicture({ expressions: ['y = (x^2 - 4)/(x - 2)'], view: { cx: 1.5, cy: 3, ux: 0.018, uy: 0.018 } }, { ...size, annotations: [dash(2), { type: 'hline', y: 4, dashed: true, color: GRAY, width: 1 }, hollow(2, 4, '(2, 4)')] }),
    jump: scenePicture({ expressions: ['y = abs(x)/x'], view: { cx: 0, cy: 0, ux: 0.014, uy: 0.014 } }, { ...size, annotations: [hollow(0, -1, 'left: -1'), hollow(0, 1, 'right: 1')] }),
    infinite: scenePicture({ expressions: ['y = 1/x^2'], view: { cx: 0, cy: 3, ux: 0.016, uy: 0.022 } }, { ...size, annotations: [{ type: 'vline', x: 0, dashed: true, color: '#DC2626', width: 1 }] }),
    far: scenePicture({ expressions: ['y = (2x^2 + 1)/(x^2 + 1)'], view: { cx: 0, cy: 1.4, ux: 0.03, uy: 0.012 } }, { ...size, annotations: [{ type: 'hline', y: 2, dashed: true, color: '#15803D', width: 1.5, label: 'y = 2' }] }),
    swing: scenePicture({ expressions: ['y = sin(1/x)'], view: { cx: 0, cy: 0, ux: 0.004, uy: 0.009 } }, { ...size, annotations: [dash(0)] }),
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $\\dfrac{x^2 - 4}{x - 2}$ or $\\dfrac{\\sin(x)}{x}$. [Learn more about finding a limit](!#finding-a-limit)',
    'Type the point in **As x approaches**. You can type a number, a fraction such as 1/3, or pi and pi/2.',
    'Read the answer under **Limit**, then the two one-sided limits and the value of $f$ at the point itself. [Learn more about the two sides](!#the-two-sides)',
    'Look at the graph: the dashed lines cross at the point the curve heads for. A hollow dot means the curve does not actually reach it.',
    '**Far out** gives the limits as $x \\to -\\infty$ and $x \\to \\infty$ for the same function.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const at = 'input[aria-label="As x approaches"]'
  const demos = {
    find: {
      title: 'Find a limit',
      initial: { f: '(x^2 - 4)/(x - 2)', x0: 2 },
      script: [
        { say: 'f(x) = (x² − 4)/(x − 2), x → 2\n0/0 at x = 2: a hole.\nBoth sides close in on 4.' },
        { set: field, value: '(x^2 - 4)/(x - 2)' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sin(x)/x, x → 0\nAgain no value at the point,\nyet the limit is 1.' },
        { set: field, value: 'sin(x)/x' },
        { set: at, value: '0' },
        { wait: 2800 },
        { say: 'TYPE f(x) = (1 - cos(x))/x^2\nStill x → 0.\nThe limit is 1/2.' },
        { set: field, value: '(1 - cos(x))/x^2' },
        { set: at, value: '0' },
        { wait: 2800 },
        { say: 'TYPE f(x) = x^2 + 1, x → 3\nNothing breaks here:\nthe limit is f(3) = 10.' },
        { set: field, value: 'x^2 + 1' },
        { set: at, value: '3' },
        { wait: 2600 },
      ],
    },
    sides: {
      title: 'Two sides, and limits that fail',
      initial: { f: 'abs(x)/x', x0: 0 },
      script: [
        { say: 'f(x) = |x|/x, x → 0\nLeft: −1. Right: 1.\nNo two-sided limit.' },
        { set: field, value: 'abs(x)/x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 1/x\nLeft: −∞. Right: +∞.\nThe limit does not exist.' },
        { set: field, value: '1/x' },
        { wait: 2800 },
        { say: 'TYPE f(x) = 1/x^2\nBoth sides run up:\nthe limit is +∞.' },
        { set: field, value: '1/x^2' },
        { wait: 2800 },
        { say: 'TYPE f(x) = sqrt(x)\nNothing on the left.\nFrom the right only: 0.' },
        { set: field, value: 'sqrt(x)' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding a limit',
      content: `Type the function in the $f(x)$ box and the point in **As x approaches**. The calculator works out $\\lim_{x \\to c} f(x)$ as you type and marks the point on the graph.

The function can use powers, roots (sqrt(x), cbrt(x)), fractions with a slash, $e^x$, $\\ln$, $\\log$, the trigonometric functions and $|x|$ as abs(x). The point can be a number, a fraction such as 1/3, or a multiple of $\\pi$ typed as pi, 2pi or pi/2.

The answer does not depend on whether $f$ has a value at the point. For $\\dfrac{x^2 - 4}{x - 2}$ the formula gives $\\dfrac{0}{0}$ at $x = 2$, and the limit is still $4$.`,
    },
    sides: {
      title: 'The two sides',
      content: `Under the main answer the calculator gives the limit **from the left** and **from the right** separately:

- $\\lim_{x \\to c^-} f(x)$ uses only $x$ smaller than $c$.
- $\\lim_{x \\to c^+} f(x)$ uses only $x$ larger than $c$.

The two-sided limit exists exactly when both one-sided limits exist and are the same number. If they differ, as for $\\dfrac{|x|}{x}$ at $0$, the answer is **does not exist**, and the graph shows two hollow dots at two different heights.

If $f$ has values on one side only, as $\\sqrt{x}$ at $0$, the calculator gives the limit from that side and says so.

**Value at the point** is $f(c)$ itself. Comparing it with the limit tells you whether $f$ is continuous there.`,
    },
    meaning: {
      title: 'What a limit is',
      content: `$\\lim_{x \\to c} f(x) = L$ means: the values $f(x)$ can be made as close to $L$ as you like by taking $x$ close enough to $c$, without letting $x$ equal $c$.

Take $f(x) = \\dfrac{x^2 - 4}{x - 2}$ near $2$:

- $f(1.9) = 3.9$, $f(1.99) = 3.99$, $f(1.999) = 3.999$
- $f(2.1) = 4.1$, $f(2.01) = 4.01$, $f(2.001) = 4.001$

From both sides the values close in on $4$, so the limit is $4$. At $x = 2$ itself the formula has no value. The limit describes where the graph is heading, not whether it arrives.

**How it was found** shows the same kind of table for your function.`,
    },
    onesided: {
      title: 'Limits from the left and from the right',
      content: `A one-sided limit looks at one side of the point only. It is the right tool wherever a function behaves differently on its two sides:

- at a **jump**, such as $\\dfrac{|x|}{x}$ at $0$, where the left side gives $-1$ and the right side $1$;
- at the **end of a domain**, such as $\\sqrt{x}$ at $0$ or $\\ln(x)$ at $0$, where only one side exists;
- at a **break point of a piecewise function**, where each piece has its own formula.

The rule that ties them together: $\\lim_{x \\to c} f(x) = L$ if and only if $\\lim_{x \\to c^-} f(x) = L$ and $\\lim_{x \\to c^+} f(x) = L$.`,
    },
    infinite: {
      title: 'Infinite limits',
      content: `Sometimes the values do not close in on a number but grow without bound. For $\\dfrac{1}{x^2}$ near $0$ they are $100$, $10\\,000$, $1\\,000\\,000$ and so on, from both sides. We write $\\lim_{x \\to 0} \\dfrac{1}{x^2} = \\infty$.

This notation says how the limit fails to be a number. The graph has a **vertical asymptote** at that $x$.

For $\\dfrac{1}{x}$ the two sides disagree: $-\\infty$ from the left, $+\\infty$ from the right. Then even the infinite limit does not exist as a two-sided limit, and the calculator reports each side separately.`,
    },
    far: {
      title: 'Limits at infinity',
      content: `A limit can also ask what happens as $x$ grows without bound. The **Far out** line answers that for both directions.

For $f(x) = \\dfrac{2x^2 + 1}{x^2 + 1}$ the values approach $2$ as $x \\to \\infty$ and as $x \\to -\\infty$. The line $y = 2$ is a **horizontal asymptote**.

For a fraction of two polynomials, compare the highest powers:

- same degree on top and bottom: the limit is the ratio of the leading coefficients;
- larger degree on the bottom: the limit is $0$;
- larger degree on top: the values grow without bound.

$e^x$ goes to $0$ as $x \\to -\\infty$ and to $\\infty$ as $x \\to \\infty$. A wave such as $\\sin(x)$ never settles, so it has no limit at infinity.`,
    },
    byhand: {
      title: 'Finding limits by hand',
      content: `1. **Substitute first.** If the formula has a value at $c$ and no break there, that value is the limit: $\\lim_{x \\to 3} (x^2 + 1) = 10$.
2. **If you get $\\dfrac{0}{0}$, simplify.** Factor and cancel: $\\dfrac{x^2 - 4}{x - 2} = \\dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$ for $x \\neq 2$, so the limit at $2$ is $4$.
3. **With a root, multiply by the conjugate.** $\\dfrac{\\sqrt{x} - 2}{x - 4} = \\dfrac{1}{\\sqrt{x} + 2}$ for $x \\neq 4$, so the limit at $4$ is $\\dfrac{1}{4}$.
4. **Use the special limits.** $\\lim_{x \\to 0} \\dfrac{\\sin(x)}{x} = 1$, $\\lim_{x \\to 0} \\dfrac{1 - \\cos(x)}{x^2} = \\dfrac{1}{2}$, $\\lim_{x \\to 0} \\dfrac{e^x - 1}{x} = 1$, $\\lim_{x \\to 0} (1 + x)^{1/x} = e$.
5. **If you get a nonzero number over $0$**, the values grow without bound: check the sign on each side.

The calculator does not do algebra; it reads the limit from the values of $f$ close to the point. Use it to check the answer you found by hand.`,
    },
    none: {
      title: 'When a limit does not exist',
      content: `A two-sided limit fails in one of three ways.

- **The two sides disagree.** A jump: $\\dfrac{|x|}{x}$ at $0$.
- **The values grow without bound.** A vertical asymptote: $\\dfrac{1}{x}$ at $0$.
- **The values keep swinging.** $\\sin\\left(\\dfrac{1}{x}\\right)$ near $0$ runs between $-1$ and $1$ faster and faster and settles on nothing.

In the third case the calculator answers **does not exist** for each side as well. Compare $x \\sin\\left(\\dfrac{1}{x}\\right)$: it swings too, but inside a band that narrows to nothing, so its limit at $0$ is $0$.`,
    },
    checks: {
      title: 'What the calculator checks',
      content: `The limit is read numerically. The calculator evaluates $f$ at a run of points closing in on $c$ from each side, down to distances far smaller than anything visible on the graph, and decides whether the values settle on a number, grow without bound, or keep moving.

Answers that are whole numbers, simple fractions, simple multiples of $\\pi$ or $e$ are written exactly; others are given with four decimals.

Two things to keep in mind. A function that approaches its limit extremely slowly, such as $\\dfrac{1}{\\ln(x)}$ at $0$, may be reported as **not settled**. And a numerical answer is strong evidence, not a proof: where a proof is asked for, use the methods above.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Reading $\\dfrac{0}{0}$ as "no limit".** $\\dfrac{0}{0}$ means the formula gives no information at the point; the limit usually exists.
- **Reading $\\dfrac{0}{0}$ as $0$ or as $1$.** It is neither. Simplify first.
- **Mixing up the limit and the value.** $\\lim_{x \\to c} f(x)$ and $f(c)$ can differ, and either can exist without the other.
- **Checking one side only.** $\\dfrac{|x|}{x}$ looks fine from the right alone.
- **Treating $\\infty$ as a number.** $\\lim = \\infty$ describes behaviour; expressions such as $\\infty - \\infty$ are not $0$.
- **Typing the wrong grouping.** 1/x - 2 is $\\dfrac{1}{x} - 2$; for $\\dfrac{1}{x - 2}$ type 1/(x - 2).`,
    },
    next: {
      title: 'Related tools and lessons',
      content: `To watch the two sides close in on a point, on prepared examples of every kind of behaviour, open the [Limit Explorer](!/calculus/visual-tools/limit). The theory is in the lessons on [limits](!/calculus/limits), [one-sided limits](!/calculus/limits/one-sided) and [limits at infinity](!/calculus/limits/infinity).

Whether the limit equals the value at the point is the subject of the [Continuity Calculator](!/calculus/calculators/continuity-calculator). Vertical and horizontal asymptotes are listed by the [Asymptote Calculator](!/functions/calculators/asymptote-calculator).`,
    },
  }

  const seoData = {
    title: 'Limit Calculator | One-Sided and Two-Sided Limits with Graph | Learn Math Class',
    description: 'Find the limit of any function at a point: the two-sided limit, the limits from the left and right, the value at the point and the limits at infinity, drawn on the graph.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/limit-calculator',
    name: 'Limit Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><line x1="44" y1="27" x2="44" y2="60" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 18 54 Q 29.44 38.16 40.88 29.29" fill="none" stroke="#85B7EB" stroke-width="1.9"/><path d="M 47.12 24.97 Q 58.56 18 70 18" fill="none" stroke="#85B7EB" stroke-width="1.9"/><circle cx="44" cy="27" r="3.2" fill="none" stroke="#FAC775" stroke-width="1.6"/><polygon points="38.5,30.9 36,35.7 33.2,32.3" fill="#FAC775"/><polygon points="50,23.6 55.5,23.3 53.5,19.3" fill="#FAC775"/><text x="44" y="71" font-family="Georgia,serif" font-size="8.5" fill="#E6F1FB" text-anchor="middle" font-style="italic">x → a</text></svg>`,
    hubDescription: "Type any function and a point and get the limit there: from the left, from the right and two-sided, next to the value at the point. Limits at infinity are given too, and everything is shown on the graph.",
    category: 'Limits and Continuity',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function LimitCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="limit" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-a-limit', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'the-two-sides', title: c.sides.title, link: '', content: [demo('sides'), c.sides.content] },
    { id: 'what-a-limit-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('hole', '$\\frac{x^2 - 4}{x - 2}$ heads for the point $(2, 4)$ from both sides and has no value there.')] },
    { id: 'one-sided-limits', title: c.onesided.title, link: '', content: [c.onesided.content, picture('jump', '$\\frac{|x|}{x}$: the left side closes in on $-1$, the right side on $1$.')] },
    { id: 'infinite-limits', title: c.infinite.title, link: '', content: [c.infinite.content, picture('infinite', '$\\frac{1}{x^2}$ grows without bound on both sides of $0$.')] },
    { id: 'limits-at-infinity', title: c.far.title, link: '', content: [c.far.content, picture('far', '$\\frac{2x^2 + 1}{x^2 + 1}$ levels off at $y = 2$ in both directions.')] },
    { id: 'finding-limits-by-hand', title: c.byhand.title, link: '', content: [c.byhand.content] },
    { id: 'when-a-limit-does-not-exist', title: c.none.title, link: '', content: [c.none.content, picture('swing', '$\\sin\\left(\\frac{1}{x}\\right)$ near $0$: the values never settle.')] },
    { id: 'what-the-calculator-checks', title: c.checks.title, link: '', content: [c.checks.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Limit Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="limit" initial={{ f: '(x^2 - 4)/(x - 2)', x0: 2 }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
