// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import ContinuousUniformDistribution from '@/app/components/visualizations/probability/continuous-distribution/ContinuousUniformDistribution'
// import ContinuousUniformDistributionCDF from '@/app/components/visualizations/probability/continuous-distribution/CDF/ContinuousUniformDistributionCDF'
// import ContinuousUniformCalculator from '@/app/components/calculators/probability/distributions/continuous/UniformDistributionCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'continuous uniform distribution',
//     'uniform distribution',
//     'rectangular distribution',
//     'uniform distribution formula',
//     'uniform PDF',
//     'uniform CDF',
//     'standard uniform distribution',
//     'uniform distribution mean',
//     'uniform distribution variance',
//     'random number generation',
//     'uniform probability',
//     'equal likelihood distribution',
//     'continuous probability distribution',
//     'uniform distribution calculator'
//   ]

//     const sectionsContent={
//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — the continuous analog: equal density at every point
// - [Probability Density Function](!/probability/definitions#probability_density_function) — $f(x) = 1/(b-a)$ defining the distribution
// - [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F(x) = (x-a)/(b-a)$
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = (a+b)/2$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = (b-a)^2/12$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind continuous uniform distribution`,
//       content:`
//       The probabilistic experiment behind the continuous uniform distribution begins with the assumption that an outcome can occur anywhere within a fixed interval, and that no location inside that interval is preferred over another. The key idea is not randomness over trials, but randomness over position or value. Once the bounds of the interval are set, the experiment treats every point between them as equally plausible.

// This type of experiment arises when the only information available is that a value lies somewhere between two limits, and there is no mechanism that biases one sub-interval over another. The uncertainty is purely geometric: probability corresponds to relative length, not to isolated points. Because the outcomes form a continuum, individual values have zero probability; only ranges matter.

// The defining feature of this experiment is complete symmetry across the interval. If one interval is twice as long as another, it is twice as likely to contain the outcome. Nothing else distinguishes outcomes.

// Like the [discrete uniform distribution](!/probability/distributions/discrete/uniform), the continuous uniform distribution is built on the idea of complete symmetry, no outcome is favored over another. The difference lies only in how probability is assigned: [discrete uniform](!/probability/distributions/discrete/uniform) spreads probability across a finite set of distinct values, while continuous uniform spreads it evenly across an entire interval, with probability determined by length rather than individual points.
//       `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       **Example**:

// Choose a real number at random between 0 and 10, with no additional information. The chance that the number lies between 2 and 4 depends only on the interval length (2 units), not on where it sits inside the range.
//       `,
  
  
//     },
//     obj2:{
//       title:`Notation`,
//       content:`
//       $X \\sim U(a, b)$ — distribution of the [random variable](!/probability/random-variables).

// $X \\sim \\text{Uniform}(a, b)$ — alternative explicit form.

// $U(a, b)$ or $\\text{Unif}(a, b)$ — used to denote the distribution itself (not the [random variable](!/probability/random-variables)).

// $U(0, 1)$ — the standard uniform distribution on the unit interval.

// **Note:** The continuous uniform distribution is distinct from the discrete uniform distribution. The continuous version has a probability density function, while the discrete version has a probability mass function.
      
//       @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Parameters`,
//       content:`
//       **a**: lower bound of the interval, where $a \\in \\mathbb{R}$

// **b**: upper bound of the interval, where $b \\in \\mathbb{R}$ and $b > a$

// The continuous uniform distribution is fully characterized by these two parameters. **a** and **b** define the endpoints of the interval where the random variable can take values. The distribution assigns equal probability density to every point in this interval, making it the simplest continuous distribution.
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
//       content:`
//       <h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
// The **probability density function (PDF)** of a **continuous uniform distribution** is given by:

// $$f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$$

// ### Intuition Behind the Formula

//  **Constant Density**: The uniform distribution has a flat, rectangular shape. The probability density is the same at every point within the interval [a, b].

//  **Parameters**:
//   • $a$: The minimum value the [random variable](!/probability/random-variables) can take
//   • $b$: The maximum value the [random variable](!/probability/random-variables) can take
//   • The width of the interval is $b - a$

//  **Support (Range of the Random Variable)**:
//   • The [random variable](!/probability/random-variables) $X$ can take any value in the closed interval: $[a, b]$
//   • Outside this interval, the probability density is zero
//   • The **support** is the finite interval [a, b]

//  **Logic Behind the Formula**:
//   • $\\frac{1}{b-a}$: The constant density ensures the total area under the curve equals 1
//   • The height of the rectangle is $\\frac{1}{b-a}$ and the width is $b-a$, so area = height × width = 1
//   • All subintervals of the same length have equal probability
//   • The total area under the curve equals 1:
  
//   $$\\int_{a}^{b} \\frac{1}{b-a}\\,dx = \\frac{1}{b-a} \\cdot (b-a) = 1$$

// **Practical Example:** A bus arrives at a stop every 10 minutes. If you arrive at a random time, your wait time $X$ follows $U(0, 10)$. The PDF is $f(x) = \\frac{1}{10} = 0.1$ for $0 \\leq x \\leq 10$. Any 2-minute interval within this range has the same probability: $P(3 \\leq X \\leq 5) = P(7 \\leq X \\leq 9) = 0.1 \\times 2 = 0.2$.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Cumulative Distribution Function (CDF)`,
//       content:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
// The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

// $$F(x) = \\begin{cases} 0 & \\text{if } x < a \\\\ \\frac{x-a}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 1 & \\text{if } x > b \\end{cases}$$

// **Key Properties**:
//  • $F(a) = 0$ (no probability mass below the lower bound)
//  • $F(b) = 1$ (all probability mass is within [a, b])
//  • The [CDF(Cumulative Density Function)](!/probability/cdf) increases linearly from 0 to 1 within the interval [a, b]
//  • For any $x$ in [a, b], $F(x)$ represents the fraction of the interval covered from $a$ to $x$

// **Practical Use:** The [CDF(Cumulative Density Function)](!/probability/cdf) for the uniform distribution is particularly simple. To find $P(X \\leq x)$ when $X \\sim U(0, 10)$ and $x = 3$: $F(3) = \\frac{3-0}{10-0} = 0.3$, meaning 30% of values fall below 3. For any probability calculation: $P(c \\leq X \\leq d) = F(d) - F(c) = \\frac{d-a}{b-a} - \\frac{c-a}{b-a} = \\frac{d-c}{b-a}$.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },

//     obj7: {
//   title: `Expected Value (Mean)`,
//   content: `
// For continuous distributions, the expected value emerges from integrating the product of each value with its density across the entire support. Applying the [continuous expected value definition](!/probability/expected-value#continuous) to the uniform distribution:

// $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$

// ### Formula

// $$E[X] = \\frac{a + b}{2}$$

// Where:
// $a$ = minimum value of the interval
// $b$ = maximum value of the interval

// ### Derivation and Intuition

// The continuous uniform distribution has PDF $f(x) = \\frac{1}{b-a}$ for $a \\leq x \\leq b$, and 0 elsewhere. Computing the expected value:

// $$E[X] = \\int_{a}^{b} x \\cdot \\frac{1}{b-a} \\, dx = \\frac{1}{b-a} \\int_{a}^{b} x \\, dx$$

// $$E[X] = \\frac{1}{b-a} \\left[\\frac{x^2}{2}\\right]_{a}^{b} = \\frac{1}{b-a} \\cdot \\frac{b^2 - a^2}{2}$$

// $$E[X] = \\frac{1}{b-a} \\cdot \\frac{(b-a)(b+a)}{2} = \\frac{b+a}{2}$$

// The result $E[X] = \\frac{a+b}{2}$ is the midpoint of the interval $[a, b]$. This makes perfect intuitive sense: when all values in an interval are equally likely, the average value is simply the center of that interval. The distribution is perfectly symmetric, and the expected value is the balance point.

// This formula is identical to the [discrete uniform distribution](!/probability/distributions/discrete/uniform#expected-value), showing that whether we count discrete equally-spaced values or measure continuous equally-dense values, the average lands at the center.

// ### Example

// Suppose a bus arrives randomly between 2:00 PM and 2:30 PM, modeled as uniform on the interval $[0, 30]$ minutes after 2:00 PM:

// $$E[X] = \\frac{0 + 30}{2} = 15 \\text{ minutes}$$

// The expected arrival time is 2:15 PM, exactly halfway through the 30-minute window. If you repeatedly sample random arrival times, the long-run average will converge to 15 minutes after 2:00 PM.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj8: {
//   title: `Variance and Standard Deviation`,
//   content: `
// The [variance](!/probability/variance#calculate) of a continuous random variable quantifies the spread of values around the [expected value (mean)](!/probability/expected-value). For continuous distributions, it is calculated through integration:

// $$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$

// Alternatively, using the computational formula:

// $$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$

// For the **continuous uniform distribution**, this calculation produces a simple relationship with the interval length.

// ### Formula

// $$\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$$

// Where:
// $a$ = minimum value of the interval
// $b$ = maximum value of the interval

// ### Derivation and Intuition

// Starting with the computational formula, we need to calculate $\\mathbb{E}[X^2]$.

// We know from the expected value section that $\\mu = \\frac{a+b}{2}$.

// The continuous uniform distribution has PDF $f(x) = \\frac{1}{b-a}$ for $a \\leq x \\leq b$:

// $$\\mathbb{E}[X^2] = \\int_{a}^{b} x^2 \\cdot \\frac{1}{b-a} \\, dx = \\frac{1}{b-a} \\int_{a}^{b} x^2 \\, dx$$

// $$\\mathbb{E}[X^2] = \\frac{1}{b-a} \\left[\\frac{x^3}{3}\\right]_{a}^{b} = \\frac{1}{b-a} \\cdot \\frac{b^3 - a^3}{3}$$

// Using the factorization $b^3 - a^3 = (b-a)(b^2 + ab + a^2)$:

// $$\\mathbb{E}[X^2] = \\frac{b^2 + ab + a^2}{3}$$

// Applying the computational formula:

// $$\\mathrm{Var}(X) = \\frac{b^2 + ab + a^2}{3} - \\left(\\frac{a+b}{2}\\right)^2$$

// After algebraic simplification:

// $$\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$$

// The result $\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$ shows that variance depends only on the interval width $(b-a)$. The divisor of 12 appears because probability mass is spread uniformly—not concentrated anywhere. A wider interval means greater spread; location doesn't matter, only the range size.

// This formula mirrors the [discrete uniform distribution](!/probability/distributions/discrete/uniform#variance), differing only in technical details between continuous and discrete cases.

// ### Standard Deviation

// $$\\sigma = \\frac{b-a}{\\sqrt{12}} = \\frac{b-a}{2\\sqrt{3}} \\approx 0.289(b-a)$$

// ### Example

// Suppose a bus arrives randomly between 2:00 PM and 2:30 PM, modeled as uniform on the interval $[0, 30]$ minutes:

// $$\\mathrm{Var}(X) = \\frac{(30-0)^2}{12} = \\frac{900}{12} = 75 \\text{ minutes}^2$$

// $$\\sigma = \\frac{30}{\\sqrt{12}} \\approx 8.66 \\text{ minutes}$$

// The variance of 75 min² and standard deviation of about 8.66 minutes indicate moderate spread. While the expected arrival is 15 minutes after 2:00 PM, typical variations are around ±8.66 minutes, meaning arrivals between roughly 6 and 24 minutes are common.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj9: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value where the [probability density function](!/probability/probability-function/pdf) reaches its maximum—the peak of the distribution curve.

// For the continuous uniform distribution, every value in the support has the same density:

// $$\\text{Mode} = \\text{Any value in } [a, b]$$

// **Intuition:** The continuous uniform [PDF](!/probability/probability-function/pdf) is constant:

// $$f(x) = \\frac{1}{b-a} \\text{ for } a \\leq x \\leq b$$

// Since the density function is flat across the entire interval, there is no single peak. Every point in $[a, b]$ is equally probable in terms of density, so every value is technically a [mode](!/probability/mode).

// This is the continuous analog of the [discrete uniform distribution](!/probability/distributions/discrete/uniform#mode), where all outcomes are equally likely.

// **Example:** 
// For a bus arriving uniformly between 2:00 PM and 2:30 PM (interval $[0, 30]$ minutes):

// Mode = Any value in [0, 30]

// There is no "most likely" arrival time—all times are equally probable. The density is constant at $f(x) = \\frac{1}{30}$ across the entire half-hour window.

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) = 0.5$—the point that divides the distribution's probability in half.

// For the continuous uniform distribution, the [median](!/probability/median) is:

// $$\\text{Median} = \\frac{a + b}{2}$$

// **Derivation:** Using the [CDF](!/probability/cdf) for the uniform distribution:

// $$F(x) = \\frac{x - a}{b - a} \\text{ for } a \\leq x \\leq b$$

// Setting $F(m) = 0.5$:

// $$\\frac{m - a}{b - a} = 0.5$$

// $$m - a = 0.5(b - a)$$

// $$m = a + 0.5(b - a) = \\frac{a + b}{2}$$

// **Intuition:** Because the distribution is perfectly symmetric and uniform, the point that divides probability in half is simply the midpoint of the interval. This also equals the [mean](!/probability/expected-value), as with all symmetric distributions.

// **Example:**
// For a bus arriving uniformly between 2:00 PM and 2:30 PM (interval $[0, 30]$ minutes):

// $$\\text{Median} = \\frac{0 + 30}{2} = 15 \\text{ minutes}$$

// Half of arrivals occur before 2:15 PM, and half occur after. This is also the [mean](!/probability/expected-value) arrival time.

// **Properties:**
// • For the continuous uniform distribution: median = [mean](!/probability/expected-value) = $\\frac{a+b}{2}$
// • The [mode](!/probability/mode) is not uniquely defined (all values equally dense)
// • Perfect symmetry ensures median and mean coincide
// • The median depends only on the endpoints $a$ and $b$, not on the interval width directly
// • This matches the [discrete uniform distribution](!/probability/distributions/discrete/uniform#median), where the median is also the midpoint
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

// ### Finding Quantiles for the Continuous Uniform Distribution

// For a continuous uniform distribution on the interval $[a, b]$, the [CDF](!/probability/cdf) is:

// $$F(x) = \\frac{x - a}{b - a} \\text{ for } a \\leq x \\leq b$$

// To find the $p$-th quantile, we solve $F(x_p) = p$:

// $$\\frac{x_p - a}{b - a} = p$$

// $$x_p - a = p(b - a)$$

// $$x_p = a + p(b - a)$$

// This gives the simple quantile formula:

// $$x_p = a + p(b - a)$$

// The $p$-th quantile is located a fraction $p$ of the way from $a$ to $b$ along the interval. This linear relationship makes quantiles for the uniform distribution particularly intuitive.

// ### Common Percentiles

// **25th Percentile (First Quartile, Q1):**

// $$x_{0.25} = a + 0.25(b - a) = a + \\frac{b - a}{4} = \\frac{3a + b}{4}$$

// About 25% of values fall below this point, located one-quarter of the way from $a$ to $b$.

// **50th Percentile (Median, Q2):**

// $$x_{0.50} = a + 0.50(b - a) = a + \\frac{b - a}{2} = \\frac{a + b}{2}$$

// This is the [median](!/probability/median), located exactly at the midpoint.

// **75th Percentile (Third Quartile, Q3):**

// $$x_{0.75} = a + 0.75(b - a) = a + \\frac{3(b - a)}{4} = \\frac{a + 3b}{4}$$

// About 75% of values fall below this point, located three-quarters of the way from $a$ to $b$.

// **Interquartile Range (IQR):**

// $$\\text{IQR} = Q3 - Q1 = \\frac{a + 3b}{4} - \\frac{3a + b}{4} = \\frac{b - a}{2}$$

// The IQR spans exactly half the total interval width, containing the middle 50% of the distribution.

// ### Example

// For a bus arriving uniformly between 2:00 PM and 2:30 PM (interval $[0, 30]$ minutes):

// **25th percentile:** $0 + 0.25(30 - 0) = 7.5$ minutes

// 25% of arrivals occur before 2:07:30 PM.

// **50th percentile:** $0 + 0.50(30 - 0) = 15$ minutes

// Half of arrivals occur before 2:15 PM (the [median](!/probability/median)).

// **75th percentile:** $0 + 0.75(30 - 0) = 22.5$ minutes

// 75% of arrivals occur before 2:22:30 PM.

// **IQR:** $22.5 - 7.5 = 15$ minutes

// The middle 50% of arrivals span a 15-minute window from 2:07:30 PM to 2:22:30 PM.

// ### Other Notable Percentiles

// **10th percentile:** $x_{0.10} = a + 0.10(b - a)$ (10% of values below this)

// **90th percentile:** $x_{0.90} = a + 0.90(b - a)$ (90% of values below this)

// **95th percentile:** $x_{0.95} = a + 0.95(b - a)$ (95% of values below this)

// For the uniform distribution, every percentile divides the interval proportionally—the $p$-th percentile is always located at position $p$ along the interval from $a$ to $b$. This makes the uniform distribution the simplest case for understanding quantiles.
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
// The continuous uniform distribution models situations where any value within an interval is equally likely, representing complete uncertainty within defined bounds.

// ### Common Applications

// **Random Number Generation:**
// • Computational random number generators produce uniform $[0,1]$ values
// • Simulations and Monte Carlo methods
// • Cryptographic applications
// • Statistical sampling algorithms

// **Scheduling and Timing:**
// • Random arrival times within a window
// • Bus/train arrival when schedule unknown
// • Meeting start times with imprecise information
// • Random delays or offsets

// **Physical and Geometric Problems:**
// • Random point selection on a line segment or interval
// • Angle measurements in certain contexts
// • Rounding errors in numerical computations
// • Random coordinates within bounded regions

// **Decision Making Under Ignorance:**
// • Modeling complete uncertainty about a parameter
// • Bayesian prior distributions (non-informative priors)
// • Initial estimates before data collection

// ### Why It Appears

// The uniform distribution represents maximum entropy—when you know only the minimum and maximum possible values, the uniform distribution assumes nothing else. It's the "default" model for complete ignorance within bounds.

// It also serves as the foundation for generating other distributions: by transforming uniform $[0,1]$ random variables using inverse [CDF](!/probability/cdf) methods, any continuous distribution can be simulated.

// ### Example Application

// A digital clock displays time in whole minutes. When you glance at it, the actual time has passed some fraction into the current minute. This fraction is uniformly distributed on $[0, 1)$ minutes, with [mean](!/probability/expected-value) 30 seconds.

// For scheduling, if a bus arrives "sometime between 2:00 and 2:30" with no further information, modeling arrival time as $\\text{Uniform}(0, 30)$ minutes reflects complete uncertainty, giving an expected wait of 15 minutes.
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

// obj14: {
//   title: `Special Cases`,
//   content: `
// The continuous uniform distribution, while mathematically simple, exhibits several special cases and edge behaviors worth understanding.

// ### Unit Interval Uniform Distribution

// When $a = 0$ and $b = 1$, we obtain the **standard uniform distribution** $\\text{Uniform}(0, 1)$:

// $$f(x) = 1 \\text{ for } 0 \\leq x \\leq 1$$

// This is the fundamental distribution in random number generation—all other continuous distributions can be generated by transforming uniform $[0, 1]$ random variables using the inverse [CDF](!/probability/cdf) method.

// Any uniform random variable $X \\sim \\text{Uniform}(a, b)$ can be transformed to standard uniform:

// $$U = \\frac{X - a}{b - a} \\sim \\text{Uniform}(0, 1)$$

// ### As Interval Width Approaches Zero

// As $b - a \\to 0$ (with midpoint $\\frac{a+b}{2}$ held constant), the uniform distribution degenerates to a point mass:

// $$\\lim_{b \\to a} \\text{Uniform}(a, b) = \\delta_{\\frac{a+b}{2}}$$

// All probability concentrates at a single value. The distribution becomes deterministic—no randomness remains.

// ### As Interval Width Increases

// As $b - a \\to \\infty$, the interval grows without bound:

// • The density $f(x) = \\frac{1}{b-a} \\to 0$ (probability spreads thinner)
// • [Variance](!/probability/variance) $\\frac{(b-a)^2}{12} \\to \\infty$ (uncertainty grows)
// • The distribution can no longer be normalized over the entire real line

// Unlike the normal distribution, a uniform distribution over $(-\\infty, \\infty)$ cannot exist as a proper probability distribution.

// ### Symmetric Interval Around Zero

// When $a = -c$ and $b = c$ for some $c > 0$, the distribution is symmetric around zero:

// $$X \\sim \\text{Uniform}(-c, c)$$

// Properties:
// • [Mean](!/probability/expected-value) $= 0$
// • [Variance](!/probability/variance) $= \\frac{(2c)^2}{12} = \\frac{c^2}{3}$
// • Useful for modeling symmetric errors or deviations

// ### Limiting Behavior and Connections

// **Relationship to Discrete Uniform:**
// The continuous uniform is the limiting case of the [discrete uniform distribution](!/probability/distributions/discrete/uniform) as the number of possible values increases and their spacing decreases:

// $$\\lim_{n \\to \\infty} \\text{DiscreteUniform}\\{a, a + \\Delta, a + 2\\Delta, \\ldots, b\\} \\to \\text{Uniform}(a, b)$$

// where $\\Delta = \\frac{b-a}{n}$ as the grid becomes infinitely fine.

// **Maximum Entropy:**
// Among all continuous distributions on $[a, b]$, the uniform distribution has **maximum entropy**—it represents the state of complete ignorance about where in the interval a value might fall.

// **Sum of Uniforms:**
// Unlike the normal and exponential distributions, sums of uniform random variables do **not** remain uniform. Instead, the sum of $n$ independent $\\text{Uniform}(0, 1)$ variables approaches normal by the [Central Limit Theorem](!/probability/central-limit-theorem).

// ### Practical Implications

// **Measurement Rounding:**
// Digital instruments that round to the nearest unit create uniform rounding errors on $[-0.5, 0.5]$. As precision decreases (rounding to nearest 10, 100, etc.), the interval widens proportionally.

// **Bounded Uncertainty:**
// When you know a parameter lies between $a$ and $b$ but have no other information, the uniform prior represents minimal assumptions—neither favoring high values nor low values within the range.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj15: {
//   title: `Properties`,
//   content: `
// The continuous uniform distribution has simple mathematical properties stemming from its constant density across the support interval.

// ### Symmetry

// The uniform distribution is **perfectly symmetric** around its midpoint $\\frac{a+b}{2}$:

// $$f\\left(\\frac{a+b}{2} + x\\right) = f\\left(\\frac{a+b}{2} - x\\right) \\text{ for } |x| \\leq \\frac{b-a}{2}$$

// This symmetry implies:
// • [Mean](!/probability/expected-value) = [Median](!/probability/median) = $\\frac{a+b}{2}$
// • [Mode](!/probability/mode) is not uniquely defined (all values equally probable)
// • The distribution is mirror-symmetric about its center

// ### Skewness

// $$\\text{Skewness} = 0$$

// Zero skewness confirms perfect symmetry. The uniform distribution has no tendency toward either tail—both sides balance exactly.

// ### Kurtosis

// $$\\text{Kurtosis} = 1.8$$

// $$\\text{Excess Kurtosis} = -1.2$$

// The uniform distribution has **negative excess kurtosis** (platykurtic). With kurtosis 1.8 < 3, it has lighter tails than the normal distribution. The flat shape means probability is spread evenly rather than concentrated at the center or in the tails.

// ### Tail Behavior

// The uniform distribution has **no tails** in the traditional sense:

// $$f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{for } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$$

// Probability density is constant within $[a, b]$ and exactly zero outside this interval. There is an abrupt cutoff at the boundaries—no gradual decay.

// This represents the opposite extreme from heavy-tailed distributions:
// • No values outside $[a, b]$ are possible
// • All values within $[a, b]$ are equally likely
// • No concept of "rare extreme events"

// ### Unique Mathematical Properties

// **Constant Density:**
// The defining property is uniform density:

// $$f(x) = \\frac{1}{b-a} \\text{ for all } x \\in [a, b]$$

// This makes many calculations algebraically simple.

// **Maximum Entropy on Bounded Interval:**
// Among all continuous distributions on $[a, b]$, the uniform distribution has the highest entropy:

// $$H = \\ln(b - a)$$

// It represents maximum uncertainty or minimum information—complete ignorance about where in $[a, b]$ a value falls.

// **Probability Proportional to Length:**
// For any subinterval $[c, d] \\subseteq [a, b]$:

// $$P(c \\leq X \\leq d) = \\frac{d - c}{b - a}$$

// Probability is simply the length of the subinterval divided by the total interval length.

// **Independence from Location:**
// The distribution shape depends only on interval width $b - a$, not on location. Shifting the interval preserves all distributional properties:

// $$\\text{Uniform}(a, b) \\stackrel{d}{=} \\text{Uniform}(a+c, b+c) \\text{ for any } c$$

// ### Useful Identities

// **Linear Transformation:**
// If $X \\sim \\text{Uniform}(a, b)$, then:

// $$Y = cX + d \\sim \\text{Uniform}(ca + d, cb + d) \\text{ for } c > 0$$

// Linear transformations preserve uniformity (with appropriate parameter adjustments).

// **Standardization:**
// Any uniform variable can be transformed to standard uniform:

// $$U = \\frac{X - a}{b - a} \\sim \\text{Uniform}(0, 1)$$

// **Inverse CDF Method:**
// The uniform [CDF](!/probability/cdf) is:

// $$F(x) = \\frac{x - a}{b - a}$$

// with inverse:

// $$F^{-1}(p) = a + p(b - a)$$

// This makes generating uniform random variables and computing [quantiles](!/probability/median) trivial.

// **Order Statistics:**
// For $n$ independent $\\text{Uniform}(0, 1)$ variables, the $k$-th order statistic follows a Beta$(k, n-k+1)$ distribution. The minimum and maximum have simple distributions:

// $$\\min(X_1, \\ldots, X_n) \\sim \\text{Uniform}(a, a + \\frac{b-a}{n})$$ (approximately, for large $n$)

// **Not Closed Under Addition:**
// Unlike the normal distribution, sums of independent uniform variables do **not** remain uniform. Instead, the sum approaches normal by the [Central Limit Theorem](!/probability/central-limit-theorem).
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
//     links:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       examples:`
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Continuous Uniform](!/probability/distributions/continuous/uniform#12) →@
//             `,
//                  calculators:`            
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Discrete Distributions Probability Calculators ](!/probability/calculators/continuous-distributions) →@
//         `,
  
//     },
  
//   }

//   const introContent = {
//   id: "intro",
//   title: "Continuous Uniform Distribution: Equal Likelihood Over an Interval",
//   content: `
//   The probabilistic experiment behind the continuous uniform distribution consists of selecting a value at random from a fixed interval, where no value within the interval is preferred over another. Any subinterval of equal length has the same probability of being selected. The randomness lies purely in position within the interval, not in frequency or accumulation of events.
//   `
// }

//   const faqQuestions = {
//     obj1: {
//       question: "What is the continuous uniform distribution?",
//       answer: "The continuous uniform distribution models situations where any value within a fixed interval [a, b] is equally likely. It has constant probability density across the interval and zero density outside it. Probability is proportional to interval length, making it the simplest continuous distribution."
//     },
//     obj2: {
//       question: "What is the standard uniform distribution?",
//       answer: "The standard uniform distribution is Uniform(0, 1), defined on the interval from 0 to 1. It serves as the foundation for random number generation—all other continuous distributions can be generated by transforming standard uniform random variables using the inverse CDF method."
//     },
//     obj3: {
//       question: "How do you calculate the mean of a uniform distribution?",
//       answer: "The mean of a uniform distribution on interval [a, b] is simply the midpoint: E[X] = (a + b)/2. Because all values are equally likely, the average is exactly at the center of the interval. The median also equals this value due to perfect symmetry."
//     },
//     obj4: {
//       question: "What is the variance formula for uniform distribution?",
//       answer: "The variance of a uniform distribution is Var(X) = (b - a)²/12, where (b - a) is the interval width. The divisor of 12 arises from spreading probability evenly across the interval. The standard deviation is (b - a)/√12, approximately 0.289 times the interval width."
//     },
//     obj5: {
//       question: "When should you use the uniform distribution?",
//       answer: "Use the uniform distribution when you know a value lies within a bounded interval but have no reason to favor any particular value over another. Common applications include random number generation, modeling arrival times within a window, rounding errors, and representing complete uncertainty within known bounds."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Continuous Uniform Distribution",
//       "description": "Learn the continuous uniform distribution for modeling equal probability over intervals. Understand PDF, CDF, mean, variance, and applications in random number generation.",
//       "url": "https://www.learnmathclass.com/probability/distributions/continuous/uniform",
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
//         "name": "Continuous Uniform Distribution"
//       },
//       "teaches": [
//         "How the uniform distribution models equal likelihood",
//         "The PDF and CDF of the uniform distribution",
//         "Mean and variance formulas for uniform distributions",
//         "Standard uniform distribution and random number generation",
//         "Maximum entropy property on bounded intervals",
//         "Real-world applications of uniform distributions"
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
//           "name": "Continuous Uniform Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/continuous/uniform"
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
//         title: "Continuous Uniform Distribution: PDF, Mean & Variance | Learn Math Class",
//         description: "Learn the continuous uniform distribution for modeling equal probability over intervals. Understand PDF, CDF, mean, variance, and applications in random number generation.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/continuous/uniform",
//         name: "Continuous Uniform Distribution"
//       },
        
//        }
//     }
//    }

// export default function ContinuousUniformDistributionPage({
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
          
//       <div key={'notation-uniform'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//                 {processContent(sectionsContent.obj2.content,)}
//             </div>,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//            <div key={'parameters-uniform'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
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
//           <div key={'pdf-uniform'} style={{transform:'scale(0.8)'}}>
//           <ContinuousUniformDistribution/>
//           </div>,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//            <div key={'cdf-uniform'} style={{transform:'scale(0.8)'}}>
//           <ContinuousUniformDistributionCDF/>
//           </div>,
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
//           <div key={'uniform-calc'}>
//           <ContinuousUniformCalculator/>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Continuous Uniform Distribution</h1>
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
import ContinuousUniformDistribution from '@/app/components/visualizations/probability/continuous-distribution/ContinuousUniformDistribution'
import ContinuousUniformDistributionCDF from '@/app/components/visualizations/probability/continuous-distribution/CDF/ContinuousUniformDistributionCDF'
import ContinuousUniformCalculator from '@/app/components/calculators/probability/distributions/continuous/UniformDistributionCalculator'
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
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Related Distributions 2026-11-15: section text written and its map added.
const cm_uniformRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    special: { label: 'special case', color: '#06357A', dash: '' },
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
    built: { label: 'built from', color: '#2563EB', dash: '6 4' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 150,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    bands: [{ from: 0, to: 1, label: 'Discrete', color: '#f1f5f9' }, { from: 1, to: 3, label: 'Continuous', color: '#eff6ff' }],
    nodes: [
      { id: 'du', name: 'Discrete uniform', x: 0, y: 1, href: '/probability/distributions/discrete/uniform', text: 'Finitely many equally likely values.' },
      { id: 'any', name: 'Any distribution', x: 1, y: 0, text: 'Any continuous distribution with CDF $F$ can be drawn from one uniform value.' },
      { id: 'cu', name: 'Continuous uniform', x: 1, y: 1, text: 'All values in an interval equally likely. On $(0, 1)$ it is what a random-number generator produces.' },
      { id: 'norm', name: 'Normal', x: 1, y: 2, href: '/probability/distributions/continuous/normal', text: 'The bell curve that sums of many independent values approach.' },
      { id: 'exp', name: 'Exponential', x: 2, y: 0.2, href: '/probability/distributions/continuous/exponential', text: 'The waiting time between events at a constant rate $\\lambda$.' },
      { id: 'beta', name: 'Beta', x: 2.2, y: 1, text: 'The $k$-th smallest of $n$ uniform values on $(0, 1)$ follows $\\text{Beta}(k, n - k + 1)$.' },
      { id: 'tri', name: 'Triangular', x: 2, y: 1.8, text: 'A density on $[0, 2]$ that rises to a peak at $1$ and falls back.' },
    ],
    edges: [
      { from: 'du', to: 'cu', kind: 'limit', label: 'finer grid', text: 'the discrete uniform turns into the continuous uniform as its values get closer together' },
      { from: 'cu', to: 'any', kind: 'built', label: '$F^{-1}(U)$', text: 'if $U$ is uniform on $(0, 1)$, then $F^{-1}(U)$ has CDF $F$' },
      { from: 'cu', to: 'exp', kind: 'built', label: '$-\\ln U / \\lambda$', text: 'if $U$ is uniform on $(0, 1)$, then $-\\frac{\\ln U}{\\lambda}$ is $\\text{Exp}(\\lambda)$' },
      { from: 'cu', to: 'beta', kind: 'special', label: '$\\text{Beta}(1, 1)$', text: 'the uniform on $(0, 1)$ is the beta distribution with both parameters equal to $1$' },
      { from: 'cu', to: 'tri', kind: 'built', label: 'sum of two', text: 'the sum of two independent uniform values on $(0, 1)$ is triangular on $[0, 2]$' },
      { from: 'cu', to: 'norm', kind: 'limit', label: 'sum of many', text: 'the sum of $n$ independent uniform values on $(0, 1)$ approaches the normal with mean $\\frac{n}{2}$ and variance $\\frac{n}{12}$' },
    ],
  },
};

const sw_uniformDensity = {
  center: { name: 'Uniform density', sub: '$f(x) = \\frac{1}{b-a}$ on $[a, b]$' },
  quadrants: [
    { title: 'Constant density', items: [
      'A flat, rectangular shape.',
      'The density is the same at every point within the interval $[a, b]$.' ] },
    { title: 'Parameters', items: [
      '$a$: the minimum value the random variable can take.',
      '$b$: the maximum value the random variable can take.',
      'The width of the interval is $b - a$.' ] },
    { title: 'Support', items: [
      '$X$ can take any value in the closed interval $[a, b]$.',
      'Outside this interval, the probability density is zero.' ] },
    { title: 'Logic behind the formula', items: [
      'The height of the rectangle is $\\frac{1}{b-a}$ and the width is $b-a$, so the area is $1$.',
      'All subintervals of the same length have equal probability.' ] }
  ]
};

import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

const sw_uniformUses = {
  center: { name: 'Continuous uniform distribution', sub: 'any value in an interval equally likely' },
  quadrants: [
    { title: 'Random Number Generation', items: [ 'Computational random number generators produce uniform $[0,1]$ values', 'Simulations and Monte Carlo methods', 'Cryptographic applications', 'Statistical sampling algorithms' ] },
    { title: 'Scheduling and Timing', items: [ 'Random arrival times within a window', 'Bus or train arrival when the schedule is unknown', 'Meeting start times with imprecise information', 'Random delays or offsets' ] },
    { title: 'Physical and Geometric Problems', items: [ 'Random point selection on a line segment or interval', 'Angle measurements in certain contexts', 'Rounding errors in numerical computations', 'Random coordinates within bounded regions' ] },
    { title: 'Decision Making Under Ignorance', items: [ 'Modeling complete uncertainty about a parameter', 'Bayesian prior distributions (non-informative priors)', 'Initial estimates before data collection' ] }
  ]
};

import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a continuous uniform probability", href: "/probability/distributions/methods/continuous-uniform-probability", desc: "Equally likely anywhere on $[a, b]$: the probability of an interval is its length over $b - a$, after clipping to the support.", level: "composite", here: "#5" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Find a discrete uniform probability", href: "/probability/distributions/methods/discrete-uniform-probability", desc: "Equally likely whole numbers from $a$ to $b$: count the values in the event and divide by $b - a + 1$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/distributions/continuous/uniform')

  const keyWords = [
    'continuous uniform distribution',
    'uniform distribution',
    'rectangular distribution',
    'uniform distribution formula',
    'uniform PDF',
    'uniform CDF',
    'standard uniform distribution',
    'uniform distribution mean',
    'uniform distribution variance',
    'random number generation',
    'uniform probability',
    'equal likelihood distribution',
    'continuous probability distribution',
    'uniform distribution calculator'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // capstone — summary: Continuous Uniform at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a, b ∈ ℝ with a &lt; b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">endpoints of the interval; width = b − a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ∈ [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">density is zero outside the interval</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pdf" style="${linkStyle}">PDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 1 / (b − a) on [a, b]; 0 elsewhere</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flat rectangle of height 1/(b − a), width b − a; total area = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = (x − a) / (b − a) on [a, b]; 0 below a; 1 above b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear ramp — probability scales with subinterval length</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = (a + b) / 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">midpoint of the interval</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = (b − a)<sup>2</sup> / 12; σ = (b − a) / √12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">depends only on the interval width, not on location</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median = (a + b) / 2; mode is not uniquely defined (every value in [a, b])</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perfectly symmetric — mean = median = midpoint</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quantile function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>p</sub> = a + p (b − a) for 0 &lt; p &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear; foundation of the inverse-CDF sampling method</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Standard case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Uniform(0, 1) — the standard uniform distribution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis of random-number generation; (X − a)/(b − a) ~ U(0, 1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">bus arriving uniformly between 2:00 and 2:30 PM: [0, 30] minutes</td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] = 15 min, Var(X) = 75 min<sup>2</sup>, σ ≈ 8.66 min</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // continuous uniform distribution") — template E, widening. Running
    // instance: a fair die against a bus arriving at a uniform time in the
    // next 30 minutes (the lengthProb demo's setting). Old obj1 text is kept
    // in sectionsContent.obj1, unused; its rule box, five passages, the
    // lengthProb demo frame with its line, the example box and the examples
    // link line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciFairTable = ciTableOpen(['question', 'fair die', 'bus at a random time in the next 30 minutes']) +
      ciRow(['chance of one exact outcome', '1/6 for each face', '0 for each exact moment'], { color: '#a4243b', cols: [2] }) +
      ciRow(['chance of a range of outcomes', 'number of faces ÷ 6', 'length of the window ÷ 30'], { shade: true }) +
      ciRow(['example', '3 or 4: 2/6 = 1/3', 'between minute 10 and 15: 5/30 = 1/6'], { last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — the continuous analog: equal density at every point
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f(x) = 1/(b-a)$ defining the distribution
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F(x) = (x-a)/(b-a)$
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = (a+b)/2$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = (b-a)^2/12$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind continuous uniform distribution`,
      content:`
      The probabilistic experiment behind the continuous uniform distribution begins with the assumption that an outcome can occur anywhere within a fixed interval, and that no location inside that interval is preferred over another. The key idea is not randomness over trials, but randomness over position or value. Once the bounds of the interval are set, the experiment treats every point between them as equally plausible.

This type of experiment arises when the only information available is that a value lies somewhere between two limits, and there is no mechanism that biases one sub-interval over another. The uncertainty is purely geometric: probability corresponds to relative length, not to isolated points. Because the outcomes form a continuum, individual values have zero probability; only ranges matter.

The defining feature of this experiment is complete symmetry across the interval.

Nothing else distinguishes outcomes.

Like the [discrete uniform distribution](!/probability/distributions/discrete/uniform), the continuous uniform distribution is built on the idea of complete symmetry, no outcome is favored over another. The difference lies only in how probability is assigned: [discrete uniform](!/probability/distributions/discrete/uniform) spreads probability across a finite set of distinct values, while continuous uniform spreads it evenly across an entire interval, with probability determined by length rather than individual points.
      `,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Choose a real number at random between 0 and 10, with no additional information. The chance that the number lies between 2 and 4 depends only on the interval length (2 units), not on where it sits inside the range.]@
      `,
  
  
    },
    notation:{
      title:`Continuous Uniform Notation`,
      lead:`The flat distribution has the plainest marks in the family and one genuine hazard: $U(a, b)$ names this family and [the discrete uniform](!/probability/distributions/discrete/uniform#15) equally well. What follows fixes the declaration, the density height that is a width's reciprocal, and the endpoints that turn out not to matter. All catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); $f$ for density from the [probability function](!/probability/probability-function#notation); interval brackets from [interval notation](!/functions/domain#2); $E[X]$ and $\\operatorname{Var}(X)$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'declaration-and-standard',
          tex:`$X \\sim U(a, b)$, $U(0,1)$`,
          read:`uniform on the interval from a to b — and the standard unit case`,
          means:`$U$, $\\operatorname{Unif}$, spelled-out $\\operatorname{Uniform}$; the two slots are the interval's endpoints, not a centre and a spread — unlike every other continuous family on the site, the parameters name **where** rather than how much. $U(0,1)$ is the standard instance and the source of essentially all computer-generated randomness.`,
          cases:`The same $U(a,b)$ serves the [discrete uniform](!/probability/distributions/discrete/uniform#15), so texts that use both disambiguate in prose or switch to $\\operatorname{DU}$ for the discrete one; a density in the neighborhood settles it in this family's favor.`,
          confusedWith:`A mean-and-spread pair. Reading $U(2, 8)$ as "centre 2, width 8" — the [normal's](!/probability/distributions/continuous/normal#2) habit — inverts the model completely; here the numbers are the interval's ends, and the centre $\\tfrac{a+b}{2}$ has to be computed.`,
        },
        {
          id:'density-height',
          tex:`$f(x) = \\dfrac{1}{b - a}$`,
          read:`constant density: one over the interval's width`,
          means:`A flat density whose height is fixed by the requirement that area equal one — so the height is the reciprocal of the width, with no $+1$ anywhere: the [discrete uniform's](!/probability/distributions/discrete/uniform#15) $1/(b-a+1)$ counts values, this measures an interval.`,
          cases:`Narrow intervals push the height above one — $U(0, 0.5)$ has density $2$ everywhere — the family's cleanest demonstration that a [density is not a probability](!/probability/probability-function#notation); probability only appears after multiplying by a width.`,
          confusedWith:`A probability of $\\tfrac{1}{b-a}$ per point. Every individual point carries probability zero here; the constant is a rate per unit length, and it becomes a probability only when an interval is specified.`,
        },
        {
          id:'endpoint-irrelevance',
          tex:`$[a, b]$ vs $(a, b)$`,
          read:`closed or open — the same distribution either way`,
          means:`Sources write the support as $[a,b]$, $(a,b)$ or any half-open mix, and all describe the same distribution: the endpoints are two points in an uncountable interval, so including or excluding them changes no probability at all. The [bracket-versus-parenthesis distinction](!/functions/domain#2) that decides membership elsewhere is inert here.`,
          cases:`The contrast is exactly what makes it notable: on the [discrete uniform](!/probability/distributions/discrete/uniform#15) dropping an endpoint deletes an outcome and rescales every probability, while here it deletes nothing measurable — the same edit, two entirely different consequences.`,
          confusedWith:`A meaningful distinction, imported from set theory. Arguing over whether $b$ "belongs" wastes the effort the notation is trying to save; what does matter is that $a < b$, since $a = b$ collapses the width and the density's denominator with it.`,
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
      **a**: lower bound of the interval, where $a \\in \\mathbb{R}$

**b**: upper bound of the interval, where $b \\in \\mathbb{R}$ and $b > a$

The continuous uniform distribution is fully characterized by these two parameters. **a** and **b** define the endpoints of the interval where the random variable can take values. The distribution assigns equal probability density to every point in this interval, making it the simplest continuous distribution.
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
      content:`
      <h3 style="color: #1e40af;">Probability Density Function (PDF)</h3>
The **probability density function (PDF)** of a **continuous uniform distribution** is given by:

@academic[formula_callout:Continuous Uniform PDF
$$f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$$
/probability/formulas#continuous_uniform_pdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

### Intuition Behind the Formula

 **Constant Density**: The uniform distribution has a flat, rectangular shape. The probability density is the same at every point within the interval [a, b].

 **Parameters**:
  • $a$: The minimum value the [random variable](!/probability/random-variables) can take
  • $b$: The maximum value the [random variable](!/probability/random-variables) can take
  • The width of the interval is $b - a$

 **Support (Range of the Random Variable)**:
  • The [random variable](!/probability/random-variables) $X$ can take any value in the closed interval: $[a, b]$
  • Outside this interval, the probability density is zero
  • The **support** is the finite interval [a, b]

 **Logic Behind the Formula**:
  • $\\frac{1}{b-a}$: The constant density ensures the total area under the curve equals 1
  • The height of the rectangle is $\\frac{1}{b-a}$ and the width is $b-a$, so area = height × width = 1
  • All subintervals of the same length have equal probability
  • The total area under the curve equals 1:
  
@academic[formula_callout:Probability Density Function (PDF) and Support (Range)
  $$\\int_{a}^{b} \\frac{1}{b-a}\\,dx = \\frac{1}{b-a} \\cdot (b-a) = 1$$]@

@academic[example:Practical Example
A bus arrives at a stop every 10 minutes. If you arrive at a random time, your wait time $X$ follows $U(0, 10)$. The PDF is $f(x) = \\frac{1}{10} = 0.1$ for $0 \\leq x \\leq 10$. Any 2-minute interval within this range has the same probability: $P(3 \\leq X \\leq 5) = P(7 \\leq X \\leq 9) = 0.1 \\times 2 = 0.2$.]@
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Cumulative Distribution Function (CDF)`,
      content:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

@academic[formula_callout:Continuous Uniform CDF
$$F(x) = \\begin{cases} 0 & \\text{if } x < a \\\\ \\frac{x-a}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 1 & \\text{if } x > b \\end{cases}$$
/probability/formulas#continuous_uniform_cdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Key Properties**:
 • $F(a) = 0$ (no probability mass below the lower bound)
 • $F(b) = 1$ (all probability mass is within [a, b])
 • The [CDF (Cumulative Distribution Function)](!/probability/cdf) increases linearly from 0 to 1 within the interval [a, b]
 • For any $x$ in [a, b], $F(x)$ represents the fraction of the interval covered from $a$ to $x$

@academic[pitfall,aside:true,width:35%:Extending the ramp past b
Using $\\frac{x-a}{b-a}$ beyond $b$ gives $F(15) = 1.5$ for $U(0, 10)$, so $P(8 \\leq X \\leq 15) = 1.5 - 0.8 = 0.7$. Above $b$ the CDF stays at $1$: $P(8 \\leq X \\leq 15) = 1 - 0.8 = 0.2$.
[Read more](!#pitfall-extending-the-ramp-past-b)]@

**Practical Use:** The [CDF (Cumulative Distribution Function)](!/probability/cdf) for the uniform distribution is particularly simple.

@academic[example:Example
To find $P(X \\leq x)$ when $X \\sim U(0, 10)$ and $x = 3$: $F(3) = \\frac{3-0}{10-0} = 0.3$, meaning 30% of values fall below 3.]@

For any probability calculation: $P(c \\leq X \\leq d) = F(d) - F(c) = \\frac{d-a}{b-a} - \\frac{c-a}{b-a} = \\frac{d-c}{b-a}$.
      `,
      before:``,
      after:``,
      link:'',
  
    },

    obj7: {
  title: `Expected Value (Mean)`,
  content: `
For continuous distributions, the expected value emerges from integrating the product of each value with its density across the entire support. Applying the [continuous expected value definition](!/probability/expected-value#continuous) to the uniform distribution:

@academic[formula_callout:Expected Value (Continuous)
$$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$
/probability/formulas#expected_value_continuous]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

### Formula`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$a$ = minimum value of the interval
$b$ = maximum value of the interval

### Derivation and Intuition

The continuous uniform distribution has PDF $f(x) = \\frac{1}{b-a}$ for $a \\leq x \\leq b$, and 0 elsewhere. Computing the expected value:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\int_{a}^{b} x \\cdot \\frac{1}{b-a} \\, dx = \\frac{1}{b-a} \\int_{a}^{b} x \\, dx$$]@

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{1}{b-a} \\left[\\frac{x^2}{2}\\right]_{a}^{b} = \\frac{1}{b-a} \\cdot \\frac{b^2 - a^2}{2}$$]@

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{1}{b-a} \\cdot \\frac{(b-a)(b+a)}{2} = \\frac{b+a}{2}$$]@
`,
      afterProof: `The result $E[X] = \\frac{a+b}{2}$ is the midpoint of the interval $[a, b]$. This makes perfect intuitive sense: when all values in an interval are equally likely, the average value is simply the center of that interval. The distribution is perfectly symmetric, and the expected value is the balance point.

This formula is identical to the [discrete uniform distribution](!/probability/distributions/discrete/uniform#expected-value), showing that whether we count discrete equally-spaced values or measure continuous equally-dense values, the average lands at the center.

### Example

Suppose a bus arrives randomly between 2:00 PM and 2:30 PM, modeled as uniform on the interval $[0, 30]$ minutes after 2:00 PM:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\frac{0 + 30}{2} = 15 \\text{ minutes}$$]@

@academic[pitfall,aside:true,width:35%:Halving the width
Computing $\\frac{b-a}{2}$ for $U(2, 8)$ gives $3$, half the length of the interval rather than its centre. The mean is $\\frac{a+b}{2} = \\frac{2+8}{2} = 5$.
[Read more](!#pitfall-halving-the-width)]@

The expected arrival time is 2:15 PM, exactly halfway through the 30-minute window. If you repeatedly sample random arrival times, the long-run average will converge to 15 minutes after 2:00 PM.

To compute the expected value of a continuous uniform distribution for your own parameters, step by step, use the [continuous uniform expected value calculator](!/probability/calculators/expected-value/continuous-uniform).
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Variance and Standard Deviation`,
  content: `
The [variance](!/probability/variance#calculate) of a continuous random variable quantifies the spread of values around the [expected value (mean)](!/probability/expected-value). For continuous distributions, it is calculated through integration:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$]@

Alternatively, using the computational formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$]@

For the **continuous uniform distribution**, this calculation produces a simple relationship with the interval length.

### Formula`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$a$ = minimum value of the interval
$b$ = maximum value of the interval

### Derivation and Intuition

Starting with the computational formula, we need to calculate $\\mathbb{E}[X^2]$.

We know from the expected value section that $\\mu = \\frac{a+b}{2}$.

The continuous uniform distribution has PDF $f(x) = \\frac{1}{b-a}$ for $a \\leq x \\leq b$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\int_{a}^{b} x^2 \\cdot \\frac{1}{b-a} \\, dx = \\frac{1}{b-a} \\int_{a}^{b} x^2 \\, dx$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\frac{1}{b-a} \\left[\\frac{x^3}{3}\\right]_{a}^{b} = \\frac{1}{b-a} \\cdot \\frac{b^3 - a^3}{3}$$]@

Using the factorization $b^3 - a^3 = (b-a)(b^2 + ab + a^2)$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathbb{E}[X^2] = \\frac{b^2 + ab + a^2}{3}$$]@

Applying the computational formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{b^2 + ab + a^2}{3} - \\left(\\frac{a+b}{2}\\right)^2$$]@

After algebraic simplification:

@academic[formula_callout:Continuous Uniform Variance
$$\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$$
/probability/formulas#continuous_uniform_variance]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
      afterProof: `The result $\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$ shows that variance depends only on the interval width $(b-a)$. The divisor of 12 appears because probability mass is spread uniformly—not concentrated anywhere. A wider interval means greater spread; location doesn't matter, only the range size.

This formula mirrors the [discrete uniform distribution](!/probability/distributions/discrete/uniform#variance), differing only in technical details between continuous and discrete cases.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\frac{b-a}{\\sqrt{12}} = \\frac{b-a}{2\\sqrt{3}} \\approx 0.289(b-a)$$]@

### Example

Suppose a bus arrives randomly between 2:00 PM and 2:30 PM, modeled as uniform on the interval $[0, 30]$ minutes:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\frac{(30-0)^2}{12} = \\frac{900}{12} = 75 \\text{ minutes}^2$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = \\frac{30}{\\sqrt{12}} \\approx 8.66 \\text{ minutes}$$]@

@academic[pitfall,aside:true,width:35%:Dividing the width by 12
Writing $\\sigma = \\frac{b-a}{12}$ gives $\\frac{30}{12} = 2.5$ minutes for the bus. The variance divides the squared width by $12$, so the root takes in the $12$ too: $\\sigma = \\frac{30}{\\sqrt{12}} \\approx 8.66$ minutes.
[Read more](!#pitfall-dividing-the-width-by-12)]@

The variance of 75 min² and standard deviation of about 8.66 minutes indicate moderate spread. While the expected arrival is 15 minutes after 2:00 PM, typical variations are around ±8.66 minutes, meaning arrivals between roughly 6 and 24 minutes are common.
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj9: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value where the [probability density function](!/probability/probability-function/pdf) reaches its maximum—the peak of the distribution curve.

For the continuous uniform distribution, every value in the support has the same density:

@academic[formula_callout:Mode and Median
$$\\text{Mode} = \\text{Any value in } [a, b]$$]@

**Intuition:** The continuous uniform [PDF](!/probability/probability-function/pdf) is constant:

@academic[formula_callout:Mode and Median
$$f(x) = \\frac{1}{b-a} \\text{ for } a \\leq x \\leq b$$]@

Since the density function is flat across the entire interval, there is no single peak. Every point in $[a, b]$ is equally probable in terms of density, so every value is technically a [mode](!/probability/mode).

This is the continuous analog of the [discrete uniform distribution](!/probability/distributions/discrete/uniform#mode), where all outcomes are equally likely.

@academic[example:Example
For a bus arriving uniformly between 2:00 PM and 2:30 PM (interval $[0, 30]$ minutes):

Mode = Any value in [0, 30]

There is no "most likely" arrival time—all times are equally probable. The density is constant at $f(x) = \\frac{1}{30}$ across the entire half-hour window.]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) = 0.5$—the point that divides the distribution's probability in half.

For the continuous uniform distribution, the [median](!/probability/median) is:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\frac{a + b}{2}$$]@

**Derivation:** Using the [CDF](!/probability/cdf) for the uniform distribution:

@academic[formula_callout:Mode and Median
$$F(x) = \\frac{x - a}{b - a} \\text{ for } a \\leq x \\leq b$$]@

Setting $F(m) = 0.5$:

@academic[formula_callout:Mode and Median
$$\\frac{m - a}{b - a} = 0.5$$]@

@academic[formula_callout:Mode and Median
$$m - a = 0.5(b - a)$$]@

@academic[formula_callout:Mode and Median
$$m = a + 0.5(b - a) = \\frac{a + b}{2}$$]@
`,
      afterProof: `**Intuition:** Because the distribution is perfectly symmetric and uniform, the point that divides probability in half is simply the midpoint of the interval. This also equals the [mean](!/probability/expected-value), as with all symmetric distributions.

**Example:**
For a bus arriving uniformly between 2:00 PM and 2:30 PM (interval $[0, 30]$ minutes):

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\frac{0 + 30}{2} = 15 \\text{ minutes}$$]@

Half of arrivals occur before 2:15 PM, and half occur after. This is also the [mean](!/probability/expected-value) arrival time.

**Properties:**
• For the continuous uniform distribution: median = [mean](!/probability/expected-value) = $\\frac{a+b}{2}$
• The [mode](!/probability/mode) is not uniquely defined (all values equally dense)
• Perfect symmetry ensures median and mean coincide
• The median depends only on the endpoints $a$ and $b$, not on the interval width directly
• This matches the [discrete uniform distribution](!/probability/distributions/discrete/uniform#median), where the median is also the midpoint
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

### Finding Quantiles for the Continuous Uniform Distribution

For a continuous uniform distribution on the interval $[a, b]$, the [CDF](!/probability/cdf) is:

@academic[formula_callout:Quantiles/Percentiles
$$F(x) = \\frac{x - a}{b - a} \\text{ for } a \\leq x \\leq b$$]@

To find the $p$-th quantile, we solve $F(x_p) = p$:

@academic[formula_callout:Quantiles/Percentiles
$$\\frac{x_p - a}{b - a} = p$$]@

@academic[formula_callout:Quantiles/Percentiles
$$x_p - a = p(b - a)$$]@

@academic[formula_callout:Quantiles/Percentiles
$$x_p = a + p(b - a)$$]@
`,
      afterProof: `This gives the simple quantile formula:

@academic[formula_callout:Quantiles/Percentiles
$$x_p = a + p(b - a)$$]@

The $p$-th quantile is located a fraction $p$ of the way from $a$ to $b$ along the interval. This linear relationship makes quantiles for the uniform distribution particularly intuitive.

### Common Percentiles

**25th Percentile (First Quartile, Q1):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.25} = a + 0.25(b - a) = a + \\frac{b - a}{4} = \\frac{3a + b}{4}$$]@

About 25% of values fall below this point, located one-quarter of the way from $a$ to $b$.

**50th Percentile (Median, Q2):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.50} = a + 0.50(b - a) = a + \\frac{b - a}{2} = \\frac{a + b}{2}$$]@

This is the [median](!/probability/median), located exactly at the midpoint.

**75th Percentile (Third Quartile, Q3):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.75} = a + 0.75(b - a) = a + \\frac{3(b - a)}{4} = \\frac{a + 3b}{4}$$]@

About 75% of values fall below this point, located three-quarters of the way from $a$ to $b$.

**Interquartile Range (IQR):**

@academic[formula_callout:Quantiles/Percentiles
$$\\text{IQR} = Q3 - Q1 = \\frac{a + 3b}{4} - \\frac{3a + b}{4} = \\frac{b - a}{2}$$]@

The IQR spans exactly half the total interval width, containing the middle 50% of the distribution.

@academic[example:Example

For a bus arriving uniformly between 2:00 PM and 2:30 PM (interval $[0, 30]$ minutes):

**25th percentile:** $0 + 0.25(30 - 0) = 7.5$ minutes

25% of arrivals occur before 2:07:30 PM.

**50th percentile:** $0 + 0.50(30 - 0) = 15$ minutes

Half of arrivals occur before 2:15 PM (the [median](!/probability/median)).

**75th percentile:** $0 + 0.75(30 - 0) = 22.5$ minutes

75% of arrivals occur before 2:22:30 PM.

**IQR:** $22.5 - 7.5 = 15$ minutes

The middle 50% of arrivals span a 15-minute window from 2:07:30 PM to 2:22:30 PM.]@

### Other Notable Percentiles

@academic[pitfall,aside:true,width:35%:Forgetting to add a
Taking $x_p = p \\cdot b$ for $U(10, 30)$ gives the 25th percentile $0.25 \\cdot 30 = 7.5$, below the interval. The quantile starts from $a$: $x_{0.25} = 10 + 0.25(30 - 10) = 15$.
[Read more](!#pitfall-forgetting-to-add-a)]@

**10th percentile:** $x_{0.10} = a + 0.10(b - a)$ (10% of values below this)

**90th percentile:** $x_{0.90} = a + 0.90(b - a)$ (90% of values below this)

**95th percentile:** $x_{0.95} = a + 0.95(b - a)$ (95% of values below this)

For the uniform distribution, every percentile divides the interval proportionally—the $p$-th percentile is always located at position $p$ along the interval from $a$ to $b$. This makes the uniform distribution the simplest case for understanding quantiles.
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
The continuous uniform distribution models situations where any value within an interval is equally likely, representing complete uncertainty within defined bounds.

### Common Applications

**Random Number Generation:**
• Computational random number generators produce uniform $[0,1]$ values
• Simulations and Monte Carlo methods
• Cryptographic applications
• Statistical sampling algorithms

**Scheduling and Timing:**
• Random arrival times within a window
• Bus/train arrival when schedule unknown
• Meeting start times with imprecise information
• Random delays or offsets

**Physical and Geometric Problems:**
• Random point selection on a line segment or interval
• Angle measurements in certain contexts
• Rounding errors in numerical computations
• Random coordinates within bounded regions

**Decision Making Under Ignorance:**
• Modeling complete uncertainty about a parameter
• Bayesian prior distributions (non-informative priors)
• Initial estimates before data collection

### Why It Appears

The uniform distribution represents maximum entropy—when you know only the minimum and maximum possible values, the uniform distribution assumes nothing else. It's the "default" model for complete ignorance within bounds.

It also serves as the foundation for generating other distributions: by transforming uniform $[0,1]$ random variables using inverse [CDF](!/probability/cdf) methods, any continuous distribution can be simulated.

### Example Application

A digital clock displays time in whole minutes. When you glance at it, the actual time has passed some fraction into the current minute. This fraction is uniformly distributed on $[0, 1)$ minutes, with [mean](!/probability/expected-value) 30 seconds.

For scheduling, if a bus arrives "sometime between 2:00 and 2:30" with no further information, modeling arrival time as $\\text{Uniform}(0, 30)$ minutes reflects complete uncertainty, giving an expected wait of 15 minutes.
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
The continuous uniform distribution, while mathematically simple, exhibits several special cases and edge behaviors worth understanding.

### Unit Interval Uniform Distribution

When $a = 0$ and $b = 1$, we obtain the **standard uniform distribution** $\\text{Uniform}(0, 1)$:

@academic[formula_callout:Special Cases
$$f(x) = 1 \\text{ for } 0 \\leq x \\leq 1$$]@

This is the fundamental distribution in random number generation—all other continuous distributions can be generated by transforming uniform $[0, 1]$ random variables using the inverse [CDF](!/probability/cdf) method.

Any uniform random variable $X \\sim \\text{Uniform}(a, b)$ can be transformed to standard uniform:

@academic[formula_callout:Special Cases
$$U = \\frac{X - a}{b - a} \\sim \\text{Uniform}(0, 1)$$]@

### As Interval Width Approaches Zero

As $b - a \\to 0$ (with midpoint $\\frac{a+b}{2}$ held constant), the uniform distribution degenerates to a point mass:

@academic[formula_callout:Special Cases
$$\\lim_{b \\to a} \\text{Uniform}(a, b) = \\delta_{\\frac{a+b}{2}}$$]@

All probability concentrates at a single value. The distribution becomes deterministic—no randomness remains.

### As Interval Width Increases

As $b - a \\to \\infty$, the interval grows without bound:

• The density $f(x) = \\frac{1}{b-a} \\to 0$ (probability spreads thinner)
• [Variance](!/probability/variance) $\\frac{(b-a)^2}{12} \\to \\infty$ (uncertainty grows)
• The distribution can no longer be normalized over the entire real line

Unlike the normal distribution, a uniform distribution over $(-\\infty, \\infty)$ cannot exist as a proper probability distribution.

### Symmetric Interval Around Zero

When $a = -c$ and $b = c$ for some $c > 0$, the distribution is symmetric around zero:

@academic[formula_callout:Special Cases
$$X \\sim \\text{Uniform}(-c, c)$$]@

Properties:
• [Mean](!/probability/expected-value) $= 0$
• [Variance](!/probability/variance) $= \\frac{(2c)^2}{12} = \\frac{c^2}{3}$
• Useful for modeling symmetric errors or deviations`,
  afterCases: `### Limiting Behavior and Connections

**Relationship to Discrete Uniform:**
The continuous uniform is the limiting case of the [discrete uniform distribution](!/probability/distributions/discrete/uniform) as the number of possible values increases and their spacing decreases:

@academic[formula_callout:Special Cases
$$\\lim_{n \\to \\infty} \\text{DiscreteUniform}\\{a, a + \\Delta, a + 2\\Delta, \\ldots, b\\} \\to \\text{Uniform}(a, b)$$]@

where $\\Delta = \\frac{b-a}{n}$ as the grid becomes infinitely fine.

**Maximum Entropy:**
Among all continuous distributions on $[a, b]$, the uniform distribution has **maximum entropy**—it represents the state of complete ignorance about where in the interval a value might fall.

**Sum of Uniforms:**
Unlike the normal distribution, sums of uniform random variables do **not** remain uniform. Instead, the sum of $n$ independent $\\text{Uniform}(0, 1)$ variables, once standardized, approaches normal by the [Central Limit Theorem](!/probability/central-limit-theorem).


The shape of the sum changes step by step. Two draws give a triangular density on $[0, 2]$ with its peak at $1$. Three draws give a density made of three pieces of parabolas on $[0, 3]$, which already looks like a bell. Each new draw adds $\\frac{1}{2}$ to the mean and $\\frac{1}{12}$ to the variance, so the sum of $n$ draws has mean $\\frac{n}{2}$ and variance $\\frac{n}{12}$.

### Practical Implications

**Measurement Rounding:**
Digital instruments that round to the nearest unit create uniform rounding errors on $[-0.5, 0.5]$. As precision decreases (rounding to nearest 10, 100, etc.), the interval widens proportionally.

**Bounded Uncertainty:**
When you know a parameter lies between $a$ and $b$ but have no other information, the uniform prior represents minimal assumptions—neither favoring high values nor low values within the range.
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj15: {
  title: `Properties`,
  content: `
The continuous uniform distribution has simple mathematical properties stemming from its constant density across the support interval.

### Symmetry

The uniform distribution is **perfectly symmetric** around its midpoint $\\frac{a+b}{2}$:

@academic[formula_callout:Properties
$$f\\left(\\frac{a+b}{2} + x\\right) = f\\left(\\frac{a+b}{2} - x\\right) \\text{ for } |x| \\leq \\frac{b-a}{2}$$]@

This symmetry implies:
• [Mean](!/probability/expected-value) = [Median](!/probability/median) = $\\frac{a+b}{2}$
• [Mode](!/probability/mode) is not uniquely defined (all values equally probable)
• The distribution is mirror-symmetric about its center

### Skewness

@academic[formula_callout:Properties
$$\\text{Skewness} = 0$$]@

Zero skewness confirms perfect symmetry. The uniform distribution has no tendency toward either tail—both sides balance exactly.

### Kurtosis

@academic[formula_callout:Properties
$$\\text{Kurtosis} = 1.8$$]@

@academic[formula_callout:Properties
$$\\text{Excess Kurtosis} = -1.2$$]@

The uniform distribution has **negative excess kurtosis** (platykurtic). With kurtosis 1.8 < 3, it has lighter tails than the normal distribution. The flat shape means probability is spread evenly rather than concentrated at the center or in the tails.

### Tail Behavior

The uniform distribution has **no tails** in the traditional sense:

@academic[formula_callout:Properties
$$f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{for } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$$]@

Probability density is constant within $[a, b]$ and exactly zero outside this interval. There is an abrupt cutoff at the boundaries—no gradual decay.

This represents the opposite extreme from heavy-tailed distributions:
• No values outside $[a, b]$ are possible
• All values within $[a, b]$ are equally likely
• No concept of "rare extreme events"

### Unique Mathematical Properties

**Constant Density:**
The defining property is uniform density:

@academic[formula_callout:Properties
$$f(x) = \\frac{1}{b-a} \\text{ for all } x \\in [a, b]$$]@

This makes many calculations algebraically simple.

**Maximum Entropy on Bounded Interval:**
Among all continuous distributions on $[a, b]$, the uniform distribution has the highest entropy:

@academic[formula_callout:Properties
$$H = \\ln(b - a)$$]@

It represents maximum uncertainty or minimum information—complete ignorance about where in $[a, b]$ a value falls.


The entropy depends only on the width of the interval, never on where it sits: $\\text{Uniform}(0, 2)$ and $\\text{Uniform}(100, 102)$ both have $H = \\ln 2$. Doubling the width adds $\\ln 2 \\approx 0.69$ to $H$, and halving it takes the same amount away, just as the variance $\\frac{(b-a)^2}{12}$ ignores the location and follows the width alone.

**Probability Proportional to Length:**
For any subinterval $[c, d] \\subseteq [a, b]$:

@academic[formula_callout:Properties
$$P(c \\leq X \\leq d) = \\frac{d - c}{b - a}$$]@

Probability is simply the length of the subinterval divided by the total interval length.

**Independence from Location:**
The distribution shape depends only on interval width $b - a$, not on location. Shifting the interval preserves all distributional properties:

@academic[formula_callout:Properties
$$\\text{Uniform}(a, b) \\stackrel{d}{=} \\text{Uniform}(a+c, b+c) \\text{ for any } c$$]@

### Useful Identities

**Linear Transformation:**
If $X \\sim \\text{Uniform}(a, b)$, then:

@academic[formula_callout:Properties
$$Y = cX + d \\sim \\text{Uniform}(ca + d, cb + d) \\text{ for } c > 0$$]@

Linear transformations preserve uniformity (with appropriate parameter adjustments).

**Standardization:**
Any uniform variable can be transformed to standard uniform:

@academic[formula_callout:Properties
$$U = \\frac{X - a}{b - a} \\sim \\text{Uniform}(0, 1)$$]@

**Inverse CDF Method:**
The uniform [CDF](!/probability/cdf) is:

@academic[formula_callout:Properties
$$F(x) = \\frac{x - a}{b - a}$$]@

with inverse:

@academic[formula_callout:Properties
$$F^{-1}(p) = a + p(b - a)$$]@

This makes generating uniform random variables and computing [quantiles](!/probability/median) trivial.

**Order Statistics:**
For $n$ independent $\\text{Uniform}(0, 1)$ variables, the $k$-th order statistic follows a Beta$(k, n-k+1)$ distribution. The minimum and maximum have simple distributions:

@academic[formula_callout:Properties
$$\\min(X_1, \\ldots, X_n) \\sim \\text{Beta}(1, n), \\qquad E[\\min] = \\frac{1}{n+1}$$]@

**Not Closed Under Addition:**
Unlike the normal distribution, sums of independent uniform variables do **not** remain uniform. Instead, the sum approaches normal by the [Central Limit Theorem](!/probability/central-limit-theorem).
  `,
  before: ``,
  after: ``,
  link: '',
},
  
    obj16:{
  
      title:`Related Distributions`,
      content:`
The uniform distribution is the raw material of the others. A computer's random numbers are uniform on $(0, 1)$, and every other distribution it draws from is a uniform value passed through a formula.

### Any continuous distribution: the inverse CDF

Let $U$ be uniform on $(0, 1)$ and let $F$ be the [CDF](!/probability/cdf) of the distribution that is wanted. Then $X = F^{-1}(U)$ has that distribution:`,
  contentAfterRule3: `
The last step uses the uniform's own rule, $P(U \\leq u) = u$. Read the other way, the same line says that $F(X)$ is uniform on $(0, 1)$ for any continuous variable $X$, so the percentile ranks of data are spread evenly.

### Exponential: the logarithm of a uniform

The [exponential](!/probability/distributions/continuous/exponential) CDF $F(x) = 1 - e^{-\\lambda x}$ can be inverted by hand, which gives the best-known case of the method. Since $1 - U$ is uniform as well, $U$ can stand in for it:

@academic[formula_callout:Related Distributions
$$X = -\\frac{\\ln U}{\\lambda} \\sim \\text{Exp}(\\lambda)$$]@

With $\\lambda = 2$ and a drawn value $U = 0.3$, the wait is $-\\frac{\\ln 0.3}{2} \\approx 0.60$.

### Discrete uniform: the same idea on a grid

The [discrete uniform](!/probability/distributions/discrete/uniform) distribution spreads probability evenly over finitely many values, and it turns into the continuous one as the grid gets finer, as [Special Cases](!#14) shows. The link also runs back: cut $(0, 1)$ into $n$ equal pieces and record which piece $U$ lands in, and the result $\\lfloor nU \\rfloor + 1$ is uniform on $1, 2, \\ldots, n$. A die roll is $\\lfloor 6U \\rfloor + 1$.

### Beta: uniform values put in order

The uniform on $(0, 1)$ is the beta distribution with both parameters equal to $1$. Draw $n$ independent uniform values and sort them: the $k$-th smallest follows $\\text{Beta}(k, n - k + 1)$, with mean $\\frac{k}{n + 1}$. The largest of the $n$ is the simplest case:

@academic[formula_callout:Related Distributions
$$P(\\max(U_1, \\ldots, U_n) \\leq x) = x^n$$]@

since all $n$ values must fall at or below $x$.

### Sums: triangular, then normal

The sum of two independent uniform values on $(0, 1)$ has a triangular density on $[0, 2]$ with its peak at $1$. The sum of $n$ of them follows the Irwin-Hall distribution, which looks like a bell from about $n = 3$ on and approaches the [normal](!/probability/distributions/continuous/normal) distribution with mean $\\frac{n}{2}$ and variance $\\frac{n}{12}$ as $n$ grows.

Of these, the inverse CDF link matters most in practice: it is how a simulation turns one source of uniform numbers into any distribution it needs.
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
      title:`Continuous Uniform at a Glance`,
      content:`This summary gathers the continuous uniform distribution on one card of ten rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the two endpoints and the interval between them as the support. Then come the flat density, the running total that rises in a straight line, the mean at the midpoint, the variance with the standard deviation, the mode and median, and the quantile. The last rows give the standard uniform on the unit interval and the example of a bus that arrives at a random moment within half an hour.`,
      formulaSheetAfter: `On this distribution a probability is simply a length: the share of the interval that an event covers. The mean and median sit at the midpoint, and the spread depends on the width alone, so moving the interval changes neither the variance nor the shape.`,
      before:``,
      after:``,
      link:'',
    },
    obj18:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip loses track of the interval $[a, b]$. The CDF stays at $1$ past $b$, the mean is the midpoint $\\frac{a + b}{2}$, the standard deviation is $\\frac{b - a}{\\sqrt{12}}$, and a quantile starts from $a$: $x_p = a + p(b - a)$. Checking that every value lies in the interval, and that no probability exceeds $1$, catches each slip.`,
      link:'',
    },
    links:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      examples:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Continuous Uniform](!/probability/distributions/continuous/uniform#12) →@
            `,
                 calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Continuous Distributions Probability Calculators ](!/probability/calculators/continuous-distributions) →@
        `,
  
    },
  
  }

  const introContent = {
  id: "intro",
  title: "Continuous Uniform Distribution: Equal Likelihood Over an Interval",
  content: `
  The probabilistic experiment behind the continuous uniform distribution consists of selecting a value at random from a fixed interval, where no value within the interval is preferred over another. Any subinterval of equal length has the same probability of being selected. The randomness lies purely in position within the interval, not in frequency or accumulation of events.
  `
}

  // FAQ pass: all five originals named their own h2 — the experiment, Special
  // Cases (the standard uniform), Expected Value (Mean), Variance, and
  // Real-World Examples. Replaced with the notation section's three traps,
  // each of which is the mirror of one on the discrete uniform page: the
  // endpoints-not-centre reading, the missing +1, and the inert bracket.
  // "Can a density exceed 1" is owned by the probability-function pages.
  // FAQ pass 2026-10-31: kept all three. Added where the 12 in the variance
  // comes from (one line under the derivation), why no uniform covers the
  // whole real line (Special Cases) and the inverse-CDF use of U(0, 1)
  // (one sentence under "Why It Appears").
  const faqQuestions = {
    obj1: {
      question: "Are the numbers in U(a, b) a centre and a spread?",
      answer: "No — they are the interval's two endpoints. Unlike every other continuous family, the parameters say where the distribution sits, not how much it varies. Reading U(2, 8) as centre 2 with width 8 — the habit [N(μ, σ²)](!/probability/distributions/continuous/normal#2) teaches — inverts the model. The centre here is (a + b)/2, which has to be computed rather than read off.",
      sectionId: "2"
    },
    obj2: {
      question: "Why is the uniform density 1/(b − a) with no +1?",
      answer: "Because it measures an interval rather than counting values. The height is whatever makes the area equal one, so it is the reciprocal of the width — nothing to add. The [discrete uniform's](!/probability/distributions/discrete/uniform#15) 1/(b − a + 1) counts the integers from a to b inclusive, which is a different job. Measuring has no fencepost problem.",
      sectionId: "5"
    },
    obj3: {
      question: "Does it matter whether the interval is written [a, b] or (a, b)?",
      answer: "Not here. The endpoints are two points in an uncountable interval, so including or excluding them changes no probability — sources use brackets, parentheses or any mix for the same distribution. On the [discrete uniform](!/probability/distributions/discrete/uniform#15) the same edit deletes an outcome and rescales everything. What does matter is a < b: at a = b the width and the density's denominator collapse together.",
      sectionId: "2"
    },
    obj4: {
      question: "Where does the 12 in the uniform variance come from?",
      answer: "From $\\frac{1}{3} - \\frac{1}{4}$. On $[0, 1]$ the mean is $\\frac{1}{2}$ and $E[X^2] = \\int_0^1 x^2\\,dx = \\frac{1}{3}$, so the variance is $\\frac{1}{3} - \\frac{1}{4} = \\frac{1}{12}$. Stretching the interval to width $b - a$ multiplies every distance from the mean by $b - a$, and the variance by $(b-a)^2$; shifting it changes nothing. That gives $\\frac{(b-a)^2}{12}$ for every uniform.",
      sectionId: "8"
    },
    obj5: {
      question: "Can a uniform distribution cover the whole real line?",
      answer: "No, not as a probability distribution. A constant density $c$ over $(-\\infty, \\infty)$ has total area $0$ if $c = 0$ and infinite area if $c > 0$, never $1$. Widening $[a, b]$ shows the same thing: the height $\\frac{1}{b-a}$ falls toward $0$ and the variance $\\frac{(b-a)^2}{12}$ grows without bound. The normal can spread over every real number only because its tails thin out.",
      sectionId: "14"
    },
    obj6: {
      question: "How are uniform random numbers used to simulate other distributions?",
      answer: "Through the inverse CDF. If $U \\sim U(0, 1)$ and $F$ is an invertible CDF, then $X = F^{-1}(U)$ has CDF $F$, because $P(F^{-1}(U) \\le x) = P(U \\le F(x)) = F(x)$. For example, the [exponential quantile function](!/probability/distributions/continuous/exponential#10) turns $U$ into $-\\frac{\\ln(1 - U)}{\\lambda}$, an exponential wait with rate $\\lambda$. This is why $U(0, 1)$ sits under nearly all computer-generated randomness.",
      sectionId: "12"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Continuous Uniform Distribution",
      "description": "Learn the continuous uniform distribution for modeling equal probability over intervals. Understand PDF, CDF, mean, variance, and applications in random number generation.",
      "url": "https://www.learnmathclass.com/probability/distributions/continuous/uniform",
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
        "name": "Continuous Uniform Distribution"
      },
      "teaches": [
        "How the uniform distribution models equal likelihood",
        "The PDF and CDF of the uniform distribution",
        "Mean and variance formulas for uniform distributions",
        "Standard uniform distribution and random number generation",
        "Maximum entropy property on bounded intervals",
        "Real-world applications of uniform distributions"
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
          "name": "Continuous Uniform Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/continuous/uniform"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const unPx = (x) => (x + 2) / 37 * 388;
  const unBars = [].concat(
    Array.from({ length: 10 }, (_, i) => ({ from: 0, to: 1 / 30, color: 'f', dx: unPx(5 + (i + 0.5) * 0.5) })),
    Array.from({ length: 20 }, (_, i) => ({ from: 0, to: 1 / 30, color: 'r', dx: unPx(15 + (i + 0.5) * 0.5) })));
  const fpLengthProb = { kind: 'pieces', svgTitle: 'Bus arrival uniform on [0, 30] minutes: the 5-minute window [5, 10] has probability 1/6, the 10-minute window [15, 25] has 1/3', xRange: [-2, 35], yRange: [0, 0.05], xStep: 5,
    pieces: [{ fn: () => 1 / 30, from: 0, to: 30, ends: ['closed', 'closed'], color: 'g', label: { text: 'f(x) = 1/30', x: 28, y: 1 / 30, pos: 'n' } }],
    yBars: unBars,
    notes: [{ x: 3.5, y: 0.043, text: '[5, 10]: 5/30 = 1/6', pos: 'e', color: 'f' }, { x: 14.5, y: 0.043, text: '[15, 25]: 10/30 = 1/3', pos: 'e', color: 'r' }],
    caption: 'Twice the length, twice the probability: P = length / 30' };
  const conceptIntroFigures = {
    fairTable: ciFairTable,
  };

  const demoUnits = {
    u_5_0: demoUnitFrame({
      svg: continuousPdfDiagrams['uniform-pdf'],
      caption: 'Continuous uniform density, a = 0, b = 10',
      text: 'The density is a flat line at height 1 over b minus a across the interval and zero outside it, so every subinterval of the same length carries the same probability. The rectangle under the line has area exactly 1. Adjust the endpoints and watch the height compensate on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
    u_6_1: demoUnitFrame({
      svg: continuousCdfDiagrams.uniform,
      caption: 'Continuous uniform CDF, a = 0, b = 10',
      text: 'The CDF is a straight ramp from 0 at a to 1 at b: the accumulated area under a flat density grows linearly with x. Its constant slope is the density height, and the median is the midpoint of the interval. Read F at any point as the fraction of the interval to the left of it on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    lengthProb: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLengthProb),
      caption: 'Probability as length',
      text: 'A bus arrives at a uniformly random moment in the half hour [0, 30] minutes, so the density is the flat line at 1/30. The probability of a window is the area above it: the 5-minute window from 5 to 10 gets 5 &#215; 1/30 = 1/6 (blue), the 10-minute window from 15 to 25 gets 10 &#215; 1/30 = 1/3 (amber). Where the window sits does not matter; only its length does.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj18 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'extending-the-ramp-past-b', name: `Extending the ramp past b`, errorAt: 1,
        what: `A probability $P(c \\leq X \\leq d)$ is found from the CDF, but one end of the window lies outside the interval $[a, b]$, and the middle line $\\frac{x-a}{b-a}$ of the CDF is used there anyway.`,
        wrong: [`For $X \\sim U(0, 10)$,`, `$$P(8 \\leq X \\leq 15) = \\frac{15 - 0}{10} - \\frac{8 - 0}{10}$$
$$= 1.5 - 0.8 = 0.7$$`],
        right: [`For $X \\sim U(0, 10)$,`, `Above $b = 10$ the CDF equals $1$, so $F(15) = 1$.`, `$$P(8 \\leq X \\leq 15) = F(15) - F(8)$$
$$= 1 - 0.8 = 0.2$$`],
        why: `The shortcut $\\frac{d-c}{b-a}$ is quick and is shown for windows inside the interval, so it gets applied to any window. It holds only when $a \\leq c \\leq d \\leq b$.`,
        check: `A CDF value can never exceed $1$, so $F(15) = 1.5$ is a warning sign. Cutting the window to the part inside the interval first gives the same answer: $[8, 15]$ becomes $[8, 10]$, a length of $2$ out of $10$.` },
      { id: 'halving-the-width', name: `Halving the width`, errorAt: 1,
        what: `The mean of a uniform distribution is the midpoint of the interval, and the midpoint is mixed up with half the length of the interval.`,
        wrong: [`For $X \\sim U(2, 8)$,`, `$$E[X] = \\frac{b-a}{2} = \\frac{8-2}{2} = 3$$`],
        right: [`For $X \\sim U(2, 8)$,`, `The midpoint is the average of the two endpoints.`, `$$E[X] = \\frac{a+b}{2} = \\frac{2+8}{2} = 5$$`],
        why: `The bus example starts at $a = 0$, where $\\frac{b-a}{2}$ and $\\frac{a+b}{2}$ both equal $\\frac{b}{2}$, so the wrong formula gives the right answer there. The difference shows only when $a \\neq 0$.`,
        check: `Shift the interval. Moving $U(2, 8)$ to $U(102, 108)$ must move the mean by $100$, from $5$ to $105$; the half-width $3$ does not move at all, so it cannot be the mean.` },
      { id: 'dividing-the-width-by-12', name: `Dividing the width by 12`, errorAt: 0,
        what: `The standard deviation is needed, and the divisor $12$ from the variance formula is applied to the width directly, without its square root.`,
        wrong: [`For the bus on $[0, 30]$ minutes,
$$\\sigma = \\frac{b-a}{12} = \\frac{30}{12} = 2.5 \\text{ minutes}$$`],
        right: [`The variance divides the squared width by $12$, and the standard deviation is the square root of the whole fraction.`, `$$\\mathrm{Var}(X) = \\frac{30^2}{12} = 75,$$
$$\\sigma = \\sqrt{75} = \\frac{30}{\\sqrt{12}}$$
$$\\approx 8.66 \\text{ minutes}$$`],
        why: `The $12$ is the memorable part of the formula, and the square root is taken of the top only: $\\sqrt{(b-a)^2} = b - a$ is used, $\\sqrt{12}$ is forgotten.`,
        check: `For any uniform distribution the standard deviation is about $0.289$ of the width, so a 30-minute window must give close to $8.7$ minutes. A value of $2.5$ minutes would keep almost every arrival within a few minutes of 2:15, which a flat density over the whole half hour does not do.` },
      { id: 'forgetting-to-add-a', name: `Forgetting to add a`, errorAt: 1,
        what: `A quantile is found with $x_p = a + p(b - a)$, and the formula is shortened to $p \\cdot b$, which is correct only when the interval starts at $0$.`,
        wrong: [`For $X \\sim U(10, 30)$,`, `$$x_{0.25} = 0.25 \\cdot 30 = 7.5$$`],
        right: [`For $X \\sim U(10, 30)$,`, `The quantile lies a fraction $p$ of the width beyond the starting point $a$.`, `$$x_{0.25} = a + 0.25(b - a)$$
$$= 10 + 0.25 \\cdot 20 = 15$$`],
        why: `The worked percentiles on this page use the bus interval $[0, 30]$, where $a = 0$ and the two formulas agree.`,
        check: `Every quantile must lie inside the interval, and $7.5$ is below $a = 10$, a value the variable never takes. Substituting back confirms the right answer: $F(15) = \\frac{15 - 10}{30 - 10} = 0.25$.` },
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
      { name: 'Parameters', formula: '$a, b \\in \\mathbb{R}$ with $a < b$', note: 'the endpoints of the interval; width $b - a$',
        sub: 'The two endpoints that fix the distribution, as [the parameters section](!#3) explains.' },
      { name: 'Support', formula: '$x \\in [a, b]$', note: 'the density is zero outside the interval',
        sub: 'Every value between the endpoints, set out with [the PDF and its support](!#5).' },
      { name: 'PDF', formula: '$\\displaystyle f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$', note: 'a flat rectangle of height $1/(b - a)$ and width $b - a$; total area $1$',
        sub: 'The constant density over the interval, from [the PDF section](!#5).' },
      { name: 'CDF', formula: '$\\displaystyle F(x) = \\begin{cases} 0 & \\text{if } x < a \\\\ \\frac{x-a}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 1 & \\text{if } x > b \\end{cases}$', note: 'a linear ramp: probability scales with the length of the subinterval',
        sub: 'The probability of a value up to $x$, from [the CDF section](!#6).' },
      { name: 'Expected value', formula: '$\\displaystyle E[X] = \\frac{a + b}{2}$', note: 'the midpoint of the interval',
        sub: 'The balance point of the interval, derived in [the expected value section](!#7).' },
      { name: 'Variance', formula: '$\\displaystyle \\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$; $\\displaystyle \\sigma = \\frac{b-a}{\\sqrt{12}}$', note: 'depends only on the width of the interval, not on its location',
        sub: 'How widely the values spread around the midpoint, worked out in [variance and standard deviation](!#8).' },
      { name: 'Mode and median', formula: '$\\displaystyle \\text{Median} = \\frac{a + b}{2}$; the mode is not uniquely defined, since every value in $[a, b]$ qualifies', note: 'perfectly symmetric: mean, median and midpoint coincide',
        sub: 'The middle sits at the midpoint and no value is more likely than another, as [mode and median](!#9) shows.' },
      { name: 'Quantile function', formula: '$x_p = a + p(b - a)$ for $0 < p < 1$', note: 'linear; the basis of the inverse-CDF sampling method',
        sub: 'The value below which a share $p$ of the interval lies, solved in [quantiles and percentiles](!#10).' },
      { name: 'Standard case', formula: '$\\operatorname{Uniform}(0, 1)$, the standard uniform distribution', note: 'the basis of random-number generation; $(X - a)/(b - a) \\sim U(0, 1)$',
        sub: 'Any uniform variable rescales to the unit interval, as [special cases](!#14) shows.' },
      { name: 'Canonical example', formula: 'a bus arriving uniformly between 2:00 and 2:30 PM: $[0, 30]$ minutes', note: '$E[X] = 15$ min, $\\mathrm{Var}(X) = 75 \\text{ min}^2$, $\\sigma \\approx 8.66$ min',
        sub: 'The bus-arrival setting the page works through; [variance and standard deviation](!#8) finishes its numbers.' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the continuous uniform mean" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = \\frac{a+b}{2}$' },
    steps: [
      { math: '$E[X] = \\int_{a}^{b} x \\cdot \\frac{1}{b-a} \\, dx$', tag: 'PDF', why: 'The PDF is $f(x) = \\frac{1}{b-a}$ for $a \\leq x \\leq b$, and 0 elsewhere' },
      { math: '$= \\frac{1}{b-a} \\int_{a}^{b} x \\, dx$', tag: 'factor', why: 'Take out the constant' },
      { math: '$= \\frac{1}{b-a} \\left[\\frac{x^2}{2}\\right]_{a}^{b}$', tag: 'integrate', why: 'An antiderivative of $x$' },
      { math: '$= \\frac{1}{b-a} \\cdot \\frac{b^2 - a^2}{2}$', tag: 'evaluate', why: 'At the limits $b$ and $a$' },
      { math: '$= \\frac{1}{b-a} \\cdot \\frac{(b-a)(b+a)}{2}$', tag: 'key step', key: true, why: 'Factor the difference of squares' },
      { math: '$= \\frac{b+a}{2}$', tag: 'cancel', why: 'The factor $b - a$ cancels' },
    ],
    conclusion: { text: '$E[X] = \\frac{a+b}{2}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the continuous uniform variance" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$' },
    steps: [
      { math: '$\\mathbb{E}[X^2] = \\int_{a}^{b} x^2 \\cdot \\frac{1}{b-a} \\, dx$', tag: 'PDF', why: 'The PDF is $f(x) = \\frac{1}{b-a}$ for $a \\leq x \\leq b$' },
      { math: '$= \\frac{1}{b-a} \\int_{a}^{b} x^2 \\, dx$', tag: 'factor', why: 'Take out the constant' },
      { math: '$= \\frac{1}{b-a} \\left[\\frac{x^3}{3}\\right]_{a}^{b}$', tag: 'integrate', why: 'An antiderivative of $x^2$' },
      { math: '$= \\frac{1}{b-a} \\cdot \\frac{b^3 - a^3}{3}$', tag: 'evaluate', why: 'At the limits $b$ and $a$' },
      { math: '$= \\frac{b^2 + ab + a^2}{3}$', tag: 'factor', why: 'Using the factorization $b^3 - a^3 = (b-a)(b^2 + ab + a^2)$' },
      { math: '$\\mathrm{Var}(X) = \\frac{b^2 + ab + a^2}{3} - \\left(\\frac{a+b}{2}\\right)^2$', tag: 'key step', key: true, why: 'The computational formula, with $\\mu = \\frac{a+b}{2}$ from the expected value section' },
      { math: '$= \\frac{(b-a)^2}{12}$', tag: 'simplify', why: 'After algebraic simplification' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the continuous uniform median" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Find', text: 'The median $m$, where $P(X \\leq m) = 0.5$' },
    steps: [
      { math: '$\\frac{m - a}{b - a} = 0.5$', tag: 'key step', key: true, why: 'Setting the CDF $F(x) = \\frac{x - a}{b - a}$ equal to $0.5$ at $x = m$' },
      { math: '$m - a = 0.5(b - a)$', tag: 'multiply', why: 'Multiply both sides by $b - a$' },
      { math: '$m = a + 0.5(b - a) = \\frac{a + b}{2}$', tag: 'solve', why: 'Add $a$ and simplify' },
    ],
    conclusion: { text: '$\\text{Median} = \\frac{a + b}{2}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the continuous uniform quantile formula" (chain), from the page's own formulas.
  const proofStepsData4 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Find', text: 'The $p$-th quantile $x_p$, where $P(X \\leq x_p) = p$' },
    steps: [
      { math: '$\\frac{x_p - a}{b - a} = p$', tag: 'key step', key: true, why: 'Solving $F(x_p) = p$ with the CDF $F(x) = \\frac{x - a}{b - a}$' },
      { math: '$x_p - a = p(b - a)$', tag: 'multiply', why: 'Multiply both sides by $b - a$' },
      { math: '$x_p = a + p(b - a)$', tag: 'solve', why: 'Add $a$' },
    ],
    conclusion: { text: '$x_p = a + p(b - a)$' },
  };

  // SpecialCases 2026-11-09: "Special choices of the interval" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$f(x) = \\begin{cases} \\frac{1}{b-a} & \\text{if } a \\leq x \\leq b \\\\ 0 & \\text{otherwise} \\end{cases}$' },
    cases: [
      { when: '$a = 0,\\ b = 1$', tag: 'standard uniform', rule: '$f(x) = 1 \\text{ for } 0 \\leq x \\leq 1$', examples: '$\\text{Uniform}(0, 1)$',
        why: 'The fundamental distribution in random number generation.',
        more: 'All other continuous distributions can be generated by transforming uniform $[0, 1]$ random variables using the inverse [CDF](!/probability/cdf) method. Any $X \\sim \\text{Uniform}(a, b)$ transforms to it: $U = \\frac{X - a}{b - a} \\sim \\text{Uniform}(0, 1)$.' },
      { when: '$b - a \\to 0$', tag: 'point mass', tone: 'warn', rule: '$\\lim_{b \\to a} \\text{Uniform}(a, b) = \\delta_{\\frac{a+b}{2}}$', examples: 'midpoint $\\frac{a+b}{2}$ held constant',
        why: 'All probability concentrates at a single value.',
        more: 'The distribution becomes deterministic: no randomness remains.' },
      { when: '$b - a \\to \\infty$', tag: 'cannot exist', tone: 'stop', rule: '$f(x) = \\frac{1}{b-a} \\to 0$', examples: 'variance $\\frac{(b-a)^2}{12} \\to \\infty$',
        why: 'The distribution can no longer be normalized over the entire real line.',
        more: 'Unlike the normal distribution, a uniform distribution over $(-\\infty, \\infty)$ cannot exist as a proper probability distribution.' },
      { when: '$a = -c,\\ b = c$', tag: 'symmetric', rule: 'Mean $= 0$, variance $= \\frac{(2c)^2}{12} = \\frac{c^2}{3}$', examples: '$X \\sim \\text{Uniform}(-c, c)$ for some $c > 0$',
        why: 'The distribution is symmetric around zero.',
        more: 'Useful for modeling symmetric errors or deviations.' },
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
        title: "Continuous Uniform Distribution: PDF, Mean & Variance | Learn Math Class",
        description: "Learn the continuous uniform distribution for modeling equal probability over intervals. Understand PDF, CDF, mean, variance, and applications in random number generation.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/continuous/uniform",
        name: "Continuous Uniform Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ContinuousUniformDistributionPage({ pageTheorems,  specialCasesData, proofStepsData4, proofStepsData3, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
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
        lead: `A fair die gives each face the same chance, 1/6: no outcome is favoured over another.`,
        content: [
          `The same kind of fairness can be asked of a value that may land anywhere in an interval — a bus that arrives at some random moment in the next $30$ minutes, with no moment more likely than another.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `The die's rule cannot carry over directly: an interval holds infinitely many moments, so no single moment can get a positive share.`,
        content: [
          ciTable('fairTable'),
          `Equal chances for single outcomes give way to equal chances for windows of equal length.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Fairness on an interval means probability proportional to length.`,
        content: [
          `This type of experiment arises when the only information available is that a value lies somewhere between two limits, and there is no mechanism that biases one sub-interval over another. The uncertainty is purely geometric: probability corresponds to relative length, not to isolated points. Because the outcomes form a continuum, individual values have zero probability; only ranges matter.`,
          `The defining feature of this experiment is complete symmetry across the interval.`,
          `@academic[fact,id:uniform-length-proportional:Probability is proportional to length
Values near the middle of the interval seem more likely. The density is the constant $\\frac{1}{b - a}$, so the area over a sub-interval is its length divided by $b - a$. Where the interval sits does not matter, only how long it is.
---
builton: Uniform distribution | /probability/definitions#uniform_distribution
summary: $P(X \\in I) = \\frac{\\text{length}(I)}{b - a}$.]@`,
          `Nothing else distinguishes outcomes.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **continuous uniform distribution** on an interval $[a, b]$ gives every sub-interval a probability equal to its length divided by $b - a$; no position inside the interval is preferred.`,
        formula: [
          `The probabilistic experiment behind the continuous uniform distribution begins with the assumption that an outcome can occur anywhere within a fixed interval, and that no location inside that interval is preferred over another. The key idea is not randomness over trials, but randomness over position or value. Once the bounds of the interval are set, the experiment treats every point between them as equally plausible.`,
        ],
        footer: `So for a bus due at a uniform time within $30$ minutes, any $5$-minute window has probability $\\frac{5}{30} = \\frac{1}{6}$.`,
      },
      {
        id: 'kind',
        lead: `It is the continuous counterpart of the discrete uniform: symmetry over an interval instead of a list.`,
        content: [
          `Like the [discrete uniform distribution](!/probability/distributions/discrete/uniform), the continuous uniform distribution is built on the idea of complete symmetry, no outcome is favored over another. The difference lies only in how probability is assigned: [discrete uniform](!/probability/distributions/discrete/uniform) spreads probability across a finite set of distinct values, while continuous uniform spreads it evenly across an entire interval, with probability determined by length rather than individual points.`,
          <div key={'unit-lengthProb'} dangerouslySetInnerHTML={{ __html: demoUnits.lengthProb }} />,
          `Any 5-minute window, early or late, has the same probability 1/6.`,
          sectionsContent.obj1.example,
          sectionsContent.links.examples,
        ],
      },
      {
        id: 'caveat',
        lead: `A single exact value always has probability 0 — only ranges carry probability.`,
        content: `The bus arriving at exactly minute $7$ is possible, yet its probability is $0$; the arrival falling between minutes $7$ and $8$ has probability $\\frac{1}{30}$. The interval's endpoints are discussed in [parameters](!/probability/distributions/continuous/uniform#3), and the flat density that carries this rule in [probability density function](!/probability/distributions/continuous/uniform#5).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the parameters, the support, the density and the cumulative distribution function, and the properties of the distribution.`,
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
            current={'/probability/distributions/continuous/uniform'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
           <div key={'parameters-uniform'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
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
          <div key={'pdf-uniform'} style={{transform:'scale(0.8)'}}>
          <ContinuousUniformDistribution/>
          </div>,
                  <div key={'unit-u_5_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_0 }} />,
          `Accumulating this flat density gives a ramp.`,
          <DiagramFrame
            key={'four-sides-uniform-pdf-intuition'}
            id="uniform-pdf-intuition"
            title="Intuition Behind the Formula"
            source="/probability/distributions/continuous/uniform"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_uniformDensity} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a continuous uniform probability](!/probability/distributions/methods/continuous-uniform-probability) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
           <div key={'cdf-uniform'} style={{transform:'scale(0.8)'}}>
          <ContinuousUniformDistributionCDF/>
          </div>,
                  <div key={'unit-u_6_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_6_1 }} />,
          `The mean sits at that same midpoint.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-continuous-uniform-mean'} id="continuous-uniform-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-continuous-uniform-mean-steps'}
            id="continuous-uniform-mean-steps"
            title="Deriving the continuous uniform mean"
            source="/probability/distributions/continuous/uniform"
            related={false}
            before={"The integral for the mean above as a chain, each line with its reason."}
            after={"Factoring $b^2 - a^2$ is the gold step: the factor $b - a$ cancels the height $\\frac{1}{b-a}$ of the density."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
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
          <Theorem key={'thm-continuous-uniform-variance'} id="continuous-uniform-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-continuous-uniform-variance-steps'}
            id="continuous-uniform-variance-steps"
            title="Deriving the continuous uniform variance"
            source="/probability/distributions/continuous/uniform"
            related={false}
            before={"The variance computation above as a chain, from the integral for $\\mathbb{E}[X^2]$ to the computational formula."}
            after={"Once $\\mathbb{E}[X^2]$ is reduced to $\\frac{b^2 + ab + a^2}{3}$, the gold step subtracts the squared mean, and only the width $b - a$ survives."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj8.afterProof,
          `@academic[punchline:Only the width of the interval sets the spread: shifting a uniform moves its mean but never its variance.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'proof-steps-continuous-uniform-median-steps'}
            id="continuous-uniform-median-steps"
            title="Deriving the continuous uniform median"
            source="/probability/distributions/continuous/uniform"
            related={false}
            before={"Solving $F(m) = 0.5$ as a chain of steps, each with what it does."}
            after={"Because the CDF is linear in $x$, the gold step produces a linear equation, solved in two moves."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj9.afterProof,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'proof-steps-continuous-uniform-quantile-steps'}
            id="continuous-uniform-quantile-steps"
            title="Deriving the continuous uniform quantile formula"
            source="/probability/distributions/continuous/uniform"
            related={false}
            before={"Solving $F(x_p) = p$ as a chain of steps, each with what it does."}
            after={"These are the steps of the median with $0.5$ replaced by $p$; at $p = 0.5$ the formula returns the midpoint $\\frac{a + b}{2}$."}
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
          `@academic[punchline:Knowing only a value's bounds leads to the uniform, and uniform numbers in turn can generate any other continuous distribution.]@`,
          <DiagramFrame
            key={'four-sides-uniform-common-applications'}
            id="uniform-common-applications"
            title="Common Applications"
            source="/probability/distributions/continuous/uniform"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_uniformUses} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'uniform-calc'}>
          <ContinuousUniformCalculator/>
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
            key={'special-cases-continuous-uniform-interval-special-cases'}
            id="continuous-uniform-interval-special-cases"
            title="Special choices of the interval"
            source="/probability/distributions/continuous/uniform"
            related={false}
            before={"One row per special choice of the endpoints $a$ and $b$. Click a row for more on what happens there."}
            after={"Every row is the flat density $\\frac{1}{b-a}$ read at one choice of interval: its width alone decides how tall the density stands."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj14.afterCases,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <Theorem key={'thm-inverse-transform-sampling'} id="inverse-transform-sampling" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj16.contentAfterRule3,
          <DiagramFrame
            key={'concept-map-uniform-related-distributions'}
            id="continuous-uniform-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/continuous/uniform"
            related={false}
          >
            <ConceptMap data={cm_uniformRelated} variant="graph" />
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
            id="continuous-uniform-distribution-formula-summary"
            title="Continuous uniform distribution at a glance"
            source="/probability/distributions/continuous/uniform"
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
            id="continuous-uniform-pitfalls"
            title="Common pitfalls with the continuous uniform distribution"
            source="/probability/distributions/continuous/uniform"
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
        title:`Continuous Uniform Distribution FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Continuous Uniform Distribution</h1>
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