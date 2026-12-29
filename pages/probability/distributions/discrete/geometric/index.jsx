
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'

// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'

// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import GeometricDistribution from '@/app/components/visualizations/probability/discrete-distribution/GeometricDistributionPMF'

// import GeometricDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/GeometricDistributionCDF'
// import GeometricDistributionCalculator from '@/app/components/calculators/probability/distributions/GeometricDistributionCalculator'
// import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'geometric distribution',
//     'geometric distribution formula',
//     'geometric probability',
//     'geometric PMF',
//     'geometric CDF',
//     'trials until first success',
//     'memoryless property',
//     'geometric mean variance',
//     'geometric distribution calculator',
//     'discrete probability distribution',
//     'waiting time distribution',
//     'first success probability',
//     'Bernoulli trials geometric',
//     'geometric distribution examples'
//   ]

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Geometric Distribution](!/probability/definitions#geometric_distribution) — number of trials until first success
// - [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — the single trial repeated until success
// - [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — the repeated structure of the geometric
// - [Negative Binomial Distribution](!/probability/definitions#negative_binomial_distribution) — the geometric is the $r=1$ special case
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = 1/p$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = (1-p)/p^2$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind geometric distribution`,
//       content:`
//       The geometric distribution serves to count the number of trials required until the first success occurs. Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), the number of trials is not fixed in advance. Instead, trials continue indefinitely until success happens for the first time.

// Each trial is a [Bernoulli experiment](!/probability/distributions/discrete#bernoulli): two outcomes, constant success probability, and [independence](!/probability/independence) between trials. The [random variable](!/probability/random-variables) counts when success occurs, not how many successes occur in total. This makes the geometric distribution fundamentally about waiting time rather than accumulation.

// A defining characteristic of the geometric distribution is the memoryless property: the probability that success occurs in future trials does not depend on how many failures have already occurred. The process effectively "restarts" after each failure.

 
// `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       **Example**:

// Flipping a [coin](!/probability/models/coin-toss) repeatedly until the first heads appears. If $X=4$, this means the first three flips were tails and the fourth flip was heads. The experiment stops as soon as success occurs.
     
//       `
  
  
//     },
//     obj2:{
//       title:`Parameters`,
//       content:`
//       $𝑝$: probability of success on a single trial, with $0<𝑝≤1$

// The geometric distribution models the number of trials needed to get the first success in a sequence of independent Bernoulli trials. 

// There's only one parameter — $𝑝$, the chance of success each time — which completely determines the shape of the distribution. 

// The outcomes are positive integers: $1,2,3,…$ where each value represents the trial number on which success first occurs.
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
//          The **probability mass function (PMF)** of a **geometric distribution** is given by:

// $$P(X = k) = (1-p)^{k-1} p, \\quad k = 1, 2, 3, \\ldots$$


// * **First Success**: The geometric distribution models the number of trials needed to get the first success in a sequence of independent Bernoulli trials.

// * **Support (Range of the Random Variable)**:
//   • The random variable $X$ can take on values $1, 2, 3, \\ldots$ (all positive integers).
//   • $X = k$ means the first success occurs on the $k$-th trial.
//   • The **support** is thus a countably infinite set.

// * **Logic Behind the Formula**:
//   • $(1-p)^{k-1}$: The probability of getting $k-1$ failures before the first success
//   • $p$: The probability of success on the $k$-th trial
//   • The total probability sums to 1:
  
//   $\\sum_{k=1}^{\\infty} P(X = k) = \\sum_{k=1}^{\\infty} (1-p)^{k-1} p = p \\sum_{k=1}^{\\infty} (1-p)^{k-1} = p \\cdot \\frac{1}{1-(1-p)} = p \\cdot \\frac{1}{p} = 1$
  
//   • This uses the geometric series formula: $\\sum_{k=0}^{\\infty} r^k = \\frac{1}{1-r}$ for $|r| < 1$

//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//    obj5:{
//   title:`Cumulative Distribution Function (CDF)`,
//   content:`
// The [cumulative distribution function (CDF)](!/probability/cdf) of a **geometric distribution** is given by:

// $$F_X(k) = P(X \\leq k) = 1 - (1-p)^k$$

// Where:
// $p$ = probability of success on each trial
// $k$ = number of trials until and including the first success (where $k \\geq 1$)
// $(1-p)$ = probability of failure on each trial

// ### Intuition Behind the Formula

// **Definition**: The [CDF](!/probability/cdf) gives the probability that the first success occurs on or before trial $k$.

// **Complement Approach**: 
// Instead of summing probabilities from 1 to $k$, it's easier to use the complement. The event "first success on or before trial $k$" is the complement of "first success after trial $k$", which means all of the first $k$ trials are failures:

// $$P(X \\leq k) = 1 - P(\\text{all first } k \\text{ trials fail}) = 1 - (1-p)^k$$

// **Verification by Summation**:
// We can verify this by summing the PMF:

// $$P(X \\leq k) = \\sum_{i=1}^{k} (1-p)^{i-1}p = p\\sum_{i=0}^{k-1} (1-p)^i = p \\cdot \\frac{1-(1-p)^k}{1-(1-p)} = 1-(1-p)^k$$

// **Monotonic Property**: As $k$ increases, $(1-p)^k$ decreases toward 0, so $F_X(k)$ increases toward 1, which reflects the increasing certainty that success will eventually occur.
//   `,
//   before:``,
//   after:``,
//   link:'',
// },
  
//   obj6: {
//   title: `Expected Value (Mean)`,
//   content: `
// As explained in the [general case for calculating expected value](!/probability/expected-value#general), the expected value of a discrete random variable is computed as a weighted sum where each possible value is multiplied by its probability:

// $$E[X] = \\sum_{x} x \\cdot P(X = x)$$

// For the **geometric distribution**, we apply this general formula to the specific probability mass function of this distribution.

// ### Formula

// $$E[X] = \\frac{1}{p}$$

// Where:
// $p$ = probability of success on each trial

// ### Derivation and Intuition

// Starting from the general definition and substituting the PMF $P(X = k) = (1-p)^{k-1}p$ for $k = 1, 2, 3, \\ldots$:

// $$E[X] = \\sum_{k=1}^{\\infty} k \\cdot (1-p)^{k-1} p = p \\sum_{k=1}^{\\infty} k \\cdot (1-p)^{k-1}$$

// Using the formula for the derivative of a geometric series, we recognize that:

// $$\\sum_{k=1}^{\\infty} k \\cdot r^{k-1} = \\frac{1}{(1-r)^2}$$

// Substituting $r = 1-p$:

// $$E[X] = p \\cdot \\frac{1}{(1-(1-p))^2} = p \\cdot \\frac{1}{p^2} = \\frac{1}{p}$$

// The result $E[X] = \\frac{1}{p}$ captures an intuitive relationship: if the probability of success on each trial is $p$, then on average you need $\\frac{1}{p}$ trials to achieve the first success. The smaller the probability of success, the more trials you expect to need.

// ### Example

// Consider rolling a die until you get a 6, where $p = \\frac{1}{6}$:

// $$E[X] = \\frac{1}{1/6} = 6$$

// On average, you expect to roll the die 6 times before seeing the first 6. This makes intuitive sense: with a 1-in-6 chance per roll, the average wait is 6 rolls.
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

// For the **geometric distribution**, we apply this formula to derive the variance.

// ### Formula

// $$\\mathrm{Var}(X) = \\frac{1-p}{p^2}$$

// Where:
// $p$ = probability of success on each trial
// $(1-p) = q$ = probability of failure on each trial

// ### Derivation and Intuition

// Starting with the shortcut formula, we need to calculate $\\mathbb{E}[X^2]$.

// We know from the expected value section that $\\mu = \\frac{1}{p}$.

// Using the PMF $P(X = k) = (1-p)^{k-1}p$ and applying summation techniques involving derivatives of geometric series:

// $$\\mathbb{E}[X^2] = \\sum_{k=1}^{\\infty} k^2 (1-p)^{k-1} p = \\frac{2-p}{p^2}$$

// Applying the shortcut formula:

// $$\\mathrm{Var}(X) = \\frac{2-p}{p^2} - \\left(\\frac{1}{p}\\right)^2 = \\frac{2-p}{p^2} - \\frac{1}{p^2} = \\frac{1-p}{p^2}$$

// The result $\\mathrm{Var}(X) = \\frac{1-p}{p^2}$ shows that variance increases as $p$ decreases. When success is rare (small $p$), the waiting time becomes highly variable—sometimes you succeed quickly, sometimes you wait a very long time. The quadratic relationship with $p$ in the denominator means variance grows rapidly as $p$ approaches zero.

// ### Standard Deviation

// $$\\sigma = \\sqrt{\\frac{1-p}{p^2}} = \\frac{\\sqrt{1-p}}{p}$$

// ### Example

// Consider rolling a die until you get a 6, where $p = \\frac{1}{6}$:

// $$\\mathrm{Var}(X) = \\frac{1 - \\frac{1}{6}}{(\\frac{1}{6})^2} = \\frac{\\frac{5}{6}}{\\frac{1}{36}} = \\frac{5}{6} \\times 36 = 30$$

// $$\\sigma = \\sqrt{30} \\approx 5.477$$

// The variance of 30 and standard deviation of about 5.5 indicate substantial variability around the expected wait time of 6 rolls. You might get lucky and succeed on roll 2, or unlucky and wait 15+ rolls.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     obj8: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value of $k$ (number of trials until first success) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

// For the geometric distribution, the [mode](!/probability/mode) is always:

// $$\\text{Mode} = 1$$

// **Intuition:** The geometric [PMF](!/probability/probability-function/pmf) is $p_X(k) = (1-p)^{k-1}p$, which decreases monotonically. The probability is highest at the first trial and decreases exponentially with each subsequent trial. Since each additional trial multiplies the probability by $(1-p) < 1$, the maximum probability always occurs at $k = 1$.

// **Example:** 
// For $p = 0.3$:
// • $P(X = 1) = 0.3$
// • $P(X = 2) = 0.7 \\times 0.3 = 0.21$
// • $P(X = 3) = 0.49 \\times 0.3 = 0.147$

// The [mode](!/probability/mode) is 1, representing that getting success on the first trial is always the most likely single outcome.

// This holds regardless of the value of $p$—whether success is rare ($p$ near 0) or common ($p$ near 1), the first trial is always most probable.

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

// For the geometric distribution, the [median](!/probability/median) can be found by solving:

// $$\\sum_{k=1}^{m} (1-p)^{k-1}p \\geq 0.5$$

// Using the [CDF](!/probability/cdf) $F(k) = 1 - (1-p)^k$, we solve:

// $$1 - (1-p)^m \\geq 0.5$$

// $$(1-p)^m \\leq 0.5$$

// $$m \\geq \\frac{\\ln(0.5)}{\\ln(1-p)} = \\frac{-\\ln(2)}{\\ln(1-p)}$$

// The median is:

// $$\\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\right\\rceil$$

// **Example:**
//  For $p = 0.5$:

// $$\\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(0.5)} \\right\\rceil = \\left\\lceil \\frac{0.693}{0.693} \\right\\rceil = 1$$

// **Example:** 
// For $p = 0.3$:

// $$\\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(0.7)} \\right\\rceil = \\left\\lceil \\frac{0.693}{0.357} \\right\\rceil = \\lceil 1.94 \\rceil = 2$$

// **Properties:**
// • The median is always close to $\\frac{1}{p}$ (the [expected value](!/probability/expected-value))
// • For high $p$, median = mode = 1
// • For low $p$, median > mode, reflecting right skew
// • The geometric distribution is always right-skewed (median ≥ mode)
  
// `,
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

// Suppose you're rolling a fair six-sided die until you get a 6. The probability of rolling a 6 is $p = \\frac{1}{6}$. The probability that you need exactly $k = 4$ rolls to get your first 6 is:

// $P(X = 4) = \\left(\\frac{5}{6}\\right)^{4-1} \\cdot \\frac{1}{6} = \\left(\\frac{5}{6}\\right)^{3} \\cdot \\frac{1}{6} \\approx 0.096$

// This means there's about a 9.6% chance that you'll need exactly 4 rolls to get your first 6.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`Interactive Calculator`,
//       content:`
//       This interactive calculator computes probabilities for the geometric distribution, which models the number of trials needed until the first success occurs. Enter your success probability ($p$) and choose whether you want the full distribution or specific probabilities like $P(X=k)$, $P(X<k)$, or $P(X≥k)$ to find how likely you are to achieve your first success on a particular trial. Perfect for modeling scenarios like sales conversions, quality testing, or any situation where you're waiting for the first success.
     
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
//       $X \\sim \\text{Geom}(p)$ or $X \\sim \\text{Geometric}(p)$ — **distribution of the random variable**.

// $\\text{Geom}(p)$ — **used to denote the distribution itself (not the random variable)**.

// $G(p)$ — **less common shorthand in some texts or software contexts**.

// $P(X = k) = (1 - p)^{k - 1} p, \\quad \\text{for } k = 1, 2, 3, \\ldots$ — **probability mass function (PMF)**, where:

// \t$p$ — probability of success on each trial

// \t$k$ — number of trials until first success

// **Alternative PMF formulation:**

// \t$P(X = k) = (1 - p)^k p, \\quad \\text{for } k = 0, 1, 2, \\ldots$ — number of failures before first success

// **Alternative notations:**

// \t$q = 1 - p$ — probability of failure, so PMF can be written as $P(X = k) = q^{k-1} p$

// **Key properties:**

// \t$E[X] = \\frac{1}{p}$ — expected value (mean)

// \t$\\text{Var}(X) = \\frac{1-p}{p^2}$ — variance

// **Memoryless property:**

// \t$P(X > m + n \\mid X > m) = P(X > n)$ — the distribution has no memory
      
//   @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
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
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Geometric Distribution](!/probability/distributions/discrete/geometric#11) →@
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
//   title: "Geometric Distribution: Trials Until First Success",
//   content: `
//   The geometric distribution is based on a sequence of independent Bernoulli trials that continues until the first success occurs. The number of trials is not fixed in advance; instead, the experiment stops as soon as success is observed. The random variable represents how long it takes to achieve the first success, making the timing of success — not the total count — the central focus.
//   `
// }


// const geometricExplanations = {
//   "How to use": "1. Select probability type: 'All values' shows full distribution, or choose a specific query like P(X=k) or P(X≤k)\n2. Enter p (success probability) - must be between 0 and 1, cannot be 0\n3. For specific queries, enter k (trial number) - must be a positive integer\n4. Click Calculate to see results including mean, variance, and probability distribution",
  
//   "Parameters": "• p (success probability): Probability of success on each trial (0 < p ≤ 1)\n• k (number of trials): Which trial you're interested in - must be at least 1\n• q (failure probability): Equals 1 - p, probability of failure on each trial",
  
//   "Query types": "• P(X = k): Probability that first success occurs on exactly trial k\n• P(X < k): Probability that first success occurs before trial k\n• P(X ≤ k): Probability that first success occurs on or before trial k\n• P(X > k): Probability that first success occurs after trial k\n• P(X ≥ k): Probability that first success occurs on or after trial k",
  
//   "Examples": "Sales calls: If conversion rate is 0.2 (p=0.2), enter p=0.2 and select 'All values' to see distribution of trials until first sale.\n\nQuality testing: With 10% defect rate (p=0.1), select P(X≤5) and enter k=5 to find probability of finding first defect within 5 items.\n\nJob applications: With 30% interview rate (p=0.3), select P(X=3) and enter k=3 to find probability of getting first interview on exactly the 3rd application.",
  
//   "Interpretation": "• Mean (μ = 1/p): Expected number of trials until first success\n• Variance (σ² = (1-p)/p²): Variability in number of trials needed\n• Std Dev (σ): Typical deviation from expected trials\n• Chart: Shows how probability decreases as trial number increases - first few trials most likely"
// };

//   const faqQuestions = {
//     obj1: {
//       question: "What is the geometric distribution?",
//       answer: "The geometric distribution models the number of trials needed until the first success occurs in a sequence of independent Bernoulli trials. Unlike the binomial distribution where trials are fixed, the geometric distribution continues until success happens. It has one parameter p (probability of success on each trial)."
//     },
//     obj2: {
//       question: "What is the geometric probability formula?",
//       answer: "The probability of first success on trial k is P(X = k) = (1-p)^(k-1) × p, where p is the success probability. This formula multiplies the probability of k-1 failures by the probability of success on trial k. The support is all positive integers: 1, 2, 3, ..."
//     },
//     obj3: {
//       question: "How do you find the mean of a geometric distribution?",
//       answer: "The mean (expected value) of a geometric distribution is E[X] = 1/p, where p is the probability of success. If success probability is 1/6 (like rolling a specific number on a die), you expect to need 6 trials on average. The smaller p is, the more trials you expect to need."
//     },
//     obj4: {
//       question: "What is the memoryless property?",
//       answer: "The memoryless property means that the probability of success in future trials doesn't depend on how many failures have already occurred. Mathematically: P(X > m + n | X > m) = P(X > n). The process 'resets' after each failure—past failures don't affect future success chances."
//     },
//     obj5: {
//       question: "When should you use the geometric distribution?",
//       answer: "Use the geometric distribution when counting trials until the first success, with independent trials having constant success probability. Common examples include: number of sales calls until first sale, items inspected until finding first defect, or coin flips until first heads. The key distinction from binomial is that trials continue until success rather than being fixed in advance."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Geometric Distribution",
//       "description": "Learn the geometric distribution for modeling trials until first success. Understand PMF, CDF, mean 1/p, variance, and the memoryless property.",
//       "url": "https://www.learnmathclass.com/probability/distributions/discrete/geometric",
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
//         "name": "Geometric Distribution"
//       },
//       "teaches": [
//         "How the geometric distribution models trials until first success",
//         "The probability mass function and geometric series",
//         "Calculating mean as 1/p and variance as (1-p)/p²",
//         "The memoryless property unique to geometric distributions",
//         "Finding mode and median of geometric distributions",
//         "Real-world applications of geometric probability"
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
//           "name": "Geometric Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/discrete/geometric"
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
//          geometricExplanations,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Geometric Distribution: PMF, Mean & Memoryless | Learn Math Class",
//         description: "Learn the geometric distribution for modeling trials until first success. Understand PMF, CDF, mean 1/p, variance, and the memoryless property.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/discrete/geometric",
//         name: "Geometric Distribution"
//       },
        
//        }
//     }
//    }

// export default function GeometricDistributionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   geometricExplanations,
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
//           sectionsContent.obj1.content,
//           sectionsContent.links.decide,
//           sectionsContent.obj1.example,
//           sectionsContent.links.example,
//         ]
//     },

//       {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[

//             <div key={'notation-geometric'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//                                 {processContent(sectionsContent.obj15.content)}
//                             </div>,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//             <div key={'parameters-geometric'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//               {processContent( sectionsContent.obj2.content)}
//           </div>,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//            <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,
//           <div key={'pmf-visualization-geometric'} style={{transform:'scale(0.8)'}}>
//            <GeometricDistribution/>

//           </div>        
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//             <div key={'cdf-visualization-geometric'} style={{transform:'scale(0.8)'}}>
           
//            <GeometricDistributionCDF/>

//           </div>    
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
//           sectionsContent.obj12.content,
//           <CalculatorInstructions key={'instructions'} explanations={geometricExplanations}/>,
//           <div  key={'calculator'} style={{marginBottom:'-250px'}}>
//           <GeometricDistributionCalculator/>
//           </div>,
//           sectionsContent.links.calculators,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Distribution</h1>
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
import GeometricDistribution from '@/app/components/visualizations/probability/discrete-distribution/GeometricDistributionPMF'

import GeometricDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/GeometricDistributionCDF'
import GeometricDistributionCalculator from '@/app/components/calculators/probability/distributions/GeometricDistributionCalculator'
import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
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
const cm_geometricRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    special: { label: 'special case', color: '#06357A', dash: '' },
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
    built: { label: 'built from', color: '#2563EB', dash: '6 4' },
    link: { label: 'same trials', color: '#64748b', dash: '' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 150,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    bands: [{ from: 0, to: 2, label: 'Discrete', color: '#f1f5f9' }, { from: 2, to: 3, label: 'Continuous', color: '#eff6ff' }],
    nodes: [
      { id: 'bern', name: 'Bernoulli', x: 0, y: 0.2, href: '/probability/distributions/discrete#bernoulli', text: 'One trial that succeeds with probability $p$.' },
      { id: 'bin', name: 'Binomial', x: 0, y: 1, href: '/probability/distributions/discrete/binomial', text: 'The number of successes in a fixed number $n$ of trials.' },
      { id: 'nb', name: 'Negative binomial', x: 0, y: 1.8, href: '/probability/distributions/discrete/negative-binomial', text: 'The number of trials needed to reach the $r$-th success; a sum of $r$ independent geometric waits.' },
      { id: 'geo', name: 'Geometric', x: 1, y: 1, text: 'The number of trials needed to reach the first success. The first success among several independent runs of trials is again geometric.' },
      { id: 'exp', name: 'Exponential', x: 2, y: 1, href: '/probability/distributions/continuous/exponential', text: 'The waiting time for an event at a constant rate $\\lambda$; the only continuous distribution with no memory.' },
    ],
    edges: [
      { from: 'bern', to: 'geo', kind: 'built', label: 'repeated', text: 'the geometric counts how many Bernoulli trials it takes to see the first success' },
      { from: 'bin', to: 'geo', kind: 'link', label: 'same trials', text: 'the first success comes after trial $n$ exactly when the first $n$ trials hold no success' },
      { from: 'geo', to: 'nb', kind: 'special', label: '$r = 1$', text: 'the geometric is the negative binomial with $r = 1$' },
      { from: 'geo', to: 'exp', kind: 'limit', label: 'steps shrink', text: 'the geometric wait turns into the exponential wait as the time between trials shrinks' },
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
      { skill: "Find a geometric probability", href: "/probability/distributions/methods/geometric-probability", desc: "Repeat a trial until the first success: $k - 1$ failures then one success, and a short tail formula for \"more than $k$ trials\".", level: "composite", here: "#4" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find a negative binomial probability", href: "/probability/distributions/methods/negative-binomial-probability", desc: "The trial of the $r$th success: $r - 1$ successes somewhere in the first $k - 1$ trials, then a success on trial $k$.", level: "composite" },
      { skill: "Find an exponential probability", href: "/probability/distributions/methods/exponential-probability", desc: "Waiting times at a constant rate: get $\\lambda$ from the mean, then use $1 - e^{-\\lambda x}$ or the tail $e^{-\\lambda x}$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete/geometric')

  const keyWords = [
    'geometric distribution',
    'geometric distribution formula',
    'geometric probability',
    'geometric PMF',
    'geometric CDF',
    'trials until first success',
    'memoryless property',
    'geometric mean variance',
    'geometric distribution calculator',
    'discrete probability distribution',
    'waiting time distribution',
    'first success probability',
    'Bernoulli trials geometric',
    'geometric distribution examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // obj16 — summary capstone: Geometric at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Parameter</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p ∈ (0, 1] — success probability per trial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent Bernoulli trials with constant p</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k ∈ {1, 2, 3, ...}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k is the trial on which the first success occurs</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = (1 − p)<sup>k − 1</sup> · p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(k − 1) failures, then a success — strictly decreasing in k</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(k) = 1 − (1 − p)<sup>k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">complement of &quot;all first k trials fail&quot;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = 1 / p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rolling for a 6: p = 1/6, so E[X] = 6 trials on average</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = (1 − p) / p<sup>2</sup>; σ = √(1 − p) / p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grows rapidly as p → 0 — rare successes are highly variable</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = 1 always; median = ⌈−ln 2 / ln(1 − p)⌉</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">PMF is strictly decreasing, so trial 1 is always most likely</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Memoryless property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X &gt; m + n | X &gt; m) = P(X &gt; n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the only discrete distribution with this property</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Relation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Geom(p) = <a href="/probability/distributions/discrete/negative-binomial" style="${linkStyle}">NegBin</a>(1, p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">geometric is the r = 1 special case of the negative binomial</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">rolling a die until the first 6: p = 1/6</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 6, Var(X) = 30, σ ≈ 5.48</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // geometric distribution") — template A, definition last. Running instance:
    // rolling a fair die until the first 6, p = 1/6. Old obj1 text is kept in
    // sectionsContent.obj1, unused; its paragraphs, formula box and link,
    // pitfall aside, the example box, both link chips, the geoMemory demo frame
    // with its line and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciWaitTable = ciTableOpen(['first 6 on roll k', 'what must happen', 'probability']) +
      ciRow(['1', '6', '1/6 ≈ 0.167']) +
      ciRow(['2', 'not 6, then 6', '(5/6)(1/6) ≈ 0.139'], { shade: true }) +
      ciRow(['3', 'not 6, not 6, then 6', '(5/6)²(1/6) ≈ 0.116']) +
      ciRow(['4', 'three misses, then 6', '(5/6)³(1/6) ≈ 0.096'], { shade: true }) +
      ciRow(['k', 'k − 1 misses, then 6', '(5/6)ᵏ⁻¹(1/6)'], { last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Geometric Distribution](!/probability/definitions#geometric_distribution) — number of trials until first success
- [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — the single trial repeated until success
- [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — the repeated structure of the geometric
- [Negative Binomial Distribution](!/probability/definitions#negative_binomial_distribution) — the geometric is the $r=1$ special case
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = 1/p$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = (1-p)/p^2$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind geometric distribution`,
      content:`
      The geometric distribution serves to count the number of trials required until the first success occurs. Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), the number of trials is not fixed in advance. Instead, trials continue indefinitely until success happens for the first time.

Each trial is a [Bernoulli experiment](!/probability/distributions/discrete#bernoulli): two outcomes, constant success probability, and [independence](!/probability/independence) between trials. The [random variable](!/probability/random-variables) counts when success occurs, not how many successes occur in total. This makes the geometric distribution fundamentally about waiting time rather than accumulation.

A defining characteristic of the geometric distribution is the memoryless property: the probability that success occurs in future trials does not depend on how many failures have already occurred. The process effectively "restarts" after each failure.

In symbols:

@academic[formula_callout:Geometric Memoryless
$$P(X > m + n \\mid X > m) = P(X > n)$$
/probability/formulas#geometric_memoryless]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Expecting a success to be due
For a fair coin after five tails, reading $P(X > 6) = \\frac{1}{64}$ as the chance that flip six is a tail too makes heads look $\\frac{63}{64}$ likely. Given the five tails, $P(X = 6 \\mid X > 5) = \\frac{1}{2}$, as on the first flip.
[Read more](!#pitfall-expecting-a-success-to-be-due)]@

Read the identity with $m$ as the number of trials that have already failed and $n$ as a number of trials still to come. The left side is the chance of waiting more than $n$ further trials after those failures; the right side is the chance of waiting more than $n$ trials from the very start. The two are equal for every $m$: the trials already played are spent, and each new trial succeeds with the same probability $p$.

 
`,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Flipping a [coin](!/probability/models/coin-toss) repeatedly until the first heads appears. If $X=4$, this means the first three flips were tails and the fourth flip was heads. The experiment stops as soon as success occurs.]@
     
      `
  
  
    },
    obj2:{
      title:`Parameters`,
      content:`
      $p$: probability of success on a single trial, with $0<p≤1$

The geometric distribution models the number of trials needed to get the first success in a sequence of independent Bernoulli trials. 

There's only one parameter — $p$, the chance of success each time — which completely determines the shape of the distribution. 

The outcomes are positive integers: $1,2,3,…$ where each value represents the trial number on which success first occurs.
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
         The **probability mass function (PMF)** of a **geometric distribution** is given by:

@academic[formula_callout:Geometric PMF
$$P(X = k) = (1-p)^{k-1} p, \\quad k = 1, 2, 3, \\ldots$$
/probability/formulas#geometric_pmf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


* **First Success**: The geometric distribution models the number of trials needed to get the first success in a sequence of independent Bernoulli trials.

* **Support (Range of the Random Variable)**:
  • The random variable $X$ can take on values $1, 2, 3, \\ldots$ (all positive integers).
  • $X = k$ means the first success occurs on the $k$-th trial.
  • The **support** is thus a countably infinite set.

* **Logic Behind the Formula**:
  • $(1-p)^{k-1}$: The probability of getting $k-1$ failures before the first success
  • $p$: The probability of success on the $k$-th trial
  • The total probability sums to 1:
  
  $\\sum_{k=1}^{\\infty} P(X = k) = \\sum_{k=1}^{\\infty} (1-p)^{k-1} p = p \\sum_{k=1}^{\\infty} (1-p)^{k-1} = p \\cdot \\frac{1}{1-(1-p)} = p \\cdot \\frac{1}{p} = 1$
  
  • This uses the geometric series formula: $\\sum_{k=0}^{\\infty} r^k = \\frac{1}{1-r}$ for $|r| < 1$

      `,
      before:``,
      after:``,
      link:'',
  
    },
   obj5:{
  title:`Cumulative Distribution Function (CDF)`,
  content:`
The [cumulative distribution function (CDF)](!/probability/cdf) of a **geometric distribution** is given by:

@academic[formula_callout:Geometric CDF
$$F_X(k) = P(X \\leq k) = 1 - (1-p)^k$$
/probability/formulas#geometric_cdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$p$ = probability of success on each trial
$k$ = number of trials until and including the first success (where $k \\geq 1$)
$(1-p)$ = probability of failure on each trial

### Intuition Behind the Formula

**Definition**: The [CDF](!/probability/cdf) gives the probability that the first success occurs on or before trial $k$.

**Complement Approach**: 
Instead of summing probabilities from 1 to $k$, it's easier to use the complement. The event "first success on or before trial $k$" is the complement of "first success after trial $k$", which means all of the first $k$ trials are failures:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\leq k) = 1 - P(\\text{all first } k \\text{ trials fail}) = 1 - (1-p)^k$$]@

@academic[pitfall,aside:true,width:35%:Adding p for each trial
Writing $P(X \\leq 6) = 6 \\times \\frac{1}{6} = 1$ for a die adds the chance of a 6 on each roll and makes a 6 within six rolls certain. The complement gives $P(X \\leq 6) = 1 - \\left(\\frac{5}{6}\\right)^6 \\approx 0.665$.
[Read more](!#pitfall-adding-p-for-each-trial)]@

The event that the first success comes within $k$ trials can happen in $k$ different ways, one for each trial on which it can arrive, and each way has its own probability. The complement happens in only one way: all of the first $k$ trials fail. Because the trials are independent, those $k$ failure probabilities multiply, which is why the complement is the shorter road to the CDF.

**Verification by Summation**:
We can verify this by summing the PMF:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\leq k) = \\sum_{i=1}^{k} (1-p)^{i-1}p = p\\sum_{i=0}^{k-1} (1-p)^i = p \\cdot \\frac{1-(1-p)^k}{1-(1-p)} = 1-(1-p)^k$$]@
`,
     afterProof: `**Monotonic Property**: As $k$ increases, $(1-p)^k$ decreases toward 0, so $F_X(k)$ increases toward 1, which reflects the increasing certainty that success will eventually occur.


The same tail can be read in the other direction. Suppose $p$ is unknown and $n$ trials have been run with no success at all. Each candidate value of $p$ gives that run the probability $(1-p)^n$, which is tiny when $p$ is large, so a long run of failures rules out the larger values of $p$ and leaves only the small ones as believable.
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

For the **geometric distribution**, we apply this general formula to the specific probability mass function of this distribution.

### Formula`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$p$ = probability of success on each trial

### Derivation and Intuition

Starting from the general definition and substituting the PMF $P(X = k) = (1-p)^{k-1}p$ for $k = 1, 2, 3, \\ldots$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\sum_{k=1}^{\\infty} k \\cdot (1-p)^{k-1} p = p \\sum_{k=1}^{\\infty} k \\cdot (1-p)^{k-1}$$]@

Using the formula for the derivative of a geometric series, we recognize that:

@academic[formula_callout:Expected Value (Mean)
$$\\sum_{k=1}^{\\infty} k \\cdot r^{k-1} = \\frac{1}{(1-r)^2}$$]@

Substituting $r = 1-p$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = p \\cdot \\frac{1}{(1-(1-p))^2} = p \\cdot \\frac{1}{p^2} = \\frac{1}{p}$$]@
`,
    afterProof: `The result $E[X] = \\frac{1}{p}$ captures an intuitive relationship: if the probability of success on each trial is $p$, then on average you need $\\frac{1}{p}$ trials to achieve the first success. The smaller the probability of success, the more trials you expect to need.

### Example

Consider rolling a die until you get a 6, where $p = \\frac{1}{6}$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{1}{1/6} = 6$$]@

On average, you expect to roll the die 6 times, counting the roll that shows the first 6. This makes intuitive sense: with a 1-in-6 chance per roll, the average wait is 6 rolls.

To compute the expected value of a geometric distribution for your own parameters, step by step, use the [geometric expected value calculator](!/probability/calculators/expected-value/geometric).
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

For the **geometric distribution**, we apply this formula to derive the variance.

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$p$ = probability of success on each trial
$(1-p) = q$ = probability of failure on each trial

### Derivation and Intuition

Starting with the shortcut formula, we need to calculate $\\mathbb{E}[X^2]$.

We know from the expected value section that $\\mu = \\frac{1}{p}$.

Using the PMF $P(X = k) = (1-p)^{k-1}p$ and applying summation techniques involving derivatives of geometric series:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\sum_{k=1}^{\\infty} k^2 (1-p)^{k-1} p = \\frac{2-p}{p^2}$$]@

Applying the shortcut formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{2-p}{p^2} - \\left(\\frac{1}{p}\\right)^2 = \\frac{2-p}{p^2} - \\frac{1}{p^2} = \\frac{1-p}{p^2}$$]@
`,
      afterProof: `The result $\\mathrm{Var}(X) = \\frac{1-p}{p^2}$ shows that variance increases as $p$ decreases. When success is rare (small $p$), the waiting time becomes highly variable—sometimes you succeed quickly, sometimes you wait a very long time. The quadratic relationship with $p$ in the denominator means variance grows rapidly as $p$ approaches zero.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{\\frac{1-p}{p^2}} = \\frac{\\sqrt{1-p}}{p}$$]@

### Example

Consider rolling a die until you get a 6, where $p = \\frac{1}{6}$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{1 - \\frac{1}{6}}{(\\frac{1}{6})^2} = \\frac{\\frac{5}{6}}{\\frac{1}{36}} = \\frac{5}{6} \\times 36 = 30$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{30} \\approx 5.477$$]@

The variance of 30 and standard deviation of about 5.5 indicate substantial variability around the expected wait time of 6 rolls. You might get lucky and succeed on roll 2, or unlucky and wait 15+ rolls.

@academic[punchline:When success is rare, the spread of the wait is nearly as large as the wait itself.]@
  `,
  before: ``,
  after: ``,
  link: '',
},
    obj8: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value of $k$ (number of trials until first success) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

For the geometric distribution, the [mode](!/probability/mode) is always:

@academic[formula_callout:Mode and Median
$$\\text{Mode} = 1$$]@

**Intuition:** The geometric [PMF](!/probability/probability-function/pmf) is $p_X(k) = (1-p)^{k-1}p$, which decreases monotonically. The probability is highest at the first trial and decreases exponentially with each subsequent trial. Since each additional trial multiplies the probability by $(1-p) < 1$, the maximum probability always occurs at $k = 1$.

@academic[example:Example
For $p = 0.3$:
• $P(X = 1) = 0.3$
• $P(X = 2) = 0.7 \\times 0.3 = 0.21$
• $P(X = 3) = 0.49 \\times 0.3 = 0.147$

The [mode](!/probability/mode) is 1, representing that getting success on the first trial is always the most likely single outcome.]@

This holds regardless of the value of $p$—whether success is rare ($p$ near 0) or common ($p$ near 1), the first trial is always most probable.

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

For the geometric distribution, the [median](!/probability/median) can be found by solving:

@academic[formula_callout:Mode and Median
$$\\sum_{k=1}^{m} (1-p)^{k-1}p \\geq 0.5$$]@

Using the [CDF](!/probability/cdf) $F(k) = 1 - (1-p)^k$, we solve:

@academic[formula_callout:Mode and Median
$$1 - (1-p)^m \\geq 0.5$$]@

@academic[formula_callout:Mode and Median
$$(1-p)^m \\leq 0.5$$]@

@academic[formula_callout:Mode and Median
$$m \\geq \\frac{\\ln(0.5)}{\\ln(1-p)} = \\frac{-\\ln(2)}{\\ln(1-p)}$$]@

The median is:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\right\\rceil$$]@

**Example:**
 For $p = 0.5$:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(0.5)} \\right\\rceil = \\left\\lceil \\frac{0.693}{0.693} \\right\\rceil = 1$$]@

**Example:** 
For $p = 0.3$:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(0.7)} \\right\\rceil = \\left\\lceil \\frac{0.693}{0.357} \\right\\rceil = \\lceil 1.94 \\rceil = 2$$]@

**Properties:**
• The median is about $\\frac{\\ln 2}{p} \\approx \\frac{0.69}{p}$ for small $p$, well below the [expected value](!/probability/expected-value) $\\frac{1}{p}$
• For high $p$, median = mode = 1
• For low $p$, median > mode, reflecting right skew
• The geometric distribution is always right-skewed (median ≥ mode)
  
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

Suppose you're rolling a fair six-sided die until you get a 6. The probability of rolling a 6 is $p = \\frac{1}{6}$. The probability that you need exactly $k = 4$ rolls to get your first 6 is:

$P(X = 4) = \\left(\\frac{5}{6}\\right)^{4-1} \\cdot \\frac{1}{6} = \\left(\\frac{5}{6}\\right)^{3} \\cdot \\frac{1}{6} \\approx 0.096$

@academic[pitfall,aside:true,width:35%:Using k failures in the exponent
Writing $\\left(\\frac{5}{6}\\right)^{4} \\cdot \\frac{1}{6} \\approx 0.080$ puts four failed rolls before the 6, which is the chance of needing five rolls. Exactly $4$ rolls means $3$ failures: $P(X = 4) \\approx 0.096$.
[Read more](!#pitfall-using-k-failures-in-the-exponent)]@

This means there's about a 9.6% chance that you'll need exactly 4 rolls to get your first 6.

The roll that shows the first 6 is itself one of the $k$ rolls being counted. Every term of the PMF is built from the same two pieces: a run of failed rolls, each with probability $\\frac{5}{6}$, and then one roll that shows a 6 with probability $\\frac{1}{6}$.
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`Interactive Calculator`,
      content:`
      This interactive calculator computes probabilities for the geometric distribution, which models the number of trials needed until the first success occurs. Enter your success probability ($p$) and choose whether you want the full distribution or specific probabilities like $P(X=k)$, $P(X<k)$, or $P(X≥k)$ to find how likely you are to achieve your first success on a particular trial. Perfect for modeling scenarios like sales conversions, quality testing, or any situation where you're waiting for the first success.
     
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
The geometric distribution is the simplest waiting-time distribution. Its relatives wait for more than one success, count the same trials another way, or measure the same wait in continuous time.

### Negative binomial: waiting for several successes

The [negative binomial](!/probability/distributions/discrete/negative-binomial) distribution counts the trials needed to reach the $r$-th success, and the geometric is its case $r = 1$. After each success the wait for the next one starts afresh, so the total is a sum of $r$ independent geometric waits $X_1, \\ldots, X_r$:`,
  contentAfterRule3: `
The mean and the variance are therefore $r$ times the geometric ones, $\\frac{r}{p}$ and $\\frac{r(1-p)}{p^2}$.

### Binomial: the same trials, a fixed number of them

The [binomial](!/probability/distributions/discrete/binomial) distribution fixes the number of trials and counts successes; the geometric fixes one success and counts trials. The two meet in the tail formula, because the first success comes after trial $n$ exactly when the first $n$ trials hold no success. For $Y \\sim \\operatorname{Bin}(n, p)$:

@academic[formula_callout:Related Distributions
$$P(X > n) = (1-p)^n = P(Y = 0)$$]@

### Exponential: the same wait in continuous time

The [exponential](!/probability/distributions/continuous/exponential) distribution is the only continuous distribution with no memory, as the geometric is the only discrete one. Run one trial every $\\Delta t$ units of time and let each succeed with probability $p = \\lambda \\Delta t$. The wait $T$ is the number of trials times $\\Delta t$, and

@academic[formula_callout:Related Distributions
$$P(T > t) = (1 - \\lambda \\Delta t)^{t / \\Delta t} \\to e^{-\\lambda t} \\quad \\text{as } \\Delta t \\to 0$$]@

so the geometric wait turns into the exponential wait as the steps shrink.

### The first of several waits

Run two independent sequences of trials side by side, with success chances $p_1$ and $p_2$, and stop at the first success in either. A step passes with no success with probability $(1 - p_1)(1 - p_2)$, so the stopping time is again geometric, with success chance $1 - (1 - p_1)(1 - p_2)$. With two dice rolled together and a six wanted on either, that chance is $1 - \\frac{25}{36} = \\frac{11}{36}$, and the mean wait drops from $6$ rolls to $\\frac{36}{11} \\approx 3.3$.

Of these, the negative binomial and exponential links matter most: the first extends the wait to several successes, the second carries the memoryless property over to continuous time.
`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    notation:{

      title:`Geometric Notation`,
      lead:`The geometric is the family's cautionary tale: one name, two incompatible definitions, and nothing but the notation to tell them apart. The [parameter-convention warning](!/probability/distributions#notation) names this page as its worst case — the marks below are how to read which geometric a source means before trusting a single formula. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); $q = 1 - p$ from [binomial notation](!/probability/distributions/discrete/binomial#15); the given-bar from [conditional probability notation](!/probability/conditional-probability#notation); $E[X]$ and $\\operatorname{Var}(X)$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'two-definitions',
          tex:`$X \\sim \\operatorname{Geom}(p)$`,
          read:`X follows a geometric distribution — but which one, the declaration alone cannot say`,
          means:`$\\operatorname{Geom}(p)$, spelled-out $\\operatorname{Geometric}(p)$, occasionally $G(p)$ — and behind every spelling, two rival definitions: $X$ counts the **trials up to and including** the first success, or the **failures before** it. The declaration looks identical either way; only the surrounding marks reveal the convention.`,
          cases:`Two fingerprints settle it: the support line — starting at $1, 2, 3, \\ldots$ means trials, starting at $0, 1, 2, \\ldots$ means failures — and the mean, $E[X] = 1/p$ for trials against $q/p$ for failures. Much software counts failures while most introductory texts count trials, so the check is not optional when moving between the two.`,
          confusedWith:`Each other, silently. Every formula on this page shifts by exactly one between the conventions — quoting a trials-convention mean into a failures-convention model is off by one forever, with no error message anywhere.`,
        },
        {
          id:'pmf-pair',
          tex:`$P(X{=}k) = q^{k-1}p$ vs $q^k p$`,
          read:`k-minus-one failures then a success — or k failures then a success`,
          means:`The exponent carries the convention: $q^{k-1}p$ spells "the $k$-th trial succeeds after $k{-}1$ failures", $q^k p$ spells "$k$ failures, then success" — the [failure abbreviation q](!/probability/distributions/discrete/binomial#15) doing the compression in both. Read the exponent before the formula: it is the convention's signature inside the pmf itself.`,
          cases:`The tail closes in one mark: $P(X > k) = q^k$ under the trials convention — surviving $k$ trials means $k$ straight failures — the cleanest [tail-probability](!/probability/inequalities/markov#notation) formula any distribution owns, and the engine behind the memoryless property below.`,
          confusedWith:`A typo. The two pmfs differ only in an exponent's $-1$ — easy to "correct" in either direction when copying between sources; the support clause beside the formula is the arbiter of which exponent is right.`,
        },
        {
          id:'memoryless',
          tex:`$P(X > m + n \\mid X > m) = P(X > n)$`,
          read:`given m fruitless trials so far, the remaining wait behaves like a fresh start`,
          means:`The signature property written in marks: two survival tails and a [given-bar](!/probability/conditional-probability#notation), stating that conditioning on $m$ failures shifts nothing — the wait restarts clean. Among discrete distributions only the geometric satisfies this line; its continuous twin is the [exponential](!/probability/distributions/continuous/exponential), which owns the same identity with real-valued slots.`,
          cases:`The proof is one substitution: with $P(X > k) = q^k$, the left side becomes $q^{m+n}/q^m = q^n$ — the tail formula from the previous entry doing all the work.`,
          confusedWith:`The gambler's intuition it refutes. The identity says a streak of failures does **not** make success "due" — reading the conditional as accumulating pressure is exactly the fallacy the formula exists to forbid.`,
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
  
      title:`Geometric at a Glance`,
      content:`This summary gathers the geometric distribution on one card of ten rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the chance of success on each trial and the trial numbers on which the first success can come. Then come the probability of a first success on a given trial, the chance of one within a number of trials, the mean, the variance with the standard deviation, and the mode and median. The last rows give the memoryless property, the link to the negative binomial and the die-rolling example.`,
      formulaSheetAfter: `The running total is the row to reach for first: the chance of a first success within some number of trials is one minus the chance that every one of them fails. The memoryless property then says that trials already lost change nothing about the wait still ahead.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj17:{
      title:`Common Pitfalls`,
      content:`Three mistakes come up again and again in geometric problems. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip forgets how the geometric distribution counts. Past failures do not make a success due, by the memoryless property; the chance of a first success within $k$ trials is $1 - (1 - p)^k$, not $kp$; and a first success on trial $k$ follows $k - 1$ failures. Putting $k = 1$ into the formula, or checking that a probability stays below $1$, catches each slip.`,
      link:'',
    },
     links:{
      decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
        `,
        example:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Geometric Distribution](!/probability/distributions/discrete/geometric#11) →@
            `,
               calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Open the Geometric Distribution Calculator and Visualizer](!/probability/visual-tools/distributions/geometric) →@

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
  title: "Geometric Distribution: Trials Until First Success",
  content: `
  The geometric distribution is based on a sequence of independent Bernoulli trials that continues until the first success occurs. The number of trials is not fixed in advance; instead, the experiment stops as soon as success is observed. The random variable represents how long it takes to achieve the first success, making the timing of success — not the total count — the central focus.
  `
}


const geometricExplanations = {
  "How to use": "1. Select probability type: 'All values' shows full distribution, or choose a specific query like P(X=k) or P(X≤k)\n2. Enter p (success probability) - must be between 0 and 1, cannot be 0\n3. For specific queries, enter k (trial number) - must be a positive integer\n4. Click Calculate to see results including mean, variance, and probability distribution",
  
  "Parameters": "• p (success probability): Probability of success on each trial (0 < p ≤ 1)\n• k (number of trials): Which trial you're interested in - must be at least 1\n• q (failure probability): Equals 1 - p, probability of failure on each trial",
  
  "Query types": "• P(X = k): Probability that first success occurs on exactly trial k\n• P(X < k): Probability that first success occurs before trial k\n• P(X ≤ k): Probability that first success occurs on or before trial k\n• P(X > k): Probability that first success occurs after trial k\n• P(X ≥ k): Probability that first success occurs on or after trial k",
  
  "Examples": "Sales calls: If conversion rate is 0.2 (p=0.2), enter p=0.2 and select 'All values' to see distribution of trials until first sale.\n\nQuality testing: With 10% defect rate (p=0.1), select P(X≤5) and enter k=5 to find probability of finding first defect within 5 items.\n\nJob applications: With 30% interview rate (p=0.3), select P(X=3) and enter k=3 to find probability of getting first interview on exactly the 3rd application.",
  
  "Interpretation": "• Mean (μ = 1/p): Expected number of trials until first success\n• Variance (σ² = (1-p)/p²): Variability in number of trials needed\n• Std Dev (σ): Typical deviation from expected trials\n• Chart: Shows how probability decreases as trial number increases - first few trials most likely"
};

  // FAQ pass: the definition, the PMF, the mean and "when to use" each name
  // their own h2. Kept the memoryless property — Key Properties is commented
  // out of the render array, so no live heading names it — and led with the
  // two rival conventions, which the notation section catalogues and no
  // heading mentions at all.
  // FAQ pass 2026-10-31: kept all four. Added the rule of three for zero
  // successes in n trials (fact box under the CDF) and why the median wait is
  // shorter than the mean (median properties and the mode-median-mean figure
  // card). "A 6 within six rolls" is left to probability/events, which asks it.
  const faqQuestions = {
    obj1: {
      question: "Does the geometric distribution count trials or failures?",
      answer: "Both conventions exist, and the declaration Geom(p) does not say which. Under the trials convention X counts trials up to and including the first success; under the failures convention it counts failures before it. Three fingerprints settle it: the support starts at 1 or at 0, the pmf exponent is k−1 or k, and the mean is 1/p or q/p.",
      sectionId: "15"
    },
    obj2: {
      question: "What is the memoryless property?",
      answer: "Past failures carry no information: P(X > m + n | X > m) = P(X > n). After a run of failures the wait restarts clean, with the same distribution it had at the start. The proof is one substitution — with P(X > k) = q^k, the left side becomes q^(m+n)/q^m = q^n. It refutes the intuition that a long streak makes success due.",
      sectionId: "15"
    },
    obj3: {
      question: "What is the probability of needing more than k trials?",
      answer: "q^k, under the trials convention — the cleanest tail formula any distribution owns. Surviving k trials without success means k straight failures, each with probability q = 1 − p, so P(X > k) = q^k. That single expression is also what makes the memoryless identity fall out in one substitution.",
      sectionId: "5"
    },
    obj4: {
      question: "Is the geometric distribution the only memoryless distribution?",
      answer: "Among discrete distributions, yes — no other discrete distribution satisfies the identity. It has a continuous twin, though: the [exponential](!/probability/distributions/continuous/exponential) owns the same property with real-valued slots, and is likewise the only continuous distribution that does. Memorylessness picks out exactly one distribution on each side of the discrete/continuous line.",
      sectionId: "15"
    },
    obj5: {
      question: "If something never happens in 300 trials, how rare must it be?",
      answer: "Rarer than about 1 in 100, by the rule of three: after $n$ trials with no success, values of $p$ above $\\frac{3}{n}$ are implausible. Any such $p$ would make an all-failure run less than 5% likely, since $\\left(1 - \\frac{3}{n}\\right)^n < e^{-3} \\approx 0.05$. So no side effect in 300 patients rules out rates above roughly $\\frac{3}{300} = 1\\%$ at the 95% level.",
      sectionId: "5"
    },
    obj6: {
      question: "Why is the median wait shorter than the mean wait?",
      answer: "Because the long right tail pulls the mean up. For a die rolled until the first 6 the mean is $6$ rolls, yet the median is $4$: $P(X \\leq 4) = 1 - \\left(\\frac{5}{6}\\right)^4 \\approx 0.518$, while $P(X \\leq 3) \\approx 0.421$. A few very long waits drag the average past the typical one. For small $p$ the median is about $\\frac{\\ln 2}{p} \\approx \\frac{0.69}{p}$, roughly 70% of the mean, and the mode is always $1$.",
      sectionId: "8"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Geometric Distribution",
      "description": "Learn the geometric distribution for modeling trials until first success. Understand PMF, CDF, mean 1/p, variance, and the memoryless property.",
      "url": "https://www.learnmathclass.com/probability/distributions/discrete/geometric",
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
        "name": "Geometric Distribution"
      },
      "teaches": [
        "How the geometric distribution models trials until first success",
        "The probability mass function and geometric series",
        "Calculating mean as 1/p and variance as (1-p)/p²",
        "The memoryless property unique to geometric distributions",
        "Finding mode and median of geometric distributions",
        "Real-world applications of geometric probability"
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
          "name": "Geometric Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete/geometric"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const geP = (k) => 0.3 * 0.7 ** (k - 1);
  const gePx = (k) => k / 12.5 * 388;
  const geStems = Array.from({ length: 12 }, (_, i) => ({ from: 0, to: geP(i + 1), color: i === 0 ? 'r' : 'f', dx: gePx(i + 1) }));
  const geMemStems = [].concat(
    Array.from({ length: 10 }, (_, i) => ({ from: 0, to: geP(i + 1), color: 'f', dx: gePx(i + 1) - 4 })),
    Array.from({ length: 8 }, (_, i) => ({ from: 0, to: geP(i + 1), color: 'r', dx: gePx(i + 3) + 4 })));
  const fpGeoCenters = { kind: 'pieces', svgTitle: 'Geometric PMF with p = 0.3: mode 1, median 2, mean 1/0.3 = 3.33', xRange: [-0.5, 12], yRange: [0, 0.36], xLetter: 'k',
    pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }],
    yBars: geStems,
    vlines: [{ x: 2, label: 'median' }, { x: 1 / 0.3, label: 'mean' }],
    notes: [{ x: 5.6, y: 0.3, text: 'mode 1: the tallest bar', pos: 'e', color: 'r' }, { x: 5.6, y: 0.27, text: 'each bar 0.7 × the last', pos: 'e' }],
    caption: 'p = 0.3: the mode is 1, the median 2, the mean 3.33' };
  const fpGeoMemory = { kind: 'pieces', svgTitle: 'Geometric PMF with p = 0.3 and the PMF given two failures: the same bars, shifted two trials to the right', xRange: [-0.5, 12], yRange: [0, 0.36], xLetter: 'k',
    pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }],
    yBars: geMemStems,
    vlines: [{ x: 2.5, label: 'after 2 failures' }],
    notes: [{ x: 6.8, y: 0.3, text: 'blue: P(X = k)', pos: 'e', color: 'f' }, { x: 6.8, y: 0.27, text: 'amber: given X > 2', pos: 'e', color: 'r' }, { x: 6.8, y: 0.24, text: 'same bars, 2 steps later', pos: 'e' }],
    caption: 'After failures the count restarts: no memory of the past' };
  const conceptIntroFigures = {
    waitTable: ciWaitTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: discretePmfDiagrams.geometric,
      caption: 'Geometric PMF, p = 0.3',
      text: 'The tallest bar is at 1, the first trial, and every later bar is the previous one scaled by 1 minus p: the probability of needing k trials decays geometrically, which gives the distribution its name. The bars continue forever but their total is 1. Change p and watch the decay speed up or slow down on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_5_1: demoUnitFrame({
      svg: discreteCdfDiagrams.geometric,
      caption: 'Geometric CDF, p = 0.3',
      text: 'The event that the first success comes within k trials has probability 1 minus (1 minus p) to the k, the complement of k straight failures. The staircase climbs quickly at first and then flattens as that complement approaches 1. Read the probability of the event X &le; k at any step on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    geoMemory: demoUnitFrame({
      svg: renderFunctionPlotV4(fpGeoMemory),
      caption: 'Restarting after failures',
      text: 'Blue bars: the probability that the first success comes on trial k, for p = 0.3. Amber bars: the same probabilities once two failures have already happened. They are the blue bars moved two trials to the right, unchanged in height: the chance that success comes 1, 2, 3, &#8230; trials from now does not depend on how many trials have failed so far.',
    }),
    geoCenters: demoUnitFrame({
      svg: renderFunctionPlotV4(fpGeoCenters),
      caption: 'Mode, median and mean for p = 0.3',
      text: 'The PMF for p = 0.3. The first bar, P(X = 1) = 0.3, is the tallest, so the mode is 1, and every later bar is 0.7 times the one before. The median is 2, because P(X &#8804; 2) = 0.51 is the first cumulative value to pass one half. The mean, 1/p = 3.33, lies further right: the long tail of rare late successes pulls it up.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'expecting-a-success-to-be-due', name: `Expecting a success to be due`, errorAt: 1,
        what: `After a run of failures, the next trial is treated as more likely to succeed than the first one was. The probability of the whole run, computed from the start, is used as if it were the probability of the next trial.`,
        wrong: [`A fair coin has shown five tails.`, `Six tails in a row has probability
$$P(X > 6) = \\left(\\frac{1}{2}\\right)^6 = \\frac{1}{64}$$`, `So flip six is taken to be heads with probability $1 - \\frac{1}{64} = \\frac{63}{64}$.`],
        right: [`A fair coin has shown five tails.`, `The five tails have already happened, so the question is conditional on $X > 5$.`, `$$P(X = 6 \\mid X > 5) = \\frac{P(X = 6)}{P(X > 5)}$$
$$= \\frac{1/64}{1/32} = \\frac{1}{2}$$`],
        why: `A long streak of failures is rare when viewed from the start, and that rarity is carried over to the next trial, even though each flip is independent of the ones before it.`,
        check: `Apply the memoryless identity with $m = 5$ and $n = 1$. $P(X > 6 \\mid X > 5) = P(X > 1) = \\frac{1}{2}$, so heads on flip six has probability $1 - \\frac{1}{2} = \\frac{1}{2}$, exactly as on the first flip.` },
      { id: 'adding-p-for-each-trial', name: `Adding p for each trial`, errorAt: 0,
        what: `The probability that the first success comes within $k$ trials is computed as $k$ times $p$, adding up the chance of a success on each trial.`,
        wrong: [`For a die rolled until the first 6,
$$P(X \\leq 6) = 6 \\times \\frac{1}{6} = 1$$`, `Which says a 6 is certain to appear within six rolls.`],
        right: [`The complement of a 6 within six rolls is six rolls with no 6.`, `$$P(X \\leq 6) = 1 - \\left(\\frac{5}{6}\\right)^6$$
$$= 1 - \\frac{15625}{46656} \\approx 0.665$$`],
        why: `For one trial $P(X \\leq 1) = p$ is correct, and for small $k$ and small $p$ the product $kp$ is close to the right value, so the shortcut looks reliable. It counts the outcomes with a 6 on several of the rolls more than once.`,
        check: `The result must stay below $1$. With seven rolls the same shortcut gives $7 \\times \\frac{1}{6} = \\frac{7}{6}$, which is not a probability. Summing the PMF gives the right value as well: $\\frac{1}{6} + \\frac{5}{36} + \\cdots + \\left(\\frac{5}{6}\\right)^5 \\cdot \\frac{1}{6} \\approx 0.665$.` },
      { id: 'using-k-failures-in-the-exponent', name: `Using k failures in the exponent`, errorAt: 0,
        what: `The probability that the first success comes on trial $k$ is computed as $(1-p)^k p$, as if $k$ failures came before the success.`,
        wrong: [`For a die and $k = 4$,
$$P(X = 4) = \\left(\\frac{5}{6}\\right)^4 \\cdot \\frac{1}{6} = \\frac{625}{7776} \\approx 0.080$$`, `This is the probability of four failed rolls followed by a 6, that is, of needing five rolls.`],
        right: [`The fourth roll is the success, so only three rolls fail.`, `$$P(X = 4) = \\left(\\frac{5}{6}\\right)^3 \\cdot \\frac{1}{6} = \\frac{125}{1296}$$
$$\\approx 0.096$$`],
        why: `The trial number $k$ appears in the question, so it goes straight into the exponent. The form $(1-p)^k p$ is also correct under the other convention, where $X$ counts failures instead of trials, and formulas copied from such a source carry it over.`,
        check: `Put $k = 1$. The first roll is a 6 with probability $\\frac{1}{6}$, and $(1-p)^{k-1} p$ gives exactly that, while $(1-p)^k p$ gives $\\frac{5}{36}$. The wrong PMF also adds up to $1 - p = \\frac{5}{6}$ instead of $1$.` },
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
      { name: 'Parameter', formula: '$p \\in (0, 1]$, the success probability per trial', note: 'independent Bernoulli trials with constant $p$',
        sub: 'The single number that fixes the distribution, as [the parameters section](!#2) explains.' },
      { name: 'Support', formula: '$k \\in \\{1, 2, 3, \\ldots\\}$', note: '$k$ is the trial on which the first success occurs',
        sub: 'The trial numbers on which the first success can land, set out with [the PMF and its support](!#4).' },
      { name: 'PMF', formula: '$P(X = k) = (1-p)^{k-1} p, \\quad k = 1, 2, 3, \\ldots$', note: '$k - 1$ failures, then a success; strictly decreasing in $k$',
        sub: 'The probability that the first success comes on trial $k$, from [the PMF section](!#4).' },
      { name: 'CDF', formula: '$F_X(k) = P(X \\leq k) = 1 - (1-p)^k$', note: 'complement of "all first $k$ trials fail"',
        sub: 'The probability of a first success within $k$ trials, derived in [the CDF section](!#5).' },
      { name: 'Expected value', formula: '$\\displaystyle E[X] = \\frac{1}{p}$', note: 'rolling for a 6: $p = 1/6$, so $E[X] = 6$ trials on average',
        sub: 'The average number of trials up to and including the first success, from [the expected value section](!#6).' },
      { name: 'Variance', formula: '$\\displaystyle \\mathrm{Var}(X) = \\frac{1-p}{p^2}$; $\\displaystyle \\sigma = \\frac{\\sqrt{1-p}}{p}$', note: 'grows rapidly as $p \\to 0$: rare successes are highly variable',
        sub: 'How widely the waiting time spreads, worked out in [variance and standard deviation](!#7).' },
      { name: 'Mode and median', formula: '$\\text{Mode} = 1$ always; $\\displaystyle \\text{Median} = \\left\\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\right\\rceil$', note: 'the PMF is strictly decreasing, so trial $1$ is always the most likely',
        sub: 'The most likely trial and the trial by which half the probability is used up, found in [mode and median](!#8).' },
      { name: 'Memoryless property', formula: '$P(X > m + n \\mid X > m) = P(X > n)$', note: 'the only discrete distribution with this property',
        sub: 'Failures so far do not change the wait still ahead, as [the experiment behind the distribution](!#1) shows.' },
      { name: 'Relation', formula: '$\\operatorname{Geom}(p) = \\operatorname{NegBin}(1, p)$', note: 'the geometric is the $r = 1$ special case of the negative binomial',
        sub: 'Waiting for one success is waiting for the first of $r$ successes with $r = 1$, as [the key terms](!#0) note.' },
      { name: 'Canonical example', formula: 'rolling a die until the first 6: $p = 1/6$', note: '$E[X] = 6$, $\\mathrm{Var}(X) = 30$, $\\sigma \\approx 5.48$',
        sub: 'The die-rolling wait the page works through; [variance and standard deviation](!#7) finishes its numbers.' },
    ],
  };

  // ProofSteps 2026-11-08: "Checking the geometric CDF by summation" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$P(X \\leq k) = 1 - (1-p)^k$' },
    steps: [
      { math: '$P(X \\leq k) = \\sum_{i=1}^{k} (1-p)^{i-1}p$', tag: 'PMF', why: 'Summing the PMF over the first $k$ trials' },
      { math: '$= p\\sum_{i=0}^{k-1} (1-p)^i$', tag: 'factor', why: 'Take out $p$ and start the index at $0$' },
      { math: '$= p \\cdot \\frac{1-(1-p)^k}{1-(1-p)}$', tag: 'key step', key: true, why: 'The sum of a finite geometric series with ratio $1-p$' },
      { math: '$= 1-(1-p)^k$', tag: 'cancel', why: 'The denominator is $p$' },
    ],
    conclusion: { text: '$P(X \\leq k) = 1 - (1-p)^k$', say: 'The same result as the complement approach.' },
  };

  // ProofSteps 2026-11-08: "Deriving the geometric mean" (stepper), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = \\frac{1}{p}$' },
    steps: [
      { action: 'Substitute the PMF', math: '$\\displaystyle E[X] = \\sum_{k=1}^{\\infty} k \\cdot (1-p)^{k-1} p$', why: 'The general definition with $P(X = k) = (1-p)^{k-1}p$ for $k = 1, 2, 3, \\ldots$' },
      { action: 'Take out $p$', math: '$\\displaystyle = p \\sum_{k=1}^{\\infty} k \\cdot (1-p)^{k-1}$' },
      { action: 'Recognize the series', math: '$\\displaystyle \\sum_{k=1}^{\\infty} k \\cdot r^{k-1} = \\frac{1}{(1-r)^2}$', why: 'The formula for the derivative of a geometric series.' },
      { action: 'Substitute $r = 1-p$', math: '$\\displaystyle E[X] = p \\cdot \\frac{1}{(1-(1-p))^2}$' },
      { action: 'Simplify', math: '$\\displaystyle = p \\cdot \\frac{1}{p^2} = \\frac{1}{p}$' },
    ],
    conclusion: { text: '$E[X] = \\frac{1}{p}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the geometric variance" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = \\frac{1-p}{p^2}$' },
    steps: [
      { math: '$\\mathbb{E}[X^2] = \\sum_{k=1}^{\\infty} k^2 (1-p)^{k-1} p$', tag: 'PMF', why: 'Using the PMF $P(X = k) = (1-p)^{k-1}p$' },
      { math: '$= \\frac{2-p}{p^2}$', tag: 'series', why: 'Summation techniques involving derivatives of geometric series' },
      { math: '$\\mathrm{Var}(X) = \\frac{2-p}{p^2} - \\left(\\frac{1}{p}\\right)^2$', tag: 'key step', key: true, why: 'The shortcut formula, with $\\mu = \\frac{1}{p}$ from the expected value section' },
      { math: '$= \\frac{2-p}{p^2} - \\frac{1}{p^2}$', tag: 'square', why: 'Squaring the mean' },
      { math: '$= \\frac{1-p}{p^2}$', tag: 'subtract', why: 'Same denominator' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = \\frac{1-p}{p^2}$' },
  };

   return {
      props:{
        pageTheorems,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         geometricExplanations,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Geometric Distribution: PMF, Mean & Memoryless | Learn Math Class",
        description: "Learn the geometric distribution for modeling trials until first success. Understand PMF, CDF, mean 1/p, variance, and the memoryless property.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete/geometric",
        name: "Geometric Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function GeometricDistributionPage({ pageTheorems,  proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  geometricExplanations,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Some experiments are repeated until something finally happens.`,
        content: [
          `Roll a die until a 6 comes up, shoot free throws until one goes in, call customers until one says yes. Nobody fixes the number of attempts in advance; the question is how many it takes.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Rolling a fair die until the first 6: the first roll succeeds with probability 1/6, and each later roll is a little less likely to be the one.`,
        content: [
          `For the first 6 to arrive on roll $k$, the first $k - 1$ rolls must all miss and roll $k$ must hit.`,
          ciTable('waitTable'),
        ],
      },
      {
        id: 'forcing',
        lead: `Those probabilities are forced: each miss has probability 5/6, the rolls are independent, so the factors multiply.`,
        content: [
          `Every row is $k - 1$ factors of $\\frac{5}{6}$ followed by one factor of $\\frac{1}{6}$. Nothing else could happen — the first success has to come after a run of failures, and independence turns that run into a product.`,
          `Each trial is a [Bernoulli experiment](!/probability/distributions/discrete#bernoulli): two outcomes, constant success probability, and [independence](!/probability/independence) between trials. The [random variable](!/probability/random-variables) counts when success occurs, not how many successes occur in total. This makes the geometric distribution fundamentally about waiting time rather than accumulation.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [geometric distribution](!/probability/definitions#geometric_distribution) with success probability $p$ is the distribution of the number of independent trials needed to get the first success: $P(X = k) = (1 - p)^{k-1} p$ for $k = 1, 2, 3, \\dots$`,
        footer: `So the number of rolls until the first 6 is geometric with $p = \\frac{1}{6}$.`,
      },
      {
        id: 'kind',
        lead: `It is a waiting-time distribution: X counts when the first success comes, not how many successes there are.`,
        content: [
          `The geometric distribution serves to count the number of trials required until the first success occurs. Unlike the [binomial distribution](!/probability/distributions/discrete/binomial), the number of trials is not fixed in advance. Instead, trials continue indefinitely until success happens for the first time.`,
          sectionsContent.links.decide,
          sectionsContent.obj1.example,
          sectionsContent.links.example,
        ],
      },
      {
        id: 'memoryless',
        lead: `Its signature feature: a run of failures changes nothing about the wait still ahead.`,
        content: [
          `A defining characteristic of the geometric distribution is the memoryless property: the probability that success occurs in future trials does not depend on how many failures have already occurred. The process effectively "restarts" after each failure.`,
          `In symbols:`,
          <Theorem key={'thm-memoryless-property'} id="memoryless-property" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
          `@academic[pitfall,aside:true,width:35%:Expecting a success to be due
For a fair coin after five tails, reading $P(X > 6) = \\frac{1}{64}$ as the chance that flip six is a tail too makes heads look $\\frac{63}{64}$ likely. Given the five tails, $P(X = 6 \\mid X > 5) = \\frac{1}{2}$, as on the first flip.
[Read more](!#pitfall-expecting-a-success-to-be-due)]@`,
          `Read the identity with $m$ as the number of trials that have already failed and $n$ as a number of trials still to come. The left side is the chance of waiting more than $n$ further trials after those failures; the right side is the chance of waiting more than $n$ trials from the very start. The two are equal for every $m$: the trials already played are spent, and each new trial succeeds with the same probability $p$.`,
          <div key={'unit-geoMemory'} dangerouslySetInnerHTML={{ __html: demoUnits.geoMemory }} />,
          `This is the discrete counterpart of the exponential distribution's memoryless property.`,
          `@academic[punchline:However many trials have failed, the wait still ahead is a fresh geometric wait with the same $p$.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes and what was particular — and one convention to check.`,
        content: `Any success probability $p$ between $0$ and $1$ works the same way; $\\frac{1}{6}$ was particular to the die. Some books count the failures before the first success instead of the trials, which shifts everything by one: $Y = X - 1$ takes the values $0, 1, 2, \\dots$ Check which count a formula uses before applying it; this page counts trials, as the [probability mass function](!/probability/distributions/discrete/geometric#4) section shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the parameter, the PMF and CDF, the mean, variance, mode and median, and the moment generating function.`,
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
            current={'/probability/distributions/discrete/geometric'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
            <div key={'parameters-geometric'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
              {processContent( sectionsContent.obj2.content)}
          </div>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
           <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
                  {processContent(sectionsContent.obj4.content)}
                  </div>,
          <div key={'pmf-visualization-geometric'} style={{transform:'scale(0.8)'}}>
           <GeometricDistribution/>

          </div>,        
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `Accumulating the bars gives a closed-form CDF.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a geometric probability](!/probability/distributions/methods/geometric-probability) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'proof-steps-geometric-cdf-sum-steps'}
            id="geometric-cdf-sum-steps"
            title="Checking the geometric CDF by summation"
            source="/probability/distributions/discrete/geometric"
            related={false}
            before={"The summation check above, split into its four equalities."}
            after={"The finite geometric series is the gold step; its denominator $1-(1-p)$ equals $p$ and cancels the factor in front."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
            <div key={'cdf-visualization-geometric'} style={{transform:'scale(0.8)'}}>
           
           <GeometricDistributionCDF/>

          </div>,    
                  <div key={'unit-u_5_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_1 }} />,
          `The mean of the distribution is derived next.`,
          `@academic[punchline:Questions about success within $k$ trials are answered through their opposite: $k$ failures in a row.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-geometric-mean'} id="geometric-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-geometric-mean-steps'}
            id="geometric-mean-steps"
            title="Deriving the geometric mean"
            source="/probability/distributions/discrete/geometric"
            related={false}
            before={"The derivation of the mean one step at a time. Use Next and Back to move through it."}
            after={"Everything rests on the series $\\sum k r^{k-1} = \\frac{1}{(1-r)^2}$: with $r = 1-p$ its denominator becomes $p^2$, and one factor $p$ cancels."}
          >
            <ProofSteps data={proofStepsData2} variant="stepper" />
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
          <Theorem key={'thm-geometric-variance'} id="geometric-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-geometric-variance-steps'}
            id="geometric-variance-steps"
            title="Deriving the geometric variance"
            source="/probability/distributions/discrete/geometric"
            related={false}
            before={"The variance computation above as a chain, from $\\mathbb{E}[X^2]$ to the shortcut formula."}
            after={"Once $\\mathbb{E}[X^2]$ is known, the gold step reduces the variance to subtracting two fractions over the same denominator $p^2$."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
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
                  <div key={'unit-geoCenters'} dangerouslySetInnerHTML={{ __html: demoUnits.geoCenters }} />,
          `For any p the geometric is right-skewed: mode ≤ median ≤ mean.`,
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
          <CalculatorInstructions key={'instructions'} explanations={geometricExplanations}/>,
          <div  key={'calculator'} style={{marginBottom:'-250px'}}>
          <GeometricDistributionCalculator/>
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
          <Theorem key={'thm-negbin-sum-of-geometrics'} id="negbin-sum-of-geometrics" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule3,
          <DiagramFrame
            key={'concept-map-geometric-related-distributions'}
            id="geometric-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/discrete/geometric"
            related={false}
          >
            <ConceptMap data={cm_geometricRelated} variant="graph" />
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
            id="geometric-distribution-formula-summary"
            title="Geometric distribution at a glance"
            source="/probability/distributions/discrete/geometric"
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
            id="geometric-pitfalls"
            title="Common pitfalls with the geometric distribution"
            source="/probability/distributions/discrete/geometric"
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
        title:`Geometric Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Geometric Distribution</h1>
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