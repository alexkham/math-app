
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

//   const keyWords=[
//     'median in probability',
//     'median definition',
//     'median vs mean vs mode',
//     'discrete distribution median',
//     'continuous distribution median',
//     '50th percentile',
//     'median calculation',
//     'cumulative distribution median',
//     'median properties',
//     'robust statistics',
//     'central tendency measures',
//     'median formula',
//     'quartiles and median'
//   ]

// const centralTendencyComparisonData = {
//   tableTitle: 'Comparing Median, Mean, and Mode',
//   rows: [
//     {
//       feature: 'Definition',
//       median: 'Value at 50th percentile',
//       mean: 'Probability-weighted average',
//       mode: 'Value with highest probability'
//     },
//     {
//       feature: 'Calculation',
//       median: 'Find cumulative 0.5 point',
//       mean: 'Weight all values',
//       mode: 'Find maximum'
//     },
//     {
//       feature: 'Uniqueness',
//       median: 'Single value (continuous)',
//       mean: 'Single value',
//       mode: 'Can have multiple'
//     },
//     {
//       feature: 'Outlier impact',
//       median: 'None',
//       mean: 'Strong',
//       mode: 'None'
//     },
//     {
//       feature: 'Data type',
//       median: 'Numerical only',
//       mean: 'Numerical only',
//       mode: 'Any (including categorical)'
//     },
//     {
//       feature: 'Interpretation',
//       median: 'Middle value',
//       mean: 'Average outcome',
//       mode: 'Most likely value'
//     },
//     {
//       feature: 'Skewness indication',
//       median: 'Between mode and mean',
//       mean: 'Pulled by tail',
//       mode: 'At peak'
//     }
//   ]
// };

// const sectionsContent = {

//   obj0: {
//   title: `Key Terms`,
//   content: `
// - [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(m) = 0.5$ defines the median
// - [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — median defined via PMF sum
// - [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — median defined via PDF integral
// - [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the alternative center measure`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },
//   obj1: {
//   title: `Definition and Concept`,
//   content: `
// The **median** is the value that splits a [probability distribution](!/probability/distributions) exactly in half. It's the point where half the probability lies below and half lies above.

// ## What is the Median?

// For any probability distribution, the median is the 50th percentile—the value $m$ that divides the total probability into two equal parts:

// • **Discrete distributions**: The value $m$ where cumulative probability reaches or exceeds 0.5 from both directions
// • **Continuous distributions**: The unique value $m$ where $P(X \\leq m) = 0.5$

// If you draw [random variables](!/probability/random-variables) from the distribution repeatedly, half will fall below the median and half will fall above it.

// ## Median as a Measure of Central Tendency

// The median is one of three primary measures describing where a distribution centers, alongside the [mean](!/probability/expected-value) and [mode](!/probability/mode).

// Unlike the mean, which balances all values through weighted averaging, the median simply identifies the middle position. It cares only about ranking values, not their magnitudes—making it resistant to extreme observations that would distort the mean.

// ## Why the Median Matters

// The median provides crucial insight into distribution structure:

// • **Where is the center?** The median marks the probability midpoint
// • **How symmetric is the distribution?** Comparing median to mean reveals skewness
// • **Are there outliers?** The median stays stable when extreme values appear

// For income data, housing prices, or any measurement prone to outliers, the median often represents the "typical" value better than the mean does.

// ## Median vs Other Measures

// The median behaves distinctly from mean and mode:

// • **Robustness**: Extreme values beyond the 50% threshold have zero influence
// • **Always unique for continuous distributions**: Unlike the mode, which can be multiple or absent
// • **May differ from mean**: Skewed distributions separate median and mean substantially
// • **Interpretability**: Represents an achievable middle value, not an abstract balance point

// The median complements mean and mode by revealing the distribution's center through probability division rather than probability weighting or probability concentration.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj2: {
//   title: `Median for Discrete Distributions`,
//   content: `
// For [discrete distributions](!/probability/distributions/discrete), the median is the smallest value where cumulative probability reaches or crosses the halfway point.

// ## Definition

// The median of a discrete [random variable](!/probability/random-variables) $X$ is the smallest value $m$ satisfying both conditions:

// $$P(X \\leq m) \\geq 0.5 \\quad \\text{and} \\quad P(X \\geq m) \\geq 0.5$$

// This ensures that at least half the probability lies below (or at) $m$, and at least half lies above (or at) $m$.

// ## Why Two Conditions?

// The discrete nature creates jumps in the [cumulative distribution function](!/probability/cdf). A single value might satisfy one condition but not the other.

// The two-condition definition guarantees the median genuinely divides probability, even when the CDF jumps past 0.5 without landing exactly on it.

// ## How to Find the Median

// Unlike [expected value](!/probability/expected-value), there's no universal formula. Find the median through cumulative probability:

// 1. Calculate the [CDF](!/probability/cdf): $F(k) = P(X \\leq k)$ for each value in the support
// 2. Identify where $F(k)$ first reaches or exceeds 0.5
// 3. Verify both conditions hold at that value
// 4. If multiple consecutive values satisfy both conditions, any of them qualifies as a median

// ## Medians for Common Discrete Distributions

// [Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{a, a+1, \\ldots, b\\}$

// Median: $\\frac{a+b}{2}$ when $a+b$ is even

// When $a+b$ is odd, both $\\frac{a+b-1}{2}$ and $\\frac{a+b+1}{2}$ satisfy the median conditions.

// Example: Uniform on $\\{1,2,3,4,5\\}$ has median $3$

// [Binomial](!/probability/distributions/discrete/binomial) with parameters $n$ and $p$

// Median: No simple closed form. Approximation: median $\\approx np$ for large $n$

// Requires numerical computation or tables for exact values.

// Example: For $n=10, p=0.5$, numerical evaluation gives median $= 5$

// [Geometric](!/probability/distributions/discrete/geometric) with parameter $p$

// Median: $m = \\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\rceil$

// Example: For $p = 0.3$, median $= \\lceil 1.98 \\rceil = 2$

// [Negative Binomial](!/probability/distributions/discrete/negative-binomial) with parameters $r$ and $p$

// Median: No closed form. Must evaluate [CDF](!/probability/cdf) numerically.

// [Hypergeometric](!/probability/distributions/discrete/hypergeometric) with parameters $N, K, n$

// Median: No closed form. Numerical evaluation required.

// [Poisson](!/probability/distributions/discrete/poisson) with parameter $\\lambda$

// Median: Approximation: median $\\approx \\lambda + \\frac{1}{3} - \\frac{0.02}{\\lambda}$ for large $\\lambda$

// For small $\\lambda$, numerical evaluation of the [CDF](!/probability/cdf) is necessary.

// ## Non-Uniqueness

// Discrete distributions can have multiple medians when the CDF jumps from below 0.5 to above 0.5 in a single step, landing on exactly 0.5 at the jump point.

// Example: [Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1, 2, 3, 4\\}$ has CDF values $0.25, 0.5, 0.75, 1.0$. Both $2$ and $3$ satisfy the median conditions. Either value is a valid median.

// ## Visual Identification

// On a cumulative probability plot, the median is where the step function first touches or crosses the horizontal line at 0.5. The discrete jumps make this crossing potentially ambiguous.

// ## Key Properties

// • The median always lies within the support
// • Finding it requires evaluating the CDF, not the [PMF](!/probability/probability-function/pmf) directly
// • Multiple values may qualify as medians in certain cases
// • Unlike the [mode](!/probability/mode), the median depends on cumulative structure, not individual probabilities
// • Changing tail probabilities can shift the median, even if the most probable value stays fixed
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj3: {
//   title: `Median for Continuous Distributions`,
//   content: `
// For [continuous distributions](!/probability/distributions/continuous), the median is the unique value where the [cumulative distribution function](!/probability/cdf) equals exactly 0.5.

// ## Definition

// The median of a continuous [random variable](!/probability/random-variables) $X$ is the value $m$ satisfying:

// $$F(m) = P(X \\leq m) = 0.5$$

// Equivalently, using the [probability density function](!/probability/probability-function/pdf):

// $$\\int_{-\\infty}^{m} f(x)dx = 0.5$$

// This is the point that divides the area under the density curve into two equal halves.

// ## How to Find the Median

// The median can often be found analytically by solving the CDF equation:

// 1. Write the [CDF](!/probability/cdf): $F(x) = P(X \\leq x)$
// 2. Set $F(m) = 0.5$
// 3. Solve for $m$ algebraically
// 4. Use the inverse CDF when it exists: $m = F^{-1}(0.5)$

// When no closed-form inverse exists, numerical methods locate the median through root-finding algorithms.

// ## Medians for Common Continuous Distributions

// [Continuous Uniform](!/probability/distributions/continuous/uniform) on $[a, b]$

// Median: $m = \\frac{a+b}{2}$

// The midpoint of the interval.

// [Normal](!/probability/distributions/continuous/normal) with parameters $\\mu, \\sigma$

// Median: $m = \\mu$

// Symmetry ensures median equals [mean](!/probability/expected-value).

// [Exponential](!/probability/distributions/continuous/exponential) with rate parameter $\\lambda$

// Median: $m = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$

// Derivation: The CDF is $F(x) = 1 - e^{-\\lambda x}$. Setting $F(m) = 0.5$ gives:

// $$1 - e^{-\\lambda m} = 0.5$$

// $$e^{-\\lambda m} = 0.5$$

// $$m = \\frac{\\ln(2)}{\\lambda}$$

// Beta Distribution with parameters $\\alpha, \\beta$

// Median: No general closed form except for special cases

// When $\\alpha = \\beta$, median $= 0.5$ by symmetry

// Numerical methods required for general $\\alpha, \\beta$

// Gamma Distribution with shape $k$ and rate $\\theta$

// Median: No closed form

// For $k=1$, reduces to exponential with median $\\frac{\\ln(2)}{\\theta}$

// Numerical evaluation required for $k > 1$

// Weibull Distribution with shape $k$ and scale $\\lambda$

// Median: $m = \\lambda (\\ln 2)^{1/k}$

// Derived from the [CDF](!/probability/cdf) $F(x) = 1 - e^{-(x/\\lambda)^k}$

// Cauchy Distribution with location $x_0$ and scale $\\gamma$

// Median: $m = x_0$

// The median equals the location parameter. The [mean](!/probability/expected-value) does not exist for this distribution.

// Lognormal Distribution with parameters $\\mu, \\sigma$

// Median: $m = e^\\mu$

// The median of the lognormal equals the exponential of the underlying normal's mean.

// Triangular Distribution on $[a, c, b]$ with mode $c$

// Median depends on the position of mode $c$:

// If $c \\geq \\frac{a+b}{2}$: median $= a + \\sqrt{\\frac{(b-a)(c-a)}{2}}$

// If $c < \\frac{a+b}{2}$: median $= b - \\sqrt{\\frac{(b-a)(b-c)}{2}}$

// ## Uniqueness

// Continuous distributions with strictly increasing CDFs have exactly one median. The smoothness of the CDF eliminates the ambiguity present in discrete cases.

// If the CDF has flat regions (constant over an interval), any value in that interval satisfies the median definition, creating non-uniqueness.

// ## Relationship to Density

// The median need not coincide with the peak of the [PDF](!/probability/probability-function/pdf). Skewed distributions separate the median from the [mode](!/probability/mode).

// The median divides probability mass equally, while the mode identifies maximum density. These are distinct concepts that align only in symmetric distributions.

// ## Visual Identification

// On a density curve, the median is the vertical line that splits the area under the curve into two equal parts. For symmetric distributions, this line passes through the peak. For skewed distributions, the median sits between the [mode](!/probability/mode) and [mean](!/probability/expected-value).

// ## Key Properties

// • Continuous distributions typically have a unique median
// • The median can be found by solving $F(m) = 0.5$ or using $F^{-1}(0.5)$
// • Unlike discrete cases, ties are impossible due to the smooth nature of the CDF
// • The median is always in the interior of the support for distributions with unbounded support
// • For bounded support, the median may approach but typically doesn't reach the boundaries
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj4: {
//   title: `Discrete vs Continuous Median`,
//   content: `
// The median behaves differently for discrete and continuous distributions due to fundamental differences in how probability distributes.

// ## Uniqueness

// [Continuous distributions](!/probability/distributions/continuous): The median is unique. The [CDF](!/probability/cdf) is smooth and crosses 0.5 at exactly one point.

// [Discrete distributions](!/probability/distributions/discrete): Multiple values may satisfy the median conditions when the CDF jumps from below 0.5 to above 0.5 in a single step.

// Example: Discrete uniform on $\\{1, 2, 3, 4\\}$ has both 2 and 3 as valid medians.

// ## Definition Complexity

// Continuous case: Simple condition $F(m) = 0.5$

// Discrete case: Requires both $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$ to handle probability jumps properly

// The two-condition requirement for discrete distributions ensures the median genuinely divides probability despite the CDF's discontinuities.

// ## Computational Methods

// Continuous: Solve $F(m) = 0.5$ analytically or use inverse CDF $F^{-1}(0.5)$

// Discrete: Evaluate the CDF at each support value, find where cumulative probability first reaches 0.5, verify both conditions

// Continuous distributions often have closed-form median expressions. Discrete distributions typically require numerical evaluation or lookup tables.

// ## Median as an Interval

// Discrete: When multiple values satisfy the conditions, the median is technically an interval rather than a single point

// Continuous: Always a single point (except for pathological cases with flat CDF regions)

// In practice, discrete medians are reported as the smallest qualifying value, even when an interval exists.

// ## Visual Differences

// Continuous: The [PDF](!/probability/probability-function/pdf) curve shows the median as the vertical line splitting area equally

// Discrete: The [PMF](!/probability/probability-function/pmf) bar chart requires examining cumulative probabilities to locate the median

// Identifying the median visually is more intuitive for continuous distributions than discrete ones.

// ## Impact on Calculations

// Continuous: Integration yields exact median through $\\int_{-\\infty}^{m} f(x)dx = 0.5$

// Discrete: Summation requires careful handling of boundary cases: $\\sum_{k \\leq m} P(X = k) \\geq 0.5$

// The discrete case demands attention to whether inequalities are strict or non-strict.

// ## Relationship to Other Measures

// Both types: Median can differ from [mean](!/probability/expected-value) and [mode](!/probability/mode) in skewed distributions

// Continuous: The separation is smooth and predictable based on distribution shape

// Discrete: The separation can be irregular due to probability concentration at specific points

// ## Why Continuous is Simpler

// The smoothness of continuous CDFs eliminates ambiguity. Every strictly increasing CDF crosses 0.5 at exactly one location, making median identification straightforward.

// Discrete distributions introduce complexity through jumps, ties, and the possibility of no value landing precisely at the 50% cumulative probability mark.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj5: {
//   title: `Median, Mean, and Mode Compared`,
//   content: `
// Three measures describe where distributions center: median, [mean](!/probability/expected-value), and [mode](!/probability/mode). Each reveals different structural features.

// ## Quick Definitions

// Median: The 50th percentile that divides total probability equally

// [Mean](!/probability/expected-value): Weighted balance point calculated from all values

// [Mode](!/probability/mode): Peak location—where probability or density reaches maximum

// ## Symmetric Distributions

// When distributions mirror themselves around a center point, all three measures collapse to the same value.

// [Normal distribution](!/probability/distributions/continuous/normal): median = mean = mode = $\\mu$

// [Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1,2,3,4,5\\}$: all three equal $3$

// Perfect symmetry forces the probability split, the balance point, and the peak to occupy identical positions.

// ## Skewed Distributions

// Asymmetry separates the three measures in consistent patterns.

// Right skew (tail stretches toward larger values):

// $$\\text{mode} < \\text{median} < \\text{mean}$$

// Extreme large values drag the mean rightward. The median holds closer to the probability bulk. The mode stays fixed at the density peak.

// [Exponential distribution](!/probability/distributions/continuous/exponential): mode = $0$, median = $\\frac{\\ln(2)}{\\lambda}$, mean = $\\frac{1}{\\lambda}$

// Left skew (tail stretches toward smaller values):

// $$\\text{mean} < \\text{median} < \\text{mode}$$

// The ordering reverses—mean pulled left, mode anchored at the right peak.

// ## Comparison Table
//   `,
//   before: ``,
//   after: `

// ## Robustness Differences

// Mean: Vulnerable. One extreme observation can shift it substantially.

// Median: Resistant. Values beyond the 50% threshold have no influence.

// [Mode](!/probability/mode): Immune. Tail behavior irrelevant unless it creates a new peak.

// Income data illustrates this: billionaires inflate the mean drastically while leaving median and mode nearly unchanged.

// ## Selection Criteria

// Choose median for:
// • Skewed distributions
// • Data contaminated by outliers
// • Representing a "central" value that's actually achievable
// • Reporting typical values when extremes distort the mean

// Choose mean for:
// • Symmetric data without extreme values
// • Leveraging mathematical properties (additivity, scaling)
// • Incorporating all observations equally

// Choose mode for:
// • Categorical outcomes (colors, brands, types)
// • Identifying the most frequent occurrence
// • Detecting multiple concentration points

// ## Spatial Relationships

// Symmetric case: All three occupy the same point at distribution center.

// Right-skewed case: Mode sits at the left peak, median slightly right, mean furthest right chasing the tail.

// Left-skewed case: Reversed ordering with mean leftmost, mode rightmost.

// The median always falls between the mode and mean in skewed distributions, acting as a compromise measure that balances probability division against probability concentration.
//   `,
//   link: '',
// },

//   obj6: {
//   title: `Properties of the Median`,
//   content: `
// The median exhibits specific mathematical behaviors that distinguish it from other central tendency measures.

// ## Minimizes Absolute Deviation

// The median minimizes the [expected value](!/probability/expected-value) of absolute deviation:

// $$\\text{median}(X) = \\arg\\min_m E[|X - m|]$$

// Among all possible values $m$, the median produces the smallest average absolute distance from $X$. This contrasts with the [mean](!/probability/expected-value), which minimizes squared deviations: $E[(X - \\mu)^2]$.

// ## Transformation Under Linear Operations

// For a [random variable](!/probability/random-variables) $X$ with median $m$, consider the transformation $Y = aX + b$ where $a \\neq 0$.

// The median of $Y$ is:

// $$\\text{median}(Y) = a \\cdot \\text{median}(X) + b$$

// Linear transformations shift and scale the median predictably. Multiply by $a$, add $b$—the middle point moves accordingly.

// Example: If $X$ has median $4$, then $Y = 3X - 2$ has median $3(4) - 2 = 10$.

// ## Invariance Under Monotonic Transformations

// For strictly monotonic functions $g$ (always increasing or always decreasing):

// $$\\text{median}(g(X)) = g(\\text{median}(X))$$

// If $g$ is strictly increasing, it preserves the ordering of values, so the 50th percentile stays at the same relative position.

// Example: If $X$ has median $5$, then $Y = X^2$ has median $25$ (assuming $X > 0$).

// This property holds for the median and [mode](!/probability/mode) but fails for the [mean](!/probability/expected-value).

// ## Robustness to Outliers

// The median completely ignores values beyond the 50th percentile threshold. Extreme observations in either tail have zero impact on the median as long as they don't cross the middle rank.

// Change every value above the median by any amount—the median stays fixed as long as the cumulative probability structure at the 50th percentile remains unchanged.

// This makes the median ideal for data with contamination or measurement errors in the tails.

// ## Uniqueness for Continuous Distributions

// [Continuous distributions](!/probability/distributions/continuous) with strictly increasing [CDFs](!/probability/cdf) have exactly one median. The smoothness eliminates ambiguity.

// [Discrete distributions](!/probability/distributions/discrete) may have multiple medians when the CDF jumps across 0.5.

// ## Relationship to Symmetry

// For symmetric distributions centered at $c$:

// $$\\text{median}(X) = c = \\text{mean}(X)$$

// Symmetry forces the 50th percentile and the balance point to coincide at the center of symmetry.

// Skewed distributions separate median from [mean](!/probability/expected-value), with the median positioned between the [mode](!/probability/mode) and mean.

// ## Independence from Distribution Spread

// The median reveals nothing about [variance](!/probability/variance) or spread. Two distributions can share the same median while having vastly different variability.

// Example: [Normal distributions](!/probability/distributions/continuous/normal) $N(0, 1)$ and $N(0, 100)$ both have median $0$, yet spread differs by a factor of 100.

// The median operates independently of scale—it tracks the probability midpoint, not dispersion.

// ## No Additivity

// Unlike the [mean](!/probability/expected-value), medians don't add:

// $$\\text{median}(X + Y) \\neq \\text{median}(X) + \\text{median}(Y)$$

// Even for independent $X$ and $Y$, the 50th percentile of the sum doesn't generally equal the sum of individual 50th percentiles.

// This limits the median's usefulness in probability calculations involving sums or combinations.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj7: {
//   title: `How to Find the Median`,
//   content: `
// The method for finding the median depends on whether the distribution is discrete or continuous.

// ## For Discrete Distributions

// **Step 1: Calculate the CDF**

// Compute cumulative probabilities $F(k) = P(X \\leq k)$ for each value in the support using the [probability mass function](!/probability/probability-function/pmf).

// **Step 2: Find where CDF reaches 0.5**

// Identify the smallest value $k$ where $F(k) \\geq 0.5$.

// **Step 3: Verify both conditions**

// Check that both $P(X \\leq k) \\geq 0.5$ and $P(X \\geq k) \\geq 0.5$ hold.

// **Step 4: Handle non-uniqueness**

// If multiple consecutive values satisfy both conditions, any of them qualifies as a median. Report the smallest value or acknowledge the interval.

// **Example**: [Binomial](!/probability/distributions/discrete/binomial) with $n = 10, p = 0.5$

// Compute CDF values for $k = 0, 1, 2, \\ldots, 10$. The CDF reaches $F(5) = 0.623 \\geq 0.5$, and $P(X \\geq 5) = 0.623 \\geq 0.5$.

// Median = $5$.

// **Shortcut for known distributions**: Many standard distributions have analytical approximations or tables:
// • [Geometric](!/probability/distributions/discrete/geometric): median = $\\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\rceil$
// • [Poisson](!/probability/distributions/discrete/poisson): median $\\approx \\lambda$ for large $\\lambda$

// ## For Continuous Distributions

// **Step 1: Write the CDF**

// Start with the [cumulative distribution function](!/probability/cdf) $F(x) = P(X \\leq x)$.

// **Step 2: Set equation to 0.5**

// Solve $F(m) = 0.5$ for $m$.

// **Step 3: Solve algebraically**

// Use inverse CDF when it exists: $m = F^{-1}(0.5)$.

// Rearrange the equation to isolate $m$ and solve directly.

// **Step 4: Apply numerical methods if needed**

// When no closed form exists, use root-finding algorithms:
// • Bisection method
// • Newton-Raphson method
// • Built-in quantile functions in statistical software

// **Example**: [Exponential distribution](!/probability/distributions/continuous/exponential) with rate $\\lambda$

// The CDF is $F(x) = 1 - e^{-\\lambda x}$.

// Setting $F(m) = 0.5$:

// $$1 - e^{-\\lambda m} = 0.5$$

// $$e^{-\\lambda m} = 0.5$$

// $$-\\lambda m = \\ln(0.5)$$

// $$m = \\frac{-\\ln(0.5)}{\\lambda} = \\frac{\\ln(2)}{\\lambda}$$

// Median = $\\frac{\\ln(2)}{\\lambda}$.

// **Example**: [Normal distribution](!/probability/distributions/continuous/normal) with parameters $\\mu, \\sigma$

// By symmetry, the median equals the [mean](!/probability/expected-value):

// Median = $\\mu$.

// No calculation needed for symmetric distributions.

// ## Using Statistical Software

// Modern software provides built-in median functions.

// These functions implement the inverse CDF method automatically.

// ## From Sample Data

// When working with observed data rather than theoretical distributions:

// **Step 1: Sort the data**

// Arrange values in ascending order: $x_1 \\leq x_2 \\leq \\cdots \\leq x_n$.

// **Step 2: Find the middle**

// For odd sample size $n$: median = $x_{(n+1)/2}$

// For even sample size $n$: median = $\\frac{x_{n/2} + x_{n/2+1}}{2}$

// **Example**: Data $\\{3, 7, 1, 9, 5\\}$

// Sorted: $\\{1, 3, 5, 7, 9\\}$

// Median = $5$ (middle value).

// **Example**: Data $\\{3, 7, 1, 9\\}$

// Sorted: $\\{1, 3, 7, 9\\}$

// Median = $\\frac{3 + 7}{2} = 5$.

// ## Visual Methods

// For quick estimation:

// Discrete: Examine the cumulative probability plot, find where steps cross 0.5

// Continuous: Locate the area split point on the [PDF](!/probability/probability-function/pdf) curve where left area equals right area

// Visual methods provide intuition but lack precision for formal analysis.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },
  
//   obj8: {
//   title: `Median as the 50th Percentile`,
//   content: `
// The median is the 50th percentile of a distribution—the value below which 50% of the probability lies.

// ## Percentiles and Quantiles

// A percentile divides a distribution at a specific cumulative probability. The $p$-th percentile is the value $x_p$ where:

// $$P(X \\leq x_p) = \\frac{p}{100}$$

// The median is the special case where $p = 50$:

// $$P(X \\leq m) = 0.5$$

// Quantiles use fractional notation instead of percentages. The 0.5-quantile equals the 50th percentile equals the median.

// ## Relationship to Quartiles

// Quartiles divide the distribution into four equal parts:

// • First quartile $Q_1$ (25th percentile): $P(X \\leq Q_1) = 0.25$
// • Second quartile $Q_2$ (50th percentile): $P(X \\leq Q_2) = 0.5$ — this is the median
// • Third quartile $Q_3$ (75th percentile): $P(X \\leq Q_3) = 0.75$

// The median sits at the center of the quartile structure, with equal probability mass on each side.

// ## Five-Number Summary

// The median anchors the five-number summary used in descriptive statistics:

// $$\\text{Minimum, } Q_1, \\text{ Median, } Q_3, \\text{ Maximum}$$

// This summary captures distribution shape through five key positions. Box plots visualize this summary, displaying the median as the central line inside the box.

// ## Interquartile Range

// The interquartile range (IQR) measures spread using quartiles:

// $$\\text{IQR} = Q_3 - Q_1$$

// This range contains the middle 50% of the distribution, centered at the median. The IQR provides a robust measure of spread that ignores extreme values, complementing the median's role as a robust measure of center.

// ## General Percentile Formula

// For continuous distributions, the $p$-th percentile solves:

// $$F(x_p) = p$$

// Using the inverse [CDF](!/probability/cdf):

// $$x_p = F^{-1}(p)$$

// The median is $F^{-1}(0.5)$.

// For discrete distributions, the $p$-th percentile is the smallest value $x$ where:

// $$P(X \\leq x) \\geq p$$

// ## Extension to Other Percentiles

// Beyond quartiles, distributions can be divided into:

// • Deciles: 10th, 20th, ..., 90th percentiles (divide into 10 parts)
// • Percentiles: 1st through 99th percentiles (divide into 100 parts)
// • Any quantile: solve $F(x) = q$ for any $0 < q < 1$

// The median generalizes to arbitrary probability splits. Just as the median splits at 0.5, other percentiles split at different thresholds.

// ## Why the 50th Percentile Matters

// The 50th percentile is unique among percentiles:

// • Divides probability exactly in half
// • Minimizes absolute deviation $E[|X - m|]$
// • Robust to extreme values in either tail
// • Natural midpoint for symmetric distributions

// Other percentiles describe spread or tail behavior, but the median describes central location through probability balance.

// ## Computing Other Percentiles

// The same methods used to find the median apply to any percentile:

// Continuous: Solve $F(x_p) = p$ or use $x_p = F^{-1}(p)$

// Discrete: Find smallest $x$ where $P(X \\leq x) \\geq p$

// Statistical software provides quantile functions: qnorm(p) in R, ppf(p) in Python's scipy.stats.

// ## Median vs Mean in Percentile Context

// The [mean](!/probability/expected-value) is not a percentile—it's a weighted average, not a cumulative probability threshold.

// The median answers "what value splits the distribution?" The mean answers "what is the balance point?" These are fundamentally different questions that happen to coincide for symmetric distributions.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj9: {
//     title: `Median in Practice`,
//     content: ``,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Median for Common Distributions`,
//     content: ``,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//   title: `Special Cases and Edge Cases`,
//   content: `
// Certain distributions exhibit unusual median behavior that deviates from standard patterns.

// ## Distributions Where Median Equals Mean

// Symmetric distributions have medians at their center of symmetry, which coincides with the [mean](!/probability/expected-value).

// [Normal](!/probability/distributions/continuous/normal): median = mean = $\\mu$

// [Uniform distributions](!/probability/distributions/continuous/uniform): median = mean = $\\frac{a+b}{2}$

// Any distribution with mirror symmetry around a point $c$ has median = mean = $c$.

// ## Distributions Where Median Differs Substantially from Mean

// Skewed distributions separate median and [mean](!/probability/expected-value) significantly.

// [Exponential](!/probability/distributions/continuous/exponential): median = $\\frac{\\ln(2)}{\\lambda} \\approx 0.693/\\lambda$, mean = $\\frac{1}{\\lambda}$

// The gap is approximately $0.307/\\lambda$. For $\\lambda = 1$, median $\\approx 0.693$ while mean $= 1$.

// Lognormal: Highly right-skewed with median $< $ mean. The median is $e^\\mu$ while the mean is $e^{\\mu + \\sigma^2/2}$, which can be orders of magnitude larger.

// ## Non-Unique Medians in Discrete Distributions

// [Discrete Uniform](!/probability/distributions/discrete/uniform) on even number of values has two medians.

// Example: Uniform on $\\{1,2,3,4\\}$ has medians at both $2$ and $3$ since the [CDF](!/probability/cdf) equals exactly $0.5$ at $2$.

// [Binomial](!/probability/distributions/discrete/binomial) can have two medians when the CDF jumps from below $0.5$ to above $0.5$ while passing through exactly $0.5$.

// ## Distributions with No Mean but Well-Defined Median

// Cauchy Distribution: The median equals the location parameter $x_0$, but the [mean](!/probability/expected-value) does not exist due to heavy tails.

// The median provides a measure of central tendency when the mean fails.

// Student's t-distribution with $\\nu = 1$ (Cauchy): median = $0$, mean undefined.

// ## Median at Distribution Boundaries

// Some distributions can have medians at the edge of their support.

// Degenerate distribution at $c$: Every observation equals $c$, so median = $c$ trivially.

// Beta distributions with extreme skew can push the median very close to boundaries $0$ or $1$, though typically not exactly at them unless the distribution degenerates.

// ## Multiple Medians in Continuous Distributions

// Continuous distributions with flat [CDF](!/probability/cdf) regions (constant over an interval) have infinitely many medians.

// If $F(x) = 0.5$ for all $x \\in [a,b]$, then every value in $[a,b]$ qualifies as a median.

// This occurs in pathological constructed distributions, not in standard families.

// ## Median When Support Changes

// Truncated distributions alter the median by restricting the support.

// Truncating the [normal distribution](!/probability/distributions/continuous/normal) to $[0, \\infty)$ shifts the median away from $\\mu$ toward positive values since negative values are removed.

// The median of the truncated distribution must be recalculated using the new [CDF](!/probability/cdf) on the restricted support.

// ## Mixture Distributions

// Combining distributions can create medians that don't match either component.

// Mixture: $0.5 \\cdot N(0,1) + 0.5 \\cdot N(10,1)$

// The median falls near $5$ (the midpoint between the two [modes](!/probability/mode)), despite neither component having a median near $5$.

// ## Median for Discrete Distributions with Gaps

// Distributions with gaps in the support (missing values) require careful [CDF](!/probability/cdf) evaluation.

// Example: Support $\\{1, 2, 5, 6\\}$ with equal probabilities. The CDF jumps from $0.5$ at $k=2$ to $0.75$ at $k=5$. The median is $2$ since it's the smallest value where $F(k) \\geq 0.5$.

// ## When Median Analysis Fails

// For distributions with no clear cumulative structure or undefined [CDFs](!/probability/cdf), the median concept becomes meaningless.

// Empirical data with heavy discretization or rounding may show artificial median values that don't reflect the underlying continuous distribution.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj12: {
//   title: `Notation`,
//   content: `
// The median has several standard notations used across probability and statistics literature.

// ## Common Notations

// The most widely used notation is:

// $$\\text{median}(X)$$

// This explicitly labels the measure being computed.

// Alternative notations include:

// $$\\text{Med}(X)$$

// A compact abbreviation.

// $$\\tilde{x}$$ or $$\\tilde{\\mu}$$

// The tilde symbol over a variable, commonly used to distinguish median from [mean](!/probability/expected-value) $\\mu$ or sample mean $\\bar{x}$.

// $$Q_2$$

// The median as the second quartile.

// $$m$$

// A simple variable for the median value.

// ## Relationship to Quantile Notation

// The median is mathematically expressed as the 0.5-quantile or 50th percentile:

// $$\\text{median}(X) = F^{-1}(0.5)$$

// where $F^{-1}$ denotes the inverse [cumulative distribution function](!/probability/cdf).

// Alternative quantile notations:

// $$x_{0.5}$$ or $$Q_{0.5}$$

// Both indicate the value at cumulative probability 0.5.

// ## In Statistical Context

// Sample median (from data) vs population median (from distribution) may be distinguished:

// $\\tilde{x}$ or $\\text{median}(\\text{sample})$ for the observed median

// $m$ or $\\text{median}(X)$ for the theoretical population median

// Context usually makes this distinction clear without special notation.

// ## Comparison with Mean Notation

// [Mean](!/probability/expected-value): $\\mu$, $E[X]$, or $\\bar{x}$ (sample mean)

// Median: $\\tilde{x}$, $\\text{Med}(X)$, or $Q_2$

// The tilde distinguishes median from mean in formulas where both appear.

// ## No Universal Standard

// Unlike [variance](!/probability/variance) ($\\sigma^2$ or $\\text{Var}(X)$), the median lacks a single universally adopted symbol. Different sources use different conventions.

// Always define your notation explicitly when writing technical work to avoid confusion.

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj13: {
//   title: `Common Mistakes`,
//   content: `
// Several recurring errors appear when working with the median.

// ## Confusing Median with Mean

// The two measures are fundamentally different:

// Median = 50th percentile

// [Mean](!/probability/expected-value) = weighted average

// Using "median" when you mean "average" is incorrect. The median identifies the middle value by probability rank, not the balance point of all values.

// ## Assuming Median Always Equals Mean

// The median equals the [mean](!/probability/expected-value) only for symmetric distributions.

// Skewed distributions separate them substantially. [Exponential distributions](!/probability/distributions/continuous/exponential) have median far below the mean.

// Never assume equality without checking distribution symmetry.

// ## Forgetting the Two-Condition Rule for Discrete Distributions

// [Discrete distributions](!/probability/distributions/discrete) require both $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

// Checking only one condition can give incorrect results when the [CDF](!/probability/cdf) jumps past 0.5.

// Always verify both conditions hold.

// ## Assuming the Median is Always Unique

// [Discrete distributions](!/probability/distributions/discrete) can have multiple medians when the CDF lands exactly on 0.5.

// Example: [Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1,2,3,4\\}$ has both $2$ and $3$ as valid medians.

// Never assume exactly one median without checking the probability structure.

// ## Computing Median from PMF Instead of CDF

// The median requires cumulative probability, not individual probabilities.

// Finding the median from the [PMF](!/probability/probability-function/pmf) directly without accumulation leads to errors.

// Always work with the [CDF](!/probability/cdf) when locating the median.

// ## Thinking Median Must Be in the Dataset

// For continuous distributions, the median is any value satisfying $F(m) = 0.5$, which may not appear in observed data.

// For even-sized samples, the sample median is often the average of two middle values, creating a median not present in the original dataset.

// The median is a calculated position, not necessarily an observed value.

// ## Using Median When Mean is More Appropriate

// The median is ideal for skewed data and outlier resistance, but the [mean](!/probability/expected-value) has superior mathematical properties for symmetric distributions.

// The mean supports algebraic operations (additivity, scaling) that the median lacks.

// Choose based on distribution shape and analysis goals, not by default.

// ## Assuming Median is Always "Central"

// The median marks the 50th percentile, which may not align with intuitive notions of "center."

// For highly skewed distributions, the median sits far from the [mode](!/probability/mode) or the bulk of probability mass.

// The median represents probability division, not necessarily spatial centrality.

// ## Confusing Median with Mode

// Median = probability split point

// [Mode](!/probability/mode) = peak probability

// These are distinct concepts. The [Exponential distribution](!/probability/distributions/continuous/exponential) has mode at $0$ but median at $\\frac{\\ln(2)}{\\lambda}$.

// Never use the terms interchangeably.

// ## Treating Sample Median as Population Median

// The median observed in finite data may not reflect the true population median, especially with small samples.

// Sampling variability affects median estimation. Confidence intervals help quantify uncertainty.

// Large samples and clear distribution structure increase reliability.

// ## Ignoring Median for Ordinal or Ranked Data

// When data is naturally ranked but not numerically meaningful (like satisfaction ratings), the median often provides more interpretable results than the [mean](!/probability/expected-value).

// Calculating a mean of $\\{$poor, fair, good, excellent$\\}$ coded as $\\{1,2,3,4\\}$ assumes equal spacing that may not exist. The median respects the ordering without assuming equal intervals.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj14: {
//   title: `Related Concepts`,
//   content: `
// The median connects to numerous other probability and statistics concepts.

// ## Other Measures of Central Tendency

// [Mean (Expected Value)](!/probability/expected-value): The probability-weighted average of all values. Balances the distribution.

// [Mode](!/probability/mode): The value with maximum probability or density. Identifies the peak.

// These three measures work together to characterize where distributions center and how they're shaped.

// ## Measures of Dispersion

// [Variance](!/probability/variance): Quantifies spread around the mean. High variance means values scatter widely.

// Interquartile Range (IQR): Measures spread using quartiles: $Q_3 - Q_1$. Robust to outliers like the median.

// The median reveals the center while dispersion measures reveal spread. Both are needed for complete distribution description.

// ## Percentiles and Quantiles

// The median is the 50th percentile or 0.5-quantile. It generalizes to other probability thresholds:

// Quartiles: $Q_1$ (25th), $Q_2$ (median), $Q_3$ (75th)

// Deciles: 10th, 20th, ..., 90th percentiles

// Any quantile $q$: solves $F(x) = q$

// Percentiles divide probability by cumulative area; the median is the special case at 0.5.

// ## Cumulative Distribution Function

// [CDF](!/probability/cdf): The median solves $F(m) = 0.5$.

// The inverse CDF $F^{-1}$ maps probabilities to values: $m = F^{-1}(0.5)$.

// Understanding the CDF is essential for finding medians.

// ## Probability Functions

// [Probability Mass Function (PMF)](!/probability/probability-function/pmf): For discrete distributions, accumulating the PMF gives the CDF needed to find the median.

// [Probability Density Function (PDF)](!/probability/probability-function/pdf): For continuous distributions, integrating the PDF to 0.5 locates the median.

// The median depends on cumulative structure, not pointwise probabilities or densities directly.

// ## Skewness

// Skewness measures asymmetry. The relative positions of median, [mean](!/probability/expected-value), and [mode](!/probability/mode) directly indicate skewness direction:

// Right skew: mode $< $ median $< $ mean

// Left skew: mean $< $ median $< $ mode

// Symmetric: mode = median = mean

// ## Specific Distribution Families

// [Discrete Distributions](!/probability/distributions/discrete): Binomial, Geometric, Poisson, and others each have characteristic median behaviors.

// [Continuous Distributions](!/probability/distributions/continuous): Normal, Exponential, Beta, and others show diverse median patterns.

// Understanding distribution-specific medians helps identify which model fits observed data.

// ## Robustness

// The median is a robust statistic—resistant to outliers and extreme values.

// Median Absolute Deviation (MAD): A robust measure of spread based on the median: $\\text{MAD} = \\text{median}(|X - \\text{median}(X)|)$.

// Robust methods use the median as a foundational concept for estimation in contaminated data.

// ## Order Statistics

// In a sample of size $n$, the median is the middle order statistic.

// For odd $n$: median is the $\\frac{n+1}{2}$-th smallest value

// For even $n$: median is the average of the $\\frac{n}{2}$-th and $\\frac{n}{2}+1$-th smallest values

// Order statistics formalize ranking and selection procedures.

// ## Optimization

// The median minimizes absolute deviation: $E[|X - m|]$ is minimized at the median.

// The [mean](!/probability/expected-value) minimizes squared deviation: $E[(X - \\mu)^2]$ is minimized at the mean.

// These optimization properties distinguish the two measures fundamentally.
//   `,
//   before: ``,
//   after: ``,
//   link: '',
// },

//   obj15: {
//     title: ``,
//     content: ``,
//     before: ``,
//     after: ``,
//     link: '',
//   }
// }

//   const introContent = {
//   id: "intro",
//   title: "The Central Value by Position",
//   content: `
// Not all measures of central tendency are based on averaging. Some describe position rather than magnitude.

// This page introduces the median as the value that divides a distribution into two equally weighted halves. It focuses on how the median is defined through ordering and cumulative probability, and why it remains stable even when extreme values distort other measures of center.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the median in probability?",
//     answer: "The median is the 50th percentile of a distribution—the value that divides total probability exactly in half. For continuous distributions, it's where the CDF equals 0.5. For discrete distributions, it's the smallest value satisfying both P(X ≤ m) ≥ 0.5 and P(X ≥ m) ≥ 0.5."
//   },
//   obj2: {
//     question: "How is median different from mean?",
//     answer: "The median identifies the middle value by probability rank (50th percentile), while the mean is the probability-weighted average of all values. The median is robust to outliers since extreme values beyond the 50% threshold have no effect, whereas the mean can be heavily influenced by extremes."
//   },
//   obj3: {
//     question: "How do you find the median of a distribution?",
//     answer: "For continuous distributions, solve F(m) = 0.5 where F is the CDF, or use the inverse CDF: m = F⁻¹(0.5). For discrete distributions, calculate the CDF for each value, find where it first reaches or exceeds 0.5, and verify both median conditions hold."
//   },
//   obj4: {
//     question: "Can a distribution have multiple medians?",
//     answer: "Yes, discrete distributions can have multiple medians when the CDF jumps from below 0.5 to above 0.5 in a single step, landing exactly on 0.5. Continuous distributions typically have a unique median unless the CDF has flat regions. For example, discrete uniform on {1,2,3,4} has medians at both 2 and 3."
//   },
//   obj5: {
//     question: "Why is the median important in statistics?",
//     answer: "The median is crucial for understanding skewed distributions and data with outliers. It provides a robust measure of central location that remains stable when extreme values appear, making it ideal for income data, housing prices, and other measurements prone to outliers. It also reveals distribution symmetry through comparison with the mean."
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Median in Probability",
//     "description": "Learn how median divides probability distributions in half. Understand median for discrete and continuous cases, robustness to outliers, and comparison with mean and mode.",
//     "url": "https://www.learnmathclass.com/probability/median",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "High School, College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Median"
//     },
//     "teaches": [
//       "How median divides probability distributions at the 50th percentile",
//       "Finding median in discrete and continuous distributions",
//       "Difference between median, mean, and mode",
//       "Median robustness to outliers and extreme values",
//       "Median properties and transformation behavior",
//       "Relationship between median, quartiles, and percentiles"
//     ],
//     "keywords": keyWords.join(", "),
//     "author": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "publisher": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "datePublished": "2024-01-15",
//     "dateModified": new Date().toISOString()
//   },

//   breadcrumb: {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     "itemListElement": [
//       {
//         "@type": "ListItem",
//         "position": 1,
//         "name": "Home",
//         "item": "https://www.learnmathclass.com"
//       },
//       {
//         "@type": "ListItem",
//         "position": 2,
//         "name": "Probability",
//         "item": "https://www.learnmathclass.com/probability"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Median in Probability",
//         "item": "https://www.learnmathclass.com/probability/median"
//       }
//     ]
//   },

//   faq: {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     "mainEntity": Object.keys(faqQuestions).map(key => ({
//       "@type": "Question",
//       "name": faqQuestions[key].question,
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": faqQuestions[key].answer
//       }
//     }))
//   }
// }


//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          centralTendencyComparisonData,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Median: 50th Percentile of Distributions | Learn Math Class",
//         description: "Learn how median divides probability distributions in half. Understand median for discrete and continuous cases, robustness to outliers, and comparison with mean and mode.",
//         keywords: keyWords.join(", "),
//         url: "/probability/median",
//          name: "Median in Probability"
//       },
        
//        }
//     }
//    }

// export default function MedianPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   centralTendencyComparisonData,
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
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//           sectionsContent.obj2.content,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <div key={'comparison'} style={{width:'80%',margin:'auto'}}>
//            <GenericTable  tableData={centralTendencyComparisonData} theme='lightBlue'
//           cellFontSize={'16px'}
//           headerFontSize={'18px'}/>,
//           </div>,
//           sectionsContent.obj5.after,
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
//         ]
//     },
//     {
//         id:'13',
//         title:sectionsContent.obj13.title,
//         link:sectionsContent.obj13.link,
//         content:[
//           sectionsContent.obj13.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Median</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}/>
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
//    </>
//   )
// }


// tables-optimized: v4 | 2026-05-23 | 6 tables (obj4 comparison, obj6 aggregation, obj10 aggregation, obj11 aggregation, obj13 aggregation, obj15 summary capstone)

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
import continuousCdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/CDF/continuousCdfDiagrams'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probSpreadNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-expectation-spread'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The median splits a probability distribution in half. The page defines the median for discrete and continuous distributions, shows how to find it, compares it with the mean and the mode, explains its robustness to outliers and its role as the 50th percentile, and gives the median of the common distributions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><polygon points="10.0,56 10.0,56.0 10.5,50.2 11.0,45.0 11.5,40.4 12.0,36.3 12.5,32.7 13.0,29.6 13.5,26.9 14.0,24.5 14.5,22.5 15.0,20.8 15.5,19.4 16.0,18.3 16.4,17.3 16.9,16.6 17.4,16.1 17.9,15.8 18.4,15.6 18.9,15.5 19.4,15.6 19.9,15.8 20.4,16.1 20.9,16.5 21.4,16.9 21.9,17.4 22.4,18.0 22.9,18.7 23.4,19.3 23.9,20.0 24.4,20.8 24.9,21.6 24.9,56" fill="#E6F1FB"/><polygon points="24.9,56 24.9,21.6 26.1,23.5 27.2,25.4 28.4,27.4 29.6,29.4 30.8,31.3 31.9,33.1 33.1,34.9 34.3,36.6 35.5,38.2 36.7,39.7 37.8,41.1 39.0,42.4 40.2,43.6 41.4,44.7 42.6,45.8 43.7,46.7 44.9,47.6 46.1,48.4 47.3,49.1 48.4,49.8 49.6,50.4 50.8,50.9 52.0,51.4 53.2,51.9 54.3,52.3 55.5,52.7 56.7,53.0 57.9,53.3 59.0,53.6 60.2,53.8 61.4,54.1 62.6,54.3 63.8,54.5 64.9,54.6 66.1,54.8 67.3,54.9 68.5,55.0 69.6,55.1 70.8,55.2 72.0,55.3 72.0,56" fill="#FDF0D5"/><path d="M10.0 56.0 L10.8 47.2 L11.6 39.8 L12.3 33.8 L13.1 28.9 L13.9 24.9 L14.6 21.8 L15.4 19.5 L16.2 17.8 L17.0 16.6 L17.8 15.9 L18.5 15.6 L19.3 15.6 L20.1 15.9 L20.9 16.4 L21.6 17.1 L22.4 18.0 L23.2 19.0 L24.0 20.1 L24.7 21.3 L25.5 22.5 L26.3 23.8 L27.1 25.1 L27.8 26.4 L28.6 27.7 L29.4 29.0 L30.2 30.3 L30.9 31.5 L31.7 32.7 L32.5 33.9 L33.2 35.1 L34.0 36.2 L34.8 37.3 L35.6 38.3 L36.3 39.3 L37.1 40.2 L37.9 41.2 L38.7 42.0 L39.5 42.8 L40.2 43.6 L41.0 44.4 L41.8 45.1 L42.6 45.8 L43.3 46.4 L44.1 47.0 L44.9 47.6 L45.7 48.1 L46.4 48.6 L47.2 49.1 L48.0 49.5 L48.8 49.9 L49.5 50.3 L50.3 50.7 L51.1 51.1 L51.8 51.4 L52.6 51.7 L53.4 52.0 L54.2 52.3 L54.9 52.5 L55.7 52.7 L56.5 53.0 L57.3 53.2 L58.1 53.4 L58.8 53.6 L59.6 53.7 L60.4 53.9 L61.2 54.0 L61.9 54.2 L62.7 54.3 L63.5 54.4 L64.2 54.5 L65.0 54.6 L65.8 54.7 L66.6 54.8 L67.3 54.9 L68.1 55.0 L68.9 55.1 L69.7 55.1 L70.4 55.2 L71.2 55.2 L72.0 55.3" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="24.88" y1="12" x2="24.88" y2="56" stroke="#854F0B" stroke-width="1.1" stroke-linecap="round"/><text x="22" y="50" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle" font-style="italic">50%</text><text x="46" y="50" font-family="Georgia,serif" font-size="6" fill="#854F0B" text-anchor="middle" font-style="italic">50%</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">the middle value</text></svg>`,
}

const cm_medianRelated = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  hub: {
    center: { name: 'Median', sub: 'the 50th percentile' },
    groups: [
      { name: 'Other measures of central tendency', items: [
        { name: 'Mean (Expected Value)', href: '/probability/expected-value', why: 'the probability-weighted average of all values' },
        { name: 'Mode', href: '/probability/mode', why: 'the value with maximum probability or density' }
      ], say: 'These three measures together show where a distribution centers and how it is shaped.' },
      { name: 'Measures of dispersion', items: [
        { name: 'Variance', href: '/probability/variance', why: 'spread around the mean' },
        { name: 'Interquartile Range (IQR)', why: '$Q_3 - Q_1$, robust to outliers like the median' }
      ], say: 'The median gives the center, dispersion gives the spread.' },
      { name: 'Percentiles and quantiles', items: [
        { name: 'Quartiles', why: '$Q_1$ (25th), $Q_2$ (median), $Q_3$ (75th)' },
        { name: 'Deciles', why: 'the 10th, 20th, ..., 90th percentiles' },
        { name: 'Any quantile $q$', why: 'solves $F(x) = q$' }
      ], say: 'The median is the special case at $0.5$.' },
      { name: 'Cumulative distribution function', items: [
        { name: 'CDF', href: '/probability/cdf', why: 'the median solves $F(m) = 0.5$' },
        { name: 'Inverse CDF', why: '$m = F^{-1}(0.5)$' }
      ] },
      { name: 'Probability functions', items: [
        { name: 'PMF', href: '/probability/probability-function/pmf', why: 'accumulating it gives the CDF needed for the median' },
        { name: 'PDF', href: '/probability/probability-function/pdf', why: 'integrating it to $0.5$ locates the median' }
      ] },
      { name: 'Skewness', items: [
        { name: 'Right skew', why: 'mode $<$ median $<$ mean' },
        { name: 'Left skew', why: 'mean $<$ median $<$ mode' },
        { name: 'Symmetric unimodal', why: 'mode $=$ median $=$ mean' }
      ] },
      { name: 'Distribution families', items: [
        { name: 'Discrete Distributions', href: '/probability/distributions/discrete', why: 'binomial, geometric, Poisson and others' },
        { name: 'Continuous Distributions', href: '/probability/distributions/continuous', why: 'normal, exponential, beta and others' }
      ] },
      { name: 'Robustness', items: [
        { name: 'Robust statistic', why: 'resistant to outliers and extreme values' },
        { name: 'Median Absolute Deviation (MAD)', why: 'a robust measure of spread built on the median' }
      ] },
      { name: 'Order statistics', items: [
        { name: 'Odd $n$', why: 'the $\\frac{n+1}{2}$-th smallest value' },
        { name: 'Even $n$', why: 'the average of the two middle values' }
      ] },
      { name: 'Optimization', items: [
        { name: 'Median', why: 'minimizes absolute deviation $E[|X - m|]$' },
        { name: 'Mean', href: '/probability/expected-value', why: 'minimizes squared deviation $E[(X - \\mu)^2]$' }
      ] }
    ]
  }
};

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Median at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example / note","type":"text"}],"items":[{"id":"r1","name":"What it is","values":{"c1":"the value that splits total probability into two equal halves","c2":"the 50th percentile of the distribution"}},{"id":"r2","name":"[Discrete](!/probability/distributions/discrete) case","values":{"c1":"smallest m with P(X ≤ m) ≥ 0.5 and P(X ≥ m) ≥ 0.5","c2":"may be non-unique when the CDF lands on 0.5"}},{"id":"r3","name":"[Continuous](!/probability/distributions/continuous) case","values":{"c1":"solve F(m) = 0.5, or use m = F⁻¹(0.5)","c2":"exponential: m = ln(2)/λ"}},{"id":"r4","name":"Vs other measures","values":{"c1":"a rank-based center, not a weighted balance point or peak","c2":"right-skewed: [mode](!/probability/mode) < median < [mean](!/probability/expected-value)"}},{"id":"r5","name":"Symmetric vs skewed","values":{"c1":"equals mean and mode under symmetry; sits between them under skew","c2":"normal: median = μ; exponential: median < mean"}},{"id":"r6","name":"Defining property","values":{"c1":"minimizes E[|X − m|]; invariant under monotonic transformations","c2":"median(g(X)) = g(median(X)) for strictly monotonic g"}},{"id":"r7","name":"When it shines","values":{"c1":"skewed data, outlier resistance, ordinal data","c2":"income, housing prices, satisfaction ratings"}},{"id":"r8","name":"When it's weak","values":{"c1":"no additivity; reveals nothing about spread; algebra is awkward","c2":"median(X + Y) ≠ median(X) + median(Y)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj13Table ("Common Mistakes"); converted from the table's own cells.
const fm_obj13Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Why it's wrong","type":"text"},{"id":"c2","name":"Correct view","type":"text"}],"items":[{"id":"r1","name":"Treating median as the average","values":{"c1":"median is a percentile rank, not a weighted sum","c2":"use [mean](!/probability/expected-value) for averages, median for the 50% split"}},{"id":"r2","name":"Assuming median = mean always","values":{"c1":"only true for symmetric distributions","c2":"check symmetry; skew separates them substantially"}},{"id":"r3","name":"Checking only one inequality (discrete)","values":{"c1":"CDF can jump past 0.5 without landing on it","c2":"verify both P(X ≤ m) ≥ 0.5 and P(X ≥ m) ≥ 0.5"}},{"id":"r4","name":"Assuming uniqueness","values":{"c1":"discrete distributions can have multiple medians","c2":"inspect the CDF behavior near 0.5"}},{"id":"r5","name":"Reading median off the [PMF](!/probability/probability-function/pmf) peak","values":{"c1":"median depends on cumulative probability, not individual values","c2":"use the [CDF](!/probability/cdf); the peak is the [mode](!/probability/mode)"}},{"id":"r6","name":"Expecting median to be in the dataset","values":{"c1":"median is a calculated position, not necessarily an observed value","c2":"for even n, sample median averages the two middle values"}},{"id":"r7","name":"Confusing median with [mode](!/probability/mode)","values":{"c1":"median = probability split; mode = peak","c2":"exponential has mode 0 but median ln(2)/λ"}},{"id":"r8","name":"Treating sample median as population median","values":{"c1":"small samples vary substantially","c2":"use confidence intervals; larger samples are more reliable"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Special Cases and Edge Cases"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Edge case","features":[{"id":"c1","name":"When it occurs","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Median = [mean](!/probability/expected-value)","values":{"c1":"distribution is symmetric around a point","c2":"normal: median = mean = μ"}},{"id":"r2","name":"Median ≪ mean","values":{"c1":"strong right skew or heavy right tail","c2":"lognormal: median e$^{μ}$ ≪ mean e$^{μ + σ²/2}$"}},{"id":"r3","name":"Non-unique discrete median","values":{"c1":"CDF lands exactly on 0.5 at a support value","c2":"discrete uniform on {1, 2, 3, 4}: medians at 2 and 3"}},{"id":"r4","name":"Median exists, mean doesn't","values":{"c1":"heavy-tailed distribution with undefined first moment","c2":"Cauchy: median = x₀; mean undefined"}},{"id":"r5","name":"Median shifts under truncation","values":{"c1":"support is restricted, removing probability mass from one side","c2":"normal truncated to [0, ∞): median > μ"}},{"id":"r6","name":"Median far from peaks","values":{"c1":"mixture of well-separated components","c2":"0.5 · N(0, 1) + 0.5 · N(10, 1): median ≈ 5, between the two modes"}},{"id":"r7","name":"Infinitely many medians","values":{"c1":"CDF is flat over an interval at level 0.5","c2":"pathological constructed densities only"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj10Table ("Median for Common Distributions"); converted from the table's own cells.
const fm_obj10Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Distribution","features":[{"id":"c1","name":"Type","type":"text"},{"id":"c2","name":"Median","type":"text"},{"id":"c3","name":"Notes","type":"text"}],"items":[{"id":"r1","name":"[Discrete Uniform](!/probability/distributions/discrete/uniform) on {a, ..., b}","values":{"c1":"discrete","c2":"(a + b)/2 when a + b is even","c3":"two valid medians when a + b is odd"}},{"id":"r2","name":"[Binomial](!/probability/distributions/discrete/binomial)(n, p)","values":{"c1":"discrete","c2":"≈ np (no closed form)","c3":"numerical CDF lookup for exact value"}},{"id":"r3","name":"[Geometric](!/probability/distributions/discrete/geometric)(p)","values":{"c1":"discrete","c2":"⌈−ln(2) / ln(1 − p)⌉","c3":"rare closed form among discrete distributions"}},{"id":"r4","name":"[Negative Binomial](!/probability/distributions/discrete/negative-binomial)(r, p)","values":{"c1":"discrete","c2":"no closed form","c3":"numerical CDF required"}},{"id":"r5","name":"[Hypergeometric](!/probability/distributions/discrete/hypergeometric)(N, K, n)","values":{"c1":"discrete","c2":"no closed form","c3":"numerical evaluation required"}},{"id":"r6","name":"[Poisson](!/probability/distributions/discrete/poisson)(λ)","values":{"c1":"discrete","c2":"≈ λ + 1/3 − 0.02/λ (large λ)","c3":"numerical for small λ"}},{"id":"r7","name":"[Continuous Uniform](!/probability/distributions/continuous/uniform) on [a, b]","values":{"c1":"continuous","c2":"(a + b)/2","c3":"midpoint of the interval; = mean"}},{"id":"r8","name":"[Normal](!/probability/distributions/continuous/normal)(μ, σ)","values":{"c1":"continuous","c2":"μ","c3":"= mean = mode by symmetry"}},{"id":"r9","name":"[Exponential](!/probability/distributions/continuous/exponential)(λ)","values":{"c1":"continuous","c2":"ln(2)/λ ≈ 0.693/λ","c3":"strictly below the mean 1/λ"}},{"id":"r10","name":"Beta(α, β)","values":{"c1":"continuous","c2":"0.5 when α = β; else no closed form","c3":"numerical for general α, β"}},{"id":"r11","name":"Gamma(k, θ)","values":{"c1":"continuous","c2":"ln(2)/θ when k = 1; else numerical","c3":"reduces to exponential at k = 1"}},{"id":"r12","name":"Weibull(k, λ)","values":{"c1":"continuous","c2":"λ (ln 2)$^{1/k}$","c3":"closed form for any shape k"}},{"id":"r13","name":"Cauchy(x₀, γ)","values":{"c1":"continuous","c2":"x₀","c3":"mean does not exist; median still well-defined"}},{"id":"r14","name":"Lognormal(μ, σ)","values":{"c1":"continuous","c2":"e$^{μ}$","c3":"strictly below the mean e$^{μ + σ²/2}$"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Properties of the Median"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Notes / example","type":"text"}],"items":[{"id":"r1","name":"Minimizes absolute deviation","values":{"c1":"median(X) = arg minₘ E[|X − m|]","c2":"mean minimizes squared deviation instead"}},{"id":"r2","name":"Linear transformation","values":{"c1":"median(aX + b) = a · median(X) + b, a ≠ 0","c2":"X has median 4 ⟹ 3X − 2 has median 10"}},{"id":"r3","name":"Monotonic invariance","values":{"c1":"median(g(X)) = g(median(X)) for strictly monotonic g","c2":"fails for the [mean](!/probability/expected-value); holds for [mode](!/probability/mode)"}},{"id":"r4","name":"Robustness to outliers","values":{"c1":"values beyond the 50% threshold have zero impact","c2":"ideal for contaminated data, income, housing"}},{"id":"r5","name":"Uniqueness (continuous)","values":{"c1":"unique when CDF is strictly increasing","c2":"may be an interval if CDF has flat regions"}},{"id":"r6","name":"Symmetric distributions","values":{"c1":"median = mean = center of symmetry","c2":"normal: all three equal μ"}},{"id":"r7","name":"Independent of spread","values":{"c1":"two distributions can share a median yet differ in variance","c2":"N(0, 1) and N(0, 100) both have median 0"}},{"id":"r8","name":"No additivity","values":{"c1":"median(X + Y) ≠ median(X) + median(Y) in general","c2":"limits use in sums; [mean](!/probability/expected-value) is additive"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Discrete vs Continuous Median"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Discrete","type":"text"},{"id":"c2","name":"Continuous","type":"text"}],"items":[{"id":"r1","name":"Defining condition","values":{"c1":"smallest m with P(X ≤ m) ≥ 0.5 and P(X ≥ m) ≥ 0.5","c2":"unique m where F(m) = 0.5"}},{"id":"r2","name":"Uniqueness","values":{"c1":"may be non-unique when CDF jumps past 0.5","c2":"unique when CDF is strictly increasing"}},{"id":"r3","name":"CDF shape","values":{"c1":"step function with jumps at support values","c2":"smooth, continuous curve"}},{"id":"r4","name":"Computation","values":{"c1":"summation: ∑$_{k ≤ m}$ P(X = k) ≥ 0.5","c2":"integration: ∫$_{-∞}$ᵐ f(x) dx = 0.5"}},{"id":"r5","name":"Solving method","values":{"c1":"evaluate CDF at each support value","c2":"solve F(m) = 0.5 or use m = F⁻¹(0.5)"}},{"id":"r6","name":"Closed form availability","values":{"c1":"rare (geometric is a notable exception)","c2":"often available (normal, exponential, Weibull, ...)"}},{"id":"r7","name":"Visual identification","values":{"c1":"step function crosses horizontal line at 0.5","c2":"vertical line splitting density area into equal halves"}},{"id":"r8","name":"Result is","values":{"c1":"a value or sometimes an interval","c2":"always a single point (non-pathological)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the median and mode of a distribution", href: "/probability/random-variables/methods/median-mode", desc: "The median is where the CDF reaches one half; the mode is the peak of the pmf or pdf.", level: "composite", here: "#7" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the CDF from a PMF", href: "/probability/random-variables/methods/pmf-to-cdf", desc: "Sort the values, keep a running total of the probabilities, and write the step function.", level: "composite" },
      { skill: "Find the CDF from a PDF", href: "/probability/random-variables/methods/pdf-to-cdf", desc: "Integrate the density from the left end of the support up to $x$, and add the flat pieces outside.", level: "composite" },
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/median')

  const keyWords=[
    'median in probability',
    'median definition',
    'median vs mean vs mode',
    'discrete distribution median',
    'continuous distribution median',
    '50th percentile',
    'median calculation',
    'cumulative distribution median',
    'median properties',
    'robust statistics',
    'central tendency measures',
    'median formula',
    'quartiles and median'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — comparison: discrete vs continuous median
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Discrete</th>
      <th style="${tableHeaders.comparison}">Continuous</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smallest m with P(X ≤ m) ≥ 0.5 <em>and</em> P(X ≥ m) ≥ 0.5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique m where F(m) = 0.5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may be non-unique when CDF jumps past 0.5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique when CDF is strictly increasing</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">CDF shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step function with jumps at support values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smooth, continuous curve</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">summation: ∑<sub>k ≤ m</sub> P(X = k) ≥ 0.5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integration: ∫<sub>−∞</sub><sup>m</sup> f(x) dx = 0.5</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Solving method</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate CDF at each support value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve F(m) = 0.5 or use m = F⁻¹(0.5)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Closed form availability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rare (geometric is a notable exception)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">often available (normal, exponential, Weibull, ...)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Visual identification</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step function crosses horizontal line at 0.5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical line splitting density area into equal halves</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Result is</td>
      <td style="padding: 12px 15px; color: #34495e;">a value or sometimes an interval</td>
      <td style="padding: 12px 15px; color: #34495e;">always a single point (non-pathological)</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — aggregation: properties of the median
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Notes / example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Minimizes absolute deviation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median(X) = arg min<sub>m</sub> E[|X − m|]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mean minimizes squared deviation instead</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear transformation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median(aX + b) = a · median(X) + b, a ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X has median 4 ⟹ 3X − 2 has median 10</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonic invariance</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median(g(X)) = g(median(X)) for strictly monotonic g</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fails for the <a href="/probability/expected-value" style="${linkStyle}">mean</a>; holds for <a href="/probability/mode" style="${linkStyle}">mode</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Robustness to outliers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values beyond the 50% threshold have zero impact</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ideal for contaminated data, income, housing</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness (continuous)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unique when CDF is strictly increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may be an interval if CDF has flat regions</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric distributions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median = mean = center of symmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normal: all three equal μ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Independent of spread</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two distributions can share a median yet differ in variance</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">N(0, 1) and N(0, 100) both have median 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">No additivity</td>
      <td style="padding: 12px 15px; color: #34495e;">median(X + Y) ≠ median(X) + median(Y) in general</td>
      <td style="padding: 12px 15px; color: #34495e;">limits use in sums; <a href="/probability/expected-value" style="${linkStyle}">mean</a> is additive</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — aggregation: median across common distributions (fills empty placeholder)
  const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Distribution</th>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">Median</th>
      <th style="${tableHeaders.aggregation}">Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/uniform" style="${linkStyle}">Discrete Uniform</a> on {a, ..., b}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)/2 when a + b is even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two valid medians when a + b is odd</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/binomial" style="${linkStyle}">Binomial</a>(n, p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈ np (no closed form)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical CDF lookup for exact value</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/geometric" style="${linkStyle}">Geometric</a>(p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⌈−ln(2) / ln(1 − p)⌉</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rare closed form among discrete distributions</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/negative-binomial" style="${linkStyle}">Negative Binomial</a>(r, p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no closed form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical CDF required</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/hypergeometric" style="${linkStyle}">Hypergeometric</a>(N, K, n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no closed form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical evaluation required</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/poisson" style="${linkStyle}">Poisson</a>(λ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">≈ λ + 1/3 − 0.02/λ (large λ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical for small λ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous/uniform" style="${linkStyle}">Continuous Uniform</a> on [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)/2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">midpoint of the interval; = mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous/normal" style="${linkStyle}">Normal</a>(μ, σ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">μ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">= mean = mode by symmetry</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous/exponential" style="${linkStyle}">Exponential</a>(λ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln(2)/λ ≈ 0.693/λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly below the mean 1/λ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Beta(α, β)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.5 when α = β; else no closed form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical for general α, β</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Gamma(k, θ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln(2)/θ when k = 1; else numerical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduces to exponential at k = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Weibull(k, λ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ (ln 2)<sup>1/k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closed form for any shape k</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cauchy(x<sub>0</sub>, γ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sub>0</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mean does not exist; median still well-defined</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Lognormal(μ, σ)</td>
      <td style="padding: 12px 15px; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; color: #34495e;">e<sup>μ</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">strictly below the mean e<sup>μ + σ²/2</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj11 — aggregation: special / edge cases for the median
  const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Edge case</th>
      <th style="${tableHeaders.aggregation}">When it occurs</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Median = <a href="/probability/expected-value" style="${linkStyle}">mean</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribution is symmetric around a point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normal: median = mean = μ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Median ≪ mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strong right skew or heavy right tail</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lognormal: median e<sup>μ</sup> ≪ mean e<sup>μ + σ²/2</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-unique discrete median</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">CDF lands exactly on 0.5 at a support value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete uniform on {1, 2, 3, 4}: medians at 2 and 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Median exists, mean doesn&apos;t</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">heavy-tailed distribution with undefined first moment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Cauchy: median = x<sub>0</sub>; mean undefined</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Median shifts under truncation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">support is restricted, removing probability mass from one side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normal truncated to [0, ∞): median &gt; μ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Median far from peaks</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mixture of well-separated components</td>
      <td style="padding: 12px 15px; color: #34495e; border-bottom: 1px solid #ddd;">0.5 · N(0, 1) + 0.5 · N(10, 1): median ≈ 5, between the two modes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Infinitely many medians</td>
      <td style="padding: 12px 15px; color: #34495e;">CDF is flat over an interval at level 0.5</td>
      <td style="padding: 12px 15px; color: #34495e;">pathological constructed densities only</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — aggregation: common mistakes
  const obj13Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Why it&apos;s wrong</th>
      <th style="${tableHeaders.aggregation}">Correct view</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Treating median as the average</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median is a percentile rank, not a weighted sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use <a href="/probability/expected-value" style="${linkStyle}">mean</a> for averages, median for the 50% split</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming median = mean always</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only true for symmetric distributions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check symmetry; skew separates them substantially</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Checking only one inequality (discrete)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">CDF can jump past 0.5 without landing on it</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify both P(X ≤ m) ≥ 0.5 and P(X ≥ m) ≥ 0.5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming uniqueness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete distributions can have multiple medians</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspect the CDF behavior near 0.5</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reading median off the <a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a> peak</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median depends on cumulative probability, not individual values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use the <a href="/probability/cdf" style="${linkStyle}">CDF</a>; the peak is the <a href="/probability/mode" style="${linkStyle}">mode</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Expecting median to be in the dataset</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median is a calculated position, not necessarily an observed value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">for even n, sample median averages the two middle values</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing median with <a href="/probability/mode" style="${linkStyle}">mode</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median = probability split; mode = peak</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponential has mode 0 but median ln(2)/λ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Treating sample median as population median</td>
      <td style="padding: 12px 15px; color: #34495e;">small samples vary substantially</td>
      <td style="padding: 12px 15px; color: #34495e;">use confidence intervals; larger samples are more reliable</td>
    </tr>
  </tbody>
</table>
`

  // obj15 — summary capstone: Median at a Glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example / note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the value that splits total probability into two equal halves</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the 50th percentile of the distribution</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete" style="${linkStyle}">Discrete</a> case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smallest m with P(X ≤ m) ≥ 0.5 <em>and</em> P(X ≥ m) ≥ 0.5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may be non-unique when the CDF lands on 0.5</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous" style="${linkStyle}">Continuous</a> case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve F(m) = 0.5, or use m = F⁻¹(0.5)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponential: m = ln(2)/λ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vs other measures</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a rank-based center, not a weighted balance point or peak</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right-skewed: <a href="/probability/mode" style="${linkStyle}">mode</a> &lt; median &lt; <a href="/probability/expected-value" style="${linkStyle}">mean</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric vs skewed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equals mean and mode under symmetry; sits between them under skew</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normal: median = μ; exponential: median &lt; mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defining property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">minimizes E[|X − m|]; invariant under monotonic transformations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">median(g(X)) = g(median(X)) for strictly monotonic g</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When it shines</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">skewed data, outlier resistance, ordinal data</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">income, housing prices, satisfaction ratings</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">When it&apos;s weak</td>
      <td style="padding: 12px 15px; color: #34495e;">no additivity; reveals nothing about spread; algebra is awkward</td>
      <td style="padding: 12px 15px; color: #34495e;">median(X + Y) ≠ median(X) + median(Y)</td>
    </tr>
  </tbody>
</table>
`


const centralTendencyComparisonData = {
  tableTitle: 'Comparing Median, Mean, and Mode',
  rows: [
    {
      feature: 'Definition',
      median: 'Value at 50th percentile',
      mean: 'Probability-weighted average',
      mode: 'Value with highest probability'
    },
    {
      feature: 'Calculation',
      median: 'Find cumulative 0.5 point',
      mean: 'Weight all values',
      mode: 'Find maximum'
    },
    {
      feature: 'Uniqueness',
      median: 'Single value (continuous)',
      mean: 'Single value',
      mode: 'Can have multiple'
    },
    {
      feature: 'Outlier impact',
      median: 'None',
      mean: 'Strong',
      mode: 'None'
    },
    {
      feature: 'Data type',
      median: 'Numerical only',
      mean: 'Numerical only',
      mode: 'Any (including categorical)'
    },
    {
      feature: 'Interpretation',
      median: 'Middle value',
      mean: 'Average outcome',
      mode: 'Most likely value'
    },
    {
      feature: 'Skewness indication',
      median: 'Between mode and mean',
      mean: 'Pulled by tail',
      mode: 'At peak'
    }
  ]
};

// Concept introduction (section 1, "Definition and Concept") — template C,
// failure first. Running instance: five incomes whose mean jumps when one
// salary becomes extreme, while the middle value stays. Old obj1 text is kept
// in sectionsContent.obj1, unused; its four headings, eight passages and three
// lists are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciIncomeTable = ciTableOpen(['incomes (thousands)', 'mean', 'middle value']) +
  ciRow(['30, 35, 40, 45, 50', '40', '40']) +
  ciRow(['30, 35, 40, 45, 1000', '230', '40'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
  title: `Key Terms`,
  content: `
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(m) = 0.5$ defines the median
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — median defined via PMF sum
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — median defined via PDF integral
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the alternative center measure`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
  obj1: {
  title: `Definition and Concept`,
  content: `
The **median** is the value that splits a [probability distribution](!/probability/distributions) exactly in half. It's the point where half the probability lies below and half lies above.

## What is the Median?

For any probability distribution, the median is the 50th percentile—the value $m$ that divides the total probability into two equal parts:

• **Discrete distributions**: The value $m$ where cumulative probability reaches or exceeds 0.5 from both directions
• **Continuous distributions**: The unique value $m$ where $P(X \\leq m) = 0.5$

If you draw [random variables](!/probability/random-variables) from the distribution repeatedly, half will fall below the median and half will fall above it.

## Median as a Measure of Central Tendency

The median is one of three primary measures describing where a distribution centers, alongside the [mean](!/probability/expected-value) and [mode](!/probability/mode).

Unlike the mean, which balances all values through weighted averaging, the median simply identifies the middle position. It cares only about ranking values, not their magnitudes—making it resistant to extreme observations that would distort the mean.

## Why the Median Matters

The median provides crucial insight into distribution structure:

• **Where is the center?** The median marks the probability midpoint
• **How symmetric is the distribution?** Comparing median to mean reveals skewness
• **Are there outliers?** The median stays stable when extreme values appear

For income data, housing prices, or any measurement prone to outliers, the median often represents the "typical" value better than the mean does.

## Median vs Other Measures

The median behaves distinctly from mean and mode:

• **Robustness**: Extreme values beyond the 50% threshold have zero influence
• **Unique when the CDF is strictly increasing**: Unlike the mode, which can be multiple or absent
• **May differ from mean**: Skewed distributions separate median and mean substantially
• **Interpretability**: Represents an achievable middle value, not an abstract balance point

The median complements mean and mode by revealing the distribution's center through probability division rather than probability weighting or probability concentration.
  `,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `Median for Discrete Distributions`,
  content: `
For [discrete distributions](!/probability/distributions/discrete), the median is the smallest value where cumulative probability reaches or crosses the halfway point.

## Definition

The median of a discrete [random variable](!/probability/random-variables) $X$ is the smallest value $m$ satisfying both conditions:

@academic[formula_callout:Median for Discrete Distributions
$$P(X \\leq m) \\geq 0.5 \\quad \\text{and} \\quad P(X \\geq m) \\geq 0.5$$]@

This ensures that at least half the probability lies below (or at) $m$, and at least half lies above (or at) $m$.

## Why Two Conditions?

The discrete nature creates jumps in the [cumulative distribution function](!/probability/cdf). A single value might satisfy one condition but not the other.

The two-condition definition guarantees the median genuinely divides probability, even when the CDF jumps past 0.5 without landing exactly on it.

## How to Find the Median

Unlike [expected value](!/probability/expected-value), there's no universal formula. Find the median through cumulative probability:

1. Calculate the [CDF](!/probability/cdf): $F(k) = P(X \\leq k)$ for each value in the support
2. Identify where $F(k)$ first reaches or exceeds 0.5
3. Verify both conditions hold at that value
4. If multiple consecutive values satisfy both conditions, any of them qualifies as a median

@academic[pitfall,aside:true,width:35%:Taking the middle of the listed values
Picking the middle of the support: for values $1, 2, 3, 4, 5$ with probabilities $0.4, 0.3, 0.1, 0.1, 0.1$ that gives $3$. Accumulating, $F(1) = 0.4$ and $F(2) = 0.7$, so the median is $2$.
[Read more](!#13)]@

The search runs along the support from the smallest value upward, adding probabilities as it goes. Every value contributes its own weight, so a value that carries a large share of the probability can hold the halfway point by itself, wherever it stands in the list.

## Medians for Common Discrete Distributions

[Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{a, a+1, \\ldots, b\\}$

Median: $\\frac{a+b}{2}$ when $a+b$ is even

When $a+b$ is odd, both $\\frac{a+b-1}{2}$ and $\\frac{a+b+1}{2}$ satisfy the median conditions.

@academic[example:Example
Uniform on $\\{1,2,3,4,5\\}$ has median $3$]@

[Binomial](!/probability/distributions/discrete/binomial) with parameters $n$ and $p$

Median: No simple closed form. Approximation: median $\\approx np$ for large $n$

Requires numerical computation or tables for exact values.

@academic[example:Example
For $n=10, p=0.5$, numerical evaluation gives median $= 5$]@

[Geometric](!/probability/distributions/discrete/geometric) with parameter $p$

Median: $m = \\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\rceil$

@academic[example:Example
For $p = 0.3$, median $= \\lceil 1.94 \\rceil = 2$]@

[Negative Binomial](!/probability/distributions/discrete/negative-binomial) with parameters $r$ and $p$

Median: No closed form. Must evaluate [CDF](!/probability/cdf) numerically.

[Hypergeometric](!/probability/distributions/discrete/hypergeometric) with parameters $N, K, n$

Median: No closed form. Numerical evaluation required.

[Poisson](!/probability/distributions/discrete/poisson) with parameter $\\lambda$

Median: Approximation: median $\\approx \\lambda + \\frac{1}{3} - \\frac{0.02}{\\lambda}$ for large $\\lambda$

For small $\\lambda$, numerical evaluation of the [CDF](!/probability/cdf) is necessary.

## Non-Uniqueness

Discrete distributions can have multiple medians when the CDF lands on exactly 0.5 at some value and stays flat there until the next jump.

@academic[example:Example
[Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1, 2, 3, 4\\}$ has CDF values $0.25, 0.5, 0.75, 1.0$. Both $2$ and $3$ satisfy the median conditions. Either value is a valid median.]@

## Visual Identification

On a cumulative probability plot, the median is where the step function first touches or crosses the horizontal line at 0.5. The discrete jumps make this crossing potentially ambiguous.

## Key Properties

• The median always lies within the support
• Finding it requires evaluating the CDF, not the [PMF](!/probability/probability-function/pmf) directly
• Multiple values may qualify as medians in certain cases
• Unlike the [mode](!/probability/mode), the median depends on cumulative structure, not individual probabilities
• Changing tail probabilities can shift the median, even if the most probable value stays fixed
  `,
  before: ``,
  after: ``,
  link: '',
},

obj3: {
  title: `Median for Continuous Distributions`,
  content: `
For [continuous distributions](!/probability/distributions/continuous), the median is the unique value where the [cumulative distribution function](!/probability/cdf) equals exactly 0.5.

## Definition

The median of a continuous [random variable](!/probability/random-variables) $X$ is the value $m$ satisfying:

@academic[formula_callout:Median for Continuous Distributions
$$F(m) = P(X \\leq m) = 0.5$$]@

Equivalently, using the [probability density function](!/probability/probability-function/pdf):

@academic[formula_callout:Median for Continuous Distributions
$$\\int_{-\\infty}^{m} f(x)dx = 0.5$$]@

This is the point that divides the area under the density curve into two equal halves.

## How to Find the Median

The median can often be found analytically by solving the CDF equation:

1. Write the [CDF](!/probability/cdf): $F(x) = P(X \\leq x)$
2. Set $F(m) = 0.5$
3. Solve for $m$ algebraically
4. Use the inverse CDF when it exists: $m = F^{-1}(0.5)$

When no closed-form inverse exists, numerical methods locate the median through root-finding algorithms.

## Medians for Common Continuous Distributions

[Continuous Uniform](!/probability/distributions/continuous/uniform) on $[a, b]$

Median: $m = \\frac{a+b}{2}$

The midpoint of the interval.

[Normal](!/probability/distributions/continuous/normal) with parameters $\\mu, \\sigma$

Median: $m = \\mu$

Symmetry ensures median equals [mean](!/probability/expected-value).

[Exponential](!/probability/distributions/continuous/exponential) with rate parameter $\\lambda$

Median: $m = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$

Derivation: The CDF is $F(x) = 1 - e^{-\\lambda x}$. Setting $F(m) = 0.5$ gives:

@academic[formula_callout:Median for Continuous Distributions
$$1 - e^{-\\lambda m} = 0.5$$]@

@academic[formula_callout:Median for Continuous Distributions
$$e^{-\\lambda m} = 0.5$$]@

@academic[formula_callout:Median for Continuous Distributions
$$m = \\frac{\\ln(2)}{\\lambda}$$]@
`,
  afterProof: `@academic[pitfall,aside:true,width:35%:Setting the density equal to one half
Solving $f(m) = 0.5$ instead of $F(m) = 0.5$: for $\\lambda = 2$, $2e^{-2m} = 0.5$ gives $m = \\frac{\\ln 4}{2} \\approx 0.693$. The CDF condition $1 - e^{-2m} = 0.5$ gives $m = \\frac{\\ln 2}{2} \\approx 0.347$.
[Read more](!#13)]@

The derivation runs entirely through the CDF $F(x) = 1 - e^{-\\lambda x}$, which measures the area under the density $\\lambda e^{-\\lambda x}$ between $0$ and $x$. Solving it once gives the median for every rate at the same time: a larger $\\lambda$ packs the probability closer to $0$, and doubling $\\lambda$ halves the median.

Beta Distribution with parameters $\\alpha, \\beta$

Median: No general closed form except for special cases

When $\\alpha = \\beta$, median $= 0.5$ by symmetry

Numerical methods required for general $\\alpha, \\beta$

Gamma Distribution with shape $k$ and rate $\\theta$

Median: No closed form

For $k=1$, reduces to exponential with median $\\frac{\\ln(2)}{\\theta}$

Numerical evaluation required for $k > 1$

Weibull Distribution with shape $k$ and scale $\\lambda$

Median: $m = \\lambda (\\ln 2)^{1/k}$

Derived from the [CDF](!/probability/cdf) $F(x) = 1 - e^{-(x/\\lambda)^k}$

Cauchy Distribution with location $x_0$ and scale $\\gamma$

Median: $m = x_0$

The median equals the location parameter. The [mean](!/probability/expected-value) does not exist for this distribution.

Lognormal Distribution with parameters $\\mu, \\sigma$

Median: $m = e^\\mu$

The median of the lognormal equals the exponential of the underlying normal's mean.

Triangular Distribution on $[a, c, b]$ with mode $c$

Median depends on the position of mode $c$:

If $c \\geq \\frac{a+b}{2}$: median $= a + \\sqrt{\\frac{(b-a)(c-a)}{2}}$

If $c < \\frac{a+b}{2}$: median $= b - \\sqrt{\\frac{(b-a)(b-c)}{2}}$

## Uniqueness

@academic[fact,id:strictly-increasing-cdf-unique-median:A strictly increasing CDF gives one median
The median seems to be unique for every distribution. A continuous CDF takes the value $\\frac{1}{2}$ somewhere, and a strictly increasing one takes it only once. If the CDF is flat at height $\\frac{1}{2}$, every point of the flat part is a median.
---
builton: Median | /probability/definitions#median
summary: $F(m) = \\frac{1}{2}$ has exactly one solution.]@

The smoothness of the CDF eliminates the ambiguity present in discrete cases.

If the CDF has flat regions (constant over an interval), any value in that interval satisfies the median definition, creating non-uniqueness.

## Relationship to Density

The median need not coincide with the peak of the [PDF](!/probability/probability-function/pdf). Skewed distributions separate the median from the [mode](!/probability/mode).

The median divides probability mass equally, while the mode identifies maximum density. These are distinct concepts that align only in symmetric distributions.

## Visual Identification

On a density curve, the median is the vertical line that splits the area under the curve into two equal parts. For symmetric distributions, this line passes through the peak. For skewed distributions, the median usually sits between the [mode](!/probability/mode) and [mean](!/probability/expected-value).

## Key Properties

• Continuous distributions typically have a unique median
• The median can be found by solving $F(m) = 0.5$ or using $F^{-1}(0.5)$
• Ties are rarer than in discrete cases, but a flat stretch of the CDF at height $0.5$ still makes every point of that stretch a median
• The median is always in the interior of the support for distributions with unbounded support
• For bounded support, the median may approach but typically doesn't reach the boundaries
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj4: {
  title: `Discrete vs Continuous Median`,
  content: `
The median behaves differently for discrete and continuous distributions due to fundamental differences in how probability distributes.

## Uniqueness

[Continuous distributions](!/probability/distributions/continuous): The median is unique. The [CDF](!/probability/cdf) is smooth and crosses 0.5 at exactly one point.

[Discrete distributions](!/probability/distributions/discrete): Multiple values may satisfy the median conditions when the CDF equals exactly 0.5 at some value.

@academic[example:Example
Discrete uniform on $\\{1, 2, 3, 4\\}$ has both 2 and 3 as valid medians.]@

## Definition Complexity

Continuous case: Simple condition $F(m) = 0.5$

Discrete case: Requires both $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$ to handle probability jumps properly

The two-condition requirement for discrete distributions ensures the median genuinely divides probability despite the CDF's discontinuities.

## Computational Methods

Continuous: Solve $F(m) = 0.5$ analytically or use inverse CDF $F^{-1}(0.5)$

Discrete: Evaluate the CDF at each support value, find where cumulative probability first reaches 0.5, verify both conditions

Continuous distributions often have closed-form median expressions. Discrete distributions typically require numerical evaluation or lookup tables.

## Median as an Interval

Discrete: When multiple values satisfy the conditions, the median is technically an interval rather than a single point

Continuous: Always a single point (except for pathological cases with flat CDF regions)

In practice, discrete medians are reported as the smallest qualifying value, even when an interval exists.

## Visual Differences

Continuous: The [PDF](!/probability/probability-function/pdf) curve shows the median as the vertical line splitting area equally

Discrete: The [PMF](!/probability/probability-function/pmf) bar chart requires examining cumulative probabilities to locate the median

Identifying the median visually is more intuitive for continuous distributions than discrete ones.

## Impact on Calculations

Continuous: Integration yields exact median through $\\int_{-\\infty}^{m} f(x)dx = 0.5$

Discrete: Summation requires careful handling of boundary cases: $\\sum_{k \\leq m} P(X = k) \\geq 0.5$

The discrete case demands attention to whether inequalities are strict or non-strict.

## Relationship to Other Measures

Both types: Median can differ from [mean](!/probability/expected-value) and [mode](!/probability/mode) in skewed distributions

Continuous: The separation is smooth and predictable based on distribution shape

Discrete: The separation can be irregular due to probability concentration at specific points

## Why Continuous is Simpler

The smoothness of continuous CDFs eliminates ambiguity. Every strictly increasing CDF crosses 0.5 at exactly one location, making median identification straightforward.

Discrete distributions introduce complexity through jumps, ties, and the possibility of no value landing precisely at the 50% cumulative probability mark.

## Discrete vs Continuous at a Glance

The table below lines up the discrete and continuous cases side by side, summarizing how the same underlying idea — splitting probability at 0.5 — plays out under each setting.
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj5: {
  title: `Median, Mean, and Mode Compared`,
  content: `
Three measures describe where distributions center: median, [mean](!/probability/expected-value), and [mode](!/probability/mode). Each reveals different structural features.

## Quick Definitions

Median: The 50th percentile that divides total probability equally

[Mean](!/probability/expected-value): Weighted balance point calculated from all values

[Mode](!/probability/mode): Peak location—where probability or density reaches maximum

## Symmetric Distributions

When unimodal distributions mirror themselves around a center point, all three measures collapse to the same value.

[Normal distribution](!/probability/distributions/continuous/normal): median = mean = mode = $\\mu$

[Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1,2,3,4,5\\}$: mean and median equal $3$, and every value is a mode

Perfect symmetry forces the probability split, the balance point, and the peak to occupy identical positions.

## Skewed Distributions

Asymmetry typically separates the three measures in a familiar pattern — a rule of thumb, not a guarantee.

Right skew (tail stretches toward larger values):

@academic[formula_callout:Median, Mean, and Mode Compared
$$\\text{mode} < \\text{median} < \\text{mean}$$]@

Extreme large values drag the mean rightward. The median holds closer to the probability bulk. The mode stays fixed at the density peak.

[Exponential distribution](!/probability/distributions/continuous/exponential): mode = $0$, median = $\\frac{\\ln(2)}{\\lambda}$, mean = $\\frac{1}{\\lambda}$


Radioactive decay produces exactly this shape. Each atom waits an exponential time before it decays, at a rate $\\lambda$ fixed by the isotope: most atoms go early, while a few survive many times longer than the rest. Tables of isotopes do not list the rate itself. They list the time by which half of a large sample has decayed.

Left skew (tail stretches toward smaller values):

@academic[formula_callout:Median, Mean, and Mode Compared
$$\\text{mean} < \\text{median} < \\text{mode}$$]@

The ordering reverses—mean pulled left, mode anchored at the right peak.

## Comparison Table
  `,
  before: ``,
  after: `

## Robustness Differences

Mean: Vulnerable. One extreme observation can shift it substantially.

Median: Resistant. Values beyond the 50% threshold have no influence.

[Mode](!/probability/mode): Immune. Tail behavior irrelevant unless it creates a new peak.

Income data illustrates this: billionaires inflate the mean drastically while leaving median and mode nearly unchanged.

## Selection Criteria

Choose median for:
• Skewed distributions
• Data contaminated by outliers
• Representing a "central" value that's actually achievable
• Reporting typical values when extremes distort the mean

Choose mean for:
• Symmetric data without extreme values
• Leveraging mathematical properties (additivity, scaling)
• Incorporating all observations equally

Choose mode for:
• Categorical outcomes (colors, brands, types)
• Identifying the most frequent occurrence
• Detecting multiple concentration points

## Spatial Relationships

Symmetric case: All three occupy the same point at distribution center.

Right-skewed case: Mode sits at the left peak, median slightly right, mean furthest right chasing the tail.

Left-skewed case: Reversed ordering with mean leftmost, mode rightmost.

The median usually falls between the mode and mean in skewed distributions, acting as a compromise measure that balances probability division against probability concentration.
  `,
  link: '',
},

  obj6: {
  title: `Properties of the Median`,
  content: `
The median exhibits specific mathematical behaviors that distinguish it from other central tendency measures.

## Minimizes Absolute Deviation

The median minimizes the [expected value](!/probability/expected-value) of absolute deviation:`,
  contentAfterRule1: `
Among all possible values $m$, the median produces the smallest average absolute distance from $X$. This contrasts with the [mean](!/probability/expected-value), which minimizes squared deviations: $E[(X - \\mu)^2]$.

So the two centres answer two different questions about distance. The mean is the best single guess when errors are squared, the median the best when errors count at their plain size. In a skewed distribution the two best guesses move apart, and the long tail decides how far the mean is dragged away from the median.

## Transformation Under Linear Operations

For a [random variable](!/probability/random-variables) $X$ with median $m$, consider the transformation $Y = aX + b$ where $a \\neq 0$.

The median of $Y$ is:

@academic[formula_callout:Properties of the Median
$$\\text{median}(Y) = a \\cdot \\text{median}(X) + b$$]@

Linear transformations shift and scale the median predictably. Multiply by $a$, add $b$—the middle point moves accordingly.

@academic[example:Example
If $X$ has median $4$, then $Y = 3X - 2$ has median $3(4) - 2 = 10$.]@

## Invariance Under Monotonic Transformations

For strictly monotonic functions $g$ (always increasing or always decreasing):

@academic[formula_callout:Properties of the Median
$$\\text{median}(g(X)) = g(\\text{median}(X))$$]@

If $g$ is strictly increasing, it preserves the ordering of values, so the 50th percentile stays at the same relative position.

@academic[example:Example
If $X$ has median $5$, then $Y = X^2$ has median $25$ (assuming $X > 0$).]@

@academic[pitfall,aside:true,width:35%:Squaring the median when X can be negative
Squaring the median of $X$ uniform on $[-1, 1]$ gives $0^2 = 0$. But $P(X^2 \\leq t) = \\sqrt{t}$, which reaches $0.5$ at $t = 0.25$, so the median of $X^2$ is $0.25$.
[Read more](!#13)]@

The example asks for $X > 0$ because $x^2$ is strictly increasing only on the positive half of the line. There a larger value of $X$ always gives a larger value of $X^2$, so the order of the outcomes survives the transformation and the value with half the probability below it keeps its place.

This property holds for the median, and for the [mode](!/probability/mode) of a discrete variable, but fails for the [mean](!/probability/expected-value).

## Robustness to Outliers

The median completely ignores values beyond the 50th percentile threshold. Extreme observations in either tail have zero impact on the median as long as they don't cross the middle rank.

Change every value above the median by any amount—the median stays fixed as long as the cumulative probability structure at the 50th percentile remains unchanged.

This makes the median ideal for data with contamination or measurement errors in the tails.

## Uniqueness for Continuous Distributions

[Continuous distributions](!/probability/distributions/continuous) with strictly increasing [CDFs](!/probability/cdf) have exactly one median. The smoothness eliminates ambiguity.

[Discrete distributions](!/probability/distributions/discrete) may have multiple medians when the CDF equals exactly 0.5 at some value.

## Relationship to Symmetry

For symmetric distributions centered at $c$:

@academic[formula_callout:Properties of the Median
$$\\text{median}(X) = c = \\text{mean}(X)$$]@

Symmetry forces the 50th percentile and the balance point to coincide at the center of symmetry.

Skewed distributions separate median from [mean](!/probability/expected-value), with the median usually positioned between the [mode](!/probability/mode) and mean.

## Independence from Distribution Spread

The median reveals nothing about [variance](!/probability/variance) or spread. Two distributions can share the same median while having vastly different variability.

@academic[example:Example
[Normal distributions](!/probability/distributions/continuous/normal) $N(0, 1)$ and $N(0, 100)$ both have median $0$, yet their standard deviations are $1$ and $10$.]@

The median operates independently of scale—it tracks the probability midpoint, not dispersion.

## No Additivity

Unlike the [mean](!/probability/expected-value), medians don't add:

@academic[formula_callout:Properties of the Median
$$\\text{median}(X + Y) \\neq \\text{median}(X) + \\text{median}(Y)$$]@

Even for independent $X$ and $Y$, the 50th percentile of the sum doesn't generally equal the sum of individual 50th percentiles.

This limits the median's usefulness in probability calculations involving sums or combinations.

## Properties at a Glance

The properties above can be read in any order, but collected into a single grid they show how the median&apos;s behavior under transformations and operations contrasts systematically with the [mean](!/probability/expected-value).
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj7: {
  title: `How to Find the Median`,
  content: `
The method for finding the median depends on whether the distribution is discrete or continuous.

## For Discrete Distributions

**Step 1: Calculate the CDF**

Compute cumulative probabilities $F(k) = P(X \\leq k)$ for each value in the support using the [probability mass function](!/probability/probability-function/pmf).

**Step 2: Find where CDF reaches 0.5**

Identify the smallest value $k$ where $F(k) \\geq 0.5$.

**Step 3: Verify both conditions**

Check that both $P(X \\leq k) \\geq 0.5$ and $P(X \\geq k) \\geq 0.5$ hold.

**Step 4: Handle non-uniqueness**

If multiple consecutive values satisfy both conditions, any of them qualifies as a median. Report the smallest value or acknowledge the interval.

@academic[example:Example
[Binomial](!/probability/distributions/discrete/binomial) with $n = 10, p = 0.5$

Compute CDF values for $k = 0, 1, 2, \\ldots, 10$. The CDF reaches $F(5) = 0.623 \\geq 0.5$, and $P(X \\geq 5) = 0.623 \\geq 0.5$.

Median = $5$.]@

@academic[pitfall,aside:true,width:35%:Looking for an exact half on a discrete CDF
Requiring $F(m) = 0.5$ here finds no $k$, since $F$ jumps from $F(4) \\approx 0.377$ to $F(5) \\approx 0.623$; interpolating gives $4.5$, which is not a median. The median is the first $k$ with $F(k) \\geq 0.5$: $m = 5$.
[Read more](!#13)]@

Between neighbouring values of the support the CDF of a discrete variable stays flat, and at each value it rises in a single step. The size of each step is the probability of that value, so for the binomial the largest steps sit near the centre of the distribution.

**Shortcut for known distributions**: Many standard distributions have analytical approximations or tables:
• [Geometric](!/probability/distributions/discrete/geometric): median = $\\lceil \\frac{-\\ln(2)}{\\ln(1-p)} \\rceil$
• [Poisson](!/probability/distributions/discrete/poisson): median $\\approx \\lambda$ for large $\\lambda$

## For Continuous Distributions

**Step 1: Write the CDF**

Start with the [cumulative distribution function](!/probability/cdf) $F(x) = P(X \\leq x)$.

**Step 2: Set equation to 0.5**

Solve $F(m) = 0.5$ for $m$.

**Step 3: Solve algebraically**

Use inverse CDF when it exists: $m = F^{-1}(0.5)$.

Rearrange the equation to isolate $m$ and solve directly.

**Step 4: Apply numerical methods if needed**

When no closed form exists, use root-finding algorithms:
• Bisection method
• Newton-Raphson method
• Built-in quantile functions in statistical software

**Example**: [Exponential distribution](!/probability/distributions/continuous/exponential) with rate $\\lambda$

The CDF is $F(x) = 1 - e^{-\\lambda x}$.

Setting $F(m) = 0.5$:

@academic[formula_callout:How to Find the Median
$$1 - e^{-\\lambda m} = 0.5$$]@

@academic[formula_callout:How to Find the Median
$$e^{-\\lambda m} = 0.5$$]@

@academic[formula_callout:How to Find the Median
$$-\\lambda m = \\ln(0.5)$$]@

@academic[formula_callout:How to Find the Median
$$m = \\frac{-\\ln(0.5)}{\\lambda} = \\frac{\\ln(2)}{\\lambda}$$]@

Median = $\\frac{\\ln(2)}{\\lambda}$.

@academic[example:Example
[Normal distribution](!/probability/distributions/continuous/normal) with parameters $\\mu, \\sigma$

By symmetry, the median equals the [mean](!/probability/expected-value):

Median = $\\mu$.

No calculation needed for symmetric distributions.]@

## Using Statistical Software

Modern software provides built-in median functions.

These functions implement the inverse CDF method automatically.

## From Sample Data

When working with observed data rather than theoretical distributions:

**Step 1: Sort the data**

Arrange values in ascending order: $x_1 \\leq x_2 \\leq \\cdots \\leq x_n$.

**Step 2: Find the middle**

For odd sample size $n$: median = $x_{(n+1)/2}$

For even sample size $n$: median = $\\frac{x_{n/2} + x_{n/2+1}}{2}$

@academic[example:Example
Data $\\{3, 7, 1, 9, 5\\}$

Sorted: $\\{1, 3, 5, 7, 9\\}$

Median = $5$ (middle value).]@

@academic[example:Example
Data $\\{3, 7, 1, 9\\}$

Sorted: $\\{1, 3, 7, 9\\}$

Median = $\\frac{3 + 7}{2} = 5$.]@

@academic[pitfall,aside:true,width:35%:Forgetting to sort the data
Taking the middle entry as recorded: for $\\{3, 7, 1, 9, 5\\}$ the third entry is $1$. Sorted, the list is $\\{1, 3, 5, 7, 9\\}$ and the median is $5$.
[Read more](!#13)]@

In both examples the median's place in the list is set by the sample size alone: position $\\frac{n+1}{2}$, which is the third value for $n = 5$ and falls halfway between the second and third for $n = 4$. The values themselves decide only what sits at that place.

## Visual Methods

For quick estimation:

Discrete: Examine the cumulative probability plot, find where steps cross 0.5

Continuous: Locate the area split point on the [PDF](!/probability/probability-function/pdf) curve where left area equals right area

Visual methods provide intuition but lack precision for formal analysis.

To find the median of your own data set, along with the mean, mode and quartiles, use the [statistics calculator](!/calculators/statistics-calculator).
  `,
  before: ``,
  after: ``,
  link: '',
},
  
  obj8: {
  title: `Median as the 50th Percentile`,
  content: `
The median is the 50th percentile of a distribution—the value below which 50% of the probability lies.

## Percentiles and Quantiles

A percentile divides a distribution at a specific cumulative probability. The $p$-th percentile is the value $x_p$ where:

@academic[formula_callout:Median as the 50th Percentile
$$P(X \\leq x_p) = \\frac{p}{100}$$]@

The median is the special case where $p = 50$:

@academic[formula_callout:Median as the 50th Percentile
$$P(X \\leq m) = 0.5$$]@

Quantiles use fractional notation instead of percentages. The 0.5-quantile equals the 50th percentile equals the median.

## Relationship to Quartiles

Quartiles divide the distribution into four equal parts:

• First quartile $Q_1$ (25th percentile): $P(X \\leq Q_1) = 0.25$
• Second quartile $Q_2$ (50th percentile): $P(X \\leq Q_2) = 0.5$ — this is the median
• Third quartile $Q_3$ (75th percentile): $P(X \\leq Q_3) = 0.75$

The median sits at the center of the quartile structure, with equal probability mass on each side.

## Five-Number Summary

The median anchors the five-number summary used in descriptive statistics:

@academic[formula_callout:Median as the 50th Percentile
$$\\text{Minimum, } Q_1, \\text{ Median, } Q_3, \\text{ Maximum}$$]@

This summary captures distribution shape through five key positions. Box plots visualize this summary, displaying the median as the central line inside the box.

## Interquartile Range

The interquartile range (IQR) measures spread using quartiles:

@academic[formula_callout:Median as the 50th Percentile
$$\\text{IQR} = Q_3 - Q_1$$]@

This range contains the middle 50% of the distribution, centered at the median. The IQR provides a robust measure of spread that ignores extreme values, complementing the median's role as a robust measure of center.

## General Percentile Formula

For continuous distributions, the $p$-th percentile solves:

@academic[formula_callout:Median as the 50th Percentile
$$F(x_p) = p$$]@

Using the inverse [CDF](!/probability/cdf):

@academic[formula_callout:Median as the 50th Percentile
$$x_p = F^{-1}(p)$$]@

The median is $F^{-1}(0.5)$.

For discrete distributions, the $p$-th percentile is the smallest value $x$ where:

@academic[formula_callout:Median as the 50th Percentile
$$P(X \\leq x) \\geq p$$]@

## Extension to Other Percentiles

Beyond quartiles, distributions can be divided into:

• Deciles: 10th, 20th, ..., 90th percentiles (divide into 10 parts)
• Percentiles: 1st through 99th percentiles (divide into 100 parts)
• Any quantile: solve $F(x) = q$ for any $0 < q < 1$

The median generalizes to arbitrary probability splits. Just as the median splits at 0.5, other percentiles split at different thresholds.

## Why the 50th Percentile Matters

The 50th percentile is unique among percentiles:

• Divides probability exactly in half
• Minimizes absolute deviation $E[|X - m|]$
• Robust to extreme values in either tail
• Natural midpoint for symmetric distributions

Other percentiles describe spread or tail behavior, but the median describes central location through probability balance.

## Computing Other Percentiles

The same methods used to find the median apply to any percentile:

Continuous: Solve $F(x_p) = p$ or use $x_p = F^{-1}(p)$

Discrete: Find smallest $x$ where $P(X \\leq x) \\geq p$

Statistical software provides quantile functions: qnorm(p) in R, ppf(p) in Python's scipy.stats.

## Median vs Mean in Percentile Context

The [mean](!/probability/expected-value) is not a percentile—it's a weighted average, not a cumulative probability threshold.

The median answers "what value splits the distribution?" The mean answers "what is the balance point?" These are fundamentally different questions that happen to coincide for symmetric distributions.
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj9: {
    title: `Median in Practice`,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Median for Common Distributions`,
    content: `
The median takes characteristic values across common distribution families. Some families admit a clean closed form, others reduce to numerical evaluation of the [CDF](!/probability/cdf), and a few — like the Cauchy — have a well-defined median even when the [mean](!/probability/expected-value) does not exist. The reference below collects every distribution discussed throughout this page so the formulas, the structural type (discrete vs continuous), and the relevant caveats sit in one place.
    `,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
  title: `Special Cases and Edge Cases`,
  content: `
Certain distributions exhibit unusual median behavior that deviates from standard patterns.

## Distributions Where Median Equals Mean

Symmetric distributions have medians at their center of symmetry, which coincides with the [mean](!/probability/expected-value).

[Normal](!/probability/distributions/continuous/normal): median = mean = $\\mu$

[Uniform distributions](!/probability/distributions/continuous/uniform): median = mean = $\\frac{a+b}{2}$

Any distribution with mirror symmetry around a point $c$ has median = mean = $c$.

## Distributions Where Median Differs Substantially from Mean

Skewed distributions separate median and [mean](!/probability/expected-value) significantly.

[Exponential](!/probability/distributions/continuous/exponential): median = $\\frac{\\ln(2)}{\\lambda} \\approx 0.693/\\lambda$, mean = $\\frac{1}{\\lambda}$

The gap is approximately $0.307/\\lambda$. For $\\lambda = 1$, median $\\approx 0.693$ while mean $= 1$.

Lognormal: Highly right-skewed with median $< $ mean. The median is $e^\\mu$ while the mean is $e^{\\mu + \\sigma^2/2}$, which can be orders of magnitude larger.

## Non-Unique Medians in Discrete Distributions

[Discrete Uniform](!/probability/distributions/discrete/uniform) on even number of values has two medians.

@academic[example:Example
Uniform on $\\{1,2,3,4\\}$ has medians at both $2$ and $3$ since the [CDF](!/probability/cdf) equals exactly $0.5$ at $2$.]@

[Binomial](!/probability/distributions/discrete/binomial) can have two medians when the CDF equals exactly $0.5$ at some value.

## Distributions with No Mean but Well-Defined Median

Cauchy Distribution: The median equals the location parameter $x_0$, but the [mean](!/probability/expected-value) does not exist due to heavy tails.

The median provides a measure of central tendency when the mean fails.

Student's t-distribution with $\\nu = 1$ (Cauchy): median = $0$, mean undefined.

## Median at Distribution Boundaries

Some distributions can have medians at the edge of their support.

Degenerate distribution at $c$: Every observation equals $c$, so median = $c$ trivially.

Beta distributions with extreme skew can push the median very close to boundaries $0$ or $1$, though typically not exactly at them unless the distribution degenerates.

## Multiple Medians in Continuous Distributions

Continuous distributions with flat [CDF](!/probability/cdf) regions (constant over an interval) have infinitely many medians.

If $F(x) = 0.5$ for all $x \\in [a,b]$, then every value in $[a,b]$ qualifies as a median.

This occurs in pathological constructed distributions, not in standard families.

## Median When Support Changes

Truncated distributions alter the median by restricting the support.

Truncating the [normal distribution](!/probability/distributions/continuous/normal) to $[0, \\infty)$ shifts the median away from $\\mu$ toward positive values since negative values are removed.

The median of the truncated distribution must be recalculated using the new [CDF](!/probability/cdf) on the restricted support.

## Mixture Distributions

Combining distributions can create medians that don't match either component.

Mixture: $0.5 \\cdot N(0,1) + 0.5 \\cdot N(10,1)$

The median falls near $5$ (the midpoint between the two [modes](!/probability/mode)), despite neither component having a median near $5$.

## Median for Discrete Distributions with Gaps

Distributions with gaps in the support (missing values) require careful [CDF](!/probability/cdf) evaluation.

@academic[example:Example
Support $\\{1, 2, 5, 6\\}$ with equal probabilities. The CDF jumps from $0.5$ at $k=2$ to $0.75$ at $k=5$. Every value in $[2, 5]$ meets the median conditions; reported as the smallest qualifying value, the median is $2$.]@

## When Median Analysis Fails

For distributions with no clear cumulative structure or undefined [CDFs](!/probability/cdf), the median concept becomes meaningless.

Empirical data with heavy discretization or rounding may show artificial median values that don't reflect the underlying continuous distribution.

## Edge Cases at a Glance

The table below collects the patterns above into a single reference, pairing each edge case with the structural condition that produces it and a concrete example.
  `,
  before: ``,
  after: ``,
  link: '',
},

  notation: {
  title: `Median Notation`,
  lead: `Half the probability on each side is the concept; the marks for it never settled into one symbol. This section fixes the three families in circulation — the spelled-out operator, the tilde that marks a sample estimate, and the quantile spellings that make the median one value of a larger function. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
  inherited: `$P(\\cdot)$ and the variable letters come from the [probability function](!/probability/probability-function#notation) and [random variable notation](!/probability/random-variables#notation); $F$ from [CDF notation](!/probability/cdf#notation); the mean's $\\mu$, $E[X]$ and $\\bar{x}$ from [expected value notation](!/probability/expected-value#notation).`,
  entries: [
    {
      id:'median-operator',
      tex:`$\\operatorname{median}(X)$, $\\operatorname{Med}(X)$, $m$`,
      read:`the median of X`,
      means:`The operator spelling, written out or abbreviated — upright, like $\\operatorname{Var}$ and $\\operatorname{Cov}$ — plus the bare letter $m$ for the value itself. The defining inequality pair lives in **Median for Discrete Distributions** above; the notation here names the number those two conditions pin down.`,
      cases:`Lowercase $\\operatorname{med}(X)$ in journal shorthand; and the caveat the field itself admits: unlike [variance](!/probability/variance#notation) with its settled $\\sigma^2$ and $\\operatorname{Var}$, the median has **no universally adopted symbol** — careful technical writing defines its choice explicitly, and a reader should expect the convention to change between sources.`,
      confusedWith:`The letter $m$ at its other jobs. Nothing reserves $m$ — the same problem may hand it to a slope, a count or a bound; when the median genuinely matters, the operator spelling removes the ambiguity the single letter invites.`,
    },
    {
      id:'sample-median-tilde',
      tex:`$\\tilde{x}$`,
      read:`x-tilde — the sample median`,
      means:`A tilde stacked **over** the letter marks the median's side of the population/estimate line: $\\tilde{x}$ is to the sample as $\\bar{x}$ is to $\\mu$ — the pairing [expected value notation](!/probability/expected-value#notation) draws for the mean; $\\tilde{\\mu}$ appears when a text wants the population median wearing Greek.`,
      cases:`From sorted data the sample median reads off the order statistics — parenthesized subscripts $x_{(k)}$ mean "$k$-th smallest" — as $x_{((n+1)/2)}$ for odd $n$, and by the averaging convention $\\tfrac{1}{2}\\left(x_{(n/2)} + x_{(n/2+1)}\\right)$ for even $n$; the average is a convention, not a theorem.`,
      sameGlyphElsewhere:`The same squiggle **between** symbols is the distribution declaration $X \\sim F$ of [random variable notation](!/probability/random-variables#notation) — position decides the job: over a letter it estimates, between letters it declares.`,
    },
    {
      id:'quantile-forms',
      tex:`$Q_2 = F^{-1}(0.5)$`,
      read:`the second quartile — F-inverse at one half`,
      means:`The median in its quantile uniforms: second quartile $Q_2$ of the $Q_1, Q_2, Q_3$ family, the $0.5$-quantile $x_{0.5}$ (also written $Q_{0.5}$), the 50th percentile — **Median as the 50th Percentile** above walks the equivalence. $F^{-1}$ inverts the [CDF](!/probability/cdf#notation): a probability goes in, a value comes back.`,
      cases:`The $^{-1}$ is the [inverse-function label](!/functions/inverse#2), not a reciprocal — and for a discrete or plateaued $F$ no literal inverse exists, so the quantile function means the smallest $x$ with $F(x) \\ge 0.5$, which is exactly why the discrete definition above needs two inequalities instead of one equation.`,
      confusedWith:`The subscripts of $Q_2$ and $Q_{0.5}$. One counts cut points — second of the three quartiles — and the other states a probability; the two conventions sit one keystroke apart and name the same value by different logic.`,
    },
  ],
  symbolsHref: `/math-symbols/probability`,
  symbolsLabel: `All probability symbols`,
  parentHref: `/probability`,
  parentLabel: `Probability`,
  before: ``,
  after: ``,
  link: '',
},

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary sorts the formulas of the page into four families: finding the median, comparing it with the mean and the mode, its properties, and percentiles. Each family has a line on what it covers, and each formula a note on when it applies with a link to the section that explains it. The buttons above the cards show one family at a time.

The first family gives the two conditions for a discrete median, the equation for a continuous one in two forms, and the exponential median. The second orders the three centres under right and left skew. The third covers the minimizing property, symmetry, transformations and the failure of additivity. The last places the median among percentiles.`,
    before: ``,
    after: `For a continuous variable, finding the median means solving one equation; for a discrete one, check both conditions, since a flat stretch of the CDF can make a whole interval qualify. The properties then carry the median through transformations, but never through sums.`,
    link: '',
  },
  obj13: {
  title: `Common Mistakes`,
  content: `
Several recurring errors appear when working with the median.

## Confusing Median with Mean

The two measures are fundamentally different:

Median = 50th percentile

[Mean](!/probability/expected-value) = weighted average

Using "median" when you mean "average" is incorrect. The median identifies the middle value by probability rank, not the balance point of all values.

## Assuming Median Always Equals Mean

The median equals the [mean](!/probability/expected-value) only for symmetric distributions.

Skewed distributions separate them substantially. [Exponential distributions](!/probability/distributions/continuous/exponential) have median far below the mean.

Never assume equality without checking distribution symmetry.

## Forgetting the Two-Condition Rule for Discrete Distributions

[Discrete distributions](!/probability/distributions/discrete) require both $P(X \\leq m) \\geq 0.5$ and $P(X \\geq m) \\geq 0.5$.

Checking only one condition can give incorrect results when the [CDF](!/probability/cdf) jumps past 0.5.

Always verify both conditions hold.

## Assuming the Median is Always Unique

[Discrete distributions](!/probability/distributions/discrete) can have multiple medians when the CDF lands exactly on 0.5.

@academic[example:Example
[Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1,2,3,4\\}$ has both $2$ and $3$ as valid medians.]@

Never assume exactly one median without checking the probability structure.

## Computing Median from PMF Instead of CDF

The median requires cumulative probability, not individual probabilities.

Finding the median from the [PMF](!/probability/probability-function/pmf) directly without accumulation leads to errors.

Always work with the [CDF](!/probability/cdf) when locating the median.

## Thinking Median Must Be in the Dataset

For continuous distributions, the median is any value satisfying $F(m) = 0.5$, which may not appear in observed data.

For even-sized samples, the sample median is often the average of two middle values, creating a median not present in the original dataset.

The median is a calculated position, not necessarily an observed value.

## Using Median When Mean is More Appropriate

The median is ideal for skewed data and outlier resistance, but the [mean](!/probability/expected-value) has superior mathematical properties for symmetric distributions.

The mean supports algebraic operations (additivity, scaling) that the median lacks.

Choose based on distribution shape and analysis goals, not by default.

## Assuming Median is Always "Central"

The median marks the 50th percentile, which may not align with intuitive notions of "center."

For highly skewed distributions, the median sits far from the [mode](!/probability/mode) or the bulk of probability mass.

The median represents probability division, not necessarily spatial centrality.

## Confusing Median with Mode

Median = probability split point

[Mode](!/probability/mode) = peak probability

These are distinct concepts. The [Exponential distribution](!/probability/distributions/continuous/exponential) has mode at $0$ but median at $\\frac{\\ln(2)}{\\lambda}$.

Never use the terms interchangeably.

## Treating Sample Median as Population Median

The median observed in finite data may not reflect the true population median, especially with small samples.

Sampling variability affects median estimation. Confidence intervals help quantify uncertainty.

Large samples and clear distribution structure increase reliability.

## Ignoring Median for Ordinal or Ranked Data

When data is naturally ranked but not numerically meaningful (like satisfaction ratings), the median often provides more interpretable results than the [mean](!/probability/expected-value).

Calculating a mean of $\\{$poor, fair, good, excellent$\\}$ coded as $\\{1,2,3,4\\}$ assumes equal spacing that may not exist. The median respects the ordering without assuming equal intervals.

**Taking the middle of the listed values**

The support of a discrete variable is written in order, and the value in the middle of that list is taken as the median, as if every value had the same probability.

Wrong working, for values $1, 2, 3, 4, 5$ with probabilities $0.4, 0.3, 0.1, 0.1, 0.1$:
$$\\text{middle of } \\{1, 2, 3, 4, 5\\} = 3$$

Right working: accumulate the probabilities and stop at the first value where the total reaches $0.5$.
$$F(1) = 0.4, \\quad F(2) = 0.4 + 0.3 = 0.7 \\geq 0.5$$
Both conditions hold at $2$: $P(X \\leq 2) = 0.7$ and $P(X \\geq 2) = 0.6$. The median is $2$.

Why it happens: for a list of data, or for a uniform distribution, the middle position is the median, and the habit carries over to distributions whose values carry unequal weights.

How to check: at the proposed median, add the probabilities on each side. At $3$, $P(X \\geq 3) = 0.3$, which is below $0.5$, so $3$ fails the second condition.

**Setting the density equal to one half**

For a continuous variable, the condition "half the probability" is applied to the density $f$ instead of to the CDF $F$.

Wrong working, for the exponential distribution with $\\lambda = 2$:
$$2e^{-2m} = 0.5 \\implies e^{-2m} = 0.25 \\implies m = \\frac{\\ln 4}{2} \\approx 0.693$$

Right working: the area to the left of $m$ must be one half.
$$1 - e^{-2m} = 0.5 \\implies e^{-2m} = 0.5 \\implies m = \\frac{\\ln 2}{2} \\approx 0.347$$

Why it happens: for a discrete variable the probabilities are read straight from the PMF, and the density looks like the continuous version of it. But a density value is not a probability; only areas under the density are.

How to check: put the answer back into the CDF. $F(0.693) = 1 - e^{-1.386} = 1 - 0.25 = 0.75$, so three quarters of the probability lies below the wrong answer, not half.

**Squaring the median when X can be negative**

The rule $\\text{median}(g(X)) = g(\\text{median}(X))$ is applied with $g(x) = x^2$ to a variable that takes both negative and positive values, where $x^2$ is not monotonic.

Wrong working, for $X$ uniform on $[-1, 1]$:
$$\\text{median}(X) = 0 \\implies \\text{median}(X^2) = 0^2 = 0$$

Right working: find the CDF of $Y = X^2$ directly. For $0 \\leq t \\leq 1$:
$$P(X^2 \\leq t) = P(-\\sqrt{t} \\leq X \\leq \\sqrt{t}) = \\frac{2\\sqrt{t}}{2} = \\sqrt{t}$$
Setting $\\sqrt{t} = 0.5$ gives $t = 0.25$, so the median of $X^2$ is $0.25$.

Why it happens: the rule is stated for strictly monotonic $g$, and squaring is usually met on positive numbers, where it is increasing. On $[-1, 1]$ it folds the negative half onto the positive one, so values from both ends of $X$ land at the top of $X^2$.

How to check: $X^2$ is never negative, so a median of $0$ would need half the probability at or below $0$. But $P(X^2 \\leq 0) = P(X = 0) = 0$.

**Looking for an exact half on a discrete CDF**

The continuous condition $F(m) = 0.5$ is applied to a discrete variable, whose CDF rises in steps and usually never takes the value $0.5$.

Wrong working, for the binomial with $n = 10$, $p = 0.5$:
$$F(4) \\approx 0.377, \\quad F(5) \\approx 0.623$$
No $k$ gives $F(k) = 0.5$, so either the median is declared not to exist, or the two values are interpolated:
$$m = 4 + \\frac{0.5 - 0.377}{0.623 - 0.377} = 4.5$$

Right working: take the first value where the CDF reaches or passes $0.5$, and check both conditions there.
$$F(5) \\approx 0.623 \\geq 0.5, \\quad P(X \\geq 5) = 1 - F(4) \\approx 0.623 \\geq 0.5$$
The median is $5$.

Why it happens: $F(m) = 0.5$ is the first definition most learners meet, and it works in every continuous example. For a discrete variable the CDF jumps over $0.5$ between two neighbouring values.

How to check: test both conditions at the answer. At $4.5$, $P(X \\leq 4.5) = F(4) \\approx 0.377$, which is below one half, so $4.5$ is not a median.

**Forgetting to sort the data**

The sample median is read from the middle position of the data as they were recorded, before the values are put in order.

Wrong working, for the data $\\{3, 7, 1, 9, 5\\}$: with $n = 5$ the middle position is the third, and the third entry is $1$.

Right working: sort first, then take the middle position.
$$\\{1, 3, 5, 7, 9\\} \\implies \\text{median} = 5$$

Why it happens: the position formula $\\frac{n+1}{2}$ is applied mechanically. It gives a position, and a position only means something in a sorted list.

How to check: count the values on each side of the answer. With $1$ there are no values below it and four above, while a median of five values has two on each side.

## Pitfalls at a Glance

The table below packages the most frequent errors into a single reference, pairing each mistake with the underlying confusion and the correct view.
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj14: {
  title: `Related Concepts`,
  content: `
The median connects to numerous other probability and statistics concepts.

## Other Measures of Central Tendency

[Mean (Expected Value)](!/probability/expected-value): The probability-weighted average of all values. Balances the distribution.

[Mode](!/probability/mode): The value with maximum probability or density. Identifies the peak.

These three measures work together to characterize where distributions center and how they're shaped.

## Measures of Dispersion

[Variance](!/probability/variance): Quantifies spread around the mean. High variance means values scatter widely.

Interquartile Range (IQR): Measures spread using quartiles: $Q_3 - Q_1$. Robust to outliers like the median.

The median reveals the center while dispersion measures reveal spread. Both are needed for complete distribution description.

## Percentiles and Quantiles

The median is the 50th percentile or 0.5-quantile. It generalizes to other probability thresholds:

Quartiles: $Q_1$ (25th), $Q_2$ (median), $Q_3$ (75th)

Deciles: 10th, 20th, ..., 90th percentiles

Any quantile $q$: solves $F(x) = q$

Percentiles divide probability by cumulative area; the median is the special case at 0.5.

## Cumulative Distribution Function

[CDF](!/probability/cdf): The median solves $F(m) = 0.5$.

The inverse CDF $F^{-1}$ maps probabilities to values: $m = F^{-1}(0.5)$.

Understanding the CDF is essential for finding medians.

## Probability Functions

[Probability Mass Function (PMF)](!/probability/probability-function/pmf): For discrete distributions, accumulating the PMF gives the CDF needed to find the median.

[Probability Density Function (PDF)](!/probability/probability-function/pdf): For continuous distributions, integrating the PDF to 0.5 locates the median.

The median depends on cumulative structure, not pointwise probabilities or densities directly.

## Skewness

Skewness measures asymmetry. The relative positions of median, [mean](!/probability/expected-value), and [mode](!/probability/mode) directly indicate skewness direction:

Right skew: mode $< $ median $< $ mean

Left skew: mean $< $ median $< $ mode

Symmetric unimodal: mode = median = mean

## Specific Distribution Families

[Discrete Distributions](!/probability/distributions/discrete): Binomial, Geometric, Poisson, and others each have characteristic median behaviors.

[Continuous Distributions](!/probability/distributions/continuous): Normal, Exponential, Beta, and others show diverse median patterns.

Understanding distribution-specific medians helps identify which model fits observed data.

## Robustness

The median is a robust statistic—resistant to outliers and extreme values.

Median Absolute Deviation (MAD): A robust measure of spread based on the median: $\\text{MAD} = \\text{median}(|X - \\text{median}(X)|)$.

Robust methods use the median as a foundational concept for estimation in contaminated data.

## Order Statistics

In a sample of size $n$, the median is the middle order statistic.

For odd $n$: median is the $\\frac{n+1}{2}$-th smallest value

For even $n$: median is the average of the $\\frac{n}{2}$-th and $\\frac{n}{2}+1$-th smallest values

Order statistics formalize ranking and selection procedures.

## Optimization

The median minimizes absolute deviation: $E[|X - m|]$ is minimized at the median.

The [mean](!/probability/expected-value) minimizes squared deviation: $E[(X - \\mu)^2]$ is minimized at the mean.

These optimization properties distinguish the two measures fundamentally.
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj15: {
    title: `Median at a Glance`,
    content: `The table below condenses the central facts about the median — what it is, how to compute it in the discrete and continuous cases, how it lines up against the mean and the mode, the properties that define it, and the contexts in which it is the right tool versus the wrong one — into a single quick-reference card.`,
    before: ``,
    after: ``,
    link: '',
  }
}

  const introContent = {
  id: "intro",
  title: "The Central Value by Position",
  content: `
Not all measures of central tendency are based on averaging. Some describe position rather than magnitude.

This page introduces the median as the value that divides a distribution into two equally weighted halves. It focuses on how the median is defined through ordering and cumulative probability, and why it remains stable even when extreme values distort other measures of center.`
}

// FAQ pass: the definition, mean-vs-median, how to find it and why it
// matters each name their own h2 (Definition and Concept, Median Mean and
// Mode Compared, How to Find the Median, Median in Practice). Kept the
// multiple-medians question, whose heading reads only "Special Cases and
// Edge Cases", and added the notation section's conventions — this page
// has more unsettled notation than any other in the section.
// FAQ pass 2026-10-31: kept all five. Added the |μ − m| ≤ σ bound (fact box
// under "Properties of the Median"), the half-life as a median (fact box
// under "Median, Mean, and Mode Compared") and the median of X² when X can
// be negative (pitfall under the monotonic-transformation property).
const faqQuestions = {
  obj1: {
    question: "Can a distribution have multiple medians?",
    answer: "Yes, though it takes a specific setup. A discrete distribution has several medians when the CDF steps from below 0.5 to above it and lands exactly on 0.5 along the way — the discrete uniform on {1,2,3,4} has medians at both 2 and 3. Continuous distributions are unique unless the CDF has a flat stretch at height 0.5.",
    sectionId: "11"
  },
  obj2: {
    question: "Is there a standard symbol for the median?",
    answer: "No — unlike the variance, which settled on σ² and Var, the median never adopted one symbol. You will meet median(X), Med(X), med(X), a bare m, x̃ for the sample version, and quantile spellings like Q₂. Careful technical writing states which convention it is using, and a reader should expect it to change between sources.",
    sectionId: "12"
  },
  obj3: {
    question: "Why does the discrete median need two inequalities instead of one equation?",
    answer: "Because the CDF of a discrete variable jumps rather than passing smoothly through 0.5, so F(m) = 0.5 usually has no solution at all. The pair P(X ≤ m) ≥ 0.5 and P(X ≥ m) ≥ 0.5 pins down the value the equation cannot reach. The same gap is why F⁻¹ is not a literal inverse for stepped or plateaued CDFs.",
    sectionId: "12"
  },
  obj4: {
    question: "Why do you average the two middle values when the sample size is even?",
    answer: "Because it is a convention, not a theorem. With an even count no single observation sits in the middle, and every value between the two central ones satisfies the median conditions equally well. Taking their average picks one representative from that whole interval. Other choices are defensible; the average is simply the one everyone agreed to use.",
    sectionId: "12"
  },
  obj5: {
    question: "Does the subscript in Q₂ mean the same as in Q₀.₅?",
    answer: "No — the two conventions count different things and happen to name the same value. Q₂ is the second of the three quartiles, so its subscript counts cut points. Q₀.₅ is the 0.5-quantile, so its subscript states a probability. Both land on the median, but reading one subscript as the other misidentifies every quantile except this one.",
    sectionId: "12"
  },
  obj6: {
    question: "How far apart can the mean and the median be?",
    answer: "At most one standard deviation: $|\\mu - m| \\le \\sigma$ for any variable with finite variance, however skewed. The chain is $|\\mu - m| \\le E|X - m| \\le E|X - \\mu| \\le \\sigma$, where the middle step holds because the median minimizes the average absolute distance. For the exponential with $\\lambda = 1$, the gap is $1 - \\ln 2 \\approx 0.31$, well inside $\\sigma = 1$.",
    sectionId: "6"
  },
  obj7: {
    question: "Is a half-life a median or a mean?",
    answer: "A median. The half-life of an isotope is the time by which half of a large sample has decayed, which is the median lifetime of one atom, $\\frac{\\ln 2}{\\lambda}$. The mean lifetime is $\\frac{1}{\\lambda}$, about $1.44$ half-lives, because the exponential lifetime has a long right tail: the few atoms that last much longer than the rest pull the average up.",
    sectionId: "5"
  },
  obj8: {
    question: "Is the median of X² the square of the median of X?",
    answer: "Only when squaring keeps the order, as it does for $X \\ge 0$; then a median of $5$ gives $25$. When $X$ takes both signs it fails: for $X$ uniform on $[-1, 1]$ the median is $0$, but $P(X^2 \\le t) = \\sqrt{t}$, which reaches $0.5$ at $t = 0.25$. Squaring folds both ends of $X$ onto the top of $X^2$, so the median of $X^2$ is $0.25$, not $0$.",
    sectionId: "6"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Median in Probability",
    "description": "Learn how median divides probability distributions in half. Understand median for discrete and continuous cases, robustness to outliers, and comparison with mean and mode.",
    "url": "https://www.learnmathclass.com/probability/median",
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
      "name": "Median"
    },
    "teaches": [
      "How median divides probability distributions at the 50th percentile",
      "Finding median in discrete and continuous distributions",
      "Difference between median, mean, and mode",
      "Median robustness to outliers and extreme values",
      "Median properties and transformation behavior",
      "Relationship between median, quartiles, and percentiles",
      "Median formulas for common probability distributions"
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
        "name": "Median in Probability",
        "item": "https://www.learnmathclass.com/probability/median"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const mdStep = (v, a, b, c, e) => ({ fn: () => v, from: a, to: b, ends: e || ['closed', 'open'], color: c || 'f' });
  const fpMedianFlat = { kind: 'pieces', svgTitle: 'CDF of the discrete uniform on 1, 2, 3, 4: it equals exactly 0.5 from 2 up to 3, so every value in [2, 3] is a median', xRange: [-0.5, 5], yRange: [0, 1.1], yStep: 0.25, xLetter: 'x', yLetter: 'F(x)',
    pieces: [mdStep(0, -0.5, 1, 'f', [null, 'open']), mdStep(0.25, 1, 2), mdStep(0.5, 2, 3, 'r'), mdStep(0.75, 3, 4), mdStep(1, 4, 5, 'f', ['closed', null]),
      { fn: () => 0.5, from: -0.5, to: -0.5, ends: [null, null], color: 'g', ghost: [[-0.5, 5]] }],
    vlines: [{ x: 2, label: '' }, { x: 3, label: '' }],
    notes: [{ x: 2.5, y: 0.5, text: 'F = 0.5 on [2, 3)', pos: 's', color: 'r' }, { x: 3.1, y: 0.33, text: 'P(X = k) = 1/4, k = 1..4', pos: 'e' }, { x: 3.1, y: 0.23, text: 'medians: all of [2, 3]', pos: 'e', color: 'r' }],
    caption: 'A flat stretch at 0.5: the median is not unique' };
  const fpMedianSkew = { kind: 'pieces', svgTitle: 'Exponential density with rate 1: mode 0, median ln 2 = 0.69, mean 1', xRange: [-0.2, 4], yRange: [0, 1.15], xStep: 1, yStep: 0.5, xLetter: 'x', yLetter: 'f(x)',
    pieces: [{ fn: (x) => Math.exp(-x), from: 0, to: 4, ends: ['closed', null], color: 'f', label: { text: 'f(x) = e^(−x)', x: 2.2, y: Math.exp(-2.2), pos: 'ne' } }],
    vlines: [{ x: Math.LN2, label: '' }, { x: 1, label: '' }],
    notes: [{ x: 0.05, y: 1.0, text: 'mode 0', pos: 'e', color: 'f' }, { x: Math.LN2, y: 1.1, text: 'median 0.69', pos: 'w', color: 'r' }, { x: 1, y: 1.1, text: 'mean 1', pos: 'e', color: 'g' }, { x: 1.6, y: 0.75, text: 'half the area left of 0.69', pos: 'e' }, { x: 1.6, y: 0.65, text: 'the long right tail pulls the mean', pos: 'e' }],
    caption: 'Right skew: mode < median < mean' };
  const conceptIntroFigures = {
    incomeTable: ciIncomeTable,
  };

  const demoUnits = {
    u_3_0: demoUnitFrame({
      svg: continuousCdfDiagrams.exponential,
      caption: 'Exponential CDF, lambda = 1: the median is where F crosses one half',
      text: 'For a continuous variable the CDF is a smooth increasing curve, so it crosses one half at exactly one point; for the exponential family that point is the natural logarithm of 2 over lambda, about 0.69, well below the mean of 1 because of the right tail. Move along the curve and find where the accumulated probability reaches one half on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    u_7_1: demoUnitFrame({
      svg: continuousCdfDiagrams.normal,
      caption: 'Normal CDF, mean 0, standard deviation 1',
      text: 'Finding a continuous median means solving F(m) equal to one half; for a symmetric density such as the normal the solution is the centre of symmetry, here 0, where the S-curve passes through one half. Skewed families put the median away from the mean. Read the crossing point on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    medianFlat: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMedianFlat),
      caption: 'A median interval',
      text: 'The CDF of the discrete uniform on {1, 2, 3, 4} climbs in steps of 1/4. At x = 2 it reaches exactly 0.5 and stays there until the jump at 3. Any m from 2 to 3 has P(X &#8804; m) &#8805; 0.5 and P(X &#8805; m) &#8805; 0.5, so both conditions hold along the whole flat stretch: 2, 3 and every value between them are medians.',
    }),
    medianSkew: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMedianSkew),
      caption: 'Mode, median and mean of a skewed density',
      text: 'The exponential density with rate 1 is highest at 0, so the mode is 0. Half of the area lies left of ln 2 &#8776; 0.69, which is the median. The mean is 1: the long right tail carries values far from 0, and the mean weighs their size while the median only counts how many lie on each side.',
    }),
  };

  // DecisionMaker + DecisionWalker (obj7): median-method-decision
  const medianMethodDecision = {
    header: {
      kicker: 'finding the median',
      title: 'Which way to the median?',
      lede: 'Data or a distribution first; for a distribution, discrete or continuous decides the method.',
    },
    start: 'what',
    nodes: {
      what: { question: 'What is given?', answers: [
        { label: 'sample data', to: 'odd' },
        { label: 'a distribution', to: 'kind' },
      ] },
      odd: { question: 'Is the sample size n odd?', hint: 'after sorting the values', answers: [
        { label: 'yes', to: 'middle' },
        { label: 'no', to: 'average' },
      ] },
      kind: { question: 'Discrete or continuous?', answers: [
        { label: 'discrete', to: 'cdfstep' },
        { label: 'continuous', to: 'sym' },
      ] },
      sym: { question: 'Symmetric?', answers: [
        { label: 'yes', to: 'centre' },
        { label: 'no', to: 'closed' },
      ] },
      closed: { question: 'Can F(m) = 0.5 be solved by algebra?', answers: [
        { label: 'yes', to: 'inverse' },
        { label: 'no', to: 'numeric' },
      ] },
    },
    outcomes: {
      middle: { title: 'The middle value', action: 'sort, then take $x_{(n+1)/2}$', example: '{3, 7, 1, 9, 5} → sorted {1, 3, 5, 7, 9} → 5', tone: 'done', link: { label: 'How to find the median', href: '/probability/median#7' } },
      average: { title: 'Average the two middle values', action: 'sort, then take $(x_{n/2} + x_{n/2+1})/2$', example: '{3, 7, 1, 9} → (3 + 7)/2 = 5', tone: 'done', link: { label: 'How to find the median', href: '/probability/median#7' } },
      cdfstep: { title: 'First k with F(k) ≥ 0.5', action: 'check both P(X ≤ k) ≥ 0.5 and P(X ≥ k) ≥ 0.5', example: 'binomial, n = 10, p = 0.5 → median 5', link: { label: 'Discrete distributions', href: '/probability/median#2' } },
      centre: { title: 'The centre of symmetry', action: 'no calculation needed', example: 'normal with mean μ → median μ', tone: 'done', link: { label: 'Continuous distributions', href: '/probability/median#3' } },
      inverse: { title: 'Solve F(m) = 0.5', action: 'use the inverse CDF: m = F⁻¹(0.5)', example: 'exponential with rate λ → m = ln(2)/λ', link: { label: 'Continuous distributions', href: '/probability/median#3' } },
      numeric: { title: 'Find the root numerically', action: 'bisection, Newton–Raphson, or a software quantile function', link: { label: 'Continuous distributions', href: '/probability/median#3' } },
    },
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'define', name: 'Finding the median', sub: 'The conditions a median must meet, for discrete and for continuous variables.', pairs: [
        [{ formula: '$P(X \\leq m) \\geq 0.5 \\quad \\text{and} \\quad P(X \\geq m) \\geq 0.5$', text: 'The discrete median needs both conditions, since the CDF may jump past one half; see [discrete distributions](!#2).' },
         { formula: '$F(m) = P(X \\leq m) = 0.5$', text: 'For a continuous variable the CDF crosses one half at the median, as [continuous distributions](!#3) shows.' }],
        [{ formula: '$\\displaystyle \\int_{-\\infty}^{m} f(x)dx = 0.5$', text: 'The same condition written with the density: half of the area lies to the left of $m$ ([continuous distributions](!#3)).' },
         { formula: '$\\displaystyle m = \\frac{\\ln(2)}{\\lambda}$', text: 'The exponential median, solved step by step in [how to find the median](!#7).' }],
      ] },
      { id: 'compare', name: 'Against the mean and the mode', sub: 'Where the three centres sit when a distribution is skewed; under symmetry they coincide.', pairs: [
        [{ formula: '$\\text{mode} < \\text{median} < \\text{mean}$', text: 'Right skew: the long tail of large values drags the mean furthest ([median, mean and mode compared](!#5)).' },
         { formula: '$\\text{mean} < \\text{median} < \\text{mode}$', text: 'Left skew reverses the order, from [the same comparison](!#5).' }],
      ] },
      { id: 'props', name: 'Properties', sub: 'How the median behaves under transformations and sums.', pairs: [
        [{ formula: '$\\text{median}(X) = \\arg\\min_m E[|X - m|]$', text: 'The median minimizes the average absolute distance, as [properties of the median](!#6) explains.' },
         { formula: '$\\text{median}(X) = c = \\text{mean}(X)$', text: 'For a distribution symmetric about $c$, median and mean coincide at the centre ([properties](!#6)).' }],
        [{ formula: '$\\text{median}(Y) = a \\cdot \\text{median}(X) + b$', text: 'For $Y = aX + b$ with $a \\neq 0$, the median shifts and scales with the data ([properties](!#6)).' },
         { formula: '$\\text{median}(g(X)) = g(\\text{median}(X))$', text: 'Holds for strictly monotonic $g$, which keeps the order of values, as [properties of the median](!#6) shows.' }],
        [{ formula: '$\\text{median}(X + Y) \\neq \\text{median}(X) + \\text{median}(Y)$', text: 'Medians do not add, even for independent variables ([properties](!#6)).' }, ''],
      ] },
      { id: 'percentiles', name: 'Percentiles', sub: 'The median as the 50th percentile, and the same idea at other levels.', pairs: [
        [{ formula: '$\\displaystyle P(X \\leq x_p) = \\frac{p}{100}$', text: 'The $p$-th percentile; the median is the case $p = 50$ ([median as the 50th percentile](!#8)).' },
         { formula: '$\\text{IQR} = Q_3 - Q_1$', text: 'The spread of the middle half of the distribution, centred at the median ([the 50th percentile](!#8)).' }],
        [{ formula: '$F(x_p) = p, \\quad x_p = F^{-1}(p)$', text: 'A continuous percentile solves the CDF equation or reads the inverse CDF, from [the 50th percentile](!#8).' },
         { formula: '$P(X \\leq x) \\geq p$', text: 'A discrete percentile is the smallest $x$ meeting this condition ([the 50th percentile](!#8)).' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the median of the exponential distribution" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Find', text: 'The median $m$ of the exponential distribution with rate $\\lambda$' },
    steps: [
      { math: '$1 - e^{-\\lambda m} = 0.5$', tag: 'CDF', why: 'The CDF is $F(x) = 1 - e^{-\\lambda x}$; setting $F(m) = 0.5$' },
      { math: '$e^{-\\lambda m} = 0.5$', tag: 'rearrange', why: 'Move the exponential to one side' },
      { math: '$m = \\frac{\\ln(2)}{\\lambda}$', tag: 'key step', key: true, why: 'Take the natural logarithm and divide by $-\\lambda$, using $\\ln(0.5) = -\\ln(2)$' },
    ],
    conclusion: { text: '$m = \\frac{\\ln(2)}{\\lambda} \\approx \\frac{0.693}{\\lambda}$' },
  };

   return {
      props:{
        pageTheorems,
    proofStepsData,
    formulaSummaryData,
    medianMethodDecision,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         centralTendencyComparisonData,
         obj4Table,
         obj6Table,
         obj10Table,
         obj11Table,
         obj13Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Median: 50th Percentile of Distributions | Learn Math Class",
        description: "Learn how median divides probability distributions in half. Understand median for discrete and continuous cases, robustness to outliers, and comparison with mean and mode.",
        keywords: keyWords.join(", "),
        url: "/probability/median",
         name: "Median in Probability"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function MedianPage({ pageTheorems,  proofStepsData, formulaSummaryData,medianMethodDecision, 
  seoData,
  sectionsContent,
  introContent,
  centralTendencyComparisonData,
  obj4Table,
  obj6Table,
  obj10Table,
  obj11Table,
  obj13Table,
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
        lead: `The average income of a group is supposed to describe a typical member.`,
        content: [
          `Five people earn $30$, $35$, $40$, $45$ and $50$ thousand. The mean, $40$ thousand, sits right in the middle.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Raise the top salary to 1000 thousand and the mean jumps to 230 — far above what four of the five people earn.`,
        content: [
          ciTable('incomeTable'),
          `One extreme value moved the mean by $190$ thousand. The middle value, $40$, did not move at all.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `A centre found by position ignores how extreme the extremes are.`,
        content: [
          `## Median as a Measure of Central Tendency`,
          `The median is one of three primary measures describing where a distribution centers, alongside the [mean](!/probability/expected-value) and [mode](!/probability/mode).`,
          `Unlike the mean, which balances all values through weighted averaging, the median simply identifies the middle position. It cares only about ranking values, not their magnitudes—making it resistant to extreme observations that would distort the mean.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **median** of a distribution is a value $m$ that splits its probability in half: $P(X \\le m) \\ge \\frac{1}{2}$ and $P(X \\ge m) \\ge \\frac{1}{2}$.`,
        formula: [
          `The **median** is the value that splits a [probability distribution](!/probability/distributions) exactly in half. It's the point where half the probability lies below and half lies above.`,
          `## What is the Median?`,
          `For any probability distribution, the median is the 50th percentile—the value $m$ that divides the total probability into two equal parts:`,
          `• **Discrete distributions**: The value $m$ where cumulative probability reaches or exceeds 0.5 from both directions
• **Continuous distributions**: The unique value $m$ where $P(X \\leq m) = 0.5$`,
          `If you draw [random variables](!/probability/random-variables) from the distribution repeatedly, half will fall below the median and half will fall above it.`,
        ],
        footer: `So for five equally likely incomes of $30$, $35$, $40$, $45$ and $1000$ thousand, the median is $40$ thousand: two values lie below it and two above.`,
      },
      {
        id: 'kind',
        lead: `The median reports the centre by position, so outliers cannot drag it.`,
        content: [
          `## Why the Median Matters`,
          `The median provides crucial insight into distribution structure:`,
          `• **Where is the center?** The median marks the probability midpoint
• **How symmetric is the distribution?** Comparing median to mean reveals skewness
• **Are there outliers?** The median stays stable when extreme values appear`,
          `For income data, housing prices, or any measurement prone to outliers, the median often represents the "typical" value better than the mean does.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The median and the mean answer different questions, and the median is not always a single value.`,
        content: [
          `## Median vs Other Measures`,
          `The median behaves distinctly from mean and mode:`,
          `• **Robustness**: Extreme values beyond the 50% threshold have zero influence
• **Unique when the CDF is strictly increasing**: Unlike the mode, which can be multiple or absent
• **May differ from mean**: Skewed distributions separate median and mean substantially
• **Interpretability**: Represents an achievable middle value, not an abstract balance point`,
          `The median complements mean and mode by revealing the distribution's center through probability division rather than probability weighting or probability concentration.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the median for discrete and continuous distributions, how they compare, the median against the mean and mode, its properties, how to find it, the 50th percentile, practical use, common distributions, special cases, common mistakes and related concepts.`,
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
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-medianFlat'} dangerouslySetInnerHTML={{ __html: demoUnits.medianFlat }} />,
          `A CDF that jumps past 0.5 instead, as for {1, 2, 3}, gives a single median.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrameV2
            key={'proof-steps-median-exponential-derivation-steps'}
            id="median-exponential-derivation-steps"
            title="Deriving the median of the exponential distribution"
            source="/probability/median"
            related={false}
            before={"The derivation above as a chain of steps, from the CDF condition to the formula."}
            after={"Taking logarithms in the last step frees $m$ from the exponent; the rate $\\lambda$ only rescales the result."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrameV2>,
          sectionsContent.obj3.afterProof,
                  <div key={'unit-u_3_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_3_0 }} />,
          `Discrete and continuous medians differ in exactly this uniqueness.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrameV2
            key={'feature-matrix-median-discrete-vs-continuous-median-matrix'}
            id="median-discrete-vs-continuous-median-matrix"
            title="Discrete vs Continuous Median"
            source="/probability/median"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrameV2>,
          `@academic[punchline:A strictly increasing CDF crosses one half once; a stepped CDF jumps past it, which is why discrete medians need two conditions.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'comparison'} style={{width:'80%',margin:'auto'}}>
           <GenericTable  tableData={centralTendencyComparisonData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          </div>,
          sectionsContent.obj5.after,
                  <div key={'unit-medianSkew'} dangerouslySetInnerHTML={{ __html: demoUnits.medianSkew }} />,
            `Mirror the density and the order reverses: mean < median < mode for left skew.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-median-minimizes-absolute-error'} id="median-minimizes-absolute-error" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrameV2
            key={'feature-matrix-median-properties-median-matrix'}
            id="median-properties-median-matrix"
            title="Properties of the Median"
            source="/probability/median"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-u_7_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_7_1 }} />,
          `The cases above as one map: sample data, a discrete distribution and a continuous one, with the continuous case split by how much algebra it needs.`,
          <DiagramFrameV2
            key={'obj7-decision'}
            id="median-method-decision"
            title="Which way to the median?"
            source="/probability/median"
          >
            <DecisionBox data={medianMethodDecision} />
          </DiagramFrameV2>,
          `Only the discrete route looks for an inequality instead of an equation. A discrete CDF jumps past $0.5$ rather than meeting it, so $F(m) = 0.5$ usually has no solution there; the [common mistakes](!#13) show what goes wrong when the continuous rule is used on a discrete variable.`,
          `The percentile view generalises this from one half to any level.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the median and mode of a distribution](!/probability/random-variables/methods/median-mode) →@`,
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
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrameV2
            key={'feature-matrix-median-median-common-distributions-matrix'}
            id="median-median-common-distributions-matrix"
            title="Median for Common Distributions"
            source="/probability/median"
            related={false}
          >
            <FeatureMatrix data={fm_obj10Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrameV2
            key={'feature-matrix-median-special-cases-edge-cases-matrix'}
            id="median-special-cases-edge-cases-matrix"
            title="Special Cases and Edge Cases"
            source="/probability/median"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'12',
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
            current={'/probability/median'}
          />,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrameV2
            key={'formula-summary'}
            id="probability-median-formula-summary"
            title="Median formulas"
            source="/probability/median"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrameV2
            key={'feature-matrix-median-common-mistakes-matrix'}
            id="median-common-mistakes-matrix"
            title="Common Mistakes"
            source="/probability/median"
            related={false}
          >
            <FeatureMatrix data={fm_obj13Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <DiagramFrameV2
            key={'concept-map-median-related'}
            id="median-related-concepts"
            title="Related Concepts"
            source="/probability/median"
            related={false}
          >
            <ConceptMap data={cm_medianRelated} variant="hub" />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <DiagramFrameV2
            key={'feature-matrix-median-median-at-glance-matrix'}
            id="median-median-at-glance-matrix"
            title="Median at a Glance"
            source="/probability/median"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
        title:`Median FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Median</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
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