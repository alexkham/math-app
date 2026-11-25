import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    'derivative calculator',
    'derivative calculator with graph',
    'find the derivative',
    'differentiate online',
    'derivative of a function',
    'f prime',
    'graph of the derivative',
    'differentiation rules',
  ]

  const size = { width: 560, height: 300 }
  const AMBER = '#B45309', NAVY = '#06357A'
  const pictures = {
    meaning: scenePicture({ expressions: ['y = x^2/2', { text: 'y = 2(x - 2) + 2', color: AMBER }, { text: 'y = -1(x + 1) + 0.5', color: AMBER }], view: { cx: 0.5, cy: 1.5, ux: 0.018, uy: 0.018 } }, {
      ...size, annotations: [{ type: 'point', x: 2, y: 2, label: 'slope 2', style: 'solid', color: NAVY }, { type: 'point', x: -1, y: 0.5, label: 'slope −1', style: 'solid', color: NAVY }]
    }),
    sideBySide: scenePicture({ expressions: ['y = x^3/4 - 1.5x', { text: 'y = 3x^2/4 - 1.5', color: AMBER, dashed: true }], view: { cx: 0, cy: 0, ux: 0.02, uy: 0.02 } }, {
      ...size, annotations: [
        { type: 'point', x: -Math.SQRT2, y: Math.SQRT2, label: 'top', style: 'solid', color: NAVY },
        { type: 'point', x: Math.SQRT2, y: -Math.SQRT2, label: 'bottom', style: 'solid', color: NAVY },
        { type: 'point', x: -Math.SQRT2, y: 0, color: AMBER },
        { type: 'point', x: Math.SQRT2, y: 0, color: AMBER }
      ]
    }),
    noDerivative: scenePicture({ expressions: ['y = abs(x)', { text: 'y = sign(x) {x != 0}', color: AMBER }], view: { cx: 0, cy: 0.5, ux: 0.015, uy: 0.015 } }, {
      ...size, annotations: [{ type: 'point', x: 0, y: 0, label: 'corner: no slope', color: NAVY }]
    })
  }

  const instructions = [
    'Type the function in the $f(x)$ box, for example $x^3 - 3x$, $x^2\\sin(x)$ or $\\ln(x^2 + 1)$. [Learn more about finding the derivative](!#finding-the-derivative)',
    'Read $f\'(x)$ under **Derivative**. **How it was found** says which rules were used.',
    'The graph shows $f$ in blue and $f\'$ in amber. **Drawn by the tool** lists the derivative as a row of its own. [Learn more about reading the two graphs](!#reading-the-two-graphs)',
    'Drag or zoom the graph to compare the two curves anywhere. **Open in Calculator** takes both to the graphing calculator.',
  ]

  const field = 'input[aria-label="The function f(x)"]'
  const demos = {
    find: {
      title: 'Find a derivative',
      initial: { f: 'x^2' },
      script: [
        { say: 'TYPE f(x) = x^2\nThe power rule gives f\'(x) = 2x.\nA straight line through the origin.' },
        { set: field, value: 'x^2' },
        { wait: 2400 },
        { say: 'TYPE f(x) = x^3 - 3x\nTerm by term: f\'(x) = 3x² − 3.' },
        { set: field, value: 'x^3 - 3x' },
        { wait: 2400 },
        { say: 'TYPE f(x) = sin(x)\nIts derivative is cos(x):\nthe same wave, a quarter period ahead.' },
        { set: field, value: 'sin(x)' },
        { wait: 2600 },
        { say: 'TYPE f(x) = x^2 sin(x)\nA product: the product rule\ngives 2x sin x + x² cos x.' },
        { set: field, value: 'x^2 sin(x)' },
        { wait: 2800 },
      ],
    },
    read: {
      title: 'f and f′ together',
      initial: { f: 'x^3/4 - 1.5x' },
      script: [
        { say: 'f(x) = x³/4 − 1.5x\nBlue: f. Amber: its derivative.' },
        { set: field, value: 'x^3/4 - 1.5x' },
        { wait: 2400 },
        { say: 'WHERE f TURNS\nf\' crosses zero exactly\nbelow the top and the bottom of f.' },
        { wait: 2800 },
        { say: 'WHERE f FALLS\nBetween its top and bottom f goes down,\nand f\' is below the axis.' },
        { wait: 2800 },
        { say: 'TYPE f(x) = e^x\nThe one function that is\nits own derivative: the curves coincide.' },
        { set: field, value: 'e^x' },
        { wait: 2800 },
      ],
    },
  }

  const sectionsContent = {
    find: {
      title: 'Finding the derivative',
      content: `Type a function of $x$ in the $f(x)$ box. The calculator writes its derivative $f'(x)$ as a formula, draws it on the graph beside $f$, and says in **How it was found** how it got there. Everything updates as you type.

Any function the site's graphing tools understand can be differentiated: powers and roots, polynomials, fractions, $\\sin$, $\\cos$, $\\tan$ and their inverses, $e^x$, $\\ln$ and $\\log$, absolute value, and any combination of them. The formula is given as the rules produce it; sometimes it is correct but not in its shortest form, and a little algebra tidies it.`,
    },
    read: {
      title: 'Reading the two graphs',
      content: `The blue curve is $f$ and the amber curve is $f'$. Read them together, at the same $x$:

- Where $f$ **rises**, $f'$ is **above** the $x$-axis; where $f$ **falls**, $f'$ is **below** it.
- Where $f$ has a **top or a bottom**, $f'$ is **zero**: it crosses the axis right below that point.
- Where $f$ is **steepest**, $f'$ is at its **highest or lowest**.

The height of the amber curve at $x$ is the slope of the blue curve at $x$.`,
    },
    meaning: {
      title: 'What the derivative is',
      content: `The derivative of $f$ at a point is the **slope of the curve** there: how fast $f(x)$ changes as $x$ grows. It is defined as a limit of slopes of secant lines,

$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h},$$

and its value is the slope of the tangent line at that point. For $f(x) = \\frac{x^2}{2}$ the tangent at $x = 2$ has slope $2$ and the tangent at $x = -1$ has slope $-1$: in general $f'(x) = x$. Collecting the slope at every $x$ gives a new function, $f'$, the **derivative function**.`,
    },
    rules: {
      title: 'The rules used',
      content: `Derivatives are found with a handful of rules, applied again and again:

- **Constant**: the derivative of a number is $0$.
- **Power rule**: $\\dfrac{d}{dx}x^n = n x^{n - 1}$, for any real $n$; so $\\dfrac{d}{dx}\\sqrt{x} = \\dfrac{1}{2\\sqrt{x}}$.
- **Sum and constant multiple**: differentiate term by term; numbers in front stay in front.
- **Product rule**: $(uv)' = u'v + uv'$.
- **Quotient rule**: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.
- **Chain rule**: $\\big(f(g(x))\\big)' = f'(g(x))\\,g'(x)$; so $\\dfrac{d}{dx}\\sin(3x) = 3\\cos(3x)$.

With the derivatives of the basic functions below, these rules cover every function you can type.`,
    },
    sideBySide: {
      title: 'Turning points and the sign of the derivative',
      content: `Because $f'$ is the slope of $f$, its sign tells where $f$ goes up or down, and its zeros mark the candidates for the highest and lowest points.

For $f(x) = \\frac{x^3}{4} - 1.5x$, the derivative is $f'(x) = \\frac{3x^2}{4} - 1.5$, which is zero at $x = \\pm\\sqrt{2}$. Left of $-\\sqrt{2}$ it is positive (rising), between the two it is negative (falling), and right of $\\sqrt{2}$ positive again. So $f$ has a local top at $x = -\\sqrt{2}$ and a local bottom at $x = \\sqrt{2}$ — exactly where the picture shows them.`,
    },
    basics: {
      title: 'Derivatives of common functions',
      content: `- $\\dfrac{d}{dx}\\sin x = \\cos x$ and $\\dfrac{d}{dx}\\cos x = -\\sin x$
- $\\dfrac{d}{dx}\\tan x = \\dfrac{1}{\\cos^2 x}$
- $\\dfrac{d}{dx}e^x = e^x$ and $\\dfrac{d}{dx}a^x = a^x\\ln a$
- $\\dfrac{d}{dx}\\ln x = \\dfrac{1}{x}$ and $\\dfrac{d}{dx}\\log_a x = \\dfrac{1}{x\\ln a}$
- $\\dfrac{d}{dx}\\arcsin x = \\dfrac{1}{\\sqrt{1 - x^2}}$ and $\\dfrac{d}{dx}\\arctan x = \\dfrac{1}{1 + x^2}$
- $\\dfrac{d}{dx}|x| = \\dfrac{x}{|x|}$ for $x \\ne 0$

Try each one in the calculator and compare the two curves: $e^x$ and its derivative are the same curve, and $\\cos$ is $\\sin$ moved a quarter period to the left.`,
    },
    noDerivative: {
      title: 'Where the derivative does not exist',
      content: `A function has no derivative where its graph has no single slope:

- **A corner**: $|x|$ at $x = 0$ has slope $-1$ on the left and $1$ on the right, so there is no slope at the corner itself. The derivative jumps from $-1$ to $1$.
- **A vertical tangent**: $\\sqrt[3]{x}$ at $x = 0$ becomes vertical; its slope grows without bound.
- **A break**: where $f$ is not defined or jumps, as $\\frac{1}{x}$ at $0$, there is no derivative either.

The amber curve shows these places as gaps or jumps.`,
    },
    second: {
      title: 'The second derivative',
      content: `Differentiating $f'$ again gives the **second derivative** $f''$, which tells how the slope itself changes: where $f'' > 0$ the curve bends upward (it is concave up), and where $f'' < 0 it bends downward. Points where $f''$ changes sign are **inflection points**.

To get $f''$, type the derivative from this calculator back into the $f(x)$ box. In the [Graphing Calculator](!/functions/calculators/graphing-calculator) you can draw $f$, $f'$ and $f''$ at once by writing $f(x) = \\ldots$ and then $y = f'(x)$ and $y = f''(x)$.`,
    },
    mistakes: {
      title: 'Common mistakes',
      content: `- **Differentiating a product factor by factor.** $(x^2\\sin x)' \\ne 2x\\cos x$; the product rule gives $2x\\sin x + x^2\\cos x$.
- **Forgetting the chain rule.** $(\\sin 3x)' = 3\\cos 3x$, not $\\cos 3x$; $(e^{x^2})' = 2x e^{x^2}$.
- **Using the power rule on $a^x$.** $(2^x)' = 2^x\\ln 2$, not $x\\,2^{x - 1}$; the power rule is for $x^n$ with a fixed exponent.
- **Reading $f'$ as $f$.** Where the amber curve crosses the axis, $f$ is flat — it is not where $f$ is zero.
- **Expecting a derivative at a corner.** $|x|$ has none at $0$.`,
    },
    next: {
      title: 'Related tools',
      content: `To find the tangent line at one point — its slope and its equation — use the [Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator). To see the derivative together with the rest of a function's behaviour, open it in the [Function Explorer](!/functions/visual-tools/function-explorer). For the limit definition in motion, see the [Derivative visualizer](!/calculus/visual-tools/derivative).`,
    },
  }

  const seoData = {
    title: 'Derivative Calculator with Graph | Find f′(x) Step by Step | Learn Math Class',
    description: 'Find the derivative of any function, see f and f′ drawn together, and read which rules were used. Free derivative calculator with graph, in your browser.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/derivative-calculator',
    name: 'Derivative Calculator',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 10 Q 40 66 66 10" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="16" y1="58" x2="64" y2="22" stroke="#FAC775" stroke-width="1.7"/><text x="7" y="24" font-family="Georgia,serif" font-size="9" fill="#85B7EB" text-anchor="middle" font-style="italic">f</text><text x="24" y="68" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">f′</text></svg>`,
    hubDescription: "Type any function and get its derivative, with the rules that were used. The function and its derivative are drawn together, so the slope of one can be read against the height of the other.",
    category: 'Derivatives',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function DerivativeCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const picture = (key, caption) => <GraphPicture key={'p-' + key} picture={pictures[key]} caption={caption} />
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="derivative" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const c = sectionsContent
  const sections = [
    { id: 'finding-the-derivative', title: c.find.title, link: '', content: [demo('find'), c.find.content] },
    { id: 'reading-the-two-graphs', title: c.read.title, link: '', content: [demo('read'), c.read.content] },
    { id: 'what-the-derivative-is', title: c.meaning.title, link: '', content: [c.meaning.content, picture('meaning', 'Tangent lines to $y = \\frac{x^2}{2}$: slope $2$ at $x = 2$, slope $-1$ at $x = -1$.')] },
    { id: 'the-rules-used', title: c.rules.title, link: '', content: [c.rules.content] },
    { id: 'turning-points-and-the-sign-of-the-derivative', title: c.sideBySide.title, link: '', content: [c.sideBySide.content, picture('sideBySide', '$f$ (blue) has its top and bottom where $f\'$ (dashed amber) is zero.')] },
    { id: 'derivatives-of-common-functions', title: c.basics.title, link: '', content: [c.basics.content] },
    { id: 'where-the-derivative-does-not-exist', title: c.noDerivative.title, link: '', content: [c.noDerivative.content, picture('noDerivative', '$|x|$ has a corner at $0$; its derivative jumps from $-1$ to $1$.')] },
    { id: 'the-second-derivative', title: c.second.title, link: '', content: [c.second.content] },
    { id: 'common-mistakes', title: c.mistakes.title, link: '', content: [c.mistakes.content] },
    { id: 'related-tools', title: c.next.title, link: '', content: [c.next.content] },
  ]
  return (
    <CalculatorPage seoData={seoData} title="Derivative Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="derivative" initial={{ f: 'x^3 - 3x' }} calculatorHref="/functions/calculators/graphing-calculator" height={600} />
    </CalculatorPage>
  )
}
