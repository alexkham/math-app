

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../../pages/pages.css'
// import Head from 'next/head'
// import { processContent } from '@/app/utils/contentProcessor'
// import NormalDistribution from '@/app/components/visualizations/probability/continuous-distribution/NormalDistribution'
// import NormalDistributionCDF from '@/app/components/visualizations/probability/continuous-distribution/CDF/NormalDistributionCDF'
// import NormalDistributionCalculator from '@/app/components/calculators/probability/distributions/continuous/NormalDistributionCalculator'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'normal distribution',
//     'Gaussian distribution',
//     'bell curve',
//     'normal distribution formula',
//     'standard normal distribution',
//     'normal PDF',
//     'normal CDF',
//     'z-score',
//     'mean and standard deviation',
//     'normal distribution mean variance',
//     '68-95-99.7 rule',
//     'central limit theorem',
//     'continuous probability distribution',
//     'normal distribution calculator'
//   ]

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Normal Distribution](!/probability/definitions#normal_distribution) — symmetric bell-shaped distribution with parameters $\\mu$, $\\sigma^2$
// - [Expected Value](!/probability/definitions#expected_value) — $E[X] = \\mu$
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = \\sigma^2$
// - [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, the spread parameter
// - [Probability Density Function](!/probability/definitions#probability_density_function) — the bell curve $f(x)$ defining the distribution`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`The Probabilistic Experiment Behind normal distribution`,
//       content:`
//       The probabilistic experiment underlying the normal distribution arises when an outcome is shaped by many small, independent influences, none of which dominates the result. Each influence nudges the outcome slightly upward or downward, and the final value reflects the combined effect of all these contributions.

// This experiment is not defined by repetition of identical trials, but by aggregation. The core assumption is that deviations occur naturally in both directions, are roughly symmetric, and tend to cancel out when added together. Extreme outcomes are possible, but increasingly unlikely because they require many influences to align in the same direction.

// The normal distribution emerges as a consequence of stability: when numerous independent factors interact, the resulting variability concentrates around a central value. The spread reflects how strong those individual influences are, while the center reflects their average balance point.

// This experiment explains why many natural and measurement-based quantities cluster around a typical value with gradual falloff on both sides.
//       `,
//       before:``,
//       after:``,
//       link:'',
//       example:`
//       **Example**:

// Human height results from genetics, nutrition, environment, and random biological variation. No single factor determines the outcome, but together they produce values concentrated around an average, with fewer extremely short or tall individuals.
//       `,
  
  
//     },
//     obj2:{
//       title:`Notation`,
//       content:`
//       $X \\sim N(\\mu, \\sigma^2)$ — distribution of the [random variable](!/probability/random-variables) ([variance](!/probability/variance) notation).

// $X \\sim \\text{Normal}(\\mu, \\sigma^2)$ — alternative explicit form.

// $N(\\mu, \\sigma^2)$ — used to denote the distribution itself (not the [random variable](!/probability/random-variables)
// ).

// $N(0, 1)$ — the standard normal distribution ($\\mu = 0, \\sigma = 1$).

// $Z \\sim N(0, 1)$ — conventional notation for a standard normal [random variable](!/probability/random-variables)
// .

// **Note:** Some texts use $N(\\mu, \\sigma)$ with standard deviation instead of variance. Always check which convention is being used. Statistical software often defaults to variance notation.
      
//       @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Parameters`,
//       content:`
//       **μ** (mu): mean or center of the distribution, where $\\mu \\in \\mathbb{R}$

// **σ** (sigma): standard deviation, measuring spread around the mean, where $\\sigma > 0$

// The normal distribution is fully characterized by these two parameters.

// **μ** determines the location (where the peak sits on the number line), while **σ** controls the spread (how wide or narrow the bell curve is). 

// [Variance](!/probability/variance) is $\\sigma^2$, but we typically use $\\sigma$ as the primary parameter since it's in the same units as the data.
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
// The **probability density function (PDF)** of a **normal distribution** is given by:

// $$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}, \\quad -\\infty < x < \\infty$$

// ### Intuition Behind the Formula

//  **Bell-Shaped Curve**: The normal distribution creates a symmetric, bell-shaped curve centered at $\\mu$.

//   **Parameters**:
//   • $\\mu$: The mean determines where the center of the bell sits
//   • $\\sigma$: The standard deviation controls the width of the bell
//   • $\\sigma^2$: The [variance](!/probability/variance) ($\\sigma$ squared) appears in the exponent

//  **Support** (Range of the [Random Variable](!/probability/random-variables)):
//   • The [random variable](!/probability/random-variables) $X$ can take any real value: $(-\\infty, +\\infty)$
//   • While theoretically unbounded, approximately 99.7% of values fall within $\\mu \\pm 3\\sigma$
//   • The **support** is the entire real line

//  **Logic Behind the Formula**:
//   • $\\frac{1}{\\sigma\\sqrt{2\\pi}}$: Normalization constant ensuring total area equals 1
//   • $(x-\\mu)^2$: Squared distance from the mean (makes curve symmetric)
//   • $e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$: Exponential decay as you move away from $\\mu$
//   • The total area under the curve equals 1:
  
//   $$\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$

// **Practical Example:** Human heights follow approximately a normal distribution. If adult male heights have $\\mu = 175$ cm and $\\sigma = 7$ cm, then $X \\sim N(175, 49)$. The PDF tells us the relative likelihood of observing different heights, with the peak at 175 cm and decreasing probability as we move toward very short or very tall individuals.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Cumulative Distribution Function (CDF)`,
//       content:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
// The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

// $$F(x) = P(X \\leq x) = \\int_{-\\infty}^{x} \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(t-\\mu)^2}{2\\sigma^2}}\\,dt$$

// **Standard Normal CDF**: For the standard normal distribution $N(0, 1)$, the CDF is traditionally denoted by $\\Phi(z)$:

// $$\\Phi(z) = P(Z \\leq z) = \\int_{-\\infty}^{z} \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{t^2}{2}}\\,dt$$

// **Key Properties**:
// • $F(-\\infty) = 0$ and $F(+\\infty) = 1$
// • $F(\\mu) = 0.5$ (the mean is the 50th percentile)
// • The CDF is strictly increasing and S-shaped
// • Any normal CDF can be expressed using the standard normal: $F(x) = \\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$

// **Practical Use:** The normal CDF has no closed-form expression, so we use tables, calculators, or software. To find $P(X \\leq 180)$ when $X \\sim N(175, 49)$, convert to standard normal: $Z = (180-175)/7 \\approx 0.714$, then look up $\\Phi(0.714) \\approx 0.762$, meaning about 76.2% of values fall below 180.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },

//     obj7: {
//   title: `Expected Value (Mean)`,
//   content: `
// The mean of a continuous random variable requires integrating across all possible values, with each value weighted by its density. For the normal distribution, this computation follows the [standard continuous expected value formula](!/probability/expected-value#continuous):

// $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$

// ### Formula

// $$E[X] = \\mu$$

// Where:
// $\\mu$ = the location parameter of the distribution

// ### Derivation and Intuition

// The normal distribution has PDF:

// $$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$

// Computing the expected value:

// $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\, dx$$

// Using the substitution $z = \\frac{x-\\mu}{\\sigma}$, we get $x = \\mu + \\sigma z$ and $dx = \\sigma \\, dz$:

// $$E[X] = \\int_{-\\infty}^{\\infty} (\\mu + \\sigma z) \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$$

// $$E[X] = \\mu \\int_{-\\infty}^{\\infty} \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz + \\sigma \\int_{-\\infty}^{\\infty} z \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$$

// The first integral equals 1 (total probability of standard normal). The second integral equals 0 by symmetry (integrating an odd function over a symmetric interval).

// Therefore: $E[X] = \\mu \\cdot 1 + \\sigma \\cdot 0 = \\mu$

// The result $E[X] = \\mu$ reveals a fundamental property of the normal distribution: the parameter $\\mu$ directly represents the mean. The distribution is perfectly symmetric around $\\mu$, making it simultaneously the center of mass, the balance point, and the most likely region of values.

// ### Example

// Consider human heights modeled as normally distributed with $\\mu = 170$ cm and $\\sigma = 10$ cm:

// $$E[X] = 170 \\text{ cm}$$

// The expected height is exactly 170 cm, which is the center of the distribution. Half of all heights fall above this value, and half fall below it.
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

// For the **normal distribution**, this calculation yields a direct relationship with the distribution parameter.

// ### Formula

// $$\\mathrm{Var}(X) = \\sigma^2$$

// Where:
// $\\sigma$ = the scale parameter of the distribution

// ### Derivation and Intuition

// The normal distribution has PDF:

// $$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$

// We know from the expected value section that $\\mu = E[X]$. Computing the variance:

// $$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 \\cdot \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\, dx$$

// Using the substitution $z = \\frac{x-\\mu}{\\sigma}$, we get $(x-\\mu) = \\sigma z$ and $dx = \\sigma \\, dz$:

// $$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (\\sigma z)^2 \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz = \\sigma^2 \\int_{-\\infty}^{\\infty} z^2 \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$$

// The integral equals 1 (this is the variance of the standard normal distribution).

// Therefore: $\\mathrm{Var}(X) = \\sigma^2 \\cdot 1 = \\sigma^2$

// The result $\\mathrm{Var}(X) = \\sigma^2$ reveals that the parameter $\\sigma$ directly controls the spread of the distribution. Just as $\\mu$ determines the center, $\\sigma^2$ determines how dispersed values are around that center. A larger $\\sigma$ produces a wider, flatter bell curve; a smaller $\\sigma$ produces a narrow, peaked distribution.

// ### Standard Deviation

// $$\\sigma$$

// The standard deviation is simply the parameter $\\sigma$ itself, which is why it's called the standard deviation parameter. This makes interpretation straightforward: about 68% of values fall within one standard deviation of the mean, about 95% within two standard deviations, and about 99.7% within three standard deviations.

// ### Example

// Consider human heights modeled as normally distributed with $\\mu = 170$ cm and $\\sigma = 10$ cm:

// $$\\mathrm{Var}(X) = (10)^2 = 100 \\text{ cm}^2$$

// $$\\sigma = 10 \\text{ cm}$$

// The variance of 100 cm² and standard deviation of 10 cm indicate that most heights cluster within 10 cm of the mean. We expect about 68% of heights to fall between 160 cm and 180 cm, and about 95% between 150 cm and 190 cm.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj9: {
//   title: `Mode and Median`,
//   content: `### Mode

// The [mode](!/probability/mode) is the value where the [probability density function](!/probability/probability-function/pdf) reaches its maximum—the peak of the distribution curve.

// For the normal distribution, the [mode](!/probability/mode) is:

// $$\\text{Mode} = \\mu$$

// **Intuition:** The normal [PDF](!/probability/probability-function/pdf) is:

// $$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$

// The exponential term $e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$ is maximized when the exponent equals zero, which occurs when $(x-\\mu)^2 = 0$, giving $x = \\mu$.

// The normal distribution is perfectly symmetric around $\\mu$, making this point simultaneously the center of mass, the highest point, and the balance point. No other value has higher probability density.

// **Example:** 
// For human heights with $\\mu = 170$ cm and $\\sigma = 10$ cm:

// Mode = 170 cm

// This is the most common height—the peak of the bell curve. Heights become progressively less common as you move away from 170 cm in either direction.

// ### Median

// The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) = 0.5$—the point that divides the distribution's probability in half.

// For the normal distribution, the [median](!/probability/median) is:

// $$\\text{Median} = \\mu$$

// **Intuition:** Because the normal distribution is perfectly symmetric around $\\mu$, exactly half the probability mass lies below $\\mu$ and half lies above. The [CDF](!/probability/cdf) evaluated at $\\mu$ gives:

// $$F(\\mu) = 0.5$$

// This symmetry means that [mode](!/probability/mode) = [median](!/probability/median) = [mean](!/probability/expected-value) = $\\mu$, a unique property that holds only for symmetric distributions.

// **Example:**
// For human heights with $\\mu = 170$ cm and $\\sigma = 10$ cm:

// Median = 170 cm

// Half of all heights fall below 170 cm, and half fall above. This coincides with both the mean and mode.

// **Properties:**
// • For the normal distribution: mode = median = mean (all equal $\\mu$)
// • The parameter $\\sigma$ controls spread but doesn't affect the location of mode or median
// • This triple equality holds for all symmetric distributions but is particularly important for the normal distribution
// • Unlike skewed distributions where mean, median, and mode diverge, the normal distribution's symmetry keeps them aligned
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

// ### Finding Quantiles for the Normal Distribution

// For a normal distribution with [mean](!/probability/expected-value) $\\mu$ and standard deviation $\\sigma$, the $p$-th quantile is:

// $$x_p = \\mu + \\sigma \\cdot z_p$$

// where $z_p$ is the $p$-th quantile of the standard normal distribution (mean 0, standard deviation 1).

// The standard normal quantiles $z_p$ cannot be expressed in closed form and must be obtained from:
// • Statistical tables (z-tables)
// • Software functions (e.g., qnorm() in R, norm.ppf() in Python)
// • Numerical approximations

// ### Common Percentiles

// **25th Percentile (First Quartile, Q1):**

// $$x_{0.25} = \\mu + \\sigma \\cdot z_{0.25} = \\mu - 0.674\\sigma$$

// About 25% of values fall below this point.

// **50th Percentile (Median, Q2):**

// $$x_{0.50} = \\mu + \\sigma \\cdot z_{0.50} = \\mu$$

// This is the [median](!/probability/median), dividing the distribution in half.

// **75th Percentile (Third Quartile, Q3):**

// $$x_{0.75} = \\mu + \\sigma \\cdot z_{0.75} = \\mu + 0.674\\sigma$$

// About 75% of values fall below this point.

// **Interquartile Range (IQR):**

// $$\\text{IQR} = Q3 - Q1 = 1.349\\sigma$$

// The IQR contains the middle 50% of the distribution.

// ### Example

// For human heights with $\\mu = 170$ cm and $\\sigma = 10$ cm:

// **25th percentile:** $170 + 10(-0.674) = 170 - 6.74 = 163.26$ cm

// 25% of people are shorter than 163.26 cm.

// **50th percentile:** $170 + 10(0) = 170$ cm

// Half of people are shorter than 170 cm (the [median](!/probability/median)).

// **75th percentile:** $170 + 10(0.674) = 170 + 6.74 = 176.74$ cm

// 75% of people are shorter than 176.74 cm.

// **IQR:** $176.74 - 163.26 = 13.48$ cm

// The middle 50% of heights span about 13.5 cm.

// ### Other Notable Percentiles

// **90th percentile:** $x_{0.90} = \\mu + 1.282\\sigma$ (only 10% exceed this value)

// **95th percentile:** $x_{0.95} = \\mu + 1.645\\sigma$ (only 5% exceed this value)

// **99th percentile:** $x_{0.99} = \\mu + 2.326\\sigma$ (only 1% exceed this value)

// These percentiles are commonly used in hypothesis testing and confidence interval construction.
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
// The normal distribution appears throughout nature and human activity whenever many small, independent factors combine to produce a measurement.

// ### Common Applications

// **Measurement and Physical Sciences:**
// • Human heights, weights, and other biological measurements
// • Measurement errors in scientific instruments
// • IQ scores and standardized test results
// • Blood pressure readings in healthy populations

// **Finance and Economics:**
// • Asset returns over short time periods (approximately normal)
// • Pricing models for options and derivatives
// • Portfolio risk analysis
// • Economic indicators like inflation rates

// **Quality Control and Manufacturing:**
// • Product dimensions and tolerances
// • Production process variations
// • Six Sigma methodologies
// • Control chart limits

// **Natural Phenomena:**
// • Temperature variations around seasonal averages
// • Rainfall amounts in many regions
// • Particle velocities in gases (Maxwell-Boltzmann distribution)

// ### Why It Appears

// The [Central Limit Theorem](!/probability/central-limit-theorem) explains why the normal distribution is ubiquitous: when many independent random effects add together, their sum tends toward normal regardless of the individual distributions. This makes it the natural model for aggregate phenomena.

// ### Example Application

// A factory produces bolts with target diameter 10 mm. Due to manufacturing variation, actual diameters follow $N(10, 0.1^2)$. Quality standards require diameters between 9.8 mm and 10.2 mm.

// Using the normal distribution, we can calculate that approximately 95.4% of bolts meet specifications, helping determine acceptable defect rates and production costs.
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
// The normal distribution exhibits several important special cases and limiting behaviors that connect it to other distributions and reveal its mathematical structure.

// ### Standard Normal Distribution

// When $\\mu = 0$ and $\\sigma = 1$, we obtain the **standard normal distribution** $Z \\sim N(0, 1)$:

// $$f(z) = \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}}$$

// Any normal random variable $X \\sim N(\\mu, \\sigma^2)$ can be standardized:

// $$Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$$

// This transformation is the foundation for z-scores, hypothesis testing, and normal probability tables.

// ### Degenerate Case

// As $\\sigma \\to 0$, the normal distribution converges to a point mass at $\\mu$:

// $$\\lim_{\\sigma \\to 0} N(\\mu, \\sigma^2) = \\delta_{\\mu}$$

// All probability concentrates at a single value, and the distribution becomes deterministic. This represents the limiting case of no variability.

// ### As σ Increases

// As $\\sigma \\to \\infty$, the distribution spreads out indefinitely. The density becomes flatter and approaches zero everywhere, though it never becomes truly uniform over the real line (total probability remains 1).

// ### Limiting Behavior

// **Central Limit Theorem Connection:**
// The normal distribution emerges as the limit of many other distributions. For example:

// • [Binomial](!/probability/distributions/discrete/binomial) $B(n, p)$ approaches $N(np, np(1-p))$ as $n \\to \\infty$ with fixed $p$
// • Sum of $n$ independent identically distributed variables approaches normal (under mild conditions)
// • Sample [means](!/probability/expected-value) from any distribution approach normal as sample size grows

// **Sum of Normals:**
// If $X_1 \\sim N(\\mu_1, \\sigma_1^2)$ and $X_2 \\sim N(\\mu_2, \\sigma_2^2)$ are independent, then:

// $$X_1 + X_2 \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)$$

// The normal distribution is **closed under addition**—sums of normal variables remain normal.

// ### Practical Implications

// **Measurement Precision:**
// In metrology, as measurement precision improves ($\\sigma$ decreases), measurements cluster more tightly around the true value. The standard normal case ($\\sigma = 1$) provides a natural reference scale.

// **Model Robustness:**
// Many statistical procedures assume normality. When $n$ is large (typically $n > 30$), the [Central Limit Theorem](!/probability/central-limit-theorem) justifies this assumption even when underlying data aren't normal—this is why normal-based inference is so widely applicable.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj15: {
//   title: `Properties`,
//   content: `
// The normal distribution possesses several distinctive mathematical properties that make it central to probability theory and statistics.

// ### Symmetry

// The normal distribution is **perfectly symmetric** around its [mean](!/probability/expected-value) $\\mu$:

// $$f(\\mu + x) = f(\\mu - x) \\text{ for all } x$$

// This symmetry implies:
// • [Mean](!/probability/expected-value) = [Median](!/probability/median) = [Mode](!/probability/mode) = $\\mu$
// • Odd central moments equal zero: $E[(X - \\mu)^{2k+1}] = 0$
// • The distribution is mirror-symmetric about the vertical line at $x = \\mu$

// ### Skewness

// $$\\text{Skewness} = 0$$

// The skewness coefficient measures asymmetry. Zero skewness confirms perfect symmetry—there is no tendency toward either tail.

// ### Kurtosis

// $$\\text{Kurtosis} = 3$$

// $$\\text{Excess Kurtosis} = 0$$

// Kurtosis measures tail weight and peakedness. The normal distribution defines the baseline (kurtosis = 3), so excess kurtosis is zero by definition. Distributions with kurtosis > 3 have heavier tails than normal; kurtosis < 3 indicates lighter tails.

// ### Tail Behavior

// The normal distribution has **exponentially decaying tails**:

// $$f(x) \\sim e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\text{ as } |x - \\mu| \\to \\infty$$

// Probabilities in the tails decrease rapidly:
// • $P(|X - \\mu| > 2\\sigma) \\approx 0.05$ (5%)
// • $P(|X - \\mu| > 3\\sigma) \\approx 0.003$ (0.3%)
// • $P(|X - \\mu| > 4\\sigma) \\approx 0.00006$ (0.006%)

// The tails are "thin"—extreme values are increasingly rare. This is lighter than polynomial tails but heavier than exponential cutoffs.

// ### Unique Mathematical Properties

// **Closure Under Linear Transformation:**
// If $X \\sim N(\\mu, \\sigma^2)$, then for constants $a$ and $b$:

// $$aX + b \\sim N(a\\mu + b, a^2\\sigma^2)$$

// **Closure Under Addition:**
// If $X_1 \\sim N(\\mu_1, \\sigma_1^2)$ and $X_2 \\sim N(\\mu_2, \\sigma_2^2)$ are independent:

// $$X_1 + X_2 \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)$$

// Sums of independent normal variables remain normal—a rare property called **stability** or **reproductive property**.

// **Maximum Entropy:**
// Among all continuous distributions on $(-\\infty, \\infty)$ with specified [mean](!/probability/expected-value) $\\mu$ and [variance](!/probability/variance) $\\sigma^2$, the normal distribution has the highest entropy. It represents maximum uncertainty given only these two constraints.

// **Characteristic Function:**
// $$\\phi(t) = E[e^{itX}] = e^{i\\mu t - \\frac{\\sigma^2 t^2}{2}}$$

// This simple exponential form makes analytical work tractable.

// ### Useful Identities

// **68-95-99.7 Rule (Empirical Rule):**
// • Approximately 68% of values lie within $\\mu \\pm \\sigma$
// • Approximately 95% of values lie within $\\mu \\pm 2\\sigma$
// • Approximately 99.7% of values lie within $\\mu \\pm 3\\sigma$

// **Moment Generating Function:**
// $$M(t) = E[e^{tX}] = e^{\\mu t + \\frac{\\sigma^2 t^2}{2}}$$

// **Linear Combinations:**
// For independent normal variables $X_i \\sim N(\\mu_i, \\sigma_i^2)$ and constants $a_i$:

// $$\\sum_{i=1}^n a_i X_i \\sim N\\left(\\sum_{i=1}^n a_i \\mu_i, \\sum_{i=1}^n a_i^2 \\sigma_i^2\\right)$$

// **Central Limit Theorem:**
// For i.i.d. random variables $X_1, X_2, \\ldots, X_n$ with [mean](!/probability/expected-value) $\\mu$ and [variance](!/probability/variance) $\\sigma^2$:

// $$\\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0, 1) \\text{ as } n \\to \\infty$$

// This convergence explains why the normal distribution appears so frequently in nature and statistics.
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
//          @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Normal](!/probability/distributions/continuous/uniform#12) →@
//             `,
//                  calculators:`            
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Discrete Distributions Probability Calculators ](!/probability/calculators/continuous-distributions) →@
//         `,
  
//     },
  
//   }

//   const introContent = {
//   id: "intro",
//   title: "Normal Distribution: Natural Variability Around a Typical Value",
//   content: `
//   Many real-world measurements arise from the accumulation of many small, independent influences acting together. The probabilistic experiment behind the normal distribution describes observing a quantity that fluctuates continuously around a typical or central value, with deviations in either direction becoming less likely as they grow larger. The random variable represents a measurement, not a count, and extreme values are possible but increasingly rare.
//   `
// }

//   const faqQuestions = {
//     obj1: {
//       question: "What is the normal distribution?",
//       answer: "The normal distribution (also called Gaussian distribution) is a continuous probability distribution characterized by its symmetric, bell-shaped curve. It is defined by two parameters: the mean μ (center) and standard deviation σ (spread). It arises naturally when many small, independent factors combine to produce an outcome."
//     },
//     obj2: {
//       question: "What is the standard normal distribution?",
//       answer: "The standard normal distribution is a special case with mean μ = 0 and standard deviation σ = 1, denoted N(0,1) or Z. Any normal variable X can be converted to standard normal using z = (X - μ)/σ. This standardization is the basis for z-scores and probability tables."
//     },
//     obj3: {
//       question: "What is the 68-95-99.7 rule?",
//       answer: "The 68-95-99.7 rule (empirical rule) states that for a normal distribution, approximately 68% of values fall within one standard deviation of the mean, 95% within two standard deviations, and 99.7% within three standard deviations. This helps quickly estimate probabilities without calculations."
//     },
//     obj4: {
//       question: "Why is the normal distribution so common?",
//       answer: "The Central Limit Theorem explains its ubiquity: when many independent random effects add together, their sum tends toward a normal distribution regardless of the original distributions. This makes it the natural model for measurements influenced by multiple factors, from heights to measurement errors."
//     },
//     obj5: {
//       question: "How do you calculate probabilities for a normal distribution?",
//       answer: "Convert your value to a z-score using z = (x - μ)/σ, then use standard normal tables, calculators, or software to find the cumulative probability. There is no closed-form solution for the normal CDF, so numerical methods or lookup tables are required."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Normal Distribution",
//       "description": "Learn the normal (Gaussian) distribution, the bell curve central to statistics. Understand PDF, CDF, z-scores, the 68-95-99.7 rule, and real-world applications.",
//       "url": "https://www.learnmathclass.com/probability/distributions/continuous/normal",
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
//         "name": "Normal Distribution"
//       },
//       "teaches": [
//         "How the normal distribution models natural variability",
//         "The PDF and CDF of the normal distribution",
//         "Standard normal distribution and z-scores",
//         "The 68-95-99.7 empirical rule",
//         "Connection to Central Limit Theorem",
//         "Real-world applications in science and statistics"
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
//           "name": "Normal Distribution",
//           "item": "https://www.learnmathclass.com/probability/distributions/continuous/normal"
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
//         title: "Normal Distribution: Bell Curve, PDF & Z-Scores | Learn Math Class",
//         description: "Learn the normal (Gaussian) distribution, the bell curve central to statistics. Understand PDF, CDF, z-scores, the 68-95-99.7 rule, and real-world applications.",
//         keywords: keyWords.join(", "),
//         url: "/probability/distributions/continuous/normal",
//         name: "Normal Distribution"
//       },
        
//        }
//     }
//    }

// export default function NormalDistributionPage({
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


//   <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//             {processContent(sectionsContent.obj2.content,)}
//         </div>,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//            <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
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
//            <div key={'pdf-normal'} style={{transform:'scale(0.8)'}}>
//             <NormalDistribution/>
                   
//                     </div>,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//           <div key={'cdf-normal'} style={{transform:'scale(0.8)'}}>
//             <NormalDistributionCDF/>
                   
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
//           <div key={'normal-calc'}>
//           <NormalDistributionCalculator/>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Normal Distribution</h1>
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
import NormalDistribution from '@/app/components/visualizations/probability/continuous-distribution/NormalDistribution'
import NormalDistributionCDF from '@/app/components/visualizations/probability/continuous-distribution/CDF/NormalDistributionCDF'
import NormalDistributionCalculator from '@/app/components/calculators/probability/distributions/continuous/NormalDistributionCalculator'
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
const cm_normalRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  kinds: {
    special: { label: 'special case', color: '#06357A', dash: '' },
    limit: { label: 'limit', color: '#B45309', dash: '2 4' },
    built: { label: 'built from', color: '#2563EB', dash: '6 4' },
  },
  graph: {
    cols: 3, rows: 3, height: 560, minWidth: 560, nodeWidth: 130,
    hint: 'Click a distribution to see how it connects. Hover to trace its links; click a line type to hide it.',
    bands: [{ from: 0, to: 1, label: 'Discrete', color: '#f1f5f9' }, { from: 1, to: 3, label: 'Continuous', color: '#eff6ff' }],
    nodes: [
      { id: 'bin', name: 'Binomial', x: 0, y: 0.3, href: '/probability/distributions/discrete/binomial', text: 'The number of successes in $n$ independent trials.' },
      { id: 'poi', name: 'Poisson', x: 0, y: 1.7, href: '/probability/distributions/discrete/poisson', text: 'The number of events in a window, at an average rate $\\lambda$.' },
      { id: 'std', name: 'Standard normal', x: 1, y: 0, text: '$Z \\sim N(0, 1)$, the normal with mean $0$ and standard deviation $1$.' },
      { id: 'norm', name: 'Normal', x: 1, y: 1, text: 'The bell curve with mean $\\mu$ and variance $\\sigma^2$.' },
      { id: 'cau', name: 'Cauchy', x: 1, y: 2, text: 'A bell-like curve with tails so heavy that it has no mean.' },
      { id: 'chi', name: 'Chi-squared', x: 2, y: 0.2, text: 'Mean $k$ and variance $2k$; the distribution of a sample variance from normal data, up to a constant factor.' },
      { id: 't', name: "Student's t", x: 2, y: 1, text: 'A bell with heavier tails; it turns into the standard normal as the sample grows.' },
      { id: 'logn', name: 'Lognormal', x: 2, y: 1.8, text: 'A positive, right-skewed variable whose logarithm is normal.' },
    ],
    edges: [
      { from: 'bin', to: 'norm', kind: 'limit', label: '$n$ large', text: '$\\operatorname{Bin}(n, p)$ is close to $N(np,\\ np(1-p))$ when $np$ and $n(1-p)$ are both at least $10$' },
      { from: 'poi', to: 'norm', kind: 'limit', label: '$\\lambda$ large', text: '$\\operatorname{Pois}(\\lambda)$ is close to $N(\\lambda,\\ \\lambda)$ when $\\lambda$ is about $20$ or more' },
      { from: 'std', to: 'norm', kind: 'special', label: '$\\mu = 0,\\ \\sigma = 1$', text: 'the standard normal is the case $\\mu = 0$, $\\sigma = 1$; every normal variable is a shifted and rescaled copy of it' },
      { from: 'norm', to: 'chi', kind: 'built', label: 'sum of squares', text: 'the sum of the squares of $k$ independent standard normals is chi-squared with $k$ degrees of freedom' },
      { from: 'norm', to: 't', kind: 'built', label: '$\\sigma$ estimated', text: 'the z-score of a sample mean with $s$ in place of $\\sigma$ follows Student\'s t with $n - 1$ degrees of freedom' },
      { from: 'norm', to: 'logn', kind: 'built', label: '$e^X$', text: 'if $X$ is normal, then $e^X$ is lognormal' },
      { from: 'norm', to: 'cau', kind: 'built', label: 'ratio of two', text: 'the ratio of two independent standard normals is Cauchy' },
    ],
  },
};

const sw_normalDensity = {
  center: { name: 'Normal density', sub: 'what each part of the formula does' },
  quadrants: [
    { title: 'Bell-shaped curve', items: [
      'A symmetric, bell-shaped curve centered at $\\mu$.' ] },
    { title: 'Parameters', items: [
      '$\\mu$: the mean determines where the center of the bell sits.',
      '$\\sigma$: the standard deviation controls the width of the bell.',
      '$\\sigma^2$: the [variance](!/probability/variance) appears in the exponent.' ] },
    { title: 'Support', items: [
      '$X$ can take any real value: $(-\\infty, +\\infty)$.',
      'Theoretically unbounded, but approximately 99.7% of values fall within $\\mu \\pm 3\\sigma$.' ] },
    { title: 'Logic behind the formula', items: [
      '$\\frac{1}{\\sigma\\sqrt{2\\pi}}$: normalization constant ensuring the total area equals $1$.',
      '$(x-\\mu)^2$: squared distance from the mean, which makes the curve symmetric.',
      '$e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$: exponential decay as you move away from $\\mu$.' ] }
  ]
};

import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

const sw_normalUses = {
  center: { name: 'Normal distribution', sub: 'many small, independent factors combined' },
  quadrants: [
    { title: 'Measurement and Physical Sciences', items: [ 'Human heights, weights, and other biological measurements', 'Measurement errors in scientific instruments', 'IQ scores and standardized test results', 'Blood pressure readings in healthy populations' ] },
    { title: 'Finance and Economics', items: [ 'Asset returns over short time periods (approximately normal)', 'Pricing models for options and derivatives', 'Portfolio risk analysis', 'Economic indicators like inflation rates' ] },
    { title: 'Quality Control and Manufacturing', items: [ 'Product dimensions and tolerances', 'Production process variations', 'Six Sigma methodologies', 'Control chart limits' ] },
    { title: 'Natural Phenomena', items: [ 'Temperature variations around seasonal averages', 'Rainfall amounts in many regions', { text: 'Each velocity component of a gas particle', note: 'the speed itself follows the Maxwell-Boltzmann distribution' } ] }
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
      { skill: "Find a normal probability", href: "/probability/distributions/methods/normal-probability", desc: "Standardize with $z = (x - \\mu)/\\sigma$, then read the area from $\\Phi$: left tails, right tails and intervals.", level: "composite", here: "#6" },
      { skill: "Find a normal percentile", href: "/probability/distributions/methods/normal-percentiles", desc: "Go backwards from an area to a value: find $z$ with $\\Phi(z) = p$, then $x = \\mu + z\\sigma$; also solve for $\\mu$ or $\\sigma$.", level: "composite", here: "#10" },
    ] },
    { title: "More distribution methods", items: [
      { skill: "Choose the right probability distribution", href: "/probability/distributions/methods/which-distribution", desc: "A decision tree: equally likely values, then counted or measured, then what produces the count or the measurement.", level: "strategy" },
      { skill: "Approximate a binomial with a normal", href: "/probability/distributions/methods/normal-approximation", desc: "Large $n$: use $N(np,\\, np(1-p))$, move each boundary by $0.5$ (continuity correction), then standardize.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/distributions/methods", label: "All distribution methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/distributions/continuous/normal')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/distributions/continuous/normal')

  const keyWords = [
    'normal distribution',
    'Gaussian distribution',
    'bell curve',
    'normal distribution formula',
    'standard normal distribution',
    'normal PDF',
    'normal CDF',
    'z-score',
    'mean and standard deviation',
    'normal distribution mean variance',
    '68-95-99.7 rule',
    'central limit theorem',
    'continuous probability distribution',
    'normal distribution calculator'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLE ----------

  // capstone — summary: Normal Distribution at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">μ ∈ ℝ (mean / location); σ &gt; 0 (standard deviation / scale)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bell curve fully determined by these two</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ∈ (−∞, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unbounded; tails decay exponentially fast</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function/pdf" style="${linkStyle}">PDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = (1 / (σ · √(2π))) · exp(−(x − μ)<sup>2</sup> / (2σ<sup>2</sup>))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">symmetric bell curve centered at μ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/cdf" style="${linkStyle}">CDF</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F(x) = Φ((x − μ) / σ); no closed form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluated via z-tables, software, or numerical methods</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/expected-value" style="${linkStyle}">Expected value</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = μ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the location parameter <em>is</em> the mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/variance" style="${linkStyle}">Variance</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X) = σ<sup>2</sup>; standard deviation = σ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scale parameter directly gives the standard deviation</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/mode" style="${linkStyle}">Mode</a> and <a href="/probability/median" style="${linkStyle}">median</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = median = μ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perfect symmetry collapses all three measures of center</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Standardization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Z = (X − μ) / σ ~ N(0, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">basis of z-scores, probability tables, and hypothesis testing</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">68-95-99.7 rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈68% within μ ± σ; ≈95% within μ ± 2σ; ≈99.7% within μ ± 3σ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quick empirical estimate without computing the CDF</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Closure &amp; CLT</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent normals sum to normal: ∑a<sub>i</sub>X<sub>i</sub> ~ N(∑a<sub>i</sub>μ<sub>i</sub>, ∑a<sub>i</sub><sup>2</sup>σ<sub>i</sub><sup>2</sup>); CLT: sample means of any distribution → normal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">why the normal appears in measurement, finance, and the sciences</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Canonical example</td>
      <td style="padding: 12px 15px; color: #34495e;">human heights: μ = 170 cm, σ = 10 cm</td>
      <td style="padding: 12px 15px; color: #34495e;">≈68% in [160, 180] cm, ≈95% in [150, 190] cm</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "The Probabilistic Experiment Behind
    // normal distribution") — template A, definition last. Running instance:
    // ten fair coin-flip nudges (heads count), against the normal curve with
    // mean 5 and variance 2.5. Old obj1 text is kept in sectionsContent.obj1,
    // unused; its four paragraphs, the example box and the examples link chip
    // are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciHeadsTable = ciTableOpen(['heads in 10 flips', 'ways', 'probability']) +
      ciRow(['0 or 10', '1', '0.001']) +
      ciRow(['1 or 9', '10', '0.010'], { shade: true }) +
      ciRow(['2 or 8', '45', '0.044']) +
      ciRow(['3 or 7', '120', '0.117'], { shade: true }) +
      ciRow(['4 or 6', '210', '0.205']) +
      ciRow(['5', '252', '0.246'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Normal Distribution](!/probability/definitions#normal_distribution) — symmetric bell-shaped distribution with parameters $\\mu$, $\\sigma^2$
- [Expected Value](!/probability/definitions#expected_value) — $E[X] = \\mu$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = \\sigma^2$
- [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, the spread parameter
- [Probability Density Function](!/probability/definitions#probability_density_function) — the bell curve $f(x)$ defining the distribution`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`The Probabilistic Experiment Behind normal distribution`,
      content:`
      The probabilistic experiment underlying the normal distribution arises when an outcome is shaped by many small, independent influences, none of which dominates the result. Each influence nudges the outcome slightly upward or downward, and the final value reflects the combined effect of all these contributions.

This experiment is not defined by repetition of identical trials, but by aggregation. The core assumption is that deviations occur naturally in both directions, are roughly symmetric, and tend to cancel out when added together. Extreme outcomes are possible, but increasingly unlikely because they require many influences to align in the same direction.

The normal distribution emerges as a consequence of stability: when numerous independent factors interact, the resulting variability concentrates around a central value. The spread reflects how strong those individual influences are, while the center reflects their average balance point.

This experiment explains why many natural and measurement-based quantities cluster around a typical value with gradual falloff on both sides.
      `,
      before:``,
      after:``,
      link:'',
      example:`
      @academic[example:Example

Human height results from genetics, nutrition, environment, and random biological variation. No single factor determines the outcome, but together they produce values concentrated around an average, with fewer extremely short or tall individuals.]@
      `,
  
  
    },
    notation:{
      title:`Normal Distribution Notation`,
      lead:`The normal is the only distribution with reserved letters: a capital for its standard variable, a Greek pair for its density and accumulation, and a declaration whose second slot is the most-checked convention in probability. The [general warning](!/probability/distributions#notation) points here — this is the minefield's home ground. All marks are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The declaration tilde and the capital/lowercase split come from [random variable notation](!/probability/random-variables#notation) and [distribution notation](!/probability/distributions#notation); $\\mu$ and $\\sigma^2$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation); $F$ and $F^{-1}$ from [CDF notation](!/probability/cdf#notation).`,
      entries:[
        {
          id:'second-slot',
          tex:`$X \\sim N(\\mu, \\sigma^2)$ vs $N(\\mu, \\sigma)$`,
          read:`normal with mean mu and — check the source — variance or standard deviation`,
          means:`The second slot is a convention, not a fact: most textbooks put the **variance** there, while much software and many applied texts put the **standard deviation** — R's and Python's normal functions take the SD. The declaration form itself follows the [family pattern](!/probability/distributions#notation); $\\mathcal{N}$ and the spelled-out $\\operatorname{Normal}$ are typographic variants, and the naked $N(\\mu,\\sigma^2)$ names the distribution while $X \\sim$ attaches it.`,
          cases:`Magnitude sometimes betrays the convention — a height model reading $N(175, 49)$ is carrying $\\sigma = 7$ squared, one reading $N(175, 7)$ is carrying the SD raw — but only the source's definition settles it; the standard slots $N(0, 1)$ agree in both conventions, which is why the ambiguity hides so well.`,
          confusedWith:`Nothing louder than itself: reading the wrong convention silently rescales every interval and every z-score by a square root — the exact trap the [standard-error slot](!/probability/central-limit-theorem#notation) inherits one level up.`,
        },
        {
          id:'reserved-z',
          tex:`$Z \\sim N(0,1)$, $z = \\dfrac{x - \\mu}{\\sigma}$`,
          read:`capital Z — the standard normal variable; little z — a score in sigma units`,
          means:`$Z$ is reserved: by convention the letter means a standard normal variable unless a text says otherwise — no other distribution owns a letter. Lowercase $z$ is the **score**: a data value recentred and rescaled into $\\sigma$-units, the [capital/lowercase convention](!/probability/random-variables#notation) carrying the variable/value split one more time.`,
          cases:`The subscripted $z_p$ marks standard-normal quantiles — **Quantiles/Percentiles** below builds every percentile from them via $x_p = \\mu + \\sigma z_p$; the sample-mean cousin $Z_n = (\\bar{X}_n - \\mu)/(\\sigma/\\sqrt{n})$ belongs to [central limit theorem notation](!/probability/central-limit-theorem#notation) — same recipe, standard error in the denominator.`,
          confusedWith:`A distance. $z = -2$ is two standard deviations **below** the mean, not "a distance of −2" — the sign carries direction, and dropping it collapses the two tails the score exists to tell apart.`,
        },
        {
          id:'phi-pair',
          tex:`$\\varphi(z)$, $\\Phi(z)$`,
          read:`little phi — the standard normal density; capital Phi — its CDF`,
          means:`The Greek pair is the normal's second reserved privilege: lowercase $\\varphi$ (or $\\phi$) names the standard density, capital $\\Phi$ its accumulation — the $f$/$F$ case convention transposed into Greek. **Cumulative Distribution Function** above defines $\\Phi$ and the reduction $F(x) = \\Phi\\big(\\tfrac{x-\\mu}{\\sigma}\\big)$ that makes one table serve every normal.`,
          cases:`$\\Phi$ has no closed form — it is **defined** by its integral and evaluated by table or software; its inverse $\\Phi^{-1}$ is the **probit**, the function behind every $z_p$ lookup; when a text writes $\\varphi$ and $\\Phi$ without introduction, the standard normal is being assumed silently.`,
          confusedWith:`The letter's other tenants. Handwritten $\\varphi$ collides with the [empty set](!/set-theory/operations#notation)'s $\\emptyset$ — a loop through a stroke either way — and $\\phi$ moonlights as an angle and as the golden ratio; inside probability, though, the pair is unambiguous: density below, accumulation above.`,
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
      **μ** (mu): mean or center of the distribution, where $\\mu \\in \\mathbb{R}$

**σ** (sigma): standard deviation, measuring spread around the mean, where $\\sigma > 0$

The normal distribution is fully characterized by these two parameters.

**μ** determines the location (where the peak sits on the number line), while **σ** controls the spread (how wide or narrow the bell curve is). 

[Variance](!/probability/variance) is $\\sigma^2$, but we typically use $\\sigma$ as the primary parameter since it's in the same units as the data.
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
The **probability density function (PDF)** of a **normal distribution** is given by:

@academic[formula_callout:Normal PDF
$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}, \\quad -\\infty < x < \\infty$$
/probability/formulas#normal_pdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

### Intuition Behind the Formula

 **Bell-Shaped Curve**: The normal distribution creates a symmetric, bell-shaped curve centered at $\\mu$.

  **Parameters**:
  • $\\mu$: The mean determines where the center of the bell sits
  • $\\sigma$: The standard deviation controls the width of the bell
  • $\\sigma^2$: The [variance](!/probability/variance) ($\\sigma$ squared) appears in the exponent

 **Support** (Range of the [Random Variable](!/probability/random-variables)):
  • The [random variable](!/probability/random-variables) $X$ can take any real value: $(-\\infty, +\\infty)$
  • While theoretically unbounded, approximately 99.7% of values fall within $\\mu \\pm 3\\sigma$
  • The **support** is the entire real line

 **Logic Behind the Formula**:
  • $\\frac{1}{\\sigma\\sqrt{2\\pi}}$: Normalization constant ensuring total area equals 1
  • $(x-\\mu)^2$: Squared distance from the mean (makes curve symmetric)
  • $e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$: Exponential decay as you move away from $\\mu$
  • The total area under the curve equals 1:
  
@academic[formula_callout:PDF Normalization
  $$\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$
/probability/formulas#pdf_normalization]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Practical Example:** Human heights follow approximately a normal distribution. If adult male heights have $\\mu = 175$ cm and $\\sigma = 7$ cm, then $X \\sim N(175, 49)$. The PDF tells us the relative likelihood of observing different heights, with the peak at 175 cm and decreasing probability as we move toward very short or very tall individuals.

@academic[pitfall,aside:true,width:35%:Reading the variance as the standard deviation
Taking the 49 in $N(175, 49)$ as $\\sigma$ puts the middle 68% of heights between $175 - 49 = 126$ and $175 + 49 = 224$ cm. The 49 is the variance $\\sigma^2$, so $\\sigma = \\sqrt{49} = 7$ cm and the 68% band is 168 to 182 cm.
[Read more](!#pitfall-reading-the-variance-as-the-standard-deviation)]@

In this example the curve is centred at 175 cm, and its width is set by the standard deviation of 7 cm. About 95% of heights lie within two standard deviations of the centre, between 161 and 189 cm, and the curve is already close to zero beyond three, below 154 or above 196 cm.
      `,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Cumulative Distribution Function (CDF)`,
      content:`<h3 style="color: #1e3a8a;">Cumulative Distribution Function (CDF)</h3>
The **cumulative distribution function (CDF)** gives the probability that $X$ is less than or equal to a specific value:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$F(x) = P(X \\leq x) = \\int_{-\\infty}^{x} \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(t-\\mu)^2}{2\\sigma^2}}\\,dt$$]@

**Standard Normal CDF**: For the standard normal distribution $N(0, 1)$, the CDF is traditionally denoted by $\\Phi(z)$:

@academic[formula_callout:Cumulative Distribution Function (CDF)
$$\\Phi(z) = P(Z \\leq z) = \\int_{-\\infty}^{z} \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{t^2}{2}}\\,dt$$]@

**Key Properties**:
• $F(-\\infty) = 0$ and $F(+\\infty) = 1$
• $F(\\mu) = 0.5$ (the mean is the 50th percentile)
• The CDF is strictly increasing and S-shaped
• Any normal CDF can be expressed using the standard normal: $F(x) = \\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$

**Practical Use:** The normal CDF has no closed-form expression, so we use tables, calculators, or software.

@academic[example:Example
To find $P(X \\leq 180)$ when $X \\sim N(175, 49)$, convert to standard normal: $Z = (180-175)/7 \\approx 0.714$, then look up $\\Phi(0.714) \\approx 0.762$, meaning about 76.2% of values fall below 180.]@

@academic[pitfall,aside:true,width:35%:Reading the table value as the upper tail
Taking $\\Phi(0.714) \\approx 0.762$ as $P(X > 180)$ reports the share of heights below 180 cm as the share above it. The upper tail is $1 - 0.762 = 0.238$, about 23.8%.
[Read more](!#pitfall-reading-the-table-value-as-the-upper-tail)]@

A z-table lists only left-hand areas, $\\Phi(z) = P(Z \\leq z)$. Questions about the upper tail, such as the share of heights above 180 cm, are answered from the same table entry, since the whole area under the curve is 1.
      `,
      before:``,
      after:``,
      link:'',
  
    },

    obj7: {
  title: `Expected Value (Mean)`,
  content: `
The mean of a continuous random variable requires integrating across all possible values, with each value weighted by its density. For the normal distribution, this computation follows the [standard continuous expected value formula](!/probability/expected-value#continuous):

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
$\\mu$ = the location parameter of the distribution

### Derivation and Intuition

The normal distribution has PDF:

@academic[formula_callout:Expected Value (Mean)
$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$]@

Computing the expected value:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\, dx$$]@

Using the substitution $z = \\frac{x-\\mu}{\\sigma}$, we get $x = \\mu + \\sigma z$ and $dx = \\sigma \\, dz$:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\int_{-\\infty}^{\\infty} (\\mu + \\sigma z) \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$$]@

@academic[formula_callout:Expected Value (Mean)
$$E[X] = \\mu \\int_{-\\infty}^{\\infty} \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz + \\sigma \\int_{-\\infty}^{\\infty} z \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$$]@

The first integral equals 1 (total probability of standard normal). The second integral equals 0 by symmetry (integrating an odd function over a symmetric interval).

Therefore: $E[X] = \\mu \\cdot 1 + \\sigma \\cdot 0 = \\mu$`,
      afterProof: `The result $E[X] = \\mu$ reveals a fundamental property of the normal distribution: the parameter $\\mu$ directly represents the mean. The distribution is perfectly symmetric around $\\mu$, making it simultaneously the center of mass, the balance point, and the most likely region of values.

### Example

Consider human heights modeled as normally distributed with $\\mu = 170$ cm and $\\sigma = 10$ cm:

@academic[formula_callout:Expected Value (Mean)
$$E[X] = 170 \\text{ cm}$$]@

The expected height is exactly 170 cm, which is the center of the distribution. Half of all heights fall above this value, and half fall below it.

To compute the expected value of a normal distribution for your own parameters, step by step, use the [normal expected value calculator](!/probability/calculators/expected-value/normal).
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Variance and Standard Deviation`,
  content: `@fact[same-68-95-for-every-normal]@

The [variance](!/probability/variance#calculate) of a continuous random variable quantifies the spread of values around the mean. For continuous distributions, it is calculated through integration:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[(X - \\mu)^2] = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 f(x) \\, dx$$]@

Alternatively, using the computational formula:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\mathbb{E}[X^2] - \\mu^2$$]@

For the **normal distribution**, this calculation yields a direct relationship with the distribution parameter.

### Formula`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Where:
$\\sigma$ = the scale parameter of the distribution

### Derivation and Intuition

The normal distribution has PDF:

@academic[formula_callout:Variance and Standard Deviation
$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$]@

We know from the expected value section that $\\mu = E[X]$. Computing the variance:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 \\cdot \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\, dx$$]@

Using the substitution $z = \\frac{x-\\mu}{\\sigma}$, we get $(x-\\mu) = \\sigma z$ and $dx = \\sigma \\, dz$:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (\\sigma z)^2 \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz = \\sigma^2 \\int_{-\\infty}^{\\infty} z^2 \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$$]@

The integral equals 1 (this is the variance of the standard normal distribution).

Therefore: $\\mathrm{Var}(X) = \\sigma^2 \\cdot 1 = \\sigma^2$`,
      afterProof: `The result $\\mathrm{Var}(X) = \\sigma^2$ reveals that the parameter $\\sigma$ directly controls the spread of the distribution. Just as $\\mu$ determines the center, $\\sigma^2$ determines how dispersed values are around that center. A larger $\\sigma$ produces a wider, flatter bell curve; a smaller $\\sigma$ produces a narrow, peaked distribution.

### Standard Deviation

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma$$]@

The standard deviation is simply the parameter $\\sigma$ itself, which is why it's called the standard deviation parameter. This makes interpretation straightforward: about 68% of values fall within one standard deviation of the mean, about 95% within two standard deviations, and about 99.7% within three standard deviations.

### Example

Consider human heights modeled as normally distributed with $\\mu = 170$ cm and $\\sigma = 10$ cm:

@academic[formula_callout:Variance and Standard Deviation
$$\\mathrm{Var}(X) = (10)^2 = 100 \\text{ cm}^2$$]@

@academic[formula_callout:Variance and Standard Deviation
$$\\sigma = 10 \\text{ cm}$$]@

The variance of 100 cm² and standard deviation of 10 cm indicate that most heights cluster within 10 cm of the mean. We expect about 68% of heights to fall between 160 cm and 180 cm, and about 95% between 150 cm and 190 cm.
  `,
  before: ``,
  after: ``,
  link: '',
},

    obj9: {
  title: `Mode and Median`,
  content: `### Mode

The [mode](!/probability/mode) is the value where the [probability density function](!/probability/probability-function/pdf) reaches its maximum—the peak of the distribution curve.

For the normal distribution, the [mode](!/probability/mode) is:

@academic[formula_callout:Mode and Median
$$\\text{Mode} = \\mu$$]@

**Intuition:** The normal [PDF](!/probability/probability-function/pdf) is:

@academic[formula_callout:Mode and Median
$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$]@

The exponential term $e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$ is maximized when the exponent equals zero, which occurs when $(x-\\mu)^2 = 0$, giving $x = \\mu$.

The normal distribution is perfectly symmetric around $\\mu$, making this point simultaneously the center of mass, the highest point, and the balance point. No other value has higher probability density.

@academic[example:Example
For human heights with $\\mu = 170$ cm and $\\sigma = 10$ cm:

Mode = 170 cm

This is the most common height—the peak of the bell curve. Heights become progressively less common as you move away from 170 cm in either direction.]@

### Median

The [median](!/probability/median) is the value $m$ such that $P(X \\leq m) = 0.5$—the point that divides the distribution's probability in half.

For the normal distribution, the [median](!/probability/median) is:

@academic[formula_callout:Mode and Median
$$\\text{Median} = \\mu$$]@

**Intuition:** Because the normal distribution is perfectly symmetric around $\\mu$, exactly half the probability mass lies below $\\mu$ and half lies above. The [CDF](!/probability/cdf) evaluated at $\\mu$ gives:

@academic[formula_callout:Mode and Median
$$F(\\mu) = 0.5$$]@

This symmetry means that [mode](!/probability/mode) = [median](!/probability/median) = [mean](!/probability/expected-value) = $\\mu$, a property that holds for every symmetric unimodal distribution that has a mean.

@academic[example:Example
For human heights with $\\mu = 170$ cm and $\\sigma = 10$ cm:

Median = 170 cm

Half of all heights fall below 170 cm, and half fall above. This coincides with both the mean and mode.]@

**Properties:**
• For the normal distribution: mode = median = mean (all equal $\\mu$)
• The parameter $\\sigma$ controls spread but doesn't affect the location of mode or median
• This triple equality holds for all symmetric unimodal distributions that have a mean, but is particularly important for the normal distribution
• Unlike skewed distributions where mean, median, and mode diverge, the normal distribution's symmetry keeps them aligned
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

### Finding Quantiles for the Normal Distribution

For a normal distribution with [mean](!/probability/expected-value) $\\mu$ and standard deviation $\\sigma$, the $p$-th quantile is:

@academic[formula_callout:Quantiles/Percentiles
$$x_p = \\mu + \\sigma \\cdot z_p$$]@

where $z_p$ is the $p$-th quantile of the standard normal distribution (mean 0, standard deviation 1).

The standard normal quantiles $z_p$ cannot be expressed in closed form and must be obtained from:
• Statistical tables (z-tables)
• Software functions (e.g., qnorm() in R, norm.ppf() in Python)
• Numerical approximations

### Common Percentiles

**25th Percentile (First Quartile, Q1):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.25} = \\mu + \\sigma \\cdot z_{0.25} = \\mu - 0.674\\sigma$$]@

About 25% of values fall below this point.

**50th Percentile (Median, Q2):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.50} = \\mu + \\sigma \\cdot z_{0.50} = \\mu$$]@

This is the [median](!/probability/median), dividing the distribution in half.

**75th Percentile (Third Quartile, Q3):**

@academic[formula_callout:Quantiles/Percentiles
$$x_{0.75} = \\mu + \\sigma \\cdot z_{0.75} = \\mu + 0.674\\sigma$$]@

About 75% of values fall below this point.

**Interquartile Range (IQR):**

@academic[formula_callout:Quantiles/Percentiles
$$\\text{IQR} = Q3 - Q1 = 1.349\\sigma$$]@

The IQR contains the middle 50% of the distribution.

@academic[example:Example

For human heights with $\\mu = 170$ cm and $\\sigma = 10$ cm:

**25th percentile:** $170 + 10(-0.674) = 170 - 6.74 = 163.26$ cm

25% of people are shorter than 163.26 cm.

**50th percentile:** $170 + 10(0) = 170$ cm

Half of people are shorter than 170 cm (the [median](!/probability/median)).

**75th percentile:** $170 + 10(0.674) = 170 + 6.74 = 176.74$ cm

75% of people are shorter than 176.74 cm.

**IQR:** $176.74 - 163.26 = 13.48$ cm

The middle 50% of heights span about 13.5 cm.]@

### Other Notable Percentiles

**90th percentile:** $x_{0.90} = \\mu + 1.282\\sigma$ (only 10% exceed this value)

**95th percentile:** $x_{0.95} = \\mu + 1.645\\sigma$ (only 5% exceed this value)

**99th percentile:** $x_{0.99} = \\mu + 2.326\\sigma$ (only 1% exceed this value)

@academic[pitfall,aside:true,width:35%:Using 1.96 for the 95th percentile
Using $z = 1.96$ for the 95th percentile of heights gives $170 + 10(1.96) = 189.6$ cm, which leaves only 2.5% above. The 95th percentile uses $z_{0.95} = 1.645$: $170 + 10(1.645) = 186.45$ cm.
[Read more](!#pitfall-using-1-96-for-the-95th-percentile)]@

These percentiles are commonly used in hypothesis testing and confidence interval construction.

@academic[punchline:Every normal percentile is a standard $z$-value, stretched by $\\sigma$ and shifted by $\\mu$.]@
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
The normal distribution appears throughout nature and human activity whenever many small, independent factors combine to produce a measurement.

### Common Applications

**Measurement and Physical Sciences:**
• Human heights, weights, and other biological measurements
• Measurement errors in scientific instruments
• IQ scores and standardized test results
• Blood pressure readings in healthy populations

**Finance and Economics:**
• Asset returns over short time periods (approximately normal)
• Pricing models for options and derivatives
• Portfolio risk analysis
• Economic indicators like inflation rates

**Quality Control and Manufacturing:**
• Product dimensions and tolerances
• Production process variations
• Six Sigma methodologies
• Control chart limits

**Natural Phenomena:**
• Temperature variations around seasonal averages
• Rainfall amounts in many regions
• Each velocity component of a gas particle (the speed itself follows the Maxwell-Boltzmann distribution)

### Why It Appears

`,
  contentAfterRule1: `

This makes it the natural model for aggregate phenomena.

### Example Application

A factory produces bolts with target diameter 10 mm. Due to manufacturing variation, actual diameters follow $N(10, 0.1^2)$. Quality standards require diameters between 9.8 mm and 10.2 mm.

Using the normal distribution, we can calculate that approximately 95.4% of bolts meet specifications, helping determine acceptable defect rates and production costs.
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
The normal distribution exhibits several important special cases and limiting behaviors that connect it to other distributions and reveal its mathematical structure.

### Standard Normal Distribution

When $\\mu = 0$ and $\\sigma = 1$, we obtain the **standard normal distribution** $Z \\sim N(0, 1)$:

@academic[formula_callout:Standard Normal PDF
$$f(z) = \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}}$$
/probability/formulas#standard_normal_pdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


The factor $\\frac{1}{\\sqrt{2\\pi}}$ in front has a single job: it is the reciprocal of the area under the bare curve $e^{-z^2/2}$, so that the total comes out as exactly 1. That area cannot be found the usual way, because $e^{-z^2/2}$ has no antiderivative made of ordinary functions. The value of the constant, $\\pi$ included, has to be reached by another route.

Any normal random variable $X \\sim N(\\mu, \\sigma^2)$ can be standardized:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This transformation is the foundation for z-scores, hypothesis testing, and normal probability tables.

### Degenerate Case

As $\\sigma \\to 0$, the normal distribution converges to a point mass at $\\mu$:

@academic[formula_callout:Special Cases
$$\\lim_{\\sigma \\to 0} N(\\mu, \\sigma^2) = \\delta_{\\mu}$$]@

All probability concentrates at a single value, and the distribution becomes deterministic. This represents the limiting case of no variability.

### As σ Increases

As $\\sigma \\to \\infty$, the distribution spreads out indefinitely. The density becomes flatter and approaches zero everywhere, though it never becomes truly uniform over the real line (total probability remains 1).`,
      afterCases: `### Limiting Behavior

**Central Limit Theorem Connection:**
The normal distribution emerges as the limit of many other distributions. For example:

• [Binomial](!/probability/distributions/discrete/binomial) $B(n, p)$ approaches $N(np, np(1-p))$ as $n \\to \\infty$ with fixed $p$
• Sum of $n$ independent identically distributed variables approaches normal (under mild conditions)
• Sample [means](!/probability/expected-value) from any distribution approach normal as sample size grows

**Sum of Normals:**
If $X_1 \\sim N(\\mu_1, \\sigma_1^2)$ and $X_2 \\sim N(\\mu_2, \\sigma_2^2)$ are independent, then:

@academic[formula_callout:Special Cases
$$X_1 + X_2 \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)$$]@

@academic[pitfall,aside:true,width:35%:Adding the standard deviations
For independent $X_1 \\sim N(10, 3^2)$ and $X_2 \\sim N(20, 4^2)$, adding $3 + 4$ gives the sum a standard deviation of 7. Variances add: $9 + 16 = 25$, so $X_1 + X_2 \\sim N(30, 5^2)$ with $\\sigma = 5$.
[Read more](!#pitfall-adding-the-standard-deviations)]@

The normal distribution is **closed under addition**—sums of normal variables remain normal.

### Practical Implications

**Measurement Precision:**
In metrology, as measurement precision improves ($\\sigma$ decreases), measurements cluster more tightly around the true value. The standard normal case ($\\sigma = 1$) provides a natural reference scale.

**Model Robustness:**
Many statistical procedures assume normality. When $n$ is large (typically $n > 30$), the [Central Limit Theorem](!/probability/central-limit-theorem) justifies this assumption even when underlying data aren't normal—this is why normal-based inference is so widely applicable.
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj15: {
  title: `Properties`,
  content: `
The normal distribution possesses several distinctive mathematical properties that make it central to probability theory and statistics.

### Symmetry

The normal distribution is **perfectly symmetric** around its [mean](!/probability/expected-value) $\\mu$:

@academic[formula_callout:Properties
$$f(\\mu + x) = f(\\mu - x) \\text{ for all } x$$]@

This symmetry implies:
• [Mean](!/probability/expected-value) = [Median](!/probability/median) = [Mode](!/probability/mode) = $\\mu$
• Odd central moments equal zero: $E[(X - \\mu)^{2k+1}] = 0$
• The distribution is mirror-symmetric about the vertical line at $x = \\mu$

### Skewness

@academic[formula_callout:Properties
$$\\text{Skewness} = 0$$]@

The skewness coefficient measures asymmetry. Zero skewness confirms perfect symmetry—there is no tendency toward either tail.

### Kurtosis

@academic[formula_callout:Properties
$$\\text{Kurtosis} = 3$$]@

@academic[formula_callout:Properties
$$\\text{Excess Kurtosis} = 0$$]@

Kurtosis measures tail weight and peakedness. The normal distribution defines the baseline (kurtosis = 3), so excess kurtosis is zero by definition. Distributions with kurtosis > 3 have heavier tails than normal; kurtosis < 3 indicates lighter tails.

### Tail Behavior

The normal distribution has **exponentially decaying tails**:

@academic[formula_callout:Properties
$$f(x) \\sim e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\text{ as } |x - \\mu| \\to \\infty$$]@

Probabilities in the tails decrease rapidly:
• $P(|X - \\mu| > 2\\sigma) \\approx 0.05$ (5%)
• $P(|X - \\mu| > 3\\sigma) \\approx 0.003$ (0.3%)
• $P(|X - \\mu| > 4\\sigma) \\approx 0.00006$ (0.006%)

The tails are "thin"—extreme values are increasingly rare. This is lighter than polynomial tails and even lighter than exponential tails.

### Unique Mathematical Properties

**Standardization:**
Every normal variable converts to the standard normal by subtracting its mean and dividing by its standard deviation:


@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Closure Under Linear Transformation:**
If $X \\sim N(\\mu, \\sigma^2)$, then for constants $a$ and $b$:


@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Scaling the variance by a
For $X \\sim N(20, 2^2)$ in degrees Celsius and $Y = 1.8X + 32$, multiplying the variance by $1.8$ gives $\\mathrm{Var}(Y) = 7.2$. The variance scales by $a^2$: $1.8^2 \\cdot 4 = 12.96$, so $Y \\sim N(68, 3.6^2)$.
[Read more](!#pitfall-scaling-the-variance-by-a)]@

Adding $b$ slides the bell along the axis without changing its width. Multiplying by $a$ stretches every distance from the mean by the factor $|a|$, as when temperatures in degrees Celsius are converted to degrees Fahrenheit with $a = 1.8$ and $b = 32$.

**Closure Under Addition:**
If $X_1 \\sim N(\\mu_1, \\sigma_1^2)$ and $X_2 \\sim N(\\mu_2, \\sigma_2^2)$ are independent:`,
  contentAfterRule5: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


The word independent carries the weight in this rule. The usual proof multiplies the two moment generating functions, and splitting $E\\left[e^{t(X_1 + X_2)}\\right]$ into $E\\left[e^{tX_1}\\right] \\cdot E\\left[e^{tX_2}\\right]$ is exactly the step that uses independence. Knowing only that each variable on its own follows a bell curve says nothing about how the two move together.

Sums of independent normal variables remain normal—a rare property called **stability** or **reproductive property**.

**Maximum Entropy:**
Among all continuous distributions on $(-\\infty, \\infty)$ with specified [mean](!/probability/expected-value) $\\mu$ and [variance](!/probability/variance) $\\sigma^2$, the normal distribution has the highest entropy. It represents maximum uncertainty given only these two constraints.

**Characteristic Function:**
@academic[formula_callout:Properties
$$\\phi(t) = E[e^{itX}] = e^{i\\mu t - \\frac{\\sigma^2 t^2}{2}}$$]@

This simple exponential form makes analytical work tractable.

### Useful Identities

**68-95-99.7 Rule (Empirical Rule):**
• Approximately 68% of values lie within $\\mu \\pm \\sigma$
• Approximately 95% of values lie within $\\mu \\pm 2\\sigma$
• Approximately 99.7% of values lie within $\\mu \\pm 3\\sigma$

**Moment Generating Function:**
@academic[formula_callout:Properties
$$M(t) = E[e^{tX}] = e^{\\mu t + \\frac{\\sigma^2 t^2}{2}}$$]@

**Linear Combinations:**
For independent normal variables $X_i \\sim N(\\mu_i, \\sigma_i^2)$ and constants $a_i$:

@academic[formula_callout:Properties
$$\\sum_{i=1}^n a_i X_i \\sim N\\left(\\sum_{i=1}^n a_i \\mu_i, \\sum_{i=1}^n a_i^2 \\sigma_i^2\\right)$$]@

**Central Limit Theorem:**
For i.i.d. random variables $X_1, X_2, \\ldots, X_n$ with [mean](!/probability/expected-value) $\\mu$ and [variance](!/probability/variance) $\\sigma^2$:

@academic[formula_callout:Properties
$$\\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0, 1) \\text{ as } n \\to \\infty$$]@

This convergence explains why the normal distribution appears so frequently in nature and statistics.
  `,
  before: ``,
  after: ``,
  link: '',
},
  
    obj16:{
  
      title:`Related Distributions`,
      content:`
The normal distribution is where many other distributions end up, and where several more begin. Counts turn into it when they grow large, and the distributions used for testing and estimation are built from normal variables.

### Binomial and Poisson: counts that turn normal

A [binomial](!/probability/distributions/discrete/binomial) count with many trials and a [Poisson](!/probability/distributions/discrete/poisson) count with a large rate both take the bell shape. Each is a sum of many small independent pieces, so the [central limit theorem](!/probability/central-limit-theorem) applies, and the matching normal has the same mean and variance as the count:`,
  contentAfterRule6: `
The binomial fit is good when $np$ and $n(1-p)$ are both at least $10$, the Poisson fit when $\\lambda$ is about $20$ or more. For $100$ fair coin flips the count of heads is close to $N(50, 25)$, so about $95\\%$ of the time it lands between $40$ and $60$.

### Chi-squared: squares of standard normals

Square a standard normal variable $Z$ and the result follows the chi-squared distribution with $1$ degree of freedom. Add the squares of $k$ independent standard normals and the degrees of freedom add up:

@academic[formula_callout:Related Distributions
$$Z_1^2 + Z_2^2 + \\cdots + Z_k^2 \\sim \\chi^2(k)$$]@

Its mean is $k$ and its variance $2k$. This is the distribution of a sample variance taken from normal data, up to a constant factor.

### Student's t: when the standard deviation is estimated

The z-score $\\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}$ of a sample mean is standard normal when the data are normal and $\\sigma$ is known. Replace $\\sigma$ with the sample standard deviation $s$ and the ratio follows Student's t distribution with $n - 1$ degrees of freedom:

@academic[formula_callout:Related Distributions
$$\\frac{\\bar{X} - \\mu}{s / \\sqrt{n}} \\sim t(n - 1)$$]@

The t curve is a bell with heavier tails, because $s$ itself varies from sample to sample. As $n$ grows, $s$ settles on $\\sigma$ and the t distribution turns into the standard normal.

### Lognormal: the exponential of a normal

If $X$ is normal, then $e^X$ is lognormal: a positive, right-skewed variable whose logarithm is normal. Sums of many small effects give a normal variable, and products of many small positive factors give a lognormal one, which is why it is used for incomes, stock prices and particle sizes.

### More distributions built from normals

• **Standard normal:** every normal variable is a shifted and rescaled copy of $Z \\sim N(0, 1)$, as [Special Cases](!#14) shows.
• **Cauchy:** the ratio of two independent standard normals follows the Cauchy distribution, a bell-like curve with tails so heavy that it has no mean.
• **F:** the ratio of two independent chi-squared variables, each divided by its degrees of freedom, follows the F distribution used to compare variances.
• **Half-normal:** $|Z|$, the size of a standard normal value without its sign, has the right half of the bell at twice the height.
• **Bivariate normal:** two normal variables that vary together; each one alone is normal, and so is every sum $aX + bY$.

Of these, the binomial and Poisson links explain where normal data come from, and the chi-squared and t links are the ones every test on normal data runs through.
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
      title:`Normal Distribution at a Glance`,
      content:`This summary gathers the normal distribution on one card of eleven rows. Each row names one part of the distribution with a line on what it gives and a link to the section that explains it, then states the formula or fact and adds a note or a worked number.

The first rows fix the setup: the mean and the standard deviation, and the whole real line as the support. Then come the bell-shaped density, the running total read through the standard normal, the mean, the variance, and the mode and median that coincide with the mean. The last rows give standardization, the rule for one, two and three standard deviations, sums of normals with the central limit theorem, and the example of human heights.`,
      formulaSheetAfter: `Almost every normal calculation runs through one step: turn the value into a z-score, then read the area to its left from the standard normal. The rule of one, two and three standard deviations gives a quick check on any answer found that way.`,
      before:``,
      after:``,
      link:'',
    },
    obj18:{
      title:`Common Pitfalls`,
      content:`Each of the five mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip misreads a number of the normal model. In $N(\\mu, \\sigma^2)$ the second number is the variance; the table gives the area to the left of $z$; the 95th percentile is $z \\approx 1.645$, while $1.96$ cuts off $2.5\\%$ in each tail; the variances of independent normals add, not their standard deviations; and $aX + b$ has variance $a^2\\sigma^2$. Drawing the bell and marking the point, or working in standard deviations, catches each slip.`,
      link:'',
    },
     links:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      examples:`
         @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See More Examples of Normal](!/probability/distributions/continuous/normal#12) →@
            `,
                 calculators:`            
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Continuous Distributions Probability Calculators ](!/probability/calculators/continuous-distributions) →@
        `,
  
    },
  
  }

  const introContent = {
  id: "intro",
  title: "Normal Distribution: Natural Variability Around a Typical Value",
  content: `
  Many real-world measurements arise from the accumulation of many small, independent influences acting together. The probabilistic experiment behind the normal distribution describes observing a quantity that fluctuates continuously around a typical or central value, with deviations in either direction becoming less likely as they grow larger. The random variable represents a measurement, not a count, and extreme values are possible but increasingly rare.
  `
}

  // FAQ pass: the definition and the CLT explanation are served by the
  // experiment h2; the standard normal by Special Cases; the z-score
  // procedure by CDF and Quantiles. Kept the 68-95-99.7 rule, which is a
  // named result under a heading reading only "Properties", and took over
  // the σ² versus σ question from the random-variables page, which owns the
  // convention in general but not this family's instance of it.
  // FAQ pass 2026-10-31: kept all four. Added the sum of dependent normals
  // (fact box under Properties), 1.96 versus the 95th percentile (pitfall
  // box under Quantiles) and where the square root of 2π comes from (fact
  // box under Special Cases). The bell's inflection points are asked on
  // calculus/derivatives/graph-analysis, not here.
  const faqQuestions = {
    obj1: {
      question: "Does N(μ, σ²) use variance or standard deviation?",
      answer: "It depends on the source, and nothing in the notation says which. Most textbooks put the variance in the second slot; much software puts the standard deviation — R's and Python's normal functions both take the SD. Magnitude sometimes betrays it: N(175, 49) carries σ = 7 squared, N(175, 7) the SD raw. N(0, 1) agrees under both, which is why the ambiguity hides so well.",
      sectionId: "2"
    },
    obj2: {
      question: "What is the 68-95-99.7 rule?",
      answer: "For a normal distribution, about 68% of values fall within one standard deviation of the mean, 95% within two, and 99.7% within three. It is a fast way to read a normal curve without tables. Note it holds only for normal data — a distribution with a variance but no bell shape guarantees far less.",
      sectionId: "15"
    },
    obj3: {
      question: "Why is there no formula for normal probabilities?",
      answer: "Because Φ, the standard normal CDF, has no closed form. It is defined by its integral, and that integral has no elementary antiderivative — so values come from tables or software rather than algebra. Its inverse Φ⁻¹, the probit, is what every z-quantile lookup computes. This is why normal problems route through z-scores and a single table.",
      sectionId: "6"
    },
    obj4: {
      question: "What does a negative z-score mean?",
      answer: "Below the mean, by that many standard deviations. z = −2 means two standard deviations below, not a distance of two — the sign carries direction, and dropping it collapses the two tails the score exists to tell apart. Capital Z is the standard normal variable; lowercase z is one computed score.",
      sectionId: "2"
    },
    obj5: {
      question: "Is the sum of two normal random variables always normal?",
      answer: "No, not without independence. The rule $X_1 + X_2 \\sim N(\\mu_1 + \\mu_2, \\sigma_1^2 + \\sigma_2^2)$ is stated for independent variables. Take $X \\sim N(0, 1)$ and let a fair coin set $Y = X$ or $Y = -X$: $Y$ is also $N(0, 1)$, yet $X + Y$ equals $0$ half the time, a jump no normal variable has. Each variable being bell-shaped on its own says nothing about how the two move together.",
      sectionId: "15"
    },
    obj6: {
      question: "Is z = 1.96 the 95th percentile of the normal distribution?",
      answer: "No, $1.96$ is the 97.5th percentile: it leaves 2.5% above it and, with $-1.96$, bounds the middle 95%. The 95th percentile has 5% above it and uses $z_{0.95} = 1.645$. For heights with $\\mu = 170$ cm and $\\sigma = 10$ cm that is $186.45$ cm, not $189.6$ cm. The $1.96$ belongs to two-sided statements such as 95% confidence intervals; a percentile is one-sided.",
      sectionId: "10"
    },
    obj7: {
      question: "Why does the normal distribution formula contain pi?",
      answer: "Because $\\sqrt{2\\pi}$ is the area under the bare curve $e^{-z^2/2}$, and dividing by it makes the total area $1$. That area has no ordinary antiderivative, so it is squared instead: $\\iint e^{-(x^2 + y^2)/2}\\,dx\\,dy$ looks the same in every direction around the origin, and added up in rings of radius $r$ it equals $\\int_0^{\\infty} 2\\pi r\\, e^{-r^2/2}\\,dr = 2\\pi$. The $\\pi$ comes from those circles.",
      sectionId: "14"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Normal Distribution",
      "description": "Learn the normal (Gaussian) distribution, the bell curve central to statistics. Understand PDF, CDF, z-scores, the 68-95-99.7 rule, and real-world applications.",
      "url": "https://www.learnmathclass.com/probability/distributions/continuous/normal",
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
        "name": "Normal Distribution"
      },
      "teaches": [
        "How the normal distribution models natural variability",
        "The PDF and CDF of the normal distribution",
        "Standard normal distribution and z-scores",
        "The 68-95-99.7 empirical rule",
        "Connection to Central Limit Theorem",
        "Real-world applications in science and statistics"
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
          "name": "Normal Distribution",
          "item": "https://www.learnmathclass.com/probability/distributions/continuous/normal"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const noN = (m, s) => (x) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
  const noBars = Array.from({ length: 48 }, (_, i) => { const x = 140 + (i + 0.5) * 60 / 48, d = Math.abs(x - 170); return { from: 0, to: noN(170, 10)(x), color: d <= 10 ? 'f' : d <= 20 ? 'g' : 'r', dx: (x - 130) / 80 * 388 }; });
  const fpMuSigma = { kind: 'pieces', svgTitle: 'Normal curves N(0, 1), N(3, 1) and N(0, 2^2): mu moves the bell, sigma widens and lowers it', xRange: [-6, 7], yRange: [0, 0.45],
    pieces: [
      { fn: noN(0, 1), from: -6, to: 7, ends: [null, null], color: 'f' },
      { fn: noN(3, 1), from: -6, to: 7, ends: [null, null], color: 'r' },
      { fn: noN(0, 2), from: -6, to: 7, ends: [null, null], color: 'g' },
    ],
    notes: [{ x: 3.8, y: 0.42, text: 'blue: μ = 0, σ = 1', pos: 'e', color: 'f' }, { x: 3.8, y: 0.385, text: 'amber: μ = 3, σ = 1', pos: 'e', color: 'r' }, { x: 3.8, y: 0.35, text: 'navy: μ = 0, σ = 2', pos: 'e', color: 'g' },
      { x: -5.8, y: 0.42, text: 'μ moves it', pos: 'e', color: 'r' }, { x: -5.8, y: 0.385, text: 'σ widens it', pos: 'e', color: 'g' }],
    caption: 'μ slides the bell; σ widens it and lowers the peak' };
  const fpSigmaBands = { kind: 'pieces', svgTitle: 'Heights N(170, 10^2): about 68% within 160-180 cm, 95% within 150-190 cm', xRange: [130, 210], yRange: [0, 0.065], xStep: 10,
    pieces: [{ fn: noN(170, 10), from: 130, to: 210, ends: [null, null], color: 'f' }],
    yBars: noBars,
    notes: [{ x: 131, y: 0.062, text: 'blue: within 1σ, 160–180 cm, about 68%', pos: 'e', color: 'f' }, { x: 131, y: 0.0575, text: 'navy: 1σ to 2σ, together about 95%', pos: 'e', color: 'g' }, { x: 131, y: 0.053, text: 'amber: beyond 2σ, about 5%', pos: 'e', color: 'r' }],
    caption: 'Heights N(170, 10²): the 68–95 rule as shaded areas' };
  const ciBinom10 = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1].map((c) => c / 1024)
  const fpCiBell = { kind: 'pieces', svgTitle: 'Heads in 10 fair flips (dots) and the normal curve with mean 5, variance 2.5',
    xRange: [0, 10], yRange: [0, 0.3], xStep: 1, yStep: 0.125, xLetter: 'k', yLetter: 'P',
    pieces: [
      { fn: (x) => Math.exp(-((x - 5) ** 2) / 5) / Math.sqrt(5 * Math.PI), from: 0, to: 10, ends: [null, null], color: 'f', label: { text: 'normal curve, mean 5', x: 7.3, y: 0.15, pos: 'e' } },
    ],
    points: ciBinom10.map((y, k) => ({ x: k, y })),
    caption: 'the coin-flip counts sit almost on the bell' }
  const conceptIntroFigures = {
    bell: renderFunctionPlotV4(fpCiBell),
    headsTable: ciHeadsTable,
  };

  const demoUnits = {
    u_5_0: demoUnitFrame({
      svg: continuousPdfDiagrams['normal-pdf'],
      caption: 'Normal density, mean 0, standard deviation 1',
      text: 'The bell is symmetric about the mean, peaks there at about 0.4 for unit standard deviation, and has inflection points one standard deviation to each side. The total area is 1, with about 68 percent of it inside one standard deviation of the mean. Change the parameters and see the bell shift and stretch on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
    u_6_1: demoUnitFrame({
      svg: continuousCdfDiagrams.normal,
      caption: 'Normal CDF, mean 0, standard deviation 1',
      text: 'The S-curve passes through one half at the mean and approaches 0 and 1 in the tails; its slope at any point is the density there, which is why it is steepest at the centre. Values are read from tables or software because the integral has no elementary form. Move along the curve and read cumulative probabilities on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    muSigma: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMuSigma),
      caption: 'What μ and σ each do',
      text: 'Three normal curves. Changing μ from 0 to 3 (blue to amber) slides the whole bell to the right without changing its shape. Changing σ from 1 to 2 (blue to navy) keeps the centre but spreads the bell out, and since the area must stay 1 the peak drops to half its height. Location and spread are controlled separately, which is why two numbers describe every normal distribution.',
    }),
    sigmaBands: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSigmaBands),
      caption: 'The 68–95 rule for heights',
      text: 'The section&#8217;s heights, normal with mean 170 cm and standard deviation 10 cm. The blue area between 160 and 180 cm, within one standard deviation, is about 68% of the total. Adding the navy bands out to 150 and 190 cm, two standard deviations, brings it to about 95%. Only the amber tails, about 5%, lie further out.',
    }),
  };

  // MistakeFix batch 17, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj18 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-variance-as-the-standard-deviation', name: `Reading the variance as the standard deviation`, errorAt: 0,
        what: `A distribution is declared as $N(\\mu, \\sigma^2)$, and the second number is used as the standard deviation. Every interval built from it comes out too wide, and every z-score too small.`,
        wrong: [`For heights $X \\sim N(175, 49)$, taking $\\sigma = 49$, the band holding about 68% of heights is
$$\\mu \\pm \\sigma = 175 \\pm 49 = 126 \\text{ to } 224 \\text{ cm}$$`],
        right: [`The second number is the variance, so its square root is the standard deviation.`, `$$\\sigma = \\sqrt{49} = 7,$$
$$\\mu \\pm \\sigma = 175 \\pm 7$$
$$= 168 \\text{ to } 182 \\text{ cm}$$`],
        why: `The parameters are introduced as $\\mu$ and $\\sigma$, but the declaration carries $\\sigma^2$; some texts and most software use $N(\\mu, \\sigma)$ instead, so both forms are in circulation.`,
        check: `Compare the spread with the data. A band from 126 to 224 cm would contain almost every adult, which is far more than 68%; when the second number is a perfect square such as 49, the source is very likely giving the variance.` },
      { id: 'reading-the-table-value-as-the-upper-tail', name: `Reading the table value as the upper tail`, errorAt: 1,
        what: `A question asks for the probability above a value, and $\\Phi(z)$ from the table is reported as the answer. The table gives the area to the left of $z$.`,
        wrong: [`For $X \\sim N(175, 49)$,`, `With $z = \\frac{180 - 175}{7} \\approx 0.714$,
$$P(X > 180) = \\Phi(0.714) \\approx 0.762$$`],
        right: [`For $X \\sim N(175, 49)$,`, `The upper tail is the total area minus the left part.`, `$$P(X > 180) = 1 - \\Phi(0.714)$$
$$\\approx 1 - 0.762 = 0.238$$`],
        why: `The table lookup is the hard step, and once a number is found it is easy to report it without asking which side of $z$ it covers.`,
        check: `Draw the bell and mark the point. 180 cm lies above the mean of 175 cm, so less than half of the area lies to its right; an answer above 0.5 for an upper tail beyond the mean is always wrong.` },
      { id: 'using-1-96-for-the-95th-percentile', name: `Using 1.96 for the 95th percentile`, errorAt: 0,
        what: `The 95th percentile is needed, and the familiar value $1.96$ is used for $z$. That value cuts off 2.5% in each tail, so it belongs to the middle 95%, not to the point with 95% below it.`,
        wrong: [`For heights with $\\mu = 170$ cm and $\\sigma = 10$ cm,
$$x_{0.95} = 170 + 10(1.96) = 189.6 \\text{ cm}$$`],
        right: [`The 95th percentile has 5% above it, so $z_{0.95} = 1.645$.`, `$$x_{0.95} = 170 + 10(1.645)$$
$$= 170 + 16.45 = 186.45 \\text{ cm}$$`],
        why: `$1.96$ appears in every 95% confidence interval and becomes the number attached to "95%". A confidence interval is two-sided, while a percentile is one-sided.`,
        check: `Count the tails. $P(Z > 1.96) \\approx 0.025$ and $P(Z > 1.645) \\approx 0.05$; only the second leaves 5% above the cut.` },
      { id: 'adding-the-standard-deviations', name: `Adding the standard deviations`, errorAt: 0,
        what: `Two independent normal variables are added, and the standard deviation of the sum is taken as the sum of the two standard deviations. For independent variables it is the variances that add.`,
        wrong: [`For independent $X_1 \\sim N(10, 3^2)$ and $X_2 \\sim N(20, 4^2)$,
$$\\sigma_{X_1 + X_2} = 3 + 4 = 7$$`],
        right: [`The variances add, and the standard deviation is the square root of the total.`, `$$\\mathrm{Var}(X_1 + X_2) = 3^2 + 4^2$$
$$= 9 + 16 = 25,$$
$$\\sigma_{X_1 + X_2} = \\sqrt{25} = 5$$`, `So $X_1 + X_2 \\sim N(30, 5^2)$.`],
        why: `The means do add, $10 + 20 = 30$, and the same rule is carried over to the spread. Adding standard deviations is correct only when the two variables move in perfect step, which independent variables do not.`,
        check: `The standard deviation of the sum of two independent variables is always less than the sum of their standard deviations, and at least as large as the larger one. Here it must lie between 4 and 7.` },
      { id: 'scaling-the-variance-by-a', name: `Scaling the variance by a`, errorAt: 0,
        what: `A normal variable is transformed to $aX + b$, and the variance is multiplied by $a$, or $b$ is added to the spread as well as to the mean.`,
        wrong: [`For temperatures $X \\sim N(20, 2^2)$ in degrees Celsius and $Y = 1.8X + 32$ in degrees Fahrenheit,
$$\\mathrm{Var}(Y) = 1.8 \\cdot 4 = 7.2$$`],
        right: [`The mean follows $a\\mu + b$, and the variance is multiplied by $a^2$; the shift $b$ does not change the spread.`, `$$E[Y] = 1.8 \\cdot 20 + 32 = 68,$$
$$\\mathrm{Var}(Y) = 1.8^2 \\cdot 4 = 3.24 \\cdot 4$$
$$= 12.96$$`, `So $\\sigma_Y = 3.6$ and $Y \\sim N(68, 3.6^2)$.`],
        why: `The mean is multiplied by $a$, and the same factor is applied to the variance. But variance is measured in squared units, so it picks up the factor twice.`,
        check: `Work with the standard deviation, which is in the same units as the data. A spread of 2 degrees Celsius is a spread of $1.8 \\cdot 2 = 3.6$ degrees Fahrenheit, and $3.6^2 = 12.96$.` },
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
      { name: 'Parameters', formula: '$\\mu \\in \\mathbb{R}$, the mean or location; $\\sigma > 0$, the standard deviation or scale', note: 'the bell curve is fully determined by these two',
        sub: 'The two numbers that fix the distribution, as [the parameters section](!#3) explains.' },
      { name: 'Support', formula: '$x \\in (-\\infty, \\infty)$', note: 'unbounded; the tails decay exponentially fast',
        sub: 'Every real number is possible, as [the PDF and its support](!#5) shows.' },
      { name: 'PDF', formula: '$\\displaystyle f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$', note: 'a symmetric bell curve centered at $\\mu$',
        sub: 'The density of the bell curve, from [the PDF section](!#5).' },
      { name: 'CDF', formula: '$\\displaystyle F(x) = \\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$; no closed form', note: 'evaluated with z-tables, software or numerical methods',
        sub: 'The probability of a value up to $x$, read from the standard normal in [the CDF section](!#6).' },
      { name: 'Expected value', formula: '$E[X] = \\mu$', note: 'the location parameter is the mean',
        sub: 'The center of the bell, derived in [the expected value section](!#7).' },
      { name: 'Variance', formula: '$\\mathrm{Var}(X) = \\sigma^2$; standard deviation $\\sigma$', note: 'the scale parameter gives the standard deviation directly',
        sub: 'How wide the bell is, worked out in [variance and standard deviation](!#8).' },
      { name: 'Mode and median', formula: '$\\text{Mode} = \\text{Median} = \\mu$', note: 'perfect symmetry makes the mean, the median and the mode coincide',
        sub: 'The peak and the middle of the bell both sit at the mean, as [mode and median](!#9) shows.' },
      { name: 'Standardization', formula: '$\\displaystyle Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$', note: 'the basis of z-scores, probability tables and hypothesis testing',
        sub: 'Any normal variable turns into the standard normal, as [special cases](!#14) shows.' },
      { name: '68-95-99.7 rule', formula: '$\\approx 68\\%$ within $\\mu \\pm \\sigma$; $\\approx 95\\%$ within $\\mu \\pm 2\\sigma$; $\\approx 99.7\\%$ within $\\mu \\pm 3\\sigma$', note: 'a quick estimate without computing the CDF',
        sub: 'How much of the bell lies within one, two and three standard deviations, from [variance and standard deviation](!#8).' },
      { name: 'Closure and the CLT', formula: 'independent normals sum to a normal: $\\displaystyle \\sum_{i=1}^n a_i X_i \\sim N\\left(\\sum_{i=1}^n a_i \\mu_i, \\sum_{i=1}^n a_i^2 \\sigma_i^2\\right)$; by the CLT, sample means of any distribution tend to a normal', note: 'why the normal appears in measurement, finance and the sciences',
        sub: 'Sums of normals stay normal and averages of almost anything become normal, as [the properties section](!#15) explains.' },
      { name: 'Canonical example', formula: 'human heights: $\\mu = 170$ cm, $\\sigma = 10$ cm', note: '$\\approx 68\\%$ in $[160, 180]$ cm, $\\approx 95\\%$ in $[150, 190]$ cm',
        sub: 'The heights setting the page works through; [variance and standard deviation](!#8) reads off its ranges.' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the normal mean" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$E[X] = \\mu$' },
    steps: [
      { action: 'Write the expected value', math: '$\\displaystyle E[X] = \\int_{-\\infty}^{\\infty} x \\cdot \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\, dx$', why: 'Each value $x$ weighted by the normal PDF.' },
      { action: 'Substitute $z = \\frac{x-\\mu}{\\sigma}$', math: '$\\displaystyle E[X] = \\int_{-\\infty}^{\\infty} (\\mu + \\sigma z) \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$', why: 'Then $x = \\mu + \\sigma z$ and $dx = \\sigma \\, dz$.' },
      { action: 'Split the integral', math: '$\\displaystyle E[X] = \\mu \\int_{-\\infty}^{\\infty} \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz + \\sigma \\int_{-\\infty}^{\\infty} z \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$' },
      { action: 'Evaluate both integrals', math: '$E[X] = \\mu \\cdot 1 + \\sigma \\cdot 0 = \\mu$', why: 'The first integral equals 1, the total probability of the standard normal. The second equals 0 by symmetry: an odd function integrated over a symmetric interval.' },
    ],
    conclusion: { text: '$E[X] = \\mu$' },
  };

  // ProofSteps 2026-11-08: "Deriving the normal variance" (stepper), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\mathrm{Var}(X) = \\sigma^2$' },
    steps: [
      { action: 'Write the variance', math: '$\\displaystyle \\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (x - \\mu)^2 \\cdot \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}} \\, dx$', why: 'With $\\mu = E[X]$ from the expected value section.' },
      { action: 'Substitute $z = \\frac{x-\\mu}{\\sigma}$', math: '$\\displaystyle \\mathrm{Var}(X) = \\int_{-\\infty}^{\\infty} (\\sigma z)^2 \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$', why: 'Then $(x-\\mu) = \\sigma z$ and $dx = \\sigma \\, dz$.' },
      { action: 'Take out $\\sigma^2$', math: '$\\displaystyle = \\sigma^2 \\int_{-\\infty}^{\\infty} z^2 \\cdot \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}} \\, dz$' },
      { action: 'Evaluate the integral', math: '$\\mathrm{Var}(X) = \\sigma^2 \\cdot 1 = \\sigma^2$', why: 'The integral equals 1: it is the variance of the standard normal distribution.' },
    ],
    conclusion: { text: '$\\mathrm{Var}(X) = \\sigma^2$' },
  };

  // SpecialCases 2026-11-09: "Special values of the parameters" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$' },
    cases: [
      { when: '$\\mu = 0,\\ \\sigma = 1$', tag: 'standard normal', rule: '$f(z) = \\frac{1}{\\sqrt{2\\pi}} e^{-\\frac{z^2}{2}}$', examples: '$Z \\sim N(0, 1)$',
        why: 'Any normal random variable can be standardized to this case.',
        more: 'The standardization is $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$. This transformation is the foundation for z-scores, hypothesis testing, and normal probability tables.' },
      { when: '$\\sigma \\to 0$', tag: 'degenerate', tone: 'warn', rule: '$\\lim_{\\sigma \\to 0} N(\\mu, \\sigma^2) = \\delta_{\\mu}$', examples: 'a point mass at $\\mu$',
        why: 'All probability concentrates at a single value.',
        more: 'The distribution becomes deterministic. This represents the limiting case of no variability.' },
      { when: '$\\sigma \\to \\infty$', tag: 'spreads out', rule: 'The density becomes flatter and approaches zero everywhere',
        why: 'The distribution spreads out indefinitely.',
        more: 'It never becomes truly uniform over the real line: total probability remains 1.' },
    ],
  };

   return {
      props:{
        pageFactData,
        pageTheorems,
    specialCasesData,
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
        title: "Normal Distribution: Bell Curve, PDF & Z-Scores | Learn Math Class",
        description: "Learn the normal (Gaussian) distribution, the bell curve central to statistics. Understand PDF, CDF, z-scores, the 68-95-99.7 rule, and real-world applications.",
        keywords: keyWords.join(", "),
        url: "/probability/distributions/continuous/normal",
        name: "Normal Distribution"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }
const FACT_COMPONENTS = {}

export default function NormalDistributionPage({ pageFactData, pageTheorems,  specialCasesData, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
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

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Many quantities are the sum of lots of small, independent pushes up and down.`,
        content: [
          `The probabilistic experiment underlying the normal distribution arises when an outcome is shaped by many small, independent influences, none of which dominates the result. Each influence nudges the outcome slightly upward or downward, and the final value reflects the combined effect of all these contributions.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Ten coin flips, each a nudge of one step: the total piles up in the middle and thins out toward the ends.`,
        content: [
          `Count the heads in 10 fair flips. Each count can happen in many ways or few, and the probabilities follow the number of ways.`,
          ciTable('headsTable'),
        ],
        visual: ciSvg('bell'),
      },
      {
        id: 'forcing',
        lead: `That shape is forced: extremes need every nudge to agree, the middle can be reached in hundreds of ways.`,
        content: [
          `Ten heads needs all ten flips to land the same way — one sequence out of 1,024. Five heads can be reached by 252 different sequences. Add more and smaller influences and the dots fill in a smooth, symmetric bell.`,
          `This experiment is not defined by repetition of identical trials, but by aggregation. The core assumption is that deviations occur naturally in both directions, are roughly symmetric, and tend to cancel out when added together. Extreme outcomes are possible, but increasingly unlikely because they require many influences to align in the same direction.`,
          `The normal distribution emerges as a consequence of stability: when numerous independent factors interact, the resulting variability concentrates around a central value. The spread reflects how strong those individual influences are, while the center reflects their average balance point.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The normal distribution with mean $\\mu$ and standard deviation $\\sigma$ is the continuous distribution with the bell-shaped density $f(x) = \\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\, e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$, written $X \\sim N(\\mu, \\sigma^2)$.`,
        footer: `So the heads count in 10 flips is close to $N(5, 2.5)$: the curve in the picture is that density.`,
      },
      {
        id: 'kind',
        lead: `It is a continuous, symmetric distribution set by two numbers: where the centre is and how wide the bell is.`,
        content: [
          `This experiment explains why many natural and measurement-based quantities cluster around a typical value with gradual falloff on both sides.`,
          sectionsContent.obj1.example,
          sectionsContent.links.examples,
        ],
      },
      {
        id: 'caveat',
        lead: `What generalizes, and what does not.`,
        content: `The coin was particular; the bell is not — sums of many small independent effects of almost any kind end up close to normal. But quantities driven by one large factor, or that cannot go below zero and have long right tails, such as incomes or waiting times, are not normal. The [probability density function](!/probability/distributions/continuous/normal#5) section studies the curve itself.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the parameters, the density and CDF, the mean, variance, mode and median, and the 68–95 rule.`,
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
            current={'/probability/distributions/continuous/normal'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
           <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
                      {processContent(sectionsContent.obj3.content,)}
                  </div>,
                  <div key={'unit-muSigma'} dangerouslySetInnerHTML={{ __html: demoUnits.muSigma }} />,
          `Doubling σ halves the peak height: the total area under every normal curve is 1.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
           <div key={'pdf-normal'} style={{transform:'scale(0.8)'}}>
            <NormalDistribution/>
                   
                    </div>,
                  <div key={'unit-u_5_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_0 }} />,
          `Its cumulative form has no closed formula, as the next section explains.`,
          <DiagramFrame
            key={'four-sides-normal-pdf-intuition'}
            id="normal-pdf-intuition"
            title="Intuition Behind the Formula"
            source="/probability/distributions/continuous/normal"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_normalDensity} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'cdf-normal'} style={{transform:'scale(0.8)'}}>
            <NormalDistributionCDF/>
                   
                    </div>,
                  <div key={'unit-u_6_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_6_1 }} />,
          `The mean and variance can nevertheless be computed exactly.`,
          `@academic[punchline:A single table of $\\Phi$ answers every normal question: subtract the mean, divide by the standard deviation, then look up.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a normal probability](!/probability/distributions/methods/normal-probability) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-normal-mean'} id="normal-mean" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-normal-mean-steps'}
            id="normal-mean-steps"
            title="Deriving the normal mean"
            source="/probability/distributions/continuous/normal"
            related={false}
            before={"The substitution argument one step at a time. Use Next and Back to move through it."}
            after={"The substitution $z = \\frac{x-\\mu}{\\sigma}$ moves the integral to the standard normal, where one part is the total probability and the other vanishes by symmetry."}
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
          <Theorem key={'thm-normal-variance'} id="normal-variance" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule3,
          <DiagramFrame
            key={'proof-steps-normal-variance-steps'}
            id="normal-variance-steps"
            title="Deriving the normal variance"
            source="/probability/distributions/continuous/normal"
            related={false}
            before={"The substitution argument for the variance one step at a time. Use Next and Back to move through it."}
            after={"After the substitution, $\\sigma^2$ comes out in front and the integral left over is the variance of the standard normal, which is $1$."}
          >
            <ProofSteps data={proofStepsData2} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj8.afterProof,
                  <div key={'unit-sigmaBands'} dangerouslySetInnerHTML={{ __html: demoUnits.sigmaBands }} />,
          `Out to three standard deviations, 140 to 200 cm, the share rises to about 99.7%.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a normal percentile](!/probability/distributions/methods/normal-percentiles) →@`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <Theorem key={'thm-central-limit-theorem'} id="central-limit-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj12.contentAfterRule1,
          <DiagramFrame
            key={'four-sides-normal-common-applications'}
            id="normal-common-applications"
            title="Common Applications"
            source="/probability/distributions/continuous/normal"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_normalUses} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'normal-calc'}>
          <NormalDistributionCalculator/>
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
          <Theorem key={'thm-normal-standardization'} id="normal-standardization" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj14.contentAfterRule4,
          <DiagramFrame
            key={'special-cases-normal-parameter-special-cases'}
            id="normal-parameter-special-cases"
            title="Special values of the parameters"
            source="/probability/distributions/continuous/normal"
            related={false}
            before={"One row per special choice of $\\mu$ and $\\sigma$. Click a row for more on what happens there."}
            after={"The standard case fixes both parameters; the two limits move only $\\sigma$, from a point mass at $\\mu$ to an ever flatter curve."}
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
          <Theorem key={'thm-sum-of-independent-normals'} id="sum-of-independent-normals" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj15.contentAfterRule5,
        ]
    },
    {
        id:'16',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <Theorem key={'thm-normal-approximation-binomial'} id="normal-approximation-binomial" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj16.contentAfterRule6,
          <DiagramFrame
            key={'concept-map-normal-related-distributions'}
            id="normal-related-distributions"
            title="Related Distributions"
            source="/probability/distributions/continuous/normal"
            related={false}
          >
            <ConceptMap data={cm_normalRelated} variant="graph" />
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
            id="normal-distribution-formula-summary"
            title="Normal distribution at a glance"
            source="/probability/distributions/continuous/normal"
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
        link:'',
        content:[
          sectionsContent.obj18.content,
          <DiagramFrame
            key={'obj18-mistakes'}
            id="normal-distribution-pitfalls"
            title="Common pitfalls with the normal distribution"
            source="/probability/distributions/continuous/normal"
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
        title:`Normal Distribution FAQ`,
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Normal Distribution</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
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
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   </>
  )
}