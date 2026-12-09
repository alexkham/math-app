// Surfaced on the /probability hub via buildSectionData extraction.
// Kept at the very top: first match wins, and commented-out code below
// contains apostrophes that corrupt extraction further down the file.
const hubMeta = {
  name: 'Expected Value',
  hubDescription: "The expected value E(X) is the long-run average of a random variable, a probability-weighted average of its values. The page covers the intuition and notation, how to compute it for discrete and continuous variables, the expected value of a function, its properties including linearity, and worked examples.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="72" y2="40" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="44,40 39,50 49,50" fill="#854F0B"/><rect x="10" y="34" width="8" height="6" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="24" y="28" width="8" height="12" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="52" y="31" width="8" height="9" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="62" y="36" width="8" height="4" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="44" y="60" font-family="Georgia,serif" font-size="8" fill="#854F0B" text-anchor="middle" font-style="italic">E[X]</text><text x="40" y="74" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">balance point of the values</text></svg>`,
}

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import GenericTable from '@/app/components/generic-table/GenericTable'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//   'expected value',
//   'expectation',
//   'expected value formula',
//   'mean of a random variable',
//   'how to calculate expected value',
//   'expected value pmf',
//   'expected value pdf',
//   'expected value of a function',
//   'expected value of a sum',
//   'linearity of expectation'
// ];

//  const generalTable=`
//  <table style="border-collapse: collapse; margin: 20px auto; font-family: Arial, sans-serif; font-size: 16px;">
//   <thead>
//     <tr style="background-color: #f0f0f0;">
//       <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">x (value of X)</th>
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
//  `

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the weighted average of all values of $X$
// - [Conditional Expectation](!/probability/definitions#conditional_expectation) — $E[X \\mid Y = y]$, expected value given information
// - [Moment](!/probability/definitions#moment) — $E[X^k]$, a numerical summary of distribution shape
// - [Random Variable](!/probability/definitions#random_variable) — the object whose expectation is computed
// - [Probability Mass Function](!/probability/definitions#probability_mass_function) — weights in the discrete expectation sum
// - [Probability Density Function](!/probability/definitions#probability_density_function) — weights in the continuous expectation integral`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },
 

//     intuition:{
//       title:`**The Intuition Behind Expected Value**`,
//       content:`
// The simplest way to think about expected value is as the **long-run average** of a [random variable](!/probability/random-variables).
// If you could run the same random experiment again and again, the results would fluctuate from trial
// to trial, but the average of all outcomes would settle around a single number. That number is the
// expected value.

// For [discrete random variables](!/probability/random-variables#types), this average is formed by giving more weight to outcomes that are more likely.
// For [continuous variables](!/probability/random-variables#types), the density curve shows where values tend to concentrate, and the expected
// value reflects the balance point of that curve.

// The value that occurs most often and the expected value are not necessarily the same.
// In fact, the expected value might not match any specific outcome at all.
// It is simply the number that reflects the overall behavior of the distribution — a kind of “center of gravity” for probability.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     notation:{
//       title:`**Notation We Use for Expected Value**`,
//       content:`
// When we talk about expected value, a few symbols appear again and again.  
// Here is what they mean in plain language, without the formal overload.

// $E(X)$ or $𝔼[X]$ — the expected value of the random variable $X$.  
// This is the most common way to write “the long-run average of $X$.”

// $Σ$ (the summation sign) — used in the discrete case.  
// It tells us we are adding together the contributions from all possible values of $X$,
// each weighted by its probability.

// $∫$ (the integral sign) — used in the continuous case.  
// It represents adding up contributions continuously along the density curve.

// $p(x)$ — the probability that $X$ takes the value x (for discrete variables).  
// This comes from the PMF.

// $f(x)$ — the probability density at x (for continuous variables).  
// It shows where values tend to concentrate.

// $E[g(X)]$ — the expected value of some function of $X$.  
// This appears when computing variance, powers of $X$, or transformations.

// All of these symbols simply help express the same idea:  
// expected value is a weighted average based on the probability function of the variable.

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

// `,
//       before:``,
//       after:``,
  
//     },
  
//     calculate:{
  
//       title:`**How to Calculate Expected Value**`,
//       content:`
// Expected value is always computed the same way: we take each possible value of the [random variable](!/probability/random-variables), give it the weight it deserves based on its probability, and combine all those weighted contributions into a single average. The only difference between discrete and continuous variables is how we perform this combination.

// **Discrete Random Variables (using empirical/tabulated probabilities)-general case**  
// When probabilities are obtained from data or observations rather than a formula, we still compute expected value as a weighted sum. Each observed value $x_i$ is multiplied by its corresponding probability $P(X = x_i)$, and these products are summed.

// This gives the formula:
// $$E[X] = \\sum_{i} x_i \\cdot P(X = x_i)$$

// or equivalently, using $p_i$ to denote the probability of outcome $i$:

// $$E[X] = \\sum_{i} x_i \\cdot p_i$$

// This is the same weighted average principle, but applied to a specific set of values and their empirically determined probabilities—such as those found in a probability table or derived from experimental data.

// **Discrete Random Variables (using a PMF)**  
// For discrete variables, we use a weighted sum: multiply each value $x$ by its probability $p(x)$, then add all these products together. 

// This gives the formula:
// $$E(X) = Σ x · p(x)$$

// It is simply a probability-weighted average of all possible outcomes.

// **Continuous Random Variables (using a PDF)**  
// For continuous variables, we replace the weighted sum with a weighted integral: multiply each x by its density $f(x)$, and integrate over all possible values. 

// This gives the formula: 

// $$E(X) = ∫ x · f(x) dx$$ 

// Here, the density $f(x)$ plays a role similar to $p(x)$, except probabilities come from the area under the curve rather than point values.

// In both cases, the underlying idea is identical: expected value is the average of all possible outcomes, each weighted by how likely it is.

// **Special Formulas for Common Distributions**  
// Every well-known probability distribution—both discrete and continuous—comes with its own closed-form formula for expected value. These formulas are derived once from the summation or integral definitions and then reused to make calculations much faster. For example, the binomial distribution has $E(X) = np$, the geometric has $E(X) = 1/p$, and the exponential has $E(X) = 1/λ$. Using these established results saves time and avoids repeating long sums or integrals each time.

// `,
//       before:``,
//       after:``,
  
//     },
//     function:{
//       title:`**Expected Value of a Function**`,
//       content:`
// Sometimes we are not interested in the expected value of $X$ itself, but in the expected value of some function of $X$. This happens in many situations: when computing variance, when working with powers of $X$, when modeling profits or losses, or any time we transform the random variable into something new. The idea is exactly the same as before: we weight the values of $g(X)$ by the probability function of $X$.

// **Discrete Case**  
// For discrete variables, we take all possible values of $X$, apply the function $g$ to each one, multiply by the probability $p(x)$, and add the results. The formula is $E[g(X)] = Σ g(x) · p(x)$. This gives the long-run average of the transformed quantity $g(X)$.

// **Continuous Case**  
// For continuous variables, we do the same but with an integral instead of a sum. We multiply $g(x)$ by the density $f(x)$ and integrate across all possible values. The formula is $E[g(X)] = ∫ g(x) f(x) dx$. The density determines how much each transformed value contributes to the final average.

// Expected value of a function is a fundamental idea because it appears everywhere: in variance, in risk analysis, in moments of distributions, and in many applied calculations where the quantity of interest is built from $X$ rather than $X$ itself.
// `,
//       before:``,
//       after:``,
  
//     },


//     properties:{
  
//       title:`**Properties of Expected Value**`,
//       content:`
// Expected value follows a small set of structural rules that make it one of the most useful ideas in probability. These properties describe how expectation behaves when random variables are combined or transformed, and they allow many calculations to be broken into simpler parts.

// **Linearity of Expectation (Expected Value of a Sum)**  
// The most important property is linearity: $E(X + Y) = E(X) + E(Y)$. This works for any random variables, even if they are dependent. The idea extends to any number of variables: $E(X1 + X2 + ... + Xn) = E(X1) + E(X2) + ... + E(Xn)$. Linearity is what allows us to compute the average of a complicated expression by breaking it into smaller pieces whose expectations are known.

// **Scaling and Shifting**  
// If we multiply a random variable by a constant or shift it by adding a constant, the expected value behaves in a predictable way:
//  $E(aX + b) = aE(X) + b$. 
// This shows how expectation responds to changes of units, rescaling, or adding fixed adjustments.

// **Expectation of a Product (Independence Case)**  
// For independent variables, expectation interacts cleanly with multiplication: $E(XY) = E(X)E(Y)$. This is not true in general when X and Y are dependent, but it is an important special case that appears often in probability and statistics.

// **When Expected Value Exists**  
// Expected value is not guaranteed to be finite for every distribution. Some distributions, such as the Cauchy distribution, have no defined expected value because the integral diverges. This reminds us that expectation is a mathematical quantity that depends on the shape and behavior of the probability function.

// These properties make expectation a powerful tool: they let us simplify expressions, evaluate combinations of random variables, and understand how averages behave under transformations.
// `,
//       before:``,
//       after:``,
  
//     },
//     sum:{
  
//       title:`**Expected Value of a Sum**`,
//       content:`
// A key fact about expected value is that it adds up cleanly when random variables are added. If we combine two random variables by adding them, the expected value of the total is simply the sum of their individual expected values. In symbols, $E(X + Y) = E(X) + E(Y)$. This rule works whether the variables are independent or dependent, which makes it unusually powerful.

// The same idea extends to any number of variables: $E(X1 + X2 + ... + Xn) = E(X1) + E(X2) + ... + E(Xn)$. This property allows complicated expressions to be handled piece by piece, turning difficult problems into simple ones whose individual expectations are easy to compute. Because of this, linearity of expectation is one of the most widely used tools in probability.
// `,
//       before:``,
//       after:``,
  
//     },
//     examples:{
  
//       title:`**Examples of Expected Value**`,
//       content:`
// These short examples show how expected value works for different types of random variables. They are not full derivations, just quick illustrations of the idea.

// **Fair Die**  
// A fair six-sided die has outcomes 1 through 6, all equally likely. The expected value is the average of these values with equal weights, which gives $E(X) = 3.5$. This number does not need to be one of the outcomes.

// **Bernoulli** $(p)$  
// A Bernoulli variable takes the value $1$ with probability $p$ and $0$ with probability $1 − p$. The expected value is $E(X) = p$, reflecting the long-run proportion of successes.

// **Exponential** $(λ)$  
// An exponential distribution with rate λ has expected value $E(X) = 1/λ$. This gives the average waiting time between events in many real-world models.

// **Simple Profit Model**  
// If a game pays +10 with probability 0.2 and −4 with probability 0.8, the expected profit is E(X) = 10·0.2 + (−4)·0.8 = −1.2. This tells you the average change in wealth per play over the long run.

// These examples highlight how expected value captures the broad tendency of a random variable, whether the situation is discrete, continuous, or based on a practical scenario.
// `,
//       before:``,
//       after:``,
  
//     },
//     related:{
  
//       title:`**Relation to Other Probability Concepts**`,
//       content:`
// Expected value sits at the center of many other ideas in probability. It is the quantity used to define variance, since variance measures how far values tend to deviate from the expected value. It also appears in the law of large numbers, which explains why averages from repeated experiments settle near E(X). Many probability distributions are summarized by their mean, and formulas for standard distributions highlight this connection.

// Expected value also links directly to more advanced topics. The expected value of a function is used in risk calculations, moment methods, and the analysis of transformed variables. In statistics, expectation provides the foundation for covariance, correlation, regression, and many estimation techniques. Because of these relationships, understanding expected value is essential for moving deeper into both probability and statistics.
// `,
//       before:``,
//       after:``,
  
//     },
//     general:{
  
//       title:`**Calculating Expected Value: General Case**`,
//       content:`
  
//       `,
//       before:`
//       To calculate an expected value, we start with two ingredients:

// * a [random variable](!/probability/random-variables), which assigns numerical values to outcomes of an experiment,
// * a [probability function](!/probability/probability-function), which assigns a probability to each possible value of that variable.

// In this example, the probability function is **not given by a formula**. Instead, it is obtained **empirically**: probabilities are estimated from observed frequencies of outcomes in repeated, similar situations. This is common in practice when a theoretical model is not assumed in advance.

// ### Example

// Suppose we define some [discrete random variable](!/probability/random-variables#types) (X) as the number of items sold in a small shop on a given morning. Based on past observations, the probabilities are summarized as follows:
    

// `,
//       after:`
// ### Here:

// * ($X$) is the **random variable**,
// * the row of probabilities defines its **probability mass function**, constructed from data rather than a closed-form expression.

// The expected value is calculated by multiplying each value by its probability and summing:

// $$E[X] = 0\\cdot0.1 + 1\\cdot0.3 + 2\\cdot0.4 + 3\\cdot0.2 = 1.7$$

// ### Intuition :

// This calculation can be read as a **balance**: values that occur more often pull the average toward themselves, while rare values have little influence. If this morning were repeated many times under similar conditions, the average number of items sold would stabilize near (1.7).

// In case of [continuous random variable](!/probability/random-variables#types), the same idea applies, but probabilities are replaced by a density and the sum becomes an integral. That case is handled separately later.

// In both discrete and continuous settings, the underlying calculation principle is identical: values are weighted by how likely they are to occur. The distinction between the two cases lies only in the mathematical operation used to carry out this weighting—a sum for discrete variables and an integral for continuous ones—not in the idea of expected value itself.


//       `,
  
//     },
//     discrete:{
  
//       title:`**Expected Value for Discrete Random Variables (PMF)**`,
//       content:`
//       When a discrete random variable is described by a probability mass function given in formula form, the expected value is computed directly from that function rather than from listed probabilities. In this setting, each possible value of the random variable is weighted by the probability assigned to it by the PMF.

// If a discrete random variable $X$ has probability mass function $p(x)=P(X=x)$, its expected value is defined by

// $$E[X]=∑x⋅p(x)$$

// The summation runs over all values in the support of $X$. The PMF provides the weights, and the summation combines all weighted contributions into a single number.

// This formulation is especially useful when probabilities follow a clear rule or pattern, allowing the expected value to be computed algebraically rather than by listing outcomes individually. In later sections, this definition will be applied to specific distributions, where substituting the corresponding PMF into the sum leads to closed-form results.
     
// `,
//       before:``,
//       after:``,
//       example:`
//     **Expected Value for Discrete Random Variables (PMF) — Formula-Based Example**

// Let a discrete random variable $X$ take the values $1, 2, 3, 4$, and suppose its probability mass function is defined by the formula

// $$p(x) = P(X = x) = \\frac{x}{10}, \\quad x = 1, 2, 3, 4.$$

// (Indeed, $\\frac{1+2+3+4}{10} = 1$, so this is a valid PMF.)

// Using the definition of expected value for a discrete random variable,

// $$E[X] = \\sum_{x} x \\cdot p(x),$$

// we substitute the PMF formula directly:

// $$E[X] = \\sum_{x=1}^{4} x \\cdot \\frac{x}{10} = \\frac{1}{10} \\sum_{x=1}^{4} x^2.$$

// Now compute the sum:

// $$E[X] = \\frac{1}{10}(1^2 + 2^2 + 3^2 + 4^2) = \\frac{1}{10}(1 + 4 + 9 + 16) = \\frac{30}{10} = 3.$$

// This example shows how expected value can be calculated directly from a probability function formula, without listing probabilities individually. The structure of the PMF determines the calculation.
      
//       `,
  
//     },
//     continuous:{
  
//       title:`**Continuous Random Variables (using a PDF)**  `,
//       content:`
// When a continuous random variable is described by a probability density function given in formula form, the expected value is computed directly from that function using integration. In this setting, each possible value of the random variable is weighted by the density assigned to it by the PDF.

// If a continuous random variable $X$ has probability density function $f(x)$, its expected value is defined by

// $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$

// The integral runs over all values in the support of $X$. The PDF provides the weights, and the integration combines all weighted contributions into a single number.

// This formulation is especially useful when densities follow a clear rule or pattern, allowing the expected value to be computed algebraically rather than by approximating with discrete intervals. In later sections, this definition will be applied to specific distributions, where substituting the corresponding PDF into the integral leads to closed-form results.

// **Expected Value for Continuous Random Variables (PDF) — Formula-Based Example**

// Let a continuous random variable $X$ be defined on the interval $[0, 2]$, and suppose its probability density function is defined by the formula

// $$f(x) = \\frac{x}{2}, \\quad 0 \\leq x \\leq 2.$$

// (Indeed, $\\int_{0}^{2} \\frac{x}{2} \\, dx = \\frac{1}{2} \\cdot \\frac{x^2}{2} \\bigg|_{0}^{2} = \\frac{4}{4} = 1$, so this is a valid PDF.)

// Using the definition of expected value for a continuous random variable,

// $$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx,$$

// we substitute the PDF formula directly:

// $$E[X] = \\int_{0}^{2} x \\cdot \\frac{x}{2} \\, dx = \\frac{1}{2} \\int_{0}^{2} x^2 \\, dx.$$

// Now compute the integral:

// $$E[X] = \\frac{1}{2} \\cdot \\frac{x^3}{3} \\bigg|_{0}^{2} = \\frac{1}{2} \\cdot \\frac{8}{3} = \\frac{4}{3} \\approx 1.33.$$

// This example shows how expected value can be calculated directly from a probability density function formula, without approximating with discrete intervals. The structure of the PDF determines the calculation.
      
//       `,
//       before:``,
//       after:``,
  
//     },
//     individualdist:{
//   title:`**Expected Value Formulas for Specific Distributions**`,
//   content:`
// Unlike the general case where probabilities are empirical or tabulated, or cases where we work directly from a PMF or PDF formula, specific probability distributions have pre-derived expected value formulas that bypass the need for summation or integration.

// Each standard probability distribution has a derived formula for its expected value. These formulas come from applying the general definitions—summation for discrete cases, integration for continuous ones—to the specific probability functions that define each distribution.

// Once derived, these formulas become standard results that can be used directly without repeating the original calculations. For instance:


// `,
//   before:``,
//   after:`
// The normal distribution is typically presented with its mean $μ$ already given as a parameter, so $E(X) = μ$ by definition.

// Using these established formulas makes calculations immediate. Instead of setting up integrals or sums from scratch, you simply identify the distribution type and its parameters, then apply the corresponding formula. This approach is both faster and less error-prone, especially when working with well-known distributions in applied problems.
// `,
// },
//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
  
//   }


//   const introContent = {
//   id: "intro",
//   title: "Understanding Expected Value",
//   content: `
// Expected value is the number that describes the long-run average outcome of a random variable.If you could repeat the same random experiment over and over, the expected value tells you what the results would settle around on average.

// It works the same way for:

// • discrete random variables (like dice, counts, or outcomes from models), and  
// • continuous random variables (like time, distance, or measurements), 

// even though the way we calculate it differs.

// Expected value is one of the most important ideas in probability.It connects the outcome of a random experiment to the overall behavior of a distribution and
// provides the foundation for variance, covariance, risk calculations, and many principles in probability and statistics.
// `
// }


// const discreteExpectedValueFormulasData = {
//   tableTitle: 'Expected Value Formulas for Discrete Distributions',
//   rows: [
//     {
//       distribution: '[Discrete Uniform](!/probability/distributions/discrete/uniform#6)',
//       formula: `E[X]=\\frac{a + b}{2}`,
//       parameters: '$a$ = minimum value, $b$ = maximum value'
//     },
//     {
//       distribution: '[Binomial](!/probability/distributions/discrete/binomial#6)',
//       formula: 'E[X] = np',
//       parameters: '$n$ = number of trials, $p$ = probability of success'
//     },
//     {
//       distribution: '[Geometric](!/probability/distributions/discrete/geometric#6)',
//       formula: 'E[X] = \\frac{1}{p}',
//       parameters: '$p$ = probability of success on each trial'
//     },
//     {
//       distribution: '[Negative Binomial](!/probability/distributions/discrete/negative-binomial#6)',
//       formula: 'E[X] = \\frac{r}{p}',
//       parameters: '$r$ = number of successes needed, $p$ = probability of success'
//     },
//     {
//       distribution: '[Hypergeometric](!/probability/distributions/discrete/hypergeometric#6)',
//       formula: 'E[X] = n\\frac{K}{N}',
//       parameters: '$n$ = sample size, $K$ = successes in population, $N$ = population size'
//     },
//     {
//       distribution: '[Poisson](!/probability/distributions/discrete/poisson#6)',
//       formula: 'E[X] = \\lambda',
//       parameters: '$\\lambda$ = average rate of occurrence per interval'
//     }
//   ]
// };


// const continuousExpectedValueFormulasData = {
//   tableTitle: 'Expected Value Formulas for Continuous Distributions',
//   rows: [
//     {
//       distribution: '[Continuous Uniform](!/probability/distributions/continuous/uniform#7)',
//       formula: 'E[X] = \\frac{a + b}{2}',
//       parameters: '$a$ = lower bound of interval, $b$ = upper bound of interval'
//     },
//     {
//       distribution: '[Exponential](!/probability/distributions/continuous/exponential#7)',
//       formula: 'E[X] = \\frac{1}{\\lambda}',
//       parameters: '$\\lambda$ = rate parameter (events per unit time)'
//     },
//     {
//       distribution: '[Normal](!/probability/distributions/continuous/normal#7)',
//       formula: 'E[X] = \\mu',
//       parameters: '$\\mu$ = mean (location parameter), $\\sigma^2$ = variance'
//     }
//   ]
// };






//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          generalTable,
//          discreteExpectedValueFormulasData,
//          continuousExpectedValueFormulasData,
//           seoData: {
//         title: "Expected Value Page | Learn Math Class",
//         description: "Metadescription",
//         keywords: keyWords.join(", "),
//         url: "/probability/expected-value",
//          name: "name"
//       },
        
//        }
//     }
//    }

// export default function ExpectedValuePage({seoData,sectionsContent , introContent,generalTable,
//   discreteExpectedValueFormulasData,continuousExpectedValueFormulasData,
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
//         id:'intuition',
//         title:sectionsContent.intuition.title,
//         link:'',
//         content:[
//             sectionsContent.intuition.content,
//         ]
//     },
//     {
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:'',
//         content:[
//             sectionsContent.notation.content,
//         ]
//     },
//     {
//         id:'calculate',
//         title:sectionsContent.calculate.title,
//         link:'',
//         content:[
//             sectionsContent.calculate.content,
//         ]
//     },
//      {
//         id:'general',
//         title:sectionsContent.general.title,
//         link:'',
//         content:[
//           sectionsContent.general.before,         
//            <div style={{transform:'scale(1.15)'}} dangerouslySetInnerHTML={{ __html: generalTable }} key="table" />,
//             sectionsContent.general.after,
//         ]
//     },
//      {
//         id:'discrete',
//         title:sectionsContent.discrete.title,
//         link:'',
//         content:[
//           sectionsContent.discrete.content,
//           sectionsContent.discrete.example,
//         ]
//     },
//      {
//         id:'continuous',
//         title:sectionsContent.continuous.title,
//         link:'',
//         content:[
//           sectionsContent.continuous.content,
//         ]
//     },
//      {
//         id:'individualdist',
//         title:sectionsContent.individualdist.title,
//         link:'',
//         content:[
//           sectionsContent.individualdist.content,
//             <GenericTable key={'discrete-expected-values'} tableData={discreteExpectedValueFormulasData} theme='lightBlue'
//           cellFontSize={'16px'}
//           headerFontSize={'18px'}/>,
         
//             <GenericTable key={'continuous-expected-values'} tableData={continuousExpectedValueFormulasData} theme='lightBlue'
//           cellFontSize={'16px'}
//           headerFontSize={'18px'}/>,
//           sectionsContent.individualdist.after,
//         ]
//     },
//      {
//         id:'properties',
//         title:sectionsContent.properties.title,
//         link:'',
//         content:[
//             sectionsContent.properties.content,
//         ]
//     },
//     {
//         id:'function',
//         title:sectionsContent.function.title,
//         link:'',
//         content:[
//             sectionsContent.function.content,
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
//         id:'examples',
//         title:sectionsContent.examples.title,
//         link:'',
//         content:[
//             sectionsContent.examples.content,
//         ]
//     },
//     {
//         id:'related',
//         title:sectionsContent.related.title,
//         link:'',
//         content:[
//             sectionsContent.related.content,
//         ]
//     },
//     // {
//     //     id:'',
//     //     title:'',
//     //     link:'',
//     //     content:''
//     // },
//     // {
//     //     id:'',
//     //     title:'',
//     //     link:'',
//     //     content:''
//     // },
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
//       __html: JSON.stringify({
//         "@context": "https://schema.org",
//         "@type": "WebPage",
//         "name": seoData.name,
//         "description": seoData.description,
//         "keywords": seoData.keywords,
//         "url": `https://www.learnmathclass.com${seoData.url}`,
//         "dateModified": new Date().toISOString(),
//         "inLanguage": "en-US",
//         "mainEntity": {
//           "@type": "Article",
//           "name": seoData.name,
//           "dateModified": new Date().toISOString(),
//           "author": {
//             "@type": "Organization",
//             "name": "Learn Math Class"
//           }
//         }
//       })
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Expected Value</h1>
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



// tables-optimized: v4 | 2026-05-23 | 3 tables (properties aggregation, examples aggregation, capstone summary)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import GenericTable from '@/app/components/generic-table/GenericTable'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import weightedExpectedValueDiagrams from '@/app/components/probability/expected-value/weightedExpectedValueDiagrams'
import discreteExpectedValueDiagrams from '@/app/components/probability/expected-value/discreteExpectedValueDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probSpreadNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-expectation-spread'

// FeatureMatrix 2026-11-14: replaces the table propertiesTable ("**Properties of Expected Value**"); converted from the table's own cells.
const fm_propertiesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"Linearity (sum)","values":{"c1":"E(X + Y) = E(X) + E(Y); extends to any number of variables","c2":"holds even when X and Y are dependent"}},{"id":"r2","name":"Scaling and shifting","values":{"c1":"E(aX + b) = a · E(X) + b","c2":"predicts the response of E to rescaling and unit changes"}},{"id":"r3","name":"Constants","values":{"c1":"E(c) = c","c2":"a constant random variable is its own expectation"}},{"id":"r4","name":"Product under [independence](!/probability/independence)","values":{"c1":"E(XY) = E(X) · E(Y) when X, Y are independent","c2":"not generally true under dependence"}},{"id":"r5","name":"Monotonicity","values":{"c1":"if X ≤ Y always, then E(X) ≤ E(Y)","c2":"order-preserving"}},{"id":"r6","name":"Existence","values":{"c1":"the sum or integral defining E(X) may diverge","c2":"e.g., Cauchy distribution has no finite expected value"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table examplesTable ("**Examples of Expected Value**"); converted from the table's own cells.
const fm_examplesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Setup","features":[{"id":"c1","name":"Calculation","type":"text"},{"id":"c2","name":"E[X]","type":"text"}],"items":[{"id":"r1","name":"Fair six-sided die","values":{"c1":"(1 + 2 + 3 + 4 + 5 + 6) / 6","c2":"3.5 (not a face of the die)"}},{"id":"r2","name":"Bernoulli(p)","values":{"c1":"1 · p + 0 · (1 − p)","c2":"p (long-run success rate)"}},{"id":"r3","name":"Exponential(λ)","values":{"c1":"∫₀$^{∞}$ x · λ e$^{-λx}$ dx","c2":"1 / λ (average waiting time)"}},{"id":"r4","name":"Game: +10 with prob 0.2, −4 with prob 0.8","values":{"c1":"10 · 0.2 + (−4) · 0.8","c2":"−1.2 (average loss per play)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite", here: "#calculate" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the expected value of a sum", href: "/probability/random-variables/methods#linearity-of-expectation", desc: "The variable is a sum or a linear combination of variables whose means you know: $X + Y$, $3X - 2Y + 5$, the total of $n$ dice. It holds whether or not the variables are independent.", level: "atomic" },
      { skill: "Find the variance of a random variable", href: "/probability/random-variables/methods/variance", desc: "Find the mean, then the mean of the square, and subtract: $E[X^2] - (E[X])^2$.", level: "composite" },
      { skill: "Find an expected count with indicator variables", href: "/probability/random-variables/methods/indicator-variables", desc: "Write the count as a sum of 0-1 indicators, use $E[I] = P(A)$, and add by linearity.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/expected-value')

  const keyWords = [
  'expected value',
  'expectation',
  'expected value formula',
  'mean of a random variable',
  'how to calculate expected value',
  'expected value pmf',
  'expected value pdf',
  'expected value of a function',
  'expected value of a sum',
  'linearity of expectation'
];

 const generalTable=`
 <table style="border-collapse: collapse; margin: 20px auto; font-family: Arial, sans-serif; font-size: 16px;">
  <thead>
    <tr style="background-color: #f0f0f0;">
      <th style="border: 1px solid #ddd; padding: 8px 12px; text-align: center;">x (value of X)</th>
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

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- V4 TABLES ----------

  // properties — aggregation: structural rules of expectation
  const propertiesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linearity (sum)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(X + Y) = E(X) + E(Y); extends to any number of variables</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">holds even when X and Y are dependent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling and shifting</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(aX + b) = a · E(X) + b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">predicts the response of E to rescaling and unit changes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constants</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(c) = c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a constant random variable is its own expectation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product under <a href="/probability/independence" style="${linkStyle}">independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(XY) = E(X) · E(Y) when X, Y are independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not generally true under dependence</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if X ≤ Y always, then E(X) ≤ E(Y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">order-preserving</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Existence</td>
      <td style="padding: 12px 15px; color: #34495e;">the sum or integral defining E(X) may diverge</td>
      <td style="padding: 12px 15px; color: #34495e;">e.g., Cauchy distribution has no finite expected value</td>
    </tr>
  </tbody>
</table>
`

  // examples — aggregation: worked cases
  const examplesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Setup</th>
      <th style="${tableHeaders.aggregation}">Calculation</th>
      <th style="${tableHeaders.aggregation}">E[X]</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Fair six-sided die</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1 + 2 + 3 + 4 + 5 + 6) / 6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3.5 (not a face of the die)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bernoulli(p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 · p + 0 · (1 − p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p (long-run success rate)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponential(λ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∫<sub>0</sub><sup>∞</sup> x · λ e<sup>−λx</sup> dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / λ (average waiting time)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Game: +10 with prob 0.2, −4 with prob 0.8</td>
      <td style="padding: 12px 15px; color: #34495e;">10 · 0.2 + (−4) · 0.8</td>
      <td style="padding: 12px 15px; color: #34495e;">−1.2 (average loss per play)</td>
    </tr>
  </tbody>
</table>
`

  // capstone — summary: Expected Value at a Glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Note / example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the long-run average — the &quot;center of gravity&quot; of a random variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">need not equal any actual outcome (fair die: 3.5)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = ∑ x · p(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum over the support of the <a href="/probability/probability-function/pmf" style="${linkStyle}">PMF</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] = ∫ x · f(x) dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integral against the <a href="/probability/probability-function/pdf" style="${linkStyle}">PDF</a> over the support</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Function of X</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[g(X)] = ∑ g(x) · p(x) or ∫ g(x) · f(x) dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">foundation of <a href="/probability/variance" style="${linkStyle}">variance</a> and higher moments</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linearity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(X + Y) = E(X) + E(Y), with no independence required</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the single most-used property of expectation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling and shifting</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(aX + b) = a · E(X) + b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">predictable behavior under unit changes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product under <a href="/probability/independence" style="${linkStyle}">independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E(XY) = E(X) · E(Y) when X, Y are independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">does <em>not</em> hold under dependence</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">When it fails to exist</td>
      <td style="padding: 12px 15px; color: #34495e;">the sum or integral diverges</td>
      <td style="padding: 12px 15px; color: #34495e;">Cauchy distribution has no finite mean</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section "intuition") — template D, comparison.
    // Running instance: a fair die against a game paying $10 with probability
    // 0.1 and costing $1 otherwise. Old intuition text (three paragraphs, no
    // widgets) is kept in sectionsContent.intuition, unused, and reused
    // verbatim; the pull-right demo frame with its line is carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciDieTable = ciTableOpen(['face', '1', '2', '3', '4', '5', '6']) +
      ciRow(['probability', '1/6', '1/6', '1/6', '1/6', '1/6', '1/6'], { last: true }) +
      '</tbody></table>'
    const ciGameTable = ciTableOpen(['outcome', 'value', 'probability', 'value × probability']) +
      ciRow(['win', '+$10', '0.1', '+$1.00']) +
      ciRow(['lose', '−$1', '0.9', '−$0.90'], { shade: true }) +
      ciRow(['plain average of the values', '(10 − 1) ÷ 2 = $4.50', '', 'ignores how often each happens'], { color: '#a4243b', cols: [1, 3] }) +
      ciRow(['weighted by probability', '', '', '1.00 − 0.90 = $0.10'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
      '</tbody></table>'
    const ciSpreadTable = ciTableOpen(['game', 'outcomes', 'expected value']) +
      ciRow(['A (above)', '+$10 or −$1', '$0.10']) +
      ciRow(['B', '+$0.10 every time', '$0.10'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the weighted average of all values of $X$
- [Conditional Expectation](!/probability/definitions#conditional_expectation) — $E[X \\mid Y = y]$, expected value given information
- [Moment](!/probability/definitions#moment) — $E[X^k]$, a numerical summary of distribution shape
- [Random Variable](!/probability/definitions#random_variable) — the object whose expectation is computed
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — weights in the discrete expectation sum
- [Probability Density Function](!/probability/definitions#probability_density_function) — weights in the continuous expectation integral`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
 

    intuition:{
      title:`**The Intuition Behind Expected Value**`,
      content:`
The simplest way to think about expected value is as the **long-run average** of a [random variable](!/probability/random-variables).
If you could run the same random experiment again and again, the results would fluctuate from trial
to trial, but the average of all outcomes would settle around a single number. That number is the
expected value.

For [discrete random variables](!/probability/random-variables#types), this average is formed by giving more weight to outcomes that are more likely.
For [continuous variables](!/probability/random-variables#types), the density curve shows where values tend to concentrate, and the expected
value reflects the balance point of that curve.

The value that occurs most often and the expected value are not necessarily the same.
In fact, the expected value might not match any specific outcome at all.
It is simply the number that reflects the overall behavior of the distribution — a kind of “center of gravity” for probability.
`,
      before:``,
      after:``,
  
  
    },
    notation:{
      title:`Expected Value Notation`,
      lead:`One operator with three costumes, a Greek letter that names its output, and a bracket that quietly wraps a whole transformation. Every mark here is catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$X$, $x$, $p(x)$ and $f(x)$ are owned by the [probability function](!/probability/probability-function#notation); the summation $\\sum$ that performs the discrete average by [binomial expansion notation](!/combinatorics/binomial-theorem#notation) and the integral $\\int$ by [definite integrals](!/calculus/integrals/definite#2).`,
      entries:[
        {
          id:'e-operator',
          tex:`$E[X]$ · $E(X)$ · $\\mathbb{E}[X]$`,
          read:`the expected value of X; the expectation of X`,
          means:`An operator, not a function of a number: $E$ consumes a whole random variable and returns a single number — the probability-weighted average that **How to Calculate Expected Value** below computes. Square brackets are the usual dress precisely because the contents are an object, not an argument.`,
          cases:`The three spellings are interchangeable — parentheses $E(X)$ in elementary texts, blackboard-bold $\\mathbb{E}[X]$ in probability theory and finance, plain $E[X]$ almost everywhere else; a subscript names the distribution when several are in play, $E_P[X]$.`,
          confusedWith:`A likely or typical value. The expectation need not be attainable: a fair die has $E[X] = 3.5$, a value it never shows — "expected" names the long-run average, not an outcome to expect.`,
        },
        {
          id:'mu-parameter',
          tex:`$\\mu$`,
          read:`mu — the mean`,
          means:`The Greek letter names the same number from the parameter side: $\\mu = E[X]$. Where $E[\\cdot]$ is the operation, $\\mu$ is the resulting constant — which is why distributions are declared with it, as in $N(\\mu, \\sigma^2)$.`,
          cases:`Subscripts disambiguate when several variables appear — $\\mu_X$, $\\mu_Y$ — and the letter pairs with $\\sigma$ from [variance](!/probability/variance) as the standard parameter duo.`,
          confusedWith:`The sample mean $\\bar{x}$. Greek letters name the true, unknown population values; Latin letters with hats or bars name estimates computed from data — the [two-hats convention](!/linear-algebra/vectors/magnitude#notation) draws the same line in statistics.`,
        },
        {
          id:'e-of-g',
          tex:`$E[g(X)]$`,
          read:`the expected value of g of X`,
          means:`The bracket wraps a transformed variable: $g(X)$ is itself a random variable, so its expectation is computed by weighting $g(x)$ — not $x$ — against the same probabilities. This is what makes $E[X^2]$ available to the [variance](!/probability/variance) formula.`,
          cases:`Linearity is the property the notation invites and only partly grants: $E[aX + b] = aE[X] + b$ always holds, which is why constants slide out of the brackets freely.`,
          confusedWith:`$g(E[X])$. Applying the function to the average is not the same as averaging the function — $E[X^2] \\ne (E[X])^2$, and the gap between them is exactly the variance; swapping the two is the most consequential error the notation permits.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
  
    calculate:{
  
      title:`**How to Calculate Expected Value**`,
      content:`
Expected value is always computed the same way: we take each possible value of the [random variable](!/probability/random-variables), give it the weight it deserves based on its probability, and combine all those weighted contributions into a single average. The only difference between discrete and continuous variables is how we perform this combination.

**Discrete Random Variables (using empirical/tabulated probabilities)-general case**  
When probabilities are obtained from data or observations rather than a formula, we still compute expected value as a weighted sum. Each observed value $x_i$ is multiplied by its corresponding probability $P(X = x_i)$, and these products are summed.

This gives the formula:
@academic[formula_callout:**How to Calculate Expected Value**
$$E[X] = \\sum_{i} x_i \\cdot P(X = x_i)$$]@

or equivalently, using $p_i$ to denote the probability of outcome $i$:

@academic[formula_callout:**How to Calculate Expected Value**
$$E[X] = \\sum_{i} x_i \\cdot p_i$$]@

This is the same weighted average principle, but applied to a specific set of values and their empirically determined probabilities—such as those found in a probability table or derived from experimental data.

**Discrete Random Variables (using a PMF)**  
For discrete variables, we use a weighted sum: multiply each value $x$ by its probability $p(x)$, then add all these products together. 

This gives the formula:
@academic[formula_callout:**How to Calculate Expected Value**
$$E(X) = Σ x · p(x)$$]@

It is simply a probability-weighted average of all possible outcomes.

**Continuous Random Variables (using a PDF)**  
For continuous variables, we replace the weighted sum with a weighted integral: multiply each x by its density $f(x)$, and integrate over all possible values. 

This gives the formula: 

@academic[formula_callout:**How to Calculate Expected Value**
$$E(X) = ∫ x · f(x) dx$$ ]@

Here, the density $f(x)$ plays a role similar to $p(x)$, except probabilities come from the area under the curve rather than point values.

In both cases, the underlying idea is identical: expected value is the average of all possible outcomes, each weighted by how likely it is.

**Special Formulas for Common Distributions**  
Every well-known probability distribution—both discrete and continuous—comes with its own closed-form formula for expected value. These formulas are derived once from the summation or integral definitions and then reused to make calculations much faster. For example, the binomial distribution has $E(X) = np$, the geometric has $E(X) = 1/p$, and the exponential has $E(X) = 1/λ$. Using these established results saves time and avoids repeating long sums or integrals each time.

To compute an expected value from your own values and probabilities, use the [expected value calculator](!/probability/calculators/expected-value/direct-data).

`,
      before:``,
      after:``,
  
    },
    function:{
      title:`**Expected Value of a Function**`,
      content:`
Sometimes we are not interested in the expected value of $X$ itself, but in the expected value of some function of $X$. This happens in many situations: when computing variance, when working with powers of $X$, when modeling profits or losses, or any time we transform the random variable into something new. The idea is exactly the same as before: we weight the values of $g(X)$ by the probability function of $X$.

**Discrete Case**  
For discrete variables, we take all possible values of $X$, apply the function $g$ to each one, multiply by the probability $p(x)$, and add the results. The formula is $E[g(X)] = Σ g(x) · p(x)$.`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This gives the long-run average of the transformed quantity $g(X)$.

**Continuous Case**  
For continuous variables, we do the same but with an integral instead of a sum. We multiply $g(x)$ by the density $f(x)$ and integrate across all possible values. The formula is $E[g(X)] = ∫ g(x) f(x) dx$.


@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The density determines how much each transformed value contributes to the final average.

@academic[pitfall,aside:true,width:35%:Applying the function to the mean
Computing $E[X^2]$ as $(E[X])^2$ squares the average instead of averaging the squares: for a fair die it gives $3.5^2 = 12.25$. Weighting $x^2$ by $\\frac{1}{6}$ gives $E[X^2] = \\frac{91}{6} \\approx 15.17$.
[Read more](!#pitfall-applying-the-function-to-the-mean)]@

Expected value of a function is a fundamental idea because it appears everywhere: in variance, in risk analysis, in moments of distributions, and in many applied calculations where the quantity of interest is built from $X$ rather than $X$ itself.

Choosing $g(X) = e^{tX}$ gives the moment generating function, and $g(X) = X^k$ gives the $k$th moment:

@academic[formula_callout:MGF Definition
$$M_X(t) = E\\!\\left[e^{tX}\\right]$$
/probability/formulas#mgf_definition]@`,
  contentAfterRule2AfterRule3: ``,
  contentAfterRule2AfterRule3AfterRule4: `
@academic[formula_callout:kth Moment
$$E[X^k]$$
/probability/formulas#kth_moment]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Expectation can also be taken given the value of another variable:

@academic[formula_callout:Conditional Expectation Definition
$$E[X \\mid Y = y] = \\sum_{x} x\\,p_{X \\mid Y}(x \\mid y) \\quad \\text{or} \\quad \\int x\\,f_{X \\mid Y}(x \\mid y)\\,dx$$
/probability/formulas#conditional_expectation_definition]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[punchline:To average $g(X)$, weight each $g(x)$ by the probability of $x$; the distribution of $g(X)$ itself is never needed.]@
`,
      before:``,
      after:``,
  
    },


    properties:{
  
      title:`**Properties of Expected Value**`,
      content:`
Expected value follows a small set of structural rules that make it one of the most useful ideas in probability. These properties describe how expectation behaves when random variables are combined or transformed, and they allow many calculations to be broken into simpler parts.

**Linearity of Expectation (Expected Value of a Sum)**  
The most important property is linearity: $E(X + Y) = E(X) + E(Y)$. This works for any random variables, even if they are dependent. The idea extends to any number of variables: $E(X1 + X2 + ... + Xn) = E(X1) + E(X2) + ... + E(Xn)$. Linearity is what allows us to compute the average of a complicated expression by breaking it into smaller pieces whose expectations are known.

**Scaling and Shifting**  
If we multiply a random variable by a constant or shift it by adding a constant, the expected value behaves in a predictable way:
 $E(aX + b) = aE(X) + b$. 
This shows how expectation responds to changes of units, rescaling, or adding fixed adjustments.

**Expected value of a constant**  
A constant has no randomness, so its expected value is the constant itself:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**Expectation of a Product (Independence Case)**  
For independent variables, expectation interacts cleanly with multiplication: $E(XY) = E(X)E(Y)$. This is not true in general when X and Y are dependent, but it is an important special case that appears often in probability and statistics.

**Law of Iterated Expectation**  
Averaging the conditional expectation over $Y$ recovers the overall expectation:`,
  contentAfterRule1AfterRule5: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


**When Expected Value Exists**  
Expected value is not guaranteed to be finite for every distribution. Some distributions, such as the Cauchy distribution, have no defined expected value because the integral diverges. This reminds us that expectation is a mathematical quantity that depends on the shape and behavior of the probability function.

These properties make expectation a powerful tool: they let us simplify expressions, evaluate combinations of random variables, and understand how averages behave under transformations.

The rules above can be lined up as a single reference, pairing each property with its statement and a brief note about when it applies.
`,
      before:``,
      after:``,
  
    },
    sum:{
  
      title:`**Expected Value of a Sum**`,
      content:`
A key fact about expected value is that it adds up cleanly when random variables are added. If we combine two random variables by adding them, the expected value of the total is simply the sum of their individual expected values. In symbols, $E(X + Y) = E(X) + E(Y)$. This rule works whether the variables are independent or dependent, which makes it unusually powerful.

More generally, for constants $a$ and $b$:


@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


The same idea extends to any number of variables: $E(X1 + X2 + ... + Xn) = E(X1) + E(X2) + ... + E(Xn)$. This property allows complicated expressions to be handled piece by piece, turning difficult problems into simple ones whose individual expectations are easy to compute. Because of this, linearity of expectation is one of the most widely used tools in probability.

Waiting times are a natural place to use it. The number of rolls a die needs before every face has shown up can be cut into stages, one for each new face, and each stage is a geometric wait whose mean $\\frac{1}{p}$ appears in the table of standard formulas above. The stages are not equally long, but the total wait is simply their sum.

@academic[punchline:The average of a total is the total of the averages, whether or not the parts depend on each other.]@
`,
      before:``,
      after:``,
  
    },
    examples:{
  
      title:`**Examples of Expected Value**`,
      content:`
These short examples show how expected value works for different types of random variables. They are not full derivations, just quick illustrations of the idea.

**Fair Die**  
A fair six-sided die has outcomes 1 through 6, all equally likely. The expected value is the average of these values with equal weights, which gives $E(X) = 3.5$. This number does not need to be one of the outcomes.

**Bernoulli** $(p)$  
A Bernoulli variable takes the value $1$ with probability $p$ and $0$ with probability $1 − p$. The expected value is $E(X) = p$, reflecting the long-run proportion of successes.

**Exponential** $(λ)$  
An exponential distribution with rate λ has expected value $E(X) = 1/λ$. This gives the average waiting time between events in many real-world models.

**Simple Profit Model**  
If a game pays +10 with probability 0.2 and −4 with probability 0.8, the expected profit is E(X) = 10·0.2 + (−4)·0.8 = −1.2. This tells you the average change in wealth per play over the long run.

These examples highlight how expected value captures the broad tendency of a random variable, whether the situation is discrete, continuous, or based on a practical scenario.

The four cases above can be lined up with their calculation and final value side by side.
`,
      before:``,
      after:``,
  
    },
    related:{
  
      title:`**Relation to Other Probability Concepts**`,
      content:`
Expected value sits at the center of many other ideas in probability. It is the quantity used to define variance, since variance measures how far values tend to deviate from the expected value. It also appears in the law of large numbers, which explains why averages from repeated experiments settle near E(X). Many probability distributions are summarized by their mean, and formulas for standard distributions highlight this connection.

Expected value also links directly to more advanced topics. The expected value of a function is used in risk calculations, moment methods, and the analysis of transformed variables. In statistics, expectation provides the foundation for covariance, correlation, regression, and many estimation techniques. Because of these relationships, understanding expected value is essential for moving deeper into both probability and statistics.
`,
      before:``,
      after:``,
  
    },
    general:{
  
      title:`**Calculating Expected Value: General Case**`,
      content:`
  
      `,
      before:`
      To calculate an expected value, we start with two ingredients:

* a [random variable](!/probability/random-variables), which assigns numerical values to outcomes of an experiment,
* a [probability function](!/probability/probability-function), which assigns a probability to each possible value of that variable.

In this example, the probability function is **not given by a formula**. Instead, it is obtained **empirically**: probabilities are estimated from observed frequencies of outcomes in repeated, similar situations. This is common in practice when a theoretical model is not assumed in advance.

### Example

Suppose we define some [discrete random variable](!/probability/random-variables#types) (X) as the number of items sold in a small shop on a given morning. Based on past observations, the probabilities are summarized as follows:
    

`,
      after:`
### Here:

* ($X$) is the **random variable**,
* the row of probabilities defines its **probability mass function**, constructed from data rather than a closed-form expression.

The expected value is calculated by multiplying each value by its probability and summing:

@academic[formula_callout:**Calculating Expected Value: General Case**
$$E[X] = 0\\cdot0.1 + 1\\cdot0.3 + 2\\cdot0.4 + 3\\cdot0.2 = 1.7$$]@

### Intuition :

@academic[pitfall,aside:true,width:35%:Averaging the values without weights
Adding the values and dividing by their count gives $\\frac{0 + 1 + 2 + 3}{4} = 1.5$, as if every value were equally likely. Weighted by the probabilities, $E[X] = 1.7$.
[Read more](!#pitfall-averaging-the-values-without-weights)]@

This calculation can be read as a **balance**: values that occur more often pull the average toward themselves, while rare values have little influence. If this morning were repeated many times under similar conditions, the average number of items sold would stabilize near (1.7).

In case of [continuous random variable](!/probability/random-variables#types), the same idea applies, but probabilities are replaced by a density and the sum becomes an integral. That case is handled separately later.

In both discrete and continuous settings, the underlying calculation principle is identical: values are weighted by how likely they are to occur. The distinction between the two cases lies only in the mathematical operation used to carry out this weighting—a sum for discrete variables and an integral for continuous ones—not in the idea of expected value itself.


      `,
  
    },
    discrete:{
  
      title:`**Expected Value for Discrete Random Variables (PMF)**`,
      content:`
      When a discrete random variable is described by a probability mass function given in formula form, the expected value is computed directly from that function rather than from listed probabilities. In this setting, each possible value of the random variable is weighted by the probability assigned to it by the PMF.

If a discrete random variable $X$ has probability mass function $p(x)=P(X=x)$, its expected value is defined by

@academic[formula_callout:Expected Value (Discrete)
$$E[X]=∑x⋅p(x)$$
/probability/formulas#expected_value_discrete]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The summation runs over all values in the support of $X$. The PMF provides the weights, and the summation combines all weighted contributions into a single number.

This formulation is especially useful when probabilities follow a clear rule or pattern, allowing the expected value to be computed algebraically rather than by listing outcomes individually. In later sections, this definition will be applied to specific distributions, where substituting the corresponding PMF into the sum leads to closed-form results.
     
`,
      before:``,
      after:``,
      example:`
    **Expected Value for Discrete Random Variables (PMF) — Formula-Based Example**

Let a discrete random variable $X$ take the values $1, 2, 3, 4$, and suppose its probability mass function is defined by the formula

@academic[formula_callout:**Expected Value for Discrete Random Variables (PMF)**
$$p(x) = P(X = x) = \\frac{x}{10}, \\quad x = 1, 2, 3, 4.$$]@

(Indeed, $\\frac{1+2+3+4}{10} = 1$, so this is a valid PMF.)

Using the definition of expected value for a discrete random variable,

@academic[formula_callout:**Expected Value for Discrete Random Variables (PMF)**
$$E[X] = \\sum_{x} x \\cdot p(x),$$]@

we substitute the PMF formula directly:

@academic[formula_callout:**Expected Value for Discrete Random Variables (PMF)**
$$E[X] = \\sum_{x=1}^{4} x \\cdot \\frac{x}{10} = \\frac{1}{10} \\sum_{x=1}^{4} x^2.$$]@

Now compute the sum:

@academic[formula_callout:**Expected Value for Discrete Random Variables (PMF)**
$$E[X] = \\frac{1}{10}(1^2 + 2^2 + 3^2 + 4^2) = \\frac{1}{10}(1 + 4 + 9 + 16) = \\frac{30}{10} = 3.$$]@

This example shows how expected value can be calculated directly from a probability function formula, without listing probabilities individually. The structure of the PMF determines the calculation.
      
      `,
  
    },
    continuous:{
  
      title:`**Continuous Random Variables (using a PDF)**  `,
      content:`
When a continuous random variable is described by a probability density function given in formula form, the expected value is computed directly from that function using integration. In this setting, each possible value of the random variable is weighted by the density assigned to it by the PDF.

If a continuous random variable $X$ has probability density function $f(x)$, its expected value is defined by

@academic[formula_callout:Expected Value (Continuous)
$$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$$
/probability/formulas#expected_value_continuous]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The integral runs over all values in the support of $X$. The PDF provides the weights, and the integration combines all weighted contributions into a single number.

This formulation is especially useful when densities follow a clear rule or pattern, allowing the expected value to be computed algebraically rather than by approximating with discrete intervals. In later sections, this definition will be applied to specific distributions, where substituting the corresponding PDF into the integral leads to closed-form results.

**Expected Value for Continuous Random Variables (PDF) — Formula-Based Example**

Let a continuous random variable $X$ be defined on the interval $[0, 2]$, and suppose its probability density function is defined by the formula

@academic[formula_callout:**Continuous Random Variables (using a PDF)**
$$f(x) = \\frac{x}{2}, \\quad 0 \\leq x \\leq 2.$$]@

(Indeed, $\\int_{0}^{2} \\frac{x}{2} \\, dx = \\frac{1}{2} \\cdot \\frac{x^2}{2} \\bigg|_{0}^{2} = \\frac{4}{4} = 1$, so this is a valid PDF.)

Using the definition of expected value for a continuous random variable,

@academic[formula_callout:**Continuous Random Variables (using a PDF)**
$$E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx,$$]@

we substitute the PDF formula directly:

@academic[formula_callout:**Continuous Random Variables (using a PDF)**
$$E[X] = \\int_{0}^{2} x \\cdot \\frac{x}{2} \\, dx = \\frac{1}{2} \\int_{0}^{2} x^2 \\, dx.$$]@

Now compute the integral:

@academic[formula_callout:**Continuous Random Variables (using a PDF)**
$$E[X] = \\frac{1}{2} \\cdot \\frac{x^3}{3} \\bigg|_{0}^{2} = \\frac{1}{2} \\cdot \\frac{8}{3} = \\frac{4}{3} \\approx 1.33.$$]@

@academic[pitfall,aside:true,width:35%:Integrating the density alone
Leaving out the factor $x$ gives $\\int_{0}^{2} \\frac{x}{2} \\, dx = 1$, the total probability, which is the same for every density. With the factor, $E[X] = \\int_{0}^{2} x \\cdot \\frac{x}{2} \\, dx = \\frac{4}{3}$.
[Read more](!#pitfall-integrating-the-density-alone)]@

The example uses two integrals over the same interval $[0, 2]$ with the same density. The first, in the validity check, confirms that the area under $f(x)$ is $1$. The second, which produces the expected value, carries one more factor in its integrand.

This example shows how expected value can be calculated directly from a probability density function formula, without approximating with discrete intervals. The structure of the PDF determines the calculation.
      
      `,
      before:``,
      after:``,
  
    },
    individualdist:{
  title:`**Expected Value Formulas for Specific Distributions**`,
  content:`
Unlike the general case where probabilities are empirical or tabulated, or cases where we work directly from a PMF or PDF formula, specific probability distributions have pre-derived expected value formulas that bypass the need for summation or integration.

Each standard probability distribution has a derived formula for its expected value. These formulas come from applying the general definitions—summation for discrete cases, integration for continuous ones—to the specific probability functions that define each distribution.

Once derived, these formulas become standard results that can be used directly without repeating the original calculations. For instance:


`,
  before:``,
  after:`
The normal distribution is typically presented with its mean $μ$ already given as a parameter, so $E(X) = μ$ by definition.

@academic[pitfall,aside:true,width:35%:Using 1/p for the number of failures
Applying $E[X] = \\frac{1}{p}$ when $X$ counts the failures before the first success gives $4$ for $p = 0.25$. That formula counts the trials, the success included; the failures have mean $\\frac{1-p}{p} = 3$.
[Read more](!#pitfall-using-1-p-for-the-number-of-failures)]@

Using these established formulas makes calculations immediate. Instead of setting up integrals or sums from scratch, you simply identify the distribution type and its parameters, then apply the corresponding formula. This approach is both faster and less error-prone, especially when working with well-known distributions in applied problems.
`,
},
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    capstone:{
      title:`**Expected Value at a Glance**`,
      content:`This summary condenses expected value into eight rows. Each row names an aspect with a short note and a link to the section that explains it, gives its statement, and adds a note or an example.

It starts with what expected value is, a long-run average that need not be a possible outcome, and the two defining formulas, a sum against the PMF and an integral against the PDF. The expectation of a function of the variable follows, then the structural properties: linearity with no independence required, scaling and shifting, and the product rule, which holds only for independent variables. The last row names when the expected value fails to exist.`,
      formulaSheetAfter: `Linearity is the property to reach for first: it splits a hard expectation into easy pieces with no conditions at all. The product rule is the opposite case and needs independence, so check that before multiplying two expectations.`,
      before:``,
      after:``,
    },
    obj6:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip leaves a weight or a factor out of the average. The values are weighted by their probabilities, the integral for $E[X]$ includes the factor $x$, the number of failures before the first success has mean $\\frac{1 - p}{p}$, not $\\frac{1}{p}$, and $E[g(X)]$ applies $g$ to each value before averaging. Trying a simple case such as $p = 1$, or checking that the variance comes out non-negative, catches each slip.`,
    },
  
  }


  const introContent = {
  id: "intro",
  title: "Understanding Expected Value",
  content: `
Expected value is the number that describes the long-run average outcome of a random variable. If you could repeat the same random experiment over and over, the expected value tells you what the results would settle around on average.

It works the same way for:

• discrete random variables (like dice, counts, or outcomes from models), and  
• continuous random variables (like time, distance, or measurements), 

even though the way we calculate it differs.

Expected value is one of the most important ideas in probability. It connects the outcome of a random experiment to the overall behavior of a distribution and
provides the foundation for variance, covariance, risk calculations, and many principles in probability and statistics.
`
}


const discreteExpectedValueFormulasData = {
  tableTitle: 'Expected Value Formulas for Discrete Distributions',
  rows: [
    {
      distribution: '[Discrete Uniform](!/probability/distributions/discrete/uniform#6)',
      formula: `E[X]=\\frac{a + b}{2}`,
      parameters: '$a$ = minimum value, $b$ = maximum value'
    },
    {
      distribution: '[Binomial](!/probability/distributions/discrete/binomial#6)',
      formula: 'E[X] = np',
      parameters: '$n$ = number of trials, $p$ = probability of success'
    },
    {
      distribution: '[Geometric](!/probability/distributions/discrete/geometric#6)',
      formula: 'E[X] = \\frac{1}{p}',
      parameters: '$p$ = probability of success on each trial'
    },
    {
      distribution: '[Negative Binomial](!/probability/distributions/discrete/negative-binomial#6)',
      formula: 'E[X] = \\frac{r}{p}',
      parameters: '$r$ = number of successes needed, $p$ = probability of success'
    },
    {
      distribution: '[Hypergeometric](!/probability/distributions/discrete/hypergeometric#6)',
      formula: 'E[X] = n\\frac{K}{N}',
      parameters: '$n$ = sample size, $K$ = successes in population, $N$ = population size'
    },
    {
      distribution: '[Poisson](!/probability/distributions/discrete/poisson#6)',
      formula: 'E[X] = \\lambda',
      parameters: '$\\lambda$ = average rate of occurrence per interval'
    }
  ]
};


const continuousExpectedValueFormulasData = {
  tableTitle: 'Expected Value Formulas for Continuous Distributions',
  rows: [
    {
      distribution: '[Continuous Uniform](!/probability/distributions/continuous/uniform#7)',
      formula: 'E[X] = \\frac{a + b}{2}',
      parameters: '$a$ = lower bound of interval, $b$ = upper bound of interval'
    },
    {
      distribution: '[Exponential](!/probability/distributions/continuous/exponential#7)',
      formula: 'E[X] = \\frac{1}{\\lambda}',
      parameters: '$\\lambda$ = rate parameter (events per unit time)'
    },
    {
      distribution: '[Normal](!/probability/distributions/continuous/normal#7)',
      formula: 'E[X] = \\mu',
      parameters: '$\\mu$ = mean (location parameter), $\\sigma^2$ = variance'
    }
  ]
};







  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const evPx = (x) => (x - 0) / 18 * 388;
  const base = { kind: 'pieces' };
  const fpEvProfit = { ...base, svgTitle: 'A game paying +10 with probability 0.2 and -4 with probability 0.8: the balance point is -1.2', xRange: [-6, 12], yRange: [0, 1], xStep: 2, yStep: 5, yLetter: ' ', xLetter: 'x',
    pieces: [{ fn: () => 0, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [] }],
    yBars: [{ from: 0, to: 0.8, color: 'f', dx: evPx(-4) }, { from: 0, to: 0.2, color: 'f', dx: evPx(10) }],
    vlines: [{ x: -1.2, label: '' }],
    notes: [{ x: -1.3, y: 0.95, text: 'E[X] = −1.2', pos: 'w', color: 'r' }, { x: -3.6, y: 0.82, text: 'P = 0.8', pos: 'e' }, { x: 10.4, y: 0.24, text: 'P = 0.2', pos: 'w' }, { x: 1.5, y: 0.6, text: '10 · 0.2 + (−4) · 0.8', pos: 'e' }, { x: 1.5, y: 0.52, text: '= 2 − 3.2 = −1.2', pos: 'e', color: 'r' }],
    caption: 'The balance point, not an outcome: no play ever pays −1.2' };
  const fpEvDensity = { ...base, svgTitle: 'Density f(x) = x/2 on [0, 2]: the mean 4/3 lies right of the midpoint 1', xRange: [-0.2, 2.6], yRange: [0, 1.2], xStep: 0.5, yStep: 0.5, xLetter: 'x', yLetter: 'f(x)',
    pieces: [{ fn: (x) => x / 2, from: 0, to: 2, ends: [null, 'closed'], color: 'f', label: { text: 'f(x) = x/2', x: 0.7, y: 0.35, pos: 'nw' } }],
    vlines: [{ x: 1, label: '' }, { x: 4 / 3, label: '' }],
    notes: [{ x: 0.97, y: 1.12, text: 'midpoint 1', pos: 'w' }, { x: 1.36, y: 1.12, text: 'E[X] = 4/3', pos: 'e', color: 'r' }, { x: 1.45, y: 0.35, text: 'more weight on the right', pos: 'e' }, { x: 1.45, y: 0.27, text: 'pulls the mean right', pos: 'e' }],
    caption: 'The mean 4/3 sits right of the midpoint 1' };
  const conceptIntroFigures = {
    dieTable: ciDieTable,
    gameTable: ciGameTable,
    spreadTable: ciSpreadTable,
  };

  const demoUnits = {
    u_intuition_0: demoUnitFrame({
      svg: weightedExpectedValueDiagrams['pull-right'],
      caption: 'A distribution pulled to the right: the mean follows the weight',
      text: 'The expected value is a balance point: values with more probability pull it toward them, so when the heavy bars sit on the right the marked mean moves right of the simple average of the values. Long-run averages of repeated draws settle at that balance point. Drag the weights and watch the mean shift on the',
      href: '/probability/visual-tools/expected-value/weighted',
      linkText: 'weighted expected value visualizer',
    }),
    u_discrete_1: demoUnitFrame({
      svg: discreteExpectedValueDiagrams.opening,
      caption: 'A discrete distribution with E[X] = 3.4',
      text: 'Each value contributes its value times its probability, and the bars here add up to an expected value of 3.4. Moving one slider changes one probability and renormalises the rest, so the mean moves toward whichever value gained weight. Drag a slider and watch the sum update on the',
      href: '/probability/visual-tools/expected-value/discrete',
      linkText: 'discrete expected value visualizer',
    }),
    evProfit: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEvProfit),
      caption: 'The profit game\'s balance point',
      text: 'The simple profit model from the examples: lose 4 with probability 0.8, win 10 with probability 0.2. Put a weight on each outcome as tall as its probability and E[X] is the point where the axis balances: 10 &#183; 0.2 + (&#8722;4) &#183; 0.8 = &#8722;1.2. No single play ever pays &#8722;1.2; it is the average loss per play over many plays.',
    }),
    evDensity: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEvDensity),
      caption: 'Mean of the density x/2',
      text: 'The density f(x) = x/2 on [0, 2] from the example above. It rises to the right, so more of the probability lies near 2 than near 0. The balance point is therefore right of the midpoint 1: integrating x &#183; f(x) gives E[X] = 4/3 &#8776; 1.33.',
    }),
  };

  const expectedValueCases = {
    prefaceTitle: 'Always a weighted average',
    preface: 'Expected value is always computed the same way: each possible value is weighted by its probability and the weighted values are combined. Only the way of combining changes with the type of random variable.',
    conclusionTitle: 'Takeaway',
    conclusion: 'In both cases the idea is identical: the average of all possible outcomes, each weighted by how likely it is.',
    parent: {
      kicker: 'Expected value',
      formula: '$E[X]$',
      splitBy: 'the type of random variable',
    },
    cases: [
      {
        id: 'discrete', condition: 'discrete',
        count: { n: 'Σ' },
        headline: 'Weighted sum',
        desc: 'multiply each value by its probability and add; works for a PMF or for tabulated probabilities',
        formula: '$E[X] = \\sum_{i} x_i \\cdot P(X = x_i)$',
      },
      {
        id: 'continuous', condition: 'continuous',
        count: { n: '∫' },
        headline: 'Weighted integral',
        desc: 'multiply each $x$ by its density and integrate; probabilities come from area under the curve',
        formula: '$E(X) = \\int x \\cdot f(x)\\,dx$',
      },
    ],
  };

  // PropertySheet (properties): expectation-properties
  const expectationProperties = {
    header: {
      kicker: 'expected value',
      title: 'Which properties need what',
      lede: 'Linearity needs nothing; the product rule needs independence; the mean itself must exist.',
    },
    labels: { more: 'Example', detailsTitle: '' },
    verdicts: {
      always: { label: 'Always', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
      indep: { label: 'If independent', color: '#06357A', bg: '#e8eefc', mark: 'half' },
      exists: { label: 'If it exists', color: '#475569', bg: '#e2e8f0', mark: 'dot' },
    },
    groups: [{ properties: [
      { id: 'lin', name: 'Linearity', verdict: 'always', statement: '$E(X + Y) = E(X) + E(Y)$', note: 'even when $X$ and $Y$ are dependent' },
      { id: 'aff', name: 'Scaling and shifting', verdict: 'always', statement: '$E(aX + b) = a\\,E(X) + b$', note: 'changes of units behave predictably' },
      { id: 'const', name: 'A constant', verdict: 'always', statement: '$E[c] = c$' },
      { id: 'iter', name: 'Iterated expectation', verdict: 'always', statement: '$E\\big[E[X \\mid Y]\\big] = E[X]$', note: 'averaging the conditional mean gives the mean' },
      { id: 'prod', name: 'Product', verdict: 'indep', statement: '$E(XY) = E(X)\\,E(Y)$', condition: '$X$, $Y$ independent', note: 'does not hold under dependence' },
      { id: 'exist', name: 'Existence', verdict: 'exists', statement: 'the sum or integral must converge', note: 'the Cauchy distribution has no finite mean',
        details: 'Toss a coin until the first head; a head on toss $k$ pays $2^k$ dollars. Every term adds $1$, so $E[X]$ is infinite, yet half of all games pay just 2 dollars.' },
    ] }],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Questions come
  // from material no heading asks: the die's 3.5 and the game's 0.10 (intro),
  // games A and B (intro table), the E[X^2] pitfall, the coin-game fact box
  // under Properties and the fifteen-rolls fact box under the sum section.
  const faqQuestions = {
    obj1: {
      question: "Does the expected value have to be one of the possible outcomes?",
      answer: "No. It is a probability-weighted average, so it can fall between the values the variable can take. A fair die has $E[X] = 3.5$, a face it never shows, and a game that pays $10$ dollars with probability $0.1$ and costs $1$ dollar otherwise has $E[X] = 0.10$ dollars, which no single play pays. The word expected names the long-run average over many repetitions, not the result to expect on one try.",
      sectionId: "intuition"
    },
    obj2: {
      question: "Can two games with the same expected value be very different?",
      answer: "Yes. A game that pays $10$ dollars with probability $0.1$ and costs $1$ dollar otherwise, and a game that pays $0.10$ dollars every time, both have expected value $0.10$ dollars. The first swings between a rare win and a frequent loss; the second never varies. Expected value only locates the balance point of a distribution; how far results stray from it is measured separately, by the [variance](!/probability/variance).",
      sectionId: "intuition"
    },
    obj3: {
      question: "Is $E[X^2]$ the same as $(E[X])^2$?",
      answer: "No. $E[X^2]$ averages the squares, while $(E[X])^2$ squares the average. For a fair die $E[X^2] = \\frac{91}{6} \\approx 15.17$, but $(E[X])^2 = 3.5^2 = 12.25$. The gap $E[X^2] - (E[X])^2$ is exactly the variance, so the two agree only when $X$ is a constant. Only linear functions pass through the average unchanged: $E[aX + b] = aE[X] + b$.",
      sectionId: "function"
    },
    obj4: {
      question: "How can a game played with a fair coin have an infinite expected value?",
      answer: "Toss a coin until the first head and pay $2^k$ dollars if it comes on toss $k$, which happens with probability $\\frac{1}{2^k}$. Each outcome adds $2^k \\cdot \\frac{1}{2^k} = 1$ to the sum for $E[X]$, and there are infinitely many outcomes, so the sum has no limit. Yet half of all games pay just $2$ dollars. This is the St. Petersburg paradox: an infinite expected value means no entry price is fair, not that large payouts are common.",
      sectionId: "properties"
    },
    obj5: {
      question: "How many rolls does it take to see every face of a die?",
      answer: "About $14.7$ on average. Split the wait into stages, one for each new face: once $k$ faces have appeared, a new one shows with probability $\\frac{6-k}{6}$, so that stage takes $\\frac{6}{6-k}$ rolls on average. Linearity of expectation adds the stage averages: $6\\left(1 + \\frac{1}{2} + \\cdots + \\frac{1}{6}\\right) = 14.7$.",
      sectionId: "sum"
    }
  }

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'averaging-the-values-without-weights', name: `Averaging the values without weights`, errorAt: 0,
        what: `The values of $X$ and their probabilities are given in a table, and the expected value is taken as the ordinary average of the values. The probabilities are never used.`,
        wrong: [`For $X$ taking $0, 1, 2, 3$ with probabilities $0.1, 0.3, 0.4, 0.2$,
$$E[X] = \\frac{0 + 1 + 2 + 3}{4} = 1.5$$`],
        right: [`Each value is multiplied by its probability, and the products are added.`, `$$E[X] = 0 \\cdot 0.1 + 1 \\cdot 0.3$$
$$+ 2 \\cdot 0.4 + 3 \\cdot 0.2$$
$$= 0 + 0.3 + 0.8 + 0.6 = 1.7$$`],
        why: `"average" first means adding numbers and dividing by how many there are. That ordinary average is the expected value only when every value is equally likely, as on a fair die.`,
        check: `Compare the answer with where the probability sits. Here $2$ and $3$ carry $0.6$ of the probability, so the balance point must lie above the midpoint $1.5$ of the values.` },
      { id: 'integrating-the-density-alone', name: `Integrating the density alone`, errorAt: 0,
        what: `For a continuous variable, the integral is set up over the right interval with the right density, but the factor $x$ is left out of the integrand.`,
        wrong: [`For $f(x) = \\frac{x}{2}$ on $[0, 2]$,
$$E[X] = \\int_{0}^{2} \\frac{x}{2} \\, dx = \\frac{x^2}{4} \\bigg|_{0}^{2} = 1$$`],
        right: [`Each value $x$ is weighted by its density.`, `$$E[X] = \\int_{0}^{2} x \\cdot \\frac{x}{2} \\, dx = \\frac{x^3}{6} \\bigg|_{0}^{2}$$
$$= \\frac{8}{6} = \\frac{4}{3}$$`],
        why: `The validity check $\\int f(x) \\, dx = 1$ and the expected value use the same density and the same limits, and the two integrals are easily swapped.`,
        check: `Every density integrates to $1$, so an answer of exactly $1$ that did not use $x$ says nothing about this distribution. Here the density rises towards $2$, so the mean must lie to the right of the midpoint $1$.` },
      { id: 'using-1-p-for-the-number-of-failures', name: `Using 1/p for the number of failures`, errorAt: 0,
        what: `The geometric formula $E[X] = \\frac{1}{p}$ is applied to a variable that counts the failures before the first success. The formula in the table belongs to the version that counts trials up to and including the first success.`,
        wrong: [`With $p = 0.25$ and $X$ the number of failures before the first success,
$$E[X] = \\frac{1}{p} = \\frac{1}{0.25} = 4$$`],
        right: [`The number of failures is the number of trials minus the one success, so its mean is one less.`, `$$E[X] = \\frac{1}{p} - 1 = \\frac{1-p}{p} = \\frac{0.75}{0.25}$$
$$= 3$$`],
        why: `Both versions are called geometric and share the parameter $p$; the table lists only one formula, and the wording of a problem decides which variable is meant.`,
        check: `Try $p = 1$, where the first trial always succeeds. There are no failures, so the mean must be $0$; the formula $\\frac{1-p}{p}$ gives $0$, while $\\frac{1}{p}$ gives $1$, the number of trials.` },
      { id: 'applying-the-function-to-the-mean', name: `Applying the function to the mean`, errorAt: 0,
        what: `The expected value of $g(X)$ is needed, and $g$ is applied to $E[X]$ instead of to each value of $X$ before averaging.`,
        wrong: [`For a fair die,
$$E[X^2] = (E[X])^2 = 3.5^2 = 12.25$$`],
        right: [`Each value is squared first, and the squares are weighted by $\\frac{1}{6}$.`, `$$E[X^2]$$
$$= \\frac{1 + 4 + 9 + 16 + 25 + 36}{6}$$
$$= \\frac{91}{6} \\approx 15.17$$`],
        why: `For a linear function the shortcut works, since $E[aX + b] = aE[X] + b$, and it is easy to carry it over to functions that are not linear.`,
        check: `$E[X^2] - (E[X])^2$ is the variance, which is never negative and is zero only for a constant. So $E[X^2]$ must come out larger than $(E[X])^2$ for a die; here the gap is $\\frac{91}{6} - 12.25 = \\frac{35}{12} \\approx 2.92$, the variance of a fair die.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Aspect', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'note', label: 'Note or example' },
    ],
    rows: [
      { name: 'What it is', formula: 'the long-run average, the center of gravity of a random variable', note: 'need not equal any actual outcome (fair die: $3.5$)',
        sub: 'The idea of a probability-weighted average, built up in [the intuition behind expected value](!#intuition).' },
      { name: 'Discrete formula', formula: '$\\displaystyle E[X] = \\sum_{x} x \\cdot p(x)$', note: 'sum over the support of the PMF',
        sub: 'Each value weighted by its probability, as [discrete random variables](!#discrete) works through.' },
      { name: 'Continuous formula', formula: '$\\displaystyle E[X] = \\int_{-\\infty}^{\\infty} x \\cdot f(x) \\, dx$', note: 'integral against the PDF over the support',
        sub: 'The sum becomes an integral against the density, from [continuous random variables](!#continuous).' },
      { name: 'Function of X', formula: '$\\displaystyle E[g(X)] = \\sum_{x} g(x)\\,p_X(x)$ or $\\displaystyle \\int_{-\\infty}^{\\infty} g(x)\\,f_X(x)\\,dx$', note: 'foundation of variance and higher moments',
        sub: 'Weight $g(x)$ instead of $x$, as [expected value of a function](!#function) shows.' },
      { name: 'Linearity', formula: '$E(X + Y) = E(X) + E(Y)$', note: 'the single most-used property of expectation',
        sub: 'Holds with no independence required, as [expected value of a sum](!#sum) explains.' },
      { name: 'Scaling and shifting', formula: '$E(aX + b) = a \\cdot E(X) + b$', note: 'predictable behavior under unit changes',
        sub: 'Constants pass straight through the average, one of the [properties of expected value](!#properties).' },
      { name: 'Product under independence', formula: '$E(XY) = E(X) \\cdot E(Y)$ when $X$, $Y$ are independent', note: 'does not hold under dependence',
        sub: 'The one property that needs independence, from [properties of expected value](!#properties).' },
      { name: 'When it fails to exist', formula: 'the sum or integral diverges', note: 'the Cauchy distribution has no finite mean',
        sub: 'The mean exists only when the sum or integral converges ([properties of expected value](!#properties)).' },
    ],
  };

   return {
      props:{
        pageTheorems,
    formulaSummaryData,
    pitfallData,
    faqQuestions,
    expectationProperties,
    expectedValueCases,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         generalTable,
         discreteExpectedValueFormulasData,
         continuousExpectedValueFormulasData,
         propertiesTable,
         examplesTable,
         summaryTable,
          seoData: {
        title: "Expected Value Page | Learn Math Class",
        description: "Metadescription",
        keywords: keyWords.join(", "),
        url: "/probability/expected-value",
         name: "name"
      },
        
       }
    }
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ExpectedValuePage({ pageTheorems,  formulaSummaryData, pitfallData,expectationProperties, expectedValueCases, 
  seoData,
  sectionsContent,
  introContent,
  generalTable,
  discreteExpectedValueFormulasData,
  continuousExpectedValueFormulasData,
  propertiesTable,
  examplesTable,
  summaryTable, demoUnits, conceptIntroFigures, faqQuestions
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // "Intuition" section concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'works',
        lead: `For a fair die, the plain average of the faces already gives the long-run result.`,
        content: [
          `Add the faces and divide by six: $\\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5$. Roll the die many times and the average of the rolls settles near $3.5$. If that method always worked, nothing more would be needed — so a new idea owes an explanation of where it does not.`,
          ciTable('dieTable'),
        ],
      },
      {
        id: 'waste',
        kind: 'instance',
        lead: `When outcomes are not equally likely, the plain average gets the answer badly wrong.`,
        content: [
          `A game pays 10 dollars with probability $0.1$ and costs 1 dollar otherwise. Averaging the two values says the game is worth 4.50 dollars a play — but nine plays in ten lose.`,
          ciTable('gameTable'),
          `Weighting each value by how often it happens gives 0.10 dollars per play: still slightly in your favour, but forty-five times less than the plain average claimed. The plain average treats a rare win and a frequent loss as equally important.`,
          <div key={'unit-u_intuition_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_intuition_0 }} />,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [expected value](!/probability/definitions#expected_value) of a random variable is the average of its values, each weighted by its probability: for a discrete variable, $E[X] = \\sum x \\, P(X = x)$.`,
        footer: `For the game, $E[X] = 10(0.1) + (-1)(0.9) = 0.10$.`,
      },
      {
        id: 'kind',
        lead: `An expected value is a single number describing a whole distribution.`,
        content: [
          `The simplest way to think about expected value is as the **long-run average** of a [random variable](!/probability/random-variables).
If you could run the same random experiment again and again, the results would fluctuate from trial
to trial, but the average of all outcomes would settle around a single number. That number is the
expected value.`,
          `The value that occurs most often and the expected value are not necessarily the same.
In fact, the expected value might not match any specific outcome at all.
It is simply the number that reflects the overall behavior of the distribution — a kind of “center of gravity” for probability.`,
        ],
      },
      {
        id: 'free',
        lead: `Two facts come with it for free.`,
        content: [
          `First, the old method is the special case: when every outcome has the same probability, weighting changes nothing, which is why the die's plain average was right. Second, nothing requires the result to be a possible outcome — no die ever shows $3.5$, and no single play of the game pays 0.10 dollars.`,
          `For [discrete random variables](!/probability/random-variables#types), this average is formed by giving more weight to outcomes that are more likely.
For [continuous variables](!/probability/random-variables#types), the density curve shows where values tend to concentrate, and the expected
value reflects the balance point of that curve.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Everything rests on weighting by probability, and that hides how far results stray.`,
        content: [
          `Weighting by probability is the single cause behind every fact above — and it has a cost. Two games with the same expected value can feel completely different.`,
          ciTable('spreadTable'),
          `Expected value cannot tell A from B; how spread out the results are is measured separately, by the [variance](!/probability/variance).`,
        ],
      },
      {
        id: 'exit',
        content: [
          `The rest of the page gives the notation, how to calculate expected values for discrete and continuous variables, the values for common distributions, its properties, expected values of functions and sums, and worked examples.`,
          `The calculation behind the balance point comes next.`,
        ],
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
        id:'intuition',
        title:sectionsContent.intuition.title,
        link:'',
        content:[
            <ConceptIntro key={'intuition-intro'} data={conceptIntro} />,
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
            current={'/probability/expected-value'}
          />,
        ]
    },
    {
        id:'calculate',
        title:sectionsContent.calculate.title,
        link:'',
        content:[
            sectionsContent.calculate.content,
            <DiagramFrame
              key={'calculate-diagram'}
              id="expected-value-type-cases"
              title="Expected value: sum or integral"
              source="/probability/expected-value"
            >
              <CaseSplit data={expectedValueCases} variant="poster" proseStyle="cards" theme={figureTheme} />
            </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the expected value of a random variable](!/probability/random-variables/methods/expected-value) →@`,
        ]
    },
     {
        id:'general',
        title:sectionsContent.general.title,
        link:'',
        content:[
          sectionsContent.general.before,         
           <div style={{transform:'scale(1.15)'}} dangerouslySetInnerHTML={{ __html: generalTable }} key="table" />,
            sectionsContent.general.after,
        ]
    },
     {
        id:'discrete',
        title:sectionsContent.discrete.title,
        link:'',
        content:[
          sectionsContent.discrete.content,
          sectionsContent.discrete.example,
                  <div key={'unit-u_discrete_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_discrete_1 }} />,
          `The continuous case replaces the sum by an integral.`,
        ]
    },
     {
        id:'continuous',
        title:sectionsContent.continuous.title,
        link:'',
        content:[
          sectionsContent.continuous.content,
                  <div key={'unit-evDensity'} dangerouslySetInnerHTML={{ __html: demoUnits.evDensity }} />,
          `For a density symmetric about its midpoint, such as the uniform on [0, 2], the mean would be exactly 1.`,
        ]
    },
     {
        id:'individualdist',
        title:sectionsContent.individualdist.title,
        link:'',
        content:[
          sectionsContent.individualdist.content,
            <GenericTable key={'discrete-expected-values'} tableData={discreteExpectedValueFormulasData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
         
            <GenericTable key={'continuous-expected-values'} tableData={continuousExpectedValueFormulasData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          sectionsContent.individualdist.after,
        ]
    },
     {
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
            sectionsContent.properties.content,
            <Theorem key={'thm-linearity-of-expectation'} id="linearity-of-expectation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.properties.contentAfterRule1,
            <Theorem key={'thm-iterated-expectation'} id="iterated-expectation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.properties.contentAfterRule1AfterRule5,
            <DiagramFrame
              key={'feature-matrix-expected-value-properties-expected-value-matrix'}
              id="expected-value-properties-expected-value-matrix"
              title="**Properties of Expected Value**"
              source="/probability/expected-value"
              related={false}
            >
              <FeatureMatrix data={fm_propertiesTable} />
            </DiagramFrame>,
            `The properties above as cards, each marked by what it asks of the random variables.`,
            <DiagramFrame
              key={'properties-propsheet'}
              id="expectation-properties"
              title="Which properties of expected value need what"
              source="/probability/expected-value"
            >
              <PropertySheet data={expectationProperties} />
            </DiagramFrame>,
            `Four of the six ask for nothing at all, which is why expectation is so easy to compute with. The product rule is the one to watch: it holds only for independent variables, while linearity never needs that check. [Variance](!/probability/variance), by contrast, needs independence even to add.`,
        ]
    },
    {
        id:'function',
        title:sectionsContent.function.title,
        link:'',
        content:[
            sectionsContent.function.content,
            <Theorem key={'thm-lotus'} id="lotus" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.function.contentAfterRule2,
            <Theorem key={'thm-mgf-moments'} id="mgf-moments" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.function.contentAfterRule2AfterRule3,
            <Theorem key={'thm-mgf-sum-independent'} id="mgf-sum-independent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.function.contentAfterRule2AfterRule3AfterRule4,
        ]
    },
   
    {
        id:'sum',
        title:sectionsContent.sum.title,
        link:'',
        content:[
            sectionsContent.sum.content,
        ]
    },
    {
        id:'examples',
        title:sectionsContent.examples.title,
        link:'',
        content:[
            sectionsContent.examples.content,
            <DiagramFrame
              key={'feature-matrix-expected-value-examples-expected-value-matrix'}
              id="expected-value-examples-expected-value-matrix"
              title="**Examples of Expected Value**"
              source="/probability/expected-value"
              related={false}
            >
              <FeatureMatrix data={fm_examplesTable} />
            </DiagramFrame>,
                  <div key={'unit-evProfit'} dangerouslySetInnerHTML={{ __html: demoUnits.evProfit }} />,
            `A negative expected value means the game loses money in the long run, however often single plays win.`,
        ]
    },
    {
        id:'related',
        title:sectionsContent.related.title,
        link:'',
        content:[
            sectionsContent.related.content,
        ]
    },
    {
        id:'capstone',
        title:sectionsContent.capstone.title,
        link:'',
        content:[
            sectionsContent.capstone.content,
            <DiagramFrame
              key={'formula-summary'}
              id="expected-value-formula-summary"
              title="Expected value formulas"
              source="/probability/expected-value"
              related={{ href: '/probability/formulas', label: 'All probability formulas' }}
              after={sectionsContent.capstone.formulaSheetAfter}
            >
              <FormulaSheet data={formulaSummaryData} variant="card" />
            </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj6.title,
        link:'',
        content:[
            sectionsContent.obj6.content,
            <DiagramFrame
              key={'obj6-mistakes'}
              id="expected-value-pitfalls"
              title="Common pitfalls with the expected value"
              source="/probability/expected-value"
              after={sectionsContent.obj6.after}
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
        title:`Expected Value FAQ`,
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
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
    // },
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
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": seoData.name,
        "description": seoData.description,
        "keywords": seoData.keywords,
        "url": `https://www.learnmathclass.com${seoData.url}`,
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "mainEntity": {
          "@type": "Article",
          "name": seoData.name,
          "dateModified": new Date().toISOString(),
          "author": {
            "@type": "Organization",
            "name": "Learn Math Class"
          }
        }
      })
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Expected Value</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Probability Section"/>
   <LessonLinks url="/probability/expected-value" />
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