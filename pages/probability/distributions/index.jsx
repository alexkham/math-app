

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import React from 'react'
import '../../pages.css'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import TableSplitBreakdown from '@/app/components/breakdowns/2-way-split/TableSplit'
import GenericTable from '@/app/components/generic-table/GenericTable'
import { distributionsDiagramsData } from '@/app/api/db/diagrams/probability/distributions'
import { probabilityFunctionData } from '@/app/api/db/diagrams/probability/probabilityFunction'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import continuousCdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/CDF/continuousCdfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probDistNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-distributions'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><rect x="8" y="38" width="4" height="6" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="13" y="30" width="4" height="14" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="18" y="20" width="4" height="24" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="23" y="14" width="4" height="30" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="28" y="24" width="4" height="20" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="33" y="34" width="4" height="10" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><text x="21" y="56" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">discrete</text><rect x="42" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M44.0 43.7 L44.4 43.6 L44.8 43.5 L45.1 43.4 L45.5 43.2 L45.9 43.1 L46.2 42.9 L46.6 42.6 L47.0 42.4 L47.4 42.1 L47.8 41.7 L48.1 41.3 L48.5 40.8 L48.9 40.3 L49.2 39.7 L49.6 39.0 L50.0 38.2 L50.4 37.4 L50.8 36.5 L51.1 35.6 L51.5 34.6 L51.9 33.5 L52.2 32.3 L52.6 31.1 L53.0 29.8 L53.4 28.5 L53.8 27.2 L54.1 25.9 L54.5 24.6 L54.9 23.3 L55.2 22.0 L55.6 20.8 L56.0 19.7 L56.4 18.7 L56.8 17.7 L57.1 16.9 L57.5 16.2 L57.9 15.6 L58.2 15.2 L58.6 15.0 L59.0 14.9 L59.4 15.0 L59.8 15.2 L60.1 15.6 L60.5 16.2 L60.9 16.9 L61.2 17.7 L61.6 18.7 L62.0 19.7 L62.4 20.8 L62.8 22.0 L63.1 23.3 L63.5 24.6 L63.9 25.9 L64.2 27.2 L64.6 28.5 L65.0 29.8 L65.4 31.1 L65.8 32.3 L66.1 33.5 L66.5 34.6 L66.9 35.6 L67.2 36.5 L67.6 37.4 L68.0 38.2 L68.4 39.0 L68.8 39.7 L69.1 40.3 L69.5 40.8 L69.9 41.3 L70.2 41.7 L70.6 42.1 L71.0 42.4 L71.4 42.6 L71.8 42.9 L72.1 43.1 L72.5 43.2 L72.9 43.4 L73.2 43.5 L73.6 43.6 L74.0 43.7" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="59" y="56" font-family="Georgia,serif" font-size="6" fill="#854F0B" text-anchor="middle">continuous</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">models of randomness</text></svg>`,
}



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Distribution methods", items: [
      { skill: "Choose the right probability distribution", href: "/probability/distributions/methods/which-distribution", desc: "A decision tree: equally likely values, then counted or measured, then what produces the count or the measurement.", level: "strategy" },
      { skill: "Find an exponential probability", href: "/probability/distributions/methods/exponential-probability", desc: "Waiting times at a constant rate: get $\\lambda$ from the mean, then use $1 - e^{-\\lambda x}$ or the tail $e^{-\\lambda x}$.", level: "composite" },
      { skill: "Find a normal probability", href: "/probability/distributions/methods/normal-probability", desc: "Standardize with $z = (x - \\mu)/\\sigma$, then read the area from $\\Phi$: left tails, right tails and intervals.", level: "composite" },
      { skill: "Find a normal percentile", href: "/probability/distributions/methods/normal-percentiles", desc: "Go backwards from an area to a value: find $z$ with $\\Phi(z) = p$, then $x = \\mu + z\\sigma$; also solve for $\\mu$ or $\\sigma$.", level: "composite" },
      { skill: "Find a continuous uniform probability", href: "/probability/distributions/methods/continuous-uniform-probability", desc: "Equally likely anywhere on $[a, b]$: the probability of an interval is its length over $b - a$, after clipping to the support.", level: "composite" },
      { skill: "Find a binomial probability", href: "/probability/distributions/methods/binomial-probability", desc: "Count successes in $n$ independent trials: name $n$, $p$ and the values of $k$, then add PMF terms or use the complement.", level: "composite" },
      { skill: "Find a geometric probability", href: "/probability/distributions/methods/geometric-probability", desc: "Repeat a trial until the first success: $k - 1$ failures then one success, and a short tail formula for \"more than $k$ trials\".", level: "composite" },
      { skill: "Find a negative binomial probability", href: "/probability/distributions/methods/negative-binomial-probability", desc: "The trial of the $r$th success: $r - 1$ successes somewhere in the first $k - 1$ trials, then a success on trial $k$.", level: "composite" },
      { skill: "Find a Poisson probability", href: "/probability/distributions/methods/poisson-probability", desc: "Events at an average rate: scale $\\lambda$ to the interval asked about, then use $e^{-\\lambda}\\lambda^k / k!$ or its complement.", level: "composite" },
      { skill: "Find a discrete uniform probability", href: "/probability/distributions/methods/discrete-uniform-probability", desc: "Equally likely whole numbers from $a$ to $b$: count the values in the event and divide by $b - a + 1$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions')

    const keyWords = [
      'probability distributions',
      'discrete distributions',
      'continuous distributions',
      'binomial distribution',
      'normal distribution',
      'poisson distribution',
      'probability mass function',
      'probability density function',
      'statistical distributions',
      'random variables',
      'probability theory',
      'discrete random variable',
      'continuous random variable',
      'probability models',
      'distribution functions'
    ]
    
    // Concept introduction (section "what", "What a Probability Distribution
    // Is") — template A, definition last. Running instance: the total of two
    // fair dice. Old what text is kept in sectionsContent.what, unused; its
    // formula box, five passages and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciDiceTable = ciTableOpen(['total of two dice', 'ways out of 36', 'probability']) +
      ciRow(['2 or 12', '1 each', '1/36 each']) +
      ciRow(['3 or 11', '2 each', '2/36 each'], { shade: true }) +
      ciRow(['4 or 10', '3 each', '3/36 each']) +
      ciRow(['5 or 9', '4 each', '4/36 each'], { shade: true }) +
      ciRow(['6 or 8', '5 each', '5/36 each']) +
      ciRow(['7', '6', '6/36 — the most likely'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — a random variable with countable range
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — a random variable taking values in an interval
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — $p_X(x) = P(X = x)$, describes discrete distributions
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$, describes continuous distributions
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$, defined for all distributions
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, a key summary of any distribution
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$, the spread of any distribution`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
  
      basic:{
        title:`2 Basic Types of Distributions`,
        content:``,
        before:`
Probability distributions are mathematical models that quantify how likely different outcomes are when dealing with uncertainty and randomness. These powerful tools allow us to systematically describe and predict the behavior of random phenomena across countless real-world scenarios. They fall into two fundamental categories: [discrete distributions](!/probability/distributions#discrete_dist) deal with countable outcomes (like number of successes, coin flips, or defective items), while [continuous distributions](!/probability/distributions#continuous_dist) handle measurable quantities that can take any value within a range (like height, time, or temperature). The key difference lies in whether you can list all possible outcomes (discrete) or whether outcomes form an unbroken continuum (continuous).

        `,
        between:`
        Within each of these two fundamental categories, distributions are further divided into several groups based on the specific scenarios they model. Discrete distributions branch into various types designed for different counting situations—from equal-probability outcomes to success-trial patterns to rare event modeling. Continuous distributions similarly divide into specialized forms that describe different real-world phenomena, ranging from uniform spreads across intervals to bell-shaped patterns to asymmetric waiting-time behaviors.
       
        `,
        after:`Understanding these distributions is essential for statistical modeling, hypothesis testing, and making predictions about uncertain events. Each distribution has specific scenarios where it naturally applies - choosing the right one depends on the nature of your data and the underlying process generating it. Master these fundamentals, and you'll have the foundation for advanced statistical analysis and data science applications.`,
    
    
      },
      discrete:{
        title:`Discrete Distributions`,
        link:'/probability/distributions/discrete',
        content:``,
        before:`@academic[proof:Reminder:Random Variable is a function that maps each fundamental outcome of a probabilistic experiment to a real number.]@
        **Discrete Random Variable** is a [random variable](!/probability#concepts) whose set of attainable values is either a finite collection or a countably infinite list.
       And finally, the term [discrete distribution](!/probability/distributions/discrete) simply refers to the probability distribution that assigns probabilities to each possible value of a discrete random variable.
       There are six classic discrete distributions—uniform, binomial, geometric, Poisson, negative binomial and hypergeometric—each distinguished by the structure of trials or sampling they model (e.g. fixed number of trials vs. waiting time, constant‐rate events, or draws with/without replacement).  They differ in their support and key parameters—such as the number of trials $n$, success probability $p$, event rate $\\lambda$, target successes $r$, or population size $N$.
       
       
       `,
        after:`
@academic[pitfall,aside:true,width:35%:Treating draws without replacement as binomial
Using the binomial for draws without replacement gives every draw the same chance of success. For $2$ items from a batch of $10$ with $3$ defective, it puts $P(\\text{both defective}) = 0.3^2 = 0.09$; the hypergeometric gives $\\frac{\\binom{3}{2}}{\\binom{10}{2}} = \\frac{3}{45} \\approx 0.067$.
[Read more](!#pitfall-treating-draws-without-replacement-as-binomial)]@

        Understanding which distribution fits a given scenario is key to solving probability problems correctly. Each type has its own signature—whether you're counting successes in a fixed number of trials, waiting for events to happen, or sampling from a limited population. Just as importantly, each distribution comes with ready-made formulas for mean and variance that would be extremely difficult (or impossible) to derive from scratch every time you need them. Recognizing these patterns lets you pick the right tool and set up your calculations with confidence.
        `,
    
      },
    
      continuous:{
    
        title:`Continuous Distributions`,
        link:'/probability/distributions/continuous',
        content:``,
        before:`@academic[proof:Reminder:Random Variable is a function that maps each fundamental outcome of a probabilistic experiment to a real number.]@
       A **Continuous Random Variable** is a random variable that can take on any value within an interval or collection of intervals on the real line—its possible values form an uncountable set. Instead of assigning probabilities to individual points, a continuous distribution uses a **probability density function (PDF)** to describe the relative likelihood of values, with probabilities determined by integrating the density over intervals.
Common continuous distributions include the uniform, normal, exponential, gamma, beta, and chi-square distributions, among others—each characterized by different underlying phenomena they model, such as equal likelihood over an interval, bell-shaped symmetry around a mean, waiting times between events, or distributions arising from transformations of other random variables. They vary in their support (the range of possible values) and the parameters that control their shape and behavior.
        `,
        after:`Identifying the appropriate continuous distribution for a problem is essential for accurate probabilistic modeling and analysis. The key lies in recognizing the underlying structure—whether you're dealing with measurements that cluster symmetrically around a center, modeling time until an event occurs, working with proportions bounded between zero and one, or analyzing variables constructed from other random quantities. Each distribution provides established formulas for expected values, variances, and other properties that capture its essential behavior, sparing you from complex integrations each time. Mastering these characteristic patterns enables you to select the right framework and approach your analysis with clarity.`,
    
      },
      function:{
        title:`Probability Function`,
        content:`In probability theory, every random process is ultimately described by a rule that assigns probabilities to possible outcomes. This rule is known as a probability function. 

      A [probability function](!/probability/probability-function) is the basic rule that assigns probabilities to the outcomes of a random experiment. It translates uncertainty into a precise mathematical structure by specifying how likely each possible value of a random variable is.

This concept exists independently of any named distribution. In simple or irregular situations, the probability function may not follow a standard form, but it still governs how probabilities are assigned. When the underlying rule has a clear, organized pattern, it becomes possible to describe it through familiar distribution families such as Binomial, Poisson, or Normal. In those cases, the probability function takes on specific forms: a probability mass function for discrete variables or a probability density function for continuous variables.

For [discrete random variables](!/probability/distributions#discrete_dist), this rule appears as a probability mass function (PMF), which specifies the probability of each individual value. For [continuous variables](!/probability/distributions#continuous_dist), the rule takes the form of a probability density function (PDF), which describes how probability is distributed across an interval. Although they behave differently, both PMFs and PDFs serve the same fundamental role: they encode the entire structure of the random phenomenon.

@academic[pitfall,aside:true,width:35%:Reading a density as a probability
Taking $f(x)$ as $P(X = x)$ breaks down for $X$ uniform on $[0, 0.5]$, where $f(x) = 2$ and no probability can exceed $1$. A single value has probability $0$; an interval gets the area under the curve, so $P(0 \\le X \\le 0.25) = 2 \\cdot 0.25 = 0.5$.
[Read more](!#pitfall-reading-a-density-as-a-probability)]@

The difference shows up as soon as a value is read off a graph. A PMF is drawn as separate bars standing at the possible values, while a PDF is drawn as a curve over an interval, and both graphs have a height at every point of interest. What that height means is not the same in the two cases.
`,
        before:``,
        after:`
Understanding probability function patterns is crucial because every distribution (does not matter if discrete or continuous) is based directly on them. If you want to explore how PMFs and PDFs work, how they differ, and why they matter, see the full explanation on the dedicated [Probability Function](!/probability/probability-function) page.`,
        link:'/probability/probability-function'
    
      },
  
  
      what:{
    
        title:`What a Probability Distribution Is`,
        content:`
A probability distribution is a mathematical model that assigns probabilities to the possible values of a [random variable](!/probability/random-variables), thereby encoding the structure of uncertainty associated with a random process. It provides the complete probabilistic characterization of a random phenomenon, specifying not just what outcomes can occur, but how probability is allocated across them.

Formally, given a [probability space](!/probability/sample-space) $(\\Omega, \\mathcal{F}, \\mathbb{P})$ and a [random variable](!/probability/random-variables) $X : \\Omega \\to \\mathbb{R}$, the probability distribution of $X$ is the probability measure induced by $X$ on the measurable subsets of $\\mathbb{R}$, defined by 

@academic[formula_callout:What a Probability Distribution Is
$$\\mathbb{P}_X(A) = \\mathbb{P}(X \\in A)$$ ]@

for all measurable sets $A$. This induced measure encapsulates all probabilistic information about $X$ and serves as the primary object of analysis in statistical inference and probabilistic modeling.

The relationship between [random variable](!/probability/random-variables) and distribution is foundational. A [random variable](!/probability/random-variables) is a function that maps outcomes from the [sample space](!/probability/sample-space) to real numbers—it translates abstract [events](!/probability/events) into measurable quantities. The distribution captures how probability flows through this mapping. While the [random variable](!/probability/random-variables) provides the mechanism for quantification, the distribution describes the probabilistic behavior of those quantities. Two random variables defined on different probability spaces may share the same distribution if they exhibit identical probabilistic structure, making the distribution the essential mathematical object for analysis.

The distribution functions as a model that captures the regularities of randomness in quantitative form. It abstracts from individual realizations and describes the law governing the occurrence of outcomes. Distributions provide the foundation for defining [expectation](!/probability/expected-value), [variance](!/probability/variance), moments, and limit theorems, forming the central organizing concept of probability theory.

@academic[punchline:A distribution records how likely each value of a variable is and forgets which outcomes produced it.]@

`,
        before:``,
        after:``,
    
      },
      notation:{

        title:`Distribution Notation`,
        lead:`Every child page in this section declares its family with the same few marks. This hub owns the shared machinery: the formal triple behind the word "distribution", the measure that is the distribution once it becomes a single object, the sign that says two variables share one law, and the family-declaration convention whose parameter slots quietly shift meaning between sources. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
        inherited:`$\\Omega$ and the outcome letters come from [sample space notation](!/probability/sample-space#notation); the signature $X : \\Omega \\to \\mathbb{R}$ and the declaration tilde from [random variable notation](!/probability/random-variables#notation); plain $P(\\cdot)$ and the event letters from the [probability function](!/probability/probability-function#notation); $F_X$ from [CDF notation](!/probability/cdf#notation); the parameters $\\mu$ and $\\sigma^2$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
        entries:[
          {
            id:'probability-space-triple',
            tex:`$(\\Omega, \\mathcal{F}, \\mathbb{P})$`,
            read:`omega, script F, P — the probability space`,
            means:`The standing preamble of formal probability — "let $(\\Omega, \\mathcal{F}, \\mathbb{P})$ be a probability space" — three fonts carrying three roles: the outcome set, the collection of events allowed to receive probabilities (the σ-algebra), and the measure that assigns them. **What a Probability Distribution Is** above opens with exactly this triple.`,
            cases:`Calligraphic $\\mathcal{F}$ — also $\\mathcal{A}$ or $\\Sigma$ by text — marks a collection of sets, one level up from the sets themselves; blackboard $\\mathbb{P}$ is the formal register of the plain $P$ from the [probability function](!/probability/probability-function#notation): measure-theory texts blackboard it, elementary texts do not, and the object is the same.`,
            confusedWith:`The CDF's letter. Script $\\mathcal{F}$ is a family of events; italic $F_X$ is the [cumulative distribution function](!/probability/cdf#notation) — the same letter working two jobs on this very page, told apart by font alone.`,
          },
          {
            id:'induced-measure',
            tex:`$\\mathbb{P}_X(A) = \\mathbb{P}(X \\in A)$`,
            read:`P sub X — the distribution of X, as a measure`,
            means:`The page's central object in one line: the subscript names whose distribution, and the defining equation moves probability from outcomes to values — the derivation **What a Probability Distribution Is** above spells out. This is "the distribution" once it stops being a table or a curve and becomes a single object.`,
            alsoWritten:`$P_X$ without the blackboard; $\\operatorname{Law}(X)$ or $\\mathcal{L}(X)$ in advanced texts; measure-theory books write the induced measure as $\\mu_X$ — a collision worth knowing, since probability reserves $\\mu$ for the [mean](!/probability/expected-value#notation).`,
            confusedWith:`The function that represents it. The measure $\\mathbb{P}_X$ is the distribution itself; the pmf, pdf and CDF are three interchangeable descriptions of it — which is why the page can say every distribution has a CDF without saying every distribution is one.`,
          },
          {
            id:'distribution-equality',
            tex:`$X \\overset{d}{=} Y$`,
            read:`X equals Y in distribution`,
            means:`Same law, not same values: the $d$ rides the equality sign to mark which kind of sameness is claimed — one mark for the body's observation that variables on different spaces may share a distribution.`,
            cases:`The moving version is $X_n \\xrightarrow{d} X$, convergence in distribution — the mode of convergence the [central limit theorem](!/probability/central-limit-theorem) is stated in; some texts write $\\overset{\\mathcal{D}}{=}$, or put a tilde between two variables.`,
            confusedWith:`Plain $X = Y$, equality as functions on $\\Omega$. Two independent fair dice are equal in distribution and usually differ in value — the unmarked equals sign makes the far stronger claim.`,
          },
          {
            id:'family-declaration',
            tex:`$X \\sim N(\\mu, \\sigma^2)$`,
            read:`X is distributed normal with mean mu and variance sigma squared`,
            means:`The [tilde](!/probability/random-variables#notation) hands a variable to a **named family**: a capitalized code — $N$, $\\operatorname{Bin}$, $\\operatorname{Pois}$, $\\operatorname{Exp}$, $U$ — followed by a parameter list. Each family's own marks live on its page: [Binomial](!/probability/distributions/discrete/binomial), [Geometric](!/probability/distributions/discrete/geometric), [Normal](!/probability/distributions/continuous/normal), [Exponential](!/probability/distributions/continuous/exponential).`,
            cases:`The parameter slots are the minefield the [tilde entry](!/probability/random-variables#notation) points here about: $N(\\mu, \\sigma^2)$ carries the **variance** in most textbooks but $N(\\mu, \\sigma)$ the **standard deviation** in much software; $\\operatorname{Exp}(\\lambda)$ is a **rate** in most texts and a **mean** in others; the Geometric counts trials from one or failures from zero by source. The family name never settles its own second slot — check the convention before reading any parameter positionally.`,
            confusedWith:`A function call. $N(\\mu, \\sigma^2)$ computes nothing — it names a member of a family; the parenthesis holds a label's arguments, not an evaluation.`,
          },
        ],
        symbolsHref:`/math-symbols/probability`,
        symbolsLabel:`All probability symbols`,
        parentHref:`/probability`,
        parentLabel:`Probability`,
        before:``,
        after:``,

      },
      common:{
    
        title:`What All Distributions Have in Common`,
        content:`
Despite their diversity, all probability distributions share fundamental structural properties.

Every distribution assigns probabilities through a [probability function](!/probability/probability-function)—either a probability mass function (PMF) for discrete variables or a probability density function (PDF) for continuous variables. These functions encode how probability is distributed across the support.

Every distribution has a [cumulative distribution function (CDF)](!/probability/cdf), defined as $F_X(x) = \\mathbb{P}(X \\leq x)$. The CDF completely characterizes the distribution and exists for every random variable, whether discrete or continuous.

The **support** is the set of values where the distribution assigns positive probability or density. It defines what outcomes are possible under the model.

Distributions are determined by **parameters**—numerical constants that specify a particular member of a distribution family. Parameters control location (such as $\\mu$), scale (such as $\\sigma$), or shape.

All distributions have an [expected value (mean)](!/probability/expected-value), provided the integral or sum $\\mathbb{E}[X]$ exists and is finite. 

Similarly, [variance](!/probability/variance) $\\text{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$ measures dispersion when it exists. 

Not all distributions have finite moments—the Cauchy distribution, for instance, has no finite mean.


Distributions can be characterized by **moment generating functions** or **characteristic functions**, which encode all moments when they exist and provide tools for deriving distributional properties.

Moments make a long list of numbers: $\\mathbb{E}[X]$, $\\mathbb{E}[X^2]$, $\\mathbb{E}[X^3]$, and so on without end. It is natural to read this list as a full fingerprint of the distribution, so that two distributions with the same moments would have to be the same distribution. For a variable confined to a bounded interval, such as $[0, 1]$, that reading is correct. A variable whose values can grow without limit, such as a waiting time or an income, is a different matter.`,
        before:``,
        after:``,
    
      },
      matter:{
    
        title:`Why Distributions Matter`,
        content:`
Probability distributions form the conceptual foundation of quantitative reasoning under uncertainty.

Distributions provide the mathematical framework for **modeling** random phenomena. By identifying the appropriate distribution, we translate real-world randomness into a precise mathematical structure amenable to rigorous analysis. The distribution captures the essential probabilistic behavior of a system while abstracting away irrelevant details.

In **statistical inference**, distributions enable us to draw conclusions from data. Sample statistics follow known distributions, allowing us to estimate population parameters, test hypotheses, and construct confidence intervals. The sampling distribution of estimators derives directly from the underlying probability distributions of the data.

For **prediction**, distributions quantify uncertainty about future outcomes. Rather than producing single-valued forecasts, distributional models provide probabilistic statements—the likelihood of various scenarios, credible intervals, and risk assessments. This probabilistic framework is essential for decision-making under uncertainty.

Distributions bridge probability theory and data science. They connect theoretical probability spaces to empirical observations, enabling the development of statistical methods, machine learning algorithms, and stochastic models. Without distributions, the mathematical treatment of randomness and data analysis as we know it would not exist.`,
        before:``,
        after:``,
    
      },
      cdf:{
    
        title:`Cumulative Distribution Function (CDF)`,
        content:`While the [probability function](!/probability/probability-function) (PMF or PDF) focuses on the likelihood of specific values or densities, the **Cumulative Distribution Function (CDF)** captures the accumulation of probability across the variable's range. The CDF, typically denoted as $F_X(x)$, defines the probability that a [random variable](!/probability/random-variables) $X$ takes a value less than or equal to $x$:

@academic[formula_callout:CDF Definition
$$F_X(x) = \\mathbb{P}(X \\leq x)$$
/probability/formulas#cdf_definition]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This function serves as a complete characterization of any [random variable](!/probability/random-variables), whether [discrete](!/probability/distributions/discrete) or [continuous](!/probability/distributions/continuous). In the discrete case, the CDF forms a step function that increases in jumps at each outcome. In the continuous case, it appears as a smooth, continuous curve that represents the integral of the density function from $-\\infty$ to $x$.

The [CDF](!/probability/cdf) is universally applicable and mathematically powerful. It allows us to easily calculate the probability of intervals—simply by taking the difference $F(b) - F(a) = P(a < X \\leq b)$—and is the basis for defining **Quantiles** and **Percentiles**.

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Dropping the left endpoint
Using $F(b) - F(a)$ for $P(a \\le X \\le b)$ with a discrete $X$ leaves out the value $a$ itself. For a fair die, $F(4) - F(2) = \\frac{4}{6} - \\frac{2}{6} = \\frac{1}{3}$, while $P(2 \\le X \\le 4) = F(4) - F(1) = \\frac{4}{6} - \\frac{1}{6} = \\frac{1}{2}$.
[Read more](!#pitfall-dropping-the-left-endpoint)]@

Interval probabilities are where the discrete and continuous cases part ways. For a continuous variable a single point carries no probability, so including or excluding an endpoint changes nothing. For a discrete variable the CDF jumps at each value of the support, and an endpoint of an interval can sit exactly on one of those jumps.`,
        before:``,
        after:``,
    
      },
      obj5:{
    
        title:``,
        content:``,
        before:``,
        after:``,
    
      },
      obj5:{
    
        title:``,
        content:``,
        before:``,
        after:``,
    
      },
      obj5:{
    
        title:``,
        content:``,
        before:``,
        after:``,
    
      },
      obj5:{
    
        title:``,
        content:``,
        before:``,
        after:``,
    
      },
      obj6:{
        title:`Common Pitfalls`,
        content:`Each of the three mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
        before:``,
        after: `Each slip uses a formula outside the kind of variable it belongs to. Draws without replacement call for the hypergeometric distribution, not the binomial; a density value is not a probability; and for a discrete variable $F(b) - F(a)$ leaves out the value $a$. Asking whether an item can be drawn twice, remembering that a probability never exceeds $1$, or counting the values directly, catches each slip.`,
      },
    
    }


    const distributionsData = {
        basic: {
          title: "Probability Distributions",
          leftTitle: "[Discrete Distributions](!/probability/distributions#discrete_dist)",
          rightTitle: "[Continuous Distributions](!/probability/distributions#continuous_dist)",
          left: [
            "[Discrete Uniform](!/probability/distributions/discrete#uniform):\nEqual probability for finite outcomes",
            "[Binomial](!/probability/distributions/discrete#binomial):\nSuccesses in n trials with probability p each",
            "[Geometric](!/probability/distributions/discrete#geometric):\nTrials until first success (probability p)",
            
            "[Negative Binomial](!/probability/distributions/discrete#negative_binomial):\nTrials until r-th success (generalization of geometric)",
            "[Hypergeometric](!/probability/distributions/discrete#hypergeometric):\nSampling without replacement from finite population",
            "[Poisson](!/probability/distributions/discrete#poisson):\nRare events over time interval (rate λ)",
          ],
          right: [
            "[Uniform](!/probability/distributions/continuous#uniform):\nEqual likelihood over interval [a,b]",
            "[Normal](!/probability/distributions/continuous#normal):\nBell curve with mean μ and variance σ²",
            "[Exponential](!/probability/distributions/continuous#exponential):\nWaiting time between events (rate λ)",
            "**Gamma**:\nWaiting time until k-th event (shape, rate)",
            "**Beta**:\nRandom proportions on [0,1] (shape parameters α,β)",
            "**Chi-Square**:\nSum of squared normal variables (degrees of freedom ν)"
          ]
        }
       };


       const discreteDistributionsTypesData = {
        tableTitle: 'Common Discrete Distributions',
        rows: [
          {
            type: '[Discrete Uniform](!/probability/distributions/discrete#uniform)',
            description: 'Every outcome in a finite set has exactly the same probability—complete symmetry across the support.',
            examples: 'Roll of a fair six-sided die; drawing one card at random from a deck'
          },
          {
            type: '[Binomial](!/probability/distributions/discrete#binomial)',
            description: 'Counts the number of successes in a fixed number $n$ of independent Bernoulli($p$) trials; probability varies with the count of successes.',
            examples: 'Number of heads in 10 coin flips; number of defective items in 20 manufactured parts'
          },
          {
            type: '[Geometric](!/probability/distributions/discrete#geometric)',
            description: 'Measures how many trials are needed until the first success in independent Bernoulli($p$) trials; has the memoryless property.',
            examples: 'Tossing a coin repeatedly until the first head appears; number of attempts before a free-throw is made'
          },
         
          {
            type: '[Negative Binomial](!/probability/distributions/discrete#negative_binomial)',
            description: 'Generalizes the geometric to count trials until the $r$th success in Bernoulli($p$) trials; allows modeling multiple required successes.',
            examples: 'Number of coin tosses until 5 heads occur; calls made until 3 sales are closed'
          },
          {
            type: '[Hypergeometric](!/probability/distributions/discrete#hypergeometric)',
            description: 'Counts successes in a sample drawn without replacement from a finite population; trials are dependent and probabilities change with each draw.',
            examples: 'Drawing 5 cards from a 52-card deck and counting aces; selecting defective items from a batch without replacement'
          },
           {
            type: '[Poisson](!/probability/distributions/discrete#poisson)',
            description: 'Models the count of rare, independent events occurring in a fixed interval at average rate $\\lambda$; arises as a limit of the binomial with small $p$.',
            examples: 'Number of emails received per hour; calls arriving at a call center per minute'
          },
        ]
      };

      const continuousDistributionsTypesData = {
  tableTitle: 'Common Continuous Distributions',
  rows: [
    {
      type: '[Continuous Uniform](!/probability/distributions/continuous#uniform)',
      description: 'Every value in the interval $[a,b]$ has equal probability density—complete symmetry across the support.',
      examples: 'Random angle between 0° and 360°; arrival time uniformly distributed within an hour'
    },
    {
      type: '[Normal (Gaussian)](!/probability/distributions/continuous#normal)',
      description: 'Bell-shaped distribution symmetric around mean $\\mu$ with spread controlled by variance $\\sigma^2$; arises from the Central Limit Theorem.',
      examples: 'Heights of adult humans; measurement errors in scientific instruments; test scores'
    },
    {
      type: '[Exponential](!/probability/distributions/continuous#exponential)',
      description: 'Models the waiting time between independent events occurring at constant rate $\\lambda$; has the memoryless property.',
      examples: 'Time between arrivals at a queue; lifespan of a radioactive particle; time until next phone call'
    },
    {
      type: '[Gamma](!/probability/distributions/continuous#gamma)',
      description: 'Generalizes the exponential to model the waiting time until the $k$th event at rate $\\lambda$; uses shape parameter $k$ and rate parameter $\\lambda$.',
      examples: 'Time until $k$ customers arrive; total rainfall accumulation; time to complete multiple tasks'
    },
    {
      type: '[Beta](!/probability/distributions/continuous#beta)',
      description: 'Models random proportions or probabilities on $[0,1]$ with shape parameters $\\alpha$ and $\\beta$; flexible family for bounded continuous variables.',
      examples: 'Proportion of defective items in a batch; click-through rate; task completion percentage'
    },
    {
      type: '[Chi-Square](!/probability/distributions/continuous#chi-square)',
      description: 'Distribution of the sum of $\\nu$ squared independent standard normal variables; used in hypothesis testing and confidence intervals.',
      examples: 'Goodness-of-fit test statistic; sample variance of normal data; test of independence in contingency tables'
    }
  ]
};

const fundamentalPropertiesData = {
  tableTitle: 'Fundamental Properties and Components of Probability Distributions',
  rows: [
    {
      component: 'Probability Function (PMF/PDF)',
      description: 'Assigns probabilities across the support via mass (discrete) or density (continuous) functions.',
      expression: '$f(x)$',
      scope: 'Discrete (PMF) or Continuous (PDF)',
      role: 'Encodes how probability is distributed across the support.'
    },
    {
      component: 'Cumulative Distribution Function (CDF)',
      description: 'The probability that a random variable is less than or equal to a specific value.',
      expression: '$F_X(x) = P(X \\leq x)$',
      scope: 'Discrete and Continuous',
      role: 'Completely characterizes the distribution.'
    },
    {
      component: 'Support',
      description: 'The set of values where the distribution assigns positive probability or density.',
      expression: '$\\{x \\mid f(x) > 0\\}$',
      scope: 'Discrete and Continuous',
      role: 'Defines possible outcomes under the model.'
    },
    {
      component: 'Parameters',
      description: 'Numerical constants that specify a particular member of a distribution family.',
      expression: '$\\mu, \\sigma$',
      scope: 'Discrete and Continuous',
      role: 'Control location, scale, or shape of the distribution.'
    },
    {
      component: 'Expected Value (Mean)',
      description: 'The long-term average value of the random variable.',
      expression: '$E[X]$',
      scope: 'Discrete and Continuous',
      role: 'Determines the center of the distribution if the sum/integral is finite.'
    },
    {
      component: 'Variance',
      description: 'A measure of the dispersion or spread of the distribution.',
      expression: '$Var(X) = E[(X - \\mu)^2]$',
      scope: 'Discrete and Continuous',
      role: 'Measures dispersion when it exists.'
    },
    {
      component: 'Moment Generating Functions',
      description: 'Functions used to encode all moments and derive distributional properties.',
      expression: '$M_X(t) = E[e^{tX}]$',
      scope: 'Discrete and Continuous',
      role: 'Provides tools for deriving properties and encoding moments.'
    }
  ]
};
      
    
const introContent = {
    id: "intro",
    title: "Modeling Random Phenomena",
    content: `
    Probability is about uncertainty, but uncertainty alone is not enough to work mathematically. To reason, compare, and make predictions, we need a way to describe how uncertainty is structured. Probability distributions provide that structure.

Distributions sit at the core of probability theory and statistics. They organize random behavior into well-defined mathematical forms, allowing different random phenomena to be compared, analyzed, and modeled in a unified way. Whether outcomes are counted or measured, rare or frequent, symmetric or skewed, distributions give probability its shape.

This page serves as a conceptual map of probability distributions. It explains how distributions fit into probability theory, how they relate to random variables, and how the major categories of distributions are organized. Specific distribution families and formulas are explored on their own pages; here, the focus is on the ideas that tie them all together.

    `
  }
  
  

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    diceTable: ciDiceTable,
  };

  const demoUnits = {
    u_function_0: demoUnitFrame({
      svg: discretePmfDiagrams.binomial,
      caption: 'Binomial PMF, n = 10, p = 0.5',
      text: 'A discrete probability function is a set of bars: each bar stands at a possible value, its height is the probability of that value, and the heights add to 1. The continuous counterpart replaces bars by a density curve whose area, not height, carries probability. Switch between distributions and compare the bar patterns on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_cdf_1: demoUnitFrame({
      svg: continuousCdfDiagrams.normal,
      caption: 'Normal CDF, mean 0, standard deviation 1',
      text: 'The cumulative distribution function accumulates probability from the left: at any x it reports P(X &le; x), so it starts at 0, ends at 1 and never decreases. For a continuous variable the curve is smooth; for a discrete one it would climb in steps. Trace the curve and read off accumulated probabilities on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Questions come
  // from material no heading asks: the traffic-light fact box (2 Basic Types),
  // the moments fact box (What All Distributions Have in Common), and three
  // notation cards: the probability space, the distribution as a measure
  // (its "do not confuse" note) and equality in distribution.
  const faqQuestions = {
    obj1: {
      question: "Can a random variable be neither discrete nor continuous?",
      answer: "Yes. At a light that is red for $60$ seconds and green for $60$, a driver arriving at a random moment waits exactly $0$ seconds with probability $\\frac{1}{2}$, and otherwise any time up to $60$ seconds, spread evenly. The value $0$ carries positive probability, so the wait is not continuous; the other values fill an interval, so it is not discrete either. Such a mixed variable has neither a PMF nor a PDF, but it still has a CDF: it jumps to $\\frac{1}{2}$ at $0$ and then climbs in a straight line to $1$ at $60$.",
      sectionId: "basic"
    },
    obj2: {
      question: "Do the moments of a distribution determine it?",
      answer: "Not always. If $\\ln X$ is standard normal, the density $f$ of $X$ and the wavy density $f(x)\\,(1 + \\sin(2\\pi \\ln x))$ give the same $\\mathbb{E}[X^k]$ for every whole number $k$, yet they are different distributions (Heyde, 1963). For a variable confined to a bounded interval such as $[0, 1]$, the moments do fix the distribution. The CDF always does, which is why the CDF, not the list of moments, is the complete description.",
      sectionId: "common"
    },
    obj3: {
      question: "Is a probability distribution the same thing as its PMF or PDF?",
      answer: "No. The distribution is the measure $\\mathbb{P}_X(A) = \\mathbb{P}(X \\in A)$, which gives a probability to every set of values. The PMF, the PDF and the CDF are ways of writing it down. Every distribution has a CDF, but a PMF exists only for discrete variables and a PDF only for continuous ones, and some distributions have neither. A distribution has a CDF; it is not the CDF itself.",
      sectionId: "notation"
    },
    obj4: {
      question: "What does the d over an equals sign mean in probability?",
      answer: "It means equal in distribution: $X \\overset{d}{=} Y$ says that $X$ and $Y$ have the same law, $\\mathbb{P}(X \\in A) = \\mathbb{P}(Y \\in A)$ for every set $A$. It says nothing about their values. Two independent fair dice are equal in distribution, yet they show the same face only $\\frac{1}{6}$ of the time; the plain $X = Y$ would claim they always agree. The related $X_n \\xrightarrow{d} X$ is convergence in distribution, the form in which the central limit theorem is stated.",
      sectionId: "notation"
    },
    obj5: {
      question: "What is the probability space $(\\Omega, \\mathcal{F}, \\mathbb{P})$?",
      answer: "It is the standard setting of formal probability, three objects in three fonts. $\\Omega$ is the set of outcomes, the calligraphic $\\mathcal{F}$ is the collection of events that are allowed to receive probabilities (a σ-algebra), and $\\mathbb{P}$ is the measure that assigns them. The blackboard $\\mathbb{P}$ is the same object as the plain $P$ of elementary texts. Script $\\mathcal{F}$ and the CDF $F_X$ share a letter and are told apart by font alone.",
      sectionId: "notation"
    }
  }

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-draws-without-replacement-as-binomial', name: `Treating draws without replacement as binomial`, errorAt: 1,
        what: `A count of successes in a sample is modelled with the binomial distribution although the items are drawn without replacement from a small population. The binomial gives every draw the same success probability, independent of the other draws; without replacement, each draw changes what is left.`,
        wrong: [`$2$ items are drawn from a batch of $10$ that contains $3$ defective items.`, `With $p = \\frac{3}{10}$ on each draw,
$$P(\\text{both defective}) = 0.3^2 = 0.09$$`],
        right: [`$2$ items are drawn from a batch of $10$ that contains $3$ defective items.`, `After one defective item is drawn, only $2$ of the remaining $9$ items are defective.`, `$$P(\\text{both defective}) = \\frac{3}{10} \\cdot \\frac{2}{9}$$
$$= \\frac{6}{90} = \\frac{1}{15} \\approx 0.067$$`, `This is the hypergeometric value $\\frac{\\binom{3}{2}\\binom{7}{0}}{\\binom{10}{2}} = \\frac{3}{45}$.`],
        why: `Both settings count successes in a fixed number of draws, so the binomial is the first model that comes to mind. The two differ only in whether a drawn item goes back.`,
        check: `Ask whether the same item could be drawn twice. If not, the hypergeometric applies; the binomial is a fair approximation only when the sample is a small fraction of the population.` },
      { id: 'reading-a-density-as-a-probability', name: `Reading a density as a probability`, errorAt: 0,
        what: `For a continuous variable, the height of the PDF at a point is taken as the probability of that point.`,
        wrong: [`For $X$ uniform on $[0, 0.5]$, the density is $f(x) = \\frac{1}{0.5} = 2$, so
$$P(X = 0.25) = f(0.25) = 2$$`, `A probability larger than $1$.`],
        right: [`Every single value of a continuous variable has probability $0$. Probability belongs to intervals and equals the area under the density:
$$P(0 \\le X \\le 0.25) = \\int_{0}^{0.25} 2 \\, dx$$
$$= 2 \\cdot 0.25 = 0.5$$`],
        why: `For a discrete variable the height of a PMF bar is a probability, and a PDF graph looks like the same kind of picture.`,
        check: `A probability can never exceed $1$. A density can, whenever the variable lives on a short interval, so a value above $1$ read off a curve is a density, not a probability.` },
      { id: 'dropping-the-left-endpoint', name: `Dropping the left endpoint`, errorAt: 0,
        what: `For a discrete variable, the probability of a closed interval $a \\le X \\le b$ is computed as $F(b) - F(a)$.`,
        wrong: [`For a fair die,
$$P(2 \\le X \\le 4) = F(4) - F(2)$$
$$= \\frac{4}{6} - \\frac{2}{6} = \\frac{1}{3}$$`],
        right: [`$F(b) - F(a) = P(a < X \\le b)$, which excludes $X = a$. To include the value $2$, subtract the CDF at the value just below it:
$$P(2 \\le X \\le 4) = F(4) - F(1)$$
$$= \\frac{4}{6} - \\frac{1}{6} = \\frac{1}{2}$$`],
        why: `For continuous variables the endpoints carry no probability, so $F(b) - F(a)$ works for every kind of interval, and the habit carries over to discrete ones.`,
        check: `Count the values directly. The faces $2$, $3$ and $4$ are three of six equally likely faces, so the answer must be $\\frac{3}{6} = \\frac{1}{2}$.` },
    ],
  };

      return {
        props:{
          pageTheorems,
    pitfallData,
    faqQuestions,
    demoUnits,
    conceptIntroFigures,
          sectionsContent,
          introContent,
          distributionsData,
          discreteDistributionsTypesData,
          continuousDistributionsTypesData,
          fundamentalPropertiesData,
          seoData: {
            title: "Probability Distributions: Discrete & Continuous | Learn Math Class",
            description: "Comprehensive guide to probability distributions including discrete distributions (binomial, Poisson, geometric) and continuous distributions (normal, exponential, gamma). Learn probability mass functions, density functions, and their real-world applications.",
            keywords: keyWords.join(", "),
            url: "/probability/distributions",
            name: "Probability Distributions"
          },
          
        }
      }
    }
    

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function DistributionsPage({ pageTheorems,  pitfallData,sectionsContent,introContent,
  distributionsData,discreteDistributionsTypesData,fundamentalPropertiesData,
continuousDistributionsTypesData, seoData, demoUnits, conceptIntroFigures, faqQuestions}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "what" concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Roll two dice and add them. Some totals turn up far more often than others.`,
        content: [
          `A $7$ is common; a $2$ or a $12$ is rare. Knowing which totals are possible says little — what matters is how the probability is shared out among them.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Counting the 36 equally likely rolls gives every total its probability.`,
        content: [
          ciTable('diceTable'),
          `The probabilities add up to $\\frac{36}{36} = 1$. Any question about the total — say, "at least $10$" — is answered by adding rows: $\\frac{3 + 2 + 1}{36} = \\frac{1}{6}$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `A full description lists every possible value together with its probability.`,
        content: [
          `That list says everything there is to know about the random total, without mentioning the dice at all.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **probability distribution** of a random variable assigns probabilities to its possible values: it says how the total probability $1$ is shared out among them.`,
        formula: [
          `A probability distribution is a mathematical model that assigns probabilities to the possible values of a [random variable](!/probability/random-variables), thereby encoding the structure of uncertainty associated with a random process. It provides the complete probabilistic characterization of a random phenomenon, specifying not just what outcomes can occur, but how probability is allocated across them.`,
          `Formally, given a [probability space](!/probability/sample-space) $(\\Omega, \\mathcal{F}, \\mathbb{P})$ and a [random variable](!/probability/random-variables) $X : \\Omega \\to \\mathbb{R}$, the probability distribution of $X$ is the probability measure induced by $X$ on the measurable subsets of $\\mathbb{R}$, defined by`,
          `@academic[formula_callout:What a Probability Distribution Is
$$\\mathbb{P}_X(A) = \\mathbb{P}(X \\in A)$$ ]@
`,
          `for all measurable sets $A$. This induced measure encapsulates all probabilistic information about $X$ and serves as the primary object of analysis in statistical inference and probabilistic modeling.`,
        ],
        footer: `So the distribution of the total of two dice gives $\\frac{6}{36}$ to $7$, $\\frac{1}{36}$ to $2$ and to $12$, and so on, as in the table.`,
      },
      {
        id: 'kind',
        lead: `A distribution describes how a random variable behaves, not any single outcome.`,
        content: [
          `The relationship between [random variable](!/probability/random-variables) and distribution is foundational. A [random variable](!/probability/random-variables) is a function that maps outcomes from the [sample space](!/probability/sample-space) to real numbers—it translates abstract [events](!/probability/events) into measurable quantities. The distribution captures how probability flows through this mapping. While the [random variable](!/probability/random-variables) provides the mechanism for quantification, the distribution describes the probabilistic behavior of those quantities. Two random variables defined on different probability spaces may share the same distribution if they exhibit identical probabilistic structure, making the distribution the essential mathematical object for analysis.`,
          `The distribution functions as a model that captures the regularities of randomness in quantitative form. It abstracts from individual realizations and describes the law governing the occurrence of outcomes. Distributions provide the foundation for defining [expectation](!/probability/expected-value), [variance](!/probability/variance), moments, and limit theorems, forming the central organizing concept of probability theory.`,
          `@academic[punchline:A distribution records how likely each value of a variable is and forgets which outcomes produced it.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Different experiments can lead to the same distribution.`,
        content: `Two spinners with sectors $1$ to $6$ give totals with exactly the dice's distribution, although no dice are involved. The two broad kinds of distribution are set out in [2 basic types of distributions](!/probability/distributions#basic).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the two basic types of distributions, discrete and continuous distributions, and the probability function.`,
      },
    ],
  }
   
    
  const distributionsSections=[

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
        id:'what',
        title:sectionsContent.what.title,
        link:sectionsContent.what.link,
        content:[
          <ConceptIntro key={'what-intro'} data={conceptIntro} />,
        ]
    },
     {
        id:'notation',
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
            current={'/probability/distributions'}
          />,
        ]
    },
     {
        id:'common',
        title:sectionsContent.common.title,
        link:sectionsContent.common.link,
        content:[
          sectionsContent.common.content,
           <GenericTable key={'properties'} tableData={fundamentalPropertiesData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          `@academic[punchline:Every distribution has a CDF that fixes it completely; moments only summarize it, and may not even exist.]@`,
          
        ]
    },
     // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
     // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
     // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    {
        id:'basic',
        title:sectionsContent.basic.title,
        link:'',
        content:[
          sectionsContent.basic.before,
          <div key={11} style={{
                               textAlign: 'center',
                               transform: 'scale(0.85)',
                               transformOrigin: 'center',
                               marginTop:'-30px'
                             }} dangerouslySetInnerHTML={{ 
                               __html: distributionsDiagramsData['two basic types'].svg 
                             }} />,
                             sectionsContent.basic.between,
          <div style={{transform:'scale(0.9)'}} key={1}>
            <TableSplitBreakdown content={distributionsData.basic} key={1} />
            </div>,
            sectionsContent.basic.after,
        ]
    },
    {
        id:'discrete_dist',
        title:sectionsContent.discrete.title,
        link:sectionsContent.discrete.link,
        content:[
          sectionsContent.discrete.before,
          <GenericTable key={2} tableData={discreteDistributionsTypesData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          sectionsContent.discrete.after,
          
        ]
    },
     {
        id:'continuous_dist',
        title:sectionsContent.continuous.title,
        link:sectionsContent.continuous.link,
        content:[
          sectionsContent.continuous.before,
           <GenericTable key={3} tableData={continuousDistributionsTypesData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          sectionsContent.continuous.after,

        ]
    },
     {
        id:'function',
        title:sectionsContent.function.title,
        link:sectionsContent.function.link,
        content:[
          sectionsContent.function.content,
           <div key={'function'} style={{
                              textAlign: 'center',
                              transform: 'scale(0.98)',
                              transformOrigin: 'center',
                              marginTop:'50px',
                              marginLeft:'-150px'
                            }} dangerouslySetInnerHTML={{ 
                              __html:   probabilityFunctionData["Probability Function:General Concept"].svg,
                            }} />,

          sectionsContent.function.after,
                  <div key={'unit-u_function_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_function_0 }} />,
          `The cumulative view collects these bars from the left.`,
        ]
    },

     {
        id:'cdf',
        title:sectionsContent.cdf.title,
        link:sectionsContent.cdf.link,
        content:[
          sectionsContent.cdf.content,
          <Theorem key={'thm-cdf-properties'} id="cdf-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.cdf.contentAfterRule1,
                  <div key={'unit-u_cdf_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_cdf_1 }} />,
          `Why these functions matter is the subject of the closing section.`,
        ]
    },

     {
        id:'matter',
        title:sectionsContent.matter.title,
        link:sectionsContent.matter.link,
        content:[
          sectionsContent.matter.content,
        ]
    },
     {
        id:'pitfalls',
        title:sectionsContent.obj6.title,
        link:'',
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-mistakes'}
            id="distribution-pitfalls"
            title="Common pitfalls with distributions"
            source="/probability/distributions"
            after={sectionsContent.obj6.after}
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
        title:`Probability Distributions FAQ`,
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

     // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },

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
  
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={seoData.title} />
  <meta name="twitter:description" content={seoData.description} />
  
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Learn Math Class" />
  
  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Probability Distributions: Discrete and Continuous",
        "name": seoData.name,
        "description": seoData.description,
        "keywords": seoData.keywords,
        "url": `https://www.learnmathclass.com${seoData.url}`,
        "datePublished": new Date().toISOString(),
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "author": {
          "@type": "Organization",
          "name": "Learn Math Class",
          "url": "https://www.learnmathclass.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Learn Math Class",
          "url": "https://www.learnmathclass.com"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `https://www.learnmathclass.com${seoData.url}`
        },
        "about": [
          {
            "@type": "Thing",
            "name": "Discrete Probability Distributions"
          },
          {
            "@type": "Thing",
            "name": "Continuous Probability Distributions"
          },
          {
            "@type": "Thing",
            "name": "Probability Mass Function"
          },
          {
            "@type": "Thing",
            "name": "Probability Density Function"
          }
        ],
        "educationalLevel": "College",
        "educationalUse": "Learning",
        "teaches": [
          "Understanding discrete and continuous probability distributions",
          "Applying binomial, Poisson, and geometric distributions",
          "Working with normal, exponential, and gamma distributions",
          "Selecting appropriate distribution models for real-world scenarios"
        ]
      })
    }}
  />
  
  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify({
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
            "name": "Probability Distributions",
            "item": `https://www.learnmathclass.com${seoData.url}`
          }
        ]
      })
    }}
  />
</Head>
   {/* <GenericNavbar/> */}
   <br/>
   <br/>
   <br/>
   <br/>
   <OperaSidebar 
           side='right'
           topOffset='55px' 
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Distributions</h1>
   <br/>
   <SectionTableOfContents sections={distributionsSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"
         secondaryNavTitle="Similar Pages in This Section"/>
   <LessonLinks url="/probability/distributions" />
   <br/>
   <br/>
   <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
          backgroundColor="#f2f2f2"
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
   <br/>
   <Sections sections={distributionsSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}


   </>
  )
}