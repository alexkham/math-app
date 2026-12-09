
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import DiscreteProbabilityDistributions from '@/app/components/visualizations/probability/discrete-distribution/DiscreteProbabilityDistributions'
// import ContinuousProbabilityDistributions from '@/app/components/visualizations/probability/continuous-distribution/ContinuousProbabilityDistribution'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'probability function',
//     'PMF probability mass function',
//     'PDF probability density function',
//     'discrete probability function',
//     'continuous probability function',
//     'PMF vs PDF',
//     'p(x) notation',
//     'f(x) density',
//     'probability distribution function',
//     'how probability is distributed',
//     'probability function formula',
//     'probability function properties',
//     'probability function examples',
//     'random variable probability'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is a probability function?",
//       answer: "A probability function is a mathematical relation that describes how probability is distributed over the possible outcomes of a random variable. It comes in two forms: the Probability Mass Function (PMF) for discrete variables, which assigns probability to each individual value, and the Probability Density Function (PDF) for continuous variables, where probabilities come from areas under the curve."
//     },
//     obj2: {
//       question: "What is the difference between PMF and PDF?",
//       answer: "The PMF (Probability Mass Function) is for discrete random variables and directly gives the probability that X equals a specific value: p(x) = P(X = x). The PDF (Probability Density Function) is for continuous variables and shows probability density rather than probability itself—actual probabilities come from integrating the PDF over an interval to get the area under the curve."
//     },
//     obj3: {
//       question: "What properties must a valid probability function have?",
//       answer: "A probability function must satisfy two essential properties: First, it cannot be negative—p(x) ≥ 0 or f(x) ≥ 0 for all x. Second, it must account for all probability—for discrete variables, the sum of all p(x) equals 1, and for continuous variables, the integral of f(x) over all real numbers equals 1."
//     },
//     obj4: {
//       question: "How do you determine a probability function?",
//       answer: "There are several ways: using symmetry for fair models (coin toss, die roll), using counting methods for combinatorial problems, adopting a standard distribution that fits the situation (binomial, normal, Poisson, etc.), or estimating from data by counting frequencies (empirical PMF) or building histograms and density estimates (empirical PDF)."
//     },
//     obj5: {
//       question: "Why do we need probability functions?",
//       answer: "Probability functions are the foundation of probability theory. They connect random experiments to mathematical behavior, build probability distributions, enable calculation of expectations and variance, allow modeling of real-world phenomena, and answer questions about likelihood, ranges, and extreme events. Without them, we have only raw data, not predictive models."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Probability Function",
//       "description": "Learn probability functions: PMF for discrete variables, PDF for continuous variables, properties, notation, determining probability functions, and connections to distributions and expectations.",
//       "url": "https://www.learnmathclass.com/probability/probability-function",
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
//         "name": "Probability Function"
//       },
//       "teaches": [
//         "What a probability function is: mathematical relation describing probability distribution",
//         "Notation and symbols: X, x, p(x), f(x), P(·), integrals",
//         "Ways to determine probability functions: symmetry, counting, models, data",
//         "Two forms: PMF for discrete, PDF for continuous",
//         "Properties: non-negativity and total probability equals one",
//         "How to use probability functions: finding event probabilities, understanding shape",
//         "Computing expected value and variance from probability functions",
//         "PMF: assigns probability to each discrete value",
//         "PDF: shows density, probabilities from areas under curve",
//         "Connection to distributions, CDF, random variables, and models"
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
//           "name": "Probability Function",
//           "item": "https://www.learnmathclass.com/probability/probability-function"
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
// - [Probability Mass Function](!/probability/definitions#probability_mass_function) — $p_X(x) = P(X = x)$ for discrete variables
// - [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$, density for continuous variables
// - [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$
// - [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — the type described by a PMF
// - [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — the type described by a PDF
// - [Random Variable](!/probability/definitions#random_variable) — the object any probability function describes`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     notation:{
//       title:`Notation and Symbols`,
//       content:`
// When we work with probability functions, a few symbols show up again and again.
// Here is what they **really** mean in everyday language:

// $(X)$ — this is the random variable. Think of it as the "thing that can happen" when you run a random experiment: the number on a die, waiting time, measurement, etc.

//  $(x)$ — a particular outcome or value that (X) might take. It's just one possible result you might see.

//  $(p(x))$ — what the probability function looks like in the **discrete** case. It tells you directly: *"What is the chance that the outcome is exactly (x)?"

//  $(f(x))$ — what the probability function looks like in the **continuous** case. It's not the probability of (X = x) (that's zero for continuous variables). Instead, it shows how "dense" the probability is around that point — where the curve rises or falls.

//  $(P(,\\cdot,))$ — our general way to talk about the probability of something happening.
//   Whatever we put inside the parentheses describes the event:
//   $(P(X=3))$, $(P(X>10))$, $(P(a \\le X \\le b))$, etc.

//  $(\\int f(x),dx)$ — the tool we use to get actual probabilities in the continuous case.
//   It measures the **area under the curve** over an interval, which *is* the probability for continuous variables.

// This is the "language" we use to describe how probabilities behave, whether the outcomes are separate points or part of a continuous range.

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
      
// `,
//       before:``,
//       after:``,
  
  
//     },
//     ways:{
//       title:`Ways to Figure Out the Probability Function`,
//       content:`
// A probability function doesn't appear automatically. There are only a few practical ways we decide what the probabilities (or densities) should be. Almost every situation fits into one of the following approaches.

// **1. Using Symmetry** ([Fair Models](!/probability/models))
// Sometimes the setup itself tells us all outcomes are equally likely.
// **Examples**:
//  a [fair coin](!/probability/models/coin-toss), a [fair die](!/probability/models/dice-roll), a shuffled deck.
// In these cases:
// • every outcome gets the same chance
// • the probability function spreads probability evenly across all possible values

// **2. Using Counting** ([Combinatorics](!/probability/combinatorics))
// When outcomes are equally likely but involve structure (drawing balls, cards, forming groups), we use counting.
// We figure out the probability function by:
// • counting how many outcomes match the condition
// • counting how many total outcomes exist
// • assigning probabilities using the ratio "favorable / total"

// **3. Using a Probabilistic Model** ([Standard Distributions](!/probability/distributions))
// Many real situations follow known patterns. We use a known [distribution](!/probability/distributions) instead of deriving everything from scratch.
// Examples:
// • repeated independent trials → [binomial distribution](!/probability/distributions/discrete#binomial)
// • waiting times → [exponential distribution](!/probability/distributions/continuous#exponential)
// • measurement noise → [normal distribution](!/probability/distributions/continuous#normal)
// • rare events in time → [Poisson distribution](!/probability/distributions/discrete#poisson)

// **4. Using Data (Empirical Estimation)**
// When we have observations, we estimate the probability function directly from data.
// For discrete data:
// • count how often each value appears
// • divide by the total number of observations
// • this gives the empirical PMF

// For continuous data:
// • build a histogram or use smoothing to approximate the density
// • the resulting curve acts as an estimated PDF
// `,
//       before:``,
//       after:``,
  
//     },
  
//     properties:{
  
//       title:`Properties of a Probability Function`,
//       content:`
// A probability function (whether it is a PMF or a PDF) has to follow a few basic requirements to make sense. These describe what the function itself must look like and how it must behave.

// **1. It Cannot Be Negative**
// • For [discrete variables](!/probability/random-variables#types): p(x) ≥ 0 for all x
// • For [continuous variables](!/probability/random-variables#types): f(x) ≥ 0 for all x
// A probability or density can never go below zero.

// **2. It Must Account for All Probability**
// • For [discrete variables](!/probability/random-variables#types): the sum of p(x) over all possible x equals 1
// • For [continuous variables](!/probability/random-variables#types): the total area under f(x) over the entire real line equals 1
// Together, all possible outcomes must absorb all the probability.

// There are other characteristics that can describe how a probability function behaves, but these two are the essential ones. Everything else you'll ever see—how intervals get probabilities, how events combine, how distributions are shaped—comes from the basic axioms of probability and the conclusions that follow from them. These two conditions are the foundation, and the rest grows naturally from there.
// `,
//       before:``,
//       after:``,
  
//     },
//     use:{
//       title:`How We Use a Probability Function`,
//       content:`
// Once we know the probability function of a [random variable](!/probability/random-variables), we can start using it to answer meaningful questions. The probability function is the tool that lets us turn the idea of uncertainty into concrete numbers.

// **1. Finding the Probability of an** [Event](!/probability/events)
// • For [discrete variables](!/probability/random-variables#types), we add up p(x) for the values that belong to the event.
// • For [continuous variables](!/probability/random-variables#types), we take the area under f(x) over the interval of interest.
// This tells us how likely a certain outcome or range of outcomes is.

// **2. Understanding the Shape of a Distribution**
// • The probability function shows where probability is concentrated.
// • It helps us see if values cluster, spread out, or have long tails.
// • It tells us whether outcomes tend to be centered around something or scattered widely.

// **3. Computing the Expected Value and Variance**
// • The [expected value](!/probability/expected-value) uses p(x) or f(x) to find the long-run average outcome.
// • The [variance](!/probability/variance) shows how much the values tend to vary around that average.
// These are key numbers for summarizing the behavior of a random variable.

// **4. Making Predictions and Decisions**
// • Probability functions help model real processes, such as waiting times, counts, or measurements.
// • They let us estimate risks, compare scenarios, and evaluate chances of rare or extreme events.
// • They are central to simulations, forecasting, and probability-based decision making.

// A probability function is more than a definition — it is the engine behind almost every calculation and interpretation in probability. Once we have it, we can analyze the [random variable](!/probability/random-variables) in a meaningful, quantitative way.
// `,
//       before:``,
//       after:``,
  
//     },


//     pdf_pmf:{
  
//       title:`The Two Forms of a Probability Function`,
//       content:`
// A probability function comes in two different forms, depending on whether the random variable takes separate values or ranges over a continuum. These two forms behave differently, but both serve the same purpose: they show how probability is spread out.

// **1.** [Probability Mass Function (PMF)](!/probability/probability-function#pmf) — **Discrete Case**
// The PMF is used when the random variable takes separate, countable values (like 0, 1, 2, 3… or the faces of a die).
// • p(x) tells us the probability that X equals the value x.
// • Each value gets its own probability.
// • All the probability values together must add up to 1.
// Examples: number of heads, number of arrivals, rolling a die, drawing a card from a finite deck.

// **2.** [Probability Density Function (PDF)](!/probability/probability-function#pdf) — **Continuous Case**
// The PDF is used when the random variable ranges over a continuous interval (like measurements, time, distance).
// • f(x) is not a probability; it shows how tightly probability is packed around x.
// • Actual probabilities come from the area under the curve of f(x).
// • The total area under the entire density curve must be 1.
// Examples: waiting times, heights, lengths, measurement errors, anything that can take any real value in an interval.

// 3. How They Relate
// • Both PMF and PDF describe where probability is located.
// • PMF handles individual points; PDF handles intervals.
// • PMF assigns probabilities directly; PDF requires integration to get probabilities.
// • They both reflect the same idea: how likely different outcomes are, given the type of random variable we're working with.

// These two forms are simply two versions of the same concept — the probability function — adapted to the nature of the random variable.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections: {
//   title: `Connection to Other Probability Concepts`,
//   content: `The probability function does not stand alone. It connects directly to other major ideas in probability, forming the backbone of the entire subject.

//  [Random Variables](!/probability/random-variables)
// • The probability function describes how a [random variable](!/probability/random-variables) behaves.
// • Once we know the PF, we fully understand the variable's distribution.

// [Distributions](!/probability/distributions)
// • Every probability distribution is built from its probability function.
// • The PF tells us how probability is spread out; the distribution summarizes that spread.

// [The Cumulative Distribution Function (CDF)](!/probability/cdf)
// • The CDF adds up probability from negative infinity up to a value.
// • It is built directly from the PF:
//   – by summing the PMF in the discrete case,
//   – by integrating the PDF in the continuous case.

// **4. Probability Models**
// • A probability model combines:
// \t-[the sample space](!/probability/sample-space),
// \t-[the events](!/probability/events),
// \t-[and the probability function](!/probability/probability-function#function).
// • Without the PF, a probability model cannot assign chances to outcomes.

// **5. Real-World Problems**
// • Almost every calculation—predicting outcomes, estimating risks, modeling processes—begins with knowing the PF.
// • It is the starting point for simulations, decision-making, and statistical inference.

// The probability function is not just a definition. It is the link that connects random variables, distributions, cumulative functions, and probability models into one coherent framework.
// `
// }
// ,
// pmf: {
//       title: `Probability Mass Function (PMF)`,
//       content: `
// The **Probability Mass Function (PMF)** serves as the fundamental building block for understanding discrete random variables. Unlike continuous distributions where probability spreads across intervals, discrete random variables can only take on specific, countable values—like the number of heads in coin flips or the sum when rolling dice.

// The PMF, denoted $p(x)$ or $P(X = x)$, tells us exactly how much probability "mass" sits at each possible outcome. Think of it like distributing weight across specific points rather than spreading it continuously. For a fair six-sided die, the PMF assigns exactly $\\frac{1}{6}$ probability mass to each outcome from 1 to 6.

// Two critical properties define valid PMFs: First, probabilities must be non-negative: $p(x) \\geq 0$ for all $x$. Second, the total probability must equal one: $\\sum_{\\text{all } x} p(x) = 1$. This captures the certainty that **something** must occur when we observe the random variable.

// Visualizing a PMF typically involves vertical bars or "impulses" at each possible value, with heights representing probabilities. This distinct, separated structure contrasts sharply with the smooth curves of continuous probability density functions. The PMF gives us complete probabilistic information—knowing it lets us calculate probabilities for any event involving our discrete random variable, whether we're finding $P(X > 3)$ or computing expected values and variances.
//       `,
//       before: ``,
//       after: ``,
//       link:`/probability/probability-function/pmf`,
//     },

//     pdf: {
//       title: `Probability Density Function (PDF)`,
//       content: `
// The **Probability Density Function (PDF)** is how we work with continuous random variables—things that can be any real number in a range, not just discrete counts. Think measurements: weight, voltage, reaction time.

// Here's the core problem: if a variable can be literally any value between 0 and 10, there are infinitely many possibilities. So asking "what's the probability it equals exactly 7.3528492...?" gives you zero. With infinite options, any single point has zero probability.

// The PDF $f(x)$ solves this by measuring probability concentration rather than probability itself. Where $f(x)$ is high, values cluster. Where it's low, they're sparse. But $f(x) = 0.8$ doesn't mean "80% probability"—it means that region has high density compared to other regions.

// To get actual probabilities, you need intervals. Integration gives you the area under the curve:
// $$P(a \\leq X \\leq b) = \\int_{a}^{b} f(x)\\,dx$$

// This area represents the actual probability of landing between $a$ and $b$.

// For any legitimate PDF: first, $f(x) \\geq 0$ always (negative density makes no sense), and second, the total area under the entire curve must equal 1 since the variable has to take **some** value:
// $$\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$

// The takeaway: PDFs show you where probability concentrates through their shape. Tall peaks mean common values. Only areas—not heights—give you probabilities.

//       `,
//       before: ``,
//       after: ``,
//       link:`/probability/probability-function/pdf`,
//     },
//     questions: {
//       title: `What Questions It Answers`,
//       content: `
// A probability function is a diagnostic tool. Once defined, it allows us to interrogate the random variable and get precise answers about its behavior:

// * **Likelihood:** Which specific outcomes are most frequent?
// * **Range:** What is the exact probability that the result falls between $a$ and $b$?
// * **Shape:** Is the randomness symmetric, or does it lean heavily in one direction (skewed)?
// * **Extremes:** How likely are rare, extreme events (the "tails" of the distribution)?
//       `,
//       before: ``,
//       after: ``
//     },

//     why: {
//       title: `Why We Need It`,
//       content: `
// The probability function is the bridge between the physical world of experiments and the theoretical world of mathematics.

// * **It Builds the Distribution:** You cannot mathematically define a [probability distribution](!/probability/distributions) without the function that governs it.
// * **It Enables Calculation:** Every metric we care about—[Expectation](!/probability/expected-value) (averages), [Variance](!/probability/variance) (risk), and **Quantiles**—is calculated directly from this function.
// * **It Allows Modeling:** To analyze real-world phenomena (like stock prices, defect rates, or waiting times), we must fit a probability function to the reality. Without it, we have only raw data, not a predictive model.
//       `,
//       before: ``,
//       after: ``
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
//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
  
//   }

//   const introContent = {
//     id: "intro",
//     title: "The Engine of Probability",
//     content: `
// The probability function is the mathematical core of any random variable. It is the specific rule—whether a formula, a table, or a graph—that translates uncertain outcomes into precise numbers, telling us exactly how probability is distributed across the realm of possibilities.
//     `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Probability Function: PMF and PDF Explained | Learn Math Class",
//         description: "Learn probability functions: PMF for discrete variables, PDF for continuous variables, properties, notation, determining probability functions, and connections to distributions and expectations.",
//         keywords: keyWords.join(", "),
//         url: "/probability/probability-function",
//         name: "Probability Function"
//       }
//     }
//   }
// }

// export default function ProbabilityFunctionPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'ways',
//         title:sectionsContent.ways.title,
//         link:'',
//         content:[
//           sectionsContent.ways.content
//         ]
//     },
   
//     {
//         id:'function',
//         title:sectionsContent.pdf_pmf.title,
//         link:'',
//         content:[
//           sectionsContent.pdf_pmf.content,
//         ]
//     },
//     {
//        id: 'pmf',
//        title: sectionsContent.pmf.title,
//        link: sectionsContent.pmf.link, // Link to child page when ready  /probability/probability-function/pmf
//        content: [ 
//         sectionsContent.pmf.content ,
//         <div key={'discrete'} style={{transform:'scale(0.8)'}}>
//           <DiscreteProbabilityDistributions/>
//         </div>
//       ]
//     },
//     {
//        id: 'pdf',
//        title: sectionsContent.pdf.title,
//        link: sectionsContent.pdf.link, // Link to child page when ready /probability/probability-function/pdf
//        content: [
//          sectionsContent.pdf.content ,
//          <div  key={'continuous'} style={{transform:'scale(0.8)'}}>
//          <ContinuousProbabilityDistributions/>

//          </div>
//         ]
//     },
//      {
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:'',
//         content:[
//           sectionsContent.notation.content,
//         ]
//     },
//      {
//         id:'properties',
//         title:sectionsContent.properties.title,
//         link:'',
//         content:[
//           sectionsContent.properties.content,
//         ]
//     },
    
//     {
//         id:'use',
//         title:sectionsContent.use.title,
//         link:'',
//         content:[
//           sectionsContent.use.content,
//         ]
//     },

   
//     {
//         id: 'questions',
//         title: sectionsContent.questions.title,
//         link: '',
//         content: [ sectionsContent.questions.content ]
//     },
//     {
//         id: 'why',
//         title: sectionsContent.why.title,
//         link: '',
//         content: [ sectionsContent.why.content ]
//     },
//     {
//   id:'connections',
//   title:sectionsContent.connections.title,
//   link:'',
//   content:[ 
//     sectionsContent.connections.content,
//    ]
// },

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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Function</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//      showSecondaryNav={true}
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


// tables-optimized: v4 | 2026-05-22 | 4 tables (ways aggregation, pdf_pmf comparison, use aggregation, summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import DiscreteProbabilityDistributions from '@/app/components/visualizations/probability/discrete-distribution/DiscreteProbabilityDistributions'
import ContinuousProbabilityDistributions from '@/app/components/visualizations/probability/continuous-distribution/ContinuousProbabilityDistribution'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import continuousPdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/continuousPdfDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The probability function describes how probability is spread over the values of a random variable: the PMF for discrete variables and the PDF for continuous ones. The page covers notation, properties, how to find a probability function, how to use it, and its links to distributions and expectation.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><rect x="8" y="38" width="4" height="6" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="13" y="30" width="4" height="14" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="18" y="20" width="4" height="24" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="23" y="14" width="4" height="30" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="28" y="24" width="4" height="20" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><rect x="33" y="34" width="4" height="10" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.6"/><text x="21" y="56" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">PMF</text><rect x="42" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M44.0 43.7 L44.4 43.6 L44.8 43.5 L45.1 43.4 L45.5 43.2 L45.9 43.1 L46.2 42.9 L46.6 42.6 L47.0 42.4 L47.4 42.1 L47.8 41.7 L48.1 41.3 L48.5 40.8 L48.9 40.3 L49.2 39.7 L49.6 39.0 L50.0 38.2 L50.4 37.4 L50.8 36.5 L51.1 35.6 L51.5 34.6 L51.9 33.5 L52.2 32.3 L52.6 31.1 L53.0 29.8 L53.4 28.5 L53.8 27.2 L54.1 25.9 L54.5 24.6 L54.9 23.3 L55.2 22.0 L55.6 20.8 L56.0 19.7 L56.4 18.7 L56.8 17.7 L57.1 16.9 L57.5 16.2 L57.9 15.6 L58.2 15.2 L58.6 15.0 L59.0 14.9 L59.4 15.0 L59.8 15.2 L60.1 15.6 L60.5 16.2 L60.9 16.9 L61.2 17.7 L61.6 18.7 L62.0 19.7 L62.4 20.8 L62.8 22.0 L63.1 23.3 L63.5 24.6 L63.9 25.9 L64.2 27.2 L64.6 28.5 L65.0 29.8 L65.4 31.1 L65.8 32.3 L66.1 33.5 L66.5 34.6 L66.9 35.6 L67.2 36.5 L67.6 37.4 L68.0 38.2 L68.4 39.0 L68.8 39.7 L69.1 40.3 L69.5 40.8 L69.9 41.3 L70.2 41.7 L70.6 42.1 L71.0 42.4 L71.4 42.6 L71.8 42.9 L72.1 43.1 L72.5 43.2 L72.9 43.4 L73.2 43.5 L73.6 43.6 L74.0 43.7" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="59" y="56" font-family="Georgia,serif" font-size="6" fill="#854F0B" text-anchor="middle">PDF</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">how probability is spread</text></svg>`,
}

const sw_pfQuestions = {
  center: { name: 'Probability function', sub: 'a diagnostic tool' },
  options: { bullets: false },
  quadrants: [
    { title: 'Likelihood', items: [ 'Which specific outcomes are most frequent?' ] },
    { title: 'Range', items: [ 'What is the exact probability that the result falls between $a$ and $b$?' ] },
    { title: 'Shape', items: [ 'Is the randomness symmetric, or does it lean heavily in one direction (skewed)?' ] },
    { title: 'Extremes', items: [ 'How likely are rare, extreme events (the "tails" of the distribution)?' ] }
  ]
};
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_probabilityFunctionPath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"beforeLabel":"Describes","before":[{"name":"Random Variables","href":"/probability/random-variables","why":"the PF describes how a random variable behaves"}],"target":{"kicker":"This page","name":"Probability function","text":"The link that connects random variables, distributions, cumulative functions and probability models."},"after":[{"name":"Distributions","href":"/probability/distributions","why":"every distribution is built from its probability function"},{"name":"CDF","href":"/probability/cdf","why":"sums the PMF or integrates the PDF"},{"name":"Probability Models","href":"/probability/models","why":"sample space, events and the probability function together"},{"name":"Real-world problems","why":"simulations, decisions and inference start from the PF"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'

// PropertySheet (sheet) 2026-11-19: replaces the table summaryTable (probability functions at a glance: aspect, statement); the seven rows and their wording come from the table, sorted into two groups.
const probabilityFunctionSummarySheet = {
  verdicts: {
    holds: { label: 'Same for both', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
    conditional: { label: 'PMF and PDF differ', color: '#B45309', bg: '#fef3c7', mark: 'half' },
  },
  groups: [
    { name: 'What it is', properties: [
      { id: 'what', name: 'What a probability function is', verdict: 'holds', statement: 'a mathematical rule describing how probability is distributed over the values of a random variable' },
      { id: 'forms', name: 'Two forms', verdict: 'conditional', statement: 'PMF $p(x)$ for discrete random variables; PDF $f(x)$ for continuous random variables' },
      { id: 'requirements', name: 'Mathematical requirements', verdict: 'conditional', statement: 'non-negative everywhere; total probability sums (PMF) or integrates (PDF) to $1$' },
    ] },
    { name: 'How it is used', properties: [
      { id: 'getting', name: 'Getting a probability', verdict: 'conditional', statement: 'discrete: sum $p(x)$ over event values; continuous: integrate $f(x)$ over the interval (area under the curve)' },
      { id: 'determine', name: 'How to determine it', verdict: 'holds', statement: 'symmetry, counting, fitting a standard distribution, or estimating from data' },
      { id: 'enables', name: 'What it enables', verdict: 'holds', statement: 'expected value, variance, distributions, CDF, predictions and decisions' },
      { id: 'role', name: 'Role in the framework', verdict: 'holds', statement: 'the engine that converts events into computable probabilities for any random variable' },
    ] },
  ],
}
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probRandomVarsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-random-variables'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table useTable ("How We Use a Probability Function"); converted from the table's own cells.
const fm_useTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Use","features":[{"id":"c1","name":"What it does","type":"text"},{"id":"c2","name":"How it works","type":"text"}],"items":[{"id":"r1","name":"Finding the probability of an event","values":{"c1":"gives a numerical chance to a specific outcome or range","c2":"sum p(x) over event values (discrete) or integrate f(x) over an interval (continuous)"}},{"id":"r2","name":"Understanding distribution shape","values":{"c1":"reveals where probability is concentrated, spread, or skewed","c2":"inspect peaks, clusters, and tails of the function"}},{"id":"r3","name":"Computing summary measures","values":{"c1":"quantifies long-run average and spread","c2":"[expected value](!/probability/expected-value) and [variance](!/probability/variance) are computed using p(x) or f(x)"}},{"id":"r4","name":"Predictions and decisions","values":{"c1":"models real processes; estimates risks and rare-event probabilities","c2":"use the PF in simulations, forecasting, and probability-based decisions"}}]};

// FeatureMatrix 2026-11-14: replaces the table pdfPmfTable ("The Two Forms of a Probability Function"); converted from the table's own cells.
const fm_pdfPmfTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Attribute","features":[{"id":"c1","name":"PMF (discrete)","type":"text"},{"id":"c2","name":"PDF (continuous)","type":"text"}],"items":[{"id":"r1","name":"Notation","values":{"c1":"p(x) or P(X = x)","c2":"f(x)"}},{"id":"r2","name":"What it gives","values":{"c1":"the probability that X equals x","c2":"the density of probability around x (not a probability)"}},{"id":"r3","name":"Probability that X = x exactly","values":{"c1":"positive whenever x is a possible value","c2":"always zero"}},{"id":"r4","name":"Probability over an interval [a, b]","values":{"c1":"&Sigma; p(x) for x in [a, b]","c2":"∫ₐ$^{b}$ f(x) dx — the area under the curve"}},{"id":"r5","name":"Typical visual","values":{"c1":"impulse plot — bars or spikes at each value","c2":"smooth curve over the real line"}},{"id":"r6","name":"Example random variables","values":{"c1":"dice rolls, coin tosses, counts, number of arrivals","c2":"waiting time, height, weight, temperature"}}]};

// FeatureMatrix 2026-11-14: replaces the table waysTable ("Ways to Figure Out the Probability Function"); converted from the table's own cells.
const fm_waysTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"When it applies","type":"text"},{"id":"c2","name":"What it produces","type":"text"}],"items":[{"id":"r1","name":"Symmetry","values":{"c1":"fair models — all outcomes equally likely (coin, die, deck)","c2":"equal probability assigned to each outcome"}},{"id":"r2","name":"Counting ([combinatorics](!/probability/combinatorics))","values":{"c1":"structured equally-likely outcomes (draws, selections, arrangements)","c2":"favorable outcomes ÷ total outcomes"}},{"id":"r3","name":"Standard distribution model","values":{"c1":"situation fits a known pattern (binomial, Poisson, normal, exponential, …)","c2":"a named PMF or PDF with parameters fit to the problem"}},{"id":"r4","name":"Empirical estimation","values":{"c1":"observations or data available; no theoretical model assumed","c2":"empirical PMF from frequencies, or histogram / density estimate from samples"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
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
  const { pageTheorems } = await getPageRuleData('/probability/probability-function')

  const keyWords = [
    'probability function',
    'PMF probability mass function',
    'PDF probability density function',
    'discrete probability function',
    'continuous probability function',
    'PMF vs PDF',
    'p(x) notation',
    'f(x) density',
    'probability distribution function',
    'how probability is distributed',
    'probability function formula',
    'probability function properties',
    'probability function examples',
    'random variable probability'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // ways — aggregation: 4 methods × situation × output
  const waysTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Method</th>
      <th style="${tableHeaders.aggregation}">When it applies</th>
      <th style="${tableHeaders.aggregation}">What it produces</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fair models &mdash; all outcomes equally likely (coin, die, deck)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equal probability assigned to each outcome</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Counting (<a href="/probability/combinatorics" style="${linkStyle}">combinatorics</a>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">structured equally-likely outcomes (draws, selections, arrangements)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">favorable outcomes &divide; total outcomes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Standard distribution model</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">situation fits a known pattern (binomial, Poisson, normal, exponential, &hellip;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a named PMF or PDF with parameters fit to the problem</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Empirical estimation</td>
      <td style="padding: 12px 15px; color: #34495e;">observations or data available; no theoretical model assumed</td>
      <td style="padding: 12px 15px; color: #34495e;">empirical PMF from frequencies, or histogram / density estimate from samples</td>
    </tr>
  </tbody>
</table>
`

  // pdf_pmf — comparison: PMF vs PDF across 6 attributes
  const pdfPmfTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Attribute</th>
      <th style="${tableHeaders.comparison}">PMF (discrete)</th>
      <th style="${tableHeaders.comparison}">PDF (continuous)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">p(x) or P(X = x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it gives</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the probability that X equals x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the density of probability around x (not a probability)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability that X = x exactly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive whenever x is a possible value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always zero</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability over an interval [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Sigma; p(x) for x in [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&int;<sub>a</sub><sup>b</sup> f(x) dx &mdash; the area under the curve</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Typical visual</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impulse plot &mdash; bars or spikes at each value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smooth curve over the real line</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Example random variables</td>
      <td style="padding: 12px 15px; color: #34495e;">dice rolls, coin tosses, counts, number of arrivals</td>
      <td style="padding: 12px 15px; color: #34495e;">waiting time, height, weight, temperature</td>
    </tr>
  </tbody>
</table>
`

  // use — aggregation: 4 uses × what it does × how it works
  const useTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Use</th>
      <th style="${tableHeaders.aggregation}">What it does</th>
      <th style="${tableHeaders.aggregation}">How it works</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Finding the probability of an event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gives a numerical chance to a specific outcome or range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum p(x) over event values (discrete) or integrate f(x) over an interval (continuous)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Understanding distribution shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reveals where probability is concentrated, spread, or skewed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspect peaks, clusters, and tails of the function</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Computing summary measures</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quantifies long-run average and spread</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/expected-value" style="${linkStyle}">expected value</a> and <a href="/probability/variance" style="${linkStyle}">variance</a> are computed using p(x) or f(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Predictions and decisions</td>
      <td style="padding: 12px 15px; color: #34495e;">models real processes; estimates risks and rare-event probabilities</td>
      <td style="padding: 12px 15px; color: #34495e;">use the PF in simulations, forecasting, and probability-based decisions</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone — 7 aspects × statement
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Statement</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What a probability function is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a mathematical rule describing how probability is distributed over the values of a random variable</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two forms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">PMF p(x) for discrete random variables; PDF f(x) for continuous random variables</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mathematical requirements</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-negative everywhere; total probability sums (PMF) or integrates (PDF) to 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Getting a probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete: sum p(x) over event values; continuous: integrate f(x) over the interval (area under the curve)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">How to determine it</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">symmetry, counting, fitting a standard distribution, or estimating from data</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it enables</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expected value, variance, distributions, CDF, predictions and decisions</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Role in the framework</td>
      <td style="padding: 12px 15px; color: #34495e;">the engine that converts events into computable probabilities for any random variable</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: properties, how to determine one, and why we need them each
  // name their own h2. Kept the PMF/PDF comparison — it spans both child
  // pages, so neither can own it, and the heading here reads only "The Two
  // Forms of a Probability Function". Added the three case-and-letter
  // distinctions this page owns, which the notation sections of six other
  // probability pages inherit from it. "Can a density exceed 1?" moved to
  // probability-function/pdf — the dedicated page for densities wins.
  // FAQ pass 2026-10-31: kept all three. Added the random-chord paradox
  // (fact box under symmetry) and the empirical PMF (data method), both in
  // "Ways to Figure Out the Probability Function", which no heading asks.
  // The two pitfalls stay with pmf and pdf, which already ask them.
  const faqQuestions = {
    obj1: {
      question: "What is the difference between PMF and PDF?",
      answer: "Which kind of variable they describe, and how you read a value off them. A PMF is for discrete variables and gives probability directly: p(x) = P(X = x). A PDF is for continuous variables and gives density, not probability — you have to integrate it over an interval before it means anything. For a continuous variable P(X = x) is 0 at every single point.",
      sectionId: "function"
    },
    obj2: {
      question: "What is the difference between capital P and lowercase p?",
      answer: "They take different arguments. Capital P is the probability measure: it consumes an event and returns a number, which is why [the axioms](!/probability/axioms) speak of P(A) and P(Ω). Lowercase p is the probability mass function: it consumes a value. So P(X = 3) and p(3) can name the same number while being different kinds of object.",
      sectionId: "notation"
    },
    obj4: {
      question: "Why are X and x written differently?",
      answer: "Because they are different objects, not one symbol in two sizes. Capital X is the random variable — the rule; lowercase x is a particular value it might take. The case carries the whole distinction, which is why P(x = x) collapses into a tautology and loses the question being asked. Observed data conventionally arrives lowercase, as x₁, …, xₙ.",
      sectionId: "notation"
    },
    obj5: {
      question: "Can one random experiment have more than one fair probability function?",
      answer: "Yes, when “at random” leaves room for choice. Ask how likely a random chord of a circle is to be longer than a side of the inscribed equilateral triangle. Picking two random endpoints on the circle gives $\\frac{1}{3}$, a random distance from the centre gives $\\frac{1}{2}$, and a random midpoint inside the disc gives $\\frac{1}{4}$. Each is a different symmetry, and so a different probability function (Bertrand, 1889).",
      sectionId: "ways"
    },
    obj6: {
      question: "What is an empirical PMF?",
      answer: "A probability function estimated from data rather than derived from a model. Count how often each value appears among the observations and divide by the total number of observations. The relative frequencies are non-negative and add up to $1$, so they form a valid PMF. For continuous data the counterpart is a histogram or a smoothed curve, which serves as an estimated PDF.",
      sectionId: "ways"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Probability Function",
      "description": "Learn probability functions: PMF for discrete variables, PDF for continuous variables, properties, notation, determining probability functions, and connections to distributions and expectations.",
      "url": "https://www.learnmathclass.com/probability/probability-function",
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
        "name": "Probability Function"
      },
      "teaches": [
        "What a probability function is: mathematical relation describing probability distribution",
        "Notation and symbols: X, x, p(x), f(x), P(·), integrals",
        "Ways to determine probability functions: symmetry, counting, models, data",
        "Two forms: PMF for discrete, PDF for continuous",
        "Properties: non-negativity and total probability equals one",
        "How to use probability functions: finding event probabilities, understanding shape",
        "Computing expected value and variance from probability functions",
        "PMF: assigns probability to each discrete value",
        "PDF: shows density, probabilities from areas under curve",
        "Connection to distributions, CDF, random variables, and models"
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
          "name": "Probability Function",
          "item": "https://www.learnmathclass.com/probability/probability-function"
        }
      ]
    }
  }

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — $p_X(x) = P(X = x)$ for discrete variables
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$, density for continuous variables
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — the type described by a PMF
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — the type described by a PDF
- [Random Variable](!/probability/definitions#random_variable) — the object any probability function describes`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    notation:{
      title:`Notation and Symbols`,
      lead: `Probability's core grammar in three marks: the case distinction that separates a variable from its value, the operator that turns an event into a number, and the two letters that split discrete from continuous. Every symbol is catalogued among the [probability symbols](!/math-symbols/probability), with commands in the [LaTeX](!/latex) reference and keys on the [mathematical keyboard](!/keyboard).`,
      inherited: `The integral $\\int f(x)\\,dx$ that turns density into probability is owned by [definite integrals](!/calculus/integrals/definite#2); the inequality signs inside events by [inequality notation](!/algebra/inequalities/linear#notation); function grammar by [function notation](!/functions/basics#5).`,
      entries: [
        {
          id: 'capital-x-lowercase-x',
          tex: `$X$ · $x$`,
          read: `capital X, the random variable; lowercase x, a value it takes`,
          means: `Case carries the distinction: capital $X$ names the random variable — the whole uncertain quantity, before any experiment runs — while lowercase $x$ names one particular value it might take. $P(X = x)$ reads "the chance the variable lands on that value".`,
          cases: `Several variables queue alphabetically — $X, Y, Z$ — with $x_1, x_2$ enumerating values; observed data conventionally arrives lowercase, which is why sample lists are written $x_1, \\ldots, x_n$.`,
          confusedWith: `A single letter used twice. $X$ and $x$ are different objects, not one symbol in two sizes — writing $P(x = x)$ collapses the statement into a tautology and loses the question being asked.`,
        },
        {
          id: 'p-operator',
          tex: `$P(\\cdot)$`,
          read: `P of — the probability of`,
          means: `An operator that eats an event and returns a number in $[0,1]$: whatever describes the event goes inside the parentheses — $P(X = 3)$, $P(X > 10)$, $P(a \\le X \\le b)$. The dot is a placeholder for the empty slot, not a multiplication.`,
          cases: `Capital $P$ is reserved for the probability measure — a set function on events, which is why [the axioms](!/probability/axioms) speak of $P(A)$ and $P(\\Omega)$ rather than $P(x)$; the lowercase $p$ is a different animal, below.`,
          confusedWith: `Function application on a number. $P$ takes an **event**, not a value — $P(3)$ is meaningless without a variable to compare against; the event $X = 3$ is what carries the meaning.`,
        },
        {
          id: 'pmf-pdf-letters',
          tex: `$p(x)$ · $f(x)$`,
          read: `little p of x; f of x`,
          means: `Two letters mark the great divide: $p(x)$ is the discrete probability mass — an actual chance — while $f(x)$ is the continuous density, a rate rather than a probability. **The Two Forms of a Probability Function** below works the distinction.`,
          cases: `The split has teeth: $p(x)$ may be read straight off, while $f(x)$ must be integrated over an interval before it means anything — for a continuous variable $P(X = x) = 0$ at every single point.`,
          alsoWritten: `Subscripts disambiguate when several variables share a page — $p_X(x)$, $f_X(x)$ — standard in multivariable work and mandatory once joint and marginal functions appear together.`,
          confusedWith: `$f(x)$ as a probability. A density can exceed $1$ without contradiction — only its area is bounded; reading a tall curve as "more than certain" is the classic misstep the continuous case invites.`,
        },
      ],
      symbolsHref: `/math-symbols/probability`,
      symbolsLabel: `All probability symbols`,
      parentHref: `/probability`,
      parentLabel: `Probability`,
      before:``,
      after:``,


    },
    ways:{
      title:`Ways to Figure Out the Probability Function`,
      content:`
A probability function doesn't appear automatically. There are only a few practical ways we decide what the probabilities (or densities) should be. Almost every situation fits into one of the following approaches.

**1. Using Symmetry** ([Fair Models](!/probability/models))
Sometimes the setup itself tells us all outcomes are equally likely.
**Examples**:
 a [fair coin](!/probability/models/coin-toss), a [fair die](!/probability/models/dice-roll), a shuffled deck.
In these cases:
• every outcome gets the same chance
• the probability function spreads probability evenly across all possible values


Symmetry only works once it is clear which outcomes are the equally likely ones. For a coin or a die the faces settle it, but a continuous setup can leave room for choice. To draw a random chord of a circle, one can pick its two endpoints at random on the circle, pick its distance from the center at random, or pick its midpoint at random inside the disc, and each of these sounds like the fair way to do it.

**2. Using Counting** ([Combinatorics](!/probability/combinatorics))
When outcomes are equally likely but involve structure (drawing balls, cards, forming groups), we use counting.
We figure out the probability function by:
• counting how many outcomes match the condition
• counting how many total outcomes exist
• assigning probabilities using the ratio "favorable / total"

**3. Using a Probabilistic Model** ([Standard Distributions](!/probability/distributions))
Many real situations follow known patterns. We use a known [distribution](!/probability/distributions) instead of deriving everything from scratch.
Examples:
• repeated independent trials → [binomial distribution](!/probability/distributions/discrete#binomial)
• waiting times → [exponential distribution](!/probability/distributions/continuous#exponential)
• measurement noise → [normal distribution](!/probability/distributions/continuous#normal)
• rare events in time → [Poisson distribution](!/probability/distributions/discrete#poisson)

**4. Using Data (Empirical Estimation)**
When we have observations, we estimate the probability function directly from data.
For discrete data:
• count how often each value appears
• divide by the total number of observations
• this gives the empirical PMF

For continuous data:
• build a histogram or use smoothing to approximate the density
• the resulting curve acts as an estimated PDF
`,
      before:``,
      after:``,
  
    },
  
    properties:{
  
      title:`Properties of a Probability Function`,
      content:`
A probability function (whether it is a PMF or a PDF) has to follow a few basic requirements to make sense. These describe what the function itself must look like and how it must behave.

**1. It Cannot Be Negative**
• For [discrete variables](!/probability/random-variables#types): p(x) ≥ 0 for all x
• For [continuous variables](!/probability/random-variables#types): f(x) ≥ 0 for all x
A probability or density can never go below zero.

**2. It Must Account for All Probability**
• For [discrete variables](!/probability/random-variables#types): the sum of p(x) over all possible x equals 1
• For [continuous variables](!/probability/random-variables#types): the total area under f(x) over the entire real line equals 1
Together, all possible outcomes must absorb all the probability.

@academic[pitfall,aside:true,width:35%:Requiring a density to stay below 1
Rejecting $f(x) = 2$ on $[0, \\frac{1}{2}]$ because $2 > 1$ applies the PMF bound $p(x) \\leq 1$ to a density. Its area is $2 \\cdot \\frac{1}{2} = 1$, so it is a valid PDF.
[Read more](!#pitfall-requiring-a-density-to-stay-below-1)]@

There are other characteristics that can describe how a probability function behaves, but these two are the essential ones. Everything else you'll ever see—how intervals get probabilities, how events combine, how distributions are shaped—comes from the basic axioms of probability and the conclusions that follow from them. These two conditions are the foundation, and the rest grows naturally from there.
`,
      before:``,
      after:``,
  
    },
    use:{
      title:`How We Use a Probability Function`,
      content:`
Once we know the probability function of a [random variable](!/probability/random-variables), we can start using it to answer meaningful questions. The probability function is the tool that lets us turn the idea of uncertainty into concrete numbers.

**1. Finding the Probability of an** [Event](!/probability/events)
• For [discrete variables](!/probability/random-variables#types), we add up p(x) for the values that belong to the event.
• For [continuous variables](!/probability/random-variables#types), we take the area under f(x) over the interval of interest.
This tells us how likely a certain outcome or range of outcomes is.

**2. Understanding the Shape of a Distribution**
• The probability function shows where probability is concentrated.
• It helps us see if values cluster, spread out, or have long tails.
• It tells us whether outcomes tend to be centered around something or scattered widely.

**3. Computing the Expected Value and Variance**
• The [expected value](!/probability/expected-value) uses p(x) or f(x) to find the long-run average outcome.
• The [variance](!/probability/variance) shows how much the values tend to vary around that average.
These are key numbers for summarizing the behavior of a random variable.

**4. Making Predictions and Decisions**
• Probability functions help model real processes, such as waiting times, counts, or measurements.
• They let us estimate risks, compare scenarios, and evaluate chances of rare or extreme events.
• They are central to simulations, forecasting, and probability-based decision making.

A probability function is more than a definition — it is the engine behind almost every calculation and interpretation in probability. Once we have it, we can analyze the [random variable](!/probability/random-variables) in a meaningful, quantitative way.
`,
      before:``,
      after:``,
  
    },


    pdf_pmf:{
  
      title:`The Two Forms of a Probability Function`,
      content:`
A probability function comes in two different forms, depending on whether the random variable takes separate values or ranges over a continuum. These two forms behave differently, but both serve the same purpose: they show how probability is spread out.

**1.** [Probability Mass Function (PMF)](!/probability/probability-function#pmf) — **Discrete Case**
The PMF is used when the random variable takes separate, countable values (like 0, 1, 2, 3… or the faces of a die).
• p(x) tells us the probability that X equals the value x.
• Each value gets its own probability.
• All the probability values together must add up to 1.
Examples: number of heads, number of arrivals, rolling a die, drawing a card from a finite deck.

**2.** [Probability Density Function (PDF)](!/probability/probability-function#pdf) — **Continuous Case**
The PDF is used when the random variable ranges over a continuous interval (like measurements, time, distance).
• f(x) is not a probability; it shows how tightly probability is packed around x.
• Actual probabilities come from the area under the curve of f(x).
• The total area under the entire density curve must be 1.
Examples: waiting times, heights, lengths, measurement errors, anything that can take any real value in an interval.

**3. How They Relate**
• Both PMF and PDF describe where probability is located.
• PMF handles individual points; PDF handles intervals.
• PMF assigns probabilities directly; PDF requires integration to get probabilities.
• They both reflect the same idea: how likely different outcomes are, given the type of random variable we're working with.

These two forms are simply two versions of the same concept — the probability function — adapted to the nature of the random variable.
`,
      before:``,
      after:``,
  
    },
    connections: {
  title: `Connection to Other Probability Concepts`,
  content: `The probability function does not stand alone. It connects directly to other major ideas in probability, forming the backbone of the entire subject.

**1. [Random Variables](!/probability/random-variables)**
• The probability function describes how a [random variable](!/probability/random-variables) behaves.
• Once we know the PF, we fully understand the variable's distribution.

**2. [Distributions](!/probability/distributions)**
• Every probability distribution is built from its probability function.
• The PF tells us how probability is spread out; the distribution summarizes that spread.

**3. [The Cumulative Distribution Function (CDF)](!/probability/cdf)**
• The CDF adds up probability from negative infinity up to a value.
• It is built directly from the PF:
  – by summing the PMF in the discrete case,
  – by integrating the PDF in the continuous case.

**4. [Probability Models](!/probability/models)**
• A probability model combines:
\t-[the sample space](!/probability/sample-space),
\t-[the events](!/probability/events),
\t-[and the probability function](!/probability/probability-function#function).
• Without the PF, a probability model cannot assign chances to outcomes.

**5. Real-World Problems**
• Almost every calculation—predicting outcomes, estimating risks, modeling processes—begins with knowing the PF.
• It is the starting point for simulations, decision-making, and statistical inference.

The probability function is not just a definition. It is the link that connects random variables, distributions, cumulative functions, and probability models into one coherent framework.
`
}
,
pmf: {
      title: `Probability Mass Function (PMF)`,
      content: `
The **Probability Mass Function (PMF)** serves as the fundamental building block for understanding discrete random variables. Unlike continuous distributions where probability spreads across intervals, discrete random variables can only take on specific, countable values—like the number of heads in coin flips or the sum when rolling dice.

The PMF, denoted $p(x)$ or $P(X = x)$, tells us exactly how much probability "mass" sits at each possible outcome. Think of it like distributing weight across specific points rather than spreading it continuously. For a fair six-sided die, the PMF assigns exactly $\\frac{1}{6}$ probability mass to each outcome from 1 to 6.

Two critical properties define valid PMFs: First, probabilities must be non-negative: $p(x) \\geq 0$ for all $x$. Second, the total probability must equal one: $\\sum_{\\text{all } x} p(x) = 1$. This captures the certainty that **something** must occur when we observe the random variable.

Visualizing a PMF typically involves vertical bars or "impulses" at each possible value, with heights representing probabilities. This distinct, separated structure contrasts sharply with the smooth curves of continuous probability density functions. The PMF gives us complete probabilistic information—knowing it lets us calculate probabilities for any event involving our discrete random variable, whether we're finding $P(X > 3)$ or computing expected values and variances.

@academic[pitfall,aside:true,width:35%:Including the boundary value
Reading $P(X > 3)$ for the die as $P(X \\geq 3)$ adds the face $3$ and gives $\\frac{4}{6} = \\frac{2}{3}$. Only the faces $4, 5, 6$ satisfy $X > 3$, so $P(X > 3) = \\frac{3}{6} = \\frac{1}{2}$.
[Read more](!#pitfall-including-the-boundary-value)]@

For the die, an event such as $X > 3$ is answered by listing the faces that belong to it and adding their masses. Each face carries its own $\\frac{1}{6}$, so every face that enters the list changes the total by that amount. This is the step where the inequality sign in the event is turned into a concrete list of values.
      `,
      before: ``,
      after: ``,
      link:`/probability/probability-function/pmf`,
    },

    pdf: {
      title: `Probability Density Function (PDF)`,
      content: `
The **Probability Density Function (PDF)** is how we work with continuous random variables—things that can be any real number in a range, not just discrete counts. Think measurements: weight, voltage, reaction time.

Here's the core problem: if a variable can be literally any value between 0 and 10, there are infinitely many possibilities. So asking "what's the probability it equals exactly 7.3528492...?" gives you zero. With infinite options, any single point has zero probability.

The PDF $f(x)$ solves this by measuring probability concentration rather than probability itself. Where $f(x)$ is high, values cluster. Where it's low, they're sparse. But $f(x) = 0.8$ doesn't mean "80% probability"—it means probability is packed around that point at a rate of $0.8$ per unit length.

To get actual probabilities, you need intervals. Integration gives you the area under the curve:

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This area represents the actual probability of landing between $a$ and $b$.

For any legitimate PDF: first, $f(x) \\geq 0$ always (negative density makes no sense), and second, the total area under the entire curve must equal 1 since the variable has to take **some** value:

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The takeaway: PDFs show you where probability concentrates through their shape. Tall peaks mean common values. Only areas—not heights—give you probabilities.

      `,
      before: ``,
      after: ``,
      link:`/probability/probability-function/pdf`,
    },
    questions: {
      title: `What Questions It Answers`,
      content: `
A probability function is a diagnostic tool. Once defined, it allows us to interrogate the random variable and get precise answers about its behavior:

* **Likelihood:** Which specific outcomes are most frequent?
* **Range:** What is the exact probability that the result falls between $a$ and $b$?
* **Shape:** Is the randomness symmetric, or does it lean heavily in one direction (skewed)?
* **Extremes:** How likely are rare, extreme events (the "tails" of the distribution)?
      `,
      before: ``,
      after: ``
    },

    why: {
      title: `Why We Need It`,
      content: `
The probability function is the bridge between the physical world of experiments and the theoretical world of mathematics.

* **It Builds the Distribution:** You cannot mathematically define a [probability distribution](!/probability/distributions) without the function that governs it.
* **It Enables Calculation:** Every metric we care about—[Expectation](!/probability/expected-value) (averages), [Variance](!/probability/variance) (risk), and **Quantiles**—is calculated directly from this function.
* **It Allows Modeling:** To analyze real-world phenomena (like stock prices, defect rates, or waiting times), we must fit a probability function to the reality. Without it, we have only raw data, not a predictive model.
      `,
      before: ``,
      after: ``
    },
    summary: {
      title: `Probability Function at a Glance`,
      content: `The page has shown that a probability function is a single idea adapted to two distinct settings — a PMF for discrete random variables and a PDF for continuous ones — both serving the same role of describing how probability is distributed over the values a variable can take. The sheet below collects the most-used facts in a single reference card, with each line pairing an aspect of the probability function with a concise statement that captures it.`,
      before: ``,
      after: ``,
    },
    pitfalls: {
      title: `Common Pitfalls`,
      content: `Each of the two mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Both slips apply a rule from the wrong kind of probability function. For a discrete variable $X > 3$ leaves out the value $3$, and a density may rise above $1$, since only its area is a probability. Listing the values of the event, or computing a probability from the density, catches both.`,
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
  
  }

  const introContent = {
    id: "intro",
    title: "The Engine of Probability",
    content: `
The probability function is the mathematical core of any random variable. It is the specific rule—whether a formula, a table, or a graph—that translates uncertain outcomes into precise numbers, telling us exactly how probability is distributed across the realm of possibilities.
    `
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const demoUnits = {
    u_pmf_0: demoUnitFrame({
      svg: discretePmfDiagrams.binomial,
      caption: 'Binomial PMF, n = 10, p = 0.5',
      text: 'The mass function gives each possible value its own bar: the height at k is P(X = k), the heights add to 1 and nothing stands between the integers. The peak at 5 marks the most likely count. Switch between six discrete families and compare the bar patterns on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_pdf_1: demoUnitFrame({
      svg: continuousPdfDiagrams['normal-pdf'],
      caption: 'Normal density, mean 0, standard deviation 1',
      text: 'The density function has no bars: its height at a point is not a probability, and only the area under the curve over an interval is. The total area is 1 and the peak at the mean is about 0.4 for unit standard deviation. Toggle to the CDF view and watch the area become a height on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
  };

  const pmfPdfTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Two forms of a probability function',
    preface: 'A random variable is described by a PMF when it is discrete and by a PDF when it is continuous. The two look alike but mean different things.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Heights mean different things',
    conclusion: 'A PMF height is a probability; a PDF height is a density, and probability is the area under it.',
    root: { name: 'Probability function', sub: '2 forms' },
    children: [
      { id: 'pmf', name: '[PMF](!/probability/probability-function/pmf)', symbol: '$p(x) = P(X = x)$', sub: 'discrete', items: [
        { label: 'Meaning', text: 'each value has its own probability' }, { label: 'Total', text: 'values sum to 1' }, { label: 'Examples', text: 'a die, number of heads' } ] },
      { id: 'pdf', name: '[PDF](!/probability/probability-function/pdf)', symbol: '$f(x)$', sub: 'continuous', items: [
        { label: 'Meaning', text: 'a density, not a probability' }, { label: 'Total', text: 'area under the curve is 1' }, { label: 'Examples', text: 'waiting times, heights' } ] },
    ],
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'including-the-boundary-value', name: `Including the boundary value`, errorAt: 0,
        what: `An event is written with a strict inequality, such as $X > 3$, and the boundary value is counted as if the inequality were $\\geq$. For a discrete variable the boundary value carries its own mass, so including it changes the answer.`,
        wrong: [`For a fair die,
$$P(X > 3) = p(3) + p(4) + p(5) + p(6)$$
$$= \\frac{4}{6} = \\frac{2}{3}$$`],
        right: [`Only the faces greater than $3$ belong to the event.`, `$$P(X > 3) = p(4) + p(5) + p(6)$$
$$= \\frac{3}{6} = \\frac{1}{2}$$`],
        why: `For a continuous variable a single point has probability zero, so $>$ and $\\geq$ give the same answer. The habit carries over to discrete variables, where it does not hold.`,
        check: `Write the event as a list of values before adding. Here $X > 3$ lists the faces $4, 5, 6$, so the answer must be $3 \\cdot \\frac{1}{6} = \\frac{1}{2}$. Also, $P(X > 3)$ and $P(X \\leq 3)$ must add to $1$: the right answer gives $\\frac{1}{2} + \\frac{1}{2} = 1$, while the wrong one gives $\\frac{2}{3} + \\frac{1}{2} = \\frac{7}{6}$.` },
      { id: 'requiring-a-density-to-stay-below-1', name: `Requiring a density to stay below 1`, errorAt: 0,
        what: `A function is checked as a PDF and rejected because its height goes above $1$ somewhere. The bound $p(x) \\leq 1$ belongs to a PMF, whose values are probabilities; a density value is not a probability.`,
        wrong: [`$f(x) = 2$ on $[0, \\frac{1}{2}]$ and $0$ elsewhere has $f(x) = 2 > 1$, so it is declared not to be a probability function.`],
        right: [`Check the two properties. $f(x) \\geq 0$ everywhere, and the total area is $\\int_0^{1/2} 2\\,dx = 2 \\cdot \\frac{1}{2} = 1$. Both hold, so $f$ is a valid PDF: the uniform density on $[0, \\frac{1}{2}]$.`],
        why: `The first probability functions met are PMFs, where every value is a probability between $0$ and $1$, and the same picture is carried over to the height of a density curve.`,
        check: `Compute a probability from the density instead of reading its height. $P(0 \\leq X \\leq \\frac{1}{4}) = 2 \\cdot \\frac{1}{4} = \\frac{1}{2}$, a proper probability, even though the height is $2$.` },
    ],
  };

  return {
    props: {
      pageTheorems,
    pitfallData,
    pmfPdfTree,
    demoUnits,
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      waysTable,
      pdfPmfTable,
      useTable,
      summaryTable,
      seoData: {
        title: "Probability Function: PMF and PDF Explained | Learn Math Class",
        description: "Learn probability functions: PMF for discrete variables, PDF for continuous variables, properties, notation, determining probability functions, and connections to distributions and expectations.",
        keywords: keyWords.join(", "),
        url: "/probability/probability-function",
        name: "Probability Function"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ProbabilityFunctionPage({ pageTheorems,  pitfallData,pmfPdfTree, 
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  waysTable,
  pdfPmfTable,
  useTable,
  summaryTable, demoUnits
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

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
        id:'ways',
        title:sectionsContent.ways.title,
        link:'',
        content:[
          sectionsContent.ways.content,
          <DiagramFrame
            key={'feature-matrix-probability-function-ways-figure-out-matrix'}
            id="probability-function-ways-figure-out-matrix"
            title="Ways to Figure Out the Probability Function"
            source="/probability/probability-function"
            related={false}
          >
            <FeatureMatrix data={fm_waysTable} />
          </DiagramFrame>,
          `@academic[punchline:A probability function is never handed to us: symmetry, counting, a standard model or data has to supply it.]@`,
        ]
    },
   
    {
        id:'function',
        title:sectionsContent.pdf_pmf.title,
        link:'',
        content:[
          sectionsContent.pdf_pmf.content,
          <DiagramFrame
            key={'feature-matrix-probability-function-two-forms-probability-matrix'}
            id="probability-function-two-forms-probability-matrix"
            title="The Two Forms of a Probability Function"
            source="/probability/probability-function"
            related={false}
          >
            <FeatureMatrix data={fm_pdfPmfTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'pdf_pmf-diagram'}
            id="pmf-pdf-tree"
            title="PMF and PDF"
            source="/probability/probability-function"
          >
            <TopDownTree data={pmfPdfTree} />
          </DiagramFrame>,
        ]
    },
    {
       id: 'pmf',
       title: sectionsContent.pmf.title,
       link: sectionsContent.pmf.link, // Link to child page when ready  /probability/probability-function/pmf
       content: [ 
        sectionsContent.pmf.content ,
        <div key={'discrete'} style={{transform:'scale(0.8)'}}>
          <DiscreteProbabilityDistributions/>
        </div>,
                <div key={'unit-u_pmf_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_pmf_0 }} />,
          `For continuous variables the bars give way to a density.`,
        ]
    },
    {
       id: 'pdf',
       title: sectionsContent.pdf.title,
       link: sectionsContent.pdf.link, // Link to child page when ready /probability/probability-function/pdf
       content: [
         sectionsContent.pdf.content ,
         <Theorem key={'thm-pdf-interval-probability'} id="pdf-interval-probability" data={pageTheorems} components={THEOREM_COMPONENTS} />,
         <Theorem key={'thm-pdf-properties'} id="pdf-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
         <div  key={'continuous'} style={{transform:'scale(0.8)'}}>
         <ContinuousProbabilityDistributions/>

         </div>,
                  <div key={'unit-u_pdf_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_pdf_1 }} />,
          `What questions such functions answer is taken up next.`,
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
            sheet={probRandomVarsNotationSheet}
            current={'/probability/probability-function'}
          />,
        ]
    },
     {
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
          sectionsContent.properties.content,
        ]
    },
    
    {
        id:'use',
        title:sectionsContent.use.title,
        link:'',
        content:[
          sectionsContent.use.content,
          <DiagramFrame
            key={'feature-matrix-probability-function-how-we-use-matrix'}
            id="probability-function-how-we-use-matrix"
            title="How We Use a Probability Function"
            source="/probability/probability-function"
            related={false}
          >
            <FeatureMatrix data={fm_useTable} />
          </DiagramFrame>,
        ]
    },

   
    {
        id: 'questions',
        title: sectionsContent.questions.title,
        link: '',
        content: [
          sectionsContent.questions.content,
          <DiagramFrame
            key={'four-sides-probability-function-questions'}
            id="probability-function-questions"
            title="What Questions It Answers"
            source="/probability/probability-function"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_pfQuestions} />
          </DiagramFrame>,
        ]
    },
    {
        id: 'why',
        title: sectionsContent.why.title,
        link: '',
        content: [ sectionsContent.why.content ]
    },
    {
  id:'connections',
  title:sectionsContent.connections.title,
  link:'',
  content:[ 
    sectionsContent.connections.content,
    <DiagramFrame
      key={'concept-map-probability-function-connections'}
      id="probability-function-connections"
      title="Connection to Other Probability Concepts"
      source="/probability/probability-function"
      related={false}
    >
      <ConceptMap data={cm_probabilityFunctionPath} variant="path" />
    </DiagramFrame>,
   ]
},
    {
       id: 'summary',
       title: sectionsContent.summary.title,
       link: '',
       content: [
         sectionsContent.summary.content,
         <DiagramFrame
           key={'property-sheet-probability-function-summary'}
           id="probability-function-summary"
           title="Probability Functions at a Glance"
           source="/probability/probability-function"
           related={false}
         >
           <PropertySheet data={probabilityFunctionSummarySheet} variant="sheet" />
         </DiagramFrame>,
       ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:'',
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="probability-function-pitfalls"
            title="Common pitfalls with probability functions"
            source="/probability/probability-function"
            after={sectionsContent.pitfalls.after}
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
        title:`Probability Function FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Function</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
     showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Probability Section"/>
   <LessonLinks url="/probability/probability-function" />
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