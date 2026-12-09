


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import GenericTable from '@/app/components/generic-table/GenericTable'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'variance',
//     'variance formula',
//     'variance probability',
//     'variance random variable',
//     'variance calculation',
//     'standard deviation',
//     'variance properties',
//     'variance expected value',
//     'squared deviation',
//     'variance sum',
//     'variance covariance',
//     'variance independent variables',
//     'variance distribution',
//     'variance spread measure'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is variance in probability?",
//       answer: "Variance is a quantitative measure of how far, on average, outcomes of a random variable fall from the expected value (mean). It's calculated by taking each possible outcome, finding its distance from the mean, squaring that distance, and averaging all squared distances weighted by probability. High variance means outcomes tend to be far from the mean; low variance indicates outcomes cluster tightly around the mean."
//     },
//     obj2: {
//       question: "How do you calculate variance?",
//       answer: "Variance is calculated as Var(X) = E[(X - μ)²], the expected value of the squared deviation from the mean. A convenient alternative is the shortcut formula: Var(X) = E[X²] - μ². For discrete variables, use a sum: Σ(xᵢ - μ)² p(xᵢ). For continuous variables, use an integral: ∫(x - μ)² f(x) dx. Both express the same concept: averaging squared deviations weighted by probability."
//     },
//     obj3: {
//       question: "Why do we square deviations in variance?",
//       answer: "Squaring serves several purposes: First, it prevents cancellation—without squaring, positive and negative deviations would cancel out, always yielding zero. Second, it emphasizes larger deviations more than smaller ones, making variance sensitive to outliers. Third, it guarantees non-negativity—squared terms are always positive. Fourth, it leads to useful algebraic identities like the shortcut formula E[X²] - μ²."
//     },
//     obj4: {
//       question: "How does variance behave when adding random variables?",
//       answer: "For independent random variables X and Y, variances add: Var(X + Y) = Var(X) + Var(Y). This extends to any number of independent variables. When variables are not independent, an additional term appears: Var(X + Y) = Var(X) + Var(Y) + 2Cov(X,Y), where covariance measures how variables vary together. When independent, covariance is zero."
//     },
//     obj5: {
//       question: "What is the difference between variance and standard deviation?",
//       answer: "Variance and standard deviation measure the same concept—spread around the mean—but differ in units. Variance is in squared units (e.g., square meters, dollars squared), making it mathematically convenient but harder to interpret. Standard deviation (σ = √Var(X)) returns to original units, providing intuitive sense of typical deviation magnitude. Both contain the same information—knowing one determines the other."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Variance in Probability",
//       "description": "Learn variance: definition, calculation methods, why square deviations, properties, variance of sums, standard distributions, standard deviation comparison, common mistakes, and connections to expectation and covariance.",
//       "url": "https://www.learnmathclass.com/probability/variance",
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
//         "name": "Variance"
//       },
//       "teaches": [
//         "What variance measures: spread around expected value",
//         "Notation: Var(X), σ², E[(X-μ)²], squared deviations",
//         "How to calculate variance: discrete sums and continuous integrals",
//         "Why square the distance: prevents cancellation, emphasizes outliers",
//         "Properties: non-negativity, scaling (a²), shifting (no change), additivity",
//         "Variance of sums: independent case and covariance term",
//         "Variance in standard distributions: binomial, Poisson, normal, uniform, exponential",
//         "Variance vs standard deviation: squared units vs original units",
//         "Common mistakes: negative variance, forgetting independence, linearity assumptions",
//         "Connections: expectation, covariance, linear combinations, distributions"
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
//           "name": "Variance",
//           "item": "https://www.learnmathclass.com/probability/variance"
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

//   const sectionsContent={
//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = E[(X-\\mu)^2]$, spread around the mean
// - [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma = \\sqrt{\\operatorname{Var}(X)}$
// - [Conditional Variance](!/probability/definitions#conditional_variance) — $\\operatorname{Var}(X \\mid Y = y)$, spread given information
// - [Expected Value](!/probability/definitions#expected_value) — $E[X]$, used in the variance formula
// - [Covariance](!/probability/definitions#covariance) — $\\operatorname{Cov}(X,Y)$, extends variance to two variables`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     definition:{
//       title:`What is Variance`,
//       content:`
// Variance of a [random variable](!/probability/random-variables) is a quantitative characteristic of how far, on average, the outcomes of a [random variable](!/probability/random-variables) fall from what we expect. 

// To calculate it, we take each possible outcome, find how far it is from the mean, square that distance, and then average all those squared distances according to the probability of each outcome.

// The squaring step is crucial: it ensures that deviations above and below the mean both contribute positively to the measure, and it emphasizes larger deviations more heavily than smaller ones. A [random variable](!/probability/random-variables) with high variance produces outcomes that tend to be far from its expected value, while low variance indicates outcomes cluster tightly around the mean.

// This measure gives us our first quantitative tool for describing not where a distribution is centered, but how spread out or concentrated it is around that center.`,
//       before:``,
//       after:``,
  
  
//     },
//     notation:{
//       title:`Useful Notation`,
//       content:`
// Before working with variance formulas, we establish the standard notation used throughout probability theory:

//      • $X$ — a random variable
//      • $\\mu = \\mathbb{E}[X]$ — the expected value (mean) of $X$
//      • $\\mathrm{Var}(X)$ or $\\sigma^2$ — the variance of $X$
//      • $\\mathbb{E}[\\cdot]$ — the expectation operator, computed as a sum for discrete variables or an integral for continuous variables
//      • $(X - \\mu)^2$ — the squared deviation of $X$ from its mean

// These symbols appear consistently in variance calculations and provide a compact way to express the relationships between a random variable, its center, and its spread.


// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

// `,
//       before:``,
//       after:``,
  
//     },
  
//     what:{
  
//       title:`What Variance Measures`,
//       content:`
// Variance captures how spread out a [random variable's](!/probability/random-variables) outcomes are around its [expected value](!/probability/expected-value). It quantifies the degree of fluctuation, inconsistency, or variability we can expect from the random process.

// When a [random variable](!/probability/random-variables) has low variance, its outcomes cluster tightly near the[mean(expected value)](!/probability/expected-value). Most realizations fall close to what we expect. When variance is high, outcomes scatter widely—some fall far above the mean, others far below, creating unpredictability in individual observations.

// [Expected value](!/probability/expected-value) alone tells us the center of a distribution but says nothing about reliability or concentration. Two [random variables](!/probability/random-variables) can share the same mean yet behave completely differently: one might produce nearly constant outcomes while the other swings wildly. Variance distinguishes between these cases.

// This measure connects directly to uncertainty and risk. Higher variance means greater uncertainty about where any single outcome will land. In practical contexts, variance signals volatility, unreliability, or the potential for surprising deviations from what we anticipate on average.`,
//       before:``,
//       after:``,
  
//     },
// //     calculate:{
// //       title:`How to Calculate Variance`,
// //       content:`
// // The variance of a [random variable](!/probability/random-variables) $X$ with [expected value](!/probability/expected-value) $\\mu$ is formally defined as:

// // $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$$

// // This is the expected value of the squared deviation from the mean.

// // A computationally convenient alternative is the shortcut formula:

// // $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// // This expresses variance as the difference between the expected value of the square and the square of the expected value.

// // For discrete random variables, variance is computed as a sum:

// // $$\\mathrm{Var}(X) = \\sum_i (x_i - \\mu)^2 p(x_i)$$

// // where the sum runs over all possible values $x_i$ with probabilities $p(x_i)$.

// // For continuous random variables, variance is computed as an integral:

// // $$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$

// // where $f(x)$ is the probability density function.

// // The choice between sum and integral depends entirely on whether the random variable takes discrete values or ranges continuously. Both formulas express the same concept: averaging squared deviations weighted by probability.

// // For more on computing expected values, see the [expected value](!/probability/expected-value) page.`,
// //       before:``,
// //       after:``,
  
// //     },
 
// calculate:{
//   title:`How to Calculate Variance`,
//   content:`
// The variance of a [random variable](!/probability/random-variables) $X$ with [expected value](!/probability/expected-value) $\\mu$ is formally defined as:

// $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$$

// This is the expected value of the squared deviation from the mean.

// A computationally convenient alternative is the **shortcut formula**:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// This expresses variance as the difference between the expected value of the square and the square of the expected value.

// The calculation method depends on whether the random variable is discrete or continuous, and whether we're working from empirical data, a probability function, or a known distribution.
//   `,
//   before:``,
//   after:``,
// },

// general:{
//   title:`Calculating Variance: General Case`,
//   content:`
// When working with empirical data or tabulated probabilities (rather than a formula), variance is computed directly from observed values and their frequencies.

// For a discrete [random variable](!/probability/random-variables) $X$ with observed values $x_1, x_2, \\ldots, x_n$ and corresponding probabilities $p_1, p_2, \\ldots, p_n$:

// **Step 1**: Calculate the [mean (expected value)](!/probability/expected-value):
// $$\\mu = \\sum_{i=1}^{n} x_i p_i$$

// **Step 2**: Calculate variance using the definition:
// $$\\mathrm{Var}(X) = \\sum_{i=1}^{n} (x_i - \\mu)^2 p_i$$

// Or using the shortcut formula:
// $$\\mathrm{Var}(X) = \\left(\\sum_{i=1}^{n} x_i^2 p_i\\right) - \\mu^2$$

// ### Example

// Consider a small shop where the number of items sold on a given morning varies randomly. Let $X$ represent the number of items sold. Based on past observations, the probabilities for different sales outcomes are:



//   `,
//   before:``,
//   after:`

//  This is the same data from the [expected value general case](!/probability/expected-value#general). First, we calculate the mean:

// $$\\mu = E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = 1.7$$

// Now we calculate how spread out the sales are around this average of 1.7 items.

// Using the shortcut formula for variance:

// $$\\mathbb{E}[X^2] = 0^2(0.1) + 1^2(0.3) + 2^2(0.4) + 3^2(0.2) = 0 + 0.3 + 1.6 + 1.8 = 3.7$$

// $$\\mathrm{Var}(X) = 3.7 - (1.7)^2 = 3.7 - 2.89 = 0.81$$

// The variance is 0.81, indicating moderate spread around the mean of 1.7 items.
//   `,
// },

// discrete:{
//   title:`Variance for Discrete Random Variables (PMF)`,
//   content:`
// When a [discrete random variable](!/probability/random-variables#types) is described by a [probability mass function](!/probability/probability-function) $p(x) = P(X = x)$ given in formula form, variance is computed directly from that function.

// $$\\mathrm{Var}(X) = \\sum_{x} (x - \\mu)^2 p(x)$$

// Or using the shortcut formula:

// $$\\mathrm{Var}(X) = \\sum_{x} x^2 p(x) - \\mu^2$$

// where the sum runs over all values in the support of $X$.

// ### Example

// Let $X$ have PMF $p(x) = \\frac{x}{10}$ for $x = 1, 2, 3, 4$.

// From the [expected value example](!/probability/expected-value#discrete), we know $\\mu = 3$.

// Calculate $\\mathbb{E}[X^2]$:

// $$\\mathbb{E}[X^2] = \\sum_{x=1}^{4} x^2 \\cdot \\frac{x}{10} = \\frac{1}{10}\\sum_{x=1}^{4} x^3 = \\frac{1}{10}(1 + 8 + 27 + 64) = \\frac{100}{10} = 10$$

// Using the shortcut formula:

// $$\\mathrm{Var}(X) = 10 - 3^2 = 10 - 9 = 1$$

// The variance is 1, with standard deviation $\\sigma = \\sqrt{1} = 1$.
//   `,
//   before:``,
//   after:``,
// },

// continuous:{
//   title:`Variance for Continuous Random Variables (PDF)`,
//   content:`
// When a [continuous random variable](!/probability/random-variables#types) is described by a [probability density function](!/probability/probability-function) $f(x)$, variance is computed using integration.

// $$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$

// Or using the shortcut formula:

// $$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} x^2 f(x) \\, dx - \\mu^2$$

// ### Example

// Let $X$ have PDF $f(x) = \\frac{x}{2}$ for $0 \\leq x \\leq 2$.

// From the [expected value example](!/probability/expected-value#continuous), we know $\\mu = \\frac{4}{3}$.

// Calculate $\\mathbb{E}[X^2]$:

// $$\\mathbb{E}[X^2] = \\int_{0}^{2} x^2 \\cdot \\frac{x}{2} \\, dx = \\frac{1}{2}\\int_{0}^{2} x^3 \\, dx = \\frac{1}{2} \\cdot \\frac{x^4}{4}\\bigg|_{0}^{2} = \\frac{1}{8}(16) = 2$$

// Using the shortcut formula:

// $$\\mathrm{Var}(X) = 2 - \\left(\\frac{4}{3}\\right)^2 = 2 - \\frac{16}{9} = \\frac{18 - 16}{9} = \\frac{2}{9} \\approx 0.222$$

// The variance is $\\frac{2}{9}$, with standard deviation $\\sigma = \\sqrt{\\frac{2}{9}} = \\frac{\\sqrt{2}}{3} \\approx 0.471$.
//   `,
//   before:``,
//   after:``,
// },

// individualdist:{
//   title:`Variance Formulas for Specific Distributions`,
//   content:`
// Each standard probability [distribution](!/probability/distributions) has a pre-derived variance formula that bypasses the need for summation or integration. These formulas are established results obtained by applying the general variance definition to each distribution's specific [probability function](!/probability/probability-function).


// `,
//   before:``,
//   after:`
//   For derivations and detailed explanations, see each distribution's individual page. Using these formulas is faster and more reliable than computing from scratch.
  
//   `,
// },


// square:{
//       title:`Why Squaring the Distance?`,
//       content:`
// The definition of variance requires squaring each deviation before averaging. This choice is not arbitrary—it serves several mathematical and practical purposes.

// First, squaring prevents cancellation. If we simply averaged the raw deviations $(X - \\mu)$ without squaring, positive and negative deviations would cancel each other out, always yielding zero. Squaring ensures all deviations contribute positively to the measure.

// Second, squaring emphasizes larger deviations more heavily than smaller ones. A deviation of 10 contributes 100 to the variance, while a deviation of 1 contributes only 1. This makes variance sensitive to outliers and extreme values, which is often desirable when assessing risk or variability.

// Third, squaring guarantees non-negativity. Since $(X - \\mu)^2 \\geq 0$ always, variance itself is always non-negative, providing a natural scale for measuring spread.

// Finally, squaring leads to algebraically useful identities, particularly the shortcut formula $\\mathbb{E}[X^2] - \\mu^2$. This form connects variance to moments of the distribution and simplifies many theoretical derivations.

// Together, these properties make squared deviations the natural choice for quantifying variability in probability theory.`,
//       before:``,
//       after:``,
  
//     },
//     properties:{
//       title:`Properties of Variance`,
//       content:`
// Variance behaves according to several fundamental rules that govern how it responds to transformations and combinations of random variables.

// **Non-negativity**: Variance is always non-negative. Since it is defined as an expected value of squared terms, and squares are never negative, we have $\\mathrm{Var}(X) \\geq 0$ for any random variable $X$.

// **Zero variance implies constancy**: If $\\mathrm{Var}(X) = 0$, then $X$ must be constant—it takes the same value with probability 1. No variability means no randomness.

// **Scaling rule**: Multiplying a random variable by a constant $a$ scales its variance by $a^2$:

// $$\\mathrm{Var}(aX) = a^2 \\mathrm{Var}(X)$$

// This quadratic relationship reflects the squaring in the definition. Doubling a random variable quadruples its variance.

// **Shifting rule**: Adding a constant $b$ to a random variable does not change its variance:

// $$\\mathrm{Var}(X + b) = \\mathrm{Var}(X)$$

// Shifting all outcomes by the same amount shifts the mean by the same amount, leaving all deviations unchanged.

// **Independence and additivity**: For independent random variables $X$ and $Y$, variances add:

// $$\\mathrm{Var}(X + Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y)$$

// This holds only when the variables are independent. Dependence introduces additional terms.

// **Variance is not linear**: Unlike expectation, variance does not distribute linearly over sums. The rule $\\mathrm{Var}(X + Y) \\neq \\mathrm{Var}(X) + \\mathrm{Var}(Y)$ in general makes variance more complex to work with than expectation.

// `,
//       before:``,
//       after:``,
  
//     },
//     sum:{
//       title:`Variance of a Sum`,
//       content:`
// When combining random variables, understanding how their variances interact is essential for probability calculations and statistical modeling.

// **Independent case**: When $X$ and $Y$ are independent random variables, the variance of their sum equals the sum of their variances:

// $$\\mathrm{Var}(X + Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y)$$

// This result extends to any finite collection of independent variables. For $X_1, X_2, \\ldots, X_n$ independent:

// $$\\mathrm{Var}(X_1 + X_2 + \\cdots + X_n) = \\mathrm{Var}(X_1) + \\mathrm{Var}(X_2) + \\cdots + \\mathrm{Var}(X_n)$$

// **General case with dependence**: When $X$ and $Y$ are not independent, an additional term appears:

// $$\\mathrm{Var}(X + Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y) + 2\\mathrm{Cov}(X, Y)$$

// The quantity $\\mathrm{Cov}(X, Y)$ is the covariance between $X$ and $Y$, which measures how the two variables vary together. Positive covariance increases the variance of the sum, while negative covariance decreases it.

// When variables are independent, their covariance is zero, recovering the simpler formula.

// For a deeper understanding of how variables interact, see the [covariance](!/probability/covariance) page.`,
//       before:``,
//       after:``,
  
//     },
//     distributions:{
//       title:`Variance in Standard Distributions`,
//       content:`
// Many commonly used probability distributions have closed-form expressions for their variance. The following table provides these formulas without derivation:

// **Bernoulli distribution** (parameter $p$):
// $$\\mathrm{Var}(X) = p(1-p)$$


// **Binomial distribution** (parameters $n$, $p$):
// $$\\mathrm{Var}(X) = np(1-p)$$
// See the [binomial distribution](!/probability/distributions/discrete#binomial) page.

// **Poisson distribution** (parameter $\\lambda$):
// $$\\mathrm{Var}(X) = \\lambda$$
// See the [Poisson distribution](!/probability/distributions/discrete#poisson) page.

// **Uniform distribution** on $[a, b]$:
// $$\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$$
// See the [uniform distribution](!/probability/distributions/continuous#uniform) page.

// **Exponential distribution** (parameter $\\lambda$):
// $$\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$$
// See the [exponential distribution](!/probability/distributions/continuous#exponential) page.

// **Normal distribution** (parameters $\\mu$, $\\sigma^2$):
// $$\\mathrm{Var}(X) = \\sigma^2$$
// See the [normal distribution](!/probability/distributions/continuous#normal) page.

// Each distribution's page contains derivations and detailed explanations of these variance formulas.`,
//       before:``,
//       after:``,
  
//     },
//     sd:{
//       title:`Variance vs Standard Deviation`,
//       content:`
// Variance and standard deviation measure the same underlying concept—spread around the mean—but they differ in their units and interpretability.

// Variance is expressed in squared units. If a random variable $X$ measures distance in meters, then $\\mathrm{Var}(X)$ is measured in square meters. If $X$ represents dollars, variance has units of dollars squared. This makes variance mathematically convenient but harder to interpret in practical contexts.

// Standard deviation, denoted $\\sigma$, returns to the original scale by taking the square root of variance:

// $$\\sigma = \\sqrt{\\mathrm{Var}(X)}$$

// Because standard deviation shares the same units as the random variable itself, it provides a more intuitive sense of typical deviation magnitude. A standard deviation of 5 meters directly describes spread in meters, while a variance of 25 square meters requires mental conversion.

// Both measures contain the same information—knowing one determines the other. Variance appears more naturally in theoretical derivations and algebraic manipulations, while standard deviation proves more useful for interpretation and communication of results.

// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes`,
//       content:`
// Several misconceptions about variance appear frequently when working with probability calculations and statistical reasoning.

// **Thinking variance can be negative**: Since variance is defined as an expected value of squared terms, it is always non-negative. A negative variance is mathematically impossible and signals a calculation error.

// **Confusing variance with expectation**: Variance measures spread, not center. A random variable can have high expected value with low variance, or low expected value with high variance. The two quantities describe different aspects of a distribution and should not be conflated.

// **Forgetting independence when summing variances**: The rule $\\mathrm{Var}(X + Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y)$ holds only when $X$ and $Y$ are independent. Applying this formula to dependent variables produces incorrect results. When dependence exists, covariance must be included.

// **Mixing discrete and continuous formulas**: Discrete random variables require sums while continuous random variables require integrals. Using the wrong computational approach leads to meaningless expressions or incorrect values.

// **Confusing standard deviation with variance**: Because standard deviation is the square root of variance, the two are related but not interchangeable. Failing to distinguish between $\\sigma$ and $\\sigma^2$ corrupts calculations and interpretations, especially when scaling or transforming variables.

// **Assuming variance behaves linearly**: Unlike expectation, variance does not satisfy $\\mathrm{Var}(aX + bY) = a\\mathrm{Var}(X) + b\\mathrm{Var}(Y)$ in general. The scaling rule involves squaring constants, and additivity requires independence. Treating variance as linear leads to systematic errors.`,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// Variance does not exist in isolation—it connects to numerous other ideas in probability theory and statistics, forming part of a broader framework for understanding randomness.

// [Expectation](!/probability/expected-value) (Expected Value): 

// Variance is built directly from expectation. The formula $\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$ defines variance as an expected value, making it a second-order moment of the distribution. Understanding expectation is prerequisite to understanding variance. See the [expected value](!/probability/expected-value) page.

 
// [Covariance](!/probability/covariance): 
// When working with multiple random variables, covariance extends the concept of variance to measure how two variables vary together. Variance is actually a special case of covariance: 

// $$\\mathrm{Var}(X) = \\mathrm{Cov}(X, X)$$. 

// See the [covariance](!/probability/covariance) page.

// **Linear combinations**: Variance plays a central role in analyzing weighted sums of random variables, particularly through formulas like
 
// $$\\mathrm{Var}(aX + b) = a^2\\mathrm{Var}(X)$$ 
 
//  and rules for variance of sums. These appear throughout statistical modeling and experimental design.

// [Probability distributions](!/probability/distributions): Every named distribution has an associated variance that characterizes its spread. Knowing the variance formula for distributions like binomial, normal, or Poisson allows quick analysis without recalculating from first principles. [Distribution pages](!/probability/distributions) provide these formulas and their derivations.

// Together, these connections show that variance is not merely a standalone measure but a fundamental quantity that links together many essential concepts in probability theory.`,
//       before:``,
//       after:``,
  
//     },


//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     }
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "Understanding Variance in Probability",
//     content: `
// When working with probability distributions and random variables, understanding central tendency through measures like the mean or expected value tells only part of the story. Equally important is understanding how data spreads around that center—a concept captured by variance. Variance sits at the heart of statistical analysis, connecting to numerous other fundamental concepts including standard deviation, covariance, and the broader theory of statistical dispersion. It provides the mathematical foundation for measuring risk in finance, quantifying uncertainty in predictions, and comparing the behavior of different probability distributions. Together with the mean, variance forms one of the two pillars that characterize many common distributions, from the binomial to the normal distribution, making it an indispensable tool for anyone working with probabilistic models or analyzing data.
// `
//   }


// const generalTable=`
//  <table style="border-collapse: collapse; margin: 20px auto; font-family: Arial, sans-serif; font-size: 16px;">
//   <thead>
//     <tr style="background-color: #f0f0f0;">
//       <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">x (items sold)</th>
//       <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0</th>
//       <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">1</th>
//       <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">2</th>
//       <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">3</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr>
//       <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center; font-weight: 600;">P(X = x)</td>
//       <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.1</td>
//       <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.3</td>
//       <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.4</td>
//       <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.2</td>
//     </tr>
//   </tbody>
// </table>
// `


// const discreteVarianceFormulasData = {
//   tableTitle: 'Variance Formulas for Discrete Distributions',
//   rows: [
//     {
//       distribution: '[Discrete Uniform](!/probability/distributions/discrete/uniform#7)',
//       formula: `\\mathrm{Var}(X) = \\frac{(b-a+1)^2 - 1}{12}`,
//       parameters: '$a$ = minimum value, $b$ = maximum value'
//     },
//     // {
//     //   distribution: 'Bernoulli',
//     //   formula: '\\mathrm{Var}(X) = p(1-p)',
//     //   parameters: '$p$ = probability of success'
//     // },
//     {
//       distribution: '[Binomial](!/probability/distributions/discrete/binomial#7)',
//       formula: '\\mathrm{Var}(X) = np(1-p)',
//       parameters: '$n$ = number of trials, $p$ = probability of success'
//     },
//     {
//       distribution: '[Geometric](!/probability/distributions/discrete/geometric#7)',
//       formula: '\\mathrm{Var}(X) = \\frac{1-p}{p^2}',
//       parameters: '$p$ = probability of success on each trial'
//     },
//     {
//       distribution: '[Negative Binomial](!/probability/distributions/discrete/negative-binomial#7)',
//       formula: '\\mathrm{Var}(X) = \\frac{r(1-p)}{p^2}',
//       parameters: '$r$ = number of successes needed, $p$ = probability of success'
//     },
//     {
//       distribution: '[Hypergeometric](!/probability/distributions/discrete/hypergeometric#7)',
//       formula: '\\mathrm{Var}(X) = n\\frac{K}{N}\\frac{N-K}{N}\\frac{N-n}{N-1}',
//       parameters: '$n$ = sample size, $K$ = successes in population, $N$ = population size'
//     },
//     {
//       distribution: '[Poisson](!/probability/distributions/discrete/poisson#7)',
//       formula: '\\mathrm{Var}(X) = \\lambda',
//       parameters: '$\\lambda$ = average rate of occurrence per interval'
//     }
//   ]
// };


// const continuousVarianceFormulasData = {
//   tableTitle: 'Variance Formulas for Continuous Distributions',
//   rows: [
//     {
//       distribution: '[Continuous Uniform](!/probability/distributions/continuous/uniform#8)',
//       formula: '\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}',
//       parameters: '$a$ = lower bound of interval, $b$ = upper bound of interval'
//     },
//     {
//       distribution: '[Exponential](!/probability/distributions/continuous/exponential#8)',
//       formula: '\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}',
//       parameters: '$\\lambda$ = rate parameter (events per unit time)'
//     },
//     {
//       distribution: '[Normal](!/probability/distributions/continuous/normal#8)',
//       formula: '\\mathrm{Var}(X) = \\sigma^2',
//       parameters: '$\\mu$ = mean (location parameter), $\\sigma^2$ = variance parameter'
//     }
//   ]
// };

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       generalTable,
//       discreteVarianceFormulasData,
//       continuousVarianceFormulasData,
//       schemas,
//       seoData: {
//         title: "Variance: Measuring Spread in Probability | Learn Math Class",
//         description: "Learn variance: definition, calculation methods, why square deviations, properties, variance of sums, standard distributions, standard deviation comparison, common mistakes, and connections to expectation and covariance.",
//         keywords: keyWords.join(", "),
//         url: "/probability/variance",
//         name: "Variance in Probability"
//       }
//     }
//   }
// }

// export default function VariancePage({seoData, sectionsContent, introContent, faqQuestions,
//    schemas, generalTable,discreteVarianceFormulasData,
//       continuousVarianceFormulasData,}) {

    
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
//         id:'definition',
//         title:sectionsContent.definition.title,
//         link:'',
//         content:[
//             sectionsContent.definition.content,
//         ]
//     },
  
//     {
//         id:'what',
//         title:sectionsContent.what.title,
//         link:'',
//         content:[
//             sectionsContent.what.content,
//         ]
//     },
//       {
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:'',
//         content:[
//             sectionsContent.notation.content,
//         ]
//     },
//     // {
//     //     id:'calculate',
//     //     title:sectionsContent.calculate.title,
//     //     link:'',
//     //     content:[
//     //         sectionsContent.calculate.content,
//     //     ]
//     // },


//     {
//     id:'calculate',
//     title:sectionsContent.calculate.title,
//     link:'',
//     content:[
//         sectionsContent.calculate.content,
        
//     ]
// },
// {
//     id:'general',
//     title:sectionsContent.general.title,
//     link:'',
//     content:[
//         sectionsContent.general.content,
       
//           <div style={{transform:'scale(1.15)'}} dangerouslySetInnerHTML={{ __html: generalTable }} key="table" />,
//            sectionsContent.general.after,
//     ]
// },
// {
//     id:'discrete',
//     title:sectionsContent.discrete.title,
//     link:'',
//     content:[
//         sectionsContent.discrete.content,
//     ]
// },
// {
//     id:'continuous',
//     title:sectionsContent.continuous.title,
//     link:'',
//     content:[
//         sectionsContent.continuous.content,
//     ]
// },
// {
//     id:'individualdist',
//     title:sectionsContent.individualdist.title,
//     link:'',
//     content:[
//         sectionsContent.individualdist.content,
//            <GenericTable key={'discrete-expected-values'} tableData={discreteVarianceFormulasData} theme='lightBlue'
//           cellFontSize={'16px'}
//           headerFontSize={'18px'}/>,
         
//             <GenericTable key={'continuous-expected-values'} tableData={continuousVarianceFormulasData} theme='lightBlue'
//           cellFontSize={'16px'}
//           headerFontSize={'18px'}/>,
//            sectionsContent.individualdist.after,
//     ]
// },
//     {
//         id:'square',
//         title:sectionsContent.square.title,
//         link:'',
//         content:[
//             sectionsContent.square.content,
//         ]
//     },
//     {
//         id:'properties',
//         title:sectionsContent.properties.title,
//         link:'',
//         content:[
//             sectionsContent.properties.content,
//         ]
//     },
//     {
//         id:'sum',
//         title:sectionsContent.sum.title,
//         link:'',
//         content:[
//             sectionsContent.sum.content,
//         ]
//     },
//     {
//         id:'distributions',
//         title:sectionsContent.distributions.title,
//         link:'',
//         content:[
//             sectionsContent.distributions.content,
//         ]
//     },
//     {
//         id:'sd',
//         title:sectionsContent.sd.title,
//         link:'',
//         content:[
//             sectionsContent.sd.content,
//         ]
//     },
//     {
//         id:'mistakes',
//         title:sectionsContent.mistakes.title,
//         link:'',
//         content:[
//             sectionsContent.mistakes.content,
//         ]
//     },
//     {
//         id:'connections',
//         title:sectionsContent.connections.title,
//         link:'',
//         content:[
//             sectionsContent.connections.content,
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
//    {/* <GenericNavbar/> */}
//    <br/>
//    <br/>
//    <br/>
//    <br/>
//     <OperaSidebar 
//            side='right'
//            // topOffset='65px' 
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          /> 
//    <Breadcrumb/>
//    <br/>
//    <br/>
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Variance in Probability</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//    showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
//          secondaryNavTitle="More in Probability Section"/>
//    <br/>
//    <br/>
//    <br/>
//     <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           //  "#f2f2f2"
//           textColor="#06357a"
//         />
//    <br/>
//      <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


// tables-optimized: v4 | 2026-05-22 | 4 tables (calculate aggregation, sd comparison, mistakes aggregation, summary capstone)


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages/pages.css'
import Head from 'next/head'
import GenericTable from '@/app/components/generic-table/GenericTable'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import varianceDiagrams from '@/app/components/probability/variance/varianceDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Variance measures how far a random variable spreads around its mean. The page covers the definition and notation, how to calculate it for discrete and continuous variables, the shortcut formula, why the deviations are squared, the properties of variance, the variance of sums and the variance of the common distributions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="10" x2="40" y2="56" stroke="#854F0B" stroke-width="1" stroke-dasharray="2,1.5" stroke-linecap="round"/><circle cx="18" cy="30" r="2.2" fill="#185FA5"/><line x1="18" y1="30" x2="40" y2="30" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><circle cx="26" cy="44" r="2.2" fill="#185FA5"/><line x1="26" y1="44" x2="40" y2="44" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><circle cx="34" cy="24" r="2.2" fill="#185FA5"/><line x1="34" y1="24" x2="40" y2="24" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><circle cx="46" cy="38" r="2.2" fill="#185FA5"/><line x1="46" y1="38" x2="40" y2="38" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><circle cx="54" cy="20" r="2.2" fill="#185FA5"/><line x1="54" y1="20" x2="40" y2="20" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><circle cx="62" cy="46" r="2.2" fill="#185FA5"/><line x1="62" y1="46" x2="40" y2="46" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="40" y="70" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">Var(X) = E[(X &#8722; &#956;)&#178;]</text></svg>`,
}

const sw_whySquare = {
  center: { name: 'Squared deviations', sub: 'what the squaring does' },
  quadrants: [
    { title: 'Prevents cancellation', items: [
      'Raw deviations $(X - \\mu)$ would cancel each other out, always yielding zero.',
      'Squaring ensures all deviations contribute positively.' ] },
    { title: 'Emphasizes larger deviations', items: [
      'A deviation of $10$ contributes $100$; a deviation of $1$ contributes only $1$.',
      'Variance is therefore sensitive to outliers and extreme values.' ] },
    { title: 'Guarantees non-negativity', items: [
      '$(X - \\mu)^2 \\geq 0$ always, so variance itself is never negative.',
      'A natural scale for measuring spread.' ] },
    { title: 'Leads to useful identities', items: [
      { text: 'In particular, the shortcut formula.', note: '$\\mathbb{E}[X^2] - \\mu^2$' },
      'Connects variance to the moments of the distribution.' ] }
  ]
};

import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_variancePath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"before":[{"name":"Expectation","href":"/probability/expected-value","why":"variance is defined as an expected value"}],"target":{"kicker":"This page","name":"Variance","text":"A second-order moment of the distribution.","formula":"$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$"},"after":[{"name":"Covariance","href":"/probability/covariance","why":"extends variance to two variables: $\\mathrm{Var}(X) = \\mathrm{Cov}(X, X)$"},{"name":"Linear combinations","href":"/probability/variance#sum","why":"$\\mathrm{Var}(aX + b) = a^2\\mathrm{Var}(X)$ and the rules for sums"},{"name":"Probability distributions","href":"/probability/distributions","why":"every named distribution has its variance formula"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'

// FeatureMatrix 2026-11-10: "Variance of six standard distributions", from the page's own text.
const featureMatrixData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
    options: { orientToggle: true },
    features: [
      { id: 'params', name: 'Parameters', type: 'math' },
      { id: 'var', name: 'Variance', type: 'math' },
      { id: 'page', name: 'Details', type: 'text' },
    ],
    items: [
      { id: 'bern', name: 'Bernoulli', values: { params: '$p$', var: '$p(1-p)$', page: null } },
      { id: 'bin', name: 'Binomial', values: { params: '$n,\\ p$', var: '$np(1-p)$', page: '[binomial](!/probability/distributions/discrete#binomial)' } },
      { id: 'poi', name: 'Poisson', values: { params: '$\\lambda$', var: '$\\lambda$', page: '[Poisson](!/probability/distributions/discrete#poisson)' } },
      { id: 'unif', name: 'Uniform', sub: 'on $[a, b]$', values: { params: '$a,\\ b$', var: '$\\dfrac{(b-a)^2}{12}$', page: '[uniform](!/probability/distributions/continuous#uniform)' } },
      { id: 'exp', name: 'Exponential', values: { params: '$\\lambda$', var: '$\\dfrac{1}{\\lambda^2}$', page: '[exponential](!/probability/distributions/continuous#exponential)' } },
      { id: 'norm', name: 'Normal', values: { params: '$\\mu,\\ \\sigma^2$', var: '$\\sigma^2$', page: '[normal](!/probability/distributions/continuous#normal)' } },
    ],
  };
import probSpreadNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-expectation-spread'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// MistakeFix (ledger) 2026-11-18: replaces the table mistakesTable (Mistake / Why it's wrong); rows and wording taken from the table.
const conceptMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: "Mistake", instead: "Why it's wrong" },
  mistakes: [
    { id: "variance-common-mistakes-1", wrong: "Allowing negative variance", truth: "Impossible: variance is an expected value of squared terms, so $\\operatorname{Var}(X) ≥ 0$ always." },
    { id: "variance-common-mistakes-2", wrong: "Confusing variance with expectation", truth: "Variance measures spread, expectation measures center: two independent aspects of a distribution." },
    { id: "variance-common-mistakes-3", wrong: "Forgetting independence in $\\operatorname{Var}(X+Y)$", truth: "$\\operatorname{Var}(X+Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$ requires independence; otherwise add twice the [covariance](!/probability/covariance), $2 · \\operatorname{Cov}(X,Y)$." },
    { id: "variance-common-mistakes-4", wrong: "Mixing discrete and continuous formulas", truth: "Discrete variables require a sum $Σ$, continuous variables require an integral $∫$." },
    { id: "variance-common-mistakes-5", wrong: "Confusing $σ$ with $σ^2$", truth: "Standard deviation and variance differ in both value and units; $\\sigma = \\sqrt{\\sigma^2}$." },
    { id: "variance-common-mistakes-6", wrong: "Treating variance as linear", truth: "Scaling squares the constant ($\\operatorname{Var}(aX) = a^2 \\operatorname{Var}(X)$); additivity requires independence." },
  ],
}

// FeatureMatrix 2026-11-14: replaces the table sdTable ("Variance vs Standard Deviation"); converted from the table's own cells.
const fm_sdTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Attribute","features":[{"id":"c1","name":"Variance","type":"text"},{"id":"c2","name":"Standard deviation","type":"text"}],"items":[{"id":"r1","name":"Symbol","values":{"c1":"Var(X) or σ²","c2":"σ"}},{"id":"r2","name":"Formula","values":{"c1":"E[(X − μ)²]","c2":"√Var(X)"}},{"id":"r3","name":"Units","values":{"c1":"squared units of X (e.g., m², $²)","c2":"same units as X (e.g., m, $)"}},{"id":"r4","name":"Best for","values":{"c1":"theoretical derivations, algebraic manipulation","c2":"interpretation, real-world communication"}}]};

// FeatureMatrix 2026-11-14: replaces the table calculateTable ("How to Calculate Variance"); converted from the table's own cells.
const fm_calculateTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Definition form: Var(X) = E[(X − μ)²]","type":"text"},{"id":"c2","name":"Shortcut form: Var(X) = E[X²] − μ²","type":"text"}],"items":[{"id":"r1","name":"General","values":{"c1":"E[(X − μ)²]","c2":"E[X²] − μ²"}},{"id":"r2","name":"Discrete (PMF)","values":{"c1":"&Sigma;ᵢ (xᵢ − μ)² p(xᵢ)","c2":"&Sigma;ᵢ xᵢ² p(xᵢ) − μ²"}},{"id":"r3","name":"Continuous (PDF)","values":{"c1":"∫ (x − μ)² f(x) dx","c2":"∫ x² f(x) dx − μ²"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the variance of a random variable", href: "/probability/random-variables/methods/variance", desc: "Find the mean, then the mean of the square, and subtract: $E[X^2] - (E[X])^2$.", level: "composite", here: "#calculate" },
      { skill: "Find the standard deviation of a random variable", href: "/probability/random-variables/methods/standard-deviation", desc: "Find the variance first, then take its square root; the result is in the units of $X$.", level: "composite", here: "#sd" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
      { skill: "Find the covariance and correlation of two random variables", href: "/probability/random-variables/methods/covariance-correlation", desc: "Compute $E[XY] - E[X]E[Y]$ from the joint table, then divide by $\\sigma_X \\sigma_Y$ for the correlation.", level: "composite" },
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite" },
      { skill: "Approximate a probability with the central limit theorem", href: "/probability/random-variables/methods/clt-approximation", desc: "Scale the mean and SD to the sum or the average of $n$ terms, standardize, and read $\\Phi(z)$.", level: "composite" },
    ] },
    { title: "Distribution methods", items: [
      { skill: "Find a binomial probability", href: "/probability/distributions/methods/binomial-probability", desc: "Count successes in $n$ independent trials: name $n$, $p$ and the values of $k$, then add PMF terms or use the complement.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/variance')

  const keyWords = [
    'variance',
    'variance formula',
    'variance probability',
    'variance random variable',
    'variance calculation',
    'standard deviation',
    'variance properties',
    'variance expected value',
    'squared deviation',
    'variance sum',
    'variance covariance',
    'variance independent variables',
    'variance distribution',
    'variance spread measure'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // calculate — aggregation: 3 forms (general / discrete / continuous) × definition × shortcut
  const calculateTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">Definition form: Var(X) = E[(X &minus; &mu;)&sup2;]</th>
      <th style="${tableHeaders.aggregation}">Shortcut form: Var(X) = E[X&sup2;] &minus; &mu;&sup2;</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[(X &minus; &mu;)&sup2;]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X&sup2;] &minus; &mu;&sup2;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete (PMF)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Sigma;<sub>i</sub> (x<sub>i</sub> &minus; &mu;)&sup2; p(x<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Sigma;<sub>i</sub> x<sub>i</sub>&sup2; p(x<sub>i</sub>) &minus; &mu;&sup2;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Continuous (PDF)</td>
      <td style="padding: 12px 15px; color: #34495e;">&int; (x &minus; &mu;)&sup2; f(x) dx</td>
      <td style="padding: 12px 15px; color: #34495e;">&int; x&sup2; f(x) dx &minus; &mu;&sup2;</td>
    </tr>
  </tbody>
</table>
`

  // sd — comparison: variance vs standard deviation on 4 attributes
  const sdTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Attribute</th>
      <th style="${tableHeaders.comparison}">Variance</th>
      <th style="${tableHeaders.comparison}">Standard deviation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symbol</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) or &sigma;&sup2;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&sigma;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[(X &minus; &mu;)&sup2;]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&radic;Var(X)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Units</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">squared units of X (e.g., m&sup2;, $&sup2;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same units as X (e.g., m, $)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Best for</td>
      <td style="padding: 12px 15px; color: #34495e;">theoretical derivations, algebraic manipulation</td>
      <td style="padding: 12px 15px; color: #34495e;">interpretation, real-world communication</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: 6 common misconceptions × why wrong
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Why it&apos;s wrong</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Allowing negative variance</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible &mdash; variance is an expected value of squared terms, so Var(X) &ge; 0 always</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing variance with expectation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">variance measures spread, expectation measures center &mdash; two independent aspects of a distribution</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting independence in Var(X+Y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X+Y) = Var(X) + Var(Y) requires independence; otherwise add 2&middot;<a href="/probability/covariance" style="${linkStyle}">Cov(X,Y)</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mixing discrete and continuous formulas</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete variables require a sum &Sigma;, continuous variables require an integral &int;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing &sigma; with &sigma;&sup2;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard deviation and variance differ in both value and units; &sigma; = &radic;&sigma;&sup2;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Treating variance as linear</td>
      <td style="padding: 12px 15px; color: #34495e;">scaling squares the constant (Var(aX) = a&sup2;Var(X)); additivity requires independence</td>
    </tr>
  </tbody>
</table>
`

  // summary — capstone: 10 key facts × formula × note
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = E[(X &minus; &mu;)&sup2;]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expected squared deviation from the mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Shortcut form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = E[X&sup2;] &minus; &mu;&sup2;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">algebraically equivalent; often easier to compute</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) &ge; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equals 0 if and only if X is constant</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Standard deviation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&sigma; = &radic;Var(X)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">returns to the original units of X</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Units</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">squared units of X</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e.g., m&sup2; if X is in meters, $&sup2; if X is in dollars</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(aX) = a&sup2;Var(X)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the constant factor comes out squared</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Shifting</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X + b) = Var(X)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adding a constant does not change spread</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum, independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X + Y) = Var(X) + Var(Y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires X, Y independent</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum, general</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X + Y) = Var(X) + Var(Y) + 2&middot;Cov(X,Y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always valid; reduces to the independent case when Cov = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Standard distributions</td>
      <td style="padding: 12px 15px; color: #34495e;">closed-form formulas</td>
      <td style="padding: 12px 15px; color: #34495e;">see the discrete and continuous distribution tables above</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — what variance is,
  // how to calculate it, why squaring, variance of a sum, and variance vs
  // standard deviation. Replaced with the non-linearity traps the notation
  // section and Common Mistakes both flag but no heading states.
  // FAQ pass 2026-10-31: kept all four. Added the largest variance on an
  // interval (fact box under "What Variance Measures"), why the mean is the
  // centre (fact box under "Why Squaring the Distance?"), the n − 1 divisor
  // (one caption under the general case) and Var(X − Y) (pitfall under
  // "Variance of a Sum").
  const faqQuestions = {
    obj1: {
      question: "Why is Var(aX) = a²Var(X) and not aVar(X)?",
      answer: "Because the definition squares the deviation. Scaling X by a scales every deviation by a, and squaring turns that into a². Expectation is linear, so E[aX] = aE[X]; variance is not, and the square is exactly where they part company. The companion rule follows the same way: Var(X + b) = Var(X), since shifting moves the mean along with the values.",
      sectionId: "notation"
    },
    obj2: {
      question: "Do standard deviations add?",
      answer: "No — variances do, standard deviations do not. For independent X and Y, Var(X + Y) = Var(X) + Var(Y), but the standard deviation of the sum is the square root of that total, not the sum of the two standard deviations. This is why algebra is done in σ² even though results are reported in σ.",
      sectionId: "notation"
    },
    obj3: {
      question: "Is E[X²] the same as (E[X])²?",
      answer: "No, and their difference is precisely the variance: Var(X) = E[X²] − (E[X])². Squaring before averaging is not the same as averaging before squaring, because squaring is a curved function that weights large values more heavily. The gap is always non-negative, and it vanishes only when X is constant.",
      sectionId: "calculate"
    },
    obj4: {
      question: "Can variance be negative?",
      answer: "No. Variance is the average of squared deviations, and squares are never negative, so neither is their weighted average. A negative variance is not an unusual case — it is a signal that something went wrong, most often a sign error or a misapplied shortcut formula. Variance is zero only when the variable is constant.",
      sectionId: "mistakes"
    },
    obj5: {
      question: "What is the largest variance a bounded variable can have?",
      answer: "For a variable that never leaves $[a, b]$, the variance is at most $\\frac{(b-a)^2}{4}$, so $\\sigma \\le \\frac{b-a}{2}$. No value lies farther than $\\frac{b-a}{2}$ from the midpoint, and the mean can only do better than the midpoint as a centre. The maximum is reached only by a fair coin between the two ends: a score out of $10$ has $\\sigma \\le 5$, with equality only for scores of $0$ and $10$ half the time each.",
      sectionId: "what"
    },
    obj6: {
      question: "Why is variance measured around the mean and not another point?",
      answer: "Because the mean is the point with the smallest average squared distance. For any centre $c$, $E[(X - c)^2] = \\operatorname{Var}(X) + (\\mu - c)^2$, so every other choice adds the square of its miss. For the shop's sales, with $\\mu = 1.7$ and variance $0.81$, measuring around $2$ gives $0.81 + 0.09 = 0.90$. With plain distances instead of squared ones, the best centre is the [median](!/probability/median#6).",
      sectionId: "square"
    },
    obj7: {
      question: "Why does the sample variance divide by n − 1?",
      answer: "Because the deviations are measured from the sample mean, which is computed from the same data. The sample mean is the point closest to those values in squared distance, closer than the true mean, so the sum of squared deviations comes out too small on average: its expected value is $(n-1)\\sigma^2$, not $n\\sigma^2$. Dividing by $n - 1$ instead of $n$ removes that bias.",
      sectionId: "general"
    },
    obj8: {
      question: "Is Var(X − Y) equal to Var(X) − Var(Y)?",
      answer: "No. A difference is the sum of $X$ and $-Y$, and the factor $-1$ comes out of a variance squared, so for independent variables $\\operatorname{Var}(X - Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$. With variances $4$ and $9$ that is $13$, not $-5$. For two fair dice it is $\\frac{35}{6}$, not $0$. With dependence the covariance enters with a minus sign: $\\operatorname{Var}(X) + \\operatorname{Var}(Y) - 2\\operatorname{Cov}(X, Y)$.",
      sectionId: "sum"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Variance in Probability",
      "description": "Learn variance: definition, calculation methods, why square deviations, properties, variance of sums, standard distributions, standard deviation comparison, common mistakes, and connections to expectation and covariance.",
      "url": "https://www.learnmathclass.com/probability/variance",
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
        "name": "Variance"
      },
      "teaches": [
        "What variance measures: spread around expected value",
        "Notation: Var(X), σ², E[(X-μ)²], squared deviations",
        "How to calculate variance: discrete sums and continuous integrals",
        "Why square the distance: prevents cancellation, emphasizes outliers",
        "Properties: non-negativity, scaling (a²), shifting (no change), additivity",
        "Variance of sums: independent case and covariance term",
        "Variance in standard distributions: binomial, Poisson, normal, uniform, exponential",
        "Variance vs standard deviation: squared units vs original units",
        "Common mistakes: negative variance, forgetting independence, linearity assumptions",
        "Connections: expectation, covariance, linear combinations, distributions"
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
          "name": "Variance",
          "item": "https://www.learnmathclass.com/probability/variance"
        }
      ]
    }
  }

  // Concept introduction (section "definition") — template A, definition last.
  // Running instance: X uniform on {1, 2, 3} and Y uniform on {0, 2, 4}, both
  // with mean 2. Old definition text is kept in sectionsContent.definition,
  // unused; its formula box, formulas link and four passages are carried in
  // unchanged. Section "what" is unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciWorkTable = ciTableOpen(['', 'value', 'distance from mean 2', 'distance squared', 'probability']) +
    ciRow(['X', '1', '−1', '1', '1/3']) +
    ciRow(['X', '2', '0', '0', '1/3'], { shade: true }) +
    ciRow(['X', '3', '+1', '1', '1/3']) +
    ciRow(['Y', '0', '−2', '4', '1/3'], { shade: true }) +
    ciRow(['Y', '2', '0', '0', '1/3']) +
    ciRow(['Y', '4', '+2', '4', '1/3'], { shade: true, last: true }) +
    '</tbody></table>'
  const ciResultTable = ciTableOpen(['', 'average distance (signed)', 'average squared distance']) +
    ciRow(['X', '(−1 + 0 + 1) ÷ 3 = 0', '(1 + 0 + 1) ÷ 3 = 2/3']) +
    ciRow(['Y', '(−2 + 0 + 2) ÷ 3 = 0', '(4 + 0 + 4) ÷ 3 = 8/3'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = E[(X-\\mu)^2]$, spread around the mean
- [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma = \\sqrt{\\operatorname{Var}(X)}$
- [Conditional Variance](!/probability/definitions#conditional_variance) — $\\operatorname{Var}(X \\mid Y = y)$, spread given information
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, used in the variance formula
- [Covariance](!/probability/definitions#covariance) — $\\operatorname{Cov}(X,Y)$, extends variance to two variables`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    definition:{
      title:`What is Variance`,
      content:`
Variance of a [random variable](!/probability/random-variables) is a quantitative characteristic of how far, on average, the outcomes of a [random variable](!/probability/random-variables) fall from what we expect. 

To calculate it, we take each possible outcome, find how far it is from the mean, square that distance, and then average all those squared distances according to the probability of each outcome.

In symbols, with $\\mu$ the mean:

@academic[formula_callout:Variance Definition
$$\\operatorname{Var}(X) = E\\!\\left[(X - \\mu)^2\\right]$$
/probability/formulas#variance_definition]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The squaring step is crucial: it ensures that deviations above and below the mean both contribute positively to the measure, and it emphasizes larger deviations more heavily than smaller ones. A [random variable](!/probability/random-variables) with high variance produces outcomes that tend to be far from its expected value, while low variance indicates outcomes cluster tightly around the mean.

This measure gives us our first quantitative tool for describing not where a distribution is centered, but how spread out or concentrated it is around that center.`,
      before:``,
      after:``,
  
  
    },
    notation:{
      title:`Variance Notation`,
      lead:`A named operator, a squared Greek letter, and its unsquared partner — the exponent in $\\sigma^2$ is not decoration but a units statement, and it is the reason two symbols exist for one idea. All are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$X$, $x$ and the distinction between them come from the [probability function](!/probability/probability-function#notation); the expectation operator $E[\\cdot]$ and the mean $\\mu$ from [expected value notation](!/probability/expected-value#notation).`,
      entries:[
        {
          id:'var-operator',
          tex:`$\\operatorname{Var}(X)$`,
          read:`the variance of X`,
          means:`The spelled-out operator: like $E[\\cdot]$, it consumes a whole random variable and returns one number — the expected squared deviation, $E[(X - \\mu)^2]$, as **What Variance Measures** below explains.`,
          cases:`Print sets it upright and abbreviated — $\\operatorname{Var}$, sometimes $\\operatorname{V}$ or $\\mathbb{V}$; the name is preferred over $\\sigma^2$ in formulas where the argument matters, since $\\operatorname{Var}(aX + b)$ has somewhere to put the transformation.`,
          confusedWith:`Linearity. Constants do not slide out untouched: $\\operatorname{Var}(aX) = a^2\\operatorname{Var}(X)$ and $\\operatorname{Var}(X + b) = \\operatorname{Var}(X)$ — the square in the definition changes both rules, unlike the [expectation](!/probability/expected-value#notation) it is built from.`,
        },
        {
          id:'sigma-squared',
          tex:`$\\sigma^2$`,
          read:`sigma squared — the variance`,
          means:`The parameter-side name, exactly as $\\mu$ names the mean: $\\sigma^2 = \\operatorname{Var}(X)$. Writing the variance as a square is a promise that an unsquared $\\sigma$ exists and means something.`,
          cases:`Subscripts identify the variable — $\\sigma_X^2$ — and the pair $(\\mu, \\sigma^2)$ is what distribution declarations carry, as in the $N(\\mu, \\sigma^2)$ of the [tilde convention](!/probability/random-variables#notation).`,
          sameGlyphElsewhere:`Lowercase sigma is heavily tenanted: [singular values](!/linear-algebra/decompositions/svd#notation) in linear algebra and the [divisor-sum function](!/arithmetic/divisibility/factors#notation) $\\sigma(n)$ in number theory — while capital $\\Sigma$ is the summation operator that computes this very quantity.`,
        },
        {
          id:'sigma-sd',
          tex:`$\\sigma$ · $\\operatorname{SD}(X)$`,
          read:`sigma; the standard deviation`,
          means:`The square root of the variance — and the reason the squared notation matters: $\\sigma$ carries the same units as $X$, while $\\sigma^2$ carries their square. A spread in "dollars squared" is unreportable; the root brings it back.`,
          cases:`Reporting conventions follow the units: results and error bars are quoted in $\\sigma$, while algebra is done in $\\sigma^2$ because variances add for independent variables and standard deviations do not.`,
          confusedWith:`Interchangeability. $\\sigma$ and $\\sigma^2$ are one letter apart and never equal (except at $0$ and $1$) — reading a variance as a standard deviation silently squares or roots the answer, the arithmetic error this notation invites most often.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
  
    what:{
  
      title:`What Variance Measures`,
      content:`
Variance captures how spread out a [random variable's](!/probability/random-variables) outcomes are around its [expected value](!/probability/expected-value). It quantifies the degree of fluctuation, inconsistency, or variability we can expect from the random process.


When a [random variable](!/probability/random-variables) has low variance, its outcomes cluster tightly near the [mean (expected value)](!/probability/expected-value). Most realizations fall close to what we expect. When variance is high, outcomes scatter widely—some fall far above the mean, others far below, creating unpredictability in individual observations.

[Expected value](!/probability/expected-value) alone tells us the center of a distribution but says nothing about reliability or concentration. Two [random variables](!/probability/random-variables) can share the same mean yet behave completely differently: one might produce nearly constant outcomes while the other swings wildly. Variance distinguishes between these cases.

This measure connects directly to uncertainty and risk. Higher variance means greater uncertainty about where any single outcome will land. In practical contexts, variance signals volatility, unreliability, or the potential for surprising deviations from what we anticipate on average.`,
      before:``,
      after:``,
  
    },
//     calculate:{
//       title:`How to Calculate Variance`,
//       content:`
// The variance of a [random variable](!/probability/random-variables) $X$ with [expected value](!/probability/expected-value) $\\mu$ is formally defined as:

// $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$$

// This is the expected value of the squared deviation from the mean.

// A computationally convenient alternative is the shortcut formula:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// This expresses variance as the difference between the expected value of the square and the square of the expected value.

// For discrete random variables, variance is computed as a sum:

// $$\\mathrm{Var}(X) = \\sum_i (x_i - \\mu)^2 p(x_i)$$

// where the sum runs over all possible values $x_i$ with probabilities $p(x_i)$.

// For continuous random variables, variance is computed as an integral:

// $$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$

// where $f(x)$ is the probability density function.

// The choice between sum and integral depends entirely on whether the random variable takes discrete values or ranges continuously. Both formulas express the same concept: averaging squared deviations weighted by probability.

// For more on computing expected values, see the [expected value](!/probability/expected-value) page.`,
//       before:``,
//       after:``,
  
//     },
 
calculate:{
  title:`How to Calculate Variance`,
  content:`
The variance of a [random variable](!/probability/random-variables) $X$ with [expected value](!/probability/expected-value) $\\mu$ is formally defined as:

@academic[formula_callout:Variance Definition
$$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$$
/probability/formulas#variance_definition]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This is the expected value of the squared deviation from the mean.

A computationally convenient alternative is the **shortcut formula**:

@academic[formula_callout:How to Calculate Variance
$$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$]@

This expresses variance as the difference between the expected value of the square and the square of the expected value.

The calculation method depends on whether the random variable is discrete or continuous, and whether we're working from empirical data, a probability function, or a known distribution.
  `,
  before:``,
  after:``,
},

general:{
  title:`Calculating Variance: General Case`,
  content:`
When working with empirical data or tabulated probabilities (rather than a formula), variance is computed directly from observed values and their frequencies.

For a discrete [random variable](!/probability/random-variables) $X$ with observed values $x_1, x_2, \\ldots, x_n$ and corresponding probabilities $p_1, p_2, \\ldots, p_n$:

**Step 1**: Calculate the [mean (expected value)](!/probability/expected-value):
@academic[formula_callout:Calculating Variance: General Case
$$\\mu = \\sum_{i=1}^{n} x_i p_i$$]@

**Step 2**: Calculate variance using the definition:
@academic[formula_callout:Calculating Variance: General Case
$$\\mathrm{Var}(X) = \\sum_{i=1}^{n} (x_i - \\mu)^2 p_i$$]@

Or using the shortcut formula:
@academic[formula_callout:Calculating Variance: General Case
$$\\mathrm{Var}(X) = \\left(\\sum_{i=1}^{n} x_i^2 p_i\\right) - \\mu^2$$]@

@academic[example:Example

Consider a small shop where the number of items sold on a given morning varies randomly. Let $X$ represent the number of items sold. Based on past observations, the probabilities for different sales outcomes are:]@



  `,
  before:``,
  after:`

 This is the same data from the [expected value general case](!/probability/expected-value#general). First, we calculate the mean:

@academic[formula_callout:Calculating Variance: General Case
$$\\mu = E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = 1.7$$]@

Now we calculate how spread out the sales are around this average of 1.7 items.

Using the shortcut formula for variance:

@academic[formula_callout:Calculating Variance: General Case
$$\\mathbb{E}[X^2] = 0^2(0.1) + 1^2(0.3) + 2^2(0.4) + 3^2(0.2) = 0 + 0.3 + 1.6 + 1.8 = 3.7$$]@

@academic[formula_callout:Calculating Variance: General Case
$$\\mathrm{Var}(X) = 3.7 - (1.7)^2 = 3.7 - 2.89 = 0.81$$]@

The variance is 0.81, indicating moderate spread around the mean of 1.7 items.

@academic[pitfall,aside:true,width:35%:Subtracting the mean instead of its square
Taking $\\mathbb{E}[X^2] - \\mu$ gives $3.7 - 1.7 = 2$ for the shop's sales. The shortcut subtracts the squared mean: $3.7 - (1.7)^2 = 3.7 - 2.89 = 0.81$.
[Read more](!#mistakes)]@

The shortcut works with two different averages taken from the same table. The first, $\\mathbb{E}[X^2] = 3.7$, averages the squared values; the second, $\\mu = 1.7$, averages the values themselves and is then squared to $2.89$.

Both quantities are measured in squared items, which is what allows one to be subtracted from the other. The gap between them is the variance, and it is never negative, because averaging the squares always gives at least the square of the average.
  `,
},

discrete:{
  title:`Variance for Discrete Random Variables (PMF)`,
  content:`
When a [discrete random variable](!/probability/random-variables#types) is described by a [probability mass function](!/probability/probability-function) $p(x) = P(X = x)$ given in formula form, variance is computed directly from that function.

@academic[formula_callout:Variance for Discrete Random Variables (PMF)
$$\\mathrm{Var}(X) = \\sum_{x} (x - \\mu)^2 p(x)$$]@

Or using the shortcut formula:

@academic[formula_callout:Variance for Discrete Random Variables (PMF)
$$\\mathrm{Var}(X) = \\sum_{x} x^2 p(x) - \\mu^2$$]@

where the sum runs over all values in the support of $X$.

### Example

Let $X$ have PMF $p(x) = \\frac{x}{10}$ for $x = 1, 2, 3, 4$.

From the [expected value example](!/probability/expected-value#discrete), we know $\\mu = 3$.

Calculate $\\mathbb{E}[X^2]$:

@academic[formula_callout:Variance for Discrete Random Variables (PMF)
$$\\mathbb{E}[X^2] = \\sum_{x=1}^{4} x^2 \\cdot \\frac{x}{10} = \\frac{1}{10}\\sum_{x=1}^{4} x^3 = \\frac{1}{10}(1 + 8 + 27 + 64) = \\frac{100}{10} = 10$$]@

Using the shortcut formula:

@academic[formula_callout:Variance for Discrete Random Variables (PMF)
$$\\mathrm{Var}(X) = 10 - 3^2 = 10 - 9 = 1$$]@

The variance is 1, with standard deviation $\\sigma = \\sqrt{1} = 1$.
  `,
  before:``,
  after:``,
},

continuous:{
  title:`Variance for Continuous Random Variables (PDF)`,
  content:`
When a [continuous random variable](!/probability/random-variables#types) is described by a [probability density function](!/probability/probability-function) $f(x)$, variance is computed using integration.

@academic[formula_callout:Variance for Continuous Random Variables (PDF)
$$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$]@

Or using the shortcut formula:

@academic[formula_callout:Variance for Continuous Random Variables (PDF)
$$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} x^2 f(x) \\, dx - \\mu^2$$]@

### Example

Let $X$ have PDF $f(x) = \\frac{x}{2}$ for $0 \\leq x \\leq 2$.

From the [expected value example](!/probability/expected-value#continuous), we know $\\mu = \\frac{4}{3}$.

Calculate $\\mathbb{E}[X^2]$:

@academic[formula_callout:Variance for Continuous Random Variables (PDF)
$$\\mathbb{E}[X^2] = \\int_{0}^{2} x^2 \\cdot \\frac{x}{2} \\, dx = \\frac{1}{2}\\int_{0}^{2} x^3 \\, dx = \\frac{1}{2} \\cdot \\frac{x^4}{4}\\bigg|_{0}^{2} = \\frac{1}{8}(16) = 2$$]@

Using the shortcut formula:

@academic[formula_callout:Variance for Continuous Random Variables (PDF)
$$\\mathrm{Var}(X) = 2 - \\left(\\frac{4}{3}\\right)^2 = 2 - \\frac{16}{9} = \\frac{18 - 16}{9} = \\frac{2}{9} \\approx 0.222$$]@

The variance is $\\frac{2}{9}$, with standard deviation $\\sigma = \\sqrt{\\frac{2}{9}} = \\frac{\\sqrt{2}}{3} \\approx 0.471$.
  `,
  before:``,
  after:``,
},

individualdist:{
  title:`Variance Formulas for Specific Distributions`,
  content:`
Each standard probability [distribution](!/probability/distributions) has a pre-derived variance formula that bypasses the need for summation or integration. These formulas are established results obtained by applying the general variance definition to each distribution's specific [probability function](!/probability/probability-function).


`,
  before:``,
  after:`
  For derivations and detailed explanations, see each distribution's individual page. Using these formulas is faster and more reliable than computing from scratch.
  
  `,
},


square:{
      title:`Why Squaring the Distance?`,
      content:`
The definition of variance requires squaring each deviation before averaging. This choice is not arbitrary—it serves several mathematical and practical purposes.


First, squaring prevents cancellation. If we simply averaged the raw deviations $(X - \\mu)$ without squaring, positive and negative deviations would cancel each other out, always yielding zero. Squaring ensures all deviations contribute positively to the measure.

Second, squaring emphasizes larger deviations more heavily than smaller ones. A deviation of 10 contributes 100 to the variance, while a deviation of 1 contributes only 1. This makes variance sensitive to outliers and extreme values, which is often desirable when assessing risk or variability.

Third, squaring guarantees non-negativity. Since $(X - \\mu)^2 \\geq 0$ always, variance itself is always non-negative, providing a natural scale for measuring spread.

Finally, squaring leads to algebraically useful identities, particularly the shortcut formula $\\mathbb{E}[X^2] - \\mu^2$. This form connects variance to moments of the distribution and simplifies many theoretical derivations.

Together, these properties make squared deviations the natural choice for quantifying variability in probability theory.`,
      before:``,
      after:``,
  
    },
    properties:{
      title:`Properties of Variance`,
      content:`
Variance behaves according to several fundamental rules that govern how it responds to transformations and combinations of random variables.

**Non-negativity**: Variance is always non-negative. Since it is defined as an expected value of squared terms, and squares are never negative, we have $\\mathrm{Var}(X) \\geq 0$ for any random variable $X$.

**Zero variance implies constancy**: If $\\mathrm{Var}(X) = 0$, then $X$ must be constant—it takes the same value with probability 1. No variability means no randomness.

**Scaling rule**: Multiplying a random variable by a constant $a$ scales its variance by $a^2$:


This quadratic relationship reflects the squaring in the definition. Doubling a random variable quadruples its variance.

**Shifting rule**: Adding a constant $b$ to a random variable does not change its variance:


Shifting all outcomes by the same amount shifts the mean by the same amount, leaving all deviations unchanged.

Together, the two rules give the variance of a linear transformation:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Pulling the constant out unsquared
Taking $a$ out of $\\operatorname{Var}(aX)$ as it is: if the shop earns 5 dollars per item, revenue $5X$ gets $5 \\cdot 0.81 = 4.05$. The factor comes out squared: $\\operatorname{Var}(5X) = 25 \\cdot 0.81 = 20.25$.
[Read more](!#mistakes)]@

In the combined rule the two constants play different parts. The factor $a$ changes the scale of the variable, so every deviation from the mean is stretched by the same factor $a$, and the mean itself moves to $a\\mu$.

The constant $b$ only moves the whole distribution along the line. The values and the mean move together, the deviations stay as they were, and so $b$ leaves no trace in the result. This is the same pattern that appears whenever a variable is converted to new units, such as items to dollars or metres to centimetres.

**Computational formula**: Variance can also be computed from the first two moments:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Independence and additivity**: For independent random variables $X$ and $Y$, variances add:`,
  contentAfterRule1AfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This holds only when the variables are independent. Dependence introduces additional terms.

**Variance is not linear**: Unlike expectation, variance does not distribute linearly over sums. The rule $\\mathrm{Var}(X + Y) \\neq \\mathrm{Var}(X) + \\mathrm{Var}(Y)$ in general makes variance more complex to work with than expectation.

The same definition extends to variance given another variable, and to higher powers of the deviation:

@academic[formula_callout:Conditional Variance Definition
$$\\operatorname{Var}(X \\mid Y = y) = E\\!\\left[(X - E[X \\mid Y = y])^2 \\;\\big|\\; Y = y\\right]$$
/probability/formulas#conditional_variance_definition]@

@academic[formula_callout:kth Central Moment
$$E\\!\\left[(X - \\mu)^k\\right]$$
/probability/formulas#kth_central_moment]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[punchline:Shifting a variable leaves its variance unchanged, while scaling it by $a$ multiplies the variance by $a^2$.]@

`,
      before:``,
      after:``,
  
    },
    sum:{
      title:`Variance of a Sum`,
      content:`
When combining random variables, understanding how their variances interact is essential for probability calculations and statistical modeling.

**Independent case**: When $X$ and $Y$ are independent random variables, the variance of their sum equals the sum of their variances:


@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This result extends to any finite collection of independent variables. For $X_1, X_2, \\ldots, X_n$ independent:


@academic[pitfall,aside:true,width:35%:Subtracting variances for a difference
Writing $\\mathrm{Var}(X - Y) = \\mathrm{Var}(X) - \\mathrm{Var}(Y)$: with variances $4$ and $9$ this gives $-5$, a negative variance. For independent $X$ and $Y$ the variances still add: $\\mathrm{Var}(X - Y) = 4 + 9 = 13$.
[Read more](!#mistakes)]@

Differences of random variables come up as often as sums: the gap between two measurements, a profit computed as revenue minus cost, the change in a quantity from one day to the next. A difference $X - Y$ is the sum of $X$ and $-Y$, so it falls under the same rule.

The second variable then enters with the factor $-1$ in front of it. How that factor behaves inside a variance is settled by the scaling rule from the previous section, applied with $a = -1$.

**General case with dependence**: When $X$ and $Y$ are not independent, an additional term appears:


The quantity $\\mathrm{Cov}(X, Y)$ is the covariance between $X$ and $Y$, which measures how the two variables vary together.

@academic[pitfall,aside:true,width:35%:Adding variances of dependent variables
Adding $\\mathrm{Var}(X) + \\mathrm{Var}(Y)$ when $Y = X$: for the shop's sales, $0.81 + 0.81 = 1.62$. Here $\\mathrm{Cov}(X, X) = 0.81$, so $\\mathrm{Var}(X + X) = 0.81 + 0.81 + 2(0.81) = 3.24$.
[Read more](!#mistakes)]@

When variables are independent, their covariance is zero, recovering the simpler formula.

Whether the covariance term can be left out is a question about how the variables were produced, not about the formula. Two measurements taken on the same person, the sales of the same shop on two neighbouring days, or a variable added to itself all share information, and the covariance between them is part of the variance of their sum.

When $X$ is split by the value of another variable $Y$, the variance decomposes into two parts:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

For a deeper understanding of how variables interact, see the [covariance](!/probability/covariance) page.

@academic[punchline:For independent variables, variances add even for a difference; dependence adds a covariance term that can raise or lower the total.]@`,
      before:``,
      after:``,
  
    },
    distributions:{
      title:`Variance in Standard Distributions`,
      content:`
Many commonly used probability distributions have closed-form expressions for their variance. The formulas below are given without derivation:

**Bernoulli distribution** (parameter $p$):`,
  contentAfterRule5: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


**Binomial distribution** (parameters $n$, $p$):`,
  contentAfterRule5AfterRule6: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
See the [binomial distribution](!/probability/distributions/discrete#binomial) page.

**Poisson distribution** (parameter $\\lambda$):`,
  contentAfterRule5AfterRule6AfterRule7: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
See the [Poisson distribution](!/probability/distributions/discrete#poisson) page.

**Uniform distribution** on $[a, b]$:`,
  contentAfterRule5AfterRule6AfterRule7AfterRule8: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
See the [uniform distribution](!/probability/distributions/continuous#uniform) page.

**Exponential distribution** (parameter $\\lambda$):`,
  contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
See the [exponential distribution](!/probability/distributions/continuous#exponential) page.

**Normal distribution** (parameters $\\mu$, $\\sigma^2$):`,
  contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9AfterRule10: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
See the [normal distribution](!/probability/distributions/continuous#normal) page.`,
      afterMatrix: `Each distribution's page contains derivations and detailed explanations of these variance formulas.`,
      before:``,
      after:``,
  
    },
    sd:{
      title:`Variance vs Standard Deviation`,
      content:`
Variance and standard deviation measure the same underlying concept—spread around the mean—but they differ in their units and interpretability.

Variance is expressed in squared units. If a random variable $X$ measures distance in meters, then $\\mathrm{Var}(X)$ is measured in square meters. If $X$ represents dollars, variance has units of dollars squared. This makes variance mathematically convenient but harder to interpret in practical contexts.

Standard deviation, denoted $\\sigma$, returns to the original scale by taking the square root of variance:

@academic[formula_callout:Standard Deviation Definition
$$\\sigma = \\sqrt{\\mathrm{Var}(X)}$$
/probability/formulas#standard_deviation_definition]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Adding standard deviations
For independent $X$ and $Y$ with $\\sigma_X = 3$ and $\\sigma_Y = 4$, adding gives $\\sigma_{X+Y} = 7$. The variances add, not the roots: $\\sigma_{X+Y} = \\sqrt{9 + 16} = 5$.
[Read more](!#mistakes)]@

Because standard deviation shares the same units as the random variable itself, it provides a more intuitive sense of typical deviation magnitude. A standard deviation of 5 meters directly describes spread in meters, while a variance of 25 square meters requires mental conversion.

Both measures contain the same information—knowing one determines the other. Variance appears more naturally in theoretical derivations and algebraic manipulations, while standard deviation proves more useful for interpretation and communication of results.

`,
      before:``,
      after:``,
  
    },
    mistakes:{
      title:`Common Mistakes`,
      content:`
Several misconceptions about variance appear frequently when working with probability calculations and statistical reasoning.

**Thinking variance can be negative**: Since variance is defined as an expected value of squared terms, it is always non-negative. A negative variance is mathematically impossible and signals a calculation error.

**Confusing variance with expectation**: Variance measures spread, not center. A random variable can have high expected value with low variance, or low expected value with high variance. The two quantities describe different aspects of a distribution and should not be conflated.

**Forgetting independence when summing variances**: The rule $\\mathrm{Var}(X + Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y)$ holds only when $X$ and $Y$ are independent. Applying this formula to dependent variables produces incorrect results. When dependence exists, covariance must be included.

**Mixing discrete and continuous formulas**: Discrete random variables require sums while continuous random variables require integrals. Using the wrong computational approach leads to meaningless expressions or incorrect values.

**Confusing standard deviation with variance**: Because standard deviation is the square root of variance, the two are related but not interchangeable. Failing to distinguish between $\\sigma$ and $\\sigma^2$ corrupts calculations and interpretations, especially when scaling or transforming variables.

**Assuming variance behaves linearly**: Unlike expectation, variance does not satisfy $\\mathrm{Var}(aX + bY) = a\\mathrm{Var}(X) + b\\mathrm{Var}(Y)$ in general. The scaling rule involves squaring constants, and additivity requires independence. Treating variance as linear leads to systematic errors.

**Subtracting the mean instead of its square**

The shortcut formula $\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$ is applied, but the mean is subtracted as it is, without being squared.

Wrong working, for the shop's sales from the general case:
$$\\mathbb{E}[X^2] = 3.7, \\quad \\mu = 1.7, \\quad \\mathrm{Var}(X) = 3.7 - 1.7 = 2$$

Right working: the mean is squared before it is subtracted.
$$\\mathrm{Var}(X) = 3.7 - (1.7)^2 = 3.7 - 2.89 = 0.81$$

Why it happens: the formula holds two quantities that look alike, $\\mathbb{E}[X^2]$ and $\\mu^2$. After the work of computing $\\mathbb{E}[X^2]$, the second square is easy to drop.

How to check: compare units. $\\mathbb{E}[X^2]$ is in squared items and $\\mu$ is in items, so they cannot be subtracted. Or compute once from the definition: $(0 - 1.7)^2(0.1) + (1 - 1.7)^2(0.3) + (2 - 1.7)^2(0.4) + (3 - 1.7)^2(0.2) = 0.289 + 0.147 + 0.036 + 0.338 = 0.81$.

**Subtracting variances for a difference**

The variance of a difference $X - Y$ is needed, and the rule for sums is applied with a minus sign in place of the plus.

Wrong working, for independent $X$ and $Y$ with $\\mathrm{Var}(X) = 4$ and $\\mathrm{Var}(Y) = 9$:
$$\\mathrm{Var}(X - Y) = \\mathrm{Var}(X) - \\mathrm{Var}(Y) = 4 - 9 = -5$$

Right working: write the difference as a sum and use the scaling rule with $a = -1$.
$$\\mathrm{Var}(X - Y) = \\mathrm{Var}(X) + (-1)^2\\,\\mathrm{Var}(Y) = 4 + 9 = 13$$

Why it happens: for expectation the minus sign carries through, $E[X - Y] = E[X] - E[Y]$, and the same habit is applied to variance. Subtracting a variable adds uncertainty just as adding one does.

How to check: a negative result is impossible, so it always signals an error. For two independent fair dice, the wrong rule gives $\\mathrm{Var}(X - Y) = 0$, yet $X - Y$ clearly varies from $-5$ to $5$; its actual variance is $\\frac{35}{12} + \\frac{35}{12} = \\frac{35}{6}$.

**Adding standard deviations**

The spread of a sum of independent variables is needed in standard-deviation form, and the two standard deviations are added directly.

Wrong working, for independent $X$ and $Y$ with $\\sigma_X = 3$ and $\\sigma_Y = 4$:
$$\\sigma_{X+Y} = 3 + 4 = 7$$

Right working: add the variances, then take the square root.
$$\\mathrm{Var}(X + Y) = 3^2 + 4^2 = 25, \\quad \\sigma_{X+Y} = \\sqrt{25} = 5$$

Why it happens: standard deviations are the numbers that get reported, so they are the ones at hand. But the addition rule belongs to variances; for independent variables, standard deviations combine like the two shorter sides of a right triangle, not like lengths laid end to end.

How to check: for independent variables, $\\sigma_{X+Y}$ is never larger than $\\sigma_X + \\sigma_Y$ and never smaller than the larger of the two. Here $5$ lies between $4$ and $7$; the sum $7$ would be reached only if the two variables moved in perfect step, which independent variables do not.`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Concepts`,
      content:`
Variance does not exist in isolation—it connects to numerous other ideas in probability theory and statistics, forming part of a broader framework for understanding randomness.

[Expectation](!/probability/expected-value) (Expected Value): 

Variance is built directly from expectation. The formula $\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$ defines variance as an expected value, making it a second-order moment of the distribution. Understanding expectation is prerequisite to understanding variance. See the [expected value](!/probability/expected-value) page.

 
[Covariance](!/probability/covariance): 
When working with multiple random variables, covariance extends the concept of variance to measure how two variables vary together. Variance is actually a special case of covariance: 

@academic[formula_callout:Connections to Other Probability Concepts
$$\\mathrm{Var}(X) = \\mathrm{Cov}(X, X)$$]@

See the [covariance](!/probability/covariance) page.

**[Linear combinations](!/probability/variance#sum)**: Variance plays a central role in analyzing weighted sums of random variables, particularly through formulas like
 
@academic[formula_callout:Variance of Linear Transform
$$\\mathrm{Var}(aX + b) = a^2\\mathrm{Var}(X)$$ 
/probability/formulas#variance_of_linear_transform]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
 
 and rules for variance of sums. These appear throughout statistical modeling and experimental design.

[Probability distributions](!/probability/distributions): Every named distribution has an associated variance that characterizes its spread. Knowing the variance formula for distributions like binomial, normal, or Poisson allows quick analysis without recalculating from first principles. [Distribution pages](!/probability/distributions) provide these formulas and their derivations.

Together, these connections show that variance is not merely a standalone measure but a fundamental quantity that links together many essential concepts in probability theory.`,
      before:``,
      after:``,
  
    },

    summary:{
      title:`Variance at a Glance`,
      content:`The preceding sections covered variance through several lenses: its definition, its calculation in discrete and continuous settings, the rules for scaling, shifting and summing, and its relation to the standard deviation. This summary collects the most-used facts in ten rows, each with a short note on where it comes from and a link to its section.

The first rows give the definition, the shortcut form, the sign, the standard deviation and the squared units. The rules follow: scaling brings the constant out squared, shifting changes nothing, and sums add the variances for independent variables or carry a covariance term in general. The last row points to the distribution formulas above.`,
      formulaSheetAfter: `Two rules cause most slips: a constant factor comes out squared, and variances add only for independent variables. Check both before simplifying, and take the square root at the end when the answer should be in the units of the variable.`,
      before:``,
      after:``,
    },


    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Understanding Variance in Probability",
    content: `
When working with probability distributions and random variables, understanding central tendency through measures like the mean or expected value tells only part of the story. Equally important is understanding how data spreads around that center—a concept captured by variance. Variance sits at the heart of statistical analysis, connecting to numerous other fundamental concepts including standard deviation, covariance, and the broader theory of statistical dispersion. It provides the mathematical foundation for measuring risk in finance, quantifying uncertainty in predictions, and comparing the behavior of different probability distributions. Together with the mean, variance forms one of the two pillars that characterize many common distributions, from the binomial to the normal distribution, making it an indispensable tool for anyone working with probabilistic models or analyzing data.
`
  }


const generalTable=`
 <table style="border-collapse: collapse; margin: 20px auto; font-family: Arial, sans-serif; font-size: 16px;">
  <thead>
    <tr style="background-color: #f0f0f0;">
      <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">x (items sold)</th>
      <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0</th>
      <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">1</th>
      <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">2</th>
      <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">3</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center; font-weight: 600;">P(X = x)</td>
      <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.1</td>
      <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.3</td>
      <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.4</td>
      <td style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">0.2</td>
    </tr>
  </tbody>
</table>
`


const discreteVarianceFormulasData = {
  tableTitle: 'Variance Formulas for Discrete Distributions',
  rows: [
    {
      distribution: '[Discrete Uniform](!/probability/distributions/discrete/uniform#7)',
      formula: `\\mathrm{Var}(X) = \\frac{(b-a+1)^2 - 1}{12}`,
      parameters: '$a$ = minimum value, $b$ = maximum value'
    },
    // {
    //   distribution: 'Bernoulli',
    //   formula: '\\mathrm{Var}(X) = p(1-p)',
    //   parameters: '$p$ = probability of success'
    // },
    {
      distribution: '[Binomial](!/probability/distributions/discrete/binomial#7)',
      formula: '\\mathrm{Var}(X) = np(1-p)',
      parameters: '$n$ = number of trials, $p$ = probability of success'
    },
    {
      distribution: '[Geometric](!/probability/distributions/discrete/geometric#7)',
      formula: '\\mathrm{Var}(X) = \\frac{1-p}{p^2}',
      parameters: '$p$ = probability of success on each trial'
    },
    {
      distribution: '[Negative Binomial](!/probability/distributions/discrete/negative-binomial#7)',
      formula: '\\mathrm{Var}(X) = \\frac{r(1-p)}{p^2}',
      parameters: '$r$ = number of successes needed, $p$ = probability of success'
    },
    {
      distribution: '[Hypergeometric](!/probability/distributions/discrete/hypergeometric#7)',
      formula: '\\mathrm{Var}(X) = n\\frac{K}{N}\\frac{N-K}{N}\\frac{N-n}{N-1}',
      parameters: '$n$ = sample size, $K$ = successes in population, $N$ = population size'
    },
    {
      distribution: '[Poisson](!/probability/distributions/discrete/poisson#7)',
      formula: '\\mathrm{Var}(X) = \\lambda',
      parameters: '$\\lambda$ = average rate of occurrence per interval'
    }
  ]
};


const continuousVarianceFormulasData = {
  tableTitle: 'Variance Formulas for Continuous Distributions',
  rows: [
    {
      distribution: '[Continuous Uniform](!/probability/distributions/continuous/uniform#8)',
      formula: '\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}',
      parameters: '$a$ = lower bound of interval, $b$ = upper bound of interval'
    },
    {
      distribution: '[Exponential](!/probability/distributions/continuous/exponential#8)',
      formula: '\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}',
      parameters: '$\\lambda$ = rate parameter (events per unit time)'
    },
    {
      distribution: '[Normal](!/probability/distributions/continuous/normal#8)',
      formula: '\\mathrm{Var}(X) = \\sigma^2',
      parameters: '$\\mu$ = mean (location parameter), $\\sigma^2$ = variance parameter'
    }
  ]
};


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const lsPx = (x, w) => x / w * 388;
  const lsTp = [[1, 0.8, 0.6], [2, 0.5, 0.3], [3, 0.1, 0.1]];
  const lsTpBars = [].concat(
    lsTp.map(([x, c]) => ({ from: 0, to: c, color: 'g', dx: lsPx(x, 6.5) - 5 })),
    lsTp.map(([x, c, w]) => ({ from: 0, to: c * w, color: 'r', dx: lsPx(x, 6.5) + 5 })),
    [{ from: 0, to: 0.48, color: 'r', dx: lsPx(5, 6.5) }, { from: 0.48, to: 0.63, color: 'f', dx: lsPx(5, 6.5) }, { from: 0.63, to: 0.64, color: 'g', dx: lsPx(5, 6.5) }]);
  const lsVarBars = [].concat(
    [1, 2, 3, 4].map((x) => ({ from: 0, to: (x - 3) * x / 10, color: 'f', dx: lsPx(x, 5.5) - 5 })),
    [1, 2, 3, 4].map((x) => ({ from: 0, to: (x - 3) ** 2 * x / 10, color: 'r', dx: lsPx(x, 5.5) + 5 })));
  const fpVarSquare = { kind: 'pieces', svgTitle: 'For p(x) = x/10 on 1 to 4 with mean 3: the weighted deviations -0.2, -0.2, 0, 0.4 sum to 0; the weighted squared deviations 0.4, 0.2, 0, 0.4 sum to the variance 1', xRange: [-0.5, 5], yRange: [-0.3, 0.5], yStep: 0.25, xLetter: 'x', yLetter: ' ',
    pieces: [{ fn: () => 0, from: -0.5, to: -0.5, ends: [null, null], color: 'g' }],
    yBars: lsVarBars,
    notes: [{ x: 2.3, y: -0.08, text: 'p(x) = x/10, mean 3', pos: 'e' }, { x: 2.3, y: -0.14, text: 'blue: (x − 3) · p(x), sum 0', pos: 'e', color: 'f' }, { x: 2.3, y: -0.2, text: 'amber: (x − 3)² · p(x), sum 1', pos: 'e', color: 'r' }],
    caption: 'Raw deviations cancel; squared ones add up to the variance' };
  const conceptIntroFigures = {
    low: varianceDiagrams.low,
    high: varianceDiagrams.high,
    outliers: varianceDiagrams.outliers,
    workTable: ciWorkTable,
    resultTable: ciResultTable,
  };

  const demoUnits = {
    u_notation_0: demoUnitFrame({
      svg: varianceDiagrams.default,
      caption: 'A dataset around its mean of 20',
      text: 'Variance measures how far the points scatter around the mean: each deviation is squared and the squares are averaged, so points far from 20 count far more than points near it. A tight cluster gives a small value, a wide scatter a large one. Drag the points and watch the variance respond on the',
      href: '/probability/visual-tools/variance',
      linkText: 'variance visualizer',
    }),
    u_general_1: demoUnitFrame({
      svg: varianceDiagrams.sample,
      caption: 'The same dataset with the sample variance',
      text: 'When the values are observed data rather than a known distribution, the squared deviations are averaged over n minus 1 instead of n, which raises the result slightly to correct for estimating the mean from the same data. The picture is unchanged, only the divisor differs. Toggle between population and sample variance on the',
      href: '/probability/visual-tools/variance',
      linkText: 'variance visualizer',
    }),
    u_sd_2: demoUnitFrame({
      svg: varianceDiagrams.high,
      caption: 'A high-variance dataset',
      text: 'Variance is in squared units, so a wide scatter produces a number far larger than any deviation in the picture; the standard deviation is its square root and returns to the original units, matching the typical distance from the mean that the eye sees. Compare the two readings on the',
      href: '/probability/visual-tools/variance',
      linkText: 'variance visualizer',
    }),
    varSquare: demoUnitFrame({
      svg: renderFunctionPlotV4(fpVarSquare),
      caption: 'Why the deviations are squared',
      text: 'The page\'s example: p(x) = x/10 on 1, 2, 3, 4, with mean 3. Blue bars: each deviation times its probability, (x &#8722; 3)p(x) = &#8722;0.2, &#8722;0.2, 0, 0.4. They cancel exactly, as they must for any distribution, so their sum says nothing about spread. Amber bars: the squared deviations times their probabilities, 0.4, 0.2, 0, 0.4. None is negative, and they add up to the variance, 1.',
    }),
  };

  // PropertySheet (properties): variance-expectation-moves
  const varianceExpectationMoves = {
    header: {
      kicker: 'variance and expected value',
      title: 'The same moves, done to E and to Var',
      lede: 'Expectation passes through sums for any variables; variance only for independent ones.',
    },
    labels: { property: 'Move', notCovered: 'not on this page' },
    verdicts: {
      exact: { label: 'Always', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
      indep: { label: 'If independent', color: '#06357A', bg: '#e8eefc', mark: 'half' },
    },
    subjects: [
      { id: 'e', label: 'Expected value' },
      { id: 'v', label: 'Variance' },
    ],
    groups: [{ properties: [
      { id: 'const', name: 'A constant', note: '$c$', cells: {
        e: { verdict: 'exact', text: '$E[c] = c$' },
        v: { verdict: 'exact', text: '$\\operatorname{Var}(c) = 0$' },
      } },
      { id: 'shift', name: 'Shift', note: '$X + b$', cells: {
        e: { verdict: 'exact', text: '$E[X + b] = E[X] + b$' },
        v: { verdict: 'exact', text: '$\\operatorname{Var}(X + b) = \\operatorname{Var}(X)$' },
      } },
      { id: 'scale', name: 'Scaling', note: '$aX$', cells: {
        e: { verdict: 'exact', text: '$E[aX] = a\\,E[X]$' },
        v: { verdict: 'exact', text: '$\\operatorname{Var}(aX) = a^2 \\operatorname{Var}(X)$',
          detailsLabel: 'Example', details: 'Revenue of 5 dollars per item: $\\operatorname{Var}(5X) = 25 \\cdot 0.81 = 20.25$, not $5 \\cdot 0.81 = 4.05$.' },
      } },
      { id: 'sum', name: 'Sum', note: '$X + Y$', cells: {
        e: { verdict: 'exact', text: '$E[X] + E[Y]$, even if dependent' },
        v: { verdict: 'indep', text: '$\\operatorname{Var}(X) + \\operatorname{Var}(Y)$',
          detailsLabel: 'Why', details: 'Dependence introduces additional terms, so variance does not distribute over sums in general.' },
      } },
      { id: 'prod', name: 'Product', note: '$XY$', cells: {
        e: { verdict: 'indep', text: '$E[X]\\,E[Y]$' },
      } },
    ] }],
    footnote: 'Shifting moves the mean but not the spread; scaling by $a$ multiplies the spread by $a^2$.',
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Aspect', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'note', label: 'Note' },
    ],
    rows: [
      { name: 'Definition', formula: '$\\operatorname{Var}(X) = E\\!\\left[(X - \\mu)^2\\right]$', note: 'expected squared deviation from the mean',
        sub: 'The average squared distance from $\\mu$, from [what is variance](!#definition).' },
      { name: 'Shortcut form', formula: '$\\operatorname{Var}(X) = E[X^2] - \\mu^2$', note: 'algebraically equivalent; often easier to compute',
        sub: 'The mean of the squares minus the square of the mean, as [how to calculate variance](!#calculate) shows.' },
      { name: 'Sign', formula: '$\\operatorname{Var}(X) \\geq 0$', note: 'equals $0$ if and only if $X$ is constant',
        sub: 'An average of squares is never negative, one of the [properties of variance](!#properties).' },
      { name: 'Standard deviation', formula: '$\\sigma = \\sqrt{\\operatorname{Var}(X)}$', note: 'returns to the original units of $X$',
        sub: 'The square root of the variance, compared with it in [variance vs standard deviation](!#sd).' },
      { name: 'Units', formula: 'squared units of $X$', note: 'square meters if $X$ is in meters, square dollars if $X$ is in dollars',
        sub: 'Squaring the deviations squares their units too, as [variance vs standard deviation](!#sd) explains.' },
      { name: 'Scaling', formula: '$\\operatorname{Var}(aX) = a^2 \\operatorname{Var}(X)$', note: 'the constant factor comes out squared',
        sub: 'Multiplying the variable stretches every deviation, from [properties of variance](!#properties).' },
      { name: 'Shifting', formula: '$\\operatorname{Var}(X + b) = \\operatorname{Var}(X)$', note: 'adding a constant does not change spread',
        sub: 'The values and the mean move together, so the deviations stay as they were ([properties of variance](!#properties)).' },
      { name: 'Sum, independent', formula: '$\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$', note: 'requires $X$, $Y$ independent',
        sub: 'Variances add only for independent variables, as [variance of a sum](!#sum) shows.' },
      { name: 'Sum, general', formula: '$\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y) + 2\\operatorname{Cov}(X, Y)$', note: 'always valid; reduces to the independent case when $\\operatorname{Cov} = 0$',
        sub: 'The covariance term carries the dependence, from [variance of a sum](!#sum).' },
      { name: 'Standard distributions', formula: 'closed-form formulas', note: 'see the discrete and continuous distribution tables above',
        sub: 'Each named distribution has its own variance formula, collected in [variance formulas for specific distributions](!#individualdist).' },
    ],
  };

  return {
    props: {
      pageTheorems,
    formulaSummaryData,
    varianceExpectationMoves,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      faqQuestions,
      generalTable,
      discreteVarianceFormulasData,
      continuousVarianceFormulasData,
      calculateTable,
      sdTable,
      mistakesTable,
      summaryTable,
      schemas,
      seoData: {
        title: "Variance: Measuring Spread in Probability | Learn Math Class",
        description: "Learn variance: definition, calculation methods, why square deviations, properties, variance of sums, standard distributions, standard deviation comparison, common mistakes, and connections to expectation and covariance.",
        keywords: keyWords.join(", "),
        url: "/probability/variance",
        name: "Variance in Probability"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function VariancePage({ pageTheorems,  formulaSummaryData,varianceExpectationMoves, 
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  generalTable,
  discreteVarianceFormulasData,
  continuousVarianceFormulasData,
  calculateTable,
  sdTable,
  mistakesTable,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciPair = (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 14px' }}>
      {[['low', 'tightly grouped'], ['high', 'widely scattered']].map(([k, label]) => (
        <div key={k} style={{ textAlign: 'center' }}>
          <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[k] }} />
          <div style={{ fontWeight: 700, color: '#06357a', fontSize: '15px', margin: '-4px 0 6px' }}>{label}</div>
        </div>
      ))}
    </div>
  )

  // "What is Variance" concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Two sets of results can share a centre and still behave very differently.`,
        content: `The [expected value](!/probability/expected-value) says where results balance. It says nothing about whether they huddle close to that point or scatter far from it — and a steady result and a wild one can balance in the same place. Something has to measure the scatter.`,
        visual: ciPair,
        caption: `Two data sets with about the same mean, around $21$: one grouped near it, one spread out. These are frozen states of the [variance visualizer](!/probability/visual-tools/variance).`,
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Measuring spread by hand starts with each value's distance from the mean.`,
        content: [
          `Take $X$, equally likely to be $1$, $2$ or $3$, and $Y$, equally likely to be $0$, $2$ or $4$. Both have mean $2$. Record how far each value lies from $2$.`,
          ciTable('workTable'),
          `Averaging the signed distances gives nothing useful — but averaging the squared distances separates the two at once.`,
          ciTable('resultTable'),
          `$Y$ spreads four times as much as $X$ by this measure: $\\frac{8}{3}$ against $\\frac{2}{3}$.`,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing in that recipe was chosen: the signed distances always cancel, so they had to be made positive.`,
        content: [
          `Distances below the mean are negative and distances above are positive, and around the mean they always balance — that is what being the mean means. Their average is $0$ for every distribution, so it cannot tell $X$ from $Y$. Squaring makes every distance count.`,
          `The squaring step is crucial: it ensures that deviations above and below the mean both contribute positively to the measure, and it emphasizes larger deviations more heavily than smaller ones. A [random variable](!/probability/random-variables) with high variance produces outcomes that tend to be far from its expected value, while low variance indicates outcomes cluster tightly around the mean.`,
          `To calculate it, we take each possible outcome, find how far it is from the mean, square that distance, and then average all those squared distances according to the probability of each outcome.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `[Variance](!/probability/definitions#variance) of a [random variable](!/probability/random-variables) is a quantitative characteristic of how far, on average, the outcomes of a [random variable](!/probability/random-variables) fall from what we expect.  In symbols, with $\\mu$ the mean:`,
        formula: `@academic[formula_callout:Variance Definition
$$\\operatorname{Var}(X) = E\\!\\left[(X - \\mu)^2\\right]$$
/probability/formulas#variance_definition]@
`,
        footer: `@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
      },
      {
        id: 'kind',
        lead: `Variance is a single number, never negative, measured in squared units.`,
        content: [
          `It is $0$ only when there is no spread at all — a variable that always gives the same value — and grows as results scatter. Because distances are squared, its units are squared too: if $X$ is measured in metres, its variance is in square metres.`,
          `This measure gives us our first quantitative tool for describing not where a distribution is centered, but how spread out or concentrated it is around that center.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Squared distances generalize; two consequences of squaring need care.`,
        content: `What generalizes: the probability-weighted average of squared distances, for any random variable. What follows from squaring: the units are squared, which is why the [standard deviation](!/probability/variance#sd), the square root of variance, is used to state spread in the original units. And large distances dominate: one value far from the rest can inflate the variance more than everything else together.`,
        visual: ciSvg('outliers'),
        caption: `Six values close together and one far away: the single distant value contributes most of the variance.`,
      },
      {
        id: 'exit',
        content: `The rest of the page explains what variance measures in practice, its notation, how to calculate it for discrete and continuous variables, why the deviation is squared, its properties, the variance of sums, the variances of common distributions, and the standard deviation.`,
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
        id:'definition',
        title:sectionsContent.definition.title,
        link:'',
        content:[
            <ConceptIntro key={'definition-intro'} data={conceptIntro} />,
        ]
    },
  
    {
        id:'what',
        title:sectionsContent.what.title,
        link:'',
        content:[
            sectionsContent.what.content,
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
            sheet={probSpreadNotationSheet}
            current={'/probability/variance'}
          />,
                  <div key={'unit-u_notation_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_notation_0 }} />,
          `The formula behind this picture is given next.`,
        ]
    },
    // {
    //     id:'calculate',
    //     title:sectionsContent.calculate.title,
    //     link:'',
    //     content:[
    //         sectionsContent.calculate.content,
    //     ]
    // },


    {
    id:'calculate',
    title:sectionsContent.calculate.title,
    link:'',
    content:[
        sectionsContent.calculate.content,
        <DiagramFrameV2
          key={'feature-matrix-variance-how-calculate-variance-matrix'}
          id="variance-how-calculate-variance-matrix"
          title="How to Calculate Variance"
          source="/probability/variance"
          related={false}
        >
          <FeatureMatrix data={fm_calculateTable} />
        </DiagramFrameV2>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the variance of a random variable](!/probability/random-variables/methods/variance) →@`,
    ]
},
{
    id:'general',
    title:sectionsContent.general.title,
    link:'',
    content:[
        sectionsContent.general.content,
       
          <div style={{transform:'scale(1.15)'}} dangerouslySetInnerHTML={{ __html: generalTable }} key="table" />,
           sectionsContent.general.after,
              <div key={'unit-u_general_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_general_1 }} />,
          `A PMF given by formula allows a direct computation instead.`,
        ]
},
{
    id:'discrete',
    title:sectionsContent.discrete.title,
    link:'',
    content:[
        sectionsContent.discrete.content,
    ]
},
{
    id:'continuous',
    title:sectionsContent.continuous.title,
    link:'',
    content:[
        sectionsContent.continuous.content,
    ]
},
{
    id:'individualdist',
    title:sectionsContent.individualdist.title,
    link:'',
    content:[
        sectionsContent.individualdist.content,
           <GenericTable key={'discrete-expected-values'} tableData={discreteVarianceFormulasData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
         
            <GenericTable key={'continuous-expected-values'} tableData={continuousVarianceFormulasData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
           sectionsContent.individualdist.after,
    ]
},
    {
        id:'square',
        title:sectionsContent.square.title,
        link:'',
        content:[
            sectionsContent.square.content,
                  <div key={'unit-varSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.varSquare }} />,
            `The farthest value, x = 1, has the smallest weight but still contributes as much as x = 4.`,
            <DiagramFrameV2
              key={'four-sides-variance-why-squaring'}
              id="variance-why-squaring"
              title="Why Squaring the Distance?"
              source="/probability/variance"
              related={false}
            >
              <SWOTAnalysisV2 data={sw_whySquare} />
            </DiagramFrameV2>,
        ]
    },
    {
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
            sectionsContent.properties.content,
            <Theorem key={'thm-variance-linear-transform'} id="variance-linear-transform" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.properties.contentAfterRule2,
            <Theorem key={'thm-variance-computational'} id="variance-computational" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.properties.contentAfterRule1,
            <Theorem key={'thm-variance-of-sum'} id="variance-of-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.properties.contentAfterRule1AfterRule3,
            `The rules above, set beside the matching rules for [expected value](!/probability/expected-value). Each row is one move made on the random variable; the two columns show what it does to the mean and to the spread.`,
            <DiagramFrameV2
              key={'properties-propsheet'}
              id="variance-expectation-moves"
              title="The same moves, done to E and to Var"
              source="/probability/variance"
            >
              <PropertySheet data={varianceExpectationMoves} />
            </DiagramFrameV2>,
            `Only the sum row splits. Expectation adds for any two variables, while variance adds only when they are independent; with dependence the extra terms are the covariance, worked out in the [variance of a sum](!#sum).`,
        ]
    },
    {
        id:'sum',
        title:sectionsContent.sum.title,
        link:'',
        content:[
            sectionsContent.sum.content,
            <Theorem key={'thm-law-of-total-variance'} id="law-of-total-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.sum.contentAfterRule4,
        ]
    },
    {
        id:'distributions',
        title:sectionsContent.distributions.title,
        link:'',
        content:[
            sectionsContent.distributions.content,
            <Theorem key={'thm-bernoulli-variance'} id="bernoulli-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.distributions.contentAfterRule5,
            <Theorem key={'thm-binomial-variance'} id="binomial-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.distributions.contentAfterRule5AfterRule6,
            <Theorem key={'thm-poisson-variance'} id="poisson-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.distributions.contentAfterRule5AfterRule6AfterRule7,
            <Theorem key={'thm-continuous-uniform-variance'} id="continuous-uniform-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.distributions.contentAfterRule5AfterRule6AfterRule7AfterRule8,
            <Theorem key={'thm-exponential-variance'} id="exponential-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.distributions.contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9,
            <Theorem key={'thm-normal-variance'} id="normal-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.distributions.contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9AfterRule10,
            <DiagramFrameV2
              key={'feature-matrix-standard-distribution-variances'}
              id="standard-distribution-variances"
              title="Variance of six standard distributions"
              source="/probability/variance"
              related={false}
              before={"The six formulas above side by side: each distribution's parameters and its variance, with the page that derives it."}
              after={"For the Poisson and the normal distribution the variance is one of the parameters itself; the other four build it from theirs."}
            >
              <FeatureMatrix data={featureMatrixData} />
            </DiagramFrameV2>,
            sectionsContent.distributions.afterMatrix,
        ]
    },
    {
        id:'sd',
        title:sectionsContent.sd.title,
        link:'',
        content:[
            sectionsContent.sd.content,
            <DiagramFrameV2
              key={'feature-matrix-variance-variance-vs-standard-deviation-matrix'}
              id="variance-variance-vs-standard-deviation-matrix"
              title="Variance vs Standard Deviation"
              source="/probability/variance"
              related={false}
            >
              <FeatureMatrix data={fm_sdTable} />
            </DiagramFrameV2>,
                  <div key={'unit-u_sd_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_sd_2 }} />,
          `Common mistakes about variance are collected next.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the standard deviation of a random variable](!/probability/random-variables/methods/standard-deviation) →@`,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
            sectionsContent.mistakes.content,
            <DiagramFrame
              key={'mistake-fix-variance-common-mistakes'}
              id="variance-common-mistakes"
              title="Common Mistakes with Variance"
              source="/probability/variance"
              related={false}
            >
              <MistakeFix data={conceptMistakesLedger} variant="ledger" />
            </DiagramFrame>,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
            sectionsContent.connections.content,
            <DiagramFrameV2
              key={'concept-map-variance-connections'}
              id="variance-connections"
              title="Connections to Other Probability Concepts"
              source="/probability/variance"
              related={false}
            >
              <ConceptMap data={cm_variancePath} variant="path" />
            </DiagramFrameV2>,
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:'',
        content:[
            sectionsContent.summary.content,
            <DiagramFrameV2
              key={'formula-summary'}
              id="variance-formula-summary"
              title="Variance formulas"
              source="/probability/variance"
              related={{ href: '/probability/formulas', label: 'All probability formulas' }}
              after={sectionsContent.summary.formulaSheetAfter}
            >
              <FormulaSheet data={formulaSummaryData} variant="card" />
            </DiagramFrameV2>,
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
        title:`Variance FAQ`,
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
   {/* <GenericNavbar/> */}
   <br/>
   <br/>
   <br/>
   <br/>
    <OperaSidebar 
           side='right'
           // topOffset='65px' 
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <br/>
   <br/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Variance in Probability</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Probability Section"/>
   <LessonLinks url="/probability/variance" />
   <br/>
   <br/>
   <br/>
    <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          //  "#f2f2f2"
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