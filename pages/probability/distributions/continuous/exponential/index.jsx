
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import ExponentialDistribution from '@/app/components/visualizations/probability/continuous-distribution/ExponentialDistribution'
// import ExponentialDistributionCDF from '@/app/components/visualizations/probability/continuous-distribution/CDF/ExponentialDistributionCDF'
// import ExponentialDistributionCalculator from '@/app/components/calculators/probability/distributions/continuous/ExponentialDistributionCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'exponential distribution',
//     'exponential distribution formula',
//     'exponential probability distribution',
//     'memoryless property',
//     'waiting time distribution',
//     'exponential PDF',
//     'exponential CDF',
//     'rate parameter lambda',
//     'Poisson process waiting time',
//     'exponential distribution mean',
//     'exponential distribution variance',
//     'survival function',
//     'hazard rate',
//     'continuous probability distribution'
//   ]

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Exponential Distribution](!/probability/definitions#exponential_distribution) — waiting time between events at constant rate $\\lambda$
// - [Poisson Distribution](!/probability/definitions#poisson_distribution) — counts events whose inter-arrival times are exponential
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = 1/\\lambda$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = 1/\\lambda^2$
// - [Probability Density Function](!/probability/definitions#probability_density_function) — $f(x) = \\lambda e^{-\\lambda x}$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind exponential distribution`,
//       content:`
//       The probabilistic experiment behind the exponential distribution focuses on waiting time rather than counts or measurements. The experiment observes how long it takes until a particular event happens, under the assumption that the event occurs continuously and unpredictably, but at a steady average rate.

// A defining characteristic of this experiment is lack of memory. The process does not "age": the chance that the [event](!/probability/events) occurs in the next instant does not depend on how much time has already passed. Waiting longer provides no advantage or disadvantage—the system resets at every moment.

// This framework applies when [events](!/probability/events) occur [independently](!/probability/independence), one at a time, and without buildup or anticipation. Time is continuous, and probability accumulates smoothly as time passes.

// The exponential distribution captures the idea that short waiting times are common, while long waits are possible but become progressively more rare.
//       `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//     **Example**:

// Consider the time until the next phone call arrives at a quiet call center where calls come in at a stable average rate. Whether the last call arrived a second ago or an hour ago does not affect the likelihood of receiving the next one in the coming minute.
// `,
  
  
//     },
//     obj2:{
//       title:`Notation`,
//       content:`
//       $X \\sim \\text{Exp}(\\lambda)$ — distribution of the [random variable](!/probability/random-variables) (rate parameterization).

// $X \\sim \\text{Exponential}(\\lambda)$ — alternative explicit form.

// $\\text{Exp}(\\lambda)$ — used to denote the distribution itself (not the [random variable](!/probability/random-variables)).

// $X \\sim \\text{Exp}(\\beta)$ — scale parameterization where $\\beta = 1/\\lambda$ is the mean.

// **Note:** Always check whether the parameter represents the rate (λ) or the scale (β = 1/λ). Statistical software may use either convention. The rate parameterization is more common in probability theory.
      
//       @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Parameters`,
//       content:`
//       **λ** (lambda): rate parameter, where $\\lambda > 0$

// The exponential distribution is fully characterized by a single parameter. 
// **λ** represents the average rate at which events occur per unit time. 
// Alternatively, the distribution is sometimes parameterized by $\\beta = 1/\\lambda$, the scale parameter, which represents the mean waiting time. 
// Higher λ means events occur more frequently (shorter waiting times), while lower λ means events are more rare (longer waiting times).
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Support (Range)`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Probability Density Function (PDF) and Support (Range)`,
//       content:`<h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
// The **probability density function (PDF)** of an **exponential distribution** is given by:

// $$f(x) = \\begin{cases} \\lambda e^{-\\lambda x} & \\text{if } x \\geq 0 \\\\ 0 & \\text{if } x < 0 \\end{cases}$$

// ### Intuition Behind the Formula

//  **Decreasing Density**: The exponential distribution has its highest density at x = 0 and decreases exponentially as x increases. This reflects that shorter waiting times are more likely than longer ones.

//  **Parameters**:
//   • $\\lambda$: The rate parameter controls how quickly the density decreases
//   • Higher $\\lambda$ means steeper decline (events happen more frequently)
//   • Lower $\\lambda$ means gentler decline (events happen less frequently)

//  **Support (Range of the Random Variable)**:
//   • The [random variable](!/probability/random-variables) $X$ can take any non-negative value: $[0, \\infty)$
//   • Time cannot be negative, so the support starts at zero
//   • Theoretically unbounded above, though very large values have low probability
//   • The **support** is the half-infinite interval $[0, \\infty)$

//  **Logic Behind the Formula**:
//   • $\\lambda$: The rate parameter also serves as the initial density at x = 0
//   • $e^{-\\lambda x}$: Exponential decay function ensuring rapid decrease for larger x
//   • The decay rate is proportional to λ: faster decay for larger λ
//   • The total area under the curve equals 1:
  
//   $$\\int_{0}^{\\infty} \\lambda e^{-\\lambda x}\\,dx = \\lambda \\left[-\\frac{1}{\\lambda}e^{-\\lambda x}\\right]_{0}^{\\infty} = 1$$

// **Practical Example:** Customer service calls arrive at a help desk at an average rate of 5 per hour, so $\\lambda = 5$. The time $X$ (in hours) until the next call follows $\\text{Exp}(5)$. The PDF is $f(x) = 5e^{-5x}$ for $x \\geq 0$. The probability of waiting less than 6 minutes (0.1 hours) is $P(X \\leq 0.1) = 1 - e^{-5(0.1)} \\approx 0.393$, or about 39.3%.

//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Cumulative Distribution Function (CDF)`,
//       content:`
//       <h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
// The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

// $$F(x) = \\begin{cases} 0 & \\text{if } x < 0 \\\\ 1 - e^{-\\lambda x} & \\text{if } x \\geq 0 \\end{cases}$$

// **Key Properties**:
// • $F(0) = 0$ (no probability mass below zero)
// • $F(x) \\to 1$ as $x \\to \\infty$ (all probability is non-negative)
// • The CDF increases from 0 to 1, starting slowly and approaching 1 asymptotically
// • For any $x \\geq 0$, $P(X > x) = 1 - F(x) = e^{-\\lambda x}$ (survival function)

// **Memoryless Property**: The exponential distribution is the only continuous distribution with the memoryless property: $P(X > s + t \\mid X > s) = P(X > t)$. In terms of the CDF: knowing that $X > s$ doesn't change the probability that $X > s + t$ relative to waiting an additional time $t$ from the start.

// **Practical Use:** The exponential CDF is one of the simplest to work with. To find $P(X \\leq x)$ when $X \\sim \\text{Exp}(3)$ and $x = 2$: $F(2) = 1 - e^{-3(2)} = 1 - e^{-6} \\approx 0.9975$, meaning about 99.75% of values fall below 2. The complementary probability $P(X > 2) = e^{-6} \\approx 0.0025$.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },

//     obj7: {
//   title: `Expected Value (Mean)`,
//   content: `
// Computing the mean of a continuous random variable involves integration rather than summation, weighting each point by its probability density. The [continuous expected value framework](!/probability/expected-value#continuous) applies directly to the exponential distribution:

// $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$

// ### Formula

// $$E[X] = \\frac{1}{\\lambda}$$

// Where:
// $\\lambda$ = the rate parameter (events per unit time)

// ### Derivation and Intuition

// The exponential distribution has PDF $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$. Computing the expected value:

// $$E[X] = \\int_{0}^{\\infty} x \\cdot \\lambda e^{-\\lambda x} \\, dx$$

// Using integration by parts with $u = x$ and $dv = \\lambda e^{-\\lambda x} dx$:

// $$E[X] = \\left[-x e^{-\\lambda x}\\right]_{0}^{\\infty} + \\int_{0}^{\\infty} e^{-\\lambda x} \\, dx$$

// The first term vanishes at both limits. For the second term:

// $$E[X] = \\int_{0}^{\\infty} e^{-\\lambda x} \\, dx = \\left[-\\frac{1}{\\lambda} e^{-\\lambda x}\\right]_{0}^{\\infty} = 0 - \\left(-\\frac{1}{\\lambda}\\right) = \\frac{1}{\\lambda}$$

// The result $E[X] = \\frac{1}{\\lambda}$ captures an intuitive relationship: if events occur at rate $\\lambda$ per unit time, then the average waiting time until the next event is $\\frac{1}{\\lambda}$ time units. A higher rate means shorter average wait times; a lower rate means longer waits.

// This parallels the [geometric distribution](!/probability/distributions/discrete/geometric#expected-value), which models waiting in discrete trials. The exponential distribution is the continuous analog, modeling waiting in continuous time.

// ### Example

// Suppose customers arrive at a store at an average rate of $\\lambda = 3$ customers per hour:

// $$E[X] = \\frac{1}{3} \\text{ hours} = 20 \\text{ minutes}$$

// The expected time until the next customer arrives is 20 minutes. If the rate increases to $\\lambda = 6$ customers per hour, the expected wait drops to $\\frac{1}{6}$ hours, or 10 minutes.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj8: {
//   title: `Variance and Standard Deviation`,
//   content: `
// The [variance](!/probability/variance#calculate) of a continuous random variable quantifies the spread of values around the mean. For continuous distributions, it is calculated through integration:

// $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$

// Alternatively, using the computational formula:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// For the **exponential distribution**, this calculation reveals how the spread relates to the rate parameter.

// ### Formula

// $$\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$$

// Where:
// $\\lambda$ = the rate parameter (events per unit time)

// ### Derivation and Intuition

// Starting with the computational formula, we need to calculate $\\mathbb{E}[X^2]$.

// We know from the expected value section that $\\mu = \\frac{1}{\\lambda}$.

// The exponential distribution has PDF $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$:

// $$\\mathbb{E}[X^2] = \\int_{0}^{\\infty} x^2 \\cdot \\lambda e^{-\\lambda x} \\, dx$$

// Using integration by parts twice (or the gamma function), we obtain:

// $$\\mathbb{E}[X^2] = \\frac{2}{\\lambda^2}$$

// Applying the computational formula:

// $$\\mathrm{Var}(X) = \\frac{2}{\\lambda^2} - \\left(\\frac{1}{\\lambda}\\right)^2 = \\frac{2}{\\lambda^2} - \\frac{1}{\\lambda^2} = \\frac{1}{\\lambda^2}$$

// The result $\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$ shows that variance decreases rapidly as the rate increases. When events occur frequently (large $\\lambda$), waiting times are consistently short with little variability. When events are rare (small $\\lambda$), waiting times become both long and highly variable. The quadratic relationship means doubling the rate reduces variance by a factor of four.

// Notably, for the exponential distribution, the standard deviation equals the mean—a unique property that doesn't hold for most distributions.

// ### Standard Deviation

// $$\\sigma = \\frac{1}{\\lambda}$$

// ### Example

// Suppose customers arrive at a store at an average rate of $\\lambda = 3$ customers per hour:

// $$\\mathrm{Var}(X) = \\frac{1}{(3)^2} = \\frac{1}{9} \\text{ hours}^2 \\approx 0.111 \\text{ hours}^2$$

// $$\\sigma = \\frac{1}{3} \\text{ hours} = 20 \\text{ minutes}$$

// The standard deviation of 20 minutes equals the mean waiting time of 20 minutes. This indicates substantial variability: sometimes the next customer arrives in just a few minutes, other times you might wait 40+ minutes, even though the average is 20 minutes.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj9: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value where the [probability density function](!/probability/probability-function/pdf) reaches its maximum—the peak of the distribution curve.

// For the exponential distribution, the [mode](!/probability/mode) is always:

// $$\\text{Mode} = 0$$

// **Intuition:** The exponential [PDF](!/probability/probability-function/pdf) is $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$, which is a monotonically decreasing function. The density is highest at $x = 0$ and decreases exponentially as $x$ increases.

// At $x = 0$: $f(0) = \\lambda$

// For any $x > 0$: $f(x) = \\lambda e^{-\\lambda x} < \\lambda$

// The maximum always occurs at the left boundary of the support. This reflects the nature of waiting times—the shortest possible wait (zero) is always the most probable density value, though the probability of any exact value is zero (as with all continuous distributions).

// **Example:** 
// For customer arrivals with $\\lambda = 3$ per hour:

// Mode = 0

// The density is highest at zero waiting time, then decays exponentially. While you can't actually wait exactly zero time, the probability density is concentrated near zero, making very short waits most likely.

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) = 0.5$—the point that divides the distribution's probability in half.

// For the exponential distribution, the [median](!/probability/median) can be found using the [CDF](!/probability/cdf) $F(x) = 1 - e^{-\\lambda x}$:

// Setting $F(m) = 0.5$:

// $$1 - e^{-\\lambda m} = 0.5$$

// $$e^{-\\lambda m} = 0.5$$

// $$-\\lambda m = \\ln(0.5) = -\\ln(2)$$

// $$m = \\frac{\\ln(2)}{\\lambda}$$

// The median is:

// $$\\text{Median} = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$$

// **Example:**
// For customer arrivals with $\\lambda = 3$ per hour:

// $$\\text{Median} = \\frac{\\ln(2)}{3} \\approx \\frac{0.693}{3} \\approx 0.231 \\text{ hours} \\approx 13.9 \\text{ minutes}$$

// Half of the waiting times are less than 13.9 minutes, and half are greater.

// **Properties:**
// • The exponential distribution is right-skewed: mode < median < [mean](!/probability/expected-value)
// • Mode = 0, Median = $\\frac{\\ln(2)}{\\lambda} \\approx 0.693 \\times \\frac{1}{\\lambda}$, Mean = $\\frac{1}{\\lambda}$
// • The median is always smaller than the [mean](!/probability/expected-value): about 69.3% of the mean value
// • This reflects the right skew—most observations cluster near zero, but occasional long waits pull the mean higher
// • The relationship Median/Mean ≈ 0.693 holds for all exponential distributions regardless of $\\lambda$
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj10: {
//   title: `Quantiles/Percentiles`,
//   content: `
// A **quantile** is a value that divides the distribution at a specific probability threshold. The $p$-th quantile $x_p$ satisfies:

// $$P(X \\leq x_p) = p$$

// where $0 < p < 1$. 

// **Percentiles** are quantiles expressed as percentages: the $k$-th percentile corresponds to the quantile at $p = k/100$. For example, the 25th percentile is the 0.25 quantile, the 50th percentile is the [median](!/probability/median), and the 75th percentile is the 0.75 quantile.

// Quantiles are found by inverting the [CDF](!/probability/cdf): if $F(x_p) = p$, then $x_p = F^{-1}(p)$.

// ### Finding Quantiles for the Exponential Distribution

// For an exponential distribution with rate parameter $\\lambda$, the [CDF](!/probability/cdf) is:

// $$F(x) = 1 - e^{-\\lambda x}$$

// To find the $p$-th quantile, we solve $F(x_p) = p$:

// $$1 - e^{-\\lambda x_p} = p$$

// $$e^{-\\lambda x_p} = 1 - p$$

// $$-\\lambda x_p = \\ln(1 - p)$$

// $$x_p = -\\frac{\\ln(1 - p)}{\\lambda} = \\frac{-\\ln(1 - p)}{\\lambda}$$

// This gives the general quantile formula:

// $$x_p = \\frac{-\\ln(1 - p)}{\\lambda}$$

// Unlike the normal distribution, the exponential distribution has a closed-form expression for quantiles—no tables or numerical methods needed.

// ### Common Percentiles

// **25th Percentile (First Quartile, Q1):**

// $$x_{0.25} = \\frac{-\\ln(1 - 0.25)}{\\lambda} = \\frac{-\\ln(0.75)}{\\lambda} = \\frac{0.288}{\\lambda}$$

// About 25% of waiting times are less than $\\frac{0.288}{\\lambda}$.

// **50th Percentile (Median, Q2):**

// $$x_{0.50} = \\frac{-\\ln(1 - 0.50)}{\\lambda} = \\frac{-\\ln(0.50)}{\\lambda} = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$$

// This matches the [median](!/probability/median) derived earlier.

// **75th Percentile (Third Quartile, Q3):**

// $$x_{0.75} = \\frac{-\\ln(1 - 0.75)}{\\lambda} = \\frac{-\\ln(0.25)}{\\lambda} = \\frac{1.386}{\\lambda}$$

// About 75% of waiting times are less than $\\frac{1.386}{\\lambda}$.

// **Interquartile Range (IQR):**

// $$\\text{IQR} = Q3 - Q1 = \\frac{1.386}{\\lambda} - \\frac{0.288}{\\lambda} = \\frac{1.098}{\\lambda}$$

// The IQR contains the middle 50% of the distribution.

// ### Example

// For customer arrivals with $\\lambda = 3$ per hour:

// **25th percentile:** $\\frac{0.288}{3} = 0.096$ hours $\\approx 5.8$ minutes

// 25% of waits are less than 5.8 minutes.

// **50th percentile:** $\\frac{0.693}{3} = 0.231$ hours $\\approx 13.9$ minutes

// Half of waits are less than 13.9 minutes (the [median](!/probability/median)).

// **75th percentile:** $\\frac{1.386}{3} = 0.462$ hours $\\approx 27.7$ minutes

// 75% of waits are less than 27.7 minutes.

// **IQR:** $\\frac{1.098}{3} = 0.366$ hours $\\approx 22$ minutes

// The middle 50% of waiting times span about 22 minutes.

// ### Other Notable Percentiles

// **90th percentile:** $x_{0.90} = \\frac{-\\ln(0.10)}{\\lambda} = \\frac{2.303}{\\lambda}$ (only 10% of waits exceed this)

// **95th percentile:** $x_{0.95} = \\frac{-\\ln(0.05)}{\\lambda} = \\frac{2.996}{\\lambda}$ (only 5% of waits exceed this)

// **99th percentile:** $x_{0.99} = \\frac{-\\ln(0.01)}{\\lambda} = \\frac{4.605}{\\lambda}$ (only 1% of waits exceed this)

// The exponential distribution's right skew means that while most observations cluster near zero, the upper percentiles can be quite large relative to the [mean](!/probability/expected-value) $\\frac{1}{\\lambda}$.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     obj11:{
//       title:`Moment Generating Function`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },

//     obj12: {
//   title: `Real-World Examples and Common Applications`,
//   content: `
// The [exponential distribution](!/probability/distributions/continuous/exponential) models waiting times and lifetimes when events occur randomly and independently at a constant rate.

// ### Common Applications

// **Reliability Engineering and Survival Analysis:**
// • Component failure times (electronics, mechanical parts)
// • System reliability modeling
// • Time until equipment breakdown
// • Light bulb lifetimes

// **Queueing Theory and Service Systems:**
// • Time between customer arrivals
// • Call center inter-arrival times
// • Web server request intervals
// • Traffic flow patterns

// **Physics and Natural Sciences:**
// • Radioactive decay intervals
// • Time between cosmic ray detections
// • Molecular collision intervals
// • Photon emission times

// **Insurance and Actuarial Science:**
// • Time until next insurance claim
// • Inter-occurrence times for accidents
// • Time between policy cancellations

// ### Why It Appears

// The exponential distribution is the continuous analog of the [geometric distribution](!/probability/distributions/discrete/geometric). It emerges naturally from [Poisson processes](!/probability/distributions/discrete/poisson)—when events follow a Poisson process with rate $\\lambda$, the time until the next event follows an exponential distribution with the same rate parameter.

// The **memoryless property** makes it unique: $P(X > s + t \\mid X > s) = P(X > t)$. Past waiting time provides no information about future waiting time.

// ### Example Application

// A web server receives requests at an average rate of 120 per hour ($\\lambda = 2$ per minute). The time between consecutive requests follows $\\text{Exp}(2)$.

// The [median](!/probability/median) wait between requests is $\\frac{\\ln(2)}{2} \\approx 0.35$ minutes (21 seconds). However, 10% of inter-arrival times exceed $\\frac{2.3}{2} = 1.15$ minutes, requiring server capacity planning for occasional gaps.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     obj13:{
//       title:`Interactive Calculator`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },

//     obj14: {
//   title: `Special Cases`,
//   content: `
// The exponential distribution has several special cases and limiting behaviors that reveal its connections to other distributions and its unique mathematical properties.

// ### Unit Exponential Distribution

// When $\\lambda = 1$, we obtain the **unit exponential distribution** $\\text{Exp}(1)$:

// $$f(x) = e^{-x} \\text{ for } x \\geq 0$$

// This simplified form is often used in theoretical work. Any exponential random variable $X \\sim \\text{Exp}(\\lambda)$ can be transformed to unit exponential:

// $$Y = \\lambda X \\sim \\text{Exp}(1)$$

// ### As λ → 0 (Rate Decreases)

// As $\\lambda \\to 0$, events become increasingly rare:

// • The [mean](!/probability/expected-value) $\\frac{1}{\\lambda} \\to \\infty$ (average wait grows without bound)
// • The distribution becomes more spread out
// • Most probability mass shifts toward larger values
// • The density near zero approaches zero

// This represents the limit of extremely infrequent events.

// ### As λ → ∞ (Rate Increases)

// As $\\lambda \\to \\infty$, events occur nearly instantaneously:

// • The [mean](!/probability/expected-value) $\\frac{1}{\\lambda} \\to 0$ (average wait shrinks to zero)
// • All probability concentrates near zero
// • The distribution degenerates toward a point mass at zero

// This represents the limit where waiting time becomes negligible.

// ### Limiting Behavior and Connections

// **Relationship to Poisson:**
// The exponential distribution is intimately connected to the [Poisson distribution](!/probability/distributions/discrete/poisson). If events follow a Poisson process with rate $\\lambda$, then:

// • The time until the first event is $\\text{Exp}(\\lambda)$
// • The time between consecutive events is $\\text{Exp}(\\lambda)$

// The exponential is the continuous-time analog of the [geometric distribution](!/probability/distributions/discrete/geometric).

// **Minimum of Exponentials:**
// If $X_1 \\sim \\text{Exp}(\\lambda_1)$ and $X_2 \\sim \\text{Exp}(\\lambda_2)$ are independent, then:

// $$\\min(X_1, X_2) \\sim \\text{Exp}(\\lambda_1 + \\lambda_2)$$

// The minimum waiting time has rate equal to the sum of rates. This property is crucial in reliability theory (system fails when first component fails).

// **Memoryless Property:**
// The exponential distribution is the **only continuous distribution** with the memoryless property:

// $$P(X > s + t \\mid X > s) = P(X > t)$$

// This makes it the natural choice for modeling random failures and arrivals.

// ### Practical Implications

// **Reliability Analysis:**
// When $\\lambda$ is very small (reliable components), failures are rare and the exponential model applies over long time spans. As $\\lambda$ increases (less reliable components), the model still applies but predicts more frequent failures.

// **Queueing Systems:**
// In service systems, when $\\lambda$ is large (high arrival rate), the system stays busy. As $\\lambda$ decreases (low traffic), the server experiences longer idle periods between customers.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

  
//     obj15: {
//   title: `Properties`,
//   content: `
// The exponential distribution has several distinctive properties, most notably the memoryless property that uniquely characterizes it among continuous distributions.

// ### Symmetry

// The exponential distribution is **not symmetric**. It has:
// • Support on $[0, \\infty)$ only
// • Maximum density at $x = 0$
// • Long right tail extending to infinity
// • Strong positive skew

// ### Skewness

// $$\\text{Skewness} = 2$$

// The skewness coefficient of 2 indicates substantial right skew. Most probability mass concentrates near zero, but the long tail pulls the [mean](!/probability/expected-value) rightward.

// ### Kurtosis

// $$\\text{Kurtosis} = 9$$

// $$\\text{Excess Kurtosis} = 6$$

// High kurtosis (9 versus 3 for normal) indicates the exponential distribution has heavier tails than the normal distribution. Extreme values occur more frequently than in normal or uniform distributions.

// ### Tail Behavior

// The exponential distribution has **exponentially decaying right tail**:

// $$f(x) = \\lambda e^{-\\lambda x} \\to 0 \\text{ as } x \\to \\infty$$

// The tail decreases exponentially, which is:
// • Heavier than normal tails (which decay like $e^{-x^2}$)
// • Lighter than polynomial tails (like power laws)
// • Characteristic of many natural decay processes

// Probabilities in the tail:
// • $P(X > \\frac{2}{\\lambda}) = e^{-2} \\approx 0.135$ (13.5%)
// • $P(X > \\frac{3}{\\lambda}) = e^{-3} \\approx 0.050$ (5%)
// • $P(X > \\frac{5}{\\lambda}) = e^{-5} \\approx 0.007$ (0.7%)

// ### Unique Mathematical Properties

// **Memoryless Property (Defining Characteristic):**
// $$P(X > s + t \\mid X > s) = P(X > t) \\text{ for all } s, t \\geq 0$$

// The exponential is the **only continuous distribution** with this property. Past waiting time provides no information about future waiting time. This makes it ideal for modeling random arrivals and failures without aging effects.

// Equivalently:
// $$P(X > s + t) = P(X > s) \\cdot P(X > t)$$

// **Constant Hazard Rate:**
// The hazard function (instantaneous failure rate) is constant:

// $$h(x) = \\frac{f(x)}{1 - F(x)} = \\frac{\\lambda e^{-\\lambda x}}{e^{-\\lambda x}} = \\lambda$$

// The failure rate doesn't depend on age—components don't "wear out" under the exponential model.

// **Closure Under Minimum:**
// If $X_1 \\sim \\text{Exp}(\\lambda_1)$ and $X_2 \\sim \\text{Exp}(\\lambda_2)$ are independent:

// $$\\min(X_1, X_2) \\sim \\text{Exp}(\\lambda_1 + \\lambda_2)$$

// The minimum of exponentials is exponential with rate equal to the sum of rates.

// **Scaling Property:**
// If $X \\sim \\text{Exp}(\\lambda)$, then for any $c > 0$:

// $$cX \\sim \\text{Exp}(\\lambda/c)$$

// Rescaling by $c$ divides the rate by $c$.

// ### Useful Identities

// **Relationship to Poisson:**
// If events follow a [Poisson process](!/probability/distributions/discrete/poisson) with rate $\\lambda$, the time between events is $\\text{Exp}(\\lambda)$. The number of events in time $t$ is $\\text{Poisson}(\\lambda t)$.

// **Mean Equals Standard Deviation:**
// $$E[X] = \\sigma = \\frac{1}{\\lambda}$$

// This unique relationship (mean = standard deviation) holds only for the exponential distribution.

// **Lack of Memory Formula:**
// $$E[X - t \\mid X > t] = E[X] = \\frac{1}{\\lambda}$$

// The expected remaining waiting time equals the original expected waiting time—knowing you've already waited $t$ time units doesn't change your expectation.

// **Survival Function:**
// $$S(x) = P(X > x) = e^{-\\lambda x}$$

// Simple exponential decay makes many calculations tractable.

// **Sum of Exponentials:**
// The sum of $n$ independent $\\text{Exp}(\\lambda)$ variables follows a Gamma$(n, \\lambda)$ distribution, generalizing the exponential.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     obj16:{
  
//       title:`Related Distributions`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj17:{
  
//       title:`Parameter Estimation`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//      links:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       examples:`
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Exponential](!/probability/distributions/continuous/uniform#12) →@
//             `,
//                calculators:`            
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Discrete Distributions Probability Calculators ](!/probability/calculators/continuous-distributions) →@
//         `,
  
//     },
  
//   }


//   const introContent = {
//   id: "intro",
//   title: "Exponential Distribution: Waiting Time Until an Event Occurs",
//   content: `
//   The exponential distribution models an experiment where events occur continuously and independently at a constant average rate, and the random variable measures the waiting time until the next event occurs. There are no discrete trials and no fixed endpoint; time flows continuously until the event happens. The defining feature of this experiment is that the probability of waiting longer depends only on the current moment, not on how much time has already passed.
//   `
// }

//   const faqQuestions = {
//     obj1: {
//       question: "What is the exponential distribution?",
//       answer: "The exponential distribution is a continuous probability distribution that models waiting times until an event occurs. It describes situations where events happen randomly and independently at a constant average rate λ. The distribution is characterized by the memoryless property, meaning past waiting time provides no information about future waiting time."
//     },
//     obj2: {
//       question: "What is the memoryless property of the exponential distribution?",
//       answer: "The memoryless property states that P(X > s + t | X > s) = P(X > t). In practical terms, if you've already waited s time units, the probability of waiting an additional t units is the same as if you just started waiting. The exponential distribution is the only continuous distribution with this property."
//     },
//     obj3: {
//       question: "How do you find the mean of an exponential distribution?",
//       answer: "The mean (expected value) of an exponential distribution with rate parameter λ is E[X] = 1/λ. If events occur at rate λ per unit time, the average waiting time until the next event is 1/λ time units. For example, if customers arrive at rate 3 per hour, the average wait is 1/3 hour (20 minutes)."
//     },
//     obj4: {
//       question: "What is the relationship between exponential and Poisson distributions?",
//       answer: "The exponential distribution is intimately connected to the Poisson distribution through Poisson processes. If events follow a Poisson process with rate λ, then the time between consecutive events follows an exponential distribution with the same rate parameter λ. The exponential is the continuous-time analog of the geometric distribution."
//     },
//     obj5: {
//       question: "When should you use the exponential distribution?",
//       answer: "Use the exponential distribution when modeling waiting times or lifetimes where events occur randomly at a constant rate without memory effects. Common applications include time between customer arrivals, component failure times in reliability engineering, radioactive decay intervals, and inter-arrival times in queueing systems."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Exponential Distribution",
//       "description": "Learn the exponential distribution for modeling waiting times. Understand the PDF, CDF, memoryless property, mean, variance, and real-world applications.",
//       "url": "https://www.learnmathclass.com/probability/distributions/continuous/exponential",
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
//         "name": "Exponential Distribution"
//       },
//       "teaches": [
//         "How the exponential distribution models waiting times",
//         "The memoryless property and its implications",
//         "Calculating PDF, CDF, mean, and variance",
//         "Connection between exponential and Poisson distributions",
//         "Real-world applications in reliability and queueing theory",
//         "Finding quantiles and percentiles for exponential distributions"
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
//           "name": "Continuous",
//           "item": "https://www.learnmathclass.com/probability/distributions/continuous"
//         },
//         {
//           "@type": "ListItem",
//           "position": 5,
//           "name": "Exponential Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/continuous/exponential"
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
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Exponential Distribution: PDF, CDF & Properties | Learn Math Class",
//         description: "Learn the exponential distribution for modeling waiting times. Understand the PDF, CDF, memoryless property, mean, variance, and real-world applications.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/continuous/exponential",
//         name: "Exponential Distribution"
//       },
        
//        }
//     }
//    }

// export default function ExponentialDistributionPage({
//   seoData,
//   sectionsContent,
//   introContent,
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
//           sectionsContent.obj1.example,
//           sectionsContent.links.examples,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
          
//     <div key={'notation-exponential'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//               {processContent(sectionsContent.obj2.content,)}
//           </div>,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//            <div key={'parameters-exponential'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//                       {processContent(sectionsContent.obj3.content,)}
//                   </div>,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//            <div key={'pdf-exponential'} style={{transform:'scale(0.8)'}}>
                   
//                     <ExponentialDistribution/>
//                     </div>,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//             <div key={'cdf-exponential'} style={{transform:'scale(0.8)'}}>
                   
//                     <ExponentialDistributionCDF/>
//                     </div>,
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
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
//         ]
//     },
//     {
//         id:'13',
//         title:sectionsContent.obj13.title,
//         link:sectionsContent.obj13.link,
//         content:[
//           sectionsContent.obj13.content,
//           <div key={'exponential-calc'}>
//           <ExponentialDistributionCalculator/>
//           </div>,
//           sectionsContent.links.calculators,
//         ]
//     },
//     {
//         id:'14',
//         title:sectionsContent.obj14.title,
//         link:sectionsContent.obj14.link,
//         content:[
//           sectionsContent.obj14.content,
//         ]
//     },
//     {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[
//           sectionsContent.obj15.content,
//         ]
//     },
//     {
//         id:'16',
//         title:sectionsContent.obj16.title,
//         link:sectionsContent.obj16.link,
//         content:[
//           sectionsContent.obj16.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Exponential Distribution</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//     secondaryNavMode="siblings"
//     secondaryNavTitle="Other Continuous Distributions" 
   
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



// tables-optimized: v4 | 2026-05-23 | 1 table (capstone summary)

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
import ExponentialDistribution from '@/app/components/visualizations/probability/continuous-distribution/ExponentialDistribution'
import ExponentialDistributionCDF from '@/app/components/visualizations/probability/continuous-distribution/CDF/ExponentialDistributionCDF'
import ExponentialDistributionCalculator from '@/app/components/calculators/probability/distributions/continuous/ExponentialDistributionCalculator'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import continuousPdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/continuousPdfDiagrams'
import continuousCdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/CDF/continuousCdfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probDistNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-distributions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

const sw_exponentialDensity = {
  center: { name: 'Exponential density', sub: '$f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$' },
  quadrants: [
    { title: 'Decreasing density', items: [
      'Highest density at $x = 0$, decreasing exponentially as $x$ increases.',
      'Shorter waiting times are more likely than longer ones.' ] },
    { title: 'Parameters', items: [
      '$\\lambda$: the rate parameter controls how quickly the density decreases.',
      'Higher $\\lambda$: steeper decline, events happen more frequently.',
      'Lower $\\lambda$: gentler decline, events happen less frequently.' ] },
    { title: 'Support', items: [
      '$X$ can take any non-negative value: $[0, \\infty)$.',
      'Time cannot be negative, so the support starts at zero.',
      'Unbounded above, though very large values have low probability.' ] },
    { title: 'Logic behind the formula', items: [
      '$\\lambda$ also serves as the initial density at $x = 0$.',
      '$e^{-\\lambda x}$: exponential decay, faster for larger $\\lambda$.',
      { text: 'The total area under the curve equals $1$.', note: '$\\int_{0}^{\\infty} \\lambda e^{-\\lambda x}\\,dx = 1$' } ] }
  ]
};

import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

const sw_exponentialUses = {
  center: { name: 'Exponential distribution', sub: 'waiting times and lifetimes at a constant rate' },
  quadrants: [
    { title: 'Reliability Engineering and Survival Analysis', items: [ 'Component failure times (electronics, mechanical parts)', 'System reliability modeling', 'Time until equipment breakdown', 'Light bulb lifetimes' ] },
    { title: 'Queueing Theory and Service Systems', items: [ 'Time between customer arrivals', 'Call center inter-arrival times', 'Web server request intervals', 'Traffic flow patterns' ] },
    { title: 'Physics and Natural Sciences', items: [ 'Radioactive decay intervals', 'Time between cosmic ray detections', 'Molecular collision intervals', 'Photon emission times' ] },
    { title: 'Insurance and Actuarial Science', items: [ 'Time until next insurance claim', 'Inter-occurrence times for accidents', 'Time between policy cancellations' ] }
  ]
};

import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_exponentialRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"kinds":{"special":{"label":"special case","color":"#06357A","dash":""},"limit":{"label":"limit","color":"#B45309","dash":"2 4"},"built":{"label":"built from","color":"#2563EB","dash":"6 4"},"link":{"label":"same process","color":"#64748b","dash":""}},"graph":{"cols":3,"rows":3,"height":560,"minWidth":560,"nodeWidth":130,"hint":"Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.","bands":[{"from":0,"to":1,"label":"Discrete","color":"#f1f5f9"},{"from":1,"to":3,"label":"Continuous","color":"#eff6ff"}],"nodes":[{"id":"poi","name":"Poisson","x":0,"y":0.3,"href":"/probability/distributions/discrete/poisson","text":"Counts the events in a window of length $t$."},{"id":"geo","name":"Geometric","x":0,"y":1.7,"href":"/probability/distributions/discrete/geometric","text":"Counts trials until the first success; the only discrete distribution with no memory."},{"id":"exp","name":"Exponential","x":1,"y":1,"text":"The gap from one event to the next. The first of several independent exponential waits is again exponential, with the rates added."},{"id":"chi","name":"Chi-squared","x":1,"y":0},{"id":"uni","name":"Uniform","x":1,"y":2,"href":"/probability/distributions/continuous/uniform"},{"id":"gam","name":"Gamma","x":2,"y":0.3,"text":"The time until the $n$-th event, also called the Erlang distribution."},{"id":"wei","name":"Weibull","x":2,"y":1,"text":"Lets the event rate rise or fall with age."},{"id":"lap","name":"Laplace","x":2,"y":1.7,"text":"Two-sided density $\\frac{\\lambda}{2} e^{-\\lambda |x|}$."}],"edges":[{"from":"poi","to":"exp","kind":"link","label":"same rate $\\lambda$","text":"count the events and the count is Poisson; time the gap between events and the gap is $\\text{Exp}(\\lambda)$"},{"from":"geo","to":"exp","kind":"limit","label":"steps shrink","text":"the geometric wait turns into the exponential wait as the steps shrink"},{"from":"exp","to":"gam","kind":"special","label":"$n = 1$","text":"the sum of $n$ independent $\\text{Exp}(\\lambda)$ waits is gamma; the exponential is the case $n = 1$"},{"from":"exp","to":"wei","kind":"special","label":"shape $1$","text":"the Weibull distribution with shape $1$ is the exponential"},{"from":"chi","to":"exp","kind":"special","label":"$2$ d.f.","text":"chi-squared with $2$ degrees of freedom is exactly $\\text{Exp}\\left(\\frac{1}{2}\\right)$"},{"from":"exp","to":"lap","kind":"built","label":"difference of two","text":"the difference of two independent $\\text{Exp}(\\lambda)$ variables is Laplace"},{"from":"uni","to":"exp","kind":"built","label":"$-\\ln U / \\lambda$","text":"if $U$ is uniform on $(0, 1)$, then $-\\frac{\\ln U}{\\lambda}$ is $\\text{Exp}(\\lambda)$"}]}};

import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find an exponential probability", href: "/probability/distributions/methods/exponential-probability", desc: "Waiting times at a constant rate: get $\\lambda$ from the mean, then use $1 - e^{-\\lambda x}$ or the tail $e^{-\\lambda x}$.", level: "composite", here: "#6" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find a Poisson probability", href: "/probability/distributions/methods/poisson-probability", desc: "Events at an average rate: scale $\\lambda$ to the interval asked about, then use $e^{-\\lambda}\\lambda^k / k!$ or its complement.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/continuous/exponential')

  const keyWords = [
    'exponential distribution',
    'exponential distribution formula',
    'exponential probability distribution',
    'memoryless property',
    'waiting time distribution',
    'exponential PDF',
    'exponential CDF',
    'rate parameter lambda',
    'Poisson process waiting time',
    'exponential distribution mean',
    'exponential distribution variance',
    'survival function',
    'hazard rate',
    'continuous probability distribution'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // capstone — summary: Exponential at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ &gt; 0 — rate (events per unit time)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale form: β = 1/λ (the mean waiting time)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ∈ [0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">waiting times are non-negative</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pdf" style="${linkStyle}">PDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = λ · e<sup>−λx</sup> on x ≥ 0; 0 elsewhere</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">monotonically decreasing; maximum density at x = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = 1 − e<sup>−λx</sup> on x ≥ 0; survival S(x) = e<sup>−λx</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed form — no tables needed (unlike normal)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = 1 / λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reciprocal of the rate</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = 1 / λ<sup>2</sup>; σ = 1 / λ = E[X]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">for every λ, the standard deviation equals the mean</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = 0; median = ln(2) / λ ≈ 0.693 / λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right-skewed: mode &lt; median &lt; mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quantile function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub> = −ln(1 − p) / λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed-form inverse CDF — straightforward to sample</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Memoryless property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X &gt; s + t | X &gt; s) = P(X &gt; t); hazard rate h(x) = λ is constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the <em>only</em> continuous distribution with this property; no aging</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Poisson connection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events at rate λ → inter-arrival times ~ Exp(λ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous-time analog of the <a href="/probability/distributions/discrete/geometric" style="${linkStyle}">geometric</a> distribution</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">customer arrivals at λ = 3 per hour</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 20 min, median ≈ 13.9 min, σ = 20 min</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // exponential distribution") — template F, two descriptions shown to agree.
    // Running instance: calls at 2 per hour. Old obj1 text is kept in
    // sectionsContent.obj1, unused; its four paragraphs, the example box and
    // the examples link chip are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciBothTable = ciTableOpen(['t (hours)', 'counting: P(no call in t), Poisson mean 2t', 'waiting: P(wait > t)', 'value']) +
      ciRow(['0.25', 'e^(−0.5)', 'e^(−2 · 0.25)', '0.607']) +
      ciRow(['0.5', 'e^(−1)', 'e^(−2 · 0.5)', '0.368'], { shade: true }) +
      ciRow(['1', 'e^(−2)', 'e^(−2 · 1)', '0.135']) +
      ciRow(['2', 'e^(−4)', 'e^(−2 · 2)', '0.018'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Exponential Distribution](!/probability/definitions#exponential_distribution) — waiting time between events at constant rate $\\lambda$
- [Poisson Distribution](!/probability/definitions#poisson_distribution) — counts events whose inter-arrival times are exponential
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = 1/\\lambda$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = 1/\\lambda^2$
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f(x) = \\lambda e^{-\\lambda x}$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind exponential distribution`,
      content:`
      The probabilistic experiment behind the exponential distribution focuses on waiting time rather than counts or measurements. The experiment observes how long it takes until a particular event happens, under the assumption that the event occurs continuously and unpredictably, but at a steady average rate.

A defining characteristic of this experiment is lack of memory. The process does not "age": the chance that the [event](!/probability/events) occurs in the next instant does not depend on how much time has already passed. Waiting longer provides no advantage or disadvantage—the system resets at every moment.

This framework applies when [events](!/probability/events) occur [independently](!/probability/independence), one at a time, and without buildup or anticipation. Time is continuous, and probability accumulates smoothly as time passes.

The exponential distribution captures the idea that short waiting times are common, while long waits are possible but become progressively more rare.
      `,
      before:``,
      after:``,
      link:'',
      example:`
    @academic[example:Example

Consider the time until the next phone call arrives at a quiet call center where calls come in at a stable average rate. Whether the last call arrived a second ago or an hour ago does not affect the likelihood of receiving the next one in the coming minute.]@
`,
  
  
    },
    notation:{
      title:`Exponential Distribution Notation`,
      lead:`The exponential's marks answer three questions the letters alone cannot: whether the parameter in the parenthesis is a rate or a mean, how the density and the tail share one exponent, and how the no-memory identity looks with real-valued slots. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); $e$ and its exponentials from [exponential function notation](!/algebra/powers/exponential-functions#notation); the given-bar from [conditional probability notation](!/probability/conditional-probability#notation); $F$ and the survival contrast from [CDF notation](!/probability/cdf#notation).`,
      entries:[
        {
          id:'rate-vs-scale',
          tex:`$X \\sim \\operatorname{Exp}(\\lambda)$ vs $\\operatorname{Exp}(\\beta)$`,
          read:`exponential with rate lambda — or with scale beta, its reciprocal`,
          means:`One slot, two rival readings: $\\lambda$ the **rate** (events per unit time — probability theory's usual choice) or $\\beta = 1/\\lambda$ the **scale**, which is the mean wait itself; much statistical software parameterizes by scale. The mean is the fingerprint: $E[X] = 1/\\lambda$ under rate, $E[X] = \\beta$ under scale — if the declared parameter equals the average wait, you are reading the scale convention.`,
          cases:`This $\\lambda$ is the [Poisson's](!/probability/distributions/discrete/poisson#15) $\\lambda$, unchanged: one process, two questions — count the events per window and the count is $\\operatorname{Pois}(\\lambda)$, time the gap to the next and the wait is $\\operatorname{Exp}(\\lambda)$; the letter crossing the discrete/continuous line is the notation's way of saying it is the same phenomenon.`,
          confusedWith:`Its own reciprocal. Feeding a rate into a scale slot (or back) turns a 10-minute average wait into a 6-per-hour rate misread as a 6-minute wait — the same silent-rescaling family as the [normal's second slot](!/probability/distributions/continuous/normal#2), with a reciprocal instead of a square root.`,
        },
        {
          id:'pdf-survival-pair',
          tex:`$f(x) = \\lambda e^{-\\lambda x}$, $P(X > x) = e^{-\\lambda x}$`,
          read:`the density — and the survival tail, sharing one exponent`,
          means:`Two marks, one exponent: the density starts at height $\\lambda$ and decays by $e^{-\\lambda x}$, and the tail probability is the bare exponential itself — the closed-form survival that makes this family the continuous twin of the [geometric's](!/probability/distributions/discrete/geometric#15) $q^k$. Written $S(x)$ where the survival function gets its own letter, it is $1 - F(x)$ in [CDF](!/probability/cdf#notation) terms.`,
          cases:`The density's starting height IS the rate — so for $\\lambda > 1$ the curve begins above $1$, the flagship reminder that a [density is not a probability](!/probability/probability-function#notation); the support clause $x \\ge 0$ rides the definition, waits being non-negative by nature.`,
          confusedWith:`Each other. $f(x)$ and $P(X > x)$ differ only by the leading $\\lambda$ — dropping or doubling it swaps a density for a probability mid-computation, and only the context (integrating vs evaluating) says which object is in hand.`,
        },
        {
          id:'memoryless-continuous',
          tex:`$P(X > s + t \\mid X > s) = P(X > t)$`,
          read:`having waited s already, the remaining wait behaves like a fresh start`,
          means:`The no-memory identity with real-valued slots — the continuous half of the pair whose discrete half lives at [geometric notation](!/probability/distributions/discrete/geometric#15). Among continuous distributions the exponential is the **only** one satisfying this line; **Properties** below walks the characterization.`,
          cases:`The proof is the survival formula doing one division: $e^{-\\lambda(s+t)} / e^{-\\lambda s} = e^{-\\lambda t}$ — exponents subtracting is precisely what "no memory" looks like in algebra.`,
          confusedWith:`Wear and ageing. Applying the identity to components that physically degrade reads the mark where its assumption fails — the formula describes waits driven by constant rates, and its very cleanness is the warning to check that the rate truly is constant.`,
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
  
    obj3:{
  
      title:`Parameters`,
      content:`
      **λ** (lambda): rate parameter, where $\\lambda > 0$

The exponential distribution is fully characterized by a single parameter. 
**λ** represents the average rate at which events occur per unit time. 
Alternatively, the distribution is sometimes parameterized by $\\beta = 1/\\lambda$, the scale parameter, which represents the mean waiting time. 
Higher λ means events occur more frequently (shorter waiting times), while lower λ means events are more rare (longer waiting times).
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Support (Range)`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Probability Density Function (PDF) and Support (Range)`,
      content:`<h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
The **probability density function (PDF)** of an **exponential distribution** is given by:

@academic[formula_callout:Exponential PDF
$$f(x) = \\begin{cases} \\lambda e^{-\\lambda x} & \\text{if } x \\geq 0 \\\\ 0 & \\text{if } x < 0 \\end{cases}$$
/probability/formulas#exponential_pdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

### Intuition Behind the Formula

 **Decreasing Density**: The exponential distribution has its highest density at x = 0 and decreases exponentially as x increases. This reflects that shorter waiting times are more likely than longer ones.

 **Parameters**:
  • $\\lambda$: The rate parameter controls how quickly the density decreases
  • Higher $\\lambda$ means steeper decline (events happen more frequently)
  • Lower $\\lambda$ means gentler decline (events happen less frequently)

 **Support (Range of the Random Variable)**:
  • The [random variable](!/probability/random-variables) $X$ can take any non-negative value: $[0, \\infty)$
  • Time cannot be negative, so the support starts at zero
  • Theoretically unbounded above, though very large values have low probability
  • The **support** is the half-infinite interval $[0, \\infty)$

 **Logic Behind the Formula**:
  • $\\lambda$: The rate parameter also serves as the initial density at x = 0
  • $e^{-\\lambda x}$: Exponential decay function ensuring rapid decrease for larger x
  • The decay rate is proportional to λ: faster decay for larger λ
  • The total area under the curve equals 1:
  
@academic[formula_callout:Probability Density Function (PDF) and Support (Range)
  $$\\int_{0}^{\\infty} \\lambda e^{-\\lambda x}\\,dx = \\lambda \\left[-\\frac{1}{\\lambda}e^{-\\lambda x}\\right]_{0}^{\\infty} = 1$$]@

@academic[example:Practical Example
Customer service calls arrive at a help desk at an average rate of 5 per hour, so $\\lambda = 5$. The time $X$ (in hours) until the next call follows $\\text{Exp}(5)$. The PDF is $f(x) = 5e^{-5x}$ for $x \\geq 0$. The probability of waiting less than 6 minutes (0.1 hours) is $P(X \\leq 0.1) = 1 - e^{-5(0.1)} \\approx 0.393$, or about 39.3%.]@

      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Cumulative Distribution Function (CDF)`,
      content:`
      <h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

@academic[formula_callout:Exponential CDF
$$F(x) = \\begin{cases} 0 & \\text{if } x < 0 \\\\ 1 - e^{-\\lambda x} & \\text{if } x \\geq 0 \\end{cases}$$
/probability/formulas#exponential_cdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Key Properties**:
• $F(0) = 0$ (no probability mass below zero)
• $F(x) \\to 1$ as $x \\to \\infty$ (the total probability is 1)
• The CDF increases from 0 to 1, rising fastest at the start and approaching 1 asymptotically
• For any $x \\geq 0$, $P(X > x) = 1 - F(x) = e^{-\\lambda x}$ (survival function)

**Memoryless Property**: The exponential distribution is the only continuous distribution with the memoryless property: $P(X > s + t \\mid X > s) = P(X > t)$. In terms of the CDF: knowing that $X > s$ doesn't change the probability that $X > s + t$ relative to waiting an additional time $t$ from the start.

@academic[pitfall,aside:true,width:35%:Using the CDF for a longer wait
Using $F(x) = 1 - e^{-\\lambda x}$ for $P(X > x)$: with calls at $\\lambda = 5$ per hour it gives $P(X > 0.1) \\approx 0.393$, the chance of waiting at most 6 minutes. A wait longer than 6 minutes has probability $e^{-0.5} \\approx 0.607$.
[Read more](!#pitfall-using-the-cdf-for-a-longer-wait)]@

**Practical Use:** The exponential CDF is one of the simplest to work with.
@academic[example:Example
To find $P(X \\leq x)$ when $X \\sim \\text{Exp}(3)$ and $x = 2$: $F(2) = 1 - e^{-3(2)} = 1 - e^{-6} \\approx 0.9975$, meaning about 99.75% of values fall below 2. The complementary probability $P(X > 2) = e^{-6} \\approx 0.0025$.]@
      `,
      before:``,
      after:``,
      link:'',
  
    },

    obj7: {
  title: `Expected Value (Mean)`,
  content: `
Computing the mean of a continuous random variable involves integration rather than summation, weighting each point by its probability density. The [continuous expected value framework](!/probability/expected-value#continuous) applies directly to the exponential distribution:

@academic[formula_callout:Expected Value (Continuous)
$$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$
/probability/formulas#expected_value_continuous]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$\\lambda$ = the rate parameter (events per unit time)

### Derivation and Intuition

The exponential distribution has PDF $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$. Computing the expected value:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\int_{0}^{\\infty} x \\cdot \\lambda e^{-\\lambda x} \\, dx$$]@

Using integration by parts with $u = x$ and $dv = \\lambda e^{-\\lambda x} dx$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\left[-x e^{-\\lambda x}\\right]_{0}^{\\infty} + \\int_{0}^{\\infty} e^{-\\lambda x} \\, dx$$]@

The first term vanishes at both limits. For the second term:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\int_{0}^{\\infty} e^{-\\lambda x} \\, dx = \\left[-\\frac{1}{\\lambda} e^{-\\lambda x}\\right]_{0}^{\\infty} = 0 - \\left(-\\frac{1}{\\lambda}\\right) = \\frac{1}{\\lambda}$$]@
`,
      afterProof: `The result $E[X] = \\frac{1}{\\lambda}$ captures an intuitive relationship: if events occur at rate $\\lambda$ per unit time, then the average waiting time until the next event is $\\frac{1}{\\lambda}$ time units. A higher rate means shorter average wait times; a lower rate means longer waits.

This parallels the [geometric distribution](!/probability/distributions/discrete/geometric#expected-value), which models waiting in discrete trials. The exponential distribution is the continuous analog, modeling waiting in continuous time.

### Example

Suppose customers arrive at a store at an average rate of $\\lambda = 3$ customers per hour:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{1}{3} \\text{ hours} = 20 \\text{ minutes}$$]@

@academic[pitfall,aside:true,width:35%:Taking the rate as the mean wait
Using $E[X] = \\lambda$, as for a Poisson count, gives a mean wait of $3$ hours for $\\lambda = 3$ customers per hour. The wait is the reciprocal of the rate: $E[X] = \\frac{1}{3}$ hour $= 20$ minutes.
[Read more](!#pitfall-taking-the-rate-as-the-mean-wait)]@

The expected time until the next customer arrives is 20 minutes. If the rate increases to $\\lambda = 6$ customers per hour, the expected wait drops to $\\frac{1}{6}$ hours, or 10 minutes.

To compute the expected value of a exponential distribution for your own parameters, step by step, use the [exponential expected value calculator](!/probability/calculators/expected-value/exponential).

@academic[punchline:The average wait is the reciprocal of the rate: twice as many events per hour means half as long a wait.]@
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Variance and Standard Deviation`,
  content: `
The [variance](!/probability/variance#calculate) of a continuous random variable quantifies the spread of values around the mean. For continuous distributions, it is calculated through integration:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$]@

Alternatively, using the computational formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$]@

For the **exponential distribution**, this calculation reveals how the spread relates to the rate parameter.

### Formula`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$\\lambda$ = the rate parameter (events per unit time)

### Derivation and Intuition

Starting with the computational formula, we need to calculate $\\mathbb{E}[X^2]$.

We know from the expected value section that $\\mu = \\frac{1}{\\lambda}$.

The exponential distribution has PDF $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\int_{0}^{\\infty} x^2 \\cdot \\lambda e^{-\\lambda x} \\, dx$$]@

Using integration by parts twice (or the gamma function), we obtain:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\frac{2}{\\lambda^2}$$]@

Applying the computational formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{2}{\\lambda^2} - \\left(\\frac{1}{\\lambda}\\right)^2 = \\frac{2}{\\lambda^2} - \\frac{1}{\\lambda^2} = \\frac{1}{\\lambda^2}$$]@
`,
      afterProof: `The result $\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$ shows that variance decreases rapidly as the rate increases. When events occur frequently (large $\\lambda$), waiting times are consistently short with little variability. When events are rare (small $\\lambda$), waiting times become both long and highly variable. The quadratic relationship means doubling the rate reduces variance by a factor of four.

@academic[fact,id:exponential-sd-equals-mean:The exponential spread equals its mean
Waiting times seem to cluster tightly around their average. $\\operatorname{Var}(X) = \\frac{1}{\\lambda^2}$, so $\\sigma = \\frac{1}{\\lambda}$, the same as the mean. Waiting times are therefore very spread out: a wait twice the average is not unusual.
---
builton: Exponential distribution | /probability/definitions#exponential_distribution
summary: $\\sigma = E[X] = \\frac{1}{\\lambda}$.]@

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\frac{1}{\\lambda}$$]@

### Example

Suppose customers arrive at a store at an average rate of $\\lambda = 3$ customers per hour:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{1}{(3)^2} = \\frac{1}{9} \\text{ hours}^2 \\approx 0.111 \\text{ hours}^2$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\frac{1}{3} \\text{ hours} = 20 \\text{ minutes}$$]@

The standard deviation of 20 minutes equals the mean waiting time of 20 minutes. This indicates substantial variability: sometimes the next customer arrives in just a few minutes, other times you might wait 40+ minutes, even though the average is 20 minutes.
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj9: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value where the [probability density function](!/probability/probability-function/pdf) reaches its maximum—the peak of the distribution curve.

For the exponential distribution, the [mode](!/probability/mode) is always:

@academic[formula_callout:Mode and Median
$$\\text{Mode} = 0$$]@

**Intuition:** The exponential [PDF](!/probability/probability-function/pdf) is $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$, which is a monotonically decreasing function. The density is highest at $x = 0$ and decreases exponentially as $x$ increases.

At $x = 0$: $f(0) = \\lambda$

For any $x > 0$: $f(x) = \\lambda e^{-\\lambda x} < \\lambda$

The maximum always occurs at the left boundary of the support. This reflects the nature of waiting times—the shortest possible wait (zero) is always the most probable density value, though the probability of any exact value is zero (as with all continuous distributions).

@academic[example:Example
For customer arrivals with $\\lambda = 3$ per hour:

Mode = 0

The density is highest at zero waiting time, then decays exponentially. While you can't actually wait exactly zero time, the probability density is concentrated near zero, making very short waits most likely.]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) = 0.5$—the point that divides the distribution's probability in half.

For the exponential distribution, the [median](!/probability/median) can be found using the [CDF](!/probability/cdf) $F(x) = 1 - e^{-\\lambda x}$:

Setting $F(m) = 0.5$:

@academic[formula_callout:Mode and Median
$$1 - e^{-\\lambda m} = 0.5$$]@

@academic[formula_callout:Mode and Median
$$e^{-\\lambda m} = 0.5$$]@

@academic[formula_callout:Mode and Median
$$-\\lambda m = \\ln(0.5) = -\\ln(2)$$]@

@academic[formula_callout:Mode and Median
$$m = \\frac{\\ln(2)}{\\lambda}$$]@
`,
      afterProof: `The median is:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$$]@

**Example:**
For customer arrivals with $\\lambda = 3$ per hour:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\frac{\\ln(2)}{3} \\approx \\frac{0.693}{3} \\approx 0.231 \\text{ hours} \\approx 13.9 \\text{ minutes}$$]@

Half of the waiting times are less than 13.9 minutes, and half are greater.

**Properties:**
• The exponential distribution is right-skewed: mode < median < [mean](!/probability/expected-value)
• Mode = 0, Median = $\\frac{\\ln(2)}{\\lambda} \\approx 0.693 \\times \\frac{1}{\\lambda}$, Mean = $\\frac{1}{\\lambda}$
• The median is always smaller than the [mean](!/probability/expected-value): about 69.3% of the mean value
• This reflects the right skew—most observations cluster near zero, but occasional long waits pull the mean higher
• The relationship Median/Mean ≈ 0.693 holds for all exponential distributions regardless of $\\lambda$
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj10: {
  title: `Quantiles/Percentiles`,
  content: `
A **quantile** is a value that divides the distribution at a specific probability threshold. The $p$-th quantile $x_p$ satisfies:

@academic[formula_callout:Quantiles/Percentiles
$$P(X \\leq x_p) = p$$]@

where $0 < p < 1$. 

**Percentiles** are quantiles expressed as percentages: the $k$-th percentile corresponds to the quantile at $p = k/100$. For example, the 25th percentile is the 0.25 quantile, the 50th percentile is the [median](!/probability/median), and the 75th percentile is the 0.75 quantile.

Quantiles are found by inverting the [CDF](!/probability/cdf): if $F(x_p) = p$, then $x_p = F^{-1}(p)$.

### Finding Quantiles for the Exponential Distribution

For an exponential distribution with rate parameter $\\lambda$, the [CDF](!/probability/cdf) is:

@academic[formula_callout:Quantiles/Percentiles
$$F(x) = 1 - e^{-\\lambda x}$$]@

To find the $p$-th quantile, we solve $F(x_p) = p$:

@academic[formula_callout:Quantiles/Percentiles
$$1 - e^{-\\lambda x_p} = p$$]@

@academic[formula_callout:Quantiles/Percentiles
$$e^{-\\lambda x_p} = 1 - p$$]@

@academic[formula_callout:Quantiles/Percentiles
$$-\\lambda x_p = \\ln(1 - p)$$]@

@academic[formula_callout:Quantiles/Percentiles
$$x_p = -\\frac{\\ln(1 - p)}{\\lambda} = \\frac{-\\ln(1 - p)}{\\lambda}$$]@
`,
      afterProof: `This gives the general quantile formula:

@academic[formula_callout:Quantiles/Percentiles
$$x_p = \\frac{-\\ln(1 - p)}{\\lambda}$$]@

Unlike the normal distribution, the exponential distribution has a closed-form expression for quantiles—no tables or numerical methods needed.

### Common Percentiles

**25th Percentile (First Quartile, Q1):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.25} = \\frac{-\\ln(1 - 0.25)}{\\lambda} = \\frac{-\\ln(0.75)}{\\lambda} = \\frac{0.288}{\\lambda}$$]@

About 25% of waiting times are less than $\\frac{0.288}{\\lambda}$.

**50th Percentile (Median, Q2):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.50} = \\frac{-\\ln(1 - 0.50)}{\\lambda} = \\frac{-\\ln(0.50)}{\\lambda} = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$$]@

This matches the [median](!/probability/median) derived earlier.

**75th Percentile (Third Quartile, Q3):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.75} = \\frac{-\\ln(1 - 0.75)}{\\lambda} = \\frac{-\\ln(0.25)}{\\lambda} = \\frac{1.386}{\\lambda}$$]@

About 75% of waiting times are less than $\\frac{1.386}{\\lambda}$.

**Interquartile Range (IQR):**

@academic[formula_callout:Quantiles/Percentiles
$$\\text{IQR} = Q3 - Q1 = \\frac{1.386}{\\lambda} - \\frac{0.288}{\\lambda} = \\frac{1.098}{\\lambda}$$]@

The IQR contains the middle 50% of the distribution.

@academic[example:Example

For customer arrivals with $\\lambda = 3$ per hour:

**25th percentile:** $\\frac{0.288}{3} = 0.096$ hours $\\approx 5.8$ minutes

25% of waits are less than 5.8 minutes.

**50th percentile:** $\\frac{0.693}{3} = 0.231$ hours $\\approx 13.9$ minutes

Half of waits are less than 13.9 minutes (the [median](!/probability/median)).

**75th percentile:** $\\frac{1.386}{3} = 0.462$ hours $\\approx 27.7$ minutes

75% of waits are less than 27.7 minutes.

**IQR:** $\\frac{1.098}{3} = 0.366$ hours $\\approx 22$ minutes

The middle 50% of waiting times span about 22 minutes.]@

### Other Notable Percentiles

@academic[pitfall,aside:true,width:35%:Using ln p instead of ln(1 − p)
Computing $x_{0.25} = \\frac{-\\ln(0.25)}{3}$ for $\\lambda = 3$ gives $0.462$ hours $\\approx 27.7$ minutes, which is the 75th percentile. With $1 - p$: $x_{0.25} = \\frac{-\\ln(0.75)}{3} \\approx 0.096$ hours $\\approx 5.8$ minutes.
[Read more](!#pitfall-using-ln-p-instead-of-ln-1-p)]@

**90th percentile:** $x_{0.90} = \\frac{-\\ln(0.10)}{\\lambda} = \\frac{2.303}{\\lambda}$ (only 10% of waits exceed this)

**95th percentile:** $x_{0.95} = \\frac{-\\ln(0.05)}{\\lambda} = \\frac{2.996}{\\lambda}$ (only 5% of waits exceed this)

**99th percentile:** $x_{0.99} = \\frac{-\\ln(0.01)}{\\lambda} = \\frac{4.605}{\\lambda}$ (only 1% of waits exceed this)

The exponential distribution's right skew means that while most observations cluster near zero, the upper percentiles can be quite large relative to the [mean](!/probability/expected-value) $\\frac{1}{\\lambda}$.

@academic[punchline:Every exponential percentile is a fixed multiple of the mean wait $\\frac{1}{\\lambda}$, read straight off a logarithm.]@
  `,
  before: ``,
  after: ``,
  link: '',
},
    obj11:{
      title:`Moment Generating Function`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },

    obj12: {
  title: `Real-World Examples and Common Applications`,
  content: `
The [exponential distribution](!/probability/distributions/continuous/exponential) models waiting times and lifetimes when events occur randomly and independently at a constant rate.

### Common Applications

**Reliability Engineering and Survival Analysis:**
• Component failure times (electronics, mechanical parts)
• System reliability modeling
• Time until equipment breakdown
• Light bulb lifetimes

**Queueing Theory and Service Systems:**
• Time between customer arrivals
• Call center inter-arrival times
• Web server request intervals
• Traffic flow patterns

**Physics and Natural Sciences:**
• Radioactive decay intervals
• Time between cosmic ray detections
• Molecular collision intervals
• Photon emission times

**Insurance and Actuarial Science:**
• Time until next insurance claim
• Inter-occurrence times for accidents
• Time between policy cancellations

### Why It Appears

The exponential distribution is the continuous analog of the [geometric distribution](!/probability/distributions/discrete/geometric). It emerges naturally from [Poisson processes](!/probability/distributions/discrete/poisson)—when events follow a Poisson process with rate $\\lambda$, the time until the next event follows an exponential distribution with the same rate parameter.

The **memoryless property** makes it unique: $P(X > s + t \\mid X > s) = P(X > t)$. Past waiting time provides no information about future waiting time.

### Example Application

A web server receives requests at an average rate of 120 per hour ($\\lambda = 2$ per minute). The time between consecutive requests follows $\\text{Exp}(2)$.

The [median](!/probability/median) wait between requests is $\\frac{\\ln(2)}{2} \\approx 0.35$ minutes (21 seconds). However, 10% of inter-arrival times exceed $\\frac{2.3}{2} = 1.15$ minutes, requiring server capacity planning for occasional gaps.
  `,
  before: ``,
  after: ``,
  link: '',
},
    obj13:{
      title:`Interactive Calculator`,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },

    obj14: {
  title: `Special Cases`,
  content: `
The exponential distribution has several special cases and limiting behaviors that reveal its connections to other distributions and its unique mathematical properties.

### Unit Exponential Distribution

When $\\lambda = 1$, we obtain the **unit exponential distribution** $\\text{Exp}(1)$:

@academic[formula_callout:Special Cases
$$f(x) = e^{-x} \\text{ for } x \\geq 0$$]@

This simplified form is often used in theoretical work. Any exponential random variable $X \\sim \\text{Exp}(\\lambda)$ can be transformed to unit exponential:

@academic[formula_callout:Special Cases
$$Y = \\lambda X \\sim \\text{Exp}(1)$$]@

### As λ → 0 (Rate Decreases)

As $\\lambda \\to 0$, events become increasingly rare:

• The [mean](!/probability/expected-value) $\\frac{1}{\\lambda} \\to \\infty$ (average wait grows without bound)
• The distribution becomes more spread out
• Most probability mass shifts toward larger values
• The density near zero approaches zero

This represents the limit of extremely infrequent events.

### As λ → ∞ (Rate Increases)

As $\\lambda \\to \\infty$, events occur nearly instantaneously:

• The [mean](!/probability/expected-value) $\\frac{1}{\\lambda} \\to 0$ (average wait shrinks to zero)
• All probability concentrates near zero
• The distribution degenerates toward a point mass at zero

This represents the limit where waiting time becomes negligible.`,
      afterCases: `### Limiting Behavior and Connections

**Relationship to Poisson:**
The exponential distribution is intimately connected to the [Poisson distribution](!/probability/distributions/discrete/poisson). If events follow a Poisson process with rate $\\lambda$, then:

• The time until the first event is $\\text{Exp}(\\lambda)$
• The time between consecutive events is $\\text{Exp}(\\lambda)$

The exponential is the continuous-time analog of the [geometric distribution](!/probability/distributions/discrete/geometric).

**Minimum of Exponentials:**
If $X_1 \\sim \\text{Exp}(\\lambda_1)$ and $X_2 \\sim \\text{Exp}(\\lambda_2)$ are independent, then:

@academic[formula_callout:Special Cases
$$\\min(X_1, X_2) \\sim \\text{Exp}(\\lambda_1 + \\lambda_2)$$]@


The minimum waiting time has rate equal to the sum of rates. This property is crucial in reliability theory (system fails when first component fails).

With $n$ identical components of rate $\\lambda$ running side by side, the first failure therefore comes at rate $n\\lambda$, after only $\\frac{1}{n\\lambda}$ on average. A large batch loses its first member quickly. How long the whole batch takes to die out is a separate question: after each failure the remaining parts keep running, and the next failure is again a minimum over the parts still working.

**Memoryless Property:**
The exponential distribution is the **only continuous distribution** with the memoryless property:`,
  afterCasesAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This makes it the natural choice for modeling random failures and arrivals.

### Practical Implications

**Reliability Analysis:**
When $\\lambda$ is very small (reliable components), failures are rare and the exponential model applies over long time spans. As $\\lambda$ increases (less reliable components), the model still applies but predicts more frequent failures.

**Queueing Systems:**
In service systems, when $\\lambda$ is large (high arrival rate), the system stays busy. As $\\lambda$ decreases (low traffic), the server experiences longer idle periods between customers.
  `,
  before: ``,
  after: ``,
  link: '',
},

  
    obj15: {
  title: `Properties`,
  content: `
The exponential distribution has several distinctive properties, most notably the memoryless property that uniquely characterizes it among continuous distributions.

### Symmetry

The exponential distribution is **not symmetric**. It has:
• Support on $[0, \\infty)$ only
• Maximum density at $x = 0$
• Long right tail extending to infinity
• Strong positive skew

### Skewness

@academic[formula_callout:Properties
$$\\text{Skewness} = 2$$]@

The skewness coefficient of 2 indicates substantial right skew. Most probability mass concentrates near zero, but the long tail pulls the [mean](!/probability/expected-value) rightward.

### Kurtosis

@academic[formula_callout:Properties
$$\\text{Kurtosis} = 9$$]@

@academic[formula_callout:Properties
$$\\text{Excess Kurtosis} = 6$$]@

High kurtosis (9 versus 3 for normal) indicates the exponential distribution has heavier tails than the normal distribution. Extreme values occur more frequently than in normal or uniform distributions.

### Tail Behavior

The exponential distribution has **exponentially decaying right tail**:

@academic[formula_callout:Properties
$$f(x) = \\lambda e^{-\\lambda x} \\to 0 \\text{ as } x \\to \\infty$$]@

The tail decreases exponentially, which is:
• Heavier than normal tails (which decay like $e^{-x^2}$)
• Lighter than polynomial tails (like power laws)
• Characteristic of many natural decay processes

Probabilities in the tail:
• $P(X > \\frac{2}{\\lambda}) = e^{-2} \\approx 0.135$ (13.5%)
• $P(X > \\frac{3}{\\lambda}) = e^{-3} \\approx 0.050$ (5%)
• $P(X > \\frac{5}{\\lambda}) = e^{-5} \\approx 0.007$ (0.7%)

### Unique Mathematical Properties

**Memoryless Property (Defining Characteristic):**
@academic[formula_callout:Exponential Memoryless
$$P(X > s + t \\mid X > s) = P(X > t) \\text{ for all } s, t \\geq 0$$
/probability/formulas#exponential_memoryless]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the condition
With $\\lambda = 3$ per hour, or $0.05$ per minute, computing $P(X > 30 \\mid X > 20)$ as $P(X > 30) = e^{-1.5} \\approx 0.223$ ignores the 20 minutes already waited. Only the remaining 10 minutes count: $P(X > 10) = e^{-0.5} \\approx 0.607$.
[Read more](!#pitfall-dropping-the-condition)]@

The exponential is the **only continuous distribution** with this property. Past waiting time provides no information about future waiting time. This makes it ideal for modeling random arrivals and failures without aging effects.

Equivalently:
@academic[formula_callout:Properties
$$P(X > s + t) = P(X > s) \\cdot P(X > t)$$]@

**Constant Hazard Rate:**
The hazard function (instantaneous failure rate) is constant:

@academic[formula_callout:Properties
$$h(x) = \\frac{f(x)}{1 - F(x)} = \\frac{\\lambda e^{-\\lambda x}}{e^{-\\lambda x}} = \\lambda$$]@

The failure rate doesn't depend on age—components don't "wear out" under the exponential model.

**Closure Under Minimum:**
If $X_1 \\sim \\text{Exp}(\\lambda_1)$ and $X_2 \\sim \\text{Exp}(\\lambda_2)$ are independent:

@academic[formula_callout:Properties
$$\\min(X_1, X_2) \\sim \\text{Exp}(\\lambda_1 + \\lambda_2)$$]@

The minimum of exponentials is exponential with rate equal to the sum of rates.

**Scaling Property:**
If $X \\sim \\text{Exp}(\\lambda)$, then for any $c > 0$:

@academic[formula_callout:Properties
$$cX \\sim \\text{Exp}(\\lambda/c)$$]@

Rescaling by $c$ divides the rate by $c$.

### Useful Identities

**Relationship to Poisson:**
If events follow a [Poisson process](!/probability/distributions/discrete/poisson) with rate $\\lambda$, the time between events is $\\text{Exp}(\\lambda)$. The number of events in time $t$ is $\\text{Poisson}(\\lambda t)$.

**Mean Equals Standard Deviation:**
@academic[formula_callout:Properties
$$E[X] = \\sigma = \\frac{1}{\\lambda}$$]@

This relationship (mean = standard deviation) holds for every exponential distribution, though not for most other distributions.

**Lack of Memory Formula:**
@academic[formula_callout:Properties
$$E[X - t \\mid X > t] = E[X] = \\frac{1}{\\lambda}$$]@


The expected remaining waiting time equals the original expected waiting time—knowing you've already waited $t$ time units doesn't change your expectation.

A bus stop puts this formula to work. When buses come at random, as a Poisson process, the timetable promises only an average gap between them. A passenger who turns up at an arbitrary moment has no idea when the last bus left, and the natural guess is that the wait should be about half of an average gap.

**Survival Function:**
@academic[formula_callout:Properties
$$S(x) = P(X > x) = e^{-\\lambda x}$$]@

Simple exponential decay makes many calculations tractable.

**Sum of Exponentials:**
The sum of $n$ independent $\\text{Exp}(\\lambda)$ variables follows a Gamma$(n, \\lambda)$ distribution, generalizing the exponential.
  `,
  before: ``,
  after: ``,
  link: '',
},
    obj16:{

      title:`Related Distributions`,
      content:`
The exponential distribution sits in the middle of a small family. Some relatives describe the same random process from another angle, some are what the exponential becomes when time is cut into steps, and some are built from several exponentials at once.

### Poisson: counts instead of gaps

A [Poisson](!/probability/distributions/discrete/poisson) process can be watched in two ways. Count the events in a window of length $t$ and the count is Poisson with mean $\\lambda t$; time the gap from one event to the next and the gap is $\\text{Exp}(\\lambda)$. The same rate $\\lambda$ drives both, so a call centre taking $2$ calls an hour has $\\text{Pois}(2t)$ calls in $t$ hours and waits $\\frac{1}{2}$ hour between calls on average.`,
  contentAfterRule4: `
The two descriptions meet in this identity: no event in the window is the same statement as a first wait longer than $t$.

### Geometric: the same wait in whole steps

The [geometric](!/probability/distributions/discrete/geometric) distribution counts trials until the first success, and it is the only discrete distribution with no memory, just as the exponential is the only continuous one. Cut time into steps of length $\\Delta t$ and let each step hold an event with probability $p = \\lambda \\Delta t$. The wait $T$ is the number of steps times $\\Delta t$, and

@academic[formula_callout:Related Distributions
$$P(T > t) = (1 - \\lambda \\Delta t)^{t / \\Delta t} \\to e^{-\\lambda t} \\quad \\text{as } \\Delta t \\to 0$$]@

so the geometric wait turns into the exponential wait as the steps shrink.

### Gamma: waiting for several events

The sum of $n$ independent $\\text{Exp}(\\lambda)$ waits is the time until the $n$-th event, and it follows the gamma distribution with shape $n$ and rate $\\lambda$, also called the Erlang distribution. Its mean is $\\frac{n}{\\lambda}$ and its variance $\\frac{n}{\\lambda^2}$. The exponential is the case $n = 1$.

### Distributions built from exponentials

• **Minimum:** the first of several independent exponential waits with rates $\\lambda_1, \\ldots, \\lambda_k$ is again exponential, with rate $\\lambda_1 + \\cdots + \\lambda_k$.
• **Weibull:** the Weibull distribution with shape $1$ is the exponential; other shapes let the event rate rise or fall with age.
• **Chi-squared:** with $2$ degrees of freedom it is exactly $\\text{Exp}\\left(\\frac{1}{2}\\right)$.
• **Laplace:** the difference of two independent $\\text{Exp}(\\lambda)$ variables has the two-sided Laplace density $\\frac{\\lambda}{2} e^{-\\lambda |x|}$.
• **Uniform:** if $U$ is [uniform](!/probability/distributions/continuous/uniform) on $(0, 1)$, then $-\\frac{\\ln U}{\\lambda}$ is $\\text{Exp}(\\lambda)$, which is how computers draw exponential values.

Of these, the Poisson and geometric links matter most in practice: the first says which question a rate answers, the second says the exponential is the geometric wait seen in continuous time.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj17:{
  
      title:`Parameter Estimation`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    capstone:{
      title:`Exponential Distribution at a Glance`,
      content:`This summary gathers the exponential distribution on one card of eleven rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the rate of events and the waiting times that can occur. Then come the density, the running total with its tail, the mean, the variance with the standard deviation, the mode and median, and the closed-form quantile. The last rows give the memoryless property with its constant hazard rate, the link to the Poisson process and the example of customers arriving at a steady rate.`,
      formulaSheetAfter: `Most exponential questions are about the tail, the chance of waiting longer than some time, which is a single power of e. The mean is one over the rate, so check which of the two a problem gives before using either; mixing them up is the commonest slip.`,
      before:``,
      after:``,
      link:'',
    },
    obj18:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip turns one quantity of the exponential distribution into another. A longer wait is the tail $e^{-\\lambda x}$, not the CDF; the mean wait is $\\frac{1}{\\lambda}$, not $\\lambda$; the quantile uses $\\ln(1 - p)$; and a conditional wait divides by $P(X > s)$, which by the memoryless property leaves $P(X > t)$. Comparing with the median, or checking the units, catches each slip.`,
      link:'',
    },
     links:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      examples:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Exponential](!/probability/distributions/continuous/exponential#12) →@
            `,
               calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Open the Exponential Distribution Calculator and Visualizer](!/probability/visual-tools/distributions/exponential) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Continuous Distributions Probability Calculators ](!/probability/calculators/continuous-distributions) →@
        `,
  
    },
  
  }


  const introContent = {
  id: "intro",
  title: "Exponential Distribution: Waiting Time Until an Event Occurs",
  content: `
  The exponential distribution models an experiment where events occur continuously and independently at a constant average rate, and the random variable measures the waiting time until the next event occurs. There are no discrete trials and no fixed endpoint; time flows continuously until the event happens. The defining feature of this experiment is that the probability of waiting longer depends only on the current moment, not on how much time has already passed.
  `
}

  // FAQ pass: the definition, the mean and "when to use" each name their own
  // h2. The generic memoryless definition goes to the geometric page, which
  // owns it as the discrete original; what survives here is the applied
  // consequence, which is exponential-specific. Kept the Poisson link —
  // "Related Distributions" names no distribution — and led with the rate
  // versus scale convention, the analogue of geometric's trials/failures split.
  // FAQ pass 2026-10-31: kept all four. Rewrote the Poisson answer: the count
  // in a window of length t is Pois(λt), not Pois(λ), and its sectionId moved
  // from 16 (Related Distributions renders empty) to 1, where the call-centre
  // table shows the link. This page owns the Poisson/exponential question.
  // Added the bus waiting-time paradox (fact box under Properties), the
  // minimum of exponentials and the last of 100 bulbs (Special Cases, a
  // sub-heading and a fact box; no h2 asks them).
  const faqQuestions = {
    obj1: {
      question: "Is the exponential parameter a rate or a mean?",
      answer: "Both conventions exist. Exp(λ) usually means the rate — events per unit time — giving E[X] = 1/λ. Exp(β) means the scale, β being the mean wait itself, so E[X] = β. Much statistical software uses scale while probability texts use rate. The mean is the fingerprint: if the declared parameter equals the average wait, you are reading scale.",
      sectionId: "2"
    },
    obj2: {
      question: "What is the relationship between the exponential and Poisson distributions?",
      answer: "They describe one process from two angles. If events arrive as a Poisson process with rate λ, the count in a window of length $t$ is [Poisson](!/probability/distributions/discrete/poisson#15) with mean $\\lambda t$, and the gap between consecutive events is Exp(λ), the same λ. The two meet in one event: the wait is longer than $t$ exactly when no event arrives in the first $t$, so $P(X > t) = e^{-\\lambda t}$, the Poisson chance of zero.",
      sectionId: "1"
    },
    obj3: {
      question: "Does memorylessness mean a used component is as good as new?",
      answer: "Under an exponential model, yes — and that is the warning, not the reassurance. The identity says a component that has run for s hours has the same remaining-life distribution as a fresh one. Real parts that wear out do not behave that way, so the model's cleanness is a prompt to check the failure rate genuinely is constant.",
      sectionId: "15"
    },
    obj4: {
      question: "What is the difference between the exponential density and its tail probability?",
      answer: "A single factor of λ. The density is f(x) = λe^(−λx); the survival probability is P(X > x) = e^(−λx), the bare exponential. Dropping or doubling that leading λ swaps a density for a probability mid-computation, and nothing in the expression flags it — only whether you are integrating or evaluating says which object you hold.",
      sectionId: "2"
    },
    obj5: {
      question: "Why is the average wait for a random bus not half the average gap?",
      answer: "Because random buses have no memory. When they arrive as a Poisson process 10 minutes apart on average, the wait from any moment is again exponential with mean 10 minutes, however long ago the last bus left. Half a gap would hold only if you landed in a typical gap, but long gaps cover more of the clock and catch more arrivals: the gap you land in averages 20 minutes. Buses exactly 10 minutes apart give a [uniform](!/probability/distributions/continuous/uniform#5) wait with mean 5.",
      sectionId: "15"
    },
    obj6: {
      question: "What is the minimum of independent exponential random variables?",
      answer: "Another exponential, with the rates added: $\\min(X_1, X_2) \\sim \\operatorname{Exp}(\\lambda_1 + \\lambda_2)$ for independent $X_1 \\sim \\operatorname{Exp}(\\lambda_1)$ and $X_2 \\sim \\operatorname{Exp}(\\lambda_2)$. The minimum exceeds $t$ only if both do, and $e^{-\\lambda_1 t} \\cdot e^{-\\lambda_2 t} = e^{-(\\lambda_1 + \\lambda_2) t}$. So with $n$ identical parts of rate $\\lambda$, the first failure comes after only $\\frac{1}{n\\lambda}$ on average.",
      sectionId: "14"
    },
    obj7: {
      question: "How long until the last of 100 light bulbs burns out?",
      answer: "About $5.19$ mean lifetimes, if the lifetimes are independent exponentials. With a mean of 1 year, the first of 100 bulbs fails after $\\frac{1}{100}$ year on average; by memorylessness the 99 survivors are then as good as new, so the next gap averages $\\frac{1}{99}$, and so on down to $1$ year for the last bulb alone. The total is $1 + \\frac{1}{2} + \\cdots + \\frac{1}{100} \\approx 5.19$ years.",
      sectionId: "14"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Exponential Distribution",
      "description": "Learn the exponential distribution for modeling waiting times. Understand the PDF, CDF, memoryless property, mean, variance, and real-world applications.",
      "url": "https://www.learnmathclass.com/probability/distributions/continuous/exponential",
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
        "name": "Exponential Distribution"
      },
      "teaches": [
        "How the exponential distribution models waiting times",
        "The memoryless property and its implications",
        "Calculating PDF, CDF, mean, and variance",
        "Connection between exponential and Poisson distributions",
        "Real-world applications in reliability and queueing theory",
        "Finding quantiles and percentiles for exponential distributions"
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
          "name": "Continuous",
          "item": "https://www.learnmathclass.com/probability/distributions/continuous"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Exponential Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/continuous/exponential"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpExpCenters = { kind: 'pieces', svgTitle: 'Exponential density with rate 1: mode 0, median ln 2 = 0.693, mean 1, in that order from left to right', xRange: [0, 2.5], yRange: [0, 1.15],
    pieces: [{ fn: (x) => Math.exp(-x), from: 0, to: 2.5, ends: ['closed', null], color: 'f', label: { text: 'f(x) = e^(−x)', x: 1.9, y: Math.exp(-1.9), pos: 'ne' } }],
    vlines: [{ x: Math.LN2, label: 'median' }, { x: 1, label: 'mean' }],
    points: [{ x: 0, y: 1, label: 'mode 0', pos: 'ne' }],
    notes: [{ x: 1.25, y: 0.9, text: 'mode 0 < median 0.693 < mean 1', pos: 'e', color: 'r' }, { x: 1.25, y: 0.8, text: 'half the area lies left of 0.693', pos: 'e' }],
    caption: 'λ = 1: the long right tail pulls the mean past the median' };
  const fpMemoryless = { kind: 'pieces', svgTitle: 'Exponential density with rate 1 and the density of X given X > 1: the same curve, moved to start at 1', xRange: [0, 5], yRange: [0, 1.2],
    pieces: [
      { fn: (x) => Math.exp(-x), from: 0, to: 5, ends: ['closed', null], color: 'f', label: { text: 'f(x) = e^(−x)', x: 0.35, y: Math.exp(-0.35), pos: 'ne' } },
      { fn: (x) => Math.exp(-(x - 1)), from: 1, to: 5, ends: ['closed', null], color: 'r', label: { text: 'given X > 1: e^(−(x−1))', x: 1.45, y: Math.exp(-0.45), pos: 'ne' } },
    ],
    vlines: [{ x: 1, label: 's = 1' }],
    notes: [{ x: 2.4, y: 1.05, text: 'same shape, just shifted:', pos: 'e', color: 'r' }, { x: 2.4, y: 0.95, text: 'the wait so far is forgotten', pos: 'e', color: 'r' }],
    caption: 'Memoryless: after waiting 1, the remaining wait is Exp(1) again' };
  const fpCiSurvival = { kind: 'pieces', svgTitle: 'P(wait > t) = e^(-2t) for calls at 2 per hour',
    xRange: [0, 2.5], yRange: [0, 1.1], xStep: 0.5, yStep: 0.25, xLetter: 't', yLetter: 'P',
    pieces: [
      { fn: (t) => Math.exp(-2 * t), from: 0, to: 2.5, ends: [null, null], color: 'f', label: { text: 'P(wait > t) = e^(−2t)', x: 0.9, y: 0.32, pos: 'e' } },
    ],
    points: [{ x: 0.5, y: Math.exp(-1) }, { x: 1, y: Math.exp(-2) }],
    notes: [{ x: 0.55, y: 0.42, text: '0.368 at half an hour', pos: 'e', color: 'g' }, { x: 1.05, y: 0.19, text: '0.135 at one hour', pos: 'e', color: 'g' }],
    caption: 'short waits are common, long waits rare' }
  const conceptIntroFigures = {
    survival: renderFunctionPlotV4(fpCiSurvival),
    bothTable: ciBothTable,
  };

  const demoUnits = {
    u_5_0: demoUnitFrame({
      svg: continuousPdfDiagrams['exponential-pdf'],
      caption: 'Exponential density, lambda = 1',
      text: 'The density starts at height lambda at zero and decays geometrically: short waiting times are the most likely and long ones become rare at a constant relative rate. The area under the whole curve is 1 although the curve never touches the axis. Change lambda and watch the starting height and the decay trade off on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
    u_6_1: demoUnitFrame({
      svg: continuousCdfDiagrams.exponential,
      caption: 'Exponential CDF, lambda = 1',
      text: 'The cumulative probability rises fastest at zero and flattens toward 1, mirroring the decaying density above it; F(x) is 1 minus e to the minus lambda x, so the median sits where the curve crosses one half. The gap between the curve and 1 is the survival probability that drives the memoryless property. Read the probability of waiting at most x on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    expCenters: demoUnitFrame({
      svg: renderFunctionPlotV4(fpExpCenters),
      caption: 'Mode, median and mean of Exp(1)',
      text: 'The density e^(&#8722;x) for rate &#955; = 1. Its highest point is at 0, the mode. The median, ln 2 &#8776; 0.693, is the dashed line with half of the area on each side. The mean, 1, lies further right: the long thin tail carries little area but large values, and they pull the average past the median. For any rate the three keep this order and the ratios: median = 0.693 &#215; mean.',
    }),
    memoryless: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMemoryless),
      caption: 'The memoryless property as a picture',
      text: 'The blue curve is the Exp(1) density. The amber curve is the density of X once we know X &gt; 1: it starts at x = 1 with height 1 and decays exactly like the original. It is the same curve moved one unit to the right, so the remaining wait X &#8722; 1 again follows Exp(1). Having waited already tells nothing about how much longer the wait will be.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj18 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-the-cdf-for-a-longer-wait', name: `Using the CDF for a longer wait`, errorAt: 0,
        what: `The question asks for the chance that the wait is longer than some time $x$, and the CDF $F(x) = 1 - e^{-\\lambda x}$ is used. The CDF gives the chance of waiting at most $x$, the opposite event.`,
        wrong: [`Calls arrive at $\\lambda = 5$ per hour, and the chance of waiting more than 6 minutes ($0.1$ hours) is taken as
$$P(X > 0.1) = 1 - e^{-5(0.1)}$$
$$= 1 - e^{-0.5} \\approx 0.393$$`],
        right: [`The probability of a longer wait is the survival function.`, `$$P(X > 0.1) = 1 - F(0.1) = e^{-0.5}$$
$$\\approx 0.607$$`],
        why: `Both expressions contain $e^{-\\lambda x}$, and the CDF is the formula learned first, so the "$1 -$" is put in by habit.`,
        check: `Compare with the median. The median wait is $\\frac{\\ln 2}{5} \\approx 0.139$ hours, about 8.3 minutes, so a wait of more than 6 minutes must have probability above one half; $0.607$ fits, $0.393$ does not.` },
      { id: 'taking-the-rate-as-the-mean-wait', name: `Taking the rate as the mean wait`, errorAt: 0,
        what: `The rate $\\lambda$ is used as the expected waiting time, as if the exponential had the Poisson mean $\\lambda$.`,
        wrong: [`Customers arrive at $\\lambda = 3$ per hour,
$$E[X] = \\lambda = 3 \\text{ hours}$$`],
        right: [`The mean wait is the reciprocal of the rate.`, `$$E[X] = \\frac{1}{\\lambda} = \\frac{1}{3} \\text{ hour} = 20 \\text{ minutes}$$`],
        why: `The same $\\lambda$ is the mean of the Poisson count of arrivals in one hour, here $3$ customers. The count and the wait come from the same process, and the count's mean is carried over to the wait.`,
        check: `Look at units and direction. $\\lambda$ is measured in customers per hour, while a wait is measured in hours. A higher rate must also give a shorter wait: $\\frac{1}{\\lambda}$ falls as $\\lambda$ grows, $\\lambda$ itself does not.` },
      { id: 'using-ln-p-instead-of-ln-1-p', name: `Using ln p instead of ln(1 − p)`, errorAt: 0,
        what: `The quantile formula $x_p = \\frac{-\\ln(1 - p)}{\\lambda}$ is written with $\\ln p$ in place of $\\ln(1 - p)$.`,
        wrong: [`For $\\lambda = 3$ per hour, the 25th percentile is taken as
$$x_{0.25} = \\frac{-\\ln(0.25)}{3} = \\frac{1.386}{3}$$
$$\\approx 0.462 \\text{ hours} \\approx 27.7 \\text{ minutes}$$`],
        right: [`The CDF equation leaves $1 - p$ on the right.`, `$$x_{0.25} = \\frac{-\\ln(1 - 0.25)}{3}$$
$$= \\frac{-\\ln(0.75)}{3} = \\frac{0.288}{3}$$
$$\\approx 0.096 \\text{ hours} \\approx 5.8 \\text{ minutes}$$`],
        why: `Solving $1 - e^{-\\lambda x_p} = p$ gives $e^{-\\lambda x_p} = 1 - p$, and it is easy to set $e^{-\\lambda x_p}$ equal to $p$ instead. That solves $P(X > x_p) = p$, so every quantile is swapped with its mirror: the wrong 25th percentile is the true 75th.`,
        check: `A 25th percentile must lie below the median, here 13.9 minutes, and 27.7 minutes lies above it. Substituting back confirms the right answer: $F(0.096) = 1 - e^{-0.288} \\approx 0.25$.` },
      { id: 'dropping-the-condition', name: `Dropping the condition`, errorAt: 1,
        what: `The chance of waiting more than $t$ longer, given that $s$ has already passed, is $P(X > s + t \\mid X > s)$. It is computed as the unconditional $P(X > s + t)$.`,
        wrong: [`Customers arrive at $\\lambda = 3$ per hour, which is $0.05$ per minute.`, `After 20 minutes without a customer, the chance of waiting more than 10 further minutes is taken as
$$P(X > 30 \\mid X > 20) = P(X > 30)$$
$$= e^{-0.05 \\cdot 30} = e^{-1.5} \\approx 0.223$$`],
        right: [`Customers arrive at $\\lambda = 3$ per hour, which is $0.05$ per minute.`, `Divide by the probability of the condition.`, `$$P(X > 30 \\mid X > 20)$$
$$= \\frac{P(X > 30)}{P(X > 20)}$$
$$= \\frac{e^{-1.5}}{e^{-1}} = e^{-0.5} \\approx 0.607$$`, `This equals $P(X > 10)$, as the memoryless property says.`],
        why: `The event $X > 30$ already includes $X > 20$, so "both happen" shrinks to $X > 30$, and the division by $P(X > 20)$, the step that makes the probability conditional, is left out.`,
        check: `Dividing by $P(X > 20) < 1$ can only make the answer larger, so the conditional probability must exceed $P(X > 30) \\approx 0.223$. By the memoryless property it must also equal the chance that a fresh wait exceeds 10 minutes.` },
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
      { name: 'Parameter', formula: '$\\lambda > 0$, the rate (events per unit time)', note: 'scale form: $\\beta = 1/\\lambda$, the mean waiting time',
        sub: 'The single number that fixes the distribution, as [the parameters section](!#3) explains.' },
      { name: 'Support', formula: '$x \\in [0, \\infty)$', note: 'waiting times are non-negative',
        sub: 'Any waiting time from zero upward, set out with [the PDF and its support](!#5).' },
      { name: 'PDF', formula: '$f(x) = \\begin{cases} \\lambda e^{-\\lambda x} & \\text{if } x \\geq 0 \\\\ 0 & \\text{if } x < 0 \\end{cases}$', note: 'always decreasing; the density is largest at $x = 0$',
        sub: 'The density of the waiting time, from [the PDF section](!#5).' },
      { name: 'CDF', formula: '$F(x) = \\begin{cases} 0 & \\text{if } x < 0 \\\\ 1 - e^{-\\lambda x} & \\text{if } x \\geq 0 \\end{cases}$; survival $S(x) = P(X > x) = e^{-\\lambda x}$', note: 'closed form, so no tables are needed, unlike the normal',
        sub: 'The probability of waiting at most $x$, and its tail, from [the CDF section](!#6).' },
      { name: 'Expected value', formula: '$\\displaystyle E[X] = \\frac{1}{\\lambda}$', note: 'the reciprocal of the rate',
        sub: 'The average waiting time, derived in [the expected value section](!#7).' },
      { name: 'Variance', formula: '$\\displaystyle \\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$; $\\displaystyle \\sigma = \\frac{1}{\\lambda} = E[X]$', note: 'for every $\\lambda$, the standard deviation equals the mean',
        sub: 'How widely waiting times spread, worked out in [variance and standard deviation](!#8).' },
      { name: 'Mode and median', formula: '$\\text{Mode} = 0$; $\\displaystyle \\text{Median} = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$', note: 'right-skewed: mode $<$ median $<$ mean',
        sub: 'The most likely waiting time and the time by which half the waits are over, found in [mode and median](!#9).' },
      { name: 'Quantile function', formula: '$\\displaystyle x_p = \\frac{-\\ln(1 - p)}{\\lambda}$', note: 'a closed-form inverse CDF, so sampling is straightforward',
        sub: 'The waiting time below which a share $p$ of all waits fall, solved in [quantiles and percentiles](!#10).' },
      { name: 'Memoryless property', formula: '$P(X > s + t \\mid X > s) = P(X > t)$; hazard rate $h(x) = \\lambda$, constant', note: 'the only continuous distribution with this property; no aging',
        sub: 'Time already spent waiting does not shorten the wait ahead, as [the properties section](!#15) proves.' },
      { name: 'Poisson connection', formula: 'events at rate $\\lambda$ have inter-arrival times $\\sim \\operatorname{Exp}(\\lambda)$', note: 'the continuous-time analog of the geometric distribution',
        sub: 'The gaps between Poisson events are exponential, as [related distributions](!#16) shows.' },
      { name: 'Canonical example', formula: 'customer arrivals at $\\lambda = 3$ per hour', note: '$E[X] = 20$ min, median $\\approx 13.9$ min, $\\sigma = 20$ min',
        sub: 'The arrivals setting the page works through, starting in [the expected value section](!#7).' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the exponential mean" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = \\frac{1}{\\lambda}$' },
    steps: [
      { action: 'Write the expected value', math: '$\\displaystyle E[X] = \\int_{0}^{\\infty} x \\cdot \\lambda e^{-\\lambda x} \\, dx$', why: 'The PDF is $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$.' },
      { action: 'Integrate by parts', math: '$\\displaystyle E[X] = \\left[-x e^{-\\lambda x}\\right]_{0}^{\\infty} + \\int_{0}^{\\infty} e^{-\\lambda x} \\, dx$', why: 'With $u = x$ and $dv = \\lambda e^{-\\lambda x} dx$.' },
      { action: 'Drop the boundary term', math: '$\\displaystyle E[X] = \\int_{0}^{\\infty} e^{-\\lambda x} \\, dx$', why: 'The first term vanishes at both limits.' },
      { action: 'Integrate', math: '$\\displaystyle = \\left[-\\frac{1}{\\lambda} e^{-\\lambda x}\\right]_{0}^{\\infty}$' },
      { action: 'Evaluate at the limits', math: '$\\displaystyle = 0 - \\left(-\\frac{1}{\\lambda}\\right) = \\frac{1}{\\lambda}$' },
    ],
    conclusion: { text: '$E[X] = \\frac{1}{\\lambda}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the exponential variance" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$' },
    steps: [
      { math: '$\\mathbb{E}[X^2] = \\int_{0}^{\\infty} x^2 \\cdot \\lambda e^{-\\lambda x} \\, dx$', tag: 'PDF', why: 'The PDF is $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$' },
      { math: '$= \\frac{2}{\\lambda^2}$', tag: 'integrate', why: 'Integration by parts twice, or the gamma function' },
      { math: '$\\mathrm{Var}(X) = \\frac{2}{\\lambda^2} - \\left(\\frac{1}{\\lambda}\\right)^2$', tag: 'key step', key: true, why: 'The computational formula, with $\\mu = \\frac{1}{\\lambda}$ from the expected value section' },
      { math: '$= \\frac{2}{\\lambda^2} - \\frac{1}{\\lambda^2}$', tag: 'square', why: 'Squaring the mean' },
      { math: '$= \\frac{1}{\\lambda^2}$', tag: 'subtract', why: 'Same denominator' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = \\frac{1}{\\lambda^2}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the exponential median" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Find', text: 'The median $m$, where $P(X \\leq m) = 0.5$' },
    steps: [
      { math: '$1 - e^{-\\lambda m} = 0.5$', tag: 'CDF', why: 'Setting the CDF $F(x) = 1 - e^{-\\lambda x}$ equal to $0.5$ at $x = m$' },
      { math: '$e^{-\\lambda m} = 0.5$', tag: 'rearrange', why: 'Move the exponential to one side' },
      { math: '$-\\lambda m = \\ln(0.5) = -\\ln(2)$', tag: 'key step', key: true, why: 'Take the natural logarithm of both sides' },
      { math: '$m = \\frac{\\ln(2)}{\\lambda}$', tag: 'divide', why: 'Divide by $-\\lambda$' },
    ],
    conclusion: { text: '$\\text{Median} = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the exponential quantile formula" (chain), from the page's own formulas.
  const proofStepsData4 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Find', text: 'The $p$-th quantile $x_p$, where $P(X \\leq x_p) = p$' },
    steps: [
      { math: '$1 - e^{-\\lambda x_p} = p$', tag: 'CDF', why: 'Solving $F(x_p) = p$ with the CDF $F(x) = 1 - e^{-\\lambda x}$' },
      { math: '$e^{-\\lambda x_p} = 1 - p$', tag: 'rearrange', why: 'Move the exponential to one side' },
      { math: '$-\\lambda x_p = \\ln(1 - p)$', tag: 'key step', key: true, why: 'Take the natural logarithm of both sides' },
      { math: '$x_p = -\\frac{\\ln(1 - p)}{\\lambda} = \\frac{-\\ln(1 - p)}{\\lambda}$', tag: 'divide', why: 'Divide by $-\\lambda$' },
    ],
    conclusion: { text: '$x_p = \\frac{-\\ln(1 - p)}{\\lambda}$' },
  };

  // SpecialCases 2026-11-09: "Three special values of the rate" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$f(x) = \\begin{cases} \\lambda e^{-\\lambda x} & \\text{if } x \\geq 0 \\\\ 0 & \\text{if } x < 0 \\end{cases}$' },
    cases: [
      { when: '$\\lambda = 1$', tag: 'unit exponential', rule: '$f(x) = e^{-x} \\text{ for } x \\geq 0$', examples: '$\\text{Exp}(1)$',
        why: 'This simplified form is often used in theoretical work.',
        more: 'Any exponential random variable $X \\sim \\text{Exp}(\\lambda)$ can be transformed to unit exponential: $Y = \\lambda X \\sim \\text{Exp}(1)$.' },
      { when: '$\\lambda \\to 0$', tag: 'rare events', rule: 'The mean $\\frac{1}{\\lambda} \\to \\infty$', examples: 'more spread out, mass shifts toward larger values',
        why: 'Events become increasingly rare: the average wait grows without bound.',
        more: 'The density near zero approaches zero. This represents the limit of extremely infrequent events.' },
      { when: '$\\lambda \\to \\infty$', tag: 'point mass at 0', tone: 'warn', rule: 'The mean $\\frac{1}{\\lambda} \\to 0$', examples: 'all probability concentrates near zero',
        why: 'Events occur nearly instantaneously: the average wait shrinks to zero.',
        more: 'The distribution degenerates toward a point mass at zero. This represents the limit where waiting time becomes negligible.' },
    ],
  };

   return {
      props:{
        pageTheorems,
    specialCasesData,
    proofStepsData4,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Exponential Distribution: PDF, CDF & Properties | Learn Math Class",
        description: "Learn the exponential distribution for modeling waiting times. Understand the PDF, CDF, memoryless property, mean, variance, and real-world applications.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/continuous/exponential",
        name: "Exponential Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ExponentialDistributionPage({ pageTheorems,  specialCasesData, proofStepsData4, proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One way to describe a quiet call centre: time how long you wait for the next call.`,
        content: [
          `The probabilistic experiment behind the exponential distribution focuses on waiting time rather than counts or measurements. The experiment observes how long it takes until a particular event happens, under the assumption that the event occurs continuously and unpredictably, but at a steady average rate.`,
          `The exponential distribution captures the idea that short waiting times are common, while long waits are possible but become progressively more rare.`,
        ],
        visual: ciSvg('survival'),
      },
      {
        id: 'second',
        lead: `Another way: count the calls that arrive in a window of time.`,
        content: [
          `If calls come in at an average of 2 per hour, independently of one another, the number of calls in $t$ hours is [Poisson](!/probability/distributions/discrete/poisson) with mean $2t$. The chance of no call at all in that window is the Poisson probability of zero, $e^{-2t}$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For every window length, the two descriptions give the same number.`,
        content: [
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: "the wait is longer than t" and "no call arrives in the first t hours" are the same event.`,
        content: [
          `Waiting more than half an hour means exactly that the first half hour passed without a call. One process, two questions — how many, and how long — so the waiting probabilities are forced by the counting ones: $P(\\text{wait} > t) = e^{-\\lambda t}$ for a rate $\\lambda$.`,
          `This framework applies when [events](!/probability/events) occur [independently](!/probability/independence), one at a time, and without buildup or anticipation. Time is continuous, and probability accumulates smoothly as time passes.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [exponential distribution](!/probability/definitions#exponential_distribution) with rate $\\lambda$ is the distribution of the waiting time until the next event when events occur independently at average rate $\\lambda$: it has density $f(x) = \\lambda e^{-\\lambda x}$ for $x \\geq 0$, and $P(X > x) = e^{-\\lambda x}$.`,
        footer: `So the wait for the next call is exponential with $\\lambda = 2$ per hour: $P(\\text{wait} > 1) = e^{-2} \\approx 0.135$.`,
      },
      {
        id: 'kind',
        lead: `It is a continuous distribution of a waiting time — and it has no memory.`,
        content: [
          `A defining characteristic of this experiment is lack of memory. The process does not "age": the chance that the [event](!/probability/events) occurs in the next instant does not depend on how much time has already passed. Waiting longer provides no advantage or disadvantage—the system resets at every moment.`,
          sectionsContent.obj1.example,
          sectionsContent.links.examples,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to reach for: counts per window are Poisson, gaps between events are exponential — and check how the parameter is given.`,
        content: `Both rest on the same rate $\\lambda$ and the same assumptions: independent events, constant rate. Some texts and software give the exponential a scale $\\beta = 1/\\lambda$, the mean wait, instead of the rate; the [notation](!/probability/distributions/continuous/exponential#2) section shows how to tell which is meant.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the parameter, the density and CDF, the mean, variance, mode and median, and the memoryless property in detail.`,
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
        id:'2',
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
            current={'/probability/distributions/continuous/exponential'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
           <div key={'parameters-exponential'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
                      {processContent(sectionsContent.obj3.content,)}
                  </div>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
           <div key={'pdf-exponential'} style={{transform:'scale(0.8)'}}>
                   
                    <ExponentialDistribution/>
                    </div>,
                  <div key={'unit-u_5_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_0 }} />,
          `Accumulating this density gives the CDF below.`,
          <DiagramFrame
            key={'four-sides-exponential-pdf-intuition'}
            id="exponential-pdf-intuition"
            title="Intuition Behind the Formula"
            source="/probability/distributions/continuous/exponential"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_exponentialDensity} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
            <div key={'cdf-exponential'} style={{transform:'scale(0.8)'}}>
                   
                    <ExponentialDistributionCDF/>
                    </div>,
                  <div key={'unit-u_6_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_6_1 }} />,
          `The expected value follows from integrating this same density.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find an exponential probability](!/probability/distributions/methods/exponential-probability) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-exponential-mean'} id="exponential-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-exponential-mean-steps'}
            id="exponential-mean-steps"
            title="Deriving the exponential mean"
            source="/probability/distributions/continuous/exponential"
            related={false}
            before={"The integration by parts one step at a time. Use Next and Back to move through it."}
            after={"Integration by parts turns the integral of $x \\cdot \\lambda e^{-\\lambda x}$ into the integral of $e^{-\\lambda x}$ alone, which gives $\\frac{1}{\\lambda}$ directly."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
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
          <Theorem key={'thm-exponential-variance'} id="exponential-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule3,
          <DiagramFrame
            key={'proof-steps-exponential-variance-steps'}
            id="exponential-variance-steps"
            title="Deriving the exponential variance"
            source="/probability/distributions/continuous/exponential"
            related={false}
            before={"The variance computation above as a chain, from $\\mathbb{E}[X^2]$ to the computational formula."}
            after={"With $\\mathbb{E}[X^2] = \\frac{2}{\\lambda^2}$, the gold step subtracts $\\frac{1}{\\lambda^2}$ and leaves exactly the square of the mean."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj8.afterProof,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'proof-steps-exponential-median-steps'}
            id="exponential-median-steps"
            title="Deriving the exponential median"
            source="/probability/distributions/continuous/exponential"
            related={false}
            before={"Solving $F(m) = 0.5$ as a chain of steps, each with what it does."}
            after={"Taking logarithms is the gold step: it frees $m$ from the exponent, and the rate $\\lambda$ only rescales the answer."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj9.afterProof,
          <div key={'unit-expCenters'} dangerouslySetInnerHTML={{ __html: demoUnits.expCenters }} />,
          `With λ = 3 per hour all three scale by 1/3: mode 0, median 13.9 minutes, mean 20 minutes.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'proof-steps-exponential-quantile-steps'}
            id="exponential-quantile-steps"
            title="Deriving the exponential quantile formula"
            source="/probability/distributions/continuous/exponential"
            related={false}
            before={"Solving $F(x_p) = p$ as a chain of steps, each with what it does."}
            after={"These are the steps of the median with $0.5$ replaced by $p$; at $p = 0.5$ the formula gives $\\frac{\\ln(2)}{\\lambda}$ again."}
          >
            <ProofSteps data={proofStepsData4} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj10.afterProof,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'four-sides-exponential-common-applications'}
            id="exponential-common-applications"
            title="Common Applications"
            source="/probability/distributions/continuous/exponential"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_exponentialUses} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'exponential-calc'}>
          <ExponentialDistributionCalculator/>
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
            key={'special-cases-exponential-rate-special-cases'}
            id="exponential-rate-special-cases"
            title="Three special values of the rate"
            source="/probability/distributions/continuous/exponential"
            related={false}
            before={"One row per special value of the rate $\\lambda$. Click a row for more on what happens there."}
            after={"All three rows come from the one rate $\\lambda$: since $\\lambda X \\sim \\text{Exp}(1)$, changing it only rescales the wait."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj14.afterCases,
          <Theorem key={'thm-memoryless-property'} id="memoryless-property" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.afterCasesAfterRule1,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <div key={'unit-memoryless'} dangerouslySetInnerHTML={{ __html: demoUnits.memoryless }} />,
          `Any other density would change shape after conditioning; this is why the exponential is the only memoryless one.`,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <Theorem key={'thm-exponential-poisson-link'} id="exponential-poisson-link" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj16.contentAfterRule4,
          <DiagramFrame
            key={'concept-map-exponential-related-distributions'}
            id="exponential-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/continuous/exponential"
            related={false}
          >
            <ConceptMap data={cm_exponentialRelated} variant="graph" />
          </DiagramFrame>,
        ]
    },
    {
        id:'capstone',
        title:sectionsContent.capstone.title,
        link:sectionsContent.capstone.link,
        content:[
          sectionsContent.capstone.content,
          <DiagramFrame
            key={'formula-summary'}
            id="exponential-distribution-formula-summary"
            title="Exponential distribution at a glance"
            source="/probability/distributions/continuous/exponential"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.capstone.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj18.title,
        link:sectionsContent.obj18.link,
        content:[
          sectionsContent.obj18.content,
          <DiagramFrame
            key={'obj18-mistakes'}
            id="exponential-distribution-pitfalls"
            title="Common pitfalls with the exponential distribution"
            source="/probability/distributions/continuous/exponential"
            after={sectionsContent.obj18.after}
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
        title:`Exponential Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Exponential Distribution</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"
    secondaryNavTitle="Other Continuous Distributions" 
   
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