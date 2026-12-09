


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import NegativeBinomialDistribution from '@/app/components/visualizations/probability/discrete-distribution/NegativeBinomialDistributionPMF'
// import NegativeBinomialDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/NegativeBinomialDistributionCDF'
// import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
// import NegativeBinomialCalculator from '@/app/components/calculators/probability/distributions/NegativeBinomialCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'

// export async function getStaticProps(){

//   const keyWords = [
//     'negative binomial distribution',
//     'negative binomial distribution formula',
//     'negative binomial probability',
//     'negative binomial PMF',
//     'negative binomial CDF',
//     'trials until r successes',
//     'failures before success',
//     'negative binomial mean variance',
//     'negative binomial calculator',
//     'discrete probability distribution',
//     'geometric distribution generalization',
//     'Pascal distribution',
//     'negative binomial vs geometric',
//     'negative binomial examples'
//   ]

//     const sectionsContent={
//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Negative Binomial Distribution](!/probability/definitions#negative_binomial_distribution) — trials needed to achieve $r$ successes
// - [Geometric Distribution](!/probability/definitions#geometric_distribution) — the $r=1$ special case
// - [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — the single trial repeated until $r$ successes
// - [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — the repeated structure of the negative binomial
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = r/p$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = r(1-p)/p^2$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind negative binomial distribution`,
//       content:`
//       The negative binomial distribution generalizes the [geometric distribution](!/probability/distributions/discrete/geometric) by counting the number of trials required until a fixed number of successes is reached, rather than just the first success. Trials are independent [Bernoulli experiments](!/probability/distributions/discrete#bernoulli) with constant success probability, and the process continues until the target number of successes is achieved.

// Here, the [random variable](!/probability/random-variables) counts the total number of trials, including both successes and failures. The number of successes is fixed in advance, while the number of failures — and thus the total length of the experiment — is random.

// This distribution is useful when success must occur multiple times before stopping, and the timing of those successes is uncertain. When the required number of successes is $1$, the negative binomial distribution reduces exactly to the [geometric distribution](!/probability/distributions/discrete/geometric).
     
// `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       Example:

// Flipping a coin until you obtain $3$ heads. If $X=7$, this means the third head appears on the seventh flip. The sequence ends at the moment the third success occurs.
//       `,
  
  
//     },
//     obj2:{
//       title:`Parameters`,
//       content:`
// $𝑟$: number of successes to achieve (a positive integer)

// $𝑝$: probability of success in each trial, with $0<𝑝≤1$

// This distribution models the number of trials needed to observe $𝑟$ successes, assuming each trial is independent and has the same probability $𝑝$ of success. 

// The outcomes are integers $𝑟$, $𝑟+1$ ,$𝑟+2$ ,…, since at least $𝑟$ trials are needed. 

// $𝑟$ controls the target (how many successes), and $𝑝$ controls the chance of achieving each one — together, they define how spread out or concentrated the distribution is.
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
//       The **probability mass function (PMF)** of a **negative binomial distribution** is given by:

// $$P(X = k) = \\binom{k-1}{r-1} p^r (1-p)^{k-r}, \\quad k = r, r+1, r+2, \\ldots$$

// where $\\binom{k-1}{r-1} = \\frac{(k-1)!}{(r-1)!(k-r)!}$ is the binomial coefficient.

//  **Fixed Number of Successes**: The negative binomial distribution models the number of trials needed to achieve exactly $r$ successes in a sequence of independent Bernoulli trials.

//  **Support (Range of the Random Variable)**:
//   * The random variable $X$ can take on values $r, r+1, r+2, \\ldots$ (integers starting from $r$).
//   * $X = k$ means the $r$-th success occurs on the $k$-th trial.
//   * The **support** is thus a countably infinite set.

//  **Logic Behind the Formula**:
//   * $\\binom{k-1}{r-1}$: The number of ways to arrange $r-1$ successes in the first $k-1$ trials (the $k$-th trial must be the $r$-th success)
//   * $p^r$: The probability of getting exactly $r$ successes
//   * $(1-p)^{k-r}$: The probability of getting exactly $k-r$ failures
//   * The total probability sums to 1:
  
//   $\\sum_{k=r}^{\\infty} P(X = k) = \\sum_{k=r}^{\\infty} \\binom{k-1}{r-1} p^r (1-p)^{k-r} = 1$
  
//   * This follows from the negative binomial series expansion.

//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
   
//    obj5:{
//   title:`Cumulative Distribution Function (CDF)`,
//   content:`
// The [cumulative distribution function (CDF)](!/probability/cdf) of a **negative binomial distribution** is given by:

// $$F_X(k) = P(X \\leq k) = \\sum_{i=r}^{k} \\binom{i-1}{r-1} p^r (1-p)^{i-r}$$

// Where:
// $r$ = number of successes desired (fixed, positive integer)
// $p$ = probability of success on each trial
// $k$ = number of trials until the $r$-th success (where $k \\geq r$)
// $\\binom{i-1}{r-1}$ = binomial coefficient

// ### Intuition Behind the Formula

// **Definition**: The [CDF](!/probability/cdf) gives the probability that the $r$-th success occurs on or before trial $k$.

// **Summation of Probabilities**: 
// We sum the PMF values from the minimum possible value ($r$ trials) up to $k$ trials:

// $$P(X \\leq k) = P(X=r) + P(X=r+1) + P(X=r+2) + \\cdots + P(X=k)$$

// **Alternative Formulation via Regularized Incomplete Beta Function**:
// The CDF can also be expressed using the regularized incomplete beta function:

// $$F_X(k) = I_p(r, k-r+1)$$

// This relationship connects the negative binomial distribution to the beta distribution and is often used in statistical software for efficient computation.

// **Complementary Form**: 
// The probability that the $r$-th success occurs after trial $k$ is:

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

// For the **negative binomial distribution**, we apply this general formula to the specific probability mass function of this distribution.

// ### Formula

// $$E[X] = \\frac{r}{p}$$

// Where:
// $r$ = number of successes desired (fixed, positive integer)
// $p$ = probability of success on each trial

// ### Derivation and Intuition

// The negative binomial random variable $X$ represents the number of trials needed to achieve $r$ successes. It can be viewed as the sum of $r$ independent geometric random variables, where each represents the number of trials needed to achieve one additional success.

// Since each geometric variable has expected value $\\frac{1}{p}$, and we need $r$ such successes:

// $$E[X] = r \\cdot \\frac{1}{p} = \\frac{r}{p}$$

// This result follows directly from the linearity of expectation applied to the sum of $r$ geometric random variables.

// The result $E[X] = \\frac{r}{p}$ extends the geometric distribution's intuition: if you need one success and expect $\\frac{1}{p}$ trials, then needing $r$ successes should require $r$ times as many trials on average.

// ### Example

// Consider rolling a die until you get three 6's, where $r = 3$ and $p = \\frac{1}{6}$:

// $$E[X] = \\frac{3}{1/6} = 18$$

// On average, you expect to roll the die 18 times before accumulating three 6's. This is exactly three times the expected wait for a single 6.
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

// For the **negative binomial distribution**, we apply this formula to derive the variance.

// ### Formula

// $$\\mathrm{Var}(X) = \\frac{r(1-p)}{p^2}$$

// Where:
// $r$ = number of successes desired (fixed, positive integer)
// $p$ = probability of success on each trial
// $(1-p) = q$ = probability of failure on each trial

// ### Derivation and Intuition

// The negative binomial random variable can be viewed as the sum of $r$ independent geometric random variables, each representing the trials needed for one additional success.

// Since each geometric variable has variance $\\frac{1-p}{p^2}$, and variances add for independent variables:

// $$\\mathrm{Var}(X) = r \\cdot \\frac{1-p}{p^2} = \\frac{r(1-p)}{p^2}$$

// The result $\\mathrm{Var}(X) = \\frac{r(1-p)}{p^2}$ extends the geometric distribution's variance by a factor of $r$. As with the geometric case, variance increases rapidly as $p$ decreases (rare successes create high variability) and grows linearly with the number of required successes $r$.

// ### Standard Deviation

// $$\\sigma = \\sqrt{\\frac{r(1-p)}{p^2}} = \\frac{\\sqrt{r(1-p)}}{p}$$

// ### Example

// Consider rolling a die until you get three 6's, where $r = 3$ and $p = \\frac{1}{6}$:

// $$\\mathrm{Var}(X) = \\frac{3 \\times \\frac{5}{6}}{(\\frac{1}{6})^2} = \\frac{\\frac{15}{6}}{\\frac{1}{36}} = \\frac{5}{2} \\times 36 = 90$$

// $$\\sigma = \\sqrt{90} \\approx 9.487$$

// The variance of 90 and standard deviation of about 9.5 indicate high variability around the expected 18 rolls. The actual number of rolls needed could vary substantially from this average.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj8: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value of $k$ (number of failures before the $r$-th success) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

// For the negative binomial distribution, the mode depends on the parameters $r$ and $p$:

// **If** $r > 1$**:**
// The mode is $\\lfloor \\frac{(r-1)(1-p)}{p} \\rfloor$

// **If** $r = 1$**:**
// The mode is 0 (this reduces to the [geometric distribution](!/probability/distributions/discrete/geometric))

// **Intuition:** The mode sits near the [expected value](!/probability/expected-value) $\\frac{r(1-p)}{p}$, representing the most likely number of failures before achieving $r$ successes. As $p$ decreases (success becomes rarer), the mode shifts rightward, reflecting that more failures are expected before accumulating the required successes.

// **Example:** For $r = 5$ and $p = 0.3$:

// Mode = $\\lfloor \\frac{(5-1)(1-0.3)}{0.3} \\rfloor = \\lfloor \\frac{4 \\times 0.7}{0.3} \\rfloor = \\lfloor 9.33 \\rfloor = 9$

// Getting exactly 9 failures before the 5th success is more likely than any other outcome.

// **Example:** For $r = 1$ and $p = 0.4$:

// Mode = 0 (geometric case: most likely to succeed on first trial)

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

// For the negative binomial distribution, there is no simple closed-form expression for the median, but it can be found numerically by solving:

// $$\\sum_{k=0}^{m} \\binom{k+r-1}{k} p^r (1-p)^k \\geq 0.5$$

// **Properties of the median:**
// • The median is always close to the mean $\\frac{r(1-p)}{p}$
// • For $r = 1$, the median follows the geometric distribution formula
// • The distribution is right-skewed, so median < mean typically

// **Example:**
//  For $r = 3$ and $p = 0.5$:
// Mean = $\\frac{3(1-0.5)}{0.5} = 3$

// The median is approximately 2-3 (found numerically)

// **Example:** 
// For $r = 5$ and $p = 0.3$:
// Mean = $\\frac{5(1-0.3)}{0.3} \\approx 11.67$

// The median is approximately 11 (close to the mean)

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
//       ### Practical Example

// Suppose you're flipping a coin until you get $r = 3$ heads, where the probability of heads is $p = 0.5$. The probability that you need exactly $k = 6$ flips to get your third head is:

// $P(X = 6) = \\binom{6-1}{3-1} (0.5)^3 (0.5)^{6-3} = \\binom{5}{2} (0.5)^3 (0.5)^3 = 10 \\cdot 0.125 \\cdot 0.125 = 0.15625$

// This means there's a 15.625% chance that you'll need exactly 6 flips to get your third head.

// Note: The geometric distribution is a special case of the negative binomial distribution where $r = 1$.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`Interactive Calculator`,
//       content:`
//       This interactive calculator computes probabilities for the negative binomial distribution, which models the number of failures before achieving a target number of successes. Enter your target successes ($r$), success probability ($p$), and choose whether you want the full distribution or specific probabilities to see how many failures you might encounter. Perfect for modeling customer acquisition, manufacturing quality targets, or any scenario where you need multiple successes and want to know about the failures along the way.
     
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
//       $X \\sim \\text{NegBin}(r, p)$ or $X \\sim \\text{NB}(r, p)$ — **distribution of the random variable**.

// $\\text{NegativeBinomial}(r, p)$ — **used to denote the distribution itself (not the random variable)**.

// $\\text{NB}(r, p)$ — **common shorthand, especially in statistical software**.

// $P(X = k) = \\binom{k - 1}{r - 1} p^r (1 - p)^{k - r}, \\quad \\text{for } k = r, r+1, r+2, \\ldots$ — **probability mass function (PMF)** (trials until $r$-th success), where:

// \t$r$ — number of successes desired

// \t$p$ — probability of success on each trial

// \t$k$ — total number of trials until $r$-th success

// \t$\\binom{k-1}{r-1} = \\frac{(k-1)!}{(r-1)!(k-r)!}$ — binomial coefficient

// **Alternative PMF formulation:**

// \t$P(X = k) = \\binom{k + r - 1}{k} p^r (1 - p)^k, \\quad \\text{for } k = 0, 1, 2, \\ldots$ — number of failures before $r$-th success

// **Alternative notations:**

// \t$q = 1 - p$ — probability of failure, so PMF can be written as $P(X = k) = \\binom{k-1}{r-1} p^r q^{k-r}$

// **Key properties:**

// \t$E[X] = \\frac{r}{p}$ — expected value (mean)

// \t$\\text{Var}(X) = \\frac{r(1-p)}{p^2}$ — variance

// **Relationship to geometric distribution:**

// \t$\\text{NegBin}(1, p) = \\text{Geom}(p)$ — negative binomial is a generalization of geometric distribution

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
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Negative Binomial Distribution](!/probability/distributions/discrete/negative-binomial#11) →@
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
//   title: "Negative Binomial Distribution: Trials Until the r-th Success",
//   content: `
//   The negative binomial distribution extends the geometric experiment by continuing the sequence of independent Bernoulli trials until a specified number of successes is reached. Rather than stopping at the first success, the experiment proceeds until the 
// $r$-th success occurs. The random variable measures the total number of trials required to reach this target, capturing variability in how long repeated success takes to accumulate.
//   `
// }

// const negativeBinomialExplanations = {
//   "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query\n2. Enter r (number of successes) - how many successes you want to achieve\n3. Enter p (success probability) - probability of success on each trial (0 < p ≤ 1)\n4. For specific queries, enter k (number of failures) - failures before achieving r successes\n5. Click Calculate to see probabilities and distribution",
  
//   "Parameters": "• r (number of successes): Target number of successes you want to achieve (must be positive integer)\n• p (success probability): Probability of success on each trial (0 < p ≤ 1)\n• k (number of failures): Number of failures that occur before the r-th success (non-negative integer)\n• q (failure probability): Equals 1 - p",
  
//   "Query types": "• P(X = k): Probability of exactly k failures before r-th success\n• P(X < k): Probability of fewer than k failures before r-th success\n• P(X ≤ k): Probability of k or fewer failures before r-th success\n• P(X > k): Probability of more than k failures before r-th success\n• P(X ≥ k): Probability of k or more failures before r-th success",
  
//   "Examples": "Customer acquisition: Need 5 customers (r=5) with 20% conversion rate (p=0.2). Select 'All values' to see distribution of prospects needed.\n\nManufacturing: Need to produce 10 good items (r=10) with 95% success rate (p=0.95). Select P(X≤3) and enter k=3 to find probability of at most 3 defects before getting 10 good items.\n\nSales calls: Need 3 sales (r=3) with 30% close rate (p=0.3). Select P(X=7) and enter k=7 to find probability of exactly 7 rejections before getting 3 sales.",
  
//   "Interpretation": "• Mean (μ = r(1-p)/p): Expected number of failures before achieving r successes\n• Variance: Measure of variability in failure count\n• Std Dev: Typical deviation from expected failures\n• Chart: Shows probability distribution of failures - extends geometric distribution to multiple successes"
// };

//   const faqQuestions = {
//     obj1: {
//       question: "What is the negative binomial distribution?",
//       answer: "The negative binomial distribution models the number of trials needed to achieve a fixed number of successes (r) in independent Bernoulli trials. Unlike binomial where trials are fixed, negative binomial continues until r successes occur. It generalizes the geometric distribution, which is the special case when r = 1."
//     },
//     obj2: {
//       question: "What is the negative binomial probability formula?",
//       answer: "The probability of needing exactly k trials to get r successes is P(X = k) = C(k-1, r-1) × p^r × (1-p)^(k-r), where k ≥ r. The binomial coefficient counts ways to arrange r-1 successes in the first k-1 trials (the k-th trial must be the r-th success)."
//     },
//     obj3: {
//       question: "How do you find the mean of a negative binomial distribution?",
//       answer: "The mean (expected value) is E[X] = r/p, where r is the target number of successes and p is the probability of success per trial. This equals r times the geometric mean (1/p), since achieving r successes is like waiting for r independent geometric random variables."
//     },
//     obj4: {
//       question: "How is negative binomial related to geometric distribution?",
//       answer: "The geometric distribution is a special case of negative binomial with r = 1 (waiting for the first success). Negative binomial can be viewed as the sum of r independent geometric random variables. When r = 1, NegBin(1, p) = Geom(p), and both mean and variance formulas reduce to their geometric equivalents."
//     },
//     obj5: {
//       question: "When should you use the negative binomial distribution?",
//       answer: "Use negative binomial when counting trials until achieving a fixed number of successes, with independent trials having constant success probability. Common applications include: number of sales calls until reaching a quota, items inspected until finding r defects, or attempts until achieving r wins. It differs from binomial where the number of trials (not successes) is fixed."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Negative Binomial Distribution",
//       "description": "Learn the negative binomial distribution for counting trials until r successes. Understand PMF, CDF, mean r/p, variance, and relationship to geometric.",
//       "url": "https://www.learnmathclass.com/probability/distributions/discrete/negative-binomial",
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
//         "name": "Negative Binomial Distribution"
//       },
//       "teaches": [
//         "How negative binomial models trials until r successes",
//         "The probability mass function and support",
//         "Calculating mean as r/p and variance as r(1-p)/p²",
//         "Relationship to geometric distribution as special case",
//         "Finding mode and median of negative binomial distributions",
//         "Real-world applications like sales quotas and quality control"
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
//           "name": "Negative Binomial Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/discrete/negative-binomial"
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
//          negativeBinomialExplanations,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Negative Binomial Distribution: Trials Until r Successes | Learn Math Class",
//         description: "Learn the negative binomial distribution for counting trials until r successes. Understand PMF, CDF, mean r/p, variance, and relationship to geometric.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/discrete/negative-binomial",
//         name: "Negative Binomial Distribution"
//       },
        
//        }
//     }
//    }

// export default function NegativeBinomialDistributionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   negativeBinomialExplanations,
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
//     <div key={'notation-negative-binomial'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//               {processContent(sectionsContent.obj15.content,)}
//           </div>,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//             <div key={'parameters-negative'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//                         {processContent( sectionsContent.obj2.content)}
//                     </div>,
                
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//            <div key={'pmf-negative'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,
//                    <div key={'negative-pmf-visualization'} style={{transform:'scale(0.8)'}}>
                          
//         <NegativeBinomialDistribution/>
//         </div>   
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//             <div key={'negative-cdf-visualization'} style={{transform:'scale(0.8)'}}>
                          
        
//         <NegativeBinomialDistributionCDF/>
//         </div>   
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
//                     <CalculatorInstructions key={'explanations'} explanations={negativeBinomialExplanations}/>,
//                     <div key={'calculator'} style={{marginBottom:'-250px'}}>
//                     <NegativeBinomialCalculator />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Negative Binomial Distribution</h1>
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
import NegativeBinomialDistribution from '@/app/components/visualizations/probability/discrete-distribution/NegativeBinomialDistributionPMF'
import NegativeBinomialDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/NegativeBinomialDistributionCDF'
import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
import NegativeBinomialCalculator from '@/app/components/calculators/probability/distributions/NegativeBinomialCalculator'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import distributionExplorerDiagrams from '@/app/components/probability/explorers/distributions/distributionExplorerDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probDistNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-distributions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Related Distributions 2026-11-15: section text written and its map added.
const cm_negativeBinomialRelated = {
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
      { id: 'geo', name: 'Geometric', x: 0, y: 0.2, href: '/probability/distributions/discrete/geometric', text: 'The number of trials needed to reach the first success.' },
      { id: 'bin', name: 'Binomial', x: 0, y: 1, href: '/probability/distributions/discrete/binomial', text: 'The number of successes in a fixed number $n$ of trials.' },
      { id: 'poi', name: 'Poisson', x: 0, y: 1.8, href: '/probability/distributions/discrete/poisson', text: 'A count whose variance equals its mean.' },
      { id: 'nb', name: 'Negative binomial', x: 1, y: 1, text: 'The number of trials needed to reach the $r$-th success; a sum of $r$ independent geometric waits.' },
      { id: 'gam', name: 'Gamma', x: 2, y: 1, text: 'The time until the $r$-th event at a constant rate; a sum of $r$ independent exponential waits.' },
    ],
    edges: [
      { from: 'geo', to: 'nb', kind: 'special', label: '$r = 1$', text: 'the geometric is the negative binomial with $r = 1$' },
      { from: 'bin', to: 'nb', kind: 'link', label: 'same trials', text: 'the $r$-th success arrives by trial $n$ exactly when the first $n$ trials hold at least $r$ successes' },
      { from: 'nb', to: 'poi', kind: 'limit', label: '$r$ large', text: 'the count of failures, with its mean $\\mu$ held fixed, approaches $\\operatorname{Pois}(\\mu)$ as $r$ grows' },
      { from: 'nb', to: 'gam', kind: 'limit', label: 'steps shrink', text: 'the negative binomial wait turns into the gamma wait as the time between trials shrinks' },
    ],
  },
};
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a negative binomial probability", href: "/probability/distributions/methods/negative-binomial-probability", desc: "The trial of the $r$th success: $r - 1$ successes somewhere in the first $k - 1$ trials, then a success on trial $k$.", level: "composite", here: "#4" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find a binomial probability", href: "/probability/distributions/methods/binomial-probability", desc: "Count successes in $n$ independent trials: name $n$, $p$ and the values of $k$, then add PMF terms or use the complement.", level: "composite" },
      { skill: "Find a geometric probability", href: "/probability/distributions/methods/geometric-probability", desc: "Repeat a trial until the first success: $k - 1$ failures then one success, and a short tail formula for \"more than $k$ trials\".", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete/negative-binomial')

  const keyWords = [
    'negative binomial distribution',
    'negative binomial distribution formula',
    'negative binomial probability',
    'negative binomial PMF',
    'negative binomial CDF',
    'trials until r successes',
    'failures before success',
    'negative binomial mean variance',
    'negative binomial calculator',
    'discrete probability distribution',
    'geometric distribution generalization',
    'Pascal distribution',
    'negative binomial vs geometric',
    'negative binomial examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // obj16 — summary capstone: Negative Binomial at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r (target successes, positive integer); p (success probability, 0 &lt; p ≤ 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trials are independent with constant success probability p</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k ∈ {r, r + 1, r + 2, ...}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at least r trials are needed to accumulate r successes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = C(k − 1, r − 1) · p<sup>r</sup> · (1 − p)<sup>k − r</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the k-th trial must be the r-th success; arrange r − 1 successes among the first k − 1 trials</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(k) = ∑<sub>i=r</sub><sup>k</sup> C(i − 1, r − 1) · p<sup>r</sup> · (1 − p)<sup>i − r</sup> = I<sub>p</sub>(r, k − r + 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no closed form; expressible via the regularized incomplete beta function</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = r / p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r times the geometric wait — by linearity over r independent geometric trials</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = r(1 − p) / p<sup>2</sup>; σ = √(r(1 − p)) / p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grows linearly with r; explodes as p → 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = r + ⌊(r − 1)(1 − p) / p⌋ trials; median between mode and mean, computed numerically</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right-skewed; median typically slightly below mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Special case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NegBin(1, p) = <a href="/probability/distributions/discrete/geometric" style="${linkStyle}">Geom</a>(p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">setting r = 1 collapses to the geometric distribution</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">rolling a die until three 6s: r = 3, p = 1/6</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 18 rolls, Var(X) = 90, σ ≈ 9.49</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // negative binomial distribution") — template E, widening. Running
    // instance: flipping a fair coin until the third head. Old obj1 text is
    // kept in sectionsContent.obj1, unused; its three paragraphs, corollary
    // box, example box, both link chips and the punchline are carried in
    // unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciThirdTable = ciTableOpen(['third head on flip k', 'ways to place the first 2 heads in k − 1 flips', 'probability']) +
      ciRow(['3', '1', '1/8 = 0.125']) +
      ciRow(['4', '3', '3/16 ≈ 0.188'], { shade: true }) +
      ciRow(['5', '6', '6/32 ≈ 0.188']) +
      ciRow(['6', '10', '10/64 ≈ 0.156'], { shade: true }) +
      ciRow(['7', '15', '15/128 ≈ 0.117'], { last: true }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
- [Negative Binomial Distribution](!/probability/definitions#negative_binomial_distribution) — trials needed to achieve $r$ successes
- [Geometric Distribution](!/probability/definitions#geometric_distribution) — the $r=1$ special case
- [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — the single trial repeated until $r$ successes
- [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — the repeated structure of the negative binomial
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = r/p$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = r(1-p)/p^2$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind negative binomial distribution`,
      content:`
      The negative binomial distribution generalizes the [geometric distribution](!/probability/distributions/discrete/geometric) by counting the number of trials required until a fixed number of successes is reached, rather than just the first success. Trials are independent [Bernoulli experiments](!/probability/distributions/discrete#bernoulli) with constant success probability, and the process continues until the target number of successes is achieved.

Here, the [random variable](!/probability/random-variables) counts the total number of trials, including both successes and failures. The number of successes is fixed in advance, while the number of failures — and thus the total length of the experiment — is random.

This distribution is useful when success must occur multiple times before stopping, and the timing of those successes is uncertain.

`,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Flipping a coin until you obtain $3$ heads. If $X=7$, this means the third head appears on the seventh flip. The sequence ends at the moment the third success occurs.]@
      `,
  
  
    },
    obj2:{
      title:`Parameters`,
      content:`
$r$: number of successes to achieve (a positive integer)

$p$: probability of success in each trial, with $0<p≤1$

This distribution models the number of trials needed to observe $r$ successes, assuming each trial is independent and has the same probability $p$ of success. 

The outcomes are integers $r$, $r+1$ ,$r+2$ ,…, since at least $r$ trials are needed. 

$r$ controls the target (how many successes), and $p$ controls the chance of achieving each one — together, they define how spread out or concentrated the distribution is.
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
      The **probability mass function (PMF)** of a **negative binomial distribution** is given by:

@academic[formula_callout:Negative Binomial PMF
$$P(X = k) = \\binom{k-1}{r-1} p^r (1-p)^{k-r}, \\quad k = r, r+1, r+2, \\ldots$$
/probability/formulas#negative_binomial_pmf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

where $\\binom{k-1}{r-1} = \\frac{(k-1)!}{(r-1)!(k-r)!}$ is the binomial coefficient.

 **Fixed Number of Successes**: The negative binomial distribution models the number of trials needed to achieve exactly $r$ successes in a sequence of independent Bernoulli trials.

 **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values $r, r+1, r+2, \\ldots$ (integers starting from $r$).
  * $X = k$ means the $r$-th success occurs on the $k$-th trial.
  * The **support** is thus a countably infinite set.

 **Logic Behind the Formula**:
  * $\\binom{k-1}{r-1}$: The number of ways to arrange $r-1$ successes in the first $k-1$ trials (the $k$-th trial must be the $r$-th success)
  * $p^r$: The probability of getting exactly $r$ successes
  * $(1-p)^{k-r}$: The probability of getting exactly $k-r$ failures
  * The total probability sums to 1:
  
  $\\sum_{k=r}^{\\infty} P(X = k) = \\sum_{k=r}^{\\infty} \\binom{k-1}{r-1} p^r (1-p)^{k-r} = 1$
  
  * This follows from the negative binomial series expansion.


That expansion is the binomial theorem stretched beyond whole-number powers. Newton showed that $(1 + x)^n$ can be expanded for any exponent $n$, not only for $n = 1, 2, 3, \\ldots$, at the price of an infinite series in place of a finite sum. For exponents that are not positive whole numbers the expansion never stops, which is just what an unbounded support needs: one term for each possible number of trials.

      `,
      before:``,
      after:``,
      link:'',
  
    },
   
   obj5:{
  title:`Cumulative Distribution Function (CDF)`,
  content:`
The [cumulative distribution function (CDF)](!/probability/cdf) of a **negative binomial distribution** is given by:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F_X(k) = P(X \\leq k) = \\sum_{i=r}^{k} \\binom{i-1}{r-1} p^r (1-p)^{i-r}$$]@

Where:
$r$ = number of successes desired (fixed, positive integer)
$p$ = probability of success on each trial
$k$ = number of trials until the $r$-th success (where $k \\geq r$)
$\\binom{i-1}{r-1}$ = binomial coefficient

### Intuition Behind the Formula

**Definition**: The [CDF](!/probability/cdf) gives the probability that the $r$-th success occurs on or before trial $k$.

**Summation of Probabilities**: 
We sum the PMF values from the minimum possible value ($r$ trials) up to $k$ trials:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\leq k) = P(X=r) + P(X=r+1) + P(X=r+2) + \\cdots + P(X=k)$$]@

**Alternative Formulation via Regularized Incomplete Beta Function**:
The CDF can also be expressed using the regularized incomplete beta function:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F_X(k) = I_p(r, k-r+1)$$]@

This relationship connects the negative binomial distribution to the beta distribution and is often used in statistical software for efficient computation.

**Complementary Form**: 
The probability that the $r$-th success occurs after trial $k$ is:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X > k) = 1 - F_X(k)$$]@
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

For the **negative binomial distribution**, we apply this general formula to the specific probability mass function of this distribution.

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$r$ = number of successes desired (fixed, positive integer)
$p$ = probability of success on each trial

### Derivation and Intuition

The negative binomial random variable $X$ represents the number of trials needed to achieve $r$ successes. It can be viewed as the sum of $r$ independent geometric random variables, where each represents the number of trials needed to achieve one additional success.

Since each geometric variable has expected value $\\frac{1}{p}$, and we need $r$ such successes:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = r \\cdot \\frac{1}{p} = \\frac{r}{p}$$]@

This result follows directly from the linearity of expectation applied to the sum of $r$ geometric random variables.

The result $E[X] = \\frac{r}{p}$ extends the geometric distribution's intuition: if you need one success and expect $\\frac{1}{p}$ trials, then needing $r$ successes should require $r$ times as many trials on average.

### Example

Consider rolling a die until you get three 6's, where $r = 3$ and $p = \\frac{1}{6}$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{3}{1/6} = 18$$]@

@academic[pitfall,aside:true,width:35%:Mixing up trials and failures
Reading $E[X] = 18$ as the number of rolls that miss counts the three 6's among the failures. The misses before the third 6 average $18 - 3 = 15$, the mean $\\frac{r(1-p)}{p}$ of the failure count.
[Read more](!#pitfall-mixing-up-trials-and-failures)]@

On average, you expect to roll the die 18 times before accumulating three 6's. This is exactly three times the expected wait for a single 6.

To compute the expected value of a negative binomial distribution for your own parameters, step by step, use the [negative binomial expected value calculator](!/probability/calculators/expected-value/negative-binomial).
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

For the **negative binomial distribution**, we apply this formula to derive the variance.

### Formula`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$r$ = number of successes desired (fixed, positive integer)
$p$ = probability of success on each trial
$(1-p) = q$ = probability of failure on each trial

### Derivation and Intuition

`,
  contentAfterRule1: `

Since each geometric variable has variance $\\frac{1-p}{p^2}$, and variances add for independent variables:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = r \\cdot \\frac{1-p}{p^2} = \\frac{r(1-p)}{p^2}$$]@

The result $\\mathrm{Var}(X) = \\frac{r(1-p)}{p^2}$ extends the geometric distribution's variance by a factor of $r$. As with the geometric case, variance increases rapidly as $p$ decreases (rare successes create high variability) and grows linearly with the number of required successes $r$.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{\\frac{r(1-p)}{p^2}} = \\frac{\\sqrt{r(1-p)}}{p}$$]@

### Example

Consider rolling a die until you get three 6's, where $r = 3$ and $p = \\frac{1}{6}$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{3 \\times \\frac{5}{6}}{(\\frac{1}{6})^2} = \\frac{\\frac{15}{6}}{\\frac{1}{36}} = \\frac{5}{2} \\times 36 = 90$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{90} \\approx 9.487$$]@

@academic[pitfall,aside:true,width:35%:Multiplying the standard deviation by r
Taking $3$ times the geometric standard deviation, $3\\sqrt{30} \\approx 16.4$ rolls, overstates the spread. Variances add, standard deviations do not: $\\sigma = \\sqrt{3 \\times 30} = \\sqrt{90} \\approx 9.5$.
[Read more](!#pitfall-multiplying-the-standard-deviation-by-r)]@

The variance of 90 and standard deviation of about 9.5 indicate high variability around the expected 18 rolls. The actual number of rolls needed could vary substantially from this average.
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value of $k$ (the trial on which the $r$-th success occurs) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

For the negative binomial distribution, the mode depends on the parameters $r$ and $p$:

**If** $r > 1$**:**
The mode is $r + \\lfloor \\frac{(r-1)(1-p)}{p} \\rfloor$. When $\\frac{(r-1)(1-p)}{p}$ is a whole number, the value one below is a mode too: two values tie.

**If** $r = 1$**:**
The mode is $1$ (this reduces to the [geometric distribution](!/probability/distributions/discrete/geometric): success on the first trial is most likely)`,
      afterCases: `**Intuition:** The term $\\frac{(r-1)(1-p)}{p}$ counts the most likely number of failures; adding the $r$ successes turns it into a number of trials. The mode sits a little below the [expected value](!/probability/expected-value) $\\frac{r}{p}$. As $p$ decreases (success becomes rarer), the mode shifts rightward.

@academic[example:Example
For $r = 5$ and $p = 0.3$:

Mode = $5 + \\lfloor \\frac{(5-1)(1-0.3)}{0.3} \\rfloor = 5 + \\lfloor \\frac{4 \\times 0.7}{0.3} \\rfloor = 5 + \\lfloor 9.33 \\rfloor = 14$

The 5th success arriving on exactly the 14th trial is more likely than on any other trial.]@

@academic[example:Example
For $r = 1$ and $p = 0.4$:

Mode = 1 (geometric case: most likely to succeed on the first trial)]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

For the negative binomial distribution, there is no simple closed-form expression for the median, but it can be found numerically as the smallest $m$ with:

@academic[formula_callout:Mode and Median
$$\\sum_{k=r}^{m} \\binom{k-1}{r-1} p^r (1-p)^{k-r} \\geq 0.5$$]@

**Properties of the median:**
• The median lies between the mode and the mean $\\frac{r}{p}$ in the examples below
• For $r = 1$, the median follows the geometric distribution formula
• The distribution is right-skewed, so median < mean typically

@academic[example:Example
 For $r = 3$ and $p = 0.5$:
Mean = $\\frac{3}{0.5} = 6$

$P(X \\leq 4) \\approx 0.31$ and $P(X \\leq 5) = 0.5$ exactly, so both conditions hold for every $m$ from 5 to 6: 5 is the smallest median, and 6 qualifies as well]@

@academic[example:Example
For $r = 5$ and $p = 0.3$:
Mean = $\\frac{5}{0.3} \\approx 16.67$

The median is 16: $P(X \\leq 15) \\approx 0.49$, just short of one half]@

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

Suppose you're flipping a coin until you get $r = 3$ heads, where the probability of heads is $p = 0.5$. The probability that you need exactly $k = 6$ flips to get your third head is:

$P(X = 6) = \\binom{6-1}{3-1} (0.5)^3 (0.5)^{6-3} = \\binom{5}{2} (0.5)^3 (0.5)^3 = 10 \\cdot 0.125 \\cdot 0.125 = 0.15625$

@academic[pitfall,aside:true,width:35%:Counting the successes anywhere
Using the binomial $\\binom{6}{3}(0.5)^6 = 0.3125$ counts every way to get 3 heads in 6 flips, including those where the third head came earlier. With the sixth flip fixed as the third head, $P(X = 6) = \\binom{5}{2}(0.5)^6 = 0.15625$.
[Read more](!#pitfall-counting-the-successes-anywhere)]@

This means there's a 15.625% chance that you'll need exactly 6 flips to get your third head.

The question fixes when the experiment stops, not only how many heads appear. The sixth flip has to be the third head, so only the first five flips are free, and the other two heads can sit anywhere among them.

Note: The geometric distribution is a special case of the negative binomial distribution where $r = 1$.


The same stopping rule drives a classic puzzle told about the mathematician Stefan Banach. He carries two matchboxes, one in each pocket, each starting with $50$ matches, and every time he needs a match he picks a pocket at random. Eventually he reaches for a match, opens a box and finds it empty, and the question is how many matches the other box holds at that moment.
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`Interactive Calculator`,
      content:`
      This interactive calculator computes probabilities for the negative binomial distribution, which models the number of failures before achieving a target number of successes. Enter your target successes ($r$), success probability ($p$), and choose whether you want the full distribution or specific probabilities to see how many failures you might encounter. Perfect for modeling customer acquisition, manufacturing quality targets, or any scenario where you need multiple successes and want to know about the failures along the way.
     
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
The negative binomial distribution extends the geometric wait to several successes. Its relatives are the single wait it is built from, the binomial count of the same trials, a second form that counts failures only, and the Poisson and gamma distributions it approaches.

### Geometric: one success at a time

The [geometric](!/probability/distributions/discrete/geometric) distribution is the case $r = 1$. In the other direction, the wait for $r$ successes is a sum of $r$ independent geometric waits, one for each success, which is where the mean $\\frac{r}{p}$ and the variance $\\frac{r(1-p)}{p^2}$ come from.

### Binomial: the same trials read the other way

The [binomial](!/probability/distributions/discrete/binomial) distribution fixes the number of trials and counts successes; the negative binomial fixes the successes and counts trials. The $r$-th success arrives by trial $n$ exactly when the first $n$ trials hold at least $r$ successes, so for $Y \\sim \\operatorname{Bin}(n, p)$:`,
  contentAfterRule4: `
For the third six on a die, the chance that it arrives within $18$ rolls is the chance of at least three sixes in $18$ rolls, about $0.597$.

### The failure-count form

Many texts and most software count only the failures before the $r$-th success, $Y = X - r$, which starts at $0$ instead of $r$:

@academic[formula_callout:Related Distributions
$$P(Y = j) = \\binom{j + r - 1}{j} p^r (1-p)^j, \\quad j = 0, 1, 2, \\ldots$$]@

The mean drops by $r$ to $\\frac{r(1-p)}{p}$ and the variance stays $\\frac{r(1-p)}{p^2}$. Before using a formula or a software function, check which of the two forms it means.

### Poisson: counts with extra spread

Write $\\mu = \\frac{r(1-p)}{p}$ for the mean of the failure count. Its variance is then

@academic[formula_callout:Related Distributions
$$\\mathrm{Var}(Y) = \\mu + \\frac{\\mu^2}{r}$$]@

which is always larger than the mean. Let $r$ grow while $\\mu$ stays fixed: the extra term fades and the distribution approaches the [Poisson](!/probability/distributions/discrete/poisson) with mean $\\mu$. For this reason the negative binomial is fitted to counts that vary more than a Poisson allows.

### Gamma: the same wait in continuous time

The sum of $r$ independent exponential waits is the time until the $r$-th event at a constant rate, and it follows the gamma distribution. The negative binomial is the same sum made of geometric waits. As the trials come faster and each one succeeds less often, the geometric wait turns into the [exponential](!/probability/distributions/continuous/exponential) one, and the negative binomial wait turns into the gamma one.

Of these, the geometric and binomial links are the ones used in calculation: the first gives the mean and variance, the second turns a question about the wait into a question about a count.
`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    notation:{

      title:`Negative Binomial Notation`,
      lead:`The negative binomial inherits the [geometric's](!/probability/distributions/discrete/geometric#15) two-definitions problem and raises it: two rival counts, a coefficient with a deliberate shift in both slots, and a support that starts at $r$ instead of zero or one. The marks below are how to tell which negative binomial a source means. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); $q = 1 - p$ from [binomial notation](!/probability/distributions/discrete/binomial#15); the coefficient's spellings from [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation); $E[X]$ and $\\operatorname{Var}(X)$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'family-declaration',
          tex:`$X \\sim \\operatorname{NB}(r, p)$`,
          read:`negative binomial: repeat until the r-th success, with success probability p`,
          means:`$\\operatorname{NB}$, $\\operatorname{NegBin}$, spelled-out $\\operatorname{NegativeBinomial}$ — and, in older texts, the **Pascal distribution** for the trials-counting version. The new slot is $r$, the target number of successes; setting it to one collapses the family onto the [geometric](!/probability/distributions/discrete/geometric#15): $\\operatorname{NB}(1, p) = \\operatorname{Geom}(p)$, conventions and all.`,
          cases:`Both of the geometric's rival definitions scale up: $X$ counts the **trials up to** the $r$-th success, or the **failures before** it — and software leans failures while texts lean trials, exactly as before; every fingerprint from the geometric's entry applies here with $r$ in place of one.`,
          confusedWith:`The binomial. The names differ by one word and the letters overlap, but the roles flip: the [binomial](!/probability/distributions/discrete/binomial#15) fixes the trials and counts successes, the negative binomial fixes the successes and counts trials — what is held constant is the entire difference, and the declaration's slots encode it.`,
        },
        {
          id:'shifted-coefficient',
          tex:`$P(X{=}k) = \\dbinom{k-1}{r-1} p^r q^{k-r}$`,
          read:`arrange the first k-minus-one trials; the last one is pinned as the r-th success`,
          means:`The coefficient's double shift is the formula's signature: the final trial **must** be the $r$-th success, so only the first $k{-}1$ trials are free to arrange, and only $r{-}1$ successes go among them — $\\binom{k-1}{r-1}$, not $\\binom{k}{r}$. The [failure abbreviation q](!/probability/distributions/discrete/binomial#15) compresses the tail as usual.`,
          cases:`The failures-counting convention wears a different coat: $\\binom{k+r-1}{k} p^r q^k$ — same pinned-last-trial logic, re-indexed so $k$ counts failures alone; the coefficient's shape (shifted top-and-bottom vs summed top) is itself a fingerprint of which convention is in force.`,
          confusedWith:`The binomial's unshifted $\\binom{n}{k}$. Restoring the "missing" ones — writing $\\binom{k}{r}$ — counts every arrangement of $r$ successes in $k$ trials, including those whose $r$-th success came earlier, sequences that never stop at $k$; the shift is the mathematics, not a typo.`,
        },
        {
          id:'shifted-support',
          tex:`$k = r,\\ r{+}1,\\ r{+}2,\\ \\ldots$`,
          read:`the support opens at r: fewer trials cannot hold r successes`,
          means:`The family's fourth support style: a **shifted open list** — unbounded above like the [Poisson's](!/probability/distributions/discrete/poisson#15), but starting at $r$, since $r$ successes need at least $r$ trials. The failures convention starts its list at $0$ instead — the support line, once again, is the convention's fingerprint.`,
          cases:`All four family support styles are now on record: the [binomial's](!/probability/distributions/discrete/binomial#15) closed list, the [Poisson's](!/probability/distributions/discrete/poisson#15) open ellipsis, the [hypergeometric's](!/probability/distributions/discrete/hypergeometric#15) computed clamps, and this shifted open list — reading the support clause identifies the family before the formula does.`,
          confusedWith:`A sum from zero. Summing the trials-convention pmf from $k = 0$ adds terms with negative factorial arguments — the support clause is not decoration but the guard that keeps the coefficient meaningful.`,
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
  
      title:`Negative Binomial at a Glance`,
      content:`This summary gathers the negative binomial distribution on one card of nine rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the number of successes to wait for, the chance of success on each trial, and the trial counts that can occur. Then come the probability that the last success lands on a given trial, the running total, the mean, the variance with the standard deviation, and the mode and median. The last rows give the geometric special case and the example of rolling a die until three sixes appear.`,
      formulaSheetAfter: `Reading the distribution as several geometric waits placed end to end explains most of the card: the mean and the variance are those of a single wait multiplied by the number of successes, and with a single success the whole card turns into the geometric one.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj17:{
      title:`Common Pitfalls`,
      content:`Three mistakes come up again and again in negative binomial problems. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip miscounts the trials. The mean $\\frac{r}{p}$ counts all trials, the successes included; the variance of a sum of $r$ independent geometric waits is $r$ times the geometric variance, so the standard deviation grows by $\\sqrt{r}$; and the $r$-th success must come on trial $k$, which gives $\\binom{k - 1}{r - 1}$. Checking where the support starts, squaring the standard deviation, or adding up the PMF values catches each slip.`,
      link:'',
    },
     links:{
      decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
        `,
        example:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Negative Binomial Distribution](!/probability/distributions/discrete/negative-binomial#11) →@
            `,
               calculators:`            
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
  title: "Negative Binomial Distribution: Trials Until the r-th Success",
  content: `
  The negative binomial distribution extends the geometric experiment by continuing the sequence of independent Bernoulli trials until a specified number of successes is reached. Rather than stopping at the first success, the experiment proceeds until the 
$r$-th success occurs. The random variable measures the total number of trials required to reach this target, capturing variability in how long repeated success takes to accumulate.
  `
}

const negativeBinomialExplanations = {
  "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query\n2. Enter r (number of successes) - how many successes you want to achieve\n3. Enter p (success probability) - probability of success on each trial (0 < p ≤ 1)\n4. For specific queries, enter k (number of failures) - failures before achieving r successes\n5. Click Calculate to see probabilities and distribution",
  
  "Parameters": "• r (number of successes): Target number of successes you want to achieve (must be positive integer)\n• p (success probability): Probability of success on each trial (0 < p ≤ 1)\n• k (number of failures): Number of failures that occur before the r-th success (non-negative integer)\n• q (failure probability): Equals 1 - p",
  
  "Query types": "• P(X = k): Probability of exactly k failures before r-th success\n• P(X < k): Probability of fewer than k failures before r-th success\n• P(X ≤ k): Probability of k or fewer failures before r-th success\n• P(X > k): Probability of more than k failures before r-th success\n• P(X ≥ k): Probability of k or more failures before r-th success",
  
  "Examples": "Customer acquisition: Need 5 customers (r=5) with 20% conversion rate (p=0.2). Select 'All values' to see distribution of prospects needed.\n\nManufacturing: Need to produce 10 good items (r=10) with 95% success rate (p=0.95). Select P(X≤3) and enter k=3 to find probability of at most 3 defects before getting 10 good items.\n\nSales calls: Need 3 sales (r=3) with 30% close rate (p=0.3). Select P(X=7) and enter k=7 to find probability of exactly 7 rejections before getting 3 sales.",
  
  "Interpretation": "• Mean (μ = r(1-p)/p): Expected number of failures before achieving r successes\n• Variance: Measure of variability in failure count\n• Std Dev: Typical deviation from expected failures\n• Chart: Shows probability distribution of failures - extends geometric distribution to multiple successes"
};

  // FAQ pass: the definition, the PMF, the mean and "when to use" each name
  // their own h2. Kept the geometric relationship — Special Cases and
  // Related Distributions are both commented out of the render array, so no
  // live heading serves it. The trials-versus-failures ambiguity is
  // explained on the geometric page and only referenced here; what this page
  // owns is the shifted coefficient and the shifted support.
  // FAQ pass 2026-10-31: kept all four; rewrote the end of the coefficient
  // answer, which said C(k, r) counts sequences ending in a failure (it
  // counts all of them, including those, as the pitfall box shows). Added
  // where the name comes from (fact box in the PMF section) and Banach's
  // matchboxes (fact box under Applications). No trials-or-failures mean
  // question: the earlier pass left that ambiguity to the geometric page.
  const faqQuestions = {
    obj1: {
      question: "What is the difference between the binomial and negative binomial?",
      answer: "What is held fixed. The [binomial](!/probability/distributions/discrete/binomial#15) fixes the number of trials and counts successes; the negative binomial fixes the number of successes and counts trials. Everything else follows from that swap — the binomial's support is bounded by n, while the negative binomial's runs upward without limit, since any number of trials might be needed.",
      sectionId: "15"
    },
    obj2: {
      question: "How is the negative binomial related to the geometric?",
      answer: "The geometric is the case r = 1: NB(1, p) = [Geom(p)](!/probability/distributions/discrete/geometric#15), conventions and all. Going the other way, a negative binomial variable is the sum of r independent geometrics — wait for the first success, then start over and wait for the second, r times. That is why the mean is r/p, exactly r times the geometric's 1/p.",
      sectionId: "15"
    },
    obj3: {
      question: "Why is the coefficient C(k−1, r−1) and not C(k, r)?",
      answer: "Because the last trial is pinned. The k-th trial must be the r-th success, or the sequence would have stopped earlier — so only the first k−1 trials are free to arrange, and only r−1 successes go among them. Writing C(k, r) also counts sequences whose r-th success came earlier, such as HHHTTT for the third head on flip six, which would have stopped before trial k. The shift is the mathematics, not a typo.",
      sectionId: "4"
    },
    obj4: {
      question: "Why does the negative binomial support start at r?",
      answer: "Because r successes need at least r trials — fewer is impossible, so the list opens at k = r and runs upward without bound. Summing the pmf from k = 0 instead feeds negative arguments into the binomial coefficient. Under the failures convention the list starts at 0, which is itself a fingerprint of which convention is in force.",
      sectionId: "15"
    },
    obj5: {
      question: "Why is it called the negative binomial distribution?",
      answer: "Because its probabilities are the terms of a binomial expansion with a negative exponent. With $q = 1 - p$, Newton's binomial series expands $(1 - q)^{-r}$ into an infinite sum, and multiplying each term by $p^r$ gives exactly the pmf values, one for each possible number of trials. The exponent $-r$ is the negative in the name, and since $(1 - q)^{-r} = p^{-r}$, the terms add up to $p^r \\cdot p^{-r} = 1$.",
      sectionId: "4"
    },
    obj6: {
      question: "What is Banach's matchbox problem?",
      answer: "A puzzle about two boxes of $50$ matches, one in each pocket, with a pocket picked at random for every match. When a box is first found empty, the other still holds about $7$ matches on average, and it is empty too only about 8% of the time. A box is found empty on its $51$st pick, a negative binomial wait with $r = 51$ and $p = \\frac{1}{2}$, and a fair coin seldom splits the picks that evenly for so long.",
      sectionId: "11"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Negative Binomial Distribution",
      "description": "Learn the negative binomial distribution for counting trials until r successes. Understand PMF, CDF, mean r/p, variance, and relationship to geometric.",
      "url": "https://www.learnmathclass.com/probability/distributions/discrete/negative-binomial",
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
        "name": "Negative Binomial Distribution"
      },
      "teaches": [
        "How negative binomial models trials until r successes",
        "The probability mass function and support",
        "Calculating mean as r/p and variance as r(1-p)/p²",
        "Relationship to geometric distribution as special case",
        "Finding mode and median of negative binomial distributions",
        "Real-world applications like sales quotas and quality control"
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
          "name": "Negative Binomial Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete/negative-binomial"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const nbC = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
  const nbP = (r, k) => (k < r ? 0 : nbC(k - 1, r - 1) * 0.4 ** r * 0.6 ** (k - r));
  const nbPx = (k) => k / 25.5 * 388;
  const nbBars = [].concat(
    Array.from({ length: 24 }, (_, i) => ({ from: 0, to: nbP(1, i + 1), color: 'f', dx: nbPx(i + 1) - 4 })),
    Array.from({ length: 22 }, (_, i) => ({ from: 0, to: nbP(3, i + 3), color: 'r', dx: nbPx(i + 3) })),
    Array.from({ length: 20 }, (_, i) => ({ from: 0, to: nbP(5, i + 5), color: 'g', dx: nbPx(i + 5) + 4 }))).filter((b) => b.to > 0.002);
  const nbSeq = [0, 0, 1, 0, 1, 0, 0, 0, 1];
  const nbDots = nbSeq.map((s, i) => ({ fn: () => 0, from: i + 1, to: i + 1, ends: [s ? 'closed' : 'open', s ? 'closed' : 'open'], color: s ? 'r' : 'g' }));
  const fpNbShapes = { kind: 'pieces', svgTitle: 'Negative binomial PMFs with p = 0.4 for r = 1, 3 and 5 successes', xRange: [-0.5, 25], yRange: [0, 0.42], xStep: 5, xLetter: 'k',
    pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }],
    yBars: nbBars,
    notes: [{ x: 12, y: 0.39, text: 'p = 0.4 in all three', pos: 'e' }, { x: 12, y: 0.36, text: 'blue: r = 1, mean 2.5', pos: 'e', color: 'f' }, { x: 12, y: 0.33, text: 'amber: r = 3, mean 7.5', pos: 'e', color: 'r' }, { x: 12, y: 0.3, text: 'navy: r = 5, mean 12.5', pos: 'e', color: 'g' }],
    caption: 'Larger r: the bars start at k = r, move right and spread out' };
  const fpNbWaits = { kind: 'pieces', svgTitle: 'Nine trials F F S F S F F F S: the wait for three successes split into three geometric waits of 3, 2 and 4 trials', xRange: [0, 11], yRange: [0, 1.2], yStep: 5, xLetter: 'trial', yLetter: ' ',
    pieces: [].concat(nbDots, [
      { fn: () => 0.4, from: 0.6, to: 3.4, ends: [null, null], color: 'f', label: { text: 'wait 1: 3', x: 2, y: 0.4, pos: 'n' } },
      { fn: () => 0.4, from: 3.6, to: 5.4, ends: [null, null], color: 'r', label: { text: 'wait 2: 2', x: 4.5, y: 0.4, pos: 'n' } },
      { fn: () => 0.4, from: 5.6, to: 9.4, ends: [null, null], color: 'g', label: { text: 'wait 3: 4', x: 7.5, y: 0.4, pos: 'n' } }]),
    notes: [{ x: 0.6, y: 1.1, text: 'filled: success, hollow: failure', pos: 'e' }, { x: 0.6, y: 0.98, text: 'X = 3 + 2 + 4 = 9 trials for r = 3', pos: 'e' }, { x: 0.6, y: 0.86, text: 'each wait is geometric: mean 1/p, variance (1 − p)/p²', pos: 'e' }],
    caption: 'r successes = r independent geometric waits, end to end' };
  const conceptIntroFigures = {
    thirdTable: ciThirdTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: discretePmfDiagrams.negativeBinomial,
      caption: 'Negative binomial PMF, r = 3, p = 0.4',
      text: 'The bars start at r, the fewest trials that can hold r successes, rise to a peak and then decay in a long right tail; the geometric distribution is the special case r equal to 1. Each height multiplies a binomial coefficient by p to the r and (1 minus p) to the k minus r. Raise r and watch the whole pattern shift right and widen on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_6_1: demoUnitFrame({
      svg: distributionExplorerDiagrams['negative-binomial-pmf'],
      caption: 'Negative binomial PMF with the mean marked',
      text: 'The marked mean sits to the right of the peak because of the long right tail: the expected number of trials is r over p, so each additional required success adds 1 over p trials on average. Linearity of expectation gives this without any summation. Change r and p and watch the mean marker move on the',
      href: '/probability/visual-tools/distributions/negative-binomial',
      linkText: 'distribution explorer',
    }),
    nbShapes: demoUnitFrame({
      svg: renderFunctionPlotV4(fpNbShapes),
      caption: 'What r does',
      text: 'Three negative binomial PMFs, all with p = 0.4. Blue, r = 1: the geometric case, tallest at k = 1. Amber, r = 3: the bars start at k = 3 and peak a few trials later. Navy, r = 5: they start at k = 5, sit further right and spread wider. The mean r/p grows from 2.5 to 7.5 to 12.5 trials.',
    }),
    nbWaits: demoUnitFrame({
      svg: renderFunctionPlotV4(fpNbWaits),
      caption: 'Three successes as three waits',
      text: 'One run of trials until the third success: F F S F S F F F S. Cut it after each success and it splits into three separate waits, of 3, 2 and 4 trials. Each wait is a geometric count that starts fresh, independent of the others, so X = 9 is their sum. Adding r means of 1/p gives r/p; adding r variances of (1 &#8722; p)/p&#178; gives r(1 &#8722; p)/p&#178;.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'mixing-up-trials-and-failures', name: `Mixing up trials and failures`, errorAt: 0,
        what: `The mean $\\frac{r}{p}$ counts all trials, the $r$ successes included. It is read as the expected number of failures, or it is compared with a result that counts failures only.`,
        wrong: [`For a die rolled until three 6's appear, $E[X] = \\frac{3}{1/6} = 18$ is read as the number of rolls that are not a 6.`],
        right: [`$X$ counts all the rolls, and three of them are the 6's. The number of failures is $Y = X - r$, so
$$E[Y] = \\frac{r}{p} - r = \\frac{r(1-p)}{p} = \\frac{3 \\cdot \\frac{5}{6}}{\\frac{1}{6}} = 15$$`],
        why: `The negative binomial has two conventions, one counting trials and one counting the failures before the $r$-th success, and sources and software do not agree on which to use. The formulas in the sections above count trials, while the calculator on this page counts failures.`,
        check: `Look at where the support starts. Under the trials convention $X \\geq r$, so here the PMF starts at $k = 3$; under the failures convention it starts at $0$. The two means always differ by exactly $r$: $18 - 15 = 3$.` },
      { id: 'multiplying-the-standard-deviation-by-r', name: `Multiplying the standard deviation by r`, errorAt: 0,
        what: `The negative binomial is the sum of $r$ independent geometric waits, and its standard deviation is taken as $r$ times the geometric one.`,
        wrong: [`For three 6's on a die, the geometric standard deviation is $\\sqrt{30} \\approx 5.477$, so
$$\\sigma = 3 \\times \\sqrt{30} \\approx 16.43$$`],
        right: [`The variances of independent variables add.`, `$$\\mathrm{Var}(X) = 30 + 30 + 30 = 90,$$
$$\\sigma = \\sqrt{90} \\approx 9.487$$`],
        why: `The mean does scale by $r$, from $\\frac{1}{p}$ to $\\frac{r}{p}$, so it seems natural for the spread to scale the same way. The standard deviation is the square root of a sum of variances, so it grows only like $\\sqrt{r}$.`,
        check: `Square the result and compare it with the variance formula. $(3\\sqrt{30})^2 = 270$, three times the $90$ that $\\frac{r(1-p)}{p^2}$ gives.` },
      { id: 'counting-the-successes-anywhere', name: `Counting the successes anywhere`, errorAt: 0,
        what: `The probability that the $r$-th success comes on trial $k$ is computed with the binomial formula for $r$ successes in $k$ trials, $\\binom{k}{r} p^r (1-p)^{k-r}$.`,
        wrong: [`For the third head on flip six, with $p = 0.5$,
$$P(X = 6) = \\binom{6}{3} (0.5)^3 (0.5)^3$$
$$= 20 \\cdot 0.015625 = 0.3125$$`, `This counts every sequence with three heads in six flips, including HHHTTT, where the third head came on flip three and the experiment would already have stopped.`],
        right: [`The sixth flip must be the third head, so the other two heads go among the first five flips.`, `$$P(X = 6) = \\binom{5}{2} (0.5)^3 (0.5)^3$$
$$= 10 \\cdot 0.015625 = 0.15625$$`],
        why: `Both formulas contain the same powers $p^r (1-p)^{k-r}$, and the coefficient $\\binom{k}{r}$ is the familiar one from the binomial, so the stopping rule gets lost.`,
        check: `The PMF values must add up to $1$. With $\\binom{k}{r}$ in place of $\\binom{k-1}{r-1}$, the values for $p = 0.5$ and $r = 3$ add up to $2$.` },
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
      { name: 'Parameters', formula: '$r$, the target number of successes (a positive integer); $p$, the success probability, $0 < p \\leq 1$', note: 'trials are independent with constant success probability $p$',
        sub: 'The two numbers that fix the distribution, as [the parameters section](!#2) explains.' },
      { name: 'Support', formula: '$k \\in \\{r, r + 1, r + 2, \\ldots\\}$', note: 'at least $r$ trials are needed to collect $r$ successes',
        sub: 'The trial numbers on which the $r$-th success can land, set out with [the PMF and its support](!#4).' },
      { name: 'PMF', formula: '$\\displaystyle P(X = k) = \\binom{k-1}{r-1} p^r (1-p)^{k-r}, \\quad k = r, r+1, r+2, \\ldots$', note: 'the $k$-th trial must be the $r$-th success; arrange $r - 1$ successes among the first $k - 1$ trials',
        sub: 'The probability that the $r$-th success comes on trial $k$, from [the PMF section](!#4).' },
      { name: 'CDF', formula: '$\\displaystyle F_X(k) = P(X \\leq k) = \\sum_{i=r}^{k} \\binom{i-1}{r-1} p^r (1-p)^{i-r} = I_p(r, k-r+1)$', note: 'no closed form; expressible through the regularized incomplete beta function',
        sub: 'The probability of reaching $r$ successes within $k$ trials, from [the CDF section](!#5).' },
      { name: 'Expected value', formula: '$\\displaystyle E[X] = \\frac{r}{p}$', note: '$r$ times the geometric wait, by linearity over $r$ independent geometric waits',
        sub: 'The average number of trials needed for $r$ successes, derived in [the expected value section](!#6).' },
      { name: 'Variance', formula: '$\\displaystyle \\mathrm{Var}(X) = \\frac{r(1-p)}{p^2}$; $\\displaystyle \\sigma = \\frac{\\sqrt{r(1-p)}}{p}$', note: 'grows linearly with $r$; explodes as $p \\to 0$',
        sub: 'How widely the number of trials spreads, worked out in [variance and standard deviation](!#7).' },
      { name: 'Mode and median', formula: '$\\displaystyle \\text{Mode} = r + \\left\\lfloor \\frac{(r-1)(1-p)}{p} \\right\\rfloor$ trials; the median lies between the mode and the mean and is computed numerically', note: 'right-skewed; the median is typically slightly below the mean',
        sub: 'The most likely trial count and the middle of the distribution, found in [mode and median](!#8).' },
      { name: 'Special case', formula: '$\\operatorname{NegBin}(1, p) = \\operatorname{Geom}(p)$', note: 'setting $r = 1$ collapses to the geometric distribution',
        sub: 'Waiting for a single success is the geometric wait, as [the key terms](!#0) note.' },
      { name: 'Canonical example', formula: 'rolling a die until three 6s: $r = 3$, $p = 1/6$', note: '$E[X] = 18$ rolls, $\\mathrm{Var}(X) = 90$, $\\sigma \\approx 9.49$',
        sub: 'The die-rolling wait the page works through; [variance and standard deviation](!#7) finishes its numbers.' },
    ],
  };

  // SpecialCases 2026-11-09: "Where the mode formula changes" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'If $r > 1$', text: 'Mode $= r + \\lfloor \\frac{(r-1)(1-p)}{p} \\rfloor$' },
    cases: [
      { when: '$\\frac{(r-1)(1-p)}{p}$ is whole', tag: 'two modes', tone: 'warn', rule: 'The value one below is a mode too',
        why: 'Two values tie for the highest probability.' },
      { when: '$r = 1$', tag: 'geometric', rule: 'Mode $= 1$', examples: '$r = 1$, $p = 0.4$: mode $= 1$',
        why: 'This reduces to the geometric distribution: success on the first trial is most likely.' },
    ],
  };

   return {
      props:{
        pageTheorems,
    specialCasesData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         negativeBinomialExplanations,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Negative Binomial Distribution: Trials Until r Successes | Learn Math Class",
        description: "Learn the negative binomial distribution for counting trials until r successes. Understand PMF, CDF, mean r/p, variance, and relationship to geometric.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete/negative-binomial",
        name: "Negative Binomial Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function NegativeBinomialDistributionPage({ pageTheorems,  specialCasesData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  negativeBinomialExplanations,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The geometric distribution already answers one waiting question: how many flips until the first head.`,
        content: [
          `For a fair coin the first head arrives on flip $k$ with probability $\\left(\\frac{1}{2}\\right)^{k-1} \\cdot \\frac{1}{2}$: a run of tails, then a head.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Ask instead how many flips until the third head, and the geometric formula has no answer.`,
        content: [
          `Before the third head there are two earlier heads, and they can sit anywhere among the earlier flips. A single run of tails followed by one head no longer describes the sequence, so the waiting time has to be counted afresh.`,
          ciTable('thirdTable'),
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [negative binomial distribution](!/probability/definitions#negative_binomial_distribution) with parameters $r$ and $p$ is the distribution of the number of independent trials needed to reach $r$ successes: $P(X = k) = \\binom{k-1}{r-1} p^r (1 - p)^{k-r}$ for $k = r, r + 1, \\dots$`,
        footer: `So the flips until the third head form a negative binomial with $r = 3$, $p = \\frac{1}{2}$ — like a game played until someone has won three rounds, not until the first round is won.`,
      },
      {
        id: 'kind',
        lead: `It is a waiting time again — now for several successes rather than one.`,
        content: [
          `The negative binomial distribution generalizes the [geometric distribution](!/probability/distributions/discrete/geometric) by counting the number of trials required until a fixed number of successes is reached, rather than just the first success. Trials are independent [Bernoulli experiments](!/probability/distributions/discrete#bernoulli) with constant success probability, and the process continues until the target number of successes is achieved.`,
          `Here, the [random variable](!/probability/random-variables) counts the total number of trials, including both successes and failures. The number of successes is fixed in advance, while the number of failures — and thus the total length of the experiment — is random.`,
          `This distribution is useful when success must occur multiple times before stopping, and the timing of those successes is uncertain.`,
          sectionsContent.links.decide,
          sectionsContent.obj1.example,
          sectionsContent.links.example,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost: with r = 1 the new distribution is the old one.`,
        content: [
          `Setting $r = 1$ in the formula leaves $\\binom{k-1}{0} p (1 - p)^{k-1} = (1 - p)^{k-1} p$, the geometric distribution exactly.`,
          `@academic[fact,id:negbin-one-success-geometric:With one success, negative binomial is geometric
The two distributions seem to be different families. With $r = 1$ the PMF $\\binom{k-1}{0}p(1 - p)^{k-1} = (1 - p)^{k-1}p$ is the geometric PMF: waiting for one success is the geometric wait.
---
builton: Negative binomial distribution | /probability/definitions#negative_binomial_distribution
summary: $\\operatorname{NegBin}(1, p) = \\operatorname{Geo}(p)$.]@`,
          `@academic[punchline:The negative binomial fixes the number of successes and leaves the number of trials to chance.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `What changes: the formula needs a count of arrangements, and books disagree on what X counts.`,
        content: `The factor $\\binom{k-1}{r-1}$ is the price of waiting for more than one success — it counts where the earlier successes can fall. And some texts let $X$ count only the failures before the $r$-th success, which shifts the values down by $r$; this page counts all trials, as the [probability mass function](!/probability/distributions/discrete/negative-binomial#4) section shows.`,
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
            current={'/probability/distributions/discrete/negative-binomial'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
            <div key={'parameters-negative'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
                        {processContent( sectionsContent.obj2.content)}
                    </div>,
                  <div key={'unit-nbShapes'} dangerouslySetInnerHTML={{ __html: demoUnits.nbShapes }} />,
            `Every PMF here starts at k = r: fewer than r trials cannot hold r successes.`,
                
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
           <div key={'pmf-negative'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
                  {processContent(sectionsContent.obj4.content)}
                  </div>,
                   <div key={'negative-pmf-visualization'} style={{transform:'scale(0.8)'}}>
                          
        <NegativeBinomialDistribution/>
        </div>,   
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `The CDF has no closed form and is summed term by term.`,
          `@academic[punchline:The last trial is always the final success, so only the trials before it are free to arrange.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a negative binomial probability](!/probability/distributions/methods/negative-binomial-probability) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
            <div key={'negative-cdf-visualization'} style={{transform:'scale(0.8)'}}>
                          
        
        <NegativeBinomialDistributionCDF/>
        </div>   
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-negbin-mean'} id="negbin-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
                  <div key={'unit-u_6_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_6_1 }} />,
          `The variance is derived by the same additive argument.`,
          `@academic[punchline:Each required success adds its own geometric wait, so the mean grows by 1/p trials per success.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-negbin-variance'} id="negbin-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <Theorem key={'thm-negbin-sum-of-geometrics'} id="negbin-sum-of-geometrics" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
                  <div key={'unit-nbWaits'} dangerouslySetInnerHTML={{ __html: demoUnits.nbWaits }} />,
          `Variances add only because the waits are independent: each one restarts after a success.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'special-cases-negative-binomial-mode-special-cases'}
            id="negative-binomial-mode-special-cases"
            title="Where the mode formula changes"
            source="/probability/distributions/discrete/negative-binomial"
            related={false}
            before={"The mode formula, then the two cases where it gives a different answer, each with its reason."}
            after={"Both rows change the answer, not the method: a tie adds a second mode, and $r = 1$ turns the distribution into the geometric one."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj8.afterCases,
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
                    <CalculatorInstructions key={'explanations'} explanations={negativeBinomialExplanations}/>,
                    <div key={'calculator'} style={{marginBottom:'-250px'}}>
                    <NegativeBinomialCalculator />,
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
          <Theorem key={'thm-negbin-binomial-duality'} id="negbin-binomial-duality" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule4,
          <DiagramFrame
            key={'concept-map-negative-binomial-related-distributions'}
            id="negative-binomial-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/discrete/negative-binomial"
            related={false}
          >
            <ConceptMap data={cm_negativeBinomialRelated} variant="graph" />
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
            id="negative-binomial-distribution-formula-summary"
            title="Negative binomial distribution at a glance"
            source="/probability/distributions/discrete/negative-binomial"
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
            id="negative-binomial-pitfalls"
            title="Common pitfalls with the negative binomial distribution"
            source="/probability/distributions/discrete/negative-binomial"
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
        title:`Negative Binomial Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Negative Binomial Distribution</h1>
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