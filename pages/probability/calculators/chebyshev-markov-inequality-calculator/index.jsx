import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "chebyshev's inequality calculator",
    "markov's inequality calculator",
    "chebyshev theorem calculator",
    "chebyshev bound calculator",
    "probability bound calculator",
    "k standard deviations calculator",
    "at least 1 - 1/k^2",
    "markov bound",
  ]

  const size = { width: 440, height: 300, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const bar = (x, h) => ({ type: 'segment', x, y: 0, x2: x, y2: h, color: BLUE, width: 7 })
  const vline = (x, color, label, dashed = false) => ({ type: 'vline', x, color, width: dashed ? 1.25 : 2, ...(dashed ? { dashed: true } : {}), ...(label ? { label } : {}) })
  const band = (from, to) => ({ type: 'xBand', from, to, color: BLUE, opacity: 0.1 })
  const draw = (expressions, v, annotations) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    cheb: draw([{ text: 'y = e^(-x^2/2)/sqrt(2*pi)', color: BLUE }], { cx: 0, cy: 0.17, ux: 0.02, uy: 0.0018 }, [band(-2, 2), vline(0, AMBER, 'μ'), vline(-2, NAVY, 'μ − 2σ', true), vline(2, NAVY, 'μ + 2σ', true)]),
    markov: draw([{ text: 'y = e^(-x/2)/2 {x >= 0}', color: BLUE }], { cx: 4, cy: 0.21, ux: 0.022, uy: 0.0022 }, [vline(2, AMBER, 'μ'), vline(6, NAVY, 't = 3μ', true)]),
  }

  const instructions = [
    'Choose **Chebyshev\'s inequality** or **Markov\'s inequality** with the two buttons. [Learn more about the two bounds](!#chebyshevs-inequality)',
    'For Chebyshev, type the **mean μ**, the **standard deviation σ** and the **number of deviations k**.',
    'For Markov, type the **mean μ** and the **threshold t**. The variable must be one that is never negative.',
    'Read the bound as a probability and as a percentage. [Learn more about reading the answer](!#reading-the-answer)',
    'The curve on the picture is only an example of a distribution with your numbers; the bound holds for every such distribution.',
    '**How it was found** shows the calculation.',
  ]

  const initial = {"a": 50, "b": 5, "k": 2, "x0": 150}
  const demos = {
    cheb: {
      title: "Chebyshev's inequality",
      initial,
      script: [
        {"say": "μ = 50, σ = 5, k = 2\nBetween 40 and 60:\nat least 75% of the probability."},
        {"set": "input[aria-label=\"Number of deviations k\"]", "value": "2"},
        {"wait": 3600},
        {"say": "TYPE k = 3\nBetween 35 and 65:\nat least 1 − 1/9 ≈ 88.89%."},
        {"set": "input[aria-label=\"Number of deviations k\"]", "value": "3"},
        {"wait": 3600},
        {"say": "TYPE k = 1\nOne deviation: the bound is 1,\nso it says nothing."},
        {"set": "input[aria-label=\"Number of deviations k\"]", "value": "1"},
        {"wait": 3600},
      ],
    },
    markov: {
      title: "Markov's inequality",
      initial,
      script: [
        {"say": "TAP Markov's inequality\nMean 50, threshold 150:\nat most 50/150 = 33.33% lies above."},
        {"click": "button[role=\"tab\"]:nth-of-type(2)"},
        {"wait": 3800},
        {"say": "TYPE t = 500\nTen times the mean:\nat most 10%."},
        {"set": "input[aria-label=\"Threshold t\"]", "value": "500"},
        {"wait": 3600},
        {"say": "TYPE t = 25\nBelow the mean the ratio is 2:\nno information."},
        {"set": "input[aria-label=\"Threshold t\"]", "value": "25"},
        {"wait": 3600},
      ],
    },
  }

  const sectionsContent = [
    { id: "chebyshevs-inequality", title: "Chebyshev's inequality", demo: "cheb", picture: "cheb", caption: 'Within $k = 2$ standard deviations of the mean lies at least $75\\%$ of any distribution.',
      content: `For **any** random variable with mean $\\mu$ and standard deviation $\\sigma$, and any $k > 0$:

$$P\\big(|X - \\mu| \\ge k\\sigma\\big) \\le \\dfrac{1}{k^2}$$

Equivalently, at least $1 - \\dfrac{1}{k^2}$ of the probability lies within $k$ standard deviations of the mean:

- $k = 2$: at least $75\\%$;
- $k = 3$: at least $88.89\\%$;
- $k = 4$: at least $93.75\\%$.

Nothing about the shape of the distribution is needed.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `For Chebyshev:

- **Outside the interval, at most** is the bound $\\dfrac{1}{k^2}$.
- **Inside the interval, at least** is $1 - \\dfrac{1}{k^2}$, with the interval written out.
- **The interval** is $\\mu \\pm k\\sigma$.

For Markov:

- **Upper bound** is $\\dfrac{\\mu}{t}$, the most that can lie at or above the threshold.
- **The other side** is the least that must lie below it.
- **Threshold in means** says how many times the mean the threshold is.

A bound of $1$ (or $100\\%$) means the inequality gives no information for those numbers.` },
    { id: "markovs-inequality", title: "Markov's inequality", demo: "markov", picture: "markov", caption: 'With mean $\\mu$, at most one third of the probability can lie beyond $3\\mu$.',
      content: `For a random variable that is **never negative**, with mean $\\mu$, and any $t > 0$:

$$P(X \\ge t) \\le \\dfrac{\\mu}{t}$$

Only the mean is used. The idea: if too much probability sat at or above $t$, those values alone would force the mean above $\\mu$.

In terms of the mean: at most $\\dfrac{1}{c}$ of the probability can lie at or above $c$ times the mean. No more than half of a non-negative quantity can be at least twice its average.` },
    { id: "how-the-two-are-related", title: "How the two are related", demo: null, picture: null, caption: null,
      content: `Chebyshev's inequality is Markov's inequality applied to the squared distance from the mean. The variable $(X - \\mu)^2$ is never negative and its mean is the variance $\\sigma^2$, so

$$P\\big((X - \\mu)^2 \\ge k^2\\sigma^2\\big) \\le \\dfrac{\\sigma^2}{k^2\\sigma^2} = \\dfrac{1}{k^2}$$

Knowing the variance as well as the mean is more information, so Chebyshev's bound is the sharper of the two.` },
    { id: "how-tight-are-the-bounds", title: "How tight the bounds are", demo: null, picture: null, caption: null,
      content: `Both bounds hold for every distribution, so they have to allow for the worst one. For a particular distribution the true probability is usually much smaller.

For a normal distribution about $95.4\\%$ lies within $2$ standard deviations, while Chebyshev only promises $75\\%$. The bounds are for when the distribution is unknown, or when a guarantee is needed that does not depend on it.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Reading the bound as the probability.** It is a ceiling (or a floor), not the value.
- **Using Markov for a variable that can be negative.** The inequality needs $X \\ge 0$.
- **Using Chebyshev with $k \\le 1$.** The bound is then $1$ or more and says nothing.
- **Putting the variance in place of the standard deviation.** $k$ counts standard deviations.
- **Mixing up inside and outside.** $\\dfrac{1}{k^2}$ bounds the outside; $1 - \\dfrac{1}{k^2}$ the inside.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see each bound against real distributions, open the visual tools for [Markov's inequality](!/probability/visual-tools/inequalities/markov) and [Chebyshev's inequality](!/probability/visual-tools/inequalities/chebyshev). The theory is in the lessons on the [Markov](!/probability/inequalities/markov) and [Chebyshev](!/probability/inequalities/chebyshev) inequalities.

The mean and the standard deviation themselves come from the [Variance Calculator](!/probability/calculators/variance-calculator) and the [Expected Value Calculator](!/probability/calculators/expected-value). Exact probabilities for a normal or exponential distribution: the [Continuous Distributions Calculator](!/probability/calculators/continuous-distributions).` },
  ]

  const seoData = {
    title: "Chebyshev and Markov Inequality Calculator with Steps | Learn Math Class",
    description: "Bound a probability from the mean alone (Markov) or from the mean and standard deviation (Chebyshev). The interval, both bounds as percentages, each step and a picture.",
    keywords: keyWords.join(', '),
    url: '/probability/calculators/chebyshev-markov-inequality-calculator',
    name: "Chebyshev and Markov Inequality Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M 8 60 C 24 60, 30 18, 40 18 C 50 18, 56 60, 72 60 L 72 64 L 8 64 Z" fill="#85B7EB" fill-opacity="0.12" stroke="none"/><path d="M 56 60 C 60 60, 66 60, 72 60 L 72 64 L 56 64 Z" fill="#FAC775" fill-opacity="0.7" stroke="none"/><path d="M 8 60 C 14 60, 20 60, 24 60 L 24 64 L 8 64 Z" fill="#FAC775" fill-opacity="0.7" stroke="none"/><line x1="8" y1="64" x2="74" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 8 60 C 24 60, 30 18, 40 18 C 50 18, 56 60, 72 60" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="24" y1="14" x2="24" y2="68" stroke="#FAC775" stroke-width="1.2" stroke-dasharray="2.5,2"/><line x1="56" y1="14" x2="56" y2="68" stroke="#FAC775" stroke-width="1.2" stroke-dasharray="2.5,2"/><text x="40" y="76" font-family="Georgia,serif" font-size="8" fill="#FAC775" text-anchor="middle">≤ 1/k²</text></svg>`,
    hubDescription: "Bound a probability without knowing the distribution. With Chebyshev's inequality, type the mean, the standard deviation and k to get the interval and the least probability inside it. With Markov's inequality, type the mean and a threshold to get the most probability above it. Each step is shown with a picture.",
    category: 'Inequalities',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function ChebyshevMarkovInequalityCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['chebyshev', 'markov']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Chebyshev and Markov Inequality Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['chebyshev', 'markov']} initial={{"a": 50, "b": 5, "k": 2, "x0": 150}} height={600} />
    </CalculatorPage>
  )
}
