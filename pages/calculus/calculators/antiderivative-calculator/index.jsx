import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "antiderivative calculator",
    "indefinite integral calculator",
    "integral calculator with steps",
    "find the antiderivative",
    "integrate a function",
    "primitive function calculator",
    "integration calculator",
    "integral of a polynomial calculator",
  ]

  const size = { width: 420, height: 340, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8', GREEN = '#15803D'
  const view = (cx, cy, ux, uy) => ({ cx, cy, ux, uy })
  const pt = (x, y, label, color = NAVY, solid = true) => ({ type: 'point', x, y, ...(solid ? { style: 'solid' } : {}), color, radius: 5, ...(label ? { label } : {}) })
  const band = (from, to, color) => ({ type: 'xBand', from, to, color, opacity: 0.1 })
  const draw = (expressions, v, annotations = []) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    family: draw([{ text: 'y = x^2/2 - 2', color: GRAY }, { text: 'y = x^2/2', color: AMBER }, { text: 'y = x^2/2 + 2', color: GRAY }, { text: 'y = x', color: BLUE }], view(0, 2, 0.0175, 0.025)),
    slope: draw([{ text: 'y = cos(x)', color: BLUE }, { text: 'y = sin(x)', color: AMBER }], view(0, 0, 0.02, 0.0125), [pt(0, 0, 'steepest: f = 1', AMBER), pt(Math.PI / 2, 1, 'flat: f = 0', AMBER)]),
  }

  const instructions = [
    'Type the function in the box $f(x) =$.',
    'Read the **antiderivative**, written with the constant $C$. [Learn more about reading the answer](!#reading-the-answer)',
    'Read **Check**: differentiating the answer gives back your function.',
    'On the graph the blue curve is $f$ and the amber curve is the antiderivative $F$ with $C = 0$.',
    '**How it was found** lists the rules used. [See which functions it can integrate](!#what-this-calculator-can-integrate)',
  ]

  const initial = {"f": "x^3 - 3x"}
  const demos = {
    find: {
      title: "Reversing the power rule",
      initial,
      script: [
        {"say": "f(x) = x³ − 3x\nRaise each power by one\nand divide by the new power."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "x^3 - 3x"},
        {"wait": 3400},
        {"say": "TYPE 3x^2 - 2x + 5\nTerm by term: x³ − x² + 5x.\nA constant 5 becomes 5x."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "3x^2 - 2x + 5"},
        {"wait": 3400},
        {"say": "TYPE 1/x\nThe one power the rule skips:\nthe answer is ln|x|."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "1/x"},
        {"wait": 3400},
      ],
    },
    other: {
      title: "Sines, exponentials and a function it cannot do",
      initial,
      script: [
        {"say": "f(x) = sin(2x)\n−cos(2x), divided by the inner 2."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "sin(2x)"},
        {"wait": 3400},
        {"say": "TYPE e^(3x) + sqrt(x)\nEach term by its own rule."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "e^(3x) + sqrt(x)"},
        {"wait": 3400},
        {"say": "TYPE sin(x^2)\nA square inside the sine: no rule fits.\nThe calculator says so and keeps the last answer."},
        {"set": "input[aria-label=\"The function f(x)\"]", "value": "sin(x^2)"},
        {"wait": 3600},
      ],
    },
  }

  const sectionsContent = [
    { id: "finding-an-antiderivative", title: "Finding an antiderivative", demo: "find", picture: null, caption: null,
      content: `An **antiderivative** of $f$ is a function $F$ whose derivative is $f$:

$$F'(x) = f(x)$$

Type a function and the calculator finds one by reading the differentiation rules backwards. The whole family of antiderivatives is the **indefinite integral**, written

$$\\int f(x)\\,dx = F(x) + C$$` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `- **Antiderivative** is the result with the constant $C$ added.
- **The one drawn** is the member of the family with $C = 0$: the amber curve.
- **Check** states that differentiating the answer returns your function. The calculator verifies this numerically before showing any formula.

If the calculator has no rule for a function it says so instead of guessing.` },
    { id: "the-constant-c", title: "The constant C", demo: null, picture: "family", caption: 'Three antiderivatives of $f(x) = x$: the same curve at three heights.',
      content: `The derivative of a constant is $0$, so adding a constant to $F$ does not change its derivative. If $F$ is an antiderivative of $f$, so is $F + C$ for every number $C$, and there are no others on an interval.

On a graph the antiderivatives of one function are the same curve moved up and down. One extra fact, such as the value of $F$ at a point, picks out a single member of the family.` },
    { id: "the-rules", title: "The rules read backwards", demo: null, picture: "slope", caption: 'The slope of $\\sin x$ (amber) at each point is the height of $\\cos x$ (blue).',
      content: `Each differentiation rule gives an integration rule:

- $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$ for $n \\ne -1$ (raise the power by one, divide by the new power)
- $\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$
- $\\int e^x\\,dx = e^x + C$ and $\\int a^x\\,dx = \\dfrac{a^x}{\\ln a} + C$
- $\\int \\sin x\\,dx = -\\cos x + C$ and $\\int \\cos x\\,dx = \\sin x + C$
- a constant factor stays in front, and a sum is integrated term by term.

When a linear expression $ax + b$ stands in place of $x$, divide by $a$: $\\int \\sin(2x)\\,dx = -\\dfrac{\\cos(2x)}{2} + C$.` },
    { id: "what-this-calculator-can-integrate", title: "What this calculator can integrate", demo: "other", picture: null, caption: null,
      content: `The calculator works by rules, so it handles the forms the rules cover:

- polynomials, also written as products of brackets;
- powers and roots of $x$ or of a linear expression, including $\\dfrac{1}{x}$ and $\\dfrac{1}{(ax + b)^n}$;
- $\\sin$, $\\cos$, $\\tan$, $e^{\\,\\cdot}$, $a^{\\,\\cdot}$ and $\\ln$ of a linear expression;
- $\\dfrac{1}{x^2 + 1}$;
- sums and constant multiples of these.

It does not do integration by parts, substitution with a non-linear inside, or partial fractions, so it refuses functions such as $x e^x$ or $\\sin(x^2)$. Some functions, $e^{-x^2}$ among them, have no antiderivative that can be written with ordinary functions at all.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Forgetting $+ C$.** One antiderivative is not the whole answer.
- **Using the power rule for $\\dfrac{1}{x}$.** It would divide by $0$; the answer is $\\ln|x|$.
- **Multiplying by the inner slope instead of dividing.** $\\int \\cos(3x)\\,dx = \\dfrac{\\sin(3x)}{3} + C$.
- **Integrating a product factor by factor.** $\\int f g$ is not $\\int f \\cdot \\int g$.
- **Dropping the sign on the sine.** $\\int \\sin x\\,dx = -\\cos x + C$.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see how the area under a curve builds up into an antiderivative, open the [Fundamental Theorem of Calculus](!/calculus/visual-tools/fundamental-theorem) visual tool. The theory is in the lessons on [integrals](!/calculus/integrals) and [indefinite integrals](!/calculus/integrals/indefinite).

The area under a curve between two limits, for any function, is worked out by the [Definite Integral Calculator](!/calculus/calculators/definite-integral-calculator). The reverse operation: the [Derivative Calculator](!/calculus/calculators/derivative-calculator).` },
  ]

  const seoData = {
    title: "Antiderivative Calculator | Indefinite Integral with Graph | Learn Math Class",
    description: "Find the antiderivative (indefinite integral) of polynomials, powers, roots, exponentials, sines and cosines. The rules used are listed and F is drawn beside f.",
    keywords: keyWords.join(', '),
    url: '/calculus/calculators/antiderivative-calculator',
    name: "Antiderivative Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="74" y2="56" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 14 44 L 70 24" fill="none" stroke="#85B7EB" stroke-width="1.7"/><path d="M 14 56 Q 46 54 70 12" fill="none" stroke="#FAC775" stroke-width="2"/><text x="40" y="20" font-family="Georgia,serif" font-size="16" fill="#E6F1FB" text-anchor="middle">∫</text><text x="66" y="34" font-family="Georgia,serif" font-size="9" fill="#85B7EB" text-anchor="middle" font-style="italic">f</text><text x="60" y="12" font-family="Georgia,serif" font-size="9" fill="#FAC775" text-anchor="middle" font-style="italic">F</text></svg>`,
    hubDescription: "Type a function and get its antiderivative, the indefinite integral, with the rules that were used and a check by differentiation. It handles polynomials, powers and roots, 1/x, exponentials, sines, cosines and logarithms of a linear expression; the answer is drawn beside the function.",
    category: 'Integrals',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function AntiderivativeCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell task="antiderivative" initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Antiderivative Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell task="antiderivative" initial={{"f": "x^3 - 3x"}} height={600} />
    </CalculatorPage>
  )
}
