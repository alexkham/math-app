

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import DiscreteUniformDistribution from '@/app/components/visualizations/probability/discrete-distribution/DiscreteUniformDistributionPMF'
// import DiscreteUniformDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/DiscreteUniformDistributionCDF'
// import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
// import DiscreteUniformCalculator from '@/app/components/calculators/probability/distributions/UniformDistributionCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'

// export async function getStaticProps(){

//   const keyWords = [
//     'discrete uniform distribution',
//     'discrete uniform distribution formula',
//     'equal probability distribution',
//     'discrete uniform PMF',
//     'discrete uniform CDF',
//     'uniform distribution mean',
//     'uniform distribution variance',
//     'discrete uniform calculator',
//     'discrete probability distribution',
//     'fair dice probability',
//     'equally likely outcomes',
//     'random integer selection',
//     'discrete uniform examples',
//     'uniform distribution parameters'
//   ]

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Discrete Uniform Distribution](!/probability/definitions#uniform_distribution_discrete) — equal probability across a finite set of values
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — the underlying assumption of the discrete uniform
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = (a+b)/2$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = (n^2-1)/12$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind Discrete Uniform distribution`,
//       content:`
//       The discrete uniform distribution represents situations where a random experiment produces outcomes from a finite set, and every outcome is equally likely. There is no preference, weighting, or bias toward any value in the set. The defining feature is not randomness alone, but symmetry: the mechanism that generates outcomes treats all possibilities identically.

// This distribution is appropriate when the experiment consists of one selection from a known finite collection and there is no additional structure such as repeated trials, success–failure outcomes, or [dependence](!/probability/independence) between selections. Once the range of possible values is fixed, the distribution is fully determined. There are no hidden dynamics — probability is spread evenly across the entire support.

// Due to this simplicity, the discrete uniform distribution often serves as a baseline model. More complex [discrete distributions](!/probability/distributions/discrete) can frequently be understood as deviations from uniformity caused by repetition, conditioning, or structural constraints.

//       `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       Example:

// Rolling a [fair six-sided die](!/probability/models/dice-roll) once. The possible outcomes are $\{1,2,3,4,5,6\}$, and each value has the same probability. No outcome is favored over another by the mechanism of the experiment.
//       `,
  
  
//     },
//     obj2:{
//       title:`Parameters`,
//       content:`
//   $a$  : the smallest integer in the range  
  
//   $b$  : the largest integer in the range

// The uniform discrete distribution assigns equal probability to each integer between $a$ and $b$, inclusive. 

// The values must be equally spaced and finite in number. 

// The parameters define the range — once $a$ and $b$ are set, every integer in that closed interval has probability $\\frac{1}{b - a + 1}$.

// This distribution is used when there's no reason to favor any outcome over another — every value is equally likely by design.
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
//       The **probability mass function (PMF)** of a **discrete uniform distribution** is given by:

// $$P(X = x) = \\frac{1}{b - a + 1} = \\frac{1}{n}, \\quad x \\in \\{x_1, x_2, \\dots, x_n\\}$$

// Where :
// $a$ = lower bound (integer)
// $b$ = upper bound (integer)
// $𝑛=b−a+1$ is total number of possible values 

// ### Intuition Behind the Formula

// **Uniformity**: The term "uniform" implies that each outcome is equally likely. That is, no single value of the random variable is preferred over another. This is the key feature of a uniform distribution.

// **Support (Range of the Random Variable)**:
//   * The random variable $X$ can take on $n = b - a + 1$ distinct values: $x_1, x_2, \\ldots, x_n$.
//   * These values could be consecutive integers (like $1, 2, 3, \\ldots, n$) or any set of $n$ distinct values.
//   * The **range** or **support** is thus a finite, countable set.

// **Logic Behind the Formula**:
 
//  The total probability must sum to 1:
  
//   $\\sum_{i=1}^n P(X = x_i) = 1$
  
// Since all probabilities are equal:
  
//   $n \\cdot \\frac{1}{n} = (b - a + 1) \\cdot \\frac{1}{b - a + 1} = 1$
  
//   This makes the individual probability of each outcome $\\frac{1}{n} = \\frac{1}{b - a + 1}$.


//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
   
// obj5:{
//   title:`Cumulative Distribution Function (CDF)`,
//   content:`
// The [cumulative distribution function (CDF)](!/probability/cdf) of a **discrete uniform distribution** is given by:

// $$F_X(x) = P(X \\leq x) = \\begin{cases} 0, & x < a \\\\ \\frac{\\lfloor x \\rfloor - a + 1}{b - a + 1}, & a \\leq x \\leq b \\\\ 1, & x > b \\end{cases}$$

// Where:
// $a$ = lower bound (integer)
// $b$ = upper bound (integer)
// $\\lfloor x \\rfloor$ = floor function (largest integer less than or equal to $x$)

// ### Intuition Behind the Formula

// **Definition**: The [CDF](!/probability/cdf) gives the probability that the random variable $X$ takes on a value less than or equal to $x$.

// **Three Regions**:

// 1. **Before the range** ($x < a$): No outcomes are possible below $a$, so $F_X(x) = 0$.

// 2. **Within the range** ($a \\leq x \\leq b$): The CDF counts how many integer values from $a$ to $\\lfloor x \\rfloor$ are included, divided by the total number of outcomes $(b - a + 1)$.
//    * Number of outcomes up to $\\lfloor x \\rfloor$: $\\lfloor x \\rfloor - a + 1$
//    * Total outcomes: $b - a + 1$
//    * Therefore: $F_X(x) = \\frac{\\lfloor x \\rfloor - a + 1}{b - a + 1}$

// 3. **After the range** ($x > b$): All outcomes have occurred, so $F_X(x) = 1$.

// **Step Function Behavior**: Since $X$ only takes integer values, the CDF remains constant between integers and jumps by $\\frac{1}{b - a + 1}$ at each integer point.
//   `,
//   before:``,
//   after:``,
//   link:'',
// },
  
// obj6: {
//   title: `Expected Value (Mean)`,
//   content: `
// As explained in the [general case for calculating expected value](!/probability/expected-value#general), the expected value of a discrete random variable is computed as a weighted sum where each possible value is multiplied by its probability:

// $$E[X] = \\sum_{x} x \\cdot P(X = x)$$

// For the **discrete uniform distribution**, we apply this general formula to the specific probability mass function of this distribution.

// ### Formula

// $$E[X] = \\frac{a + b}{2}$$

// Where:
// $a$ = minimum value (lower bound)
// $b$ = maximum value (upper bound)

// ### Derivation and Intuition

// Starting from the general definition and substituting the PMF $P(X = x) = \\frac{1}{b - a + 1}$ for each $x \\in \\{a, a+1, \\ldots, b\\}$:

// $$E[X] = \\sum_{x=a}^{b} x \\cdot \\frac{1}{b - a + 1} = \\frac{1}{b - a + 1} \\sum_{x=a}^{b} x$$

// The sum of integers from $a$ to $b$ is:

// $$\\sum_{x=a}^{b} x = \\frac{(b - a + 1)(a + b)}{2}$$

// Substituting back:

// $$E[X] = \\frac{1}{b - a + 1} \\cdot \\frac{(b - a + 1)(a + b)}{2} = \\frac{a + b}{2}$$

// The result $E[X] = \\frac{a + b}{2}$ captures the symmetry of the uniform distribution: the expected value is simply the midpoint between the minimum and maximum values. Since all outcomes are equally likely, the average naturally falls at the center of the range.

// ### Example

// Consider rolling a fair six-sided die, where $a = 1$ and $b = 6$:

// $$E[X] = \\frac{1 + 6}{2} = 3.5$$

// The expected value is 3.5, which is the arithmetic mean of all possible outcomes $\\{1, 2, 3, 4, 5, 6\\}$. Note that the expected value need not be a possible outcome of the random variable.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj7: {
//   title: `Variance and Standard Deviation`,
//   content: `
//   The [variance](!/probability/variance#calculate) of a discrete random variable measures how spread out the values are around the expected value. It is computed as:

// $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\sum_{x} (x - \\mu)^2 P(X = x)$$

// Or using the shortcut formula:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// For the **discrete uniform distribution**, we apply this formula to derive the variance.

// ### Formula

// $$\\mathrm{Var}(X) = \\frac{(b - a + 1)^2 - 1}{12}$$

// Where:
// $a$ = minimum value (lower bound)
// $b$ = maximum value (upper bound)

// ### Derivation and Intuition

// Starting with the shortcut formula, we need to calculate $\\mathbb{E}[X^2]$.

// We know from the expected value section that $\\mu = \\frac{a + b}{2}$.

// For $\\mathbb{E}[X^2]$, using the PMF $P(X = x) = \\frac{1}{b - a + 1}$:

// $$\\mathbb{E}[X^2] = \\sum_{x=a}^{b} x^2 \\cdot \\frac{1}{b - a + 1} = \\frac{1}{b - a + 1} \\sum_{x=a}^{b} x^2$$

// Using the formula for sum of squares: $\\sum_{x=a}^{b} x^2 = \\frac{(b - a + 1)(2b^2 + 2ab + 2a^2 - a - b)}{6}$

// After algebraic manipulation:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2 = \\frac{(b - a + 1)^2 - 1}{12}$$

// The result shows that variance depends on the range width $(b - a + 1)$ squared. A wider range of equally likely values produces higher variance. The formula is symmetric and increases quadratically with the spread between $a$ and $b$.

// ### Standard Deviation

// $$\\sigma = \\sqrt{\\mathrm{Var}(X)} = \\sqrt{\\frac{(b - a + 1)^2 - 1}{12}}$$

// ### Example

// For a fair six-sided die where $a = 1$ and $b = 6$:

// $$\\mathrm{Var}(X) = \\frac{(6 - 1 + 1)^2 - 1}{12} = \\frac{36 - 1}{12} = \\frac{35}{12} \\approx 2.917$$

// $$\\sigma = \\sqrt{\\frac{35}{12}} \\approx 1.708$$

// The variance of approximately 2.917 indicates moderate spread around the mean of 3.5, with outcomes ranging from 1 to 6.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },   

// obj8: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value of $k$ with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

// For the discrete uniform distribution, all values have equal probability, so:

// **Every value in the range** $\\{a, a+1, a+2, \\ldots, b\\}$ **is a mode**

// The distribution is multimodal with $b - a + 1$ modes.

// **Intuition:** Since the discrete uniform distribution assigns equal probability $\\frac{1}{b-a+1}$ to each value, no single outcome is more likely than any other. This reflects complete uncertainty within the specified range—all outcomes are equally probable.

// **Example:**
//  For $a = 1$, $b = 6$ (rolling a fair die):

// Modes = 1, 2, 3, 4, 5, 6 (all equally likely with probability $\\frac{1}{6}$)

// **Example:** 
// For $a = 0$, $b = 4$:

// Modes = 0, 1, 2, 3, 4 (all equally likely with probability $\\frac{1}{5}$)

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

// For the discrete uniform distribution:

// **If** $b - a + 1$ **is odd:**
// Median = $\\frac{a + b}{2}$ (the middle value)

// **If** $b - a + 1$ **is even:**
// Any value between $\\frac{a + b - 1}{2}$ and $\\frac{a + b + 1}{2}$ can be considered the median

// **Properties of the median:**
// • The median equals the [expected value](!/probability/expected-value) $\\frac{a + b}{2}$ when the range has an odd number of values
// • For symmetric distributions, median = mode = mean (when appropriately defined)
// • The median represents the center of the distribution

// **Example:** 
// For $a = 1$, $b = 6$:
// Mean = $\\frac{1 + 6}{2} = 3.5$

// Median = 3.5 (between 3 and 4)

// **Example:**
//  For $a = 1$, $b = 5$:
// Mean = $\\frac{1 + 5}{2} = 3$

// Median = 3 (the exact middle value)

// Unlike [continuous distributions](!/probability/distributions/continuous) where finding the median requires integration, for [discrete](!/probability/distributions/discrete) distributions, the median is found by identifying the middle value(s) when outcomes are equally spaced and equally probable.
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
// Suppose you roll a fair six-sided die. The possible outcomes are $\\{1, 2, 3, 4, 5, 6\\}$, and the probability of each face is:

// $P(X = x) = \\frac{1}{6} = \\frac{1}{6 - 1 + 1}, \\quad x = 1, 2, 3, 4, 5, 6$

// Each face has an equal and independent chance of appearing.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`Interactive Calculator`,
//       content:`
//       This interactive calculator computes probabilities for the discrete uniform distribution, where every value in a range has equal probability of occurring. Enter your minimum value ($a$) and maximum value ($b$) to model scenarios like fair dice rolls, random number selection, or lottery draws. The calculator shows you the equal probability for each value and lets you compute cumulative probabilities for any range within your specified bounds.
      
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
//       $X \\sim \\text{Unif}(a, b)$ or $X \\sim \\text{DU}(a, b)$ — **distribution of the random variable**.

// $\\text{DiscreteUniform}(a, b)$ — **used to denote the distribution itself (not the random variable)**.

// $\\text{U}(a, b)$ — **also used, though it can refer to either discrete or continuous; context is important**.

// $P(X = k) = \\frac{1}{b - a + 1}, \\quad \\text{for } k = a, a+1, \\ldots, b$ — **probability mass function (PMF)**, where:

// \t$a$ — minimum value (lower bound)

// \t$b$ — maximum value (upper bound)

// \t$k$ — any integer in the range $[a, b]$

// \t$b - a + 1$ — total number of possible outcomes

// **Key properties:**

// \t$E[X] = \\frac{a + b}{2}$ — expected value (mean)

// \t$\\text{Var}(X) = \\frac{(b - a + 1)^2 - 1}{12}$ — variance

// **Special case:**

// \t$\\text{DiscreteUniform}(1, n)$ — uniform distribution on $\\{1, 2, \\ldots, n\\}$, often used for fair dice or simple random selection

      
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
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Discrete Uniform Distribution](!/probability/distributions/discrete/uniform#11) →@
//             `,

//                        calculators:`            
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
//   title: "Discrete Uniform Distribution: Equal-Chance Selection",
//   content: `
//   The probabilistic experiment behind the discrete uniform distribution is one where a single outcome is selected from a finite set of possibilities, and every outcome is equally likely. There is no notion of success or failure, repetition, or accumulation — only a fair selection from a fixed range. Rolling a fair die or randomly choosing an integer from a known interval are typical examples. The defining feature of this experiment is the absence of bias: no outcome is favored over another.
//   `
// }

// const discreteUniformExplanations = {
//   "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query\n2. Enter a (minimum value) - lowest possible value (integer)\n3. Enter b (maximum value) - highest possible value (integer, must be greater than a)\n4. For specific queries, enter x (target value) - the specific value you want to query\n5. Click Calculate to see probabilities and distribution",
  
//   "Parameters": "• a (minimum): Lowest value in the range (integer)\n• b (maximum): Highest value in the range (integer, b > a)\n• x (target value): Specific value to query (must be between a and b)\n• n (count): Total number of possible values = b - a + 1",
  
//   "Query types": "• P(X = x): Probability of getting exactly value x (always 1/n)\n• P(X < x): Probability of getting value less than x\n• P(X ≤ x): Probability of getting value less than or equal to x\n• P(X > x): Probability of getting value greater than x\n• P(X ≥ x): Probability of getting value greater than or equal to x",
  
//   "Examples": "Fair die: Enter a=1, b=6 to model standard die. Select P(X=4) and enter x=4 to find probability of rolling a 4 (result: 1/6).\n\nRandom selection: Choosing from items numbered 10 to 20, enter a=10, b=20. Select 'All values' to see each number has equal 1/11 probability.\n\nLottery ticket: Numbers 1-50, enter a=1, b=50. Select P(X≤25) and enter x=25 to find probability of number 25 or less (result: 0.5).",
  
//   "Interpretation": "• Mean (μ = (a+b)/2): Average value, exactly in the middle of range\n• Variance (σ² = (n²-1)/12): Spread of values\n• Probability (1/n): Each value has exactly equal probability\n• Chart: All bars have equal height - uniform distribution"
// };

//   const faqQuestions = {
//     obj1: {
//       question: "What is the discrete uniform distribution?",
//       answer: "The discrete uniform distribution models situations where outcomes are selected from a finite set of integers and every outcome is equally likely. It has two parameters: a (minimum) and b (maximum), with each integer in the range having probability 1/(b-a+1). Rolling a fair die is the classic example."
//     },
//     obj2: {
//       question: "What is the discrete uniform probability formula?",
//       answer: "The probability of any outcome x is P(X = x) = 1/(b - a + 1) = 1/n, where a is the minimum value, b is the maximum value, and n is the total number of possible outcomes. Every value in the range has identical probability—this equal likelihood is the defining feature of uniformity."
//     },
//     obj3: {
//       question: "How do you find the mean of a discrete uniform distribution?",
//       answer: "The mean (expected value) is E[X] = (a + b)/2, which is simply the midpoint between the minimum and maximum values. This formula reflects the distribution's symmetry: since all outcomes are equally likely, the average naturally falls at the center of the range."
//     },
//     obj4: {
//       question: "Why are all outcomes equally likely in uniform distribution?",
//       answer: "In a uniform distribution, the mechanism generating outcomes treats all possibilities identically—there's no preference, weighting, or bias. This symmetry means probability is spread evenly across all values. Fair dice, random number generators, and lottery drawings exhibit this equal-chance property by design."
//     },
//     obj5: {
//       question: "When should you use the discrete uniform distribution?",
//       answer: "Use discrete uniform when selecting from a known finite set of integers where no outcome is favored over another. Common applications include fair dice rolls, random integer selection, lottery numbers, and any scenario with equally likely discrete outcomes. It serves as a baseline model for understanding more complex distributions."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Discrete Uniform Distribution",
//       "description": "Learn the discrete uniform distribution where all outcomes are equally likely. Understand PMF, CDF, mean (a+b)/2, variance formula, and fair dice examples.",
//       "url": "https://www.learnmathclass.com/probability/distributions/discrete/uniform",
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
//         "name": "Discrete Uniform Distribution"
//       },
//       "teaches": [
//         "How discrete uniform distribution models equally likely outcomes",
//         "The probability mass function with equal probabilities 1/n",
//         "Calculating mean as the midpoint (a+b)/2",
//         "Variance formula depending on range width",
//         "Why all values are modes in uniform distributions",
//         "Real-world applications like fair dice and random selection"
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
//           "name": "Discrete Uniform Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/discrete/uniform"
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
//          discreteUniformExplanations,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Discrete Uniform Distribution: Equal Probability Outcomes | Learn Math Class",
//         description: "Learn the discrete uniform distribution where all outcomes are equally likely. Understand PMF, CDF, mean (a+b)/2, variance formula, and fair dice examples.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/discrete/uniform",
//         name: "Discrete Uniform Distribution"
//       },
        
//        }
//     }
//    }

// export default function DiscreteUniformDistributionPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   discreteUniformExplanations,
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

          
//     <div key={'notation-uniform'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//               {processContent(sectionsContent.obj15.content,)}
//           </div>,

//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//       <div key={'parameters-uniform'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//                 {processContent(sectionsContent.obj2.content,)}
//             </div>,
             
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//            <div key={'pmf-uniform'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                       {processContent(sectionsContent.obj4.content)}
//                   </div>,
//           <div key={'uniform-pmf-visualization'} style={{transform:'scale(0.8)'}}>
         
//           <DiscreteUniformDistribution/>
//           </div>        
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//            <div key={'uniform-pmf-visualization'} style={{transform:'scale(0.8)'}}>
         
         
//           <DiscreteUniformDistributionCDF/>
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
//            sectionsContent.obj12.content,
//                     <CalculatorInstructions key={'explanations'} explanations={discreteUniformExplanations}/>,
//                     <div key={'calculator'} style={{marginBottom:'-250px'}}>
//                     <DiscreteUniformCalculator />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Discrete Uniform Distribution</h1>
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
import DiscreteUniformDistribution from '@/app/components/visualizations/probability/discrete-distribution/DiscreteUniformDistributionPMF'
import DiscreteUniformDistributionCDF from '@/app/components/visualizations/probability/discrete-distribution/CDFs/DiscreteUniformDistributionCDF'
import CalculatorInstructions from '@/app/components/calculators/CalculatorInstructions'
import DiscreteUniformCalculator from '@/app/components/calculators/probability/distributions/UniformDistributionCalculator'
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
const cm_discreteUniformRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    special: { label: 'special case', color: '#06357A', dash: '' },
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 150,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    bands: [{ from: 0, to: 2, label: 'Discrete', color: '#f1f5f9' }, { from: 2, to: 3, label: 'Continuous', color: '#eff6ff' }],
    nodes: [
      { id: 'bern', name: 'Bernoulli', x: 0, y: 0.3, href: '/probability/distributions/discrete#bernoulli', text: 'One trial that gives $1$ with probability $p$ and $0$ otherwise.' },
      { id: 'cat', name: 'Categorical', x: 0, y: 1.7, text: 'Finitely many values, each with its own probability.' },
      { id: 'du', name: 'Discrete uniform', x: 1, y: 1, text: 'Finitely many equally likely values.' },
      { id: 'cu', name: 'Continuous uniform', x: 2, y: 0.3, href: '/probability/distributions/continuous/uniform', text: 'All values in an interval equally likely.' },
      { id: 'norm', name: 'Normal', x: 2, y: 1.7, href: '/probability/distributions/continuous/normal', text: 'The bell curve that sums of many independent draws approach.' },
    ],
    edges: [
      { from: 'bern', to: 'du', kind: 'special', label: '$p = \\frac{1}{2}$', text: 'the discrete uniform on the two values $0$ and $1$ is the Bernoulli with $p = \\frac{1}{2}$, a fair coin' },
      { from: 'du', to: 'cat', kind: 'special', label: 'equal chances', text: 'the discrete uniform is the categorical distribution with every probability equal to $\\frac{1}{n}$' },
      { from: 'du', to: 'cu', kind: 'limit', label: 'finer grid', text: 'as the equally likely values get closer together, the discrete uniform turns into the continuous uniform' },
      { from: 'du', to: 'norm', kind: 'limit', label: 'sum of many', text: 'the total of many independent draws approaches the normal; the total of $n$ dice has mean $3.5n$ and variance $\\frac{35n}{12}$' },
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
      { skill: "Find a discrete uniform probability", href: "/probability/distributions/methods/discrete-uniform-probability", desc: "Equally likely whole numbers from $a$ to $b$: count the values in the event and divide by $b - a + 1$.", level: "composite", here: "#4" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find a continuous uniform probability", href: "/probability/distributions/methods/continuous-uniform-probability", desc: "Equally likely anywhere on $[a, b]$: the probability of an interval is its length over $b - a$, after clipping to the support.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/discrete/uniform')

  const keyWords = [
    'discrete uniform distribution',
    'discrete uniform distribution formula',
    'equal probability distribution',
    'discrete uniform PMF',
    'discrete uniform CDF',
    'uniform distribution mean',
    'uniform distribution variance',
    'discrete uniform calculator',
    'discrete probability distribution',
    'fair dice probability',
    'equally likely outcomes',
    'random integer selection',
    'discrete uniform examples',
    'uniform distribution parameters'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // obj16 — summary capstone: Discrete Uniform at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a (min), b (max); n = b − a + 1 values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a and b are integers with a ≤ b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{a, a + 1, ..., b}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite, equally spaced integers</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = k) = 1 / (b − a + 1) = 1 / n for every k in the support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every value carries the same probability mass</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = (⌊x⌋ − a + 1) / (b − a + 1) on [a, b]; 0 below a; 1 above b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step function jumping by 1 / n at each integer</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = (a + b) / 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">midpoint of the range; not always an attainable value</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = ((b − a + 1)² − 1) / 12 = (n² − 1) / 12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grows quadratically with the range width</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every value is a mode; median = (a + b)/2 (interval when n is even)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribution is fully symmetric and flat</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">fair six-sided die: a = 1, b = 6, n = 6</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 3.5, Var(X) = 35/12 ≈ 2.92, σ ≈ 1.71</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // Discrete Uniform distribution") — template G, exclusion. Running
    // instance: one roll of a fair die, among five candidate experiments. Old
    // obj1 text is kept in sectionsContent.obj1, unused; its paragraphs, fact
    // aside, example box, both link chips, the duDice demo frame with its line
    // and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciCandTable = ciTableOpen(['experiment', 'possible values']) +
      ciRow(['roll one fair die', '1 to 6']) +
      ciRow(['roll two fair dice, add them', '2 to 12'], { shade: true }) +
      ciRow(['roll a die loaded toward 6', '1 to 6']) +
      ciRow(['draw a card from a shuffled deck, read its rank', '1 (ace) to 13 (king)'], { shade: true }) +
      ciRow(['flip three fair coins, count heads', '0 to 3'], { last: true }) +
      '</tbody></table>'
    const ciSortTable = ciTableOpen(['experiment', 'probabilities', 'all equal?']) +
      ciRow(['one fair die', '1/6 each', 'yes'], { color: '#2563EB', cols: [2] }) +
      ciRow(['sum of two dice', '1/36 for 2, up to 6/36 for 7', 'no'], { shade: true }) +
      ciRow(['loaded die', '6 more likely than the rest', 'no']) +
      ciRow(['card rank', '4/52 = 1/13 each', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
      ciRow(['heads in three flips', '1/8, 3/8, 3/8, 1/8', 'no'], { last: true }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Discrete Uniform Distribution](!/probability/definitions#uniform_distribution_discrete) — equal probability across a finite set of values
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — the underlying assumption of the discrete uniform
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = (a+b)/2$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = (n^2-1)/12$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind Discrete Uniform distribution`,
      content:`
      The discrete uniform distribution represents situations where a random experiment produces outcomes from a finite set, and every outcome is equally likely. There is no preference, weighting, or bias toward any value in the set. The defining feature is not randomness alone, but symmetry: the mechanism that generates outcomes treats all possibilities identically.

This distribution is appropriate when the experiment consists of one selection from a known finite collection and there is no additional structure such as repeated trials, success–failure outcomes, or [dependence](!/probability/independence) between selections. Once the range of possible values is fixed, the distribution is fully determined. There are no hidden dynamics — probability is spread evenly across the entire support.

Due to this simplicity, the discrete uniform distribution often serves as a baseline model. More complex [discrete distributions](!/probability/distributions/discrete) can frequently be understood as deviations from uniformity caused by repetition, conditioning, or structural constraints.


Two dice show the effect of repetition. Each die on its own is uniform on $1$ to $6$, but their total runs from $2$ to $12$ and crowds toward the middle, because a total of $7$ can be made in six ways and a total of $2$ in only one. A natural question is whether some other weighting of the faces could bring the totals back to equal footing.

      `,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Rolling a [fair six-sided die](!/probability/models/dice-roll) once. The possible outcomes are $\\{1,2,3,4,5,6\\}$, and each value has the same probability. No outcome is favored over another by the mechanism of the experiment.]@
      `,
  
  
    },
    obj2:{
      title:`Parameters`,
      content:`
  $a$  : the smallest integer in the range  
  
  $b$  : the largest integer in the range

The uniform discrete distribution assigns equal probability to each integer between $a$ and $b$, inclusive. 

The values must be distinct and finite in number; in the usual integer case, as here, they are also equally spaced. 

The parameters define the range — once $a$ and $b$ are set, every integer in that closed interval has probability $\\frac{1}{b - a + 1}$.

This distribution is used when there's no reason to favor any outcome over another — every value is equally likely by design.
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
      The **probability mass function (PMF)** of a **discrete uniform distribution** is given by:

@academic[formula_callout:Discrete Uniform PMF
$$P(X = x) = \\frac{1}{b - a + 1} = \\frac{1}{n}, \\quad x \\in \\{x_1, x_2, \\dots, x_n\\}$$
/probability/formulas#discrete_uniform_pmf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where :
$a$ = lower bound (integer)
$b$ = upper bound (integer)
$n=b−a+1$ is total number of possible values 

### Intuition Behind the Formula

**Uniformity**: The term "uniform" implies that each outcome is equally likely. That is, no single value of the random variable is preferred over another. This is the key feature of a uniform distribution.

**Support (Range of the Random Variable)**:
  * The random variable $X$ can take on $n = b - a + 1$ distinct values: $x_1, x_2, \\ldots, x_n$.
  * These values could be consecutive integers (like $1, 2, 3, \\ldots, n$) or, more generally, any set of $n$ distinct values (the formulas on this page use the consecutive integers $a, a+1, \\ldots, b$).
  * The **range** or **support** is thus a finite, countable set.

**Logic Behind the Formula**:
 
 The total probability must sum to 1:
  
  $\\sum_{i=1}^n P(X = x_i) = 1$
  
Since all probabilities are equal:
  
  $n \\cdot \\frac{1}{n} = (b - a + 1) \\cdot \\frac{1}{b - a + 1} = 1$
  
  This makes the individual probability of each outcome $\\frac{1}{n} = \\frac{1}{b - a + 1}$.

@academic[pitfall,aside:true,width:35%:Forgetting to count both ends
Counting the integers from $10$ to $20$ as $20 - 10 = 10$ gives each value $\\frac{1}{10}$, and the $11$ probabilities add up to $1.1$. Both bounds are values: $n = 20 - 10 + 1 = 11$, so $P(X = x) = \\frac{1}{11}$.
[Read more](!#pitfall-forgetting-to-count-both-ends)]@

In practice the formula is used by counting. The bounds $a$ and $b$ are read off the problem, the values from $a$ to $b$ are counted, and that count becomes the denominator shared by every outcome. On a standard die the count is plain to see; on a range such as the integers from $10$ to $20$, it has to be worked out from the bounds.


      `,
      before:``,
      after:``,
      link:'',
  
    },
   
obj5:{
  title:`Cumulative Distribution Function (CDF)`,
  content:`
The [cumulative distribution function (CDF)](!/probability/cdf) of a **discrete uniform distribution** is given by:

@academic[formula_callout:Discrete Uniform CDF
$$F_X(x) = P(X \\leq x) = \\begin{cases} 0, & x < a \\\\ \\frac{\\lfloor x \\rfloor - a + 1}{b - a + 1}, & a \\leq x \\leq b \\\\ 1, & x > b \\end{cases}$$
/probability/formulas#discrete_uniform_cdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$a$ = lower bound (integer)
$b$ = upper bound (integer)
$\\lfloor x \\rfloor$ = floor function (largest integer less than or equal to $x$)

### Intuition Behind the Formula

**Definition**: The [CDF](!/probability/cdf) gives the probability that the random variable $X$ takes on a value less than or equal to $x$.

**Three Regions**:

1. **Before the range** ($x < a$): No outcomes are possible below $a$, so $F_X(x) = 0$.

2. **Within the range** ($a \\leq x \\leq b$): The CDF counts how many integer values from $a$ to $\\lfloor x \\rfloor$ are included, divided by the total number of outcomes $(b - a + 1)$.
   * Number of outcomes up to $\\lfloor x \\rfloor$: $\\lfloor x \\rfloor - a + 1$
   * Total outcomes: $b - a + 1$
   * Therefore: $F_X(x) = \\frac{\\lfloor x \\rfloor - a + 1}{b - a + 1}$

3. **After the range** ($x > b$): All outcomes have occurred, so $F_X(x) = 1$.

**Step Function Behavior**: Since $X$ only takes integer values, the CDF remains constant between integers and jumps by $\\frac{1}{b - a + 1}$ at each integer point.

@academic[pitfall,aside:true,width:35%:Treating at least as more than
For a fair die, writing $P(X \\geq 3) = 1 - F_X(3) = 1 - \\frac{3}{6} = \\frac{1}{2}$ drops the face $3$ itself. At least $3$ means $3, 4, 5, 6$, so $P(X \\geq 3) = 1 - F_X(2) = 1 - \\frac{2}{6} = \\frac{2}{3}$.
[Read more](!#pitfall-treating-at-least-as-more-than)]@

Questions about a range of outcomes are answered from this staircase. A roll below $4$, a draw of at least $15$, a number of at most $8$: each picks out a block of consecutive values, and its probability is read from the CDF, directly or through the complement. Because every jump has the same height, each value that lands inside or outside the block changes the answer by exactly $\\frac{1}{b - a + 1}$.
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

For the **discrete uniform distribution**, we apply this general formula to the specific probability mass function of this distribution.

### Formula`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$a$ = minimum value (lower bound)
$b$ = maximum value (upper bound)

### Derivation and Intuition

Starting from the general definition and substituting the PMF $P(X = x) = \\frac{1}{b - a + 1}$ for each $x \\in \\{a, a+1, \\ldots, b\\}$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\sum_{x=a}^{b} x \\cdot \\frac{1}{b - a + 1} = \\frac{1}{b - a + 1} \\sum_{x=a}^{b} x$$]@

The sum of integers from $a$ to $b$ is:

@academic[formula_callout:Expected Value (Mean)
$$\\sum_{x=a}^{b} x = \\frac{(b - a + 1)(a + b)}{2}$$]@

Substituting back:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{1}{b - a + 1} \\cdot \\frac{(b - a + 1)(a + b)}{2} = \\frac{a + b}{2}$$]@
`,
  afterProof: `The result $E[X] = \\frac{a + b}{2}$ captures the symmetry of the uniform distribution: the expected value is simply the midpoint between the minimum and maximum values. Since all outcomes are equally likely, the average naturally falls at the center of the range.

### Example

Consider rolling a fair six-sided die, where $a = 1$ and $b = 6$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{1 + 6}{2} = 3.5$$]@

The expected value is 3.5, which is the arithmetic mean of all possible outcomes $\\{1, 2, 3, 4, 5, 6\\}$. Note that the expected value need not be a possible outcome of the random variable.


The formula also works in reverse. When the values are numbered $1$ to $N$ and $N$ itself is unknown, every observed value is a draw from that range, and the largest values seen, together with how many were seen, show how far the range must reach. Serial numbers stamped on manufactured items form exactly such a range.

To compute the expected value of a discrete uniform distribution for your own parameters, step by step, use the [discrete uniform expected value calculator](!/probability/calculators/expected-value/discrete-uniform).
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

For the **discrete uniform distribution**, we apply this formula to derive the variance.

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$a$ = minimum value (lower bound)
$b$ = maximum value (upper bound)

### Derivation and Intuition

Starting with the shortcut formula, we need to calculate $\\mathbb{E}[X^2]$.

We know from the expected value section that $\\mu = \\frac{a + b}{2}$.

For $\\mathbb{E}[X^2]$, using the PMF $P(X = x) = \\frac{1}{b - a + 1}$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\sum_{x=a}^{b} x^2 \\cdot \\frac{1}{b - a + 1} = \\frac{1}{b - a + 1} \\sum_{x=a}^{b} x^2$$]@

Using the formula for sum of squares: $\\sum_{x=a}^{b} x^2 = \\frac{(b - a + 1)(2b^2 + 2ab + 2a^2 - a + b)}{6}$

After algebraic manipulation:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2 = \\frac{(b - a + 1)^2 - 1}{12}$$]@
`,
  afterProof: `The result shows that variance depends on the range width $(b - a + 1)$ squared. A wider range of equally likely values produces higher variance. The formula is symmetric and increases quadratically with the spread between $a$ and $b$.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{\\mathrm{Var}(X)} = \\sqrt{\\frac{(b - a + 1)^2 - 1}{12}}$$]@

### Example

For a fair six-sided die where $a = 1$ and $b = 6$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{(6 - 1 + 1)^2 - 1}{12} = \\frac{36 - 1}{12} = \\frac{35}{12} \\approx 2.917$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\sqrt{\\frac{35}{12}} \\approx 1.708$$]@

@academic[pitfall,aside:true,width:35%:Using the continuous variance formula
Borrowing $\\frac{(b - a)^2}{12}$ from the continuous uniform gives the die $\\frac{(6 - 1)^2}{12} = \\frac{25}{12} \\approx 2.083$. The discrete formula counts the values: $\\frac{6^2 - 1}{12} = \\frac{35}{12} \\approx 2.917$.
[Read more](!#pitfall-using-the-continuous-variance-formula)]@

The variance of approximately 2.917 indicates moderate spread around the mean of 3.5, with outcomes ranging from 1 to 6.
  `,
  before: ``,
  after: ``,
  link: '',
},   

obj8: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value of $k$ with the highest probability—the peak of the [PMF](!/probability/probability-function/pmf).

For the discrete uniform distribution, all values have equal probability, so:

@academic[fact,id:discrete-uniform-every-value-mode:Every value is a mode
Every distribution seems to have one most likely value. The mode is the most likely value. When all values have the same probability $\\frac{1}{n}$, there is no single peak, and each of them is a mode.
---
builton: Mode | /probability/definitions#mode
summary: All values are equally likely, so all are modes.]@

The distribution is multimodal with $b - a + 1$ modes.

**Intuition:** Since the discrete uniform distribution assigns equal probability $\\frac{1}{b-a+1}$ to each value, no single outcome is more likely than any other. This reflects complete uncertainty within the specified range—all outcomes are equally probable.

@academic[example:Example
 For $a = 1$, $b = 6$ (rolling a fair die):

Modes = 1, 2, 3, 4, 5, 6 (all equally likely with probability $\\frac{1}{6}$)]@

@academic[example:Example
For $a = 0$, $b = 4$:

Modes = 0, 1, 2, 3, 4 (all equally likely with probability $\\frac{1}{5}$)]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

For the discrete uniform distribution:

**If** $b - a + 1$ **is odd:**
Median = $\\frac{a + b}{2}$ (the middle value)

**If** $b - a + 1$ **is even:**
Any value between $\\frac{a + b - 1}{2}$ and $\\frac{a + b + 1}{2}$ can be considered the median

**Properties of the median:**
• The median equals the [expected value](!/probability/expected-value) $\\frac{a + b}{2}$ when the range has an odd number of values
• For symmetric distributions, median = mean; when there is a single peak, the mode equals them too
• The median represents the center of the distribution

@academic[example:Example
For $a = 1$, $b = 6$:
Mean = $\\frac{1 + 6}{2} = 3.5$

Median = 3.5 (between 3 and 4)]@

@academic[example:Example
 For $a = 1$, $b = 5$:
Mean = $\\frac{1 + 5}{2} = 3$

Median = 3 (the exact middle value)]@

Unlike [continuous distributions](!/probability/distributions/continuous) where finding the median requires integration, for [discrete](!/probability/distributions/discrete) distributions, the median is found by identifying the middle value(s) when outcomes are equally spaced and equally probable.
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
Suppose you roll a fair six-sided die. The possible outcomes are $\\{1, 2, 3, 4, 5, 6\\}$, and the probability of each face is:

$P(X = x) = \\frac{1}{6} = \\frac{1}{6 - 1 + 1}, \\quad x = 1, 2, 3, 4, 5, 6$

Each face has an equal and independent chance of appearing.
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`Interactive Calculator`,
      content:`
      This interactive calculator computes probabilities for the discrete uniform distribution, where every value in a range has equal probability of occurring. Enter your minimum value ($a$) and maximum value ($b$) to model scenarios like fair dice rolls, random number selection, or lottery draws. The calculator shows you the equal probability for each value and lets you compute cumulative probabilities for any range within your specified bounds.
      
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
The discrete uniform distribution has no trials and no rate, only a list of equally likely values, so its relatives are few. They come from making the list finer, cutting it down to two values, dropping the equal chances, or adding several draws together.

### Continuous uniform: a finer and finer grid

Place $n$ equally likely values at $\\frac{1}{n}, \\frac{2}{n}, \\ldots, 1$. The chance of landing at or below a point $x$ between $0$ and $1$ is the number of grid values up to $x$, divided by $n$:

@academic[formula_callout:Related Distributions
$$P(X_n \\leq x) = \\frac{\\lfloor nx \\rfloor}{n} \\to x \\quad \\text{as } n \\to \\infty$$]@

and $F(x) = x$ is the CDF of the [continuous uniform](!/probability/distributions/continuous/uniform) distribution on $(0, 1)$. The variance follows along: $\\frac{n^2 - 1}{12n^2}$ approaches $\\frac{1}{12}$. The link also runs back, and computers use it to roll dice: if $U$ is a continuous uniform value on $(0, 1)$, then $\\lfloor 6U \\rfloor + 1$ is uniform on $1$ to $6$.

### Bernoulli: two values

On the two values $0$ and $1$ the discrete uniform is the [Bernoulli](!/probability/distributions/discrete#bernoulli) distribution with $p = \\frac{1}{2}$, a fair coin. The formulas agree: the mean $\\frac{0 + 1}{2} = \\frac{1}{2}$ is $p$, and the variance $\\frac{2^2 - 1}{12} = \\frac{1}{4}$ is $p(1 - p)$.

### Categorical: unequal chances

A categorical distribution gives each of $n$ values its own probability $p_1, p_2, \\ldots, p_n$, with the probabilities adding up to $1$. The discrete uniform is the case where every $p_i$ equals $\\frac{1}{n}$. A loaded die is categorical but not uniform: the same six values, with different chances.

### Sums of draws: a triangle, then a bell

A sum of uniform draws is not uniform. The total $S$ of two dice runs from $2$ to $12$ with probabilities that rise to a peak at $7$ and fall back:

@academic[formula_callout:Related Distributions
$$P(S = s) = \\frac{6 - |s - 7|}{36}, \\quad s = 2, 3, \\ldots, 12$$]@

As more dice are added the triangle rounds into a bell, and the total approaches the [normal](!/probability/distributions/continuous/normal) distribution by the [central limit theorem](!/probability/central-limit-theorem). The total of $n$ dice has mean $3.5n$ and variance $\\frac{35n}{12}$.

Of these, the continuous uniform link is the one met most often: the two distributions share a name and a midpoint mean, and differ in whether values are counted or measured.
`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    notation:{

      title:`Discrete Uniform Notation`,
      lead:`This is the one distribution whose name is genuinely ambiguous: $U(a, b)$ names this family and [its continuous namesake](!/probability/distributions/continuous/uniform#2) equally, and the two behave differently. The marks below are the disambiguators — the letters that resolve the name, the counted denominator, and the support that gives the game away. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); set braces from [set notation](!/set-theory/basics#2); $E[X]$ and $\\operatorname{Var}(X)$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'name-collision',
          tex:`$X \\sim \\operatorname{DU}(a, b)$`,
          read:`discrete uniform on the integers from a to b`,
          means:`The unambiguous spellings put the word in the name: $\\operatorname{DU}$, $\\operatorname{DiscreteUniform}$, sometimes $\\operatorname{Unif}$ qualified in prose. Bare $U(a, b)$ is the problem — it names this family and the [continuous uniform](!/probability/distributions/continuous/uniform#2) with equal authority, and nothing inside the parentheses distinguishes them.`,
          cases:`Two tells resolve it without asking the author: integer-looking bounds and a **pmf** mean discrete, real bounds with a **density** mean continuous; and the standard instance is written $\\operatorname{DU}(1, n)$ — the fair die, the random draw from a numbered list.`,
          confusedWith:`Its continuous namesake, in both directions. The same $U(3, 7)$ can mean five equally likely integers or an interval of infinitely many points — the first assigns each outcome probability $1/5$, the second assigns every single point probability zero.`,
        },
        {
          id:'counted-denominator',
          tex:`$P(X{=}k) = \\dfrac{1}{b - a + 1}$`,
          read:`one over the number of values — bounds included`,
          means:`The denominator counts outcomes rather than measuring width, and the $+1$ is why: the integers from $a$ to $b$ inclusive number $b - a + 1$, not $b - a$. That single term is the whole notational difference from the [continuous uniform's](!/probability/distributions/continuous/uniform#2) $1/(b-a)$.`,
          cases:`On the standard $\\operatorname{DU}(1, n)$ the count collapses to the familiar $1/n$ — the form most texts introduce first, and the reason the $+1$ often goes unnoticed until the lower bound stops being one.`,
          confusedWith:`The interval width. Writing $1/(b-a)$ here is the fencepost error in probabilistic dress: on $\\operatorname{DU}(1, 6)$ it hands each face $1/5$, and the six probabilities sum to $1.2$.`,
        },
        {
          id:'integer-support',
          tex:`$k = a,\\ a{+}1,\\ \\ldots,\\ b$`,
          read:`the support is a list of integers, endpoints included`,
          means:`A stepped list, not an interval: the support is $\\{a, a+1, \\ldots, b\\}$ — spelled with [set braces](!/set-theory/basics#2) where the continuous family writes $[a, b]$. Braces against brackets is the fastest discrete/continuous tell on the page.`,
          cases:`It joins the family's support-style census as its fifth member — beside the [binomial's](!/probability/distributions/discrete/binomial#15) closed list, the [Poisson's](!/probability/distributions/discrete/poisson#15) open ellipsis, the [hypergeometric's](!/probability/distributions/discrete/hypergeometric#15) clamps and the [negative binomial's](!/probability/distributions/discrete/negative-binomial#15) shifted list: here, a finite run with both ends named.`,
          confusedWith:`The real interval $[a, b]$. The bracket form admits every real number between the bounds; this family admits only the integers among them, and the notation is the only place that distinction is recorded.`,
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
  
      title:`Discrete Uniform at a Glance`,
      content:`This summary gathers the discrete uniform distribution on one card of eight rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the smallest and the largest value, how many values lie between them, and the whole numbers that make up the support. Then come the equal probability of every value, the running total that climbs in equal steps, the mean at the midpoint, the variance, and the mode and median. The last row works through a fair six-sided die.`,
      formulaSheetAfter: `Nearly every formula on the card starts from one count, the number of values from the smallest to the largest, which is one more than their difference. Getting that count right first keeps the probability, the running total and the variance right with it.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj17:{
      title:`Common Pitfalls`,
      content:`Three mistakes account for most wrong answers in discrete uniform problems. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip miscounts the values from $a$ to $b$. There are $b - a + 1$ of them, at least $k$ includes $k$ itself, and the variance is $\\frac{n^2 - 1}{12}$, not the continuous $\\frac{(b - a)^2}{12}$. Counting the values directly, or computing the variance from the definition, catches each slip.`,
      link:'',
    },
     links:{
      decide:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Learn More About Distinguishing Discrete Distributions](!/probability/distributions/discrete#decide) →@
        `,
        example:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Discrete Uniform Distribution](!/probability/distributions/discrete/uniform#11) →@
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
  title: "Discrete Uniform Distribution: Equal-Chance Selection",
  content: `
  The probabilistic experiment behind the discrete uniform distribution is one where a single outcome is selected from a finite set of possibilities, and every outcome is equally likely. There is no notion of success or failure, repetition, or accumulation — only a fair selection from a fixed range. Rolling a fair die or randomly choosing an integer from a known interval are typical examples. The defining feature of this experiment is the absence of bias: no outcome is favored over another.
  `
}

const discreteUniformExplanations = {
  "How to use": "1. Select probability type: 'All values' for full distribution, or choose a specific query\n2. Enter a (minimum value) - lowest possible value (integer)\n3. Enter b (maximum value) - highest possible value (integer, must be greater than a)\n4. For specific queries, enter x (target value) - the specific value you want to query\n5. Click Calculate to see probabilities and distribution",
  
  "Parameters": "• a (minimum): Lowest value in the range (integer)\n• b (maximum): Highest value in the range (integer, b > a)\n• x (target value): Specific value to query (must be between a and b)\n• n (count): Total number of possible values = b - a + 1",
  
  "Query types": "• P(X = x): Probability of getting exactly value x (always 1/n)\n• P(X < x): Probability of getting value less than x\n• P(X ≤ x): Probability of getting value less than or equal to x\n• P(X > x): Probability of getting value greater than x\n• P(X ≥ x): Probability of getting value greater than or equal to x",
  
  "Examples": "Fair die: Enter a=1, b=6 to model standard die. Select P(X=4) and enter x=4 to find probability of rolling a 4 (result: 1/6).\n\nRandom selection: Choosing from items numbered 10 to 20, enter a=10, b=20. Select 'All values' to see each number has equal 1/11 probability.\n\nLottery ticket: Numbers 1-50, enter a=1, b=50. Select P(X≤25) and enter x=25 to find probability of number 25 or less (result: 0.5).",
  
  "Interpretation": "• Mean (μ = (a+b)/2): Average value, exactly in the middle of range\n• Variance (σ² = (n²-1)/12): Spread of values\n• Probability (1/n): Each value has exactly equal probability\n• Chart: All bars have equal height - uniform distribution"
};

  // FAQ pass: all five originals named their own h2 — the experiment, the
  // PMF, Expected Value (Mean), and Applications. "Why are outcomes equally
  // likely" is definitional and answered by the experiment section itself.
  // Replaced with the notation section's three traps: the off-by-one
  // denominator, the U(a, b) name collision, and the support-line tell.
  // Three, not padded — the mean and variance both have their own headings.
  // FAQ pass 2026-10-31: kept the three notation questions. Added the German
  // tank problem (fact box under Expected Value), loaded dice and a flat sum
  // (fact box in the experiment section; the dice-roll page asks only about
  // fair dice), and values that are not consecutive integers (one line in
  // the PMF section's support list).
  const faqQuestions = {
    obj1: {
      question: "Why is the denominator b − a + 1 and not b − a?",
      answer: "Because it counts outcomes, not width. The integers from a to b inclusive number b − a + 1 — six faces from 1 to 6, not five. Writing 1/(b − a) is the fencepost error in probabilistic dress: on DU(1, 6) it hands each face 1/5 and the six probabilities sum to 1.2. The slip hides on DU(1, n), where the count collapses to 1/n.",
      sectionId: "4"
    },
    obj2: {
      question: "Does U(a, b) mean the discrete or continuous uniform?",
      answer: "Bare U(a, b) names both with equal authority, and nothing in the parentheses distinguishes them. U(3, 7) can mean five equally likely integers, each with probability 1/5, or an interval of infinitely many points, each with probability 0. Two tells resolve it: a pmf and integer bounds mean discrete; a density and real bounds mean [continuous](!/probability/distributions/continuous/uniform#2).",
      sectionId: "15"
    },
    obj3: {
      question: "What does the support line tell you about a distribution?",
      answer: "Often the family, before the formula does. Braces {a, a+1, …, b} mean a stepped integer run; brackets [a, b] mean a real interval. Among the discrete families the shapes differ too: a closed list for the binomial, an open ellipsis for the Poisson, computed clamps for the hypergeometric, a shifted list for the negative binomial.",
      sectionId: "15"
    },
    obj4: {
      question: "What is the German tank problem?",
      answer: "It is estimating the top of a discrete uniform range from a few draws. In World War II, Allied statisticians treated captured serial numbers as draws from $1$ to $N$ and estimated $N$ from the largest number seen, $m$, and how many were seen, $k$; the usual modern estimate is $m + \\frac{m}{k} - 1$. For tanks built in August 1942 they got 327, against intelligence reports of 1,550; German records later showed 342.",
      sectionId: "6"
    },
    obj5: {
      question: "Can loaded dice make the sum of two dice uniform?",
      answer: "No, whatever the weights. Every total from $2$ to $12$ would need probability $\\frac{1}{11}$, so $p_1 q_1 = p_6 q_6 = \\frac{1}{11}$, where $p_i$ and $q_i$ are the face probabilities of the two dice. But a total of $7$ includes the rolls (1, 6) and (6, 1), and $p_1 q_6 + p_6 q_1 \\geq 2\\sqrt{p_1 q_1 \\, p_6 q_6} = \\frac{2}{11}$, already twice the share it is allowed.",
      sectionId: "1"
    },
    obj6: {
      question: "Do the values of a discrete uniform have to be consecutive integers?",
      answer: "No, any $n$ distinct values can share probability $\\frac{1}{n}$ each, such as a die whose faces read 2, 3, 5, 7, 11, 13. The family $\\operatorname{DU}(a, b)$ and its formulas, though, assume the consecutive integers from $a$ to $b$. For equally spaced values with step $h$ the mean is still the midpoint and the variance becomes $h^2 \\cdot \\frac{n^2 - 1}{12}$; for an irregular set, compute both from the definition.",
      sectionId: "4"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Discrete Uniform Distribution",
      "description": "Learn the discrete uniform distribution where all outcomes are equally likely. Understand PMF, CDF, mean (a+b)/2, variance formula, and fair dice examples.",
      "url": "https://www.learnmathclass.com/probability/distributions/discrete/uniform",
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
        "name": "Discrete Uniform Distribution"
      },
      "teaches": [
        "How discrete uniform distribution models equally likely outcomes",
        "The probability mass function with equal probabilities 1/n",
        "Calculating mean as the midpoint (a+b)/2",
        "Variance formula depending on range width",
        "Why all values are modes in uniform distributions",
        "Real-world applications like fair dice and random selection"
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
          "name": "Discrete Uniform Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/discrete/uniform"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const duPx = (k, w) => k / w * 388;
  const duSumP = (s) => (6 - Math.abs(s - 7)) / 36;
  const duDiceBars = [].concat(
    [1, 2, 3, 4, 5, 6].map((k) => ({ from: 0, to: 1 / 6, color: 'f', dx: duPx(k, 13) - 4 })),
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => ({ from: 0, to: duSumP(s), color: 'r', dx: duPx(s, 13) + 4 })));
  const duWidthBars = [].concat(
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ from: 0, to: 1 / 9, color: 'f', dx: duPx(k, 10.5) - 4 })),
    [4, 5, 6].map((k) => ({ from: 0, to: 1 / 3, color: 'r', dx: duPx(k, 10.5) + 4 })));
  const base = { kind: 'pieces', pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }] };
  const fpDuDice = { ...base, svgTitle: 'One fair die: six equal bars of 1/6. The sum of two dice: a triangle from 2 to 12, peaked at 7', xRange: [-0.5, 12.5], yRange: [0, 0.24], xLetter: 'x', yBars: duDiceBars,
    notes: [{ x: 7.6, y: 0.225, text: 'blue: one die, 1/6 each', pos: 'e', color: 'f' }, { x: 7.6, y: 0.205, text: 'amber: sum of two dice', pos: 'e', color: 'r' }, { x: 7.6, y: 0.185, text: '7 has 6 of 36 ways', pos: 'e' }],
    caption: 'One die is uniform; adding two dice is not' };
  const fpDuWidth = { ...base, svgTitle: 'Two discrete uniforms centred at 5: three values with variance 2/3, nine values with variance 20/3', xRange: [-0.5, 10], yRange: [0, 0.4], xLetter: 'x', yBars: duWidthBars,
    notes: [{ x: 6.6, y: 0.37, text: 'amber: n = 3, Var ≈ 0.67', pos: 'e', color: 'r' }, { x: 6.6, y: 0.34, text: 'blue: n = 9, Var ≈ 6.67', pos: 'e', color: 'f' }, { x: 6.6, y: 0.31, text: 'both: mean 5', pos: 'e' }],
    caption: '3 times as many values, 10 times the variance' };
  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: discretePmfDiagrams.discreteUniform,
      caption: 'Discrete uniform PMF, a = 1 to b = 6',
      text: 'Six bars of equal height 1/6 stand at the integers 1 to 6: every value in the range is equally likely and nothing lies outside it. The height is always 1 over the number of values, so widening the range lowers every bar. Change a and b and watch the bars redistribute on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_5_1: demoUnitFrame({
      svg: discreteCdfDiagrams.discreteUniform,
      caption: 'Discrete uniform CDF, a = 1 to b = 6',
      text: 'Because every bar has the same height the staircase climbs in equal steps of 1/6, reaching 1 at b. F(k) is the number of values up to k over the total number of values, a straight count. Compare the even steps with the uneven staircases of other families on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    duDice: demoUnitFrame({
      svg: renderFunctionPlotV4(fpDuDice),
      caption: 'Uniform as the baseline',
      text: 'Blue bars: one roll of a fair die, six values of probability 1/6 each, the discrete uniform on 1 to 6. Amber bars: the sum of two dice. Every one of the 36 ordered pairs is still equally likely, but the sums are not: 7 can be made in 6 ways and 2 or 12 in only one. Repeating the experiment and adding turns the flat profile into a triangle.',
    }),
    duWidth: demoUnitFrame({
      svg: renderFunctionPlotV4(fpDuWidth),
      caption: 'Variance against the number of values',
      text: 'Two discrete uniforms, both centred at 5. Amber: the values 4, 5, 6, each with probability 1/3, variance (3&#178; &#8722; 1)/12 &#8776; 0.67. Blue: the values 1 to 9, each with probability 1/9, variance (9&#178; &#8722; 1)/12 &#8776; 6.67. Three times as many values give ten times the variance, because the formula grows with n&#178;.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj17 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'forgetting-to-count-both-ends', name: `Forgetting to count both ends`, errorAt: 0,
        what: `The number of values is taken as the distance $b - a$ between the bounds, so one of the two endpoints is left out of the count.`,
        wrong: [`For the integers from $10$ to $20$,
$$n = 20 - 10 = 10, \\qquad P(X = x) = \\frac{1}{10}$$`],
        right: [`Both $10$ and $20$ are possible values, so the count is one more than the distance.`, `$$n = 20 - 10 + 1 = 11,$$
$$P(X = x) = \\frac{1}{11}$$`],
        why: `Subtracting the bounds measures the length of the range, and on the standard die starting at $1$ the slip is hidden, because the count $6$ is also the upper bound. Once the lower bound is not $1$, length and count differ by one.`,
        check: `The probabilities must add up to $1$. With the wrong count, the $11$ values each get $\\frac{1}{10}$, and $11 \\times \\frac{1}{10} = 1.1$. With the right count, $11 \\times \\frac{1}{11} = 1$.` },
      { id: 'treating-at-least-as-more-than', name: `Treating at least as more than`, errorAt: 0,
        what: `The question asks for at least $k$, and the complement is taken at $k$ instead of at $k - 1$, so the value $k$ itself is left out.`,
        wrong: [`For a fair die,
$$P(X \\geq 3) = 1 - F_X(3) = 1 - \\frac{3}{6} = \\frac{1}{2}$$`],
        right: [`At least $3$ means $3$, $4$, $5$ or $6$, so the complement is at most $2$.`, `$$P(X \\geq 3) = 1 - F_X(2) = 1 - \\frac{2}{6}$$
$$= \\frac{2}{3}$$`],
        why: `The rules for "more than" and "at least" differ by a single value, and for continuous variables the difference between $>$ and $\\geq$ never matters, so the habit of ignoring it carries over.`,
        check: `Count the values in the event and divide by $n$. The faces $3, 4, 5, 6$ are four of six, so the answer is $\\frac{4}{6} = \\frac{2}{3}$.` },
      { id: 'using-the-continuous-variance-formula', name: `Using the continuous variance formula`, errorAt: 0,
        what: `The variance of the continuous uniform on $[a, b]$, $\\frac{(b - a)^2}{12}$, is used for the discrete uniform on $\\{a, a + 1, \\ldots, b\\}$.`,
        wrong: [`For a fair die,
$$\\mathrm{Var}(X) = \\frac{(6 - 1)^2}{12} = \\frac{25}{12} \\approx 2.083$$`],
        right: [`The discrete formula uses the number of values $n = b - a + 1 = 6$.`, `$$\\mathrm{Var}(X) = \\frac{n^2 - 1}{12} = \\frac{36 - 1}{12}$$
$$= \\frac{35}{12} \\approx 2.917$$`],
        why: `Both distributions are called uniform, both formulas have $12$ in the denominator, and the continuous one is shorter and easier to remember.`,
        check: `Compute the variance directly from the definition. The mean is $3.5$, and the squared distances of the six faces from it are $6.25, 2.25, 0.25, 0.25, 2.25, 6.25$. Their average is $\\frac{17.5}{6} = \\frac{35}{12} \\approx 2.917$.` },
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
      { name: 'Parameters', formula: '$a$, the minimum, and $b$, the maximum; $n = b - a + 1$ values', note: '$a$ and $b$ are integers with $a \\leq b$',
        sub: 'The two endpoints that fix the distribution, as [the parameters section](!#2) explains.' },
      { name: 'Support', formula: '$\\{a, a + 1, \\ldots, b\\}$', note: 'finite, equally spaced integers',
        sub: 'Every whole number from $a$ to $b$, set out with [the PMF and its support](!#4).' },
      { name: 'PMF', formula: '$\\displaystyle P(X = x) = \\frac{1}{b - a + 1} = \\frac{1}{n}, \\quad x \\in \\{x_1, x_2, \\dots, x_n\\}$', note: 'every value carries the same probability mass',
        sub: 'The probability of each single value, from [the PMF section](!#4).' },
      { name: 'CDF', formula: '$\\displaystyle F_X(x) = P(X \\leq x) = \\begin{cases} 0, & x < a \\\\ \\frac{\\lfloor x \\rfloor - a + 1}{b - a + 1}, & a \\leq x \\leq b \\\\ 1, & x > b \\end{cases}$', note: 'a step function jumping by $1/n$ at each integer',
        sub: 'The probability of a value up to $x$, from [the CDF section](!#5).' },
      { name: 'Expected value', formula: '$\\displaystyle E[X] = \\frac{a + b}{2}$', note: 'the midpoint of the range; not always a value the variable can take',
        sub: 'The balance point of the values, derived in [the expected value section](!#6).' },
      { name: 'Variance', formula: '$\\displaystyle \\mathrm{Var}(X) = \\frac{(b - a + 1)^2 - 1}{12} = \\frac{n^2 - 1}{12}$', note: 'grows quadratically with the width of the range',
        sub: 'How widely the values spread around the midpoint, worked out in [variance and standard deviation](!#7).' },
      { name: 'Mode and median', formula: 'every value is a mode; $\\displaystyle \\text{Median} = \\frac{a + b}{2}$, an interval when $n$ is even', note: 'the distribution is fully symmetric and flat',
        sub: 'No value is more likely than another, and the middle sits at the midpoint, as [mode and median](!#8) shows.' },
      { name: 'Canonical example', formula: 'a fair six-sided die: $a = 1$, $b = 6$, $n = 6$', note: '$E[X] = 3.5$, $\\displaystyle \\mathrm{Var}(X) = \\frac{35}{12} \\approx 2.92$, $\\sigma \\approx 1.71$',
        sub: 'The fair die the page keeps returning to; [variance and standard deviation](!#7) finishes its numbers.' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the discrete uniform mean" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = \\frac{a + b}{2}$' },
    steps: [
      { math: '$E[X] = \\sum_{x=a}^{b} x \\cdot \\frac{1}{b - a + 1}$', tag: 'PMF', why: 'The general definition with $P(X = x) = \\frac{1}{b - a + 1}$' },
      { math: '$= \\frac{1}{b - a + 1} \\sum_{x=a}^{b} x$', tag: 'factor', why: 'Take out the constant' },
      { math: '$\\sum_{x=a}^{b} x = \\frac{(b - a + 1)(a + b)}{2}$', tag: 'key step', key: true, why: 'The sum of the integers from $a$ to $b$' },
      { math: '$E[X] = \\frac{1}{b - a + 1} \\cdot \\frac{(b - a + 1)(a + b)}{2}$', tag: 'substitute', why: 'Substituting back' },
      { math: '$= \\frac{a + b}{2}$', tag: 'cancel', why: 'The factor $b - a + 1$ cancels' },
    ],
    conclusion: { text: '$E[X] = \\frac{a + b}{2}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the discrete uniform variance" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = \\frac{(b - a + 1)^2 - 1}{12}$' },
    steps: [
      { math: '$\\mathbb{E}[X^2] = \\sum_{x=a}^{b} x^2 \\cdot \\frac{1}{b - a + 1}$', tag: 'PMF', why: 'Using the PMF $P(X = x) = \\frac{1}{b - a + 1}$' },
      { math: '$= \\frac{1}{b - a + 1} \\sum_{x=a}^{b} x^2$', tag: 'factor', why: 'Take out the constant' },
      { math: '$\\sum_{x=a}^{b} x^2 = \\frac{(b - a + 1)(2b^2 + 2ab + 2a^2 - a + b)}{6}$', tag: 'key step', key: true, why: 'The formula for the sum of squares' },
      { math: '$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$', tag: 'shortcut', why: 'The shortcut formula, with $\\mu = \\frac{a + b}{2}$ from the expected value section' },
      { math: '$= \\frac{(b - a + 1)^2 - 1}{12}$', tag: 'simplify', why: 'After algebraic manipulation' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = \\frac{(b - a + 1)^2 - 1}{12}$' },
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
         discreteUniformExplanations,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Discrete Uniform Distribution: Equal Probability Outcomes | Learn Math Class",
        description: "Learn the discrete uniform distribution where all outcomes are equally likely. Understand PMF, CDF, mean (a+b)/2, variance formula, and fair dice examples.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/discrete/uniform",
        name: "Discrete Uniform Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function DiscreteUniformDistributionPage({ pageTheorems,  proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  discreteUniformExplanations,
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
        lead: `Five experiments, each with a short list of whole-number results. In which of them is every result equally likely?`,
        content: [
          `All five produce a value from a known finite range, and several involve fair dice or coins, so it is tempting to say "all of them".`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Only two spread their probability evenly: the single fair die and the card rank.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `The loaded die fails on symmetry; the sum and the head count fail because they combine several picks.`,
        content: [
          `The loaded die is one pick, but its mechanism prefers one face. The sum of two dice and the number of heads are built from fair parts, yet some totals can be made in more ways than others — a total of 7 in six ways, a total of 2 in one. The card rank passes even though the deck has 52 cards, because every rank appears exactly four times.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: a single pick from a finite set, by a mechanism that treats every value alike.`,
        content: [
          `Think of a raffle drum full of identical tickets: nothing about a ticket makes it easier or harder to draw.`,
          `The discrete uniform distribution represents situations where a random experiment produces outcomes from a finite set, and every outcome is equally likely. There is no preference, weighting, or bias toward any value in the set. The defining feature is not randomness alone, but symmetry: the mechanism that generates outcomes treats all possibilities identically.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [discrete uniform distribution](!/probability/definitions#uniform_distribution_discrete) on the integers $a, a + 1, \\dots, b$ gives each of the $n = b - a + 1$ values the same probability: $P(X = k) = \\dfrac{1}{n}$.`,
        footer: `So one roll of a fair die is discrete uniform on $1$ to $6$, with $P(X = k) = \\frac{1}{6}$.`,
      },
      {
        id: 'kind',
        lead: `It is the simplest discrete distribution: fixed entirely by its range.`,
        content: [
          `This distribution is appropriate when the experiment consists of one selection from a known finite collection and there is no additional structure such as repeated trials, success–failure outcomes, or [dependence](!/probability/independence) between selections. Once the range of possible values is fixed, the distribution is fully determined. There are no hidden dynamics — probability is spread evenly across the entire support.`,
          sectionsContent.links.decide,
          sectionsContent.obj1.example,
          sectionsContent.links.example,
        ],
      },
      {
        id: 'caveat',
        lead: `The rejected experiments are not far away: they are built from uniform pieces.`,
        content: [
          `The 36 ordered pairs of two fair dice are themselves discrete uniform; only adding them up makes the totals uneven.`,
          `Due to this simplicity, the discrete uniform distribution often serves as a baseline model. More complex [discrete distributions](!/probability/distributions/discrete) can frequently be understood as deviations from uniformity caused by repetition, conditioning, or structural constraints.`,
          `Two dice show the effect of repetition. Each die on its own is uniform on $1$ to $6$, but their total runs from $2$ to $12$ and crowds toward the middle, because a total of $7$ can be made in six ways and a total of $2$ in only one. A natural question is whether some other weighting of the faces could bring the totals back to equal footing.`,
          <div key={'unit-duDice'} dangerouslySetInnerHTML={{ __html: demoUnits.duDice }} />,
          `Flat over single picks, uneven over their sums: one source of the other discrete shapes.`,
          `@academic[punchline:A discrete uniform is pure symmetry: once the range is fixed, nothing else is left to choose.]@`,
        ],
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
            current={'/probability/distributions/discrete/uniform'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
      <div key={'parameters-uniform'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
                {processContent(sectionsContent.obj2.content,)}
            </div>,
             
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
           <div key={'pmf-uniform'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
                      {processContent(sectionsContent.obj4.content)}
                  </div>,
          <div key={'uniform-pmf-visualization'} style={{transform:'scale(0.8)'}}>
         
          <DiscreteUniformDistribution/>
          </div>,        
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `The cumulative form is a regular staircase.`,
          `@academic[punchline:Every discrete uniform probability is one over a count, so the whole calculation rests on counting the values correctly.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a discrete uniform probability](!/probability/distributions/methods/discrete-uniform-probability) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
           <div key={'uniform-pmf-visualization'} style={{transform:'scale(0.8)'}}>
         
         
          <DiscreteUniformDistributionCDF/>
          </div>,     
                  <div key={'unit-u_5_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_1 }} />,
          `The mean is the midpoint of the range.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-discrete-uniform-mean'} id="discrete-uniform-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-discrete-uniform-mean-steps'}
            id="discrete-uniform-mean-steps"
            title="Deriving the discrete uniform mean"
            source="/probability/distributions/discrete/uniform"
            related={false}
            before={"The derivation of the mean above as a chain, each line with its reason."}
            after={"The gold step, the sum of the integers from $a$ to $b$, brings in the factor $b - a + 1$ that cancels the denominator of the PMF."}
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
          <Theorem key={'thm-discrete-uniform-variance'} id="discrete-uniform-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-discrete-uniform-variance-steps'}
            id="discrete-uniform-variance-steps"
            title="Deriving the discrete uniform variance"
            source="/probability/distributions/discrete/uniform"
            related={false}
            before={"The variance computation above as a chain, from $\\mathbb{E}[X^2]$ to the shortcut formula."}
            after={"The sum of squares is the gold step; after the simplification only the number of values $b - a + 1$ is left in the result."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj7.afterProof,
                  <div key={'unit-duWidth'} dangerouslySetInnerHTML={{ __html: demoUnits.duWidth }} />,
          `Moving the range left or right changes the mean but never the variance: only n = b − a + 1 counts.`,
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
                    <CalculatorInstructions key={'explanations'} explanations={discreteUniformExplanations}/>,
                    <div key={'calculator'} style={{marginBottom:'-250px'}}>
                    <DiscreteUniformCalculator />,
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
          <DiagramFrame
            key={'concept-map-discrete-uniform-related-distributions'}
            id="discrete-uniform-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/discrete/uniform"
            related={false}
          >
            <ConceptMap data={cm_discreteUniformRelated} variant="graph" />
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
            id="discrete-uniform-distribution-formula-summary"
            title="Discrete uniform distribution at a glance"
            source="/probability/distributions/discrete/uniform"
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
            id="discrete-uniform-pitfalls"
            title="Common pitfalls with the discrete uniform distribution"
            source="/probability/distributions/discrete/uniform"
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
        title:`Discrete Uniform Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Discrete Uniform Distribution</h1>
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
   {/* <ScrollUpButton/> */}
   </>
  )
}