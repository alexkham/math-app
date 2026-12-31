


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import PoissonDistribution from '@/app/components/visualizations/probability/discrete-distribution/PoissonDistributionPMF'
// import PoissonDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/PoissonDistributionCDF'
// import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
// import PoissonCalculator from '@/app/components/calculators/probability/distributions/PoissonDistributionCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'

// export async function getStaticProps(){

//   const keyWords = [
//     'poisson distribution',
//     'poisson distribution formula',
//     'poisson probability',
//     'poisson PMF',
//     'poisson CDF',
//     'lambda parameter',
//     'event rate distribution',
//     'poisson mean variance',
//     'poisson distribution calculator',
//     'discrete probability distribution',
//     'rare events probability',
//     'poisson binomial approximation',
//     'counting events distribution',
//     'poisson distribution examples'
//   ]

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Poisson Distribution](!/probability/definitions#poisson_distribution) — counts events in a fixed interval at constant rate $\\lambda$
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = \\lambda$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = \\lambda$ (equals the mean)
// - [Exponential Distribution](!/probability/definitions#exponential_distribution) — models the waiting time between Poisson events`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind Poisson distribution`,
//       content:`
//       The Poisson distribution models the number of events occurring in a fixed interval of time or space, when [events](!/probability/events) happen [independently](!/probability/independence) at a constant average rate. Unlike other [discrete distributions](!/probability/distributions/discrete), it does not rely on repeated [Bernoulli trials](!/probability/distributions/discrete#bernoulli) or success–failure experiments.

// The defining idea is event intensity, not trial structure. [Events](!/probability/events) are assumed to occur randomly but with a stable long-run average frequency. The [random variable](!/probability/random-variables) represents the number of events that occur in any given interval of time, regardless of when they occur within it.

// The Poisson distribution is especially effective for representing rare or spontaneous events, and it often arises as an approximation to the [binomial distribution](!/probability/distributions/discrete/binomial) when the number of trials is large and the probability of success is small.
     
// `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       **Example**:

// Counting the number of emails received by a support desk in one hour when emails arrive randomly but at a stable average rate. The exact timing does not matter — only the total count within the hour.
//       `,
  
  
//     },
//     obj2:{
//       title:`Parameters`,
//       content:`
//       $𝜆$: the average rate (mean number of events), with $𝜆>0$

//       The Poisson distribution models the number of events occurring in a fixed interval of time or space, assuming events happen independently and at a constant average rate $𝜆$. 

//       It describes counts: $0, 1, 2, ...,$ with probabilities determined by how large or small $𝜆$ is. 

//       The single parameter $𝜆$ controls both the mean and the variance of the distribution.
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
//       The **probability mass function (PMF)** of a **Poisson distribution** is given by:

// $$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k = 0, 1, 2, \\ldots$$

//  **Counting Rare Events**: The Poisson distribution models the number of events occurring in a fixed interval of time or space when events occur independently at a constant average rate.

//  **Support (Range of the Random Variable)**:
//   * The random variable $X$ can take on values $0, 1, 2, 3, \\ldots$ (all non-negative integers).
//   * $X = k$ means exactly $k$ events occur in the interval.
//   * The **support** is thus a countably infinite set.

//  **Logic Behind the Formula**:
//   * $\\lambda^k$: Represents the rate parameter raised to the power of the number of events
//   * $e^{-\\lambda}$: The exponential decay factor ensuring probabilities sum to 1
//   * $k!$: Accounts for the number of ways $k$ events can be ordered
//   * The total probability sums to 1:
  
//   $$\\sum_{k=0}^{\\infty} P(X = k) = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!} = e^{-\\lambda} \\cdot e^{\\lambda} = 1$$
  
//    This uses the Taylor series expansion: $e^{\\lambda} = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!}$

//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
   
//    obj5:{
//   title:`Cumulative Distribution Function (CDF)`,
//   content:`
// The [cumulative distribution function (CDF)](!/probability/cdf) of a **Poisson distribution** is given by:

// $$F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\frac{\\lambda^i e^{-\\lambda}}{i!}$$

// Where:
// $\\lambda$ = average rate of occurrence (expected number of events, $\\lambda > 0$)
// $k$ = number of events observed (where $k = 0, 1, 2, 3, \\ldots$)
// $e$ = Euler's number (approximately 2.71828)

// ### Intuition Behind the Formula

// **Definition**: The [CDF](!/probability/cdf) gives the probability of observing $k$ or fewer events in a fixed interval of time or space.

// **Summation of Probabilities**: 
// We sum the individual probabilities from 0 events up to $k$ events:

// $$P(X \\leq k) = P(X=0) + P(X=1) + P(X=2) + \\cdots + P(X=k)$$

// **Alternative Formulation via Incomplete Gamma Function**:
// The CDF can be expressed using the regularized incomplete gamma function:

// $$F_X(k) = \\frac{\\Gamma(k+1, \\lambda)}{k!} = Q(k+1, \\lambda)$$

// This relationship is often used in statistical software for efficient computation, especially for large values of $k$.

// **Complementary Probability**: 
// For "more than $k$ events":

// $$P(X > k) = 1 - F_X(k)$$

// **Infinite Support**: Unlike finite discrete distributions, the Poisson distribution has infinite support ($k$ can be arbitrarily large), though probabilities decrease rapidly for $k \\gg \\lambda$.
//   `,
//   before:``,
//   after:``,
//   link:'',
// },
   
//    obj6: {
//   title: `Expected Value (Mean)`,
//   content: `
// As explained in the [general case for calculating expected value](!/probability/expected-value#general), the expected value of a discrete random variable is computed as a weighted sum where each possible value is multiplied by its probability:

// $$E[X] = \\sum_{x} x \\cdot P(X = x)$$

// For the **Poisson distribution**, we apply this general formula to the specific probability mass function of this distribution.

// ### Formula

// $$E[X] = \\lambda$$

// Where:
// $\\lambda$ = average rate of occurrence (expected number of events per interval)

// ### Derivation and Intuition

// Starting from the general definition and substituting the PMF $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$ for $k = 0, 1, 2, \\ldots$:

// $$E[X] = \\sum_{k=0}^{\\infty} k \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$$

// The $k = 0$ term vanishes, so we start from $k = 1$:

// $$E[X] = \\sum_{k=1}^{\\infty} k \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=1}^{\\infty} \\frac{k \\cdot \\lambda^k}{k!} = e^{-\\lambda} \\sum_{k=1}^{\\infty} \\frac{\\lambda^k}{(k-1)!}$$

// Substituting $j = k - 1$:

// $$E[X] = e^{-\\lambda} \\lambda \\sum_{j=0}^{\\infty} \\frac{\\lambda^j}{j!} = e^{-\\lambda} \\lambda \\cdot e^{\\lambda} = \\lambda$$

// The result $E[X] = \\lambda$ has a particularly elegant interpretation: the parameter $\\lambda$ is both the rate of occurrence and the expected value. The Poisson distribution is parameterized directly by its mean.

// ### Example

// Consider phone calls arriving at a call center at an average rate of $\\lambda = 12$ calls per hour:

// $$E[X] = 12$$

// The expected number of calls in one hour is exactly 12, which is the defining parameter of the distribution. This self-referential property makes the Poisson distribution especially natural for modeling count data.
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

// For the **Poisson distribution**, we apply this formula to derive the variance.

// ### Formula

// $$\\mathrm{Var}(X) = \\lambda$$

// Where:
// $\\lambda$ = average rate of occurrence (expected number of events per interval)

// ### Derivation and Intuition

// Starting with the shortcut formula, we need to calculate $\\mathbb{E}[X^2]$.

// We know from the expected value section that $\\mu = \\lambda$.

// Using the PMF $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$:

// $$\\mathbb{E}[X^2] = \\sum_{k=0}^{\\infty} k^2 \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$$

// Through algebraic manipulation using properties of the exponential series:

// $$\\mathbb{E}[X^2] = \\lambda^2 + \\lambda$$

// Applying the shortcut formula:

// $$\\mathrm{Var}(X) = (\\lambda^2 + \\lambda) - \\lambda^2 = \\lambda$$

// The result $\\mathrm{Var}(X) = \\lambda$ reveals a remarkable property: **the Poisson distribution's variance equals its mean**. This makes the Poisson distribution unique among common distributions. The single parameter $\\lambda$ completely determines both the center and the spread of the distribution.

// This property provides a practical test: if observed count data has variance approximately equal to its mean, the Poisson distribution may be an appropriate model.

// ### Standard Deviation

// $$\\sigma = \\sqrt{\\lambda}$$

// ### Example

// Consider phone calls arriving at a rate of $\\lambda = 16$ calls per hour:

// $$\\mathrm{Var}(X) = 16$$

// $$\\sigma = \\sqrt{16} = 4$$

// The variance equals the expected value (16), and the standard deviation of 4 indicates that in most hours, the number of calls will fall within roughly 12 to 20 calls (within one standard deviation of the mean).
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj8: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value of $k$ (number of events) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

// For the Poisson distribution, the mode depends on the parameter $\\lambda$:

// **If** $\\lambda$ **is an integer:**
// The distribution has two modes: $\\lambda - 1$ and $\\lambda$

// **If** $\\lambda$ **is not an integer:**
// The mode is $\\lfloor \\lambda \\rfloor$

// **Intuition:** The mode sits at or just below the [expected value](!/probability/expected-value) $\\lambda$, representing the most likely number of events. The Poisson distribution models rare events, and the mode indicates the count that balances the competing effects of increasing event likelihood with decreasing probability of higher counts.

// **Example:**
//  For $\\lambda = 4.7$:

// Mode = $\\lfloor 4.7 \\rfloor = 4$

// Getting exactly 4 events is more likely than any other outcome.

// **Example:**
//  For $\\lambda = 5$:

// Modes = 4 and 5 (both equally likely)

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

// For the Poisson distribution, there is no simple closed-form expression for the median, but it can be found numerically by solving:

// $$\\sum_{k=0}^{m} \\frac{\\lambda^k e^{-\\lambda}}{k!} \\geq 0.5$$

// **Properties of the median:**
// • The median is approximately $\\lambda + \\frac{1}{3} - \\frac{0.02}{\\lambda}$ for large $\\lambda$
// • For integer $\\lambda$, median $\\approx \\lambda$
// • The distribution approaches symmetry as $\\lambda$ increases

// **Example:**
// For $\\lambda = 5$:
// Mean = 5

// The median is approximately 5 (nearly symmetric)

// **Example:** 
// For $\\lambda = 2$:
// Mean = 2

// The median is approximately 2 (found numerically)

// Unlike continuous distributions where finding the median requires integration, for [discrete](!/probability/distributions/discrete) distributions, the median is found by summing probabilities until reaching 0.5.
  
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
//       ### Practical Example

// Suppose a call center receives an average of $\\lambda = 4$ calls per hour. The probability of receiving exactly $k = 6$ calls in a given hour is:

// $P(X = 6) = \\frac{4^6 e^{-4}}{6!} = \\frac{4096 \\cdot 0.0183}{720} \\approx 0.104$

// This means there's about a 10.4% chance of receiving exactly 6 calls in an hour.

// Note: The Poisson distribution is often used as an approximation to the binomial distribution when $n$ is large and $p$ is small, with $\\lambda = np$.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`Interactive Calculator`,
//       content:`
//       This interactive calculator computes probabilities for the Poisson distribution, which models the number of events occurring in a fixed interval of time or space. Enter the average rate ($λ$) of events and choose whether you want the full distribution or specific probabilities like $P(X=k)$ or $P(X≤k)$ to analyze event frequencies. Essential for modeling customer arrivals, website traffic, defect rates, or any situation involving rare events occurring at a constant average rate.
      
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
// $X \\sim \\text{Poisson}(\\lambda)$ or $X \\sim \\mathcal{P}(\\lambda)$ — **distribution of the random variable**.

// $\\text{Poisson}(\\lambda)$ — **used to denote the distribution itself (not the random variable)**.

// $\\text{P}(\\lambda)$ — **sometimes used informally, especially in compact notation**.

// $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad \\text{for } k = 0, 1, 2, \\ldots$ — **probability mass function (PMF)**, where:

// \t$\\lambda$ — average rate of occurrence (expected number of events in the interval)

// \t$k$ — number of events observed

// \t$e \\approx 2.71828$ — Euler's number (base of natural logarithm)

// **Key properties:**

// \t$E[X] = \\lambda$ — expected value (mean)

// \t$\\text{Var}(X) = \\lambda$ — variance (equal to the mean)

// **Relationship to binomial distribution:**

// \t$\\text{Poisson}(\\lambda) \\approx \\text{Binomial}(n, p)$ where $\\lambda = np$, when $n$ is large and $p$ is small (rare events approximation)

      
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
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Poisson Distribution](!/probability/distributions/discrete/poisson#11) →@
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
//   title: "Poisson Distribution: Event Counts Over an Interval",
//   content: `
//   The Poisson distribution models an experiment where events occur randomly over a continuous interval of time or space at a constant average rate. There are no discrete trials and no fixed number of opportunities; instead, the experiment observes how many events happen within a given interval. The defining assumptions are independence of events and stability of the average rate, making this distribution suitable for modeling counts of rare or spontaneous occurrences.
//   `
// }

// const poissonExplanations = {
//   "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query\n2. Enter λ (lambda - average rate) - average number of events per time/space interval\n3. For specific queries, enter k (number of events) - the target event count\n4. Click Calculate to see probabilities and distribution",
  
//   "Parameters": "• λ (lambda): Average number of events per interval (must be positive)\n• k (number of events): Specific count of events you're querying (non-negative integer)\n• λ also equals both the mean and variance of the distribution",
  
//   "Query types": "• P(X = k): Probability of exactly k events occurring\n• P(X < k): Probability of fewer than k events occurring\n• P(X ≤ k): Probability of k or fewer events occurring\n• P(X > k): Probability of more than k events occurring\n• P(X ≥ k): Probability of k or more events occurring",
  
//   "Examples": "Customer service: Average 4 calls per hour (λ=4). Select P(X=5) and enter k=5 to find probability of exactly 5 calls in next hour.\n\nWebsite traffic: Average 12 visits per minute (λ=12). Select P(X≤8) and enter k=8 to find probability of at most 8 visits in next minute.\n\nDefect rate: Average 2 defects per batch (λ=2). Select 'All values' to see full distribution of defects per batch.",
  
//   "Interpretation": "• Mean (μ = λ): Expected number of events per interval\n• Variance (σ² = λ): Variability equals the mean for Poisson distribution\n• Std Dev (σ = √λ): Typical deviation from expected event count\n• Chart: Shows probability distribution - shape becomes more symmetric as λ increases"
// };

//   const faqQuestions = {
//     obj1: {
//       question: "What is the Poisson distribution?",
//       answer: "The Poisson distribution models the number of events occurring in a fixed interval of time or space when events happen independently at a constant average rate λ. Unlike binomial or geometric distributions, it doesn't involve discrete trials—it counts random occurrences like customer arrivals, website hits, or defects."
//     },
//     obj2: {
//       question: "What is the Poisson probability formula?",
//       answer: "The probability of exactly k events is P(X = k) = (λ^k × e^(-λ)) / k!, where λ is the average rate, e is Euler's number (≈2.718), and k! is k factorial. The formula uses the exponential function to ensure all probabilities sum to 1."
//     },
//     obj3: {
//       question: "Why does Poisson variance equal the mean?",
//       answer: "The Poisson distribution has a unique property: both mean and variance equal λ. This occurs because the single parameter λ completely determines the distribution's shape. This equality provides a practical diagnostic: if observed count data has variance approximately equal to its mean, Poisson may be appropriate."
//     },
//     obj4: {
//       question: "When should you use the Poisson distribution?",
//       answer: "Use Poisson when counting events that occur randomly and independently at a constant average rate over time or space. Common applications include call center arrivals, website traffic, radioactive decay, manufacturing defects, and accident frequencies. It's ideal when events are rare relative to the observation window."
//     },
//     obj5: {
//       question: "How is Poisson related to binomial distribution?",
//       answer: "Poisson approximates binomial when n (trials) is large and p (success probability) is small, with λ = np. This 'law of rare events' shows that counting rare successes in many trials behaves like Poisson. Rule of thumb: use Poisson approximation when n > 20 and p < 0.05."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Poisson Distribution",
//       "description": "Learn the Poisson distribution for modeling event counts. Understand PMF, CDF, mean and variance both equal λ, and binomial approximation for rare events.",
//       "url": "https://www.learnmathclass.com/probability/distributions/discrete/poisson",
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
//         "name": "Poisson Distribution"
//       },
//       "teaches": [
//         "How Poisson distribution models event counts over intervals",
//         "The probability mass function with exponential and factorial terms",
//         "The unique property that mean and variance both equal λ",
//         "Poisson as approximation to binomial for rare events",
//         "Finding mode and median of Poisson distributions",
//         "Real-world applications like arrivals and defect counting"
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
//           "name": "Poisson Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/discrete/poisson"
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
//          poissonExplanations,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Poisson Distribution: Event Counts & Rate Parameter | Learn Math Class",
//         description: "Learn the Poisson distribution for modeling event counts. Understand PMF, CDF, mean and variance both equal λ, and binomial approximation for rare events.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/discrete/poisson",
//         name: "Poisson Distribution"
//       },
        
//        }
//     }
//    }

// export default function PoissonDistributionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   poissonExplanations,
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
          
//       <div key={'notation-poisson'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//                 {processContent(sectionsContent.obj15.content,)}
//             </div>,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//             <div key={'parameters-poisson'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//                         {processContent( sectionsContent.obj2.content)}
//                     </div>,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//         <div key={'pmf-poisson'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//         {processContent(sectionsContent.obj4.content)}
//         </div>,

//         <div key={'poisson-pmf-visualization'} style={{transform:'scale(0.8)'}}>
     
//       <PoissonDistribution/>
//       </div>
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//            <div key={'poisson-cdf-visualization'} style={{transform:'scale(0.8)'}}>
     
     
//       <PoissonDistributionCDF/>
//       </div>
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
//                     <CalculatorInstructions key={'explanations'} explanations={poissonExplanations}/>,
//                     <div key={'calculator'} style={{marginBottom:'-350px'}}>
//                     <PoissonCalculator />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Poisson Distribution</h1>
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
import PoissonDistribution from '@/app/components/visualizations/probability/discrete-distribution/PoissonDistributionPMF'
import PoissonDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/PoissonDistributionCDF'
import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
import PoissonCalculator from '@/app/components/calculators/probability/distributions/PoissonDistributionCalculator'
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
const cm_poissonRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
    built: { label: 'built from', color: '#2563EB', dash: '6 4' },
    link: { label: 'same process', color: '#64748b', dash: '' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 150,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    bands: [{ from: 0, to: 2, label: 'Discrete', color: '#f1f5f9' }, { from: 2, to: 3, label: 'Continuous', color: '#eff6ff' }],
    nodes: [
      { id: 'bin', name: 'Binomial', x: 0, y: 0.3, href: '/probability/distributions/discrete/binomial', text: 'The number of successes in $n$ independent trials.' },
      { id: 'nb', name: 'Negative binomial', x: 0, y: 1.7, href: '/probability/distributions/discrete/negative-binomial', text: 'A count whose variance is larger than its mean.' },
      { id: 'poi', name: 'Poisson', x: 1, y: 1, text: 'The number of events in a window, at an average rate $\\lambda$. Independent Poisson counts add up to another Poisson count.' },
      { id: 'exp', name: 'Exponential', x: 2, y: 0.2, href: '/probability/distributions/continuous/exponential', text: 'The wait for the first event, and the gap between one event and the next.' },
      { id: 'gam', name: 'Gamma', x: 2, y: 1, text: 'The wait for the $k$-th event.' },
      { id: 'norm', name: 'Normal', x: 2, y: 1.8, href: '/probability/distributions/continuous/normal', text: 'The bell curve with mean $\\lambda$ and variance $\\lambda$.' },
    ],
    edges: [
      { from: 'bin', to: 'poi', kind: 'limit', label: '$np = \\lambda$', text: 'as $n$ grows and $p$ shrinks with $np = \\lambda$ fixed, the binomial approaches the Poisson' },
      { from: 'poi', to: 'nb', kind: 'built', label: 'rate varies', text: 'a Poisson count whose rate itself follows a gamma distribution is negative binomial' },
      { from: 'poi', to: 'exp', kind: 'link', label: 'first event', text: 'the first event comes after time $t$ exactly when the window $[0, t]$ holds no event' },
      { from: 'poi', to: 'gam', kind: 'link', label: '$k$-th event', text: 'the $k$-th event comes after time $t$ exactly when the window $[0, t]$ holds fewer than $k$ events' },
      { from: 'poi', to: 'norm', kind: 'limit', label: '$\\lambda$ large', text: '$\\operatorname{Pois}(\\lambda)$ is close to $N(\\lambda,\\ \\lambda)$ when $\\lambda$ is about $20$ or more' },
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
      { skill: "Find a Poisson probability", href: "/probability/distributions/methods/poisson-probability", desc: "Events at an average rate: scale $\\lambda$ to the interval asked about, then use $e^{-\\lambda}\\lambda^k / k!$ or its complement.", level: "composite", here: "#4" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find an exponential probability", href: "/probability/distributions/methods/exponential-probability", desc: "Waiting times at a constant rate: get $\\lambda$ from the mean, then use $1 - e^{-\\lambda x}$ or the tail $e^{-\\lambda x}$.", level: "composite" },
      { skill: "Choose the right probability distribution", href: "/probability/distributions/methods/which-distribution", desc: "A decision tree: equally likely values, then counted or measured, then what produces the count or the measurement.", level: "strategy" },
      { skill: "Approximate a binomial with a Poisson", href: "/probability/distributions/methods/poisson-approximation", desc: "Many trials, small $p$: replace $\\operatorname{Bin}(n, p)$ by $\\operatorname{Poisson}(np)$ and use the short Poisson formula.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete/poisson')

  const keyWords = [
    'poisson distribution',
    'poisson distribution formula',
    'poisson probability',
    'poisson PMF',
    'poisson CDF',
    'lambda parameter',
    'event rate distribution',
    'poisson mean variance',
    'poisson distribution calculator',
    'discrete probability distribution',
    'rare events probability',
    'poisson binomial approximation',
    'counting events distribution',
    'poisson distribution examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // obj16 — summary capstone: Poisson at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ &gt; 0 — average rate (events per interval)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events occur independently at a constant rate</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">k ∈ {0, 1, 2, ...}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">countably infinite — no upper limit on count</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = λ<sup>k</sup> e<sup>−λ</sup> / k!</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normalized via the Taylor series e<sup>λ</sup> = ∑ λ<sup>k</sup>/k!</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(k) = ∑<sub>i=0</sub><sup>k</sup> λ<sup>i</sup> e<sup>−λ</sup> / i!</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no simple closed form; computed via the regularized incomplete gamma</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the rate parameter <em>is</em> the mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = λ — equal to the mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a hallmark of the Poisson; sample mean ≈ sample variance is a diagnostic for fit</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = ⌊λ⌋ (or λ − 1 and λ when λ is an integer); median ≈ λ + 1/3 − 0.02/λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribution approaches symmetry as λ grows</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Binomial approximation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Poisson(λ) ≈ <a href="/probability/distributions/discrete/binomial" style="${linkStyle}">Binomial</a>(n, p) with λ = np, large n, small p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the &quot;law of rare events&quot;; rule of thumb n &gt; 20, p &lt; 0.05</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">call center receiving 12 calls/hour → λ = 12</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 12, Var(X) = 12, σ ≈ 3.46</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // Poisson distribution") — template H, open question. Running instance:
    // emails at a support desk, 4 per hour on average. Old obj1 text is kept in
    // sectionsContent.obj1, unused; its paragraphs, fact aside, the example
    // box, both link chips and the poApprox demo frame with its line are
    // carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciSlotsTable = ciTableOpen(['slots in the hour n', 'chance per slot p = 4/n', 'P(no email)', 'P(exactly one)']) +
      ciRow(['10', '0.4', '0.0060', '0.0403']) +
      ciRow(['100', '0.04', '0.0169', '0.0703'], { shade: true }) +
      ciRow(['1,000', '0.004', '0.0182', '0.0730']) +
      ciRow(['10,000', '0.0004', '0.0183', '0.0732'], { shade: true }) +
      ciRow(['limit', '—', 'e⁻⁴ ≈ 0.0183', '4e⁻⁴ ≈ 0.0733'], { last: true, color: '#2563EB', cols: [2, 3] }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Poisson Distribution](!/probability/definitions#poisson_distribution) — counts events in a fixed interval at constant rate $\\lambda$
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = \\lambda$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = \\lambda$ (equals the mean)
- [Exponential Distribution](!/probability/definitions#exponential_distribution) — models the waiting time between Poisson events`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind Poisson distribution`,
      content:`
      The Poisson distribution models the number of events occurring in a fixed interval of time or space, when [events](!/probability/events) happen [independently](!/probability/independence) at a constant average rate. Unlike other [discrete distributions](!/probability/distributions/discrete), it does not rely on repeated [Bernoulli trials](!/probability/distributions/discrete#bernoulli) or success–failure experiments.

The defining idea is event intensity, not trial structure. [Events](!/probability/events) are assumed to occur randomly but with a stable long-run average frequency. The [random variable](!/probability/random-variables) represents the number of events that occur in any given interval of time, regardless of when they occur within it.


The Poisson distribution is especially effective for representing rare or spontaneous events, and it often arises as an approximation to the [binomial distribution](!/probability/distributions/discrete/binomial) when the number of trials is large and the probability of success is small.
     
A typical source of such counts is a large group exposed to a small risk: many drivers on one road, many atoms in a radioactive sample, many soldiers in an army. Each member adds an event only rarely and independently of the others, so the number of members and the risk of each one are seldom known exactly. What is recorded is the number of events per year, per hour or per square kilometre, and its long-run average is the only number the model needs.

`,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Counting the number of emails received by a support desk in one hour when emails arrive randomly but at a stable average rate. The exact timing does not matter — only the total count within the hour.]@
      `,
  
  
    },
    obj2:{
      title:`Parameters`,
      content:`
      $\\lambda$: the average rate (mean number of events), with $\\lambda >0$

      The Poisson distribution models the number of events occurring in a fixed interval of time or space, assuming events happen independently and at a constant average rate $\\lambda$. 

      It describes counts: $0, 1, 2, ...,$ with probabilities determined by how large or small $\\lambda$ is. 



@academic[rule_plain:The single parameter $\\lambda$ controls both the mean and the variance of the distribution.]@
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
      The **probability mass function (PMF)** of a **Poisson distribution** is given by:

@academic[formula_callout:Poisson PMF
$$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k = 0, 1, 2, \\ldots$$
/probability/formulas#poisson_pmf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

 **Counting Rare Events**: The Poisson distribution models the number of events occurring in a fixed interval of time or space when events occur independently at a constant average rate.

 **Support (Range of the Random Variable)**:
  * The random variable $X$ can take on values $0, 1, 2, 3, \\ldots$ (all non-negative integers).
  * $X = k$ means exactly $k$ events occur in the interval.
  * The **support** is thus a countably infinite set.

 **Logic Behind the Formula**:
  * $\\lambda^k$: Represents the rate parameter raised to the power of the number of events
  * $e^{-\\lambda}$: The exponential decay factor ensuring probabilities sum to 1
  * $k!$: Accounts for the number of ways $k$ events can be ordered
  * The total probability sums to 1:
  
@academic[formula_callout:Probability Mass Function (PMF) and Support (Range)
  $$\\sum_{k=0}^{\\infty} P(X = k) = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!} = e^{-\\lambda} \\cdot e^{\\lambda} = 1$$]@
  
   This uses the Taylor series expansion: $e^{\\lambda} = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!}$

      `,
      before:``,
      after:``,
      link:'',
  
    },
   
   obj5:{
  title:`Cumulative Distribution Function (CDF)`,
  content:`
The [cumulative distribution function (CDF)](!/probability/cdf) of a **Poisson distribution** is given by:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\frac{\\lambda^i e^{-\\lambda}}{i!}$$]@

Where:
$\\lambda$ = average rate of occurrence (expected number of events, $\\lambda > 0$)
$k$ = number of events observed (where $k = 0, 1, 2, 3, \\ldots$)
$e$ = Euler's number (approximately 2.71828)

### Intuition Behind the Formula

**Definition**: The [CDF](!/probability/cdf) gives the probability of observing $k$ or fewer events in a fixed interval of time or space.

**Summation of Probabilities**: 
We sum the individual probabilities from 0 events up to $k$ events:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X \\leq k) = P(X=0) + P(X=1) + P(X=2) + \\cdots + P(X=k)$$]@

**Alternative Formulation via Incomplete Gamma Function**:
The CDF can be expressed using the regularized incomplete gamma function:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F_X(k) = \\frac{\\Gamma(k+1, \\lambda)}{k!} = Q(k+1, \\lambda)$$]@

This relationship is often used in statistical software for efficient computation, especially for large values of $k$.

**Complementary Probability**: 
For "more than $k$ events":

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$P(X > k) = 1 - F_X(k)$$]@

@academic[pitfall,aside:true,width:35%:Treating at least as more than
For $\\lambda = 3$, writing $P(X \\geq 2) = 1 - F_X(2) \\approx 1 - 0.423 = 0.577$ leaves out $P(X = 2) \\approx 0.224$. At least $2$ means more than $1$: $P(X \\geq 2) = 1 - F_X(1) \\approx 1 - 0.199 = 0.801$.
[Read more](!#pitfall-treating-at-least-as-more-than)]@

The complement rule above is written for the event "more than $k$". A Poisson count takes only whole-number values, so the wording of a question decides exactly which counts are kept: "more than", "at least", "fewer than" and "at most" each draw the line at a different count. Every count on either side of that line carries its own share of the probability, and the CDF is read at the last count that falls outside the event.

**Infinite Support**: Unlike finite discrete distributions, the Poisson distribution has infinite support ($k$ can be arbitrarily large), though probabilities decrease rapidly for $k \\gg \\lambda$.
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

For the **Poisson distribution**, we apply this general formula to the specific probability mass function of this distribution.

### Formula`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$\\lambda$ = average rate of occurrence (expected number of events per interval)

### Derivation and Intuition

Starting from the general definition and substituting the PMF $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$ for $k = 0, 1, 2, \\ldots$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\sum_{k=0}^{\\infty} k \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$$]@

The $k = 0$ term vanishes, so we start from $k = 1$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\sum_{k=1}^{\\infty} k \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!} = e^{-\\lambda} \\sum_{k=1}^{\\infty} \\frac{k \\cdot \\lambda^k}{k!} = e^{-\\lambda} \\sum_{k=1}^{\\infty} \\frac{\\lambda^k}{(k-1)!}$$]@

Substituting $j = k - 1$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = e^{-\\lambda} \\lambda \\sum_{j=0}^{\\infty} \\frac{\\lambda^j}{j!} = e^{-\\lambda} \\lambda \\cdot e^{\\lambda} = \\lambda$$]@
`,
     afterProof: `The result $E[X] = \\lambda$ has a particularly elegant interpretation: the parameter $\\lambda$ is both the rate of occurrence and the expected value. The Poisson distribution is parameterized directly by its mean.

### Example

Consider phone calls arriving at a call center at an average rate of $\\lambda = 12$ calls per hour:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = 12$$]@

The expected number of calls in one hour is exactly 12, which is the defining parameter of the distribution. This self-referential property makes the Poisson distribution especially natural for modeling count data.

To compute the expected value of a Poisson distribution for your own parameters, step by step, use the [Poisson expected value calculator](!/probability/calculators/expected-value/poisson).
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

For the **Poisson distribution**, we apply this formula to derive the variance.

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$\\lambda$ = average rate of occurrence (expected number of events per interval)

### Derivation and Intuition

Starting with the shortcut formula, we need to calculate $\\mathbb{E}[X^2]$.

We know from the expected value section that $\\mu = \\lambda$.

Using the PMF $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\sum_{k=0}^{\\infty} k^2 \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$$]@

Through algebraic manipulation using properties of the exponential series:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\lambda^2 + \\lambda$$]@

Applying the shortcut formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = (\\lambda^2 + \\lambda) - \\lambda^2 = \\lambda$$]@
`,
      afterProof: `
The result $\\mathrm{Var}(X) = \\lambda$ reveals a remarkable property: **the Poisson distribution's variance equals its mean**. This equality is a hallmark of the Poisson distribution. The single parameter $\\lambda$ completely determines both the center and the spread of the distribution.

This property provides a practical test: if observed count data has variance approximately equal to its mean, the Poisson distribution may be an appropriate model.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{\\lambda}$$]@

### Example

Consider phone calls arriving at a rate of $\\lambda = 16$ calls per hour:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = 16$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{16} = 4$$]@

@academic[pitfall,aside:true,width:35%:Taking lambda as the standard deviation
Reading $\\lambda = 16$ as the typical deviation gives hours anywhere from $16 - 16 = 0$ to $16 + 16 = 32$ calls. Only the variance equals $\\lambda$; the standard deviation is $\\sqrt{\\lambda} = \\sqrt{16} = 4$.
[Read more](!#pitfall-taking-lambda-as-the-standard-deviation)]@

The variance equals the expected value (16), and the standard deviation of 4 indicates that in most hours, the number of calls will fall within roughly 12 to 20 calls (within one standard deviation of the mean).

@academic[punchline:A Poisson count has no separate spread setting: the mean $\\lambda$ fixes the standard deviation at $\\sqrt{\\lambda}$.]@
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value of $k$ (number of events) with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

For the Poisson distribution, the mode depends on the parameter $\\lambda$:

**If** $\\lambda$ **is an integer:**
The distribution has two modes: $\\lambda - 1$ and $\\lambda$

**If** $\\lambda$ **is not an integer:**
The mode is $\\lfloor \\lambda \\rfloor$

**Intuition:** The mode sits at or just below the [expected value](!/probability/expected-value) $\\lambda$, representing the most likely number of events. The Poisson distribution models rare events, and the mode indicates the count that balances the competing effects of increasing event likelihood with decreasing probability of higher counts.

@academic[example:Example
 For $\\lambda = 4.7$:

Mode = $\\lfloor 4.7 \\rfloor = 4$

Getting exactly 4 events is more likely than any other outcome.]@

@academic[example:Example
 For $\\lambda = 5$:

Modes = 4 and 5 (both equally likely)]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

For the Poisson distribution, there is no simple closed-form expression for the median, but it can be found numerically by solving:

@academic[formula_callout:Mode and Median
$$\\sum_{k=0}^{m} \\frac{\\lambda^k e^{-\\lambda}}{k!} \\geq 0.5$$]@

**Properties of the median:**
• The median is approximately $\\lambda + \\frac{1}{3} - \\frac{0.02}{\\lambda}$ for large $\\lambda$
• For integer $\\lambda$, median $\\approx \\lambda$
• The distribution approaches symmetry as $\\lambda$ increases

@academic[example:Example
For $\\lambda = 5$:
Mean = 5

The median is approximately 5 (nearly symmetric)]@

@academic[example:Example
For $\\lambda = 2$:
Mean = 2

The median is approximately 2 (found numerically)]@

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

Suppose a call center receives an average of $\\lambda = 4$ calls per hour. The probability of receiving exactly $k = 6$ calls in a given hour is:

$P(X = 6) = \\frac{4^6 e^{-4}}{6!} = \\frac{4096 \\cdot 0.0183}{720} \\approx 0.104$

This means there's about a 10.4% chance of receiving exactly 6 calls in an hour.

@academic[pitfall,aside:true,width:35%:Not rescaling lambda to the interval
Using the hourly rate $\\lambda = 4$ for a half-hour window gives $P(X = 0) = e^{-4} \\approx 0.018$. Half an hour carries half the rate, $\\lambda = 2$, so $P(X = 0) = e^{-2} \\approx 0.135$.
[Read more](!#pitfall-not-rescaling-lambda-to-the-interval)]@

The rate in this example is stated per hour, and the probability $0.104$ belongs to exactly one hour of calls. Questions about the same call center often ask about other stretches of time, such as a quarter of an hour, a morning or a full shift, and each of those is a separate count with its own Poisson distribution.

Note: The Poisson distribution is often used as an approximation to the binomial distribution when $n$ is large and $p$ is small, with $\\lambda = np$.

Poisson variables also add: independent Poisson counts combine into another Poisson count whose rate is the sum of the rates.`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`Interactive Calculator`,
      content:`
      This interactive calculator computes probabilities for the Poisson distribution, which models the number of events occurring in a fixed interval of time or space. Enter the average rate ($λ$) of events and choose whether you want the full distribution or specific probabilities like $P(X=k)$ or $P(X≤k)$ to analyze event frequencies. Essential for modeling customer arrivals, website traffic, defect rates, or any situation involving rare events occurring at a constant average rate.
      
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
The Poisson distribution counts events that arrive at a steady average rate. Its relatives are the binomial it comes from, the waiting times between its events, the normal it approaches, and the distributions made by adding, splitting or mixing Poisson counts.

### Binomial: the limit for rare events

Take a [binomial](!/probability/distributions/discrete/binomial) count, let the number of trials $n$ grow and the chance $p$ shrink so that the mean $np$ stays at $\\lambda$. The probabilities approach the Poisson ones:`,
  contentAfterRule4: `
A text of $2000$ characters, each mistyped with probability $0.001$, has no typo with probability $0.999^{2000} \\approx 0.1352$. The Poisson value with $\\lambda = 2$ is $e^{-2} \\approx 0.1353$.

### Exponential and gamma: the waits between events

Let the events arrive at rate $\\lambda$ per unit of time, so the number $N_t$ of events in a window of length $t$ is Poisson with mean $\\lambda t$. The $k$-th event comes after time $t$ exactly when the window holds fewer than $k$ events, so the waiting time $T_k$ satisfies

@academic[formula_callout:Related Distributions
$$P(T_k > t) = P(N_t \\leq k - 1) = \\sum_{i=0}^{k-1} \\frac{(\\lambda t)^i e^{-\\lambda t}}{i!}$$]@

For $k = 1$ this is $P(T_1 > t) = e^{-\\lambda t}$, the [exponential](!/probability/distributions/continuous/exponential) distribution: the wait for the first event, and the gap between any two events in a row. For larger $k$ the wait follows the gamma distribution with shape $k$ and rate $\\lambda$.

### Normal: a large rate

As $\\lambda$ grows the Poisson bar chart becomes a bell, close to the [normal](!/probability/distributions/continuous/normal) distribution with the same mean and variance:

@academic[formula_callout:Related Distributions
$$\\operatorname{Pois}(\\lambda) \\approx N(\\lambda,\\ \\lambda)$$]@

The fit is good when $\\lambda$ is about $20$ or more. With $\\lambda = 100$ the standard deviation is $10$, so the count lands between $80$ and $120$ about $95\\%$ of the time.

### Adding, splitting and mixing counts

• **Adding:** if $X \\sim \\operatorname{Pois}(\\lambda_1)$ and $Y \\sim \\operatorname{Pois}(\\lambda_2)$ are independent, then $X + Y \\sim \\operatorname{Pois}(\\lambda_1 + \\lambda_2)$.
• **Splitting:** keep each event with probability $p$, independently of the others, and the kept events are Poisson with mean $p\\lambda$.
• **Fixing the total:** given that $X + Y = n$, the share that came from $X$ is binomial with $n$ trials and $p = \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$.
• **A rate that varies:** if the rate is not fixed but follows a gamma distribution, the count is [negative binomial](!/probability/distributions/discrete/negative-binomial), with a variance larger than its mean.

Of these, the binomial and exponential links matter most in practice: the first says when a Poisson model is justified, the second ties the count of events to the time between them.
`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    notation:{

      title:`Poisson Notation`,
      lead:`One Greek letter runs this entire page: it fills the declaration's only slot, it is simultaneously the mean and the variance, and it changes size with the window you watch. The marks to fix are the family's spellings, λ's double duty, and a pmf line whose support never closes. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); $e$ and its exponentials from [exponential function notation](!/algebra/powers/exponential-functions#notation); $n!$ and the counting marks from [permutation notation](!/combinatorics/permutations#notation); $E[X]$ and $\\operatorname{Var}(X)$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'family-spellings',
          tex:`$X \\sim \\operatorname{Pois}(\\lambda)$`,
          read:`X follows a Poisson distribution with rate lambda`,
          means:`One slot, three spellings: $\\operatorname{Pois}(\\lambda)$ standard, $\\operatorname{Poisson}(\\lambda)$ explicit, script $\\mathcal{P}(\\lambda)$ in compact writing. A single parameter carries the whole family — and does double bookkeeping, since $E[X] = \\operatorname{Var}(X) = \\lambda$: one number sets both the center and the spread.`,
          cases:`The rare-events bridge is written as an approximation between declarations: $\\operatorname{Bin}(n, p) \\approx \\operatorname{Pois}(np)$ for large $n$, small $p$ — the [binomial's](!/probability/distributions/discrete/binomial#15) two parameters collapsing into the product that survives.`,
          confusedWith:`The probability operator. The informal $X \\sim P(\\lambda)$ puts capital $P$ at two jobs in one line — $P(X = k)$ and $P(\\lambda)$ mean utterly different things a few symbols apart — which is precisely why the script $\\mathcal{P}$ variant exists.`,
        },
        {
          id:'lambda-rate',
          tex:`$\\lambda$`,
          read:`lambda — the expected number of events per observation window`,
          means:`A rate wearing a count's clothes: $\\lambda$ is the average number of occurrences in the interval being watched, so it silently carries the window's size — double the window and the model becomes $\\operatorname{Pois}(2\\lambda)$; process texts make the exposure explicit as $\\lambda t$.`,
          cases:`The same $\\lambda$ crosses the discrete/continuous line: counting events per window is Poisson, waiting for the next event is [exponential](!/probability/distributions/continuous/exponential) — one rate, two questions, and the letter travels between the two pages unchanged.`,
          confusedWith:`A probability. $\\lambda = 4.2$ is perfectly legal — rates are counts, not chances, and live on $(0, \\infty)$; capping $\\lambda$ at 1 imports a constraint from the wrong kind of parameter.`,
          sameGlyphElsewhere:`Linear algebra's [eigenvalue](!/linear-algebra/eigen/characteristic-equation#notation) — the reserved λ of $A\\mathbf{v} = \\lambda\\mathbf{v}$ — is an unrelated tenant of the same letter; context and neighbors decide instantly which is on duty.`,
        },
        {
          id:'pmf-line',
          tex:`$P(X{=}k) = \\dfrac{\\lambda^k e^{-\\lambda}}{k!},\\ \\ k = 0, 1, 2, \\ldots$`,
          read:`the pmf — with a support that never closes`,
          means:`The trailing list ends in an ellipsis and nothing else: the support is all of $\\mathbb{N}$, unbounded — any count is possible, however unlikely. Compare the [binomial's](!/probability/distributions/discrete/binomial#15) closed clause $k = 0, \\ldots, n$: the presence or absence of a final term is itself information.`,
          cases:`The three factors split the labor: $\\lambda^k$ scales with the count, $e^{-\\lambda}$ normalizes the whole family at once, and $k!$ divides out orderings — with $e$ owned by the [exponential function](!/algebra/powers/exponential-functions#notation) and the factorial by [permutation notation](!/combinatorics/permutations#notation).`,
          confusedWith:`A distribution over $k!$ or $\\lambda^k$ alone. Dropping the ellipsis — or the normalizing $e^{-\\lambda}$ — leaves an expression that no longer sums to one; the line works only as a whole, domain clause included.`,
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
  
      title:`Poisson at a Glance`,
      content:`This summary gathers the Poisson distribution on one card of nine rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the average rate of events and the counts that can occur, with no upper limit. Then come the probability of an exact count, the running total up to a count, the mean and the variance, which are both equal to the rate, and the mode and median. The last rows give the link to the binomial for rare events and the example of a call center taking calls at a steady rate.`,
      formulaSheetAfter: `Everything on the card is driven by the one rate, so the first step in any problem is to rescale that rate to the length of the interval asked about. A sample whose mean and variance come out close together is a good sign that the Poisson model fits.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj17:{
      title:`Common Pitfalls`,
      content:`Three mistakes account for most wrong answers in Poisson problems. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip misreads $\\lambda$ or the event. At least $k$ includes $k$ itself; $\\lambda$ is the variance, so the standard deviation is $\\sqrt{\\lambda}$; and $\\lambda$ is rescaled to the length of the interval asked about. Checking the units, or splitting an interval into parts, catches each slip.`,
      link:'',
    },
     links:{
      decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
        `,
        example:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Poisson Distribution](!/probability/distributions/discrete/poisson#11) →@
            `,
               calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Open the Poisson Distribution Calculator and Visualizer](!/probability/visual-tools/distributions/poisson) →@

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
  title: "Poisson Distribution: Event Counts Over an Interval",
  content: `
  The Poisson distribution models an experiment where events occur randomly over a continuous interval of time or space at a constant average rate. There are no discrete trials and no fixed number of opportunities; instead, the experiment observes how many events happen within a given interval. The defining assumptions are independence of events and stability of the average rate, making this distribution suitable for modeling counts of rare or spontaneous occurrences.
  `
}

const poissonExplanations = {
  "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query\n2. Enter λ (lambda - average rate) - average number of events per time/space interval\n3. For specific queries, enter k (number of events) - the target event count\n4. Click Calculate to see probabilities and distribution",
  
  "Parameters": "• λ (lambda): Average number of events per interval (must be positive)\n• k (number of events): Specific count of events you're querying (non-negative integer)\n• λ also equals both the mean and variance of the distribution",
  
  "Query types": "• P(X = k): Probability of exactly k events occurring\n• P(X < k): Probability of fewer than k events occurring\n• P(X ≤ k): Probability of k or fewer events occurring\n• P(X > k): Probability of more than k events occurring\n• P(X ≥ k): Probability of k or more events occurring",
  
  "Examples": "Customer service: Average 4 calls per hour (λ=4). Select P(X=5) and enter k=5 to find probability of exactly 5 calls in next hour.\n\nWebsite traffic: Average 12 visits per minute (λ=12). Select P(X≤8) and enter k=8 to find probability of at most 8 visits in next minute.\n\nDefect rate: Average 2 defects per batch (λ=2). Select 'All values' to see full distribution of defects per batch.",
  
  "Interpretation": "• Mean (μ = λ): Expected number of events per interval\n• Variance (σ² = λ): Variability equals the mean for Poisson distribution\n• Std Dev (σ = √λ): Typical deviation from expected event count\n• Chart: Shows probability distribution - shape becomes more symmetric as λ increases"
};

  // FAQ pass: the definition, the PMF and "when to use" each name their own
  // h2. Kept the variance-equals-mean property — Mean and Variance have
  // separate headings, so their equality has none — and the binomial link,
  // whose Special Cases and Related Distributions sections are commented out
  // of the render array and never appear. Added the two λ traps from the
  // notation section.
  // FAQ pass 2026-10-31: kept all four. Added the sum of independent Poisson
  // counts (formula under Applications), clusters not proving non-randomness
  // (the V-1 fact box under Variance) and λ versus √λ for the standard
  // deviation (pitfall box under Variance). The Poisson-process waiting-time
  // link is left to the exponential page.
  const faqQuestions = {
    obj1: {
      question: "Why does the Poisson variance equal the mean?",
      answer: "Because a single parameter fixes the whole distribution. λ is the only input, so it has to determine both the center and the spread — E[X] = Var(X) = λ. That gives a practical test: if count data has variance far above its mean the data are overdispersed and Poisson is the wrong model; far below, underdispersed.",
      sectionId: "7"
    },
    obj2: {
      question: "How is the Poisson distribution related to the binomial?",
      answer: "Poisson is the limit of the binomial for rare events. When n is large and p small, [Bin(n, p)](!/probability/distributions/discrete/binomial#15) ≈ Pois(np): the two binomial parameters collapse into the single product that survives. A common rule of thumb is n > 20 with p < 0.05. Counting rare successes among many trials behaves like a Poisson count.",
      sectionId: "15"
    },
    obj3: {
      question: "Can λ be greater than 1?",
      answer: "Yes — λ = 4.2 is perfectly legal. λ is a rate, not a probability: it counts expected occurrences and lives on [0, ∞), with no upper bound. Capping it at 1 imports a constraint from the wrong kind of parameter. A λ of 4.2 simply means about four events are expected in the window being watched.",
      sectionId: "15"
    },
    obj4: {
      question: "What happens to λ if you change the time window?",
      answer: "It scales with the window. λ is the average count over the interval being watched, so it silently carries that interval's size: double the window and the model becomes Pois(2λ). Process texts make the exposure explicit by writing λt. Quoting a λ without saying over what period is an incomplete specification.",
      sectionId: "15"
    },
    obj5: {
      question: "Is the sum of two Poisson variables also Poisson?",
      answer: "Yes, when they are independent: $\\text{Poisson}(\\lambda_X) + \\text{Poisson}(\\lambda_Y)$ is $\\text{Poisson}(\\lambda_X + \\lambda_Y)$. Two desks receiving $4$ and $3$ emails an hour, independently, receive a combined count that is Poisson with $\\lambda = 7$. The same fact is why the rate scales with the window: an hour is two independent half hours. A difference $X - Y$ is not Poisson, since it can be negative.",
      sectionId: "11"
    },
    obj6: {
      question: "Do clusters of events mean they are not random?",
      answer: "No, purely random events produce clusters on their own. In 1946 R. D. Clarke split 144 square kilometres of south London into 576 squares and counted 537 V-1 flying bomb hits: a mean of $0.93$ per square and a variance of $0.97$, as close as a Poisson count predicts. The clusters people saw as aimed were what independent hits at a constant rate look like. Clustering is evidence only when the variance clearly exceeds the mean.",
      sectionId: "7"
    },
    obj7: {
      question: "Is the Poisson standard deviation λ or √λ?",
      answer: "It is $\\sqrt{\\lambda}$; $\\lambda$ is the variance. With $\\lambda = 16$ calls an hour the standard deviation is $4$, so a typical hour has $12$ to $20$ calls, not $0$ to $32$. The units confirm it: the variance is in calls squared, the standard deviation in calls, like the mean. Relative to the mean the spread is $\\frac{1}{\\sqrt{\\lambda}}$, so counts with a large $\\lambda$ are proportionally steadier.",
      sectionId: "7"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Poisson Distribution",
      "description": "Learn the Poisson distribution for modeling event counts. Understand PMF, CDF, mean and variance both equal λ, and binomial approximation for rare events.",
      "url": "https://www.learnmathclass.com/probability/distributions/discrete/poisson",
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
        "name": "Poisson Distribution"
      },
      "teaches": [
        "How Poisson distribution models event counts over intervals",
        "The probability mass function with exponential and factorial terms",
        "The hallmark property that mean and variance both equal λ",
        "Poisson as approximation to binomial for rare events",
        "Finding mode and median of Poisson distributions",
        "Real-world applications like arrivals and defect counting"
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
          "name": "Poisson Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete/poisson"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const poP = (l, k) => { let p = Math.exp(-l); for (let i = 1; i <= k; i++) p = p * l / i; return p; };
  const poB = (n, q, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c * q ** k * (1 - q) ** (n - k); };
  const poPx = (k, w) => k / w * 388;
  const poShapeBars = [].concat(
    Array.from({ length: 19 }, (_, k) => ({ from: 0, to: poP(1, k), color: 'f', dx: poPx(k, 19.5) - 4 })),
    Array.from({ length: 19 }, (_, k) => ({ from: 0, to: poP(4, k), color: 'r', dx: poPx(k, 19.5) })),
    Array.from({ length: 19 }, (_, k) => ({ from: 0, to: poP(10, k), color: 'g', dx: poPx(k, 19.5) + 4 }))).filter((b) => b.to > 0.002);
  const poApproxBars = [].concat(
    Array.from({ length: 11 }, (_, k) => ({ from: 0, to: poB(10, 0.4, k), color: 'f', dx: poPx(k, 12.5) - 5 })),
    Array.from({ length: 12 }, (_, k) => ({ from: 0, to: poB(100, 0.04, k), color: 'g', dx: poPx(k, 12.5) })),
    Array.from({ length: 12 }, (_, k) => ({ from: 0, to: poP(4, k), color: 'r', dx: poPx(k, 12.5) + 5 }))).filter((b) => b.to > 0.002);
  const poTieBars = Array.from({ length: 14 }, (_, k) => ({ from: 0, to: poP(5, k), color: k === 4 || k === 5 ? 'r' : 'f', dx: poPx(k, 14.5) }));
  const base = { kind: 'pieces', xRange: [-0.5, 19], pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }], xLetter: 'k' };
  const fpPoShapes = { ...base, svgTitle: 'Poisson PMFs for lambda = 1, 4 and 10', yRange: [0, 0.4], xStep: 2, yBars: poShapeBars,
    notes: [{ x: 10.5, y: 0.37, text: 'blue: λ = 1', pos: 'e', color: 'f' }, { x: 10.5, y: 0.34, text: 'amber: λ = 4', pos: 'e', color: 'r' }, { x: 10.5, y: 0.31, text: 'navy: λ = 10', pos: 'e', color: 'g' }, { x: 10.5, y: 0.28, text: 'mean λ, spread √λ', pos: 'e' }],
    caption: 'Larger λ: the peak moves right, widens and evens out' };
  const fpPoApprox = { ...base, xRange: [-0.5, 12], svgTitle: 'Binomial(10, 0.4) and Binomial(100, 0.04) against Poisson with lambda = 4', yRange: [0, 0.3], yBars: poApproxBars,
    notes: [{ x: 6.3, y: 0.28, text: 'all three have mean 4', pos: 'e' }, { x: 6.3, y: 0.255, text: 'blue: n = 10, p = 0.4', pos: 'e', color: 'f' }, { x: 6.3, y: 0.23, text: 'navy: n = 100, p = 0.04', pos: 'e', color: 'g' }, { x: 6.3, y: 0.205, text: 'amber: Poisson, λ = 4', pos: 'e', color: 'r' }],
    caption: 'Many trials, small p: the binomial turns into the Poisson' };
  const fpPoTie = { ...base, xRange: [-0.5, 14], svgTitle: 'Poisson PMF with lambda = 5: the bars at 4 and 5 are equal, two modes', yRange: [0, 0.22], yBars: poTieBars,
    notes: [{ x: 7.6, y: 0.2, text: 'P(X = 4) = P(X = 5) ≈ 0.175', pos: 'e', color: 'r' }, { x: 7.6, y: 0.18, text: 'ratio of neighbours: λ/k', pos: 'e' }, { x: 7.6, y: 0.16, text: 'k = 5: ratio 5/5 = 1', pos: 'e' }],
    caption: 'λ = 5, an integer: two equal tallest bars at 4 and 5' };
  const conceptIntroFigures = {
    slotsTable: ciSlotsTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: discretePmfDiagrams.poisson,
      caption: 'Poisson PMF, lambda = 3',
      text: 'The bars peak at 2 and 3, the integers around lambda, and fall off in a right tail that never quite ends; each height is lambda to the k times e to the minus lambda over k factorial. Small lambda piles the mass near zero, large lambda makes the pattern almost symmetric. Change lambda and watch the peak follow it on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_5_1: demoUnitFrame({
      svg: discreteCdfDiagrams.poisson,
      caption: 'Poisson CDF, lambda = 3',
      text: 'The event of at most k occurrences has probability equal to the sum of the first k plus 1 bars, and the staircase shows that sum passing one half between 2 and 3 for lambda equal to 3. The final steps are tiny because the tail bars are small. Read P(X &le; k) at any step on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    poShapes: demoUnitFrame({
      svg: renderFunctionPlotV4(fpPoShapes),
      caption: 'What λ does',
      text: 'Poisson PMFs for &#955; = 1, 4 and 10. For &#955; = 1 the bars at 0 and 1 are equal and tallest, and the rest fall away fast. For &#955; = 4 the peak is at 3 and 4. For &#955; = 10 the peak sits near 10 and the bars spread wider and more evenly on both sides: the mean is &#955; and the standard deviation &#8730;&#955;, so one number sets both where the bars sit and how wide they spread.',
    }),
    poApprox: demoUnitFrame({
      svg: renderFunctionPlotV4(fpPoApprox),
      caption: 'From binomial to Poisson',
      text: 'Three distributions with mean 4. Blue: binomial with n = 10, p = 0.4, visibly narrower. Navy: binomial with n = 100, p = 0.04. Amber: Poisson with &#955; = 4. The navy and amber bars are almost the same height at every k: with many trials and a small success probability, the binomial count is close to Poisson with &#955; = np.',
    }),
    poTie: demoUnitFrame({
      svg: renderFunctionPlotV4(fpPoTie),
      caption: 'Two modes when λ is an integer',
      text: 'The Poisson PMF for &#955; = 5. Each bar is &#955;/k times the bar before it, so the bars grow while k &lt; 5 and shrink once k &gt; 5. At k = 5 the ratio is exactly 1, so P(X = 5) = P(X = 4) &#8776; 0.175: two equal tallest bars. For a non-integer &#955; such as 4.7 the ratio never equals 1 and the single mode is &#8970;4.7&#8971; = 4.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-at-least-as-more-than', name: `Treating at least as more than`, errorAt: 1,
        what: `The question asks for at least $k$ events, and the complement rule for more than $k$ is used, so the CDF is read at $k$ instead of at $k - 1$.`,
        wrong: [`For $\\lambda = 3$,`, `$$P(X \\geq 2) = 1 - F_X(2)$$
$$= 1 - \\big(P(X = 0) + P(X = 1)$$
$$+ P(X = 2)\\big)$$
$$\\approx 1 - 0.423 = 0.577$$`],
        right: [`For $\\lambda = 3$,`, `At least $2$ means $2$ or more events, so the complement is at most $1$.`, `$$P(X \\geq 2) = 1 - F_X(1)$$
$$= 1 - \\left(e^{-3} + 3e^{-3}\\right) = 1 - 4e^{-3}$$
$$\\approx 1 - 0.199 = 0.801$$`],
        why: `The page's complement rule is written for "more than $k$", and the two wordings differ by a single count. For continuous variables the difference between $>$ and $\\geq$ never matters, so the habit of ignoring it carries over.`,
        check: `The gap between the two answers must be exactly the probability of the count that was dropped. Here $0.801 - 0.577 = 0.224$, and $P(X = 2) = \\frac{3^2 e^{-3}}{2!} = 4.5e^{-3} \\approx 0.224$.` },
      { id: 'taking-lambda-as-the-standard-deviation', name: `Taking lambda as the standard deviation`, errorAt: 0,
        what: `Because the variance of a Poisson count equals $\\lambda$, the number $\\lambda$ itself is taken as the typical distance of a count from its mean.`,
        wrong: [`Calls arrive at $\\lambda = 16$ per hour, so $\\sigma = 16$, and a typical hour has anywhere from $16 - 16 = 0$ to $16 + 16 = 32$ calls.`],
        right: [`The variance is $\\lambda = 16$, and the standard deviation is its square root.`, `$$\\sigma = \\sqrt{\\lambda} = \\sqrt{16} = 4$$`, `A typical hour has between $16 - 4 = 12$ and $16 + 4 = 20$ calls.`],
        why: `The Poisson distribution is the one familiar case where a single number is both the mean and the variance, and "$\\lambda$ is the spread" is remembered without the square root.`,
        check: `Look at the units. The variance is measured in calls squared, while the standard deviation is measured in calls, like the mean. The PMF agrees: for $\\lambda = 16$, the counts from $12$ to $20$ hold about 74% of hours, while the counts from $0$ to $32$ hold about 99.99%, far more than a band of one standard deviation on each side of the mean usually holds.` },
      { id: 'not-rescaling-lambda-to-the-interval', name: `Not rescaling lambda to the interval`, errorAt: 1,
        what: `The rate is given for one interval, and the question is about another, but the same $\\lambda$ is used.`,
        wrong: [`A call center receives $4$ calls per hour on average.`, `The probability of no calls in half an hour is taken as
$$P(X = 0) = e^{-4} \\approx 0.018$$`],
        right: [`A call center receives $4$ calls per hour on average.`, `$\\lambda$ is the expected number of calls in the window being watched. Half an hour carries half the hourly rate, $\\lambda = 4 \\times \\frac{1}{2} = 2$.`, `$$P(X = 0) = e^{-2} \\approx 0.135$$`],
        why: `$\\lambda$ is quoted as "the rate", and it feels like a fixed property of the call center rather than the average count over one particular length of time.`,
        check: `A whole hour with no calls is two half hours with no calls. With the right rate, $e^{-2} \\times e^{-2} = e^{-4}$, which matches the one-hour probability; with the wrong rate, the two half hours would give $e^{-4} \\times e^{-4} = e^{-8}$ for the hour.` },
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
      { name: 'Parameter', formula: '$\\lambda > 0$, the average rate (events per interval)', note: 'events occur independently at a constant rate',
        sub: 'The single number that fixes the distribution, as [the parameters section](!#2) explains.' },
      { name: 'Support', formula: '$k \\in \\{0, 1, 2, \\ldots\\}$', note: 'countably infinite: no upper limit on the count',
        sub: 'Every whole-number count can occur, as [the PMF and its support](!#4) shows.' },
      { name: 'PMF', formula: '$\\displaystyle P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k = 0, 1, 2, \\ldots$', note: 'normalized through the Taylor series $\\displaystyle e^{\\lambda} = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!}$',
        sub: 'The probability of exactly $k$ events in the interval, from [the PMF section](!#4).' },
      { name: 'CDF', formula: '$\\displaystyle F_X(k) = P(X \\leq k) = \\sum_{i=0}^{k} \\frac{\\lambda^i e^{-\\lambda}}{i!}$', note: 'no simple closed form; computed through the regularized incomplete gamma function',
        sub: 'The probability of at most $k$ events, from [the CDF section](!#5).' },
      { name: 'Expected value', formula: '$E[X] = \\lambda$', note: 'the rate parameter is the mean',
        sub: 'The average count per interval, derived in [the expected value section](!#6).' },
      { name: 'Variance', formula: '$\\mathrm{Var}(X) = \\lambda$, equal to the mean', note: 'a hallmark of the Poisson; a sample mean close to the sample variance is a check of fit',
        sub: 'How widely the count spreads around $\\lambda$, worked out in [variance and standard deviation](!#7).' },
      { name: 'Mode and median', formula: '$\\text{Mode} = \\lfloor \\lambda \\rfloor$, or $\\lambda - 1$ and $\\lambda$ when $\\lambda$ is an integer; $\\displaystyle \\text{Median} \\approx \\lambda + \\frac{1}{3} - \\frac{0.02}{\\lambda}$', note: 'the distribution approaches symmetry as $\\lambda$ grows',
        sub: 'The most likely count and the middle of the distribution, found in [mode and median](!#8).' },
      { name: 'Binomial approximation', formula: '$\\operatorname{Poisson}(\\lambda) \\approx \\operatorname{Binomial}(n, p)$ with $\\lambda = np$, large $n$ and small $p$', note: 'the law of rare events; rule of thumb $n > 20$, $p < 0.05$',
        sub: 'Many trials with a small chance each give Poisson counts, as [applications and examples](!#11) notes.' },
      { name: 'Canonical example', formula: 'a call center receiving 12 calls per hour: $\\lambda = 12$', note: '$E[X] = 12$, $\\mathrm{Var}(X) = 12$, $\\sigma \\approx 3.46$',
        sub: 'The call-center setting used in [the expected value section](!#6).' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the Poisson mean" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = \\lambda$' },
    steps: [
      { action: 'Substitute the PMF', math: '$\\displaystyle E[X] = \\sum_{k=0}^{\\infty} k \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$', why: 'The general definition with $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$ for $k = 0, 1, 2, \\ldots$' },
      { action: 'Drop the $k = 0$ term', math: '$\\displaystyle E[X] = \\sum_{k=1}^{\\infty} k \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$', why: 'The $k = 0$ term vanishes, so the sum starts from $k = 1$.' },
      { action: 'Take out $e^{-\\lambda}$', math: '$\\displaystyle = e^{-\\lambda} \\sum_{k=1}^{\\infty} \\frac{k \\cdot \\lambda^k}{k!}$' },
      { action: 'Cancel $k$', math: '$\\displaystyle = e^{-\\lambda} \\sum_{k=1}^{\\infty} \\frac{\\lambda^k}{(k-1)!}$' },
      { action: 'Substitute $j = k - 1$', math: '$\\displaystyle E[X] = e^{-\\lambda} \\lambda \\sum_{j=0}^{\\infty} \\frac{\\lambda^j}{j!}$' },
      { action: 'Sum the series', math: '$\\displaystyle = e^{-\\lambda} \\lambda \\cdot e^{\\lambda} = \\lambda$', why: 'The sum is the Taylor series of $e^{\\lambda}$.' },
    ],
    conclusion: { text: '$E[X] = \\lambda$' },
  };

  // ProofSteps 2026-11-08: "Deriving the Poisson variance" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = \\lambda$' },
    steps: [
      { math: '$\\mathbb{E}[X^2] = \\sum_{k=0}^{\\infty} k^2 \\cdot \\frac{\\lambda^k e^{-\\lambda}}{k!}$', tag: 'PMF', why: 'Using the PMF $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$' },
      { math: '$= \\lambda^2 + \\lambda$', tag: 'series', why: 'Algebraic manipulation using properties of the exponential series' },
      { math: '$\\mathrm{Var}(X) = (\\lambda^2 + \\lambda) - \\lambda^2$', tag: 'key step', key: true, why: 'The shortcut formula, with $\\mu = \\lambda$ from the expected value section' },
      { math: '$= \\lambda$', tag: 'cancel', why: 'The $\\lambda^2$ terms cancel' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = \\lambda$' },
  };

  // ProofSteps 2026-11-08: "Why the Poisson probabilities add up to 1" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\sum_{k=0}^{\\infty} P(X = k) = 1$' },
    steps: [
      { math: '$\\sum_{k=0}^{\\infty} \\frac{\\lambda^k e^{-\\lambda}}{k!}$', tag: 'PMF', why: 'Add the PMF over the whole support $k = 0, 1, 2, \\ldots$' },
      { math: '$= e^{-\\lambda} \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!}$', tag: 'factor', why: '$e^{-\\lambda}$ does not depend on $k$' },
      { math: '$= e^{-\\lambda} \\cdot e^{\\lambda}$', tag: 'series', key: true, why: 'The Taylor series $e^{\\lambda} = \\sum_{k=0}^{\\infty} \\frac{\\lambda^k}{k!}$' },
      { math: '$= 1$', why: 'The two exponentials cancel' },
    ],
    conclusion: { text: 'The probabilities sum to 1' },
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
         poissonExplanations,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Poisson Distribution: Event Counts & Rate Parameter | Learn Math Class",
        description: "Learn the Poisson distribution for modeling event counts. Understand PMF, CDF, mean and variance both equal λ, and binomial approximation for rare events.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete/poisson",
        name: "Poisson Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function PoissonDistributionPage({ pageTheorems,  proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  poissonExplanations,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A support desk gets 4 emails an hour on average. What is the chance of exactly 2 next hour — or none at all?`,
        content: [
          `Anyone who runs a queue, a phone line or a website asks this. Only the average rate is known; the emails themselves arrive whenever they like.`,
        ],
      },
      {
        id: 'deadend',
        kind: 'instance',
        tone: 'break',
        lead: `The usual tool, the binomial distribution, has nothing to grip: there are no trials to count.`,
        content: [
          `A binomial count needs a fixed number of trials $n$ and a success probability $p$. An hour of email has neither — an email can arrive at any instant, so there is no list of attempts, only a rate.`,
        ],
      },
      {
        id: 'approach',
        lead: `Invent the trials: cut the hour into n tiny slots, give each slot chance 4/n, and let n grow.`,
        content: [
          `With many short slots, two emails almost never share one, so each slot is a yes-or-no trial and the binomial applies. The expected count stays $n \\cdot \\frac{4}{n} = 4$ however finely the hour is cut. Watch the probabilities settle as $n$ grows.`,
          ciTable('slotsTable'),
          `Like a polygon with more and more sides closing in on a circle, the answer stops changing once the slots are fine enough — and the values it settles on are $e^{-4}$ and $4e^{-4}$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [Poisson distribution](!/probability/definitions#poisson_distribution) with rate $\\lambda$ is the distribution of the number of events in an interval when events occur independently at an average rate $\\lambda$: $P(X = k) = \\dfrac{e^{-\\lambda}\\lambda^k}{k!}$ for $k = 0, 1, 2, \\dots$`,
        footer: `So the hourly email count is Poisson with $\\lambda = 4$: $P(X = 0) = e^{-4} \\approx 0.018$ and $P(X = 2) = 8e^{-4} \\approx 0.147$.`,
      },
      {
        id: 'kind',
        lead: `It is a distribution of counts in a stretch of time or space, fixed by one number: the rate.`,
        content: [
          `The Poisson distribution models the number of events occurring in a fixed interval of time or space, when [events](!/probability/events) happen [independently](!/probability/independence) at a constant average rate. Unlike other [discrete distributions](!/probability/distributions/discrete), it does not rely on repeated [Bernoulli trials](!/probability/distributions/discrete#bernoulli) or success–failure experiments.`,
          `The defining idea is event intensity, not trial structure. [Events](!/probability/events) are assumed to occur randomly but with a stable long-run average frequency. The [random variable](!/probability/random-variables) represents the number of events that occur in any given interval of time, regardless of when they occur within it.`,
          `The Poisson distribution is especially effective for representing rare or spontaneous events, and it often arises as an approximation to the [binomial distribution](!/probability/distributions/discrete/binomial) when the number of trials is large and the probability of success is small.`,
          `A typical source of such counts is a large group exposed to a small risk: many drivers on one road, many atoms in a radioactive sample, many soldiers in an army. Each member adds an event only rarely and independently of the others, so the number of members and the risk of each one are seldom known exactly. What is recorded is the number of events per year, per hour or per square kilometre, and its long-run average is the only number the model needs.`,
          <div key={'unit-poApprox'} dangerouslySetInnerHTML={{ __html: demoUnits.poApprox }} />,
          `The rule of thumb: n large, p small, and λ = np kept moderate.`,
          sectionsContent.links.decide,
          sectionsContent.obj1.example,
          sectionsContent.links.example,
        ],
      },
      {
        id: 'caveat',
        lead: `The table is persuasive, not a proof — and the model leans on two assumptions.`,
        content: `Four rows of a table suggest a limit; showing that $\\binom{n}{k}\\left(\\frac{\\lambda}{n}\\right)^k\\left(1 - \\frac{\\lambda}{n}\\right)^{n-k}$ really tends to $\\frac{e^{-\\lambda}\\lambda^k}{k!}$ takes an argument with limits. And the model only fits when events are independent and the rate stays constant: emails that arrive in bursts, or a busier morning, break it. The [probability mass function](!/probability/distributions/discrete/poisson#4) section works with the formula itself.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the parameter, the PMF and CDF, the mean, variance, mode and median, key properties and applications.`,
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
            current={'/probability/distributions/discrete/poisson'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
            <div key={'parameters-poisson'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
                        {processContent( sectionsContent.obj2.content)}
                    </div>,
                  <div key={'unit-poShapes'} dangerouslySetInnerHTML={{ __html: demoUnits.poShapes }} />,
            `Mean and variance are both λ: the spread grows with the centre.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
        <div key={'pmf-poisson'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
        {processContent(sectionsContent.obj4.content)}
        </div>,
        <DiagramFrame
          key={'proof-steps-poisson-pmf-sums-to-one-proof'}
          id="poisson-pmf-sums-to-one-proof"
          title="Why the Poisson probabilities add up to 1"
          source="/probability/distributions/discrete/poisson"
          related={false}
          before={"The sum in the box above, one equals sign at a time."}
          after={"The Taylor series of $e^{\\lambda}$ is exactly the sum that is left, so it cancels the factor $e^{-\\lambda}$ in front."}
        >
          <ProofSteps data={proofStepsData3} variant="chain" />
        </DiagramFrame>,

        <div key={'poisson-pmf-visualization'} style={{transform:'scale(0.8)'}}>
     
      <PoissonDistribution/>
      </div>,
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `The CDF adds these bars from the left.`,
          `@academic[punchline:Each Poisson probability is a term of the series for $e^{\\lambda}$, scaled by $e^{-\\lambda}$ so all terms sum to one.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a Poisson probability](!/probability/distributions/methods/poisson-probability) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
           <div key={'poisson-cdf-visualization'} style={{transform:'scale(0.8)'}}>
     
     
      <PoissonDistributionCDF/>
      </div>,
                  <div key={'unit-u_5_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_1 }} />,
          `The mean and variance both equal lambda.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-poisson-mean'} id="poisson-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-poisson-mean-steps'}
            id="poisson-mean-steps"
            title="Deriving the Poisson mean"
            source="/probability/distributions/discrete/poisson"
            related={false}
            before={"The derivation of the mean one step at a time. Use Next and Back to move through it."}
            after={"Cancelling $k$ against $k!$ is what makes it work: the shifted sum is the series for $e^{\\lambda}$, which cancels $e^{-\\lambda}$ and leaves $\\lambda$."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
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
          <Theorem key={'thm-poisson-variance'} id="poisson-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-poisson-variance-steps'}
            id="poisson-variance-steps"
            title="Deriving the Poisson variance"
            source="/probability/distributions/discrete/poisson"
            related={false}
            before={"The variance computation above as a chain, from $\\mathbb{E}[X^2]$ to the shortcut formula."}
            after={"The gold step subtracts exactly the $\\lambda^2$ that $\\mathbb{E}[X^2]$ contains, so only $\\lambda$ is left."}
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
                  <div key={'unit-poTie'} dangerouslySetInnerHTML={{ __html: demoUnits.poTie }} />,
          `The ratio λ/k decides the mode: bars rise while it is above 1 and fall once it is below 1.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-poisson-sum'} id="poisson-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule3,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
           sectionsContent.obj12.content,
                    <CalculatorInstructions key={'explanations'} explanations={poissonExplanations}/>,
                    <div key={'calculator'} style={{marginBottom:'-350px'}}>
                    <PoissonCalculator />,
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
          <Theorem key={'thm-poisson-limit'} id="poisson-limit" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule4,
          <DiagramFrame
            key={'concept-map-poisson-related-distributions'}
            id="poisson-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/discrete/poisson"
            related={false}
          >
            <ConceptMap data={cm_poissonRelated} variant="graph" />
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
            id="poisson-distribution-formula-summary"
            title="Poisson distribution at a glance"
            source="/probability/distributions/discrete/poisson"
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
            id="poisson-pitfalls"
            title="Common pitfalls with the Poisson distribution"
            source="/probability/distributions/discrete/poisson"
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
        title:`Poisson Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Poisson Distribution</h1>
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