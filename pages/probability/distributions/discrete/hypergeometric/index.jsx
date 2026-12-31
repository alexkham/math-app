

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import HypergeometricDistribution from '@/app/components/visualizations/probability/discrete-distribution/HypergeometricDistributionPMF'
// import HypergeometricDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/HypergeometricDistributionCDF'
// import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
// import HypergeometricCalculator from '@/app/components/calculators/probability/distributions/HypergeometricDistributionCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'

// export async function getStaticProps(){

//   const keyWords = [
//     'hypergeometric distribution',
//     'hypergeometric distribution formula',
//     'sampling without replacement',
//     'hypergeometric PMF',
//     'hypergeometric CDF',
//     'finite population sampling',
//     'hypergeometric mean variance',
//     'hypergeometric distribution calculator',
//     'discrete probability distribution',
//     'card drawing probability',
//     'finite population correction',
//     'hypergeometric vs binomial',
//     'combinatorial probability',
//     'hypergeometric distribution examples'
//   ]

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Hypergeometric Distribution](!/probability/definitions#hypergeometric_distribution) — successes in $n$ draws without replacement
// - [Binomial Distribution](!/probability/definitions#binomial_distribution) — the analogous model for sampling with replacement
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = nK/N$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$ with finite population correction`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind hypergeometric distribution`,
//       content:`
//       The hypergeometric distribution counts the number of successes obtained when sampling without replacement from a finite population. The population contains a fixed number of successes and failures, and each draw permanently alters the composition of the population.

// Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), trials are not [independent](!/probability/independence). The probability of success changes after each draw because items are not returned. The number of draws is fixed in advance, and the [random variable](!/probability/random-variables) counts how many successes appear in the sample.

// This distribution captures situations where resources are limited or where selection without replacement is intrinsic to the experiment. It reflects dependence between outcomes — a key distinction from trial-based models.
//       `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       **Example**:

// Drawing $5$ cards from a standard deck without replacement and counting how many are hearts. Each draw changes the probabilities for subsequent draws, because the deck composition changes.
//       `,
  
  
//     },
//     obj2:{
//       title:`Parameters`,
//       content:`
//       $𝑁$: total population size

// $𝐾$: number of successes in the population

// $𝑛$: number of draws (without replacement), where $𝑛≤𝑁$

// The hypergeometric distribution models the number of successes in $𝑛$ draws from a finite population of size $𝑁$ that contains exactly $𝐾$ successes, without replacement. 

// Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), where each trial is independent, here each draw changes the probabilities — once an item is drawn, it doesn't go back. This dependency is what defines the distribution's behavior.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Support (Range)`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Probability Mass Function (PMF) and Support (Range)`,
//       content:`
//       The **probability mass function (PMF)** of a **hypergeometric distribution** is given by:

// $$P(X = k) = \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}}, \\quad k = \\max(0, n-N+K), \\ldots, \\min(n, K)$$

// where $\\binom{a}{b} = \\frac{a!}{b!(a-b)!}$ is the binomial coefficient.


//  **Sampling Without Replacement**: The hypergeometric distribution models the number of successes when drawing $n$ items without replacement from a finite population of size $N$ containing exactly $K$ success items.

//  **Support (Range of the Random Variable)**:
//   * The random variable $X$ can take on values from $\\max(0, n-N+K)$ to $\\min(n, K)$.
//   * $X = k$ means exactly $k$ successes are drawn in the sample of size $n$.
//   * The lower bound ensures we don't draw more failures than available: $n-k \\leq N-K$
//   * The upper bound ensures we don't draw more successes than available: $k \\leq K$ and $k \\leq n$
//   * The **support** is thus a finite set of non-negative integers.

//  **Logic Behind the Formula**:
//   * $\\binom{K}{k}$: The number of ways to choose $k$ successes from $K$ available successes
//   * $\\binom{N-K}{n-k}$: The number of ways to choose $n-k$ failures from $N-K$ available failures
//   * $\\binom{N}{n}$: The total number of ways to choose $n$ items from $N$ items
//   * The total probability sums to 1:
  
//   $\\sum_{k=\\max(0,n-N+K)}^{\\min(n,K)} P(X = k) = \\sum_{k=\\max(0,n-N+K)}^{\\min(n,K)} \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}} = 1$
  
//   * This follows from Vandermonde's identity.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//  obj5:{
//   title:`Cumulative Distribution Function (CDF)`,
//   content:`
// The [cumulative distribution function (CDF)](!/probability/cdf) of a **hypergeometric distribution** is given by:

// $$F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\frac{\\binom{K}{i}\\binom{N-K}{n-i}}{\\binom{N}{n}}$$

// Where:
// $N$ = total population size
// $K$ = number of success states in the population
// $n$ = number of draws (sample size)
// $k$ = number of observed successes in the sample (where $\\max(0, n-N+K) \\leq k \\leq \\min(n, K)$)

// ### Intuition Behind the Formula

// **Definition**: The [CDF](!/probability/cdf) gives the probability of observing $k$ or fewer successes when drawing $n$ items without replacement from a population of size $N$ containing $K$ success states.

// **Summation of Probabilities**: 
// We sum the individual probabilities from the minimum possible value up to $k$:

// $$P(X \\leq k) = P(X=0) + P(X=1) + P(X=2) + \\cdots + P(X=k)$$

// **Without Replacement Effect**: Unlike the binomial distribution, the hypergeometric CDF accounts for sampling without replacement. Each draw changes the composition of the remaining population, creating dependency between draws.

// **Boundary Conditions**: 
// The support is bounded by physical constraints:
// - Minimum: $\\max(0, n-N+K)$ (can't draw more failures than exist)
// - Maximum: $\\min(n, K)$ (can't draw more successes than exist or more items than drawn)

// **Complementary Probability**: 
// For "more than $k$ successes":

// $$P(X > k) = 1 - F_X(k)$$
//   `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj6: {
//   title: `Expected Value (Mean)`,
//   content: `
// As explained in the [general case for calculating expected value](!/probability/expected-value#general), the expected value of a discrete random variable is computed as a weighted sum where each possible value is multiplied by its probability:

// $$E[X] = \\sum_{x} x \\cdot P(X = x)$$

// For the **hypergeometric distribution**, we apply this general formula to the specific probability mass function of this distribution.

// ### Formula

// $$E[X] = n \\cdot \\frac{K}{N}$$

// Where:
// $N$ = total population size
// $K$ = number of success states in the population
// $n$ = number of draws (sample size)

// ### Derivation and Intuition

// The hypergeometric distribution describes sampling without replacement. Although the draws are not independent, the expected value has a remarkably simple form.

// The proportion of successes in the population is $\\frac{K}{N}$. When drawing $n$ items, each draw has the same marginal probability $\\frac{K}{N}$ of being a success (even though the draws are dependent).

// By symmetry and linearity of expectation, the expected number of successes in $n$ draws is:

// $$E[X] = n \\cdot \\frac{K}{N}$$

// The result $E[X] = n \\cdot \\frac{K}{N}$ captures the intuition that the expected proportion of successes in the sample matches the proportion in the population. If you sample $n$ items from a population where the success rate is $\\frac{K}{N}$, you expect $n \\cdot \\frac{K}{N}$ successes on average.

// ### Example

// Consider drawing 5 cards from a standard deck of 52 cards, counting the number of aces. Here $N = 52$, $K = 4$, and $n = 5$:

// $$E[X] = 5 \\cdot \\frac{4}{52} = \\frac{20}{52} \\approx 0.385$$

// On average, you expect to draw about 0.385 aces in a 5-card hand, which reflects the 4-in-52 proportion of aces in the deck.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj7: {
//   title: `Variance and Standard Deviation`,
//   content: `
// The [variance](!/probability/variance#calculate) of a discrete random variable measures how spread out the values are around the expected value. It is computed as:

// $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\sum_{x} (x - \\mu)^2 P(X = x)$$

// Or using the shortcut formula:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// For the **hypergeometric distribution**, we apply this formula to derive the variance.

// ### Formula

// $$\\mathrm{Var}(X) = n \\cdot \\frac{K}{N} \\cdot \\frac{N-K}{N} \\cdot \\frac{N-n}{N-1}$$

// Where:
// $N$ = total population size
// $K$ = number of success states in the population
// $n$ = number of draws (sample size)

// ### Derivation and Intuition

// The derivation involves computing $\\mathbb{E}[X^2]$ using indicator random variables and accounting for the dependency created by sampling without replacement.

// We know from the expected value section that $\\mu = n \\cdot \\frac{K}{N}$.

// The variance formula can be rewritten to show its relationship to the binomial variance:

// $$\\mathrm{Var}(X) = n \\cdot \\frac{K}{N} \\cdot \\left(1 - \\frac{K}{N}\\right) \\cdot \\frac{N-n}{N-1}$$

// The first three terms $n \\cdot \\frac{K}{N} \\cdot \\left(1 - \\frac{K}{N}\\right)$ match the binomial variance formula with $p = \\frac{K}{N}$.

// The additional factor $\\frac{N-n}{N-1}$ is called the **finite population correction** and is always less than 1. It accounts for the reduction in variance caused by sampling without replacement. As the sample size $n$ approaches the population size $N$, this factor approaches zero, reflecting that sampling the entire population leaves no variability.

// ### Standard Deviation

// $$\\sigma = \\sqrt{n \\cdot \\frac{K}{N} \\cdot \\frac{N-K}{N} \\cdot \\frac{N-n}{N-1}}$$

// ### Example

// Consider drawing 5 cards from a standard deck of 52, counting aces. Here $N = 52$, $K = 4$, $n = 5$:

// $$\\mathrm{Var}(X) = 5 \\cdot \\frac{4}{52} \\cdot \\frac{48}{52} \\cdot \\frac{47}{51}$$

// $$= 5 \\cdot \\frac{1}{13} \\cdot \\frac{12}{13} \\cdot \\frac{47}{51} \\approx 0.331$$

// $$\\sigma \\approx \\sqrt{0.331} \\approx 0.575$$

// The relatively small variance reflects the limited range of possible outcomes (0 to 4 aces) and the constraining effect of sampling without replacement from a finite deck.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj8: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value of $k$ (number of successes in the sample) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

// For the hypergeometric distribution, the mode depends on the parameters $N$, $K$, and $n$:

// The mode is $\\lfloor \\frac{(n+1)(K+1)}{N+2} \\rfloor$

// **Intuition:** The mode sits near the [expected value](!/probability/expected-value) $\\frac{nK}{N}$, representing the most likely number of successes when sampling without replacement. Unlike the [binomial](!/probability/distributions/discrete/binomial) where trials are independent, the hypergeometric mode reflects how depletion of the population affects the probability distribution.

// **Example:** 
// For $N = 50$, $K = 20$, $n = 10$:

// Mode = $\\lfloor \\frac{(10+1)(20+1)}{50+2} \\rfloor = \\lfloor \\frac{11 \\times 21}{52} \\rfloor = \\lfloor 4.44 \\rfloor = 4$

// Getting exactly 4 successes is more likely than any other outcome.

// **Example:** 
// For $N = 100$, $K = 30$, $n = 20$:

// Mode = $\\lfloor \\frac{21 \\times 31}{102} \\rfloor = \\lfloor 6.38 \\rfloor = 6$

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

// For the hypergeometric distribution, there is no simple closed-form expression for the median, but it can be found numerically by solving:

// $$\\sum_{k=0}^{m} \\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}} \\geq 0.5$$

// **Properties of the median:**
// • The median is always close to the mean $\\frac{nK}{N}$
// • For large $N$, the hypergeometric approaches the binomial, and median behavior converges
// • The distribution can be symmetric or skewed depending on parameters

// **Example:**
// For $N = 50$, $K = 25$, $n = 10$:
// Mean = $\\frac{10 \\times 25}{50} = 5$

// The median is 5 (by symmetry, since $K = N/2$)

// **Example:** 
// For $N = 100$, $K = 30$, $n = 20$:
// Mean = $\\frac{20 \\times 30}{100} = 6$

// The median is approximately 6 (close to the mean)

// Unlike continuous distributions where finding the median requires integration, for [discrete](!/probability/distributions/discrete) distributions, the median is found by summing probabilities until reaching 0.5.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     obj9:{
//       title:`Moment Generating Function`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:`Key Properties`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:`Applications and Examples`,
//       content:`      
// ### Practical Example

// Suppose you have a deck of $N = 52$ cards containing $K = 13$ hearts. You draw $n = 5$ cards without replacement. The probability of getting exactly $k = 2$ hearts is:

// $$P(X = 2) = \\frac{\\binom{13}{2} \\binom{52-13}{5-2}}{\\binom{52}{5}} = \\frac{\\binom{13}{2} \\binom{39}{3}}{\\binom{52}{5}} = \\frac{78 \\cdot 9139}{2598960} \\approx 0.274$$

// This means there's about a 27.4% chance of getting exactly 2 hearts when drawing 5 cards from a standard deck.

// Note: When $N$ is very large relative to $n$, the hypergeometric distribution approximates the binomial distribution with $p = \\frac{K}{N}$.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`Interactive Calculator`,
//       content:`
//       This interactive calculator computes probabilities for the hypergeometric distribution, which models sampling without replacement from a finite population. Enter your population size ($N$), number of success items ($K$), and sample size ($n$) to calculate the probability of getting a specific number of successes in your sample. Ideal for card games, quality control sampling, lottery calculations, or any scenario where you're drawing items without putting them back.
      
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj13:{
//       title:`Special / Limiting Cases (optional)`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },
//     obj14:{
//       title:`Related Distributions`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },


//     obj15:{
  
//       title:`Notation Used`,
//       content:`
//       $X \\sim \\text{Hypergeometric}(N, K, n)$ or $X \\sim \\text{Hyp}(N, K, n)$ — **distribution of the random variable**.

// $\\text{Hypergeometric}(N, K, n)$ — **used to denote the distribution itself (not the random variable)**.

// $\\text{H}(N, K, n)$ — **occasionally used in compact form, especially in software or formulas**.

// $P(X = k) = \\frac{\\binom{K}{k} \\binom{N - K}{n - k}}{\\binom{N}{n}}, \\quad \\text{for valid } k$ — **probability mass function (PMF)**, where:

// \t$N$ — total population size

// \t$K$ — number of success states in the population

// \t$n$ — number of draws (sample size) without replacement

// \t$k$ — number of observed successes in the sample

// \t$\\max(0, n - (N - K)) \\leq k \\leq \\min(n, K)$ — valid range for $k$

// \t$\\binom{a}{b} = \\frac{a!}{b!(a-b)!}$ — binomial coefficient

// **Key properties:**

// \t$E[X] = n \\frac{K}{N}$ — expected value (mean)

// \t$\\text{Var}(X) = n \\frac{K}{N} \\frac{N-K}{N} \\frac{N-n}{N-1}$ — variance

// **Relationship to binomial distribution:**

// \t$\\text{Hypergeometric}(N, K, n) \\approx \\text{Binomial}(n, p)$ where $p = \\frac{K}{N}$, when $N$ is large relative to $n$ (sampling with replacement approximation)
      
//       @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj16:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//      links:{
//       decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
//         `,
//         example:`
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Hypergeometric Distribution](!/probability/distributions/discrete/hypergeometric#11) →@
//             `,
//                calculators:`            
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Discrete Distributions Probability Calculators ](!/probability/calculators/discrete-distributions) →@
//         `,
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//   }


//   const introContent = {
//   id: "intro",
//   title: "Hypergeometric Distribution: Sampling Without Replacement",
//   content: `
//   The hypergeometric distribution arises from sampling without replacement from a finite population containing two types of items, typically labeled success and failure. A fixed number of draws is made, and the random variable counts how many successes appear in the sample. Because items are not replaced, each draw changes the probabilities of subsequent draws, introducing dependence between trials — the key distinction from the binomial experiment.
//   `
// }

// const hypergeometricExplanations = {
//   "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query like P(X=k) or P(X≤k)\n2. Enter N (population size) - total items available\n3. Enter K (success states) - how many items in population are 'successes'\n4. Enter n (sample size) - how many items you're drawing\n5. For specific queries, enter k (target successes in your sample)\n6. Click Calculate to see probabilities and distribution",
  
//   "Parameters": "• N (population size): Total number of items in the population\n• K (success states): Number of 'success' items in the population\n• n (sample size): Number of items you draw from the population\n• k (successes in sample): Number of successes you want in your sample\n• K must be ≤ N, and n must be ≤ N",
  
//   "Query types": "• P(X = k): Probability of getting exactly k successes in your sample\n• P(X < k): Probability of getting fewer than k successes\n• P(X ≤ k): Probability of getting k or fewer successes\n• P(X > k): Probability of getting more than k successes\n• P(X ≥ k): Probability of getting k or more successes",
  
//   "Examples": "Card drawing: Draw 5 cards from 52-card deck. To find probability of exactly 3 hearts, enter N=52, K=13 (hearts in deck), n=5 (cards drawn), select P(X=3), enter k=3.\n\nQuality control: Batch of 100 items has 15 defects. Drawing sample of 10, to find probability of at most 2 defects, enter N=100, K=15, n=10, select P(X≤2), enter k=2.\n\nLottery: 50 tickets total, 5 are winners. Buying 8 tickets, to find probability of at least 1 winner, enter N=50, K=5, n=8, select P(X≥1), enter k=1.",
  
//   "Interpretation": "• Mean (μ = n·K/N): Expected number of successes in your sample\n• Variance: Measure of spread, affected by population and sample sizes\n• Std Dev: Typical variation from expected successes\n• Chart: Shows probability distribution - sampling without replacement means finite range of possible outcomes"
// };

//   const faqQuestions = {
//     obj1: {
//       question: "What is the hypergeometric distribution?",
//       answer: "The hypergeometric distribution models the number of successes when sampling without replacement from a finite population. Unlike the binomial distribution, trials are not independent—each draw changes the probability of subsequent draws. It has three parameters: N (population size), K (number of successes in population), and n (sample size)."
//     },
//     obj2: {
//       question: "What is the hypergeometric probability formula?",
//       answer: "The probability of exactly k successes is P(X = k) = C(K,k) × C(N-K,n-k) / C(N,n), where C(a,b) is the binomial coefficient. This formula counts favorable outcomes (ways to choose k successes and n-k failures) divided by total outcomes (ways to choose n items from N)."
//     },
//     obj3: {
//       question: "How do you find the mean of a hypergeometric distribution?",
//       answer: "The mean (expected value) is E[X] = n × K/N, where n is sample size, K is successes in population, and N is population size. This equals the sample size times the proportion of successes in the population, matching intuition that sample proportions reflect population proportions on average."
//     },
//     obj4: {
//       question: "What is the finite population correction?",
//       answer: "The finite population correction factor (N-n)/(N-1) appears in the variance formula and accounts for reduced variability when sampling without replacement. As sample size n approaches population size N, this factor approaches zero—sampling the entire population eliminates randomness. This distinguishes hypergeometric variance from binomial variance."
//     },
//     obj5: {
//       question: "When should you use hypergeometric vs binomial distribution?",
//       answer: "Use hypergeometric when sampling without replacement from a finite population where each draw changes subsequent probabilities. Use binomial when trials are independent with constant success probability. When population N is much larger than sample n (rule of thumb: n < 0.05N), hypergeometric approximates binomial and either can be used."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Hypergeometric Distribution",
//       "description": "Learn the hypergeometric distribution for sampling without replacement. Understand PMF, CDF, mean nK/N, variance with finite population correction.",
//       "url": "https://www.learnmathclass.com/probability/distributions/discrete/hypergeometric",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": {
//         "@type": "EducationalAudience",
//         "educationalRole": "student"
//       },
//       "about": {
//         "@type": "Thing",
//         "name": "Hypergeometric Distribution"
//       },
//       "teaches": [
//         "How the hypergeometric distribution models sampling without replacement",
//         "The probability mass function using combinatorial counting",
//         "Calculating mean as nK/N for finite populations",
//         "The finite population correction factor in variance",
//         "Relationship between hypergeometric and binomial distributions",
//         "Real-world applications like card games and quality control"
//       ],
//       "keywords": keyWords.join(", "),
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "publisher": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString()
//     },

//     breadcrumb: {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       "itemListElement": [
//         {
//           "@type": "ListItem",
//           "position": 1,
//           "name": "Home",
//           "item": "https://www.learnmathclass.com"
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Probability",
//           "item": "https://www.learnmathclass.com/probability"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Distributions",
//           "item": "https://www.learnmathclass.com/probability/distributions"
//         },
//         {
//           "@type": "ListItem",
//           "position": 4,
//           "name": "Discrete",
//           "item": "https://www.learnmathclass.com/probability/distributions/discrete"
//         },
//         {
//           "@type": "ListItem",
//           "position": 5,
//           "name": "Hypergeometric Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/discrete/hypergeometric"
//         }
//       ]
//     },

//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.keys(faqQuestions).map(key => ({
//         "@type": "Question",
//         "name": faqQuestions[key].question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": faqQuestions[key].answer
//         }
//       }))
//     }
//   }


//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          hypergeometricExplanations,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Hypergeometric Distribution: Sampling Without Replacement | Learn Math Class",
//         description: "Learn the hypergeometric distribution for sampling without replacement. Understand PMF, CDF, mean nK/N, variance with finite population correction.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/discrete/hypergeometric",
//         name: "Hypergeometric Distribution"
//       },
        
//        }
//     }
//    }

// export default function HypergeometricDistributionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   hypergeometricExplanations,
//   faqQuestions,
//   schemas
// }) {

    
//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//           sectionsContent.obj0.after,
//         ]
//     },
//     {
//         id:'1',
//         title:sectionsContent.obj1.title,
//         link:sectionsContent.obj1.link,
//         content:[
//            sectionsContent.obj1.content,
//           sectionsContent.links.decide,
//           sectionsContent.obj1.example,
//           sectionsContent.links.example,
//         ]
//     },
//      {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[
//       <div key={'notation-hypergeometric'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//                 {processContent(sectionsContent.obj15.content,)}
//             </div>,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//             <div key={'parameters-hypergeometric'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//                         {processContent( sectionsContent.obj2.content)}
//                     </div>,

//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//            <div key={'pmf-hypergeometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,
//                   <div key={'hypergeometric-pmf-visualization'} style={{transform:'scale(0.8)'}}>
//                   <HypergeometricDistribution/>
//                   </div>
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//            <div key={'hypergeometric-cdf-visualization'} style={{transform:'scale(0.8)'}}>
                  
//                   <HypergeometricDistributionCDF/>
//                   </div>
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//         ]
//     },
//     {
//         id:'7',
//         title:sectionsContent.obj7.title,
//         link:sectionsContent.obj7.link,
//         content:[
//           sectionsContent.obj7.content,
//         ]
//     },
//     {
//         id:'8',
//         title:sectionsContent.obj8.title,
//         link:sectionsContent.obj8.link,
//         content:[
//           sectionsContent.obj8.content,
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//            sectionsContent.obj12.content,
//                     <CalculatorInstructions key={'explanations'} explanations={hypergeometricExplanations}/>,
//                     <div key={'calculator'} style={{marginBottom:'-150px'}}>
//                     <HypergeometricCalculator />,
//                     </div>,
//                     sectionsContent.links.calculators,
//         ]
//     },
// ]

//   return (
//    <>
//    <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
//   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
//   <meta property="og:title" content={seoData.title} />
//   <meta property="og:description" content={seoData.description} />
//   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
//   <meta property="og:type" content="article" />
//   <meta property="og:site_name" content="Learn Math Class" />
  
//   <meta name="twitter:card" content="summary" />
//   <meta name="twitter:title" content={seoData.title} />
//   <meta name="twitter:description" content={seoData.description} />
  
//   <meta name="robots" content="index, follow" />
  
//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.learningResource)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.breadcrumb)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.faq)
//     }}
//   />
// </Head>
//    <br/>
//    <br/>
//    <br/>
//    <br/>
//     <OperaSidebar 
//            side='right'
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          /> 
//    <Breadcrumb/>
//    <br/>
//    <br/>
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Hypergeometric Distribution</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//     secondaryNavMode="siblings"
//     secondaryNavTitle="Other Discrete Distributions" 
   
//    />
//    <br/>
//    <br/>
//    <br/>
//     <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           textColor="#06357a"
//         />
//    <br/>
//      <KeyTermsCard
//   id="0"
//   title={sectionsContent.obj0.title}
//   content={sectionsContent.obj0.content}
//   after={sectionsContent.obj0.after}
//   variant="light"
// />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-23 | 1 table (obj16 summary capstone)


import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../../pages/pages.css'
import Head from 'next/head'
import { processContent } from '@/app/utils/contentProcessor'
import HypergeometricDistribution from '@/app/components/visualizations/probability/discrete-distribution/HypergeometricDistributionPMF'
import HypergeometricDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/HypergeometricDistributionCDF'
import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
import HypergeometricCalculator from '@/app/components/calculators/probability/distributions/HypergeometricDistributionCalculator'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import discreteCdfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/CDFs/discreteCdfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probDistNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-distributions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Related Distributions 2026-11-15: section text written and its map added.
const cm_hypergeometricRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    special: { label: 'special case', color: '#06357A', dash: '' },
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
    link: { label: 'same draws', color: '#64748b', dash: '' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 150,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    nodes: [
      { id: 'bern', name: 'Bernoulli', x: 0, y: 1, href: '/probability/distributions/discrete#bernoulli', text: 'One draw, a success with probability $\\frac{K}{N}$.' },
      { id: 'nhyp', name: 'Negative hypergeometric', x: 1, y: 0, text: 'The number of draws without replacement needed to collect $r$ successes.' },
      { id: 'hyp', name: 'Hypergeometric', x: 1, y: 1, text: 'The number of successes in $n$ draws without replacement from a population of $N$ that holds $K$ successes.' },
      { id: 'bin', name: 'Binomial', x: 2, y: 1, href: '/probability/distributions/discrete/binomial', text: 'The number of successes in $n$ draws when each item is put back, with $p = \\frac{K}{N}$.' },
      { id: 'mhyp', name: 'Multivariate hypergeometric', x: 1, y: 2, text: 'The counts of each kind in the sample when the population holds more than two kinds of item.' },
    ],
    edges: [
      { from: 'bern', to: 'hyp', kind: 'special', label: '$n = 1$', text: 'a sample of one item is a single Bernoulli trial with $p = \\frac{K}{N}$' },
      { from: 'hyp', to: 'bin', kind: 'limit', label: '$N$ large', text: 'as the population grows with $\\frac{K}{N}$ held at $p$, the hypergeometric approaches $\\operatorname{Bin}(n, p)$' },
      { from: 'hyp', to: 'mhyp', kind: 'special', label: 'two kinds', text: 'the hypergeometric is the multivariate hypergeometric with two kinds of item' },
      { from: 'nhyp', to: 'hyp', kind: 'link', label: 'same draws', text: 'the hypergeometric fixes the number of draws and counts successes; the negative hypergeometric fixes the successes and counts draws' },
    ],
  },
};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete/hypergeometric')

  const keyWords = [
    'hypergeometric distribution',
    'hypergeometric distribution formula',
    'sampling without replacement',
    'hypergeometric PMF',
    'hypergeometric CDF',
    'finite population sampling',
    'hypergeometric mean variance',
    'hypergeometric distribution calculator',
    'discrete probability distribution',
    'card drawing probability',
    'finite population correction',
    'hypergeometric vs binomial',
    'combinatorial probability',
    'hypergeometric distribution examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // obj16 — summary capstone: Hypergeometric at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">N (population size), K (successes in population), n (sample size, n ≤ N)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">draws are made without replacement; trials are <em>not</em> independent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k ∈ {max(0, n − N + K), ..., min(n, K)}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bounded by physical availability of successes and failures</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = C(K, k) · C(N − K, n − k) / C(N, n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">favorable combinations over total combinations (Vandermonde&apos;s identity)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(k) = ∑<sub>i ≤ k</sub> C(K, i) · C(N − K, n − i) / C(N, n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no closed form; computed numerically</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = n · K / N</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sample size × population proportion of successes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = n · (K/N) · ((N − K)/N) · ((N − n)/(N − 1))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">binomial variance with p = K/N times the finite-population correction</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Finite population correction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(N − n) / (N − 1) — always ≤ 1; → 0 as n → N</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shrinks variance vs binomial; full census has zero variability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = ⌊(n + 1)(K + 1) / (N + 2)⌋; median ≈ mean, found numerically</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both sit near nK/N; symmetric when K = N/2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Binomial approximation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Hypergeometric(N, K, n) ≈ <a href="/probability/distributions/discrete/binomial" style="${linkStyle}">Binomial</a>(n, K/N) when N ≫ n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rule of thumb: n &lt; 0.05·N — depletion becomes negligible</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">draw 5 cards from 52, count hearts: N = 52, K = 13, n = 5</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 1.25; P(X = 2) ≈ 0.274</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // hypergeometric distribution") — template C, failure first. Running
    // instance: a bag of 5 balls, 2 red, draw 2 without replacement. Old obj1
    // text is kept in sectionsContent.obj1, unused; its three paragraphs, the
    // example box and both link chips are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciBreakTable = ciTableOpen(['red balls in 2 draws', 'binomial guess, p = 2/5', 'actual, without replacement']) +
      ciRow(['0', '(3/5)² = 0.36', '(3/5)(2/4) = 0.30'], { color: '#a4243b', cols: [1] }) +
      ciRow(['1', '2(2/5)(3/5) = 0.48', '0.60'], { shade: true, color: '#a4243b', cols: [1] }) +
      ciRow(['2', '(2/5)² = 0.16', '(2/5)(1/4) = 0.10'], { last: true, color: '#a4243b', cols: [1] }) +
      '</tbody></table>'
    const ciShiftTable = ciTableOpen(['bag before the draw', 'chance the next ball is red']) +
      ciRow(['first draw: 2 red, 3 white', '2/5 = 0.40']) +
      ciRow(['after a red: 1 red, 3 white', '1/4 = 0.25'], { shade: true }) +
      ciRow(['after a white: 2 red, 2 white', '2/4 = 0.50'], { last: true }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Hypergeometric Distribution](!/probability/definitions#hypergeometric_distribution) — successes in $n$ draws without replacement
- [Binomial Distribution](!/probability/definitions#binomial_distribution) — the analogous model for sampling with replacement
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = nK/N$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$ with finite population correction`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind hypergeometric distribution`,
      content:`
      The hypergeometric distribution counts the number of successes obtained when sampling without replacement from a finite population. The population contains a fixed number of successes and failures, and each draw permanently alters the composition of the population.

Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), trials are not [independent](!/probability/independence). The probability of success changes after each draw because items are not returned. The number of draws is fixed in advance, and the [random variable](!/probability/random-variables) counts how many successes appear in the sample.

This distribution captures situations where resources are limited or where selection without replacement is intrinsic to the experiment. It reflects dependence between outcomes — a key distinction from trial-based models.
      `,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Drawing $5$ cards from a standard deck without replacement and counting how many are hearts. Each draw changes the probabilities for subsequent draws, because the deck composition changes.]@
      `,
  
  
    },
    obj2:{
      title:`Parameters`,
      content:`
      $N$: total population size

$K$: number of successes in the population

$n$: number of draws (without replacement), where $n≤N$

The hypergeometric distribution models the number of successes in $n$ draws from a finite population of size $N$ that contains exactly $K$ successes, without replacement. 

Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), where each trial is independent, here each draw changes the probabilities — once an item is drawn, it doesn't go back. This dependency is what defines the distribution's behavior.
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
      The **probability mass function (PMF)** of a **hypergeometric distribution** is given by:

@academic[formula_callout:Hypergeometric PMF
$$P(X = k) = \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}}, \\quad k = \\max(0, n-N+K), \\ldots, \\min(n, K)$$
/probability/formulas#hypergeometric_pmf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

where $\\binom{a}{b} = \\frac{a!}{b!(a-b)!}$ is the binomial coefficient.


 **Sampling Without Replacement**: The hypergeometric distribution models the number of successes when drawing $n$ items without replacement from a finite population of size $N$ containing exactly $K$ success items.

 **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values from $\\max(0, n-N+K)$ to $\\min(n, K)$.
  * $X = k$ means exactly $k$ successes are drawn in the sample of size $n$.
  * The lower bound ensures we don't draw more failures than available: $n-k \\leq N-K$
  * The upper bound ensures we don't draw more successes than available: $k \\leq K$ and $k \\leq n$
  * The **support** is thus a finite set of non-negative integers.

 **Logic Behind the Formula**:
  * $\\binom{K}{k}$: The number of ways to choose $k$ successes from $K$ available successes
  * $\\binom{N-K}{n-k}$: The number of ways to choose $n-k$ failures from $N-K$ available failures
  * $\\binom{N}{n}$: The total number of ways to choose $n$ items from $N$ items
  * The total probability sums to 1:
  
  $\\sum_{k=\\max(0,n-N+K)}^{\\min(n,K)} P(X = k) = \\sum_{k=\\max(0,n-N+K)}^{\\min(n,K)} \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}} = 1$
  
  * This follows from Vandermonde's identity.
      `,
      before:``,
      after:``,
      link:'',
  
    },
 obj5:{
  title:`Cumulative Distribution Function (CDF)`,
  content:`
The [cumulative distribution function (CDF)](!/probability/cdf) of a **hypergeometric distribution** is given by:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\frac{\\binom{K}{i}\\binom{N-K}{n-i}}{\\binom{N}{n}}$$]@

Where:
$N$ = total population size
$K$ = number of success states in the population
$n$ = number of draws (sample size)
$k$ = number of observed successes in the sample (where $\\max(0, n-N+K) \\leq k \\leq \\min(n, K)$)

### Intuition Behind the Formula

**Definition**: The [CDF](!/probability/cdf) gives the probability of observing $k$ or fewer successes when drawing $n$ items without replacement from a population of size $N$ containing $K$ success states.

**Summation of Probabilities**: 
We sum the individual probabilities from the minimum possible value up to $k$:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\leq k) = P(X=0) + P(X=1) + P(X=2) + \\cdots + P(X=k)$$]@

**Without Replacement Effect**: Unlike the binomial distribution, the hypergeometric CDF accounts for sampling without replacement. Each draw changes the composition of the remaining population, creating dependency between draws.

**Boundary Conditions**: 
The support is bounded by physical constraints:
- Minimum: $\\max(0, n-N+K)$ (can't draw more failures than exist)
- Maximum: $\\min(n, K)$ (can't draw more successes than exist or more items than drawn)

**Complementary Probability**: 
For "more than $k$ successes":

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X > k) = 1 - F_X(k)$$]@

@academic[pitfall,aside:true,width:35%:Treating at least as more than
For at least one ace in a five-card hand, writing $1 - F_X(1)$ also removes the hands with exactly one ace, giving $P(X \\geq 2) \\approx 0.042$. The right cut is $1 - F_X(0) \\approx 0.341$.
[Read more](!#pitfall-treating-at-least-as-more-than)]@

The complement rule above covers one wording, and questions use several: "more than", "at least", "fewer than" and "at most". The count of successes takes only whole-number values, so each wording keeps a different set of counts, and the complement keeps the counts on the other side of that line. The CDF is then read at the last count that falls outside the event.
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

For the **hypergeometric distribution**, we apply this general formula to the specific probability mass function of this distribution.

### Formula`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$N$ = total population size
$K$ = number of success states in the population
$n$ = number of draws (sample size)

### Derivation and Intuition

The hypergeometric distribution describes sampling without replacement. Although the draws are not independent, the expected value has a remarkably simple form.

The proportion of successes in the population is $\\frac{K}{N}$.

`,
  contentAfterRule1AfterRule2: `

By symmetry and linearity of expectation, the expected number of successes in $n$ draws is:

@academic[formula_callout:Hypergeometric Mean
$$E[X] = n \\cdot \\frac{K}{N}$$
/probability/formulas#hypergeometric_mean]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


The result $E[X] = n \\cdot \\frac{K}{N}$ captures the intuition that the expected proportion of successes in the sample matches the proportion in the population. If you sample $n$ items from a population where the success rate is $\\frac{K}{N}$, you expect $n \\cdot \\frac{K}{N}$ successes on average.

The same relation can be read in the other direction. In some studies the population size $N$ is the unknown, while the number of marked items $K$ and the sample size $n$ are chosen in advance and the number of marked items in the sample is observed. Since that count tends to land near its mean, a single sample already says something about the size of the whole population.

### Example

Consider drawing 5 cards from a standard deck of 52 cards, counting the number of aces. Here $N = 52$, $K = 4$, and $n = 5$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = 5 \\cdot \\frac{4}{52} = \\frac{20}{52} \\approx 0.385$$]@

On average, you expect to draw about 0.385 aces in a 5-card hand, which reflects the 4-in-52 proportion of aces in the deck.

To compute the expected value of a hypergeometric distribution for your own parameters, step by step, use the [hypergeometric expected value calculator](!/probability/calculators/expected-value/hypergeometric).

@academic[punchline:Draws without replacement depend on each other, yet the sample's expected share of successes is exactly the population's share.]@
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

For the **hypergeometric distribution**, we apply this formula to derive the variance.

### Formula`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$N$ = total population size
$K$ = number of success states in the population
$n$ = number of draws (sample size)

### Derivation and Intuition

The derivation involves computing $\\mathbb{E}[X^2]$ using [indicator random variables](!/probability/indicators) and accounting for the dependency created by sampling without replacement.

We know from the expected value section that $\\mu = n \\cdot \\frac{K}{N}$.

The variance formula can be rewritten to show its relationship to the binomial variance:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = n \\cdot \\frac{K}{N} \\cdot \\left(1 - \\frac{K}{N}\\right) \\cdot \\frac{N-n}{N-1}$$]@

The first three terms $n \\cdot \\frac{K}{N} \\cdot \\left(1 - \\frac{K}{N}\\right)$ match the binomial variance formula with $p = \\frac{K}{N}$.

The additional factor $\\frac{N-n}{N-1}$ is called the **finite population correction** and is less than 1 whenever $n > 1$. It accounts for the reduction in variance caused by sampling without replacement. As the sample size $n$ approaches the population size $N$, this factor approaches zero, reflecting that sampling the entire population leaves no variability.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{n \\cdot \\frac{K}{N} \\cdot \\frac{N-K}{N} \\cdot \\frac{N-n}{N-1}}$$]@

### Example

Consider drawing 5 cards from a standard deck of 52, counting aces. Here $N = 52$, $K = 4$, $n = 5$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = 5 \\cdot \\frac{4}{52} \\cdot \\frac{48}{52} \\cdot \\frac{47}{51}$$]@

@academic[formula_callout:Variance and Standard Deviation
$$= 5 \\cdot \\frac{1}{13} \\cdot \\frac{12}{13} \\cdot \\frac{47}{51} \\approx 0.327$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma \\approx \\sqrt{0.327} \\approx 0.572$$]@

@academic[pitfall,aside:true,width:35%:Leaving out the correction factor
Dropping $\\frac{47}{51}$ gives the binomial variance $5 \\cdot \\frac{1}{13} \\cdot \\frac{12}{13} = \\frac{60}{169} \\approx 0.355$, too large for cards that are not put back. With the factor, $\\mathrm{Var}(X) \\approx 0.33$.
[Read more](!#pitfall-leaving-out-the-correction-factor)]@

The relatively small variance reflects the limited range of possible outcomes (0 to 4 aces) and the constraining effect of sampling without replacement from a finite deck.
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value of $k$ (number of successes in the sample) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

For the hypergeometric distribution, the mode depends on the parameters $N$, $K$, and $n$:

The mode is $\\lfloor \\frac{(n+1)(K+1)}{N+2} \\rfloor$


**Intuition:** The mode sits near the [expected value](!/probability/expected-value) $\\frac{nK}{N}$, representing the most likely number of successes when sampling without replacement. Unlike the [binomial](!/probability/distributions/discrete/binomial) where trials are independent, the hypergeometric mode reflects how depletion of the population affects the probability distribution.

A lottery draw fits this setting directly. The draw picks the winning numbers, which play the role of the $K$ successes among the $N$ numbers on offer, and a ticket is a sample of $n$ numbers chosen without repeats. The number of matches on the ticket is then a hypergeometric count, and the mode formula applies to it as to any other choice of $N$, $K$ and $n$.

@academic[example:Example
For $N = 50$, $K = 20$, $n = 10$:

Mode = $\\lfloor \\frac{(10+1)(20+1)}{50+2} \\rfloor = \\lfloor \\frac{11 \\times 21}{52} \\rfloor = \\lfloor 4.44 \\rfloor = 4$

Getting exactly 4 successes is more likely than any other outcome.]@

@academic[example:Example
For $N = 100$, $K = 30$, $n = 20$:

Mode = $\\lfloor \\frac{21 \\times 31}{102} \\rfloor = \\lfloor 6.38 \\rfloor = 6$]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

For the hypergeometric distribution, there is no simple closed-form expression for the median, but it can be found numerically by solving:

@academic[formula_callout:Mode and Median
$$\\sum_{k=0}^{m} \\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}} \\geq 0.5$$]@

**Properties of the median:**
• The median is always close to the mean $\\frac{nK}{N}$
• For large $N$, the hypergeometric approaches the binomial, and median behavior converges
• The distribution can be symmetric or skewed depending on parameters

@academic[example:Example
For $N = 50$, $K = 25$, $n = 10$:
Mean = $\\frac{10 \\times 25}{50} = 5$

The median is 5 (by symmetry, since $K = N/2$)]@

@academic[example:Example
For $N = 100$, $K = 30$, $n = 20$:
Mean = $\\frac{20 \\times 30}{100} = 6$

The median is approximately 6 (close to the mean)]@

Unlike continuous distributions where finding the median requires integration, for [discrete](!/probability/distributions/discrete) distributions, the median is found by summing probabilities until reaching 0.5.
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

Suppose you have a deck of $N = 52$ cards containing $K = 13$ hearts. You draw $n = 5$ cards without replacement. The probability of getting exactly $k = 2$ hearts is:

@academic[formula_callout:Applications and Examples
$$P(X = 2) = \\frac{\\binom{13}{2} \\binom{52-13}{5-2}}{\\binom{52}{5}} = \\frac{\\binom{13}{2} \\binom{39}{3}}{\\binom{52}{5}} = \\frac{78 \\cdot 9139}{2598960} \\approx 0.274$$]@

@academic[pitfall,aside:true,width:35%:Treating the draws as independent
Using the binomial with $p = \\frac{13}{52} = \\frac{1}{4}$ gives $\\binom{5}{2}(0.25)^2(0.75)^3 \\approx 0.264$, as if each card went back. Without replacement the count of hands gives $P(X = 2) \\approx 0.274$.
[Read more](!#pitfall-treating-the-draws-as-independent)]@

This means there's about a 27.4% chance of getting exactly 2 hearts when drawing 5 cards from a standard deck.

Each heart that is drawn leaves one fewer heart in the deck, so the chance of a heart on the next card depends on the cards already drawn. The three binomial coefficients count whole hands instead of multiplying chances draw by draw, and that is how the formula keeps track of the shrinking deck.

Note: When $N$ is very large relative to $n$, the hypergeometric distribution approximates the binomial distribution with $p = \\frac{K}{N}$.
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`Interactive Calculator`,
      content:`
      This interactive calculator computes probabilities for the hypergeometric distribution, which models sampling without replacement from a finite population. Enter your population size ($N$), number of success items ($K$), and sample size ($n$) to calculate the probability of getting a specific number of successes in your sample. Ideal for card games, quality control sampling, lottery calculations, or any scenario where you're drawing items without putting them back.
      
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
The hypergeometric distribution belongs to sampling without replacement. Its relatives come from putting the items back, from drawing a single item, from sorting the population into more than two kinds, or from drawing until a target is met.

### Binomial: the same sample with replacement

Put each item back before the next draw and the draws become independent, each a success with probability $p = \\frac{K}{N}$. The count of successes is then [binomial](!/probability/distributions/discrete/binomial). Both distributions have the mean $n \\cdot \\frac{K}{N}$; the hypergeometric variance is smaller by the factor $\\frac{N-n}{N-1}$. As the population grows with the share of successes held at $p$, that factor goes to $1$ and the probabilities agree:`,
  contentAfterRule4: `
For $5$ cards from a deck of $52$ the two already differ only a little: two hearts have probability about $0.274$ without replacement and $0.264$ with it.

### Bernoulli: a single draw

With $n = 1$ the sample is one item, a success with probability $\\frac{K}{N}$, which is a [Bernoulli](!/probability/distributions/discrete#bernoulli) trial. The same holds for every single draw of a larger sample when it is looked at on its own: the third card dealt is a heart with probability $\\frac{13}{52}$, like the first. The draws depend on one another, but each has the same chance of success, and that is why the mean is $n \\cdot \\frac{K}{N}$.

### Multivariate hypergeometric: more than two kinds

Let the population hold $m$ kinds of item, $K_1, K_2, \\ldots, K_m$ of each, with $K_1 + \\cdots + K_m = N$. The chance that a sample of $n$ holds $k_1$ of the first kind, $k_2$ of the second, and so on, is

@academic[formula_callout:Related Distributions
$$P(X_1 = k_1, \\ldots, X_m = k_m) = \\frac{\\binom{K_1}{k_1}\\binom{K_2}{k_2} \\cdots \\binom{K_m}{k_m}}{\\binom{N}{n}}$$]@

where $k_1 + \\cdots + k_m = n$. A $5$-card hand with exactly two hearts, two spades and one card of another suit has probability $\\frac{\\binom{13}{2}\\binom{13}{2}\\binom{26}{1}}{\\binom{52}{5}} = \\frac{158184}{2598960} \\approx 0.061$. The ordinary hypergeometric is the case $m = 2$: successes and everything else.

### Negative hypergeometric: drawing until a target is met

Fix the number of successes wanted, $r$, and draw without replacement until they have all appeared. The number of draws follows the negative hypergeometric distribution. It stands to the hypergeometric as the [negative binomial](!/probability/distributions/discrete/negative-binomial) stands to the binomial: the first of each pair fixes the successes and counts draws, the second fixes the draws and counts successes.

Of these, the binomial link is used most: when the sample is a small part of the population, the simpler binomial formula can stand in for the hypergeometric one.
`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    notation:{

      title:`Hypergeometric Notation`,
      lead:`Four letters, two sizes: the hypergeometric's marks run on a case system — capitals for the population, lowercase for the sample — and its pmf is the only one in the family with no probability parameter anywhere in sight. The declaration, the three-coefficient fraction, and the clamped support each carry part of the without-replacement story. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); the coefficients and their spellings from [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation); $E[X]$ and $\\operatorname{Var}(X)$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'four-letter-system',
          tex:`$X \\sim \\operatorname{Hyp}(N, K, n)$`,
          read:`hypergeometric with population N, K successes among them, and n draws`,
          means:`Three slots and a case system: capital $N$ and $K$ describe the **population** (its size, and the successes it contains), lowercase $n$ and $k$ describe the **sample** (its size, and the successes observed) — the letter case is the mnemonic, population above, sample below. Spellings run $\\operatorname{Hypergeometric}$, $\\operatorname{Hyp}$, compact $H$.`,
          cases:`Both the letters and their order drift between sources — some write $(N, n, K)$, and software renames the slots outright — so the safe reading is by **role**, not position: find the population size, the success count, the draw count, and map them onto the source's letters before using any formula.`,
          confusedWith:`The binomial's $n$ and $k$. The lowercase pair means the same thing in both families, but the hypergeometric's capitals have no binomial counterpart — carrying $K$ into a binomial formula, or reading the binomial's $n$ as a population, crosses the with/without-replacement line the case system exists to guard.`,
        },
        {
          id:'three-coefficient-pmf',
          tex:`$P(X{=}k) = \\dfrac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$`,
          read:`choose the successes, choose the failures, over all ways to choose the sample`,
          means:`Three [coefficients](!/combinatorics/binomial-coefficient#notation) tell the whole story: $k$ successes from the $K$ available, $n{-}k$ failures from the $N{-}K$ available, divided by every possible sample. The formula's loudest feature is an absence — **no probability parameter appears**: without replacement there is no fixed $p$, and pure counting replaces it.`,
          cases:`When the population dwarfs the sample, $p = K/N$ emerges as a ratio and $\\operatorname{Hyp}(N, K, n) \\approx \\operatorname{Bin}(n, K/N)$ — the [binomial](!/probability/distributions/discrete/binomial#15) as the with-replacement limit; the variance's extra factor $\\tfrac{N-n}{N-1}$, the **finite-population correction**, is the mark that measures exactly how far from that limit a given setup sits.`,
          confusedWith:`A product of probabilities. The three-coefficient fraction is counting, not multiplying chances — importing the binomial's $p^k q^{n-k}$ intuition here double-books the changing composition of the urn after every draw.`,
        },
        {
          id:'clamped-support',
          tex:`$\\max(0,\\, n - (N - K)) \\le k \\le \\min(n, K)$`,
          read:`k runs only where the draw is feasible: fenced below and above`,
          means:`The family's most intricate support clause: $\\min(n, K)$ fences the top — you cannot observe more successes than you drew, nor than exist — and $\\max(0, n - (N-K))$ fences the bottom — once the failures run out, further draws are forced to be successes. The clamps are the feasibility logic written as marks.`,
          cases:`The family now shows three support styles side by side: the [binomial's](!/probability/distributions/discrete/binomial#15) closed list $k = 0, \\ldots, n$, the [Poisson's](!/probability/distributions/discrete/poisson#15) open ellipsis, and the hypergeometric's computed clamps — reading the support line first is the fastest identification of which family a formula belongs to.`,
          confusedWith:`The simple $0 \\le k \\le n$. Using the binomial's range silently assigns probability to impossible draws — the lower clamp in particular is routinely forgotten, and every formula summed over the wrong support quietly leaks mass.`,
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
  
      title:`Hypergeometric at a Glance`,
      content:`This summary gathers the hypergeometric distribution on one card of ten rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the population size, the successes it holds, the sample size, and the counts a sample can contain. Then come the probability of an exact count, the running total up to a count, the mean, the variance and the correction factor that sampling without replacement brings, and the mode and median. The last rows give the binomial approximation for large populations and the card-drawing example.`,
      formulaSheetAfter: `Every probability here is a count of hands: favorable choices of successes and failures over all possible samples. The correction factor is the one thing that separates the variance from the binomial one, and it fades as the population grows large next to the sample.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj17:{
      title:`Common Pitfalls`,
      content:`Three mistakes come up again and again in hypergeometric problems. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip miscounts the event or treats the draws as if each item went back. At least $k$ includes $k$ itself, the variance carries the correction factor $\\frac{N - n}{N - 1}$, and the chance on each draw changes as items are removed. Taking the whole population as the sample, or looking at an extreme count, catches each slip.`,
      link:'',
    },
     links:{
      decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
        `,
        example:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Hypergeometric Distribution](!/probability/distributions/discrete/hypergeometric#11) →@
            `,
               calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Open the Hypergeometric Distribution Calculator and Visualizer](!/probability/visual-tools/distributions/hypergeometric) →@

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
  title: "Hypergeometric Distribution: Sampling Without Replacement",
  content: `
  The hypergeometric distribution arises from sampling without replacement from a finite population containing two types of items, typically labeled success and failure. A fixed number of draws is made, and the random variable counts how many successes appear in the sample. Because items are not replaced, each draw changes the probabilities of subsequent draws, introducing dependence between trials — the key distinction from the binomial experiment.
  `
}

const hypergeometricExplanations = {
  "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query like P(X=k) or P(X≤k)\n2. Enter N (population size) - total items available\n3. Enter K (success states) - how many items in population are 'successes'\n4. Enter n (sample size) - how many items you're drawing\n5. For specific queries, enter k (target successes in your sample)\n6. Click Calculate to see probabilities and distribution",
  
  "Parameters": "• N (population size): Total number of items in the population\n• K (success states): Number of 'success' items in the population\n• n (sample size): Number of items you draw from the population\n• k (successes in sample): Number of successes you want in your sample\n• K must be ≤ N, and n must be ≤ N",
  
  "Query types": "• P(X = k): Probability of getting exactly k successes in your sample\n• P(X < k): Probability of getting fewer than k successes\n• P(X ≤ k): Probability of getting k or fewer successes\n• P(X > k): Probability of getting more than k successes\n• P(X ≥ k): Probability of getting k or more successes",
  
  "Examples": "Card drawing: Draw 5 cards from 52-card deck. To find probability of exactly 3 hearts, enter N=52, K=13 (hearts in deck), n=5 (cards drawn), select P(X=3), enter k=3.\n\nQuality control: Batch of 100 items has 15 defects. Drawing sample of 10, to find probability of at most 2 defects, enter N=100, K=15, n=10, select P(X≤2), enter k=2.\n\nLottery: 50 tickets total, 5 are winners. Buying 8 tickets, to find probability of at least 1 winner, enter N=50, K=5, n=8, select P(X≥1), enter k=1.",
  
  "Interpretation": "• Mean (μ = n·K/N): Expected number of successes in your sample\n• Variance: Measure of spread, affected by population and sample sizes\n• Std Dev: Typical variation from expected successes\n• Chart: Shows probability distribution - sampling without replacement means finite range of possible outcomes"
};

  // FAQ pass: the definition, the PMF, the mean and "when to use" each name
  // their own h2. Kept the finite population correction — a named quantity
  // under a heading reading only "Variance and Standard Deviation" — and
  // added the notation section's three traps: the missing p, the two-level
  // letter case, and the clamped support.
  // FAQ pass 2026-10-31: kept all four. Added capture-recapture (fact box
  // under Expected Value), each draw having the same chance K/N (theorem box
  // under Expected Value, checked on the page's own 5-ball bag) and the 6/49
  // lottery match counts (fact box under Mode and Median).
  const faqQuestions = {
    obj1: {
      question: "Why is there no p in the hypergeometric formula?",
      answer: "Because without replacement there is no fixed success probability. Each draw changes the urn's composition, so the chance of a success depends on what came before — nothing constant is left for p to name. Pure counting replaces it: three coefficients, no probabilities. When the population dwarfs the sample, K/N emerges as an effective p and the [binomial](!/probability/distributions/discrete/binomial#15) takes over.",
      sectionId: "4"
    },
    obj2: {
      question: "What is the finite population correction?",
      answer: "The factor (N − n)/(N − 1) in the hypergeometric variance. It measures how far sampling without replacement departs from sampling with replacement: when the sample is a tiny fraction of the population it sits near 1 and the variance matches the binomial's; when n reaches N it hits 0 — sampling everything leaves nothing to vary.",
      sectionId: "7"
    },
    obj3: {
      question: "What do N, K, n and k mean?",
      answer: "Case marks the level: capital N and K describe the population — its size and the successes it contains — while lowercase n and k describe the sample, its size and the successes observed. But letters and their order drift between sources, and software renames the slots outright. Read by role rather than position: find the population size, the success count, the draw count.",
      sectionId: "15"
    },
    obj4: {
      question: "Why doesn't the hypergeometric support start at 0?",
      answer: "It often does, but not always. The lower bound is max(0, n − (N − K)): once the failures in the population run out, further draws are forced to be successes, so a minimum becomes unavoidable. The top is min(n, K) — you cannot observe more successes than you drew or than exist. Using the binomial's 0 to n assigns probability to impossible draws.",
      sectionId: "15"
    },
    obj5: {
      question: "How do you estimate a population size by capture and recapture?",
      answer: "Tag $K$ animals and release them, then catch $n$ and count the tagged ones, $k$. The count has mean $n \\cdot \\frac{K}{N}$, so setting $k = n \\cdot \\frac{K}{N}$ and solving gives $N \\approx \\frac{nK}{k}$. With $100$ fish tagged and $5$ tagged fish in a later catch of $50$, the lake holds about $\\frac{50 \\cdot 100}{5} = 1000$ fish. The estimate assumes the tagged fish mix back in and are as easy to catch as the rest.",
      sectionId: "6"
    },
    obj6: {
      question: "Does every draw have the same chance of success without replacement?",
      answer: "Yes, before anything is seen: each draw on its own is a success with probability $\\frac{K}{N}$; only the chances given earlier draws change. In the bag with 2 red balls out of 5, the second draw is red with probability $\\frac{2}{5} \\cdot \\frac{1}{4} + \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{2}{5}$, the same as the first. That is why the mean $n \\cdot \\frac{K}{N}$ matches the binomial's, while the variance, which feels the dependence, does not.",
      sectionId: "6"
    },
    obj7: {
      question: "What are the chances of matching numbers in a 6-from-49 lottery?",
      answer: "The number of matches on a ticket is hypergeometric with $N = 49$, $K = 6$, $n = 6$, and the most likely result is none: a ticket matches no drawn number about 43.6% of the time and exactly one about 41.3%. Three matches come up about 1.8% of the time, and all six once in $\\binom{49}{6} = 13{,}983{,}816$ tickets. The mode formula agrees: $\\lfloor \\frac{7 \\cdot 7}{51} \\rfloor = 0$.",
      sectionId: "8"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Hypergeometric Distribution",
      "description": "Learn the hypergeometric distribution for sampling without replacement. Understand PMF, CDF, mean nK/N, variance with finite population correction.",
      "url": "https://www.learnmathclass.com/probability/distributions/discrete/hypergeometric",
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
        "name": "Hypergeometric Distribution"
      },
      "teaches": [
        "How the hypergeometric distribution models sampling without replacement",
        "The probability mass function using combinatorial counting",
        "Calculating mean as nK/N for finite populations",
        "The finite population correction factor in variance",
        "Relationship between hypergeometric and binomial distributions",
        "Real-world applications like card games and quality control"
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
          "name": "Hypergeometric Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete/hypergeometric"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const hgC = (n, k) => { if (k < 0 || k > n) return 0; let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
  const hgH = (k) => hgC(8, k) * hgC(12, 10 - k) / hgC(20, 10);
  const hgB = (k) => hgC(10, k) * 0.4 ** k * 0.6 ** (10 - k);
  const hgPx = (k) => k / 10.5 * 388;
  const hgBars = [].concat(
    Array.from({ length: 11 }, (_, k) => ({ from: 0, to: hgB(k), color: 'f', dx: hgPx(k) - 4 })),
    Array.from({ length: 9 }, (_, k) => ({ from: 0, to: hgH(k), color: 'r', dx: hgPx(k) + 4 })));
  const fpHyperVsBinom = { kind: 'pieces', svgTitle: 'Drawing 10 from 20 items with 8 successes, without replacement, against the binomial with p = 0.4: same mean 4, narrower spread', xRange: [-0.5, 10], yRange: [0, 0.4], xLetter: 'k',
    pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }],
    yBars: hgBars,
    notes: [{ x: 6.2, y: 0.37, text: 'blue: binomial, n = 10, p = 0.4', pos: 'e', color: 'f' }, { x: 6.2, y: 0.34, text: 'amber: 10 of N = 20, K = 8', pos: 'e', color: 'r' }, { x: 6.2, y: 0.31, text: 'same mean 4', pos: 'e' }, { x: 6.2, y: 0.28, text: 'variance 2.4 vs 1.26', pos: 'e' }],
    caption: 'Without replacement the counts bunch closer to the mean' };
  const conceptIntroFigures = {
    breakTable: ciBreakTable,
    shiftTable: ciShiftTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: discretePmfDiagrams.hypergeometric,
      caption: 'Hypergeometric PMF, N = 50, K = 20, n = 10',
      text: 'The bars count successes in 10 draws without replacement from a population of 50 that holds 20 successes; the peak is at 4, the value of nK over N, and the bars vanish beyond the smaller of n and K. Each height is a ratio of binomial coefficients. Change N, K and n and watch the range and the peak move on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_5_1: demoUnitFrame({
      svg: discreteCdfDiagrams.hypergeometric,
      caption: 'Hypergeometric CDF, N = 50, K = 20, n = 10',
      text: 'The staircase accumulates the PMF and reaches 1 at the last possible count. It sits close to the binomial staircase with p equal to K over N, and the two merge as N grows because drawing without replacement then barely changes the odds. Compare it with the binomial step pattern on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    hyperVsBinom: demoUnitFrame({
      svg: renderFunctionPlotV4(fpHyperVsBinom),
      caption: 'Without replacement against with replacement',
      text: 'Ten draws from a population of 20 items, 8 of them successes. Amber bars: drawing without replacement (hypergeometric). Blue bars: the binomial with the same n = 10 and p = 8/20 = 0.4, as if each item were put back. Both have mean 4, but the amber bars are taller in the middle and thinner in the tails: the variance falls from 2.4 to 2.4 &#183; (20 &#8722; 10)/(20 &#8722; 1) &#8776; 1.26.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-at-least-as-more-than', name: `Treating at least as more than`, errorAt: 0,
        what: `The question asks for at least $k$ successes, and the complement rule for more than $k$ is used, so the CDF is read at $k$ instead of at $k - 1$.`,
        wrong: [`For at least one ace in a five-card hand ($N = 52$, $K = 4$, $n = 5$),
$$P(X \\geq 1) = 1 - F_X(1)$$
$$\\approx 1 - (0.659 + 0.299) = 0.042$$`],
        right: [`At least one ace means $1$, $2$, $3$ or $4$ aces, so the complement is a hand with no ace at all.`, `$$P(X \\geq 1) = 1 - F_X(0)$$
$$= 1 - \\frac{\\binom{48}{5}}{\\binom{52}{5}} = 1 - \\frac{1712304}{2598960}$$
$$\\approx 0.341$$`],
        why: `The rules $1 - F_X(k)$ and $1 - F_X(k-1)$ differ by a single symbol, and for continuous variables the difference between $>$ and $\\geq$ never matters, so the habit of ignoring it carries over.`,
        check: `The event contains the hands with exactly one ace, and those alone have probability $\\frac{4 \\cdot \\binom{48}{4}}{\\binom{52}{5}} = \\frac{778320}{2598960} \\approx 0.299$. An answer below that, such as $0.042$, cannot be right.` },
      { id: 'leaving-out-the-correction-factor', name: `Leaving out the correction factor`, errorAt: 0,
        what: `The variance of a sample drawn without replacement is computed with the binomial formula $np(1-p)$ and $p = \\frac{K}{N}$, and the factor $\\frac{N-n}{N-1}$ is left out.`,
        wrong: [`For the number of aces in five cards,
$$\\mathrm{Var}(X) = 5 \\cdot \\frac{4}{52} \\cdot \\frac{48}{52} = \\frac{60}{169} \\approx 0.355$$`],
        right: [`The cards are not put back, so the finite population correction applies.`, `$$\\mathrm{Var}(X) = \\frac{60}{169} \\cdot \\frac{47}{51} = \\frac{940}{2873}$$
$$\\approx 0.33$$`],
        why: `The mean $n \\cdot \\frac{K}{N}$ is the same as the binomial mean with $p = \\frac{K}{N}$, so it is natural to expect the variance to match as well. Only the variance feels the dependence between the draws.`,
        check: `Take the whole population as the sample, $n = N$. Drawing all $52$ cards always gives $4$ aces, so the variance must be $0$. The correction factor $\\frac{52-52}{51}$ gives exactly $0$, while the binomial formula gives $52 \\cdot \\frac{1}{13} \\cdot \\frac{12}{13} = \\frac{48}{13} \\approx 3.69$.` },
      { id: 'treating-the-draws-as-independent', name: `Treating the draws as independent`, errorAt: 0,
        what: `The probability of $k$ successes in draws without replacement is computed with the binomial formula, as if every draw had the same chance $\\frac{K}{N}$ whatever came before.`,
        wrong: [`For exactly $2$ hearts in $5$ cards, with $p = \\frac{13}{52} = \\frac{1}{4}$,
$$P(X = 2) = \\binom{5}{2} (0.25)^2 (0.75)^3$$
$$= 10 \\cdot 0.0625 \\cdot 0.421875$$
$$\\approx 0.264$$`],
        right: [`Count the hands.`, `$$P(X = 2) = \\frac{\\binom{13}{2} \\binom{39}{3}}{\\binom{52}{5}}$$
$$= \\frac{78 \\cdot 9139}{2598960} \\approx 0.274$$`],
        why: `The binomial formula is usually learned first, and a question with a fixed number of draws and a success rate of $\\frac{1}{4}$ looks like a binomial question on the surface. Whether the cards go back is easy to overlook.`,
        check: `Look at an extreme count, where the gap is largest. For five hearts in five cards the binomial gives $(0.25)^5 \\approx 0.00098$, while the count of hands gives $\\frac{\\binom{13}{5}}{\\binom{52}{5}} = \\frac{1287}{2598960} \\approx 0.00050$, about half as much: each heart drawn makes the next one less likely.` },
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
      { name: 'Parameters', formula: '$N$, the population size; $K$, the successes in the population; $n$, the sample size, with $n \\leq N$', note: 'draws are made without replacement; trials are not independent',
        sub: 'The three counts that fix the distribution, as [the parameters section](!#2) explains.' },
      { name: 'Support', formula: '$k \\in \\{\\max(0, n - N + K), \\ldots, \\min(n, K)\\}$', note: 'bounded by the physical availability of successes and failures',
        sub: 'The numbers of successes a sample can hold, set out with [the PMF and its support](!#4).' },
      { name: 'PMF', formula: '$\\displaystyle P(X = k) = \\frac{\\binom{K}{k} \\binom{N-K}{n-k}}{\\binom{N}{n}}$', note: "favorable combinations over total combinations (Vandermonde's identity)",
        sub: 'The probability of exactly $k$ successes in the sample, built from counting in [the PMF section](!#4).' },
      { name: 'CDF', formula: '$\\displaystyle F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\frac{\\binom{K}{i}\\binom{N-K}{n-i}}{\\binom{N}{n}}$', note: 'no closed form; computed numerically',
        sub: 'The probability of at most $k$ successes, from [the CDF section](!#5).' },
      { name: 'Expected value', formula: '$\\displaystyle E[X] = n \\cdot \\frac{K}{N}$', note: 'sample size times the population proportion of successes',
        sub: 'The average number of successes in the sample, derived in [the expected value section](!#6).' },
      { name: 'Variance', formula: '$\\displaystyle \\mathrm{Var}(X) = n \\cdot \\frac{K}{N} \\cdot \\frac{N-K}{N} \\cdot \\frac{N-n}{N-1}$', note: 'the binomial variance with $p = K/N$, times the finite population correction',
        sub: 'How widely the count of successes spreads, worked out in [variance and standard deviation](!#7).' },
      { name: 'Finite population correction', formula: '$\\displaystyle \\frac{N-n}{N-1}$, always at most $1$; it goes to $0$ as $n \\to N$', note: 'shrinks the variance compared with the binomial; a full census has zero variability',
        sub: 'The factor that accounts for sampling without replacement, explained in [variance and standard deviation](!#7).' },
      { name: 'Mode and median', formula: '$\\displaystyle \\text{Mode} = \\left\\lfloor \\frac{(n+1)(K+1)}{N+2} \\right\\rfloor$; the median is close to the mean and found numerically', note: 'both sit near $nK/N$; symmetric when $K = N/2$',
        sub: 'The most likely count and the middle of the distribution, found in [mode and median](!#8).' },
      { name: 'Binomial approximation', formula: '$\\operatorname{Hyp}(N, K, n) \\approx \\operatorname{Bin}(n, K/N)$ when $N \\gg n$', note: 'rule of thumb: $n < 0.05 \\cdot N$, when depletion becomes negligible',
        sub: 'A small sample from a large population behaves almost as if each item went back, as [applications and examples](!#11) notes.' },
      { name: 'Canonical example', formula: 'draw 5 cards from 52 and count the hearts: $N = 52$, $K = 13$, $n = 5$', note: '$E[X] = 1.25$; $P(X = 2) \\approx 0.274$',
        sub: 'The card-drawing setting worked through in [applications and examples](!#11).' },
    ],
  };

   return {
      props:{
        pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         hypergeometricExplanations,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Hypergeometric Distribution: Sampling Without Replacement | Learn Math Class",
        description: "Learn the hypergeometric distribution for sampling without replacement. Understand PMF, CDF, mean nK/N, variance with finite population correction.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete/hypergeometric",
        name: "Hypergeometric Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function HypergeometricDistributionPage({ pageTheorems,  formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  hypergeometricExplanations,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Counting successes in a fixed number of draws sounds like a job for the binomial distribution.`,
        content: [
          `A bag holds 5 balls, 2 of them red. Draw 2 and count the reds. Each draw is red with chance $\\frac{2}{5}$, there are 2 draws — so the natural move is a binomial with $n = 2$ and $p = \\frac{2}{5}$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `If the balls are not put back, the binomial answers are wrong in every row.`,
        content: [
          `Work out the real probabilities draw by draw and set them beside the binomial guess.`,
          ciTable('breakTable'),
        ],
      },
      {
        id: 'diagnosis',
        lead: `The failure was predictable: the binomial assumes every draw has the same chance, and here it does not.`,
        content: [
          `Once a ball is out, the bag is different. A red first draw leaves fewer reds; a white one leaves relatively more. It is like a bag of sweets: once the red one is eaten, it cannot come out again. The warning sign is visible before any calculation — a small population, and draws that are not returned.`,
          ciTable('shiftTable'),
          `Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), trials are not [independent](!/probability/independence). The probability of success changes after each draw because items are not returned. The number of draws is fixed in advance, and the [random variable](!/probability/random-variables) counts how many successes appear in the sample.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [hypergeometric distribution](!/probability/definitions#hypergeometric_distribution) is the distribution of the number of successes in $n$ draws without replacement from a population of $N$ items, $K$ of them successes: $P(X = k) = \\dfrac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$.`,
        footer: `So for the bag, $N = 5$, $K = 2$, $n = 2$: $P(X = 2) = \\dfrac{\\binom{2}{2}\\binom{3}{0}}{\\binom{5}{2}} = \\dfrac{1}{10}$, matching the table.`,
      },
      {
        id: 'kind',
        lead: `It counts successes in a sample, like the binomial — but the sample is taken from a fixed, shrinking stock.`,
        content: [
          `The hypergeometric distribution counts the number of successes obtained when sampling without replacement from a finite population. The population contains a fixed number of successes and failures, and each draw permanently alters the composition of the population.`,
          `This distribution captures situations where resources are limited or where selection without replacement is intrinsic to the experiment. It reflects dependence between outcomes — a key distinction from trial-based models.`,
          sectionsContent.links.decide,
          sectionsContent.obj1.example,
          sectionsContent.links.example,
        ],
      },
      {
        id: 'caveat',
        lead: `Read backwards, the diagnosis is a test: the smaller the population compared with the sample, the more the binomial misleads.`,
        content: `With 5 balls, removing one changes the odds a lot. With thousands of items and a handful of draws, removing a few hardly changes anything, and the binomial becomes a good approximation. The section on [variance](!/probability/distributions/discrete/hypergeometric#7) compares the two side by side. To compute one probability by hand, follow [how to find a hypergeometric probability](!/probability/distributions/methods/hypergeometric-probability).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the parameters, the PMF and CDF, the mean, variance, mode and median, and further properties.`,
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
            current={'/probability/distributions/discrete/hypergeometric'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
            <div key={'parameters-hypergeometric'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
                        {processContent( sectionsContent.obj2.content)}
                    </div>,

        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
           <div key={'pmf-hypergeometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
                  {processContent(sectionsContent.obj4.content)}
                  </div>,
                  <div key={'hypergeometric-pmf-visualization'} style={{transform:'scale(0.8)'}}>
                  <HypergeometricDistribution/>
                  </div>,
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `Summing the bars from the left gives the CDF.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
           <div key={'hypergeometric-cdf-visualization'} style={{transform:'scale(0.8)'}}>
                  
                  <HypergeometricDistributionCDF/>
                  </div>,
                  <div key={'unit-u_5_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_1 }} />,
          `The expected value below is the same as the binomial one.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-hypergeometric-mean'} id="hypergeometric-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          sectionsContent.obj6.contentAfterRule1AfterRule2,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-hypergeometric-variance'} id="hypergeometric-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
                  <div key={'unit-hyperVsBinom'} dangerouslySetInnerHTML={{ __html: demoUnits.hyperVsBinom }} />,
          `The factor (N − n)/(N − 1) is the whole difference: here 10/19, about one half.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
           sectionsContent.obj12.content,
                    <CalculatorInstructions key={'explanations'} explanations={hypergeometricExplanations}/>,
                    <div key={'calculator'} style={{marginBottom:'-150px'}}>
                    <HypergeometricCalculator />,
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
          <Theorem key={'thm-hypergeometric-binomial-limit'} id="hypergeometric-binomial-limit" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule4,
          <DiagramFrame
            key={'concept-map-hypergeometric-related-distributions'}
            id="hypergeometric-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/discrete/hypergeometric"
            related={false}
          >
            <ConceptMap data={cm_hypergeometricRelated} variant="graph" />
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
            id="hypergeometric-distribution-formula-summary"
            title="Hypergeometric distribution at a glance"
            source="/probability/distributions/discrete/hypergeometric"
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
            id="hypergeometric-pitfalls"
            title="Common pitfalls with the hypergeometric distribution"
            source="/probability/distributions/discrete/hypergeometric"
            after={sectionsContent.obj17.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Hypergeometric Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Hypergeometric Distribution</h1>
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