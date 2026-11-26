import '@/pages/pages.css'
import CalculatorPage from '@/app/components/graph-studio/pages/CalculatorPage.jsx'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { CalculatorGraphShell } from '@/app/components/graph-studio'
import { GraphPicture } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'


export async function getStaticProps() {

  const keyWords = [
    "variance calculator",
    "standard deviation calculator",
    "sample variance calculator",
    "population variance calculator",
    "variance of a random variable calculator",
    "variance of a probability distribution",
    "variance with steps",
    "discrete random variable variance",
  ]

  const size = { width: 440, height: 300, narrowWidth: 0 }
  const AMBER = '#B45309', NAVY = '#06357A', BLUE = '#2563EB', GRAY = '#94a3b8'
  const bar = (x, h) => ({ type: 'segment', x, y: 0, x2: x, y2: h, color: BLUE, width: 7 })
  const vline = (x, color, label, dashed = false) => ({ type: 'vline', x, color, width: dashed ? 1.25 : 2, ...(dashed ? { dashed: true } : {}), ...(label ? { label } : {}) })
  const band = (from, to) => ({ type: 'xBand', from, to, color: BLUE, opacity: 0.1 })
  const draw = (expressions, v, annotations) => scenePicture({ expressions, view: v }, { ...size, annotations })
  const pictures = {
    narrow: draw([], { cx: 5, cy: 1.3, ux: 0.0125, uy: 0.012 }, [band(4.18, 5.82), bar(4, 1), bar(5, 3), bar(6, 1), vline(5, AMBER, 'mean 5')]),
    wide: draw([], { cx: 5, cy: 1.3, ux: 0.0125, uy: 0.012 }, [band(2.17, 7.83), bar(1, 1), bar(3, 1), bar(5, 1), bar(7, 1), bar(9, 1), vline(5, AMBER, 'mean 5')]),
  }

  const instructions = [
    'Choose **A set of data** or **A probability distribution** with the two buttons. [Learn more about the two cases](!#variance-of-a-data-set)',
    'For data, type the numbers in the box $x =$, separated by commas: 2, 4, 4, 5, 7, 9.',
    'For a distribution, type the values in $x =$ and their probabilities in $p =$, in the same order. Probabilities may be decimals or fractions such as 1/6, and must add up to 1.',
    'Read the mean, the variance and the standard deviation. [Learn more about reading the answer](!#reading-the-answer)',
    'On the chart the amber line is the mean and the shaded band reaches one standard deviation each way.',
    '**How it was found** shows every step.',
  ]

  const initial = {"f": "2, 4, 4, 5, 7, 9", "g": "0.1, 0.2, 0.2, 0.2, 0.2, 0.1"}
  const demos = {
    data: {
      title: "Variance of a data set",
      initial,
      script: [
        {"say": "DATA 2, 4, 4, 5, 7, 9\nMean 5.1667. Sum of squared\ndeviations 30.8333."},
        {"set": "input[aria-label=\"The data\"]", "value": "2, 4, 4, 5, 7, 9"},
        {"wait": 3600},
        {"say": "TYPE 4, 5, 5, 5, 6\nThe same centre, packed closer:\nthe variance drops to 0.4."},
        {"set": "input[aria-label=\"The data\"]", "value": "4, 5, 5, 5, 6"},
        {"wait": 3600},
        {"say": "TYPE 1, 3, 5, 7, 9\nSpread out evenly:\npopulation variance 8."},
        {"set": "input[aria-label=\"The data\"]", "value": "1, 3, 5, 7, 9"},
        {"wait": 3600},
      ],
    },
    dist: {
      title: "Variance of a probability distribution",
      initial,
      script: [
        {"say": "TAP A probability distribution\nValues with probabilities:\nE[X], then E[X²] − (E[X])²."},
        {"click": "button[role=\"tab\"]:nth-of-type(2)"},
        {"wait": 3600},
        {"say": "TYPE x = 0, 1, 2 and p = 0.25, 0.5, 0.25\nTwo coin tosses: mean 1,\nvariance 0.5."},
        {"set": "input[aria-label=\"The values\"]", "value": "0, 1, 2"},
        {"set": "input[aria-label=\"The probabilities\"]", "value": "0.25, 0.5, 0.25"},
        {"wait": 3800},
        {"say": "TYPE a fair die\nx = 1 to 6, each with 1/6:\nmean 3.5, variance 2.9167."},
        {"set": "input[aria-label=\"The values\"]", "value": "1, 2, 3, 4, 5, 6"},
        {"set": "input[aria-label=\"The probabilities\"]", "value": "1/6, 1/6, 1/6, 1/6, 1/6, 1/6"},
        {"wait": 3800},
      ],
    },
  }

  const sectionsContent = [
    { id: "variance-of-a-data-set", title: "Variance of a data set", demo: "data", picture: null, caption: null,
      content: `Choose **A set of data** and type the numbers. The calculator finds the mean, then measures how far the numbers lie from it:

$$\\sigma^2 = \\dfrac{\\sum (x - \\bar{x})^2}{n} \\qquad s^2 = \\dfrac{\\sum (x - \\bar{x})^2}{n - 1}$$

The first is the **population variance**, the second the **sample variance**. Both are given, because which one you need depends on where the numbers come from.` },
    { id: "reading-the-answer", title: "Reading the answer", demo: null, picture: null, caption: null,
      content: `For data:

- **Mean** is the sum divided by the count.
- **Population variance** $\\sigma^2$ divides the sum of squared deviations by $n$.
- **Sample variance** $s^2$ divides it by $n - 1$.
- **Standard deviations** are the square roots of the two.

For a distribution:

- **Expected value** is $E[X]$, the mean of the variable.
- **Expected square** is $E[X^2]$.
- **Variance** is $E[X^2] - (E[X])^2$ and **Standard deviation** its square root.
- **Check** confirms that the probabilities add up to $1$.` },
    { id: "what-variance-measures", title: "What variance measures", demo: null, picture: "narrow", caption: 'Numbers close to the mean: a small variance.',
      content: `Variance is the average squared distance from the mean. It is $0$ when all the numbers are equal and grows as they spread out.

The distances are squared so that deviations below the mean do not cancel those above it, and so that far-off values count more than near ones. The price is that variance is in squared units; the **standard deviation**, its square root, is back in the units of the data.` },
    { id: "population-or-sample", title: "Population or sample", demo: null, picture: "wide", caption: 'The same mean, numbers spread wide: a large variance.',
      content: `- If the numbers are **every member** of the group you care about, use the population variance and divide by $n$.
- If they are a **sample** taken to learn about a larger group, use the sample variance and divide by $n - 1$.

A sample tends to sit closer to its own mean than to the true mean of the population, so dividing by $n$ would give too small a value on average. Dividing by $n - 1$ corrects for this. With many numbers the two results are almost the same.` },
    { id: "variance-of-a-probability-distribution", title: "Variance of a probability distribution", demo: "dist", picture: null, caption: null,
      content: `Choose **A probability distribution** and type the values of a random variable with their probabilities. Now the average is weighted by probability:

$$E[X] = \\sum x\\,p(x) \\qquad \\operatorname{Var}(X) = \\sum (x - \\mu)^2 p(x) = E[X^2] - (E[X])^2$$

The second form is quicker by hand: work out $E[X]$ and $E[X^2]$, then subtract the square of the first from the second.

For a fair die, $E[X] = 3.5$ and $E[X^2] = \\dfrac{91}{6}$, so the variance is $\\dfrac{91}{6} - 3.5^2 = \\dfrac{35}{12} \\approx 2.9167$.` },
    { id: "common-mistakes", title: "Common mistakes", demo: null, picture: null, caption: null,
      content: `- **Forgetting to square.** The plain deviations always add up to $0$.
- **Dividing by $n$ for a sample**, or by $n - 1$ for a whole population.
- **Reporting the variance as the spread.** It is in squared units; the standard deviation is the one to compare with the data.
- **Writing $E[X^2]$ as $(E[X])^2$.** They differ, and their difference is the variance.
- **Probabilities that do not add up to 1.** Then the list is not a distribution.` },
    { id: "related-tools", title: "Related tools and lessons", demo: null, picture: null, caption: null,
      content: `To see variance change as a distribution is reshaped, open the [Variance](!/probability/visual-tools/variance) visual tool. The theory is in the lessons on [variance](!/probability/variance) and [expected value](!/probability/expected-value).

The mean alone, for data and for the standard distributions: the [Expected Value Calculator](!/probability/calculators/expected-value). How much of a distribution can lie far from the mean, given only its variance: the [Chebyshev and Markov Inequality Calculator](!/probability/calculators/chebyshev-markov-inequality-calculator).` },
  ]

  const seoData = {
    title: "Variance Calculator | Data Set or Probability Distribution, with Steps | Learn Math Class",
    description: "Find the variance and standard deviation of a data set (population and sample) or of a discrete probability distribution, with every step and a chart of the spread.",
    keywords: keyWords.join(', '),
    url: '/probability/calculators/variance-calculator',
    name: "Variance Calculator",
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="12" width="28" height="52" fill="#85B7EB" fill-opacity="0.18"/><line x1="8" y1="64" x2="74" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><line x1="16" y1="64" x2="16" y2="54" stroke="#85B7EB" stroke-width="4"/><line x1="26" y1="64" x2="26" y2="42" stroke="#85B7EB" stroke-width="4"/><line x1="36" y1="64" x2="36" y2="24" stroke="#85B7EB" stroke-width="4"/><line x1="46" y1="64" x2="46" y2="30" stroke="#85B7EB" stroke-width="4"/><line x1="56" y1="64" x2="56" y2="46" stroke="#85B7EB" stroke-width="4"/><line x1="66" y1="64" x2="66" y2="56" stroke="#85B7EB" stroke-width="4"/><line x1="40" y1="10" x2="40" y2="68" stroke="#FAC775" stroke-width="1.6"/><line x1="26" y1="10" x2="26" y2="68" stroke="#C0DD97" stroke-width="1" stroke-dasharray="2.5,2"/><line x1="54" y1="10" x2="54" y2="68" stroke="#C0DD97" stroke-width="1" stroke-dasharray="2.5,2"/><text x="47" y="14" font-family="Georgia,serif" font-size="9" fill="#C0DD97" text-anchor="middle" font-style="italic">σ</text></svg>`,
    hubDescription: "Type a list of numbers and get the mean, the population and sample variance and both standard deviations, with every step. Or type the values of a random variable with their probabilities and get the expected value, the variance and the standard deviation. The spread is drawn around the mean.",
    category: 'Expected Value & Variance',
    subCategory: '',
  }

  return { props: { seoData, instructions, sectionsContent, pictures, demos } }
}


export default function VarianceCalculatorPage({ seoData, instructions, sectionsContent, pictures, demos }) {
  const demo = id => (
    <ToolDemoPlayer key={'d-' + id} script={demos[id].script} title={demos[id].title} label={`Demo: ${demos[id].title}`}>
      <CalculatorGraphShell tasks={['datavariance', 'distvariance']} initial={demos[id].initial} input="text" height={460} />
    </ToolDemoPlayer>
  )
  const sections = sectionsContent.map(s => ({
    id: s.id, title: s.title, link: '',
    content: [...(s.demo ? [demo(s.demo)] : []), s.content, ...(s.picture ? [<GraphPicture key={'p-' + s.picture} picture={pictures[s.picture]} caption={s.caption} />] : [])],
  }))
  return (
    <CalculatorPage seoData={seoData} title="Variance Calculator" instructions={instructions} sections={sections}>
      <CalculatorGraphShell tasks={['datavariance', 'distvariance']} initial={{"f": "2, 4, 4, 5, 7, 9", "g": "0.1, 0.2, 0.2, 0.2, 0.2, 0.1"}} height={600} />
    </CalculatorPage>
  )
}
