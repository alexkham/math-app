

// tables-optimized: v4 | 2026-05-23 | 1 table (obj16 summary capstone)


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../../pages/pages.css'
import Head from 'next/head'
import { processContent } from '@/app/utils/contentProcessor'
import BinomialDistribution from '@/app/components/visualizations/probability/discrete-distribution/BinomialDistributionPMF'
import BinomialDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/BinomialDistributionCDF'
import BinomialCalculator from '@/app/components/calculators/probability/distributions/BinomialDistributionCalculator'
import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import discreteCdfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/CDFs/discreteCdfDiagrams'
import coinSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/coinSampleSpaceDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probDistNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-distributions'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Related Distributions 2026-11-15: section text written and its map added.
const cm_binomialRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    special: { label: 'special case', color: '#06357A', dash: '' },
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
    link: { label: 'same trials', color: '#64748b', dash: '' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 150,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    bands: [{ from: 0, to: 2, label: 'Discrete', color: '#f1f5f9' }, { from: 2, to: 3, label: 'Continuous', color: '#eff6ff' }],
    nodes: [
      { id: 'bern', name: 'Bernoulli', x: 0, y: 0.2, href: '/probability/distributions/discrete#bernoulli', text: 'One trial that gives $1$ with probability $p$ and $0$ otherwise.' },
      { id: 'hyp', name: 'Hypergeometric', x: 0, y: 1, href: '/probability/distributions/discrete/hypergeometric', text: 'The number of successes in $n$ draws made without putting items back.' },
      { id: 'nb', name: 'Negative binomial', x: 0, y: 1.8, href: '/probability/distributions/discrete/negative-binomial', text: 'The number of trials needed to reach the $r$-th success.' },
      { id: 'poi', name: 'Poisson', x: 1, y: 0, href: '/probability/distributions/discrete/poisson', text: 'The number of events in a window, at an average rate $\\lambda$.' },
      { id: 'bin', name: 'Binomial', x: 1, y: 1, text: 'The number of successes in $n$ independent trials. Independent counts with the same $p$ add up to another binomial.' },
      { id: 'geo', name: 'Geometric', x: 1, y: 2, href: '/probability/distributions/discrete/geometric', text: 'The number of trials needed to reach the first success.' },
      { id: 'norm', name: 'Normal', x: 2, y: 1, href: '/probability/distributions/continuous/normal', text: 'The bell curve with the same mean $np$ and variance $np(1-p)$.' },
    ],
    edges: [
      { from: 'bern', to: 'bin', kind: 'special', label: '$n = 1$', text: 'the Bernoulli is the binomial with $n = 1$; a binomial count is the sum of $n$ independent Bernoulli variables' },
      { from: 'hyp', to: 'bin', kind: 'limit', label: '$N$ large', text: 'when the population $N$ is much larger than the sample $n$, the hypergeometric comes close to the binomial with $p = \\frac{K}{N}$' },
      { from: 'bin', to: 'poi', kind: 'limit', label: '$np = \\lambda$', text: 'as $n$ grows and $p$ shrinks with $np = \\lambda$ fixed, the binomial approaches the Poisson' },
      { from: 'bin', to: 'norm', kind: 'limit', label: '$n$ large', text: '$\\operatorname{Bin}(n, p)$ is close to $N(np,\\ np(1-p))$ when $np$ and $n(1-p)$ are both at least $10$' },
      { from: 'nb', to: 'bin', kind: 'link', label: 'same trials', text: 'the $r$-th success arrives by trial $n$ exactly when the first $n$ trials hold at least $r$ successes' },
      { from: 'geo', to: 'nb', kind: 'special', label: '$r = 1$', text: 'the geometric is the negative binomial with $r = 1$' },
    ],
  },
};
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a binomial probability", href: "/probability/distributions/methods/binomial-probability", desc: "Count successes in $n$ independent trials: name $n$, $p$ and the values of $k$, then add PMF terms or use the complement.", level: "composite", here: "#4" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Choose the right probability distribution", href: "/probability/distributions/methods/which-distribution", desc: "A decision tree: equally likely values, then counted or measured, then what produces the count or the measurement.", level: "strategy" },
    ] },
  ],
  hub: { href: "/probability/distributions/methods", label: "All distribution methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete/binomial')

  const keyWords = [
    'binomial distribution',
    'binomial distribution formula',
    'binomial probability',
    'binomial PMF',
    'binomial CDF',
    'n choose k probability',
    'Bernoulli trials',
    'binomial mean variance',
    'binomial distribution calculator',
    'discrete probability distribution',
    'success failure trials',
    'binomial coefficient',
    'fixed number of trials',
    'binomial distribution examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // obj16 — summary capstone: Binomial at a Glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Formula / statement</th>
      <th style="${tableHeaders.summary}">Note / example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parameters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (number of trials, positive integer); p ∈ [0, 1] (success probability per trial)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trials are independent; p is constant across trials</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k ∈ {0, 1, 2, ..., n}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite — exactly n + 1 possible success counts</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = C(n, k) · p<sup>k</sup> · (1 − p)<sup>n − k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ways to arrange k successes × probability of one such sequence; sums to 1 by the binomial theorem</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(k) = ∑<sub>i = 0</sub><sup>k</sup> C(n, i) · p<sup>i</sup> · (1 − p)<sup>n − i</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step function on integers; no simple closed form</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = n · p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum of n Bernoulli means by linearity</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = n · p · (1 − p); σ = √(n · p · (1 − p))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">maximized at p = 0.5; shrinks as p approaches 0 or 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = ⌊(n + 1) p⌋ (or two adjacent modes when (n + 1) p is an integer); median within 1 of np</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">symmetric when p = 0.5: mode = median = mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Special case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Bin(1, p) = Bernoulli(p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 1 reduces to a single Bernoulli trial</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Poisson approximation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Bin(n, p) ≈ <a href="/probability/distributions/discrete/poisson" style="${linkStyle}">Poisson</a>(np) when n is large and p is small</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">law of rare events; rule of thumb n &gt; 20, p &lt; 0.05</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">flipping a fair coin 10 times: n = 10, p = 0.5</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 5, Var(X) = 2.5, σ ≈ 1.58</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // binomial distribution") — template G, exclusion. Running instance: four
    // repeated experiments, only one of which gives a binomial count. Old obj1
    // text is kept in sectionsContent.obj1, unused; its three passages, the
    // example, the two link chips and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciCountsTable = ciTableOpen(['what is counted', 'trials fixed?', 'same p?', 'independent?', 'binomial?']) +
      ciRow(['heads in 10 coin flips', 'yes', 'yes', 'yes', 'yes'], { color: '#2563EB', cols: [4] }) +
      ciRow(['hearts in 5 cards dealt without replacement', 'yes', 'no', 'no', 'no'], { shade: true, color: '#a4243b', cols: [2, 3] }) +
      ciRow(['flips until the first head', 'no', 'yes', 'yes', 'no'], { color: '#a4243b', cols: [1] }) +
      ciRow(['baskets in 20 shots by a tiring player', 'yes', 'no', 'yes', 'no'], { shade: true, last: true, color: '#a4243b', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Binomial Distribution](!/probability/definitions#binomial_distribution) — counts successes in $n$ independent Bernoulli trials
- [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — the single trial underlying each binomial count
- [Bernoulli Distribution](!/probability/definitions#bernoulli_distribution) — the $n=1$ special case of the binomial
- [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — the repeated structure of the binomial
- [Moment Generating Function](!/probability/definitions#moment_generating_function) — $M_X(t) = E[e^{tX}]$, encodes all moments
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = np$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = np(1-p)$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind binomial distribution`,
      content:`
      The binomial distribution models the number of successes obtained when the same experiment is repeated a fixed number of times under identical conditions. Each repetition — called a [Bernoulli trial](!/probability/distributions/discrete#bernoulli) — has only two outcomes (success or failure), and the probability of success remains constant across trials. Crucially, the trials are independent.

What distinguishes the binomial distribution is that the number of trials is fixed in advance, and the [random variable](!/probability/random-variables) counts how many successes occur, not when they occur. The order of outcomes does not matter, only the total count does. This makes the binomial distribution a natural model for controlled, repeatable processes.

The binomial distribution captures variability caused by chance alone when conditions are stable. It breaks down if probabilities change from trial to trial, if trials influence each other, or if the number of trials is not predetermined.
     
`,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Flipping a coin $10$ times and counting how many times it lands heads. Each flip is independent, the probability of heads stays the same, and the total number of flips is fixed before starting.]@
`,
  
  
    },
    obj2:{
      title:`Parameters`,
      content:`
      $n$ : fixed number of independent trials;

$p$ : probability of success in each trial;

This distribution models the number of successes when repeating the same binary experiment $n$ times under identical conditions. The two parameters fully describe the setup: 

$n$ gives the structure — how many attempts, and $p$ defines the behavior of each — what chance success has.

It's useful to compare with the negative binomial, where instead of fixing how many trials you run, you fix how many successes you want and ask: how many trials will it take? Both deal with repeated binary outcomes, but what's held constant — trials vs. successes — flips.
      `,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Support (Range)`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Probability Mass Function (PMF) and Support (Range)`,
      content:`
The **probability mass function (PMF)** of a **binomial distribution** is given by:

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

where $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ is the binomial coefficient.

 **Fixed Number of Trials**: The binomial distribution models the number of successes in $n$ independent trials, where each trial has only two possible outcomes: success or failure.

 **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values from $0$ to $n$ (inclusive).
  * These represent the possible number of successes: $0, 1, 2, \\ldots, n$.
  * The **support** is thus a finite set of $n+1$ non-negative integers.

 **Logic Behind the Formula**:
  * $\\binom{n}{k}$: The number of ways to choose $k$ successes from $n$ trials
  * $p^k$: The probability that $k$ given trials all succeed
  * $(1-p)^{n-k}$: The probability that the other $n-k$ trials all fail
  * The total probability sums to 1:
  
  $\\sum_{k=0}^{n} P(X = k) = \\sum_{k=0}^{n} \\binom{n}{k} p^k (1-p)^{n-k} = 1$
  
  * This follows from the binomial theorem: $(p + (1-p))^n = 1^n = 1$

      `,
      before:``,
      after:``,
      link:'',
  
    },
    
    obj5:{
  title:`Cumulative Distribution Function (CDF)`,
  content:`
The [cumulative distribution function (CDF)](!/probability/cdf) of a **binomial distribution** is given by:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\binom{n}{i} p^i (1-p)^{n-i}$$]@

Where:
$n$ = number of trials
$p$ = probability of success on each trial
$k$ = number of successes (where $0 \\leq k \\leq n$)
$\\binom{n}{i}$ = binomial coefficient "$n$ choose $i$"

### Intuition Behind the Formula

**Definition**: The [CDF](!/probability/cdf) gives the probability of observing $k$ or fewer successes in $n$ trials.

**Summation of Probabilities**: 
Since we want the probability of getting **at most** $k$ successes, we sum the individual probabilities from 0 successes up to $k$ successes:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\leq k) = P(X=0) + P(X=1) + P(X=2) + \\cdots + P(X=k)$$]@

**Discrete Nature**: Unlike continuous distributions, the binomial CDF is a step function that jumps at each integer value from 0 to $n$. Between integers, the CDF remains constant.

**Complementary Probabilities**: 
For calculations involving "more than $k$ successes," use:
@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X > k) = 1 - P(X \\leq k) = 1 - F_X(k)$$]@

For "at least $k$ successes":
@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\geq k) = 1 - P(X \\leq k-1) = 1 - F_X(k-1)$$]@

@academic[pitfall,aside:true,width:35%:Treating at least as more than
For $n = 5$, $p = 0.5$, writing $P(X \\geq 3) = 1 - F_X(3) = 1 - \\frac{26}{32} = \\frac{6}{32}$ drops the $10$ sequences with exactly $3$ successes. The right cut is $1 - F_X(2) = 1 - \\frac{16}{32} = \\frac{1}{2}$.
[Read more](!#pitfall-treating-at-least-as-more-than)]@

The two complement rules look almost the same, and the whole difference between them is one value of $k$. A binomial count takes only whole-number values, so the wording of a question decides exactly which counts are kept: "more than", "at least", "fewer than" and "at most" each draw the line at a different place. The complement is taken on the other side of that line, and the CDF is read at the last count that falls outside the event. For a continuous variable a single point carries no probability and this bookkeeping would not matter; for the binomial, each count carries its own share of the total.
  `,
  before:``,
  after:``,
  link:'',
},
   
   obj6: {
  title: `Expected Value (Mean)`,
  content: `
As explained in the [general case for calculating expected value](!/probability/expected-value#general), the expected value of a discrete random variable is computed as a weighted sum where each possible value is multiplied by its probability:

@academic[formula_callout:Expected Value (Discrete)
$$E[X] = \\sum_{x} x \\cdot P(X = x)$$
/probability/formulas#expected_value_discrete]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

For the **binomial distribution**, we apply this general formula to the specific probability mass function of this distribution.

### Formula`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$n$ = number of independent trials
$p$ = probability of success on each trial

### Derivation and Intuition

The binomial random variable $X$ can be expressed as the sum of $n$ independent Bernoulli random variables: $X = X_1 + X_2 + \\cdots + X_n$, where each $X_i$ represents the outcome of trial $i$ (1 for success, 0 for failure).

Each Bernoulli variable has expected value $E[X_i] = p$.

By the linearity of expectation:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = E[X_1 + X_2 + \\cdots + X_n] = E[X_1] + E[X_2] + \\cdots + E[X_n] = p + p + \\cdots + p = np$$]@
`,
     afterProof: `The result $E[X] = np$ captures a simple and intuitive fact: if you perform $n$ trials, each with probability $p$ of success, you expect on average to get $np$ successes. This is the most natural interpretation of "average number of successes."

### Example

Consider flipping a fair coin 10 times, where $n = 10$ and $p = 0.5$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = 10 \\times 0.5 = 5$$]@

@academic[pitfall,aside:true,width:35%:Expecting exactly np successes
Reading $E[X] = 5$ as the number of heads ten flips will give overstates it: $P(X = 5) = \\frac{252}{1024} \\approx 0.246$, so about three runs in four end with some other count.
[Read more](!#pitfall-expecting-exactly-np-successes)]@

The expected number of heads in 10 flips is 5, which aligns perfectly with our intuition about a fair coin.

The expected value describes the long run: if the ten flips were repeated many times, the count of heads would vary from one run to the next, and the average of those counts would settle near $5$. A single run of ten flips can end with any count from $0$ to $10$, and the PMF gives the chance of each.

To compute the expected value of a binomial distribution for your own parameters, step by step, use the [binomial expected value calculator](!/probability/calculators/expected-value/binomial).
  `,
  before: ``,
  after: ``,
  link: '',
},

obj7: {
  title: `Variance and Standard Deviation`,
  content: `
The [variance](!/probability/variance#calculate) of a discrete random variable measures how spread out the values are around the expected value. It is computed as:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\sum_{x} (x - \\mu)^2 P(X = x)$$]@

Or using the shortcut formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$]@

For the **binomial distribution**, we apply this formula to derive the variance.

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$n$ = number of independent trials
$p$ = probability of success on each trial
$(1-p) = q$ = probability of failure on each trial

### Derivation and Intuition

Since the binomial random variable can be expressed as the sum of $n$ independent Bernoulli variables: $X = X_1 + X_2 + \\cdots + X_n$, and for independent variables variances add:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathrm{Var}(X_1) + \\mathrm{Var}(X_2) + \\cdots + \\mathrm{Var}(X_n)$$]@

Each Bernoulli variable has variance $\\mathrm{Var}(X_i) = p(1-p)$.

Therefore:

@academic[formula_callout:Binomial Variance
$$\\mathrm{Var}(X) = np(1-p)$$
/probability/formulas#binomial_variance]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
  afterProof: `The result $\\mathrm{Var}(X) = np(1-p)$ shows that variance depends on both the number of trials and the probability structure.

@academic[fact,id:binomial-variance-max-half:Binomial spread is largest at p = 1/2
The variance seems to grow with $p$, like the mean $np$. $p(1 - p) = \\frac{1}{4} - \\left(p - \\frac{1}{2}\\right)^2$. A fair coin is the hardest to predict; as $p$ moves toward $0$ or $1$ the results become more certain and the variance shrinks.
---
builton: Binomial distribution | /probability/definitions#binomial_distribution
summary: $p(1 - p) \\leq \\frac{1}{4}$, equality at $p = \\frac{1}{2}$.]@

As $p$ approaches 0 or 1, variance decreases because outcomes become more predictable.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{np(1-p)}$$]@

### Example

Consider flipping a fair coin 100 times, where $n = 100$ and $p = 0.5$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = 100 \\times 0.5 \\times 0.5 = 25$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{25} = 5$$]@

The variance of 25 and standard deviation of 5 indicate that while we expect 50 heads on average, typical outcomes will deviate by about 5 heads in either direction.


Dividing the count by $n$ turns it into the proportion of successes, $\\frac{X}{n}$, whose standard deviation is $\\sqrt{\\frac{p(1-p)}{n}}$. This shrinks as the trials pile up: the count of heads strays further from $np$ in absolute terms, while the share of heads closes in on $p$. The same formula tells how many trials a given precision needs, since halving the spread of the proportion takes four times as many trials.

@academic[punchline:The count spreads only like $\\sqrt{n}$, so the proportion of successes tightens around $p$ as trials accumulate.]@
  `,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value of $k$ (number of successes) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

For the [binomial distribution](!/probability/distributions/discrete/binomial), the mode depends on $(n+1)p$:

**If** $(n+1)p$  **is an integer:**
The distribution has two modes: $(n+1)p - 1$ and $(n+1)p$

**If** $(n+1)p$ **is not an integer:**
The mode is $\\lfloor (n+1)p \\rfloor$ (the floor of $(n+1)p$)

@academic[formula_callout:Binomial Mode
$$\\text{Mode} = \\lfloor (n+1)p \\rfloor$$
/probability/formulas#binomial_mode]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Intuition:** The mode sits near the [expected value](!/probability/expected-value) $np$, representing the most likely number of successes. When $p = 0.5$, the distribution is symmetric and the mode equals the mean (for appropriate $n$). As $p$ moves toward 0 or 1, the mode shifts accordingly.

@academic[example:Example
For $n = 10$ and $p = 0.3$:
$(n+1)p = 11 \\times 0.3 = 3.3$

Mode = $\\lfloor 3.3 \\rfloor = 3$

Getting exactly 3 successes is more likely than any other outcome.]@

@academic[example:Example
For $n = 9$ and $p = 0.5$:
$(n+1)p = 10 \\times 0.5 = 5$ (integer)

Modes = 4 and 5 (both equally likely)]@


For a fair coin and an even number of flips $n$, the mode is $\\frac{n}{2}$: exactly half heads is the single most likely count. As $n$ grows, the mode stays in the middle of the PMF, but the bars spread over the $n + 1$ possible counts from $0$ to $n$, while the total height of all the bars is always $1$. What changes is how tall the tallest bar can remain.

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

For the [binomial distribution](!/probability/distributions/discrete/binomial), there is no simple closed-form expression for the median, but it can be found numerically by solving:

@academic[formula_callout:Mode and Median
$$\\sum_{k=0}^{m} \\binom{n}{k} p^k (1-p)^{n-k} \\geq 0.5$$]@

**Properties of the median:**
• The median is always within one unit of the mean $np$
• For symmetric cases ($p = 0.5$) with even $n$, median = mode = mean
• For skewed distributions, median lies between mean and mode

@academic[example:Example
For $n = 10$ and $p = 0.5$:
Mean = $10 \\times 0.5 = 5$

The median is also 5 (by symmetry)]@

@academic[example:Example
For $n = 10$ and $p = 0.3$:
Mean = $10 \\times 0.3 = 3$

The median is also 3 (close to the mean)]@

Unlike continuous distributions where finding the median requires integration, for discrete distributions like [binomial](!/probability/distributions/discrete/binomial), the median is found by summing probabilities until reaching 0.5.
 
`,
  before: ``,
  after: ``,
  link: '',
},
    obj9:{
      title:`Moment Generating Function`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Key Properties`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:`Applications and Examples`,
      content:`      
### Practical Example

Suppose you flip a fair coin $n = 5$ times, where the probability of heads (success) is $p = 0.5$. The probability of getting exactly $k = 3$ heads is:

$P(X = 3) = \\binom{5}{3} (0.5)^3 (0.5)^{5-3} = 10 \\cdot 0.125 \\cdot 0.25 = 0.3125$

@academic[pitfall,aside:true,width:35%:Dropping the binomial coefficient
Computing $P(X = 3)$ as $(0.5)^3 (0.5)^2 = 0.03125$ gives the chance of one sequence, such as HHHTT. There are $\\binom{5}{3} = 10$ such sequences, so $P(X = 3) = 0.3125$.
[Read more](!#pitfall-dropping-the-binomial-coefficient)]@

This means there's a 31.25% chance of getting exactly 3 heads in 5 coin flips.

The possible outcomes range from $k = 0$ (no heads) to $k = 5$ (all heads), with probabilities determined by the formula above.

Every bar of the PMF is computed with the same three-factor product, whatever the values of $n$, $p$ and $k$. The question fixes how many successes are wanted; the formula then has to account for all the orders in which those successes can appear among the trials, not just the order in which they happen to be written down.
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`Interactive Calculator`,
      content:`
      This interactive calculator computes probabilities for the binomial distribution, modeling the number of successes in a fixed number of independent trials. Enter your number of trials ($n$), success probability ($p$), and choose whether you want the full distribution or specific probabilities like $P(X=k)$, $P(X≤k)$, or $P(X≥k)$. The calculator instantly shows you the probability distribution, mean, variance, and standard deviation.
     
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj13:{
      title:`Special / Limiting Cases (optional)`,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },
    obj14:{
      title:`Related Distributions`,
      content:`
The binomial distribution sits at the centre of the discrete family. One relative is its building block, two are what it turns into as the number of trials grows, and the rest ask a different question about the same kind of trials.

### Bernoulli: a single trial

A [Bernoulli](!/probability/distributions/discrete#bernoulli) variable is one trial that gives $1$ with probability $p$ and $0$ otherwise, so it is the binomial with $n = 1$. In the other direction, a binomial count is the sum of $n$ independent Bernoulli variables with the same $p$. It follows that independent counts with the same $p$ add up to another binomial: if $X \\sim \\operatorname{Bin}(n_1, p)$ and $Y \\sim \\operatorname{Bin}(n_2, p)$ are independent, then`,
  contentAfterRule3: `
### Poisson: many trials, rare success

Let $n$ grow and $p$ shrink so that the mean $np$ stays at a fixed value $\\lambda$. The binomial probabilities then approach those of the [Poisson](!/probability/distributions/discrete/poisson) distribution:

@academic[formula_callout:Related Distributions
$$\\binom{n}{k} p^k (1-p)^{n-k} \\to \\frac{\\lambda^k e^{-\\lambda}}{k!} \\quad \\text{as } n \\to \\infty \\text{ with } np = \\lambda$$]@

With $n = 100$ and $p = 0.04$ the chance of no success is $0.96^{100} \\approx 0.0169$, and the Poisson value with $\\lambda = 4$ is $e^{-4} \\approx 0.0183$. The Poisson needs only the mean, which is why it replaces the binomial when $n$ is large and $p$ is small.

### Normal: many trials, fixed chance

Keep $p$ fixed and let $n$ grow. The count spreads out around $np$ and its bar chart takes the bell shape of the [normal](!/probability/distributions/continuous/normal) distribution with the same mean and variance:

@academic[formula_callout:Related Distributions
$$\\operatorname{Bin}(n, p) \\approx N(np,\\ np(1-p))$$]@

The fit is good when $np$ and $n(1-p)$ are both at least $10$. This is the [central limit theorem](!/probability/central-limit-theorem) applied to a sum of Bernoulli trials.

### Hypergeometric: the same count without replacement

Draw $n$ items from a population of $N$ that holds $K$ successes. If each item is put back before the next draw, the number of successes is binomial with $p = \\frac{K}{N}$. If items are not put back, it is [hypergeometric](!/probability/distributions/discrete/hypergeometric). When $N$ is much larger than $n$, removing a few items barely changes the mix, and the hypergeometric probabilities come close to the binomial ones.

### Geometric and negative binomial: the same trials, counted differently

The binomial fixes the number of trials and counts the successes. The [geometric](!/probability/distributions/discrete/geometric) distribution fixes one success and counts the trials needed to reach it, and the [negative binomial](!/probability/distributions/discrete/negative-binomial) does the same for $r$ successes. The two views answer one question in two ways, because the $r$-th success arrives by trial $n$ exactly when the first $n$ trials hold at least $r$ successes. For $Y \\sim \\operatorname{NegBin}(r, p)$ and $X \\sim \\operatorname{Bin}(n, p)$:

@academic[formula_callout:Related Distributions
$$P(Y \\leq n) = P(X \\geq r)$$]@

Of these, the Poisson and normal links are used most: the first handles rare events, the second handles large counts where the exact sum is long to compute.
`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    notation:{

      title:`Binomial Notation`,
      lead:`The binomial's marks are the [family-declaration convention](!/probability/distributions#notation) at its busiest: three spellings of the family name, a standing abbreviation for failure, and a pmf line that carries its own domain and its own parameter punctuation. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and the capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); the coefficient's spellings and its not-a-fraction stack from [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation); $E[X]$ and $\\operatorname{Var}(X)$ — here $np$ and $npq$, derived in **Expected Value** and **Variance** below — from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'family-spellings',
          tex:`$X \\sim \\operatorname{Bin}(n, p)$`,
          read:`X follows a binomial distribution with n trials and success probability p`,
          means:`Three spellings of one family name: $\\operatorname{Bin}(n,p)$ the standard abbreviation, $\\operatorname{Binomial}(n,p)$ written out when explicitness matters, and $B(n,p)$ — common in school and exam-board texts. The argument order is fixed: trials first, success probability second, and the naked family name denotes the distribution itself while $X \\sim$ attaches it to a variable.`,
          alsoWritten:`$\\operatorname{Bi}(n,p)$ in some older texts; the single-trial case drops to $\\operatorname{Bern}(p)$ — the Bernoulli member the **Expected Value** derivation below decomposes into.`,
          confusedWith:`The Beta function. Capital $B(a, b)$ already names Euler's Beta in the same probabilistic neighborhood — the letter alone cannot say which is meant, which is why $\\operatorname{Bin}$ is the safer spelling wherever both objects circulate.`,
        },
        {
          id:'q-abbreviation',
          tex:`$q = 1 - p$`,
          read:`q — the failure probability, one minus p`,
          means:`A standing abbreviation, not a new parameter: once $p$ is fixed, $q$ is determined, and the letter exists purely to compress formulas — the pmf's tail becomes $q^{n-k}$ and the variance reads $npq$ instead of $np(1-p)$.`,
          cases:`The convention travels with the whole trials family — [geometric](!/probability/distributions/discrete/geometric) and [negative binomial](!/probability/distributions/discrete/negative-binomial) formulas lean on the same $q$ — so a reader meeting $q$ cold should first look for the $p$ it silently complements.`,
          confusedWith:`A free parameter. Nothing is ever declared $\\operatorname{Bin}(n, p, q)$ — writing $q$ into a declaration double-counts one degree of freedom; $q$ appears only inside formulas, always on $p$'s leash.`,
        },
        {
          id:'pmf-line',
          tex:`$P(X{=}k) = \\binom{n}{k} p^k q^{n-k},\\ \\ k = 0, \\ldots, n$`,
          read:`the pmf — with its domain riding on the same line`,
          means:`The trailing clause $k = 0, \\ldots, n$ is part of the statement, not an afterthought: a pmf line carries its own support, and outside that list the probability is zero by convention. The three-factor logic is **Probability Mass Function** territory below; the coefficient's competing spellings belong to [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation).`,
          alsoWritten:`Statistics texts write $P(k;\\, n, p)$ — the semicolon fences the value off from the parameters: what stands left of it varies, what stands right of it is fixed by the model.`,
          confusedWith:`The comma's job. In $P(k; n, p)$ the semicolon separates a value from parameters; a comma in that position — $P(k, n, p)$ — would read as a [joint probability](!/probability/joint-probability#notation) of three random quantities, a completely different claim one keystroke away.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability/distributions`,
      parentLabel:`Probability Distributions`,
      before:``,
      after:``,
      link:'',

    },
  
    obj16:{
  
      title:`Binomial at a Glance`,
      content:`This summary gathers the binomial distribution on one card of ten rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the number of trials, the chance of success on each, and the counts that can occur. Then come the probability of an exact count, the running total up to a count, the mean, the variance with the standard deviation, and the mode and median. The last rows give the single-trial special case, the Poisson approximation for rare events and the fair-coin example.`,
      formulaSheetAfter: `Most binomial questions come down to two rows: an exact count uses the probability of one value, while at most, more than and at least use the running total or its complement. The mean and the variance then say where the count should land and how far it may stray.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj17:{
      title:`Common Pitfalls`,
      content:`Three mistakes account for most wrong answers in binomial problems. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip miscounts the successes. At least $k$ includes $k$ itself, so the complement uses $F(k - 1)$; the mean $np$ is a long-run average, not the count to expect, and it need not even be a possible count; and every arrangement of the $k$ successes is counted by $\\binom{n}{k}$. Adding the PMF values of the event, or checking that all the PMF values add up to $1$, catches each slip.`,
      link:'',
    },
    links:{
      decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
        `,
        example:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Binomial Distribution](!/probability/distributions/discrete/binomial#11) →@
            `,
            calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Open the Binomial Distribution Calculator and Visualizer](!/probability/visual-tools/distributions/binomial) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Discrete Distributions Probability Calculators ](!/probability/calculators/discrete-distributions) →@
        `,
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
  
  }


  const introContent = {
  id: "intro",
  title: "Binomial Distribution: Repeated Trials with Fixed Count",
  content: `
  The binomial distribution arises from repeating the same Bernoulli experiment a fixed number of times under identical conditions. Each trial is independent, each has exactly two outcomes (success or failure), and the probability of success remains constant across trials. The experiment does not ask when success happens, but rather how many successes occur in the predetermined number of trials.
  `
}


 const binomialExplanations = {

  "How to use": "1. Select the probability type you want to calculate (all values or specific query)\n2. Enter n (number of trials) - must be a positive integer\n3. Enter p (probability of success) - must be between 0 and 1\n4. If using a specific query, enter k (target number of successes)\n5. Click Calculate to see results",
  
  "Parameters": "• n (number of trials): Total number of independent experiments you perform\n• p (success probability): The probability that a single trial results in success (between 0 and 1)\n• k (number of successes): The specific number of successful outcomes you're interested in",
  
  
  "Query types": "• P(X = k): Probability of exactly k successes\n• P(X < k): Probability of fewer than k successes\n• P(X ≤ k): Probability of k or fewer successes\n• P(X > k): Probability of more than k successes\n• P(X ≥ k): Probability of k or more successes",
  
  "Examples": "Coin flips: Flip a coin 10 times (n=10), with p=0.5 for heads. Find P(X=6) for exactly 6 heads.\n\nQuality control: Test 20 items (n=20), defect rate p=0.1. Find P(X≤2) for at most 2 defects.\n\nFree throws: Player takes 15 shots (n=15), makes 70% (p=0.7). Find P(X≥10) for at least 10 makes.",
  
  "Interpretation": "• Mean (μ): The expected number of successes - where the distribution centers\n• Variance (σ²): How spread out the results are - higher means more variability\n• Std Dev (σ): Average distance from the mean - easier to interpret than variance\n• Chart: Shows probability distribution - taller bars are more likely outcomes"
};

  // FAQ pass: all five originals named their own h2 — the experiment behind
  // the distribution, the PMF, Expected Value (Mean), Variance and Standard
  // Deviation, and Applications and Examples. Unlike a formula-library page,
  // this one gives the mean and the variance their own headings, so the
  // formula queries are case A here. Replaced with the notation section's
  // reading traps, which no heading covers.
  // FAQ pass 2026-10-31: kept the four notation questions. Added exactly half
  // heads getting rarer (fact box under Mode and Median) and
  // when the binomial is symmetric (figure card under Parameters and the CDF
  // explanation). No normal-approximation question: no heading here covers it.
  // Count spreading while the share settles is left to large-numbers-law.
  const faqQuestions = {
    obj1: {
      question: "What does q mean in binomial formulas?",
      answer: "q is shorthand for 1 − p, not a second parameter. Once p is fixed, q is determined; the letter exists only to compress formulas, turning the pmf's tail into q^(n−k) and the variance into npq. Nothing is ever declared Bin(n, p, q) — writing q into a declaration double-counts a single degree of freedom.",
      sectionId: "15"
    },
    obj2: {
      question: "Does B(n, p) mean the binomial or the Beta function?",
      answer: "It depends on the source, which is why B alone is risky. School and exam-board texts write B(n, p) for the binomial; elsewhere capital B(a, b) is Euler's Beta function, and both circulate in the same probabilistic neighborhood. Bin(n, p) is the unambiguous spelling, with Binomial(n, p) when explicitness matters more than brevity.",
      sectionId: "15"
    },
    obj3: {
      question: "What does the semicolon mean in P(k; n, p)?",
      answer: "It fences the value off from the parameters: what stands left of the semicolon varies, what stands right is fixed by the model. So P(k; n, p) is the probability of k successes given n trials and success probability p. A comma in that slot would read as a [joint probability](!/probability/joint-probability#notation) of three random quantities.",
      sectionId: "15"
    },
    obj4: {
      question: "Why does the pmf line include “k = 0, …, n”?",
      answer: "Because the support is part of the statement, not decoration. The clause declares exactly which values the variable can take; outside that list the probability is zero by convention. Dropping it leaves the formula looking as though it applies to any k, including negative values or values above n, where the model breaks down.",
      sectionId: "15"
    },
    obj5: {
      question: "Why does getting exactly half heads become less likely with more flips?",
      answer: "Because the probability spreads over more counts. Exactly $50$ heads in $100$ fair flips is still the single most likely count, yet it happens only about 8% of the time, and exactly $5{,}000$ heads in $10{,}000$ flips less than 1% of the time. The spread of the count grows like $\\sqrt{n}$, so the tallest bar shrinks like $\\frac{1}{\\sqrt{n}}$, even while the share of heads closes in on one half.",
      sectionId: "8"
    },
    obj6: {
      question: "When is the binomial distribution symmetric?",
      answer: "Only when $p = 0.5$, setting aside the trivial $p = 0$ and $p = 1$. With $p < 0.5$ the mass piles up on the low counts with a tail to the right; with $p > 0.5$ the picture is the mirror image, because counting failures instead of successes turns $\\operatorname{Bin}(n, p)$ into $\\operatorname{Bin}(n, 1 - p)$. For $n = 10$, $p = 0.2$ peaks at $2$ and $p = 0.8$ at $8$. The lean weakens as $n$ grows.",
      sectionId: "2"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Binomial Distribution",
      "description": "Learn the binomial distribution for counting successes in fixed trials. Understand PMF, CDF, mean np, variance np(1-p), and practical applications.",
      "url": "https://www.learnmathclass.com/probability/distributions/discrete/binomial",
      "inLanguage": "en-US",
      "learningResourceType": "Explanation",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Binomial Distribution"
      },
      "teaches": [
        "How the binomial distribution models repeated Bernoulli trials",
        "The probability mass function and binomial coefficient",
        "Calculating mean as np and variance as np(1-p)",
        "Using the cumulative distribution function",
        "Finding mode and median of binomial distributions",
        "Real-world applications of binomial probability"
      ],
      "keywords": keyWords.join(", "),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString()
    },

    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.learnmathclass.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Probability",
          "item": "https://www.learnmathclass.com/probability"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Distributions",
          "item": "https://www.learnmathclass.com/probability/distributions"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Discrete",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Binomial Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete/binomial"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const biC = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
  const biP = (n, p) => (k) => biC(n, Math.round(k)) * p ** Math.round(k) * (1 - p) ** (n - Math.round(k));
  const biZig = (n, p) => (x) => { const i = Math.min(Math.max(Math.floor(x), 0), n - 1); const f = biP(n, p); return f(i) + (f(i + 1) - f(i)) * (x - i); };
  const biDots = (n, p, color) => Array.from({ length: n + 1 }, (_, k) => ({ fn: () => biP(n, p)(k), from: k, to: k, ends: ['closed', 'closed'], color }));
  const biStems = Array.from({ length: 10 }, (_, k) => ({ from: 0, to: biP(9, 0.5)(k), color: k === 4 || k === 5 ? 'r' : 'f', dx: k / 10.5 * 388 }));
  const fpBinomShapes = { kind: 'pieces', svgTitle: 'Binomial PMFs with n = 10 and p = 0.2, 0.5, 0.8: the peak sits near np and the skew flips with p', xRange: [0, 10], yRange: [0, 0.42], xLetter: 'k',
    pieces: [
      { fn: biZig(10, 0.2), from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[0, 10]] }, ...biDots(10, 0.2, 'f'),
      { fn: biZig(10, 0.5), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0, 10]] }, ...biDots(10, 0.5, 'g'),
      { fn: biZig(10, 0.8), from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[0, 10]] }, ...biDots(10, 0.8, 'r'),
    ],
    notes: [{ x: 3.3, y: 0.41, text: 'p = 0.2: peak near 2, tail to the right', pos: 'e', color: 'f' }, { x: 3.3, y: 0.385, text: 'p = 0.5: symmetric about 5', pos: 'e', color: 'g' }, { x: 3.3, y: 0.36, text: 'p = 0.8: mirror image of p = 0.2', pos: 'e', color: 'r' }],
    caption: 'n fixes the range 0 to 10; p moves the peak to about np' };
  const fpTwoModes = { kind: 'pieces', svgTitle: 'Binomial PMF with n = 9, p = 0.5: k = 4 and k = 5 are equally likely, about 0.246 each, so there are two modes', xRange: [-0.5, 10], yRange: [0, 0.3], xLetter: 'k',
    pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }],
    yBars: biStems,
    notes: [{ x: 6.3, y: 0.27, text: '(n + 1)p = 5 is an integer:', pos: 'e', color: 'r' }, { x: 6.3, y: 0.25, text: 'modes 4 and 5, 0.246 each', pos: 'e', color: 'r' }],
    caption: 'n = 9, p = 0.5: two equal tallest bars, two modes' };
  const conceptIntroFigures = {
    countsTable: ciCountsTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: discretePmfDiagrams.binomial,
      caption: 'Binomial PMF, n = 10, p = 0.5',
      text: 'The bars run from 0 to 10 successes and peak at 5, the value of np; with p equal to one half the pattern is symmetric, and each height is the binomial coefficient times p to the k times (1 minus p) to the n minus k. Move p away from one half and watch the peak slide and the bars lean on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_5_1: demoUnitFrame({
      svg: discreteCdfDiagrams.binomial,
      caption: 'Binomial CDF, n = 10, p = 0.5',
      text: 'The staircase adds the PMF bars from the left: each step at k rises by P(X = k), so F(k) is the probability of at most k successes and reaches 1 at k equal to n. The steps are largest around the mean, where the PMF peaks. Read P(X &le; k) at any step on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    u_11_2: demoUnitFrame({
      svg: coinSampleSpaceDiagrams.none,
      caption: 'Three tosses: eight sequences grouped by number of heads',
      text: 'A run of coin flips is a binomial experiment: with three tosses the eight equally likely sequences group into one way to get 0 heads, three ways for 1, three for 2 and one for 3, which are the binomial coefficients. The probability of exactly two heads is 3 over 8. Select a number of heads and count the matching sequences on the',
      href: '/probability/visual-tools/coin-toss',
      linkText: 'coin toss sample space explorer',
    }),
    binomShapes: demoUnitFrame({
      svg: renderFunctionPlotV4(fpBinomShapes),
      caption: 'How p shapes a binomial with n = 10',
      text: 'Three binomial distributions with the same n = 10, so the same possible values 0 to 10, and different p. With p = 0.2 (blue) the probabilities pile up near 2 with a tail to the right; with p = 0.5 (navy) they are symmetric about 5; with p = 0.8 (amber) the picture is the mirror image of p = 0.2. In each case the peak sits near the mean np: n sets the range, p sets where the mass goes.',
    }),
    twoModes: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTwoModes),
      caption: 'A binomial with two modes',
      text: 'The section&#8217;s second example, n = 9 and p = 0.5. Here (n + 1)p = 5 is an integer, and the two amber bars at k = 4 and k = 5 have exactly the same height, about 0.246 each; no other value comes close. Both are modes. With n = 10 and p = 0.3, where (n + 1)p = 3.3 is not an integer, there would be a single tallest bar at 3.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-at-least-as-more-than', name: `Treating at least as more than`, errorAt: 1,
        what: `The question asks for at least $k$ successes, and the complement rule for more than $k$ is used, so the CDF is read at $k$ instead of at $k - 1$.`,
        wrong: [`For $n = 5$ and $p = 0.5$,`, `$$P(X \\geq 3) = 1 - F_X(3)$$
$$= 1 - \\frac{26}{32} = \\frac{6}{32}$$`],
        right: [`For $n = 5$ and $p = 0.5$,`, `At least $3$ means $3$, $4$ or $5$ successes, so the complement is at most $2$.`, `$$P(X \\geq 3) = 1 - F_X(2)$$
$$= 1 - \\frac{16}{32} = \\frac{1}{2}$$`],
        why: `The two rules $1 - F_X(k)$ and $1 - F_X(k-1)$ differ by a single symbol, and for continuous variables the difference between $>$ and $\\geq$ never matters, so the habit of ignoring it carries over.`,
        check: `Add the PMF values of the counts in the event. $P(X = 3) + P(X = 4) + P(X = 5) = \\frac{10 + 5 + 1}{32} = \\frac{1}{2}$.` },
      { id: 'expecting-exactly-np-successes', name: `Expecting exactly np successes`, errorAt: 0,
        what: `The mean $np$ is read as the number of successes the experiment will produce, or as a count that is very likely to come up.`,
        wrong: [`Ten flips of a fair coin have $E[X] = 10 \\times 0.5 = 5$, so ten flips give $5$ heads.`],
        right: [`$5$ is the most likely count, but it is far from certain.`, `$$P(X = 5) = \\binom{10}{5} (0.5)^{10}$$
$$= \\frac{252}{1024} \\approx 0.246$$`, `About three runs of ten flips in four end with some other count. The value $5$ is the long-run average of the counts over many runs.`],
        why: `In everyday language "expected" means "predicted", while in probability it means a weighted average of all the possible values.`,
        check: `Ask whether $np$ is a possible count at all. Five flips of a fair coin have $E[X] = 5 \\times 0.5 = 2.5$, a number of heads that can never occur.` },
      { id: 'dropping-the-binomial-coefficient', name: `Dropping the binomial coefficient`, errorAt: 0,
        what: `The probability of exactly $k$ successes is computed as $p^k (1-p)^{n-k}$ alone, without the factor $\\binom{n}{k}$.`,
        wrong: [`For $5$ fair coin flips,
$$P(X = 3) = (0.5)^3 (0.5)^2 = 0.03125$$`],
        right: [`$(0.5)^3 (0.5)^2$ is the probability of one particular sequence, such as HHHTT. The coefficient counts the $\\binom{5}{3} = 10$ sequences with three heads.`, `$$P(X = 3) = 10 \\times 0.03125$$
$$= 0.3125$$`],
        why: `The product of powers already looks like the probability of three successes and two failures, and counting the orders is a separate step that is easy to skip.`,
        check: `The PMF values must add up to $1$. Without the coefficients, the six values for $k = 0, 1, \\ldots, 5$ are all $(0.5)^5 = \\frac{1}{32}$, and they add up to only $\\frac{6}{32}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Aspect', kind: 'name' },
      { key: 'formula', label: 'Formula or statement', kind: 'formula' },
      { key: 'note', label: 'Note or example' },
    ],
    rows: [
      { name: 'Parameters', formula: '$n$, the number of trials (a positive integer); $p \\in [0, 1]$, the success probability per trial', note: 'trials are independent; $p$ is constant across trials',
        sub: 'The two numbers that fix the whole distribution, as [the parameters section](!#2) explains.' },
      { name: 'Support', formula: '$k \\in \\{0, 1, 2, \\ldots, n\\}$', note: 'finite: exactly $n + 1$ possible success counts',
        sub: 'The success counts that can occur, set out with [the PMF and its support](!#4).' },
      { name: 'PMF', formula: '$\\displaystyle P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\quad k = 0, 1, 2, \\ldots, n$', note: 'ways to arrange $k$ successes times the probability of one such sequence; sums to $1$ by the binomial theorem',
        sub: 'The probability of exactly $k$ successes, built factor by factor in [the PMF section](!#4).' },
      { name: 'CDF', formula: '$\\displaystyle F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\binom{n}{i} p^i (1-p)^{n-i}$', note: 'step function on integers; no simple closed form',
        sub: 'The probability of at most $k$ successes; [the CDF section](!#5) also turns it into more-than and at-least probabilities.' },
      { name: 'Expected value', formula: '$E[X] = np$', note: 'sum of $n$ Bernoulli means by linearity',
        sub: 'The long-run average number of successes, derived in [the expected value section](!#6).' },
      { name: 'Variance', formula: '$\\mathrm{Var}(X) = np(1-p)$; $\\sigma = \\sqrt{np(1-p)}$', note: 'largest at $p = 0.5$; shrinks as $p$ approaches $0$ or $1$',
        sub: 'How widely the count spreads around $np$, worked out in [variance and standard deviation](!#7).' },
      { name: 'Mode and median', formula: '$\\text{Mode} = \\lfloor (n+1)p \\rfloor$, or two adjacent modes when $(n + 1)p$ is an integer; the median lies within $1$ of $np$', note: 'symmetric when $p = 0.5$: mode, median and mean coincide',
        sub: 'The most likely count and the middle of the distribution, found in [mode and median](!#8).' },
      { name: 'Special case', formula: '$\\operatorname{Bin}(1, p) = \\operatorname{Bernoulli}(p)$', note: '$n = 1$ reduces to a single Bernoulli trial',
        sub: 'With one trial the binomial is the Bernoulli distribution, as [the key terms](!#0) point out.' },
      { name: 'Poisson approximation', formula: '$\\operatorname{Bin}(n, p) \\approx \\operatorname{Poisson}(np)$ when $n$ is large and $p$ is small', note: 'law of rare events; rule of thumb $n > 20$, $p < 0.05$',
        sub: 'Many trials with a small chance each give counts close to [the Poisson distribution](!/probability/distributions/discrete/poisson) with rate $np$.' },
      { name: 'Canonical example', formula: 'flipping a fair coin $10$ times: $n = 10$, $p = 0.5$', note: '$E[X] = 5$, $\\mathrm{Var}(X) = 2.5$, $\\sigma \\approx 1.58$',
        sub: 'The coin-flip setting the page keeps returning to; [the expected value section](!#6) works out its mean.' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the binomial mean" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = np$' },
    steps: [
      { math: '$E[X] = E[X_1 + X_2 + \\cdots + X_n]$', tag: 'decompose', why: '$X$ is the sum of $n$ independent Bernoulli variables, $X_i = 1$ for a success on trial $i$ and $0$ for a failure' },
      { math: '$= E[X_1] + E[X_2] + \\cdots + E[X_n]$', tag: 'key step', key: true, why: 'Linearity of expectation' },
      { math: '$= p + p + \\cdots + p$', tag: 'Bernoulli', why: 'Each Bernoulli variable has expected value $E[X_i] = p$' },
      { math: '$= np$', tag: 'count', why: '$n$ equal terms' },
    ],
    conclusion: { text: '$E[X] = np$' },
  };

  // ProofSteps 2026-11-08: "Deriving the binomial variance" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = np(1-p)$' },
    steps: [
      { math: '$X = X_1 + X_2 + \\cdots + X_n$', tag: 'decompose', why: 'The binomial variable is a sum of $n$ independent Bernoulli variables' },
      { math: '$\\mathrm{Var}(X) = \\mathrm{Var}(X_1) + \\mathrm{Var}(X_2) + \\cdots + \\mathrm{Var}(X_n)$', tag: 'key step', key: true, why: 'For independent variables, variances add' },
      { math: '$\\mathrm{Var}(X_i) = p(1-p)$', tag: 'Bernoulli', why: 'The variance of each Bernoulli variable' },
      { math: '$\\mathrm{Var}(X) = np(1-p)$', tag: 'count', why: '$n$ equal terms' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = np(1-p)$' },
  };

   return {
      props:{
        pageTheorems,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         binomialExplanations,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Binomial Distribution: PMF, Mean & Variance | Learn Math Class",
        description: "Learn the binomial distribution for counting successes in fixed trials. Understand PMF, CDF, mean np, variance np(1-p), and practical applications.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete/binomial",
        name: "Binomial Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function BinomialDistributionPage({ pageTheorems,  proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  binomialExplanations,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Four experiments each count successes. Which of the counts behaves like the number of heads in coin flips?`,
        content: [
          `Each one repeats a try whose result is yes or no, and counts the yeses.`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Only the coin flips meet every condition.`,
        content: [
          ciTable('countsTable'),
        ],
      },
      {
        id: 'fault',
        kind: 'instance',
        tone: 'break',
        lead: `Each failure breaks one condition: a changing p, trials that affect each other, or a number of trials not fixed in advance.`,
        content: [
          `Without replacement, the chance of a heart changes after every card. Flipping until the first head lets the coin decide how many trials there are. A tiring player's chance falls from shot to shot.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [binomial distribution](!/probability/definitions#binomial_distribution) gives the number of successes in $n$ independent trials, each with the same probability $p$ of success.`,
        formula: [
          `The binomial distribution models the number of successes obtained when the same experiment is repeated a fixed number of times under identical conditions. Each repetition — called a [Bernoulli trial](!/probability/distributions/discrete#bernoulli) — has only two outcomes (success or failure), and the probability of success remains constant across trials. Crucially, the trials are independent.`,
          sectionsContent.links.decide,
        ],
        footer: `So the number of heads in $10$ flips of a fair coin has a binomial distribution with $n = 10$ and $p = \\frac{1}{2}$.`,
      },
      {
        id: 'kind',
        lead: `A binomial count records how many successes occur, never when.`,
        content: [
          `What distinguishes the binomial distribution is that the number of trials is fixed in advance, and the [random variable](!/probability/random-variables) counts how many successes occur, not when they occur. The order of outcomes does not matter, only the total count does. This makes the binomial distribution a natural model for controlled, repeatable processes.`,
          sectionsContent.obj1.example,
          sectionsContent.links.example,
        ],
      },
      {
        id: 'caveat',
        lead: `The model breaks as soon as one condition fails.`,
        content: [
          `The binomial distribution captures variability caused by chance alone when conditions are stable. It breaks down if probabilities change from trial to trial, if trials influence each other, or if the number of trials is not predetermined.`,
          `@academic[punchline:The binomial needs all four: a fixed number of trials, two outcomes, a constant $p$ and independence.]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the parameters, the PMF and support, and the distribution's properties, examples and calculations.`,
      },
    ],
  }

  const genericSections=[
     {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
          sectionsContent.obj0.after,
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
     {
        id:'15',
        title:sectionsContent.notation.title,
        link:'',
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
            inherited={sectionsContent.notation.inherited}
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={probDistNotationSheet}
            current={'/probability/distributions/discrete/binomial'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
            <div key={'parameters-binomial'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
    {processContent( sectionsContent.obj2.content)}
</div>,
                  <div key={'unit-binomShapes'} dangerouslySetInnerHTML={{ __html: demoUnits.binomShapes }} />,
          `With n = 10 the mean np is 2, 5 and 8 for the three curves, right where they peak.`,
        
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
           <div key={'pmf-binomial'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
                  {processContent(sectionsContent.obj4.content)}
                  </div>,
                  <Theorem key={'thm-binomial-pmf'} id="binomial-pmf" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'binomial-pmf-visualization'} style={{transform:'scale(0.8)'}}>
                  <BinomialDistribution/>
                  </div>,
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `Summing these bars from the left gives the CDF.`,
          `@academic[punchline:Every binomial probability is the number of orders times the chance of one order.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a binomial probability](!/probability/distributions/methods/binomial-probability) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
           <div key={'binomial-cdf-visualization'} style={{transform:'scale(0.8)'}}>
                  
                  <BinomialDistributionCDF/>
                  </div>,
                  <div key={'unit-u_5_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_1 }} />,
          `The expected value comes from the same bars.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-binomial-mean'} id="binomial-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-binomial-mean-steps'}
            id="binomial-mean-steps"
            title="Deriving the binomial mean"
            source="/probability/distributions/discrete/binomial"
            related={false}
            before={"The linearity argument above, one equality at a time, each with the fact it uses."}
            after={"The gold step does the work: linearity turns one expectation of a sum into $n$ expectations of single trials, each equal to $p$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-binomial-variance'} id="binomial-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-binomial-variance-steps'}
            id="binomial-variance-steps"
            title="Deriving the binomial variance"
            source="/probability/distributions/discrete/binomial"
            related={false}
            before={"The same decomposition used for the variance, line by line with the reason for each."}
            after={"The gold step needs independence: only because the trials are independent do the $n$ variances simply add."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj7.afterProof,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-twoModes'} dangerouslySetInnerHTML={{ __html: demoUnits.twoModes }} />,
          `Whenever (n + 1)p is a whole number, the binomial has two neighbouring modes.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
                  <div key={'unit-u_11_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_11_2 }} />,
          `The calculator below handles any n and p.`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <CalculatorInstructions key={'explanations'} explanations={binomialExplanations}/>,
          <div key={'binomial-calculator'} style={{marginBottom:'-250px'}}>
          <BinomialCalculator />,
          </div>,
          sectionsContent.links.calculators,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <Theorem key={'thm-binomial-sum'} id="binomial-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule3,
          <DiagramFrame
            key={'concept-map-binomial-related-distributions'}
            id="binomial-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/discrete/binomial"
            related={false}
          >
            <ConceptMap data={cm_binomialRelated} variant="graph" />
          </DiagramFrame>,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'formula-summary'}
            id="binomial-distribution-formula-summary"
            title="Binomial distribution at a glance"
            source="/probability/distributions/discrete/binomial"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.obj16.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
          <DiagramFrame
            key={'obj17-mistakes'}
            id="binomial-pitfalls"
            title="Common pitfalls with the binomial distribution"
            source="/probability/distributions/discrete/binomial"
            after={sectionsContent.obj17.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'skills',
        title:'Skills You Should Learn',
        link:``,
        content:[
          <SkillsToLearn key={'skills-to-learn'} data={skillsToLearn} />,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Binomial Distribution FAQ`,
        link:``,
        content:[
          <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
            <FAQSection
              faqQuestions={faqQuestions}
              theme={'leftBorder'}
              width={'100%'}
              openFirst={false}
            />
          </div>,
        ]
    },
]

  return (
   <>
   <Head>
  <title>{seoData.title}</title>
  <meta name="description" content={seoData.description} />
  <meta name="keywords" content={seoData.keywords} />
  <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
  <meta property="og:title" content={seoData.title} />
  <meta property="og:description" content={seoData.description} />
  <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Learn Math Class" />
  
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={seoData.title} />
  <meta name="twitter:description" content={seoData.description} />
  
  <meta name="robots" content="index, follow" />
  
  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.learningResource)
    }}
  />

  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.breadcrumb)
    }}
  />
</Head>
   <br/>
   <br/>
   <br/>
   <br/>
    <OperaSidebar 
           side='right'
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <br/>
   <br/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Binomial Distribution</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"
    secondaryNavTitle="Other Discrete Distributions" 
   
   />
   <br/>
   <br/>
   <br/>
    <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          textColor="#06357a"
        />
   <br/>
     <KeyTermsCard
  id="0"
  title={sectionsContent.obj0.title}
  content={sectionsContent.obj0.content}
  after={sectionsContent.obj0.after}
  variant="light"
/>
   <br/>
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   </>
  )
}