

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'law of large numbers',
//     'law of large numbers explained',
//     'weak law of large numbers',
//     'strong law of large numbers',
//     'sample mean convergence',
//     'LLN probability',
//     'law of large numbers formula',
//     'convergence in probability',
//     'sample mean population mean',
//     'LLN vs CLT',
//     'law of large numbers examples',
//     'statistical convergence',
//     'average convergence theorem',
//     'law of large numbers applications'
//   ]

//     const sectionsContent={
//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Expected Value](!/probability/definitions#expected_value) — $\\mu = E[X_i]$, the value the sample mean converges to
// - [Random Variable](!/probability/definitions#random_variable) — the i.i.d. variables being averaged
// - [Relative Frequency](!/probability/definitions#relative_frequency) — the empirical counterpart the LLN formalizes`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`Formal Statement of the Law of Large Numbers`,
//       content:`
// Let $X_1, X_2, \\dots, X_n$ be independent and identically distributed [random variables](!/probability/random-variables) with finite mean $\\mu$.  
// Let $\\bar X_n$ denote their sample mean:

// $$\\displaystyle \\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$$

// As the sample size $n$ increases, the sample mean converges to the population mean in probability:

// $$\\displaystyle \\bar X_n \\xrightarrow{P} \\mu$$

// This means that for any $\\varepsilon > 0$, no matter how small:

// $$\\displaystyle \\lim_{n \\to \\infty} P(|\\bar X_n - \\mu| > \\varepsilon) = 0$$

// The probability that the sample mean differs from $\\mu$ by more than any fixed amount approaches zero as the sample size grows.

// This result does not depend on the shape of the original distribution.  
// Only [independence](!/probability/independence), identical distribution, and finite mean are required.  
// Unlike the [Central Limit Theorem](!/probability/central-limit-theorem), finite [variance](!/probability/variance) is not necessary.

// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`What the Theorem Is Really Describing`,
//       content:`
// The Law of Large Numbers is not about individual outcomes or single measurements.  

// Instead, it describes the behavior of the *average* as more and more observations are collected.

// When you flip a coin once, the result is completely unpredictable. When you flip it ten times, the proportion of heads might be anywhere from 0 to 1. But when you flip it a thousand times, something remarkable happens: the proportion stabilizes near 0.5, and deviations become increasingly rare.

// This stabilization is not coincidence—it is mathematical necessity. The Law of Large Numbers guarantees that as the sample size grows, the sample mean gets arbitrarily close to the true [expected value](!/probability/expected-value), with probability approaching certainty.

// The theorem explains why **averages are more reliable than individual observations**. A single measurement tells you little. The average of many measurements tells you almost everything about the underlying mean.

// This is not about eliminating randomness—individual outcomes remain random. The theorem reveals that randomness, when aggregated, produces **predictable patterns**. Individual chaos becomes collective order through the simple act of averaging.
//       `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Objects Involved in the Theorem`,
//       content:`
// The Law of Large Numbers involves several distinct mathematical objects, each playing a specific role. Understanding these objects separately is essential for correct interpretation.

//  **Population mean** ($\\mu$)  
//   The true [expected value](!/probability/expected-value) of the underlying distribution. This is the fixed, deterministic value that the sample mean approaches. It represents what we would obtain if we could average infinitely many observations.

//  **Random variables** ($X_1, X_2, \\dots, X_n$)  
//   Independent copies of the same underlying [random variable](!/probability/random-variables), each drawn from the identical distribution with mean $\\mu$. These are the individual observations or measurements.

//  **Sample mean** ($\\bar X_n$)  
//   The average of the first $n$ observations,
//   $$\\displaystyle \\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$$
//   This is itself a [random variable](!/probability/random-variables)—before data is collected, its value is uncertain. As $n$ increases, this random quantity becomes less random, concentrating near $\\mu$.

//  **Sample size** ($n$)  
//   The number of observations used to compute the average. Larger $n$ produces stronger convergence. The theorem describes behavior as $n \\to \\infty$, but practical convergence begins at finite sample sizes.

// The theorem does not describe how individual observations behave.  
// It describes how the **sample mean** behaves as the sample size grows—specifically, that it converges to the population mean in probability.

// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//   obj4:{
//   title:`Visual Intuition`,
//   content:`
// ### Visual Intuition

// The Law of Large Numbers is best understood visually.  
// Rather than focusing on formulas, this section shows how the sample mean evolves as observations accumulate.

// * **Early samples (small n)**  
//   When the sample size is small, the sample mean is highly volatile. It can swing dramatically with each new observation, landing far from the true mean. Random fluctuations dominate the behavior.

// * **Increasing the sample size**  
//   As more observations are collected, the sample mean begins to stabilize. The wild swings become smaller. The running average starts to hover near the population mean, with deviations becoming less frequent and less severe.

// * **Convergence emerges (large n)**  
//   For sufficiently large samples, the sample mean stays very close to the true mean. Random fluctuations persist, but they become negligible relative to the sample size. The path may wander slightly, but it remains tightly clustered around $\\mu$.

// * **Universal pattern across distributions**  
//   Whether the original data come from [uniform](!/probability/distributions/continuous/uniform), [exponential](!/probability/distributions/continuous/exponential), or [discrete distributions](!/probability/distributions/discrete), the sample mean always converges to the population mean. The specific distribution affects the speed of convergence, but not the eventual outcome.

// These visuals highlight the core message of the theorem:  
// **averaging transforms randomness into predictability**. Individual values remain uncertain, but their average becomes certain at scale.
// `,
//   before:``,
//   after:``,
//   link:'visual-intuition',
// },

//     obj5:{
//   title:`Weak vs Strong Law of Large Numbers`,
//   content:`
// The Law of Large Numbers actually comes in two versions, differing in the strength of their convergence guarantee.

// **Weak Law of Large Numbers (WLLN)**  
// For any $\\varepsilon > 0$, no matter how small:
// $$\\displaystyle \\lim_{n \\to \\infty} P(|\\bar X_n - \\mu| > \\varepsilon) = 0$$

// This says: the probability of the sample mean deviating from $\\mu$ by more than any fixed amount shrinks to zero. The sample mean converges to $\\mu$ **in probability**. This is a statement about probabilities, not about individual sequences.

// **Strong Law of Large Numbers (SLLN)**  
// With probability 1:
// $$\\displaystyle \\bar X_n \\to \\mu \\text{ as } n \\to \\infty$$

// This says: for almost every sequence of observations, the sample mean actually converges to $\\mu$. This is **almost sure convergence**—a stronger form of convergence than the weak law provides. The set of sequences that fail to converge has probability zero.

// **Key Difference**  
// The weak law guarantees that large deviations become unlikely. The strong law guarantees that convergence actually happens for the sequence you observe. Almost sure convergence implies convergence in probability, but not vice versa.

// In practice, both versions lead to the same intuition: **averages stabilize at the true mean**. The distinction matters primarily in theoretical contexts and when analyzing sequences with [dependence](!/probability/independence) or unusual tail behavior.
// `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj6:{
//   title:`When the Law of Large Numbers Applies`,
//   content:`
// The Law of Large Numbers does not apply automatically in every situation.  
// Its validity depends on several key conditions.

//  **Independence**  
//   The observations must not influence one another. If outcomes are correlated or dependent, the stabilization effect can break down. Dependence can cause the sample mean to wander without converging, or converge to the wrong value.

//  **Identical distribution**  
//   Each observation must come from the same underlying distribution. Mixing different distributions—changing means, changing shapes—can prevent convergence. The theorem requires that $\\mu$ is the same for all $X_i$.

//  **Finite mean**  
//   The [expected value](!/probability/expected-value) $\\mu$ must exist and be finite. Distributions with undefined or infinite means (like the Cauchy distribution) violate this requirement. Without a well-defined mean, there is nothing for the sample mean to converge to.

//  **Variance requirement (context-dependent)**  
//   The weak law does not require finite [variance](!/probability/variance)—only finite mean. The strong law typically requires stronger conditions. Heavy-tailed distributions with infinite variance can still satisfy the weak law, but convergence may be slow.

// When these conditions fail, the conclusion of the theorem may no longer hold.  
// In particular, strongly dependent data or distributions without finite means can produce sample means that never stabilize, even as the sample size grows arbitrarily large. [Independence](!/probability/independence) and identical distribution are the core structural requirements.
// `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj7:{
//   title:`Common Misconceptions`,
//   content:`
// The Law of Large Numbers is often misunderstood. The following clarifications address the most common errors.

//  **"Small samples are unreliable."**  
//   Small samples are not wrong—they are simply more variable. The sample mean from a small sample is an unbiased estimator of $\\mu$; it is not systematically incorrect. The issue is [variance](!/probability/variance), not bias. Small samples produce wider ranges of possible values, but their average is still centered at the true mean.

//  **"The theorem guarantees convergence for any finite sample."**  
//   The Law of Large Numbers is an **asymptotic** result. It describes behavior as $n \\to \\infty$, not at any particular finite $n$. There is no fixed sample size where convergence is guaranteed. Practical convergence depends on the distribution's properties—how skewed, how heavy-tailed, how volatile.

//  **"Past results influence future outcomes" (the gambler's fallacy).**  
//   [Independence](!/probability/independence) means no memory. If a fair coin lands heads ten times in a row, the next flip is still 50-50. The Law of Large Numbers does not say that tails become "due" to balance things out. It says that with enough flips, the proportion approaches 0.5, but each individual flip remains independent.

//  **"LLN and CLT are the same thing."**  
//   The Law of Large Numbers tells us the sample mean converges to a value ($\\mu$). The [Central Limit Theorem](!/probability/central-limit-theorem) tells us the distribution of sample means is approximately normal. LLN describes **where** we go; CLT describes **how** we get there. They are complementary, not equivalent.

//  **"Convergence means the sample mean equals the population mean."**  
//   Convergence in probability does not mean equality. It means the probability of large deviations shrinks. For any finite $n$, $\\bar X_n \\neq \\mu$ with positive probability. The theorem describes limiting behavior, not finite-sample certainty.
// `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj8:{
//   title:`LLN vs Central Limit Theorem`,
//   content:`
// The Law of Large Numbers and the [Central Limit Theorem](!/probability/central-limit-theorem) are often confused because both involve sample means and large sample sizes. However, they answer fundamentally different questions.

// **Law of Large Numbers (LLN)**  
// Tells us that as we collect more observations, the sample mean gets closer and closer to the true population mean. This is a statement about **convergence to a specific value**. If you flip a fair coin many times, the proportion of heads approaches 0.5—that's the LLN at work.

// Mathematically:
// $$\\displaystyle \\bar X_n \\xrightarrow{P} \\mu$$

// The sample mean converges to a number. This is deterministic behavior emerging from randomness.

// **Central Limit Theorem (CLT)**  
// Tells us something else entirely: it describes the **shape of the distribution** that sample means follow. Even if individual observations are far from normal, the CLT guarantees that the distribution of sample means will be approximately normal, centered at the population mean, with spread determined by the sample size.

// Mathematically:
// $$\\displaystyle \\frac{\\bar X_n - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1)$$

// The sample mean follows a distribution. This is probabilistic structure revealed by aggregation.

// **Key Differences**  
// • **LLN**: Sample mean → a value (where we're going)
// • **CLT**: Sample means → a distribution (how they're distributed around where we're going)
// • **LLN**: Requires only finite mean
// • **CLT**: Requires finite [variance](!/probability/variance)
// • **LLN**: Describes one sequence converging
// • **CLT**: Describes many sample means forming a bell curve

// Both involve averaging, both require large samples, but they reveal different aspects of how randomness behaves at scale. The LLN tells us **where** the mean goes; the CLT tells us **the shape of the path**.
// `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj9:{
//   title:`Why LLN Is So Important`,
//   content:`
// The Law of Large Numbers is the foundation of statistical estimation and empirical science. It's the reason we trust averages to represent underlying truths.

// Without the LLN, we couldn't justify using sample means as estimates of population parameters. The theorem guarantees that **larger samples produce more reliable estimates**, not as speculation but as mathematical certainty.

// **Statistical Estimation**  
// Sample means are the most common estimators in statistics. The LLN proves they work: as sample size increases, the estimate converges to the true value. This justifies polls, surveys, clinical trials, and quality control sampling.

// **Monte Carlo Methods**  
// Simulation-based techniques rely entirely on the LLN. Generate random samples, compute averages, and those averages converge to theoretical values. This enables numerical integration, risk analysis, and computational probability where closed-form solutions don't exist.

// **Insurance and Risk Management**  
// Individual insurance claims are unpredictable. But portfolios of thousands of policies become remarkably stable. The LLN explains why: aggregate losses converge to expected losses. This makes insurance mathematically viable.

// **Polling and Survey Research**  
// Surveying 1,000 people can predict the opinions of millions. The LLN guarantees that sample proportions converge to population proportions, enabling representative sampling to work.

// **Empirical Science**  
// Repeated measurements converge to true values. Experimental averages approach theoretical predictions. The LLN is why replication matters in science—individual experiments may err, but their average reveals truth.

// The Law of Large Numbers doesn't just describe probability—it enables the entire enterprise of learning from data. Understanding LLN means understanding why statistics works at all.
// `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj10:{
//   title:`Interactive Tools`,
//   content:`
// Explore the Law of Large Numbers through hands-on visualization:

// **Law of Large Numbers Simulator**  
// Watch a single running mean converge to the expected value in real-time. Choose from different distributions—fair coin, biased coin, die rolls, uniform random numbers—and see how the sample mean stabilizes as observations accumulate. Adjust sample size and animation speed to see convergence unfold at your own pace.

// **Convergence Visualizer**  
// Track the distance between sample mean and population mean as sample size grows. See how volatility decreases and deviations become rarer. Control the starting point and watch multiple simulation runs to observe the probabilistic nature of convergence.

// **Distribution Comparison Tool**  
// Compare convergence speed across different distributions. See how [uniform](!/probability/distributions/continuous/uniform), [exponential](!/probability/distributions/continuous/exponential), and heavy-tailed distributions all converge to their means, but at different rates. Understand how distribution shape affects practical convergence speed.

// These tools make abstract convergence tangible. The LLN describes behavior "as n approaches infinity"—but these simulators let you see exactly when "large enough" becomes large enough for practical purposes. Understanding comes from watching the process unfold, not just reading the theorem.
// `,
//   before:``,
//   after:``,
//   link:'',
// },

//     obj11:{
//   title:`Summary`,
//   content:`
// The Law of Large Numbers reveals that randomness becomes predictable through repetition. Individual outcomes remain uncertain, but their average converges to stability.

// The theorem doesn't eliminate randomness—it organizes it. Each observation is still random, still variable, still unpredictable. But the average of many observations escapes this chaos and approaches a fixed value with mathematical certainty.

// Three core insights define the LLN:
// • Averaging reduces variability systematically
// • Sample means converge to population means as sample size grows
// • This convergence requires only [independence](!/probability/independence), identical distribution, and finite mean

// The Law of Large Numbers is why statistics works. It's why we trust sample averages to estimate population parameters. It's why polls can predict elections, why insurance companies stay solvent, why Monte Carlo methods compute probabilities, and why repeated experiments reveal truth.

// Understanding the LLN means understanding why data, when collected carefully and aggregated properly, becomes trustworthy. It's the bridge between the random and the reliable, between individual uncertainty and collective certainty.

// The theorem shows that chaos, when averaged, becomes order.
// `,
//   before:``,
//   after:``,
//   link:'',
// },
//     obj12:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj13:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },
//     obj14:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },


//     obj15:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     }
  
//   }


//   const introContent = {
//   id: "intro",
//   title: "From Randomness to Reliable Averages",
//   content: `
// A single observation can be wildly unpredictable, but averages behave differently. The **Law of Large Numbers** is the theorem that explains why: as you collect more independent data from the same source, the **sample mean** stabilizes and moves toward a fixed target—the true **expected value** of the distribution.

// This page presents the formal statement of the theorem, clarifies what kind of convergence it guarantees, and separates the LLN from nearby ideas such as the **Central Limit Theorem**. It’s the mathematical reason that sampling, estimation, simulation, and empirical measurement can be trusted at all.
// `
// }

//   const faqQuestions = {
//     obj1: {
//       question: "What is the Law of Large Numbers?",
//       answer: "The Law of Large Numbers states that as sample size increases, the sample mean converges to the population mean. Mathematically, for independent identically distributed random variables with finite mean μ, the sample mean X̄ₙ approaches μ in probability as n→∞. This explains why averages become more reliable with more observations."
//     },
//     obj2: {
//       question: "What is the difference between weak and strong law of large numbers?",
//       answer: "The weak law (WLLN) guarantees convergence in probability—the probability of large deviations shrinks to zero. The strong law (SLLN) guarantees almost sure convergence—the sample mean actually converges to μ for almost every sequence. Almost sure convergence is stronger; it implies convergence in probability but not vice versa."
//     },
//     obj3: {
//       question: "When does the Law of Large Numbers apply?",
//       answer: "The LLN requires three conditions: independence (observations don't influence each other), identical distribution (all observations from the same distribution), and finite mean (expected value exists). The weak law needs only finite mean; the strong law may require finite variance. Violations—like dependent data or infinite means—can prevent convergence."
//     },
//     obj4: {
//       question: "What is the difference between LLN and Central Limit Theorem?",
//       answer: "LLN tells us WHERE the sample mean goes (converges to μ). CLT tells us the SHAPE of the distribution of sample means (approximately normal). LLN requires only finite mean; CLT requires finite variance. LLN describes convergence to a value; CLT describes how sample means distribute around that value. They're complementary, not equivalent."
//     },
//     obj5: {
//       question: "Why is the Law of Large Numbers important?",
//       answer: "LLN is the foundation of statistical estimation—it proves that sample means converge to true values. This justifies polling, surveys, Monte Carlo methods, insurance risk pooling, and scientific replication. Without LLN, we couldn't trust sample averages to estimate population parameters. It explains why statistics works."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Law of Large Numbers",
//       "description": "Learn the Law of Large Numbers showing how sample means converge to population means. Understand weak vs strong LLN, conditions, and difference from CLT.",
//       "url": "https://www.learnmathclass.com/probability/large-numbers-law",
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
//         "name": "Law of Large Numbers"
//       },
//       "teaches": [
//         "How sample means converge to population means",
//         "The difference between weak and strong law of large numbers",
//         "Conditions required for LLN: independence, identical distribution, finite mean",
//         "Key differences between LLN and Central Limit Theorem",
//         "Common misconceptions including the gambler's fallacy",
//         "Applications in statistics, insurance, Monte Carlo, and polling"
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
//           "name": "Law of Large Numbers",
//           "item": "https://www.learnmathclass.com/probability/large-numbers-law"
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
//         title: "Law of Large Numbers: Sample Mean Convergence | Learn Math Class",
//         description: "Learn the Law of Large Numbers showing how sample means converge to population means. Understand weak vs strong LLN, conditions, and difference from CLT.",
//         keywords: keyWords.join(", "),
//         url: "/probability/large-numbers-law",
//         name: "Law of Large Numbers"
//       },
        
//        }
//     }
//    }

// export default function LargeNumbersLawPage({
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
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>The Law of Large Numbers</h1>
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



// tables-optimized: v4 | 2026-05-23 | 4 tables (obj5 comparison, obj6 aggregation, obj7 aggregation, obj12 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import distributionExplorerDiagrams from '@/app/components/probability/explorers/distributions/distributionExplorerDiagrams'
import ComparisonTable2 from '@/app/components/infographics/comparison-table/ComparisonTable2'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The Law of Large Numbers says that the sample mean gets closer to the true mean as the number of trials grows. The page states the theorem, explains what it describes, contrasts the weak and strong laws, lists when it applies and the common misconceptions, and compares it with the Central Limit Theorem.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="33" x2="72" y2="33" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><path d="M10.0 56.0 L11.0 56.0 L12.1 56.0 L13.1 56.0 L14.1 56.0 L15.2 56.0 L16.2 49.4 L17.2 44.5 L18.2 45.8 L19.3 46.8 L20.3 47.6 L21.3 44.5 L22.4 41.8 L23.4 39.6 L24.4 40.7 L25.5 41.6 L26.5 39.8 L27.5 38.1 L28.5 36.6 L29.6 37.6 L30.6 38.5 L31.6 37.2 L32.7 38.0 L33.7 36.8 L34.7 37.6 L35.8 36.5 L36.8 35.6 L37.8 36.3 L38.8 35.4 L39.9 34.5 L40.9 35.2 L41.9 35.9 L43.0 35.1 L44.0 35.7 L45.0 36.3 L46.1 36.8 L47.1 36.1 L48.1 36.6 L49.1 37.1 L50.2 37.6 L51.2 38.0 L52.2 37.4 L53.3 36.7 L54.3 36.1 L55.3 35.6 L56.4 35.0 L57.4 34.5 L58.4 34.9 L59.4 34.4 L60.5 34.8 L61.5 34.4 L62.5 33.9 L63.6 34.3 L64.6 33.9 L65.6 33.4 L66.7 33.0 L67.7 33.4 L68.7 33.0 L69.7 33.4 L70.8 33.0" fill="none" stroke="#185FA5" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><text x="68" y="30" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">&#956;</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">averages settle down</text></svg>`,
}

const sw_llnObjects = {
  center: { name: 'Law of Large Numbers', sub: 'the objects involved' },
  quadrants: [
    { label: '$\\mu$', title: 'Population mean', items: [
      'The true [expected value](!/probability/expected-value) of the underlying distribution.',
      'The fixed value that the sample mean approaches.' ] },
    { label: '$X_1, X_2, \\dots, X_n$', title: 'Random variables', items: [
      'Independent copies of the same underlying [random variable](!/probability/random-variables).',
      'Each is drawn from the identical distribution with mean $\\mu$.' ] },
    { label: '$\\bar X_n$', title: 'Sample mean', items: [
      { text: 'The average of the first $n$ observations.', note: '$\\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$' },
      'Itself a random variable; as $n$ increases it concentrates near $\\mu$.' ] },
    { label: '$n$', title: 'Sample size', items: [
      'The number of observations used to compute the average.',
      'Larger $n$ produces stronger convergence.' ] }
  ],
  note: { label: 'What the theorem describes', text: 'Not how individual observations behave, but how the **sample mean** behaves as the sample size grows.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probLimitsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-inequalities-limits'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Law of Large Numbers at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example / note","type":"text"}],"items":[{"id":"r1","name":"Core claim","values":{"c1":"the sample mean X̄ₙ converges to the population mean μ as n grows","c2":"fair coin: proportion of heads → 0.5"}},{"id":"r2","name":"Weak form (WLLN)","values":{"c1":"lim$_{n→∞}$ P(|X̄ₙ − μ| > ε) = 0 — convergence in probability","c2":"large deviations become arbitrarily unlikely"}},{"id":"r3","name":"Strong form (SLLN)","values":{"c1":"P(X̄ₙ → μ) = 1 — almost sure convergence","c2":"the observed sequence itself converges, not just its probabilities"}},{"id":"r4","name":"Required structure","values":{"c1":"[independence](!/probability/independence), identical distribution, finite mean","c2":"finite [variance](!/probability/variance) is not required by the WLLN"}},{"id":"r5","name":"Relation to [CLT](!/probability/central-limit-theorem)","values":{"c1":"LLN names the target μ; CLT describes the shape of fluctuations around it","c2":"LLN: where we go. CLT: how we get there."}},{"id":"r6","name":"Why it matters","values":{"c1":"justifies estimation, polling, Monte Carlo simulation, insurance pooling","c2":"sample averages are trustworthy precisely because of the LLN"}},{"id":"r7","name":"When it fails","values":{"c1":"strong dependence, mixed distributions, or undefined mean","c2":"Cauchy: no finite mean, no convergence at all"}},{"id":"r8","name":"Most common pitfall","values":{"c1":"confusing \"long-run frequency\" with \"memory\" of past outcomes","c2":"the gambler's fallacy"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Common Misconceptions"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Misconception","features":[{"id":"c1","name":"Why it's wrong","type":"text"},{"id":"c2","name":"Correct view","type":"text"}],"items":[{"id":"r1","name":"Small samples are biased","values":{"c1":"small samples are more variable, not systematically off","c2":"the sample mean is an unbiased estimator of μ at any n"}},{"id":"r2","name":"Convergence is guaranteed at finite n","values":{"c1":"the LLN is an asymptotic statement about n → ∞","c2":"no fixed n delivers certainty; practical convergence depends on the distribution"}},{"id":"r3","name":"Past outcomes affect future ones (gambler's fallacy)","values":{"c1":"independence means no memory across trials","c2":"proportions approach μ via more data, not by \"correcting\" past runs"}},{"id":"r4","name":"LLN and CLT are the same theorem","values":{"c1":"they answer different questions about averages","c2":"LLN gives the limit value μ; [CLT](!/probability/central-limit-theorem) gives the limiting shape (normal)"}},{"id":"r5","name":"Convergence means equality","values":{"c1":"convergence in probability is not pointwise equality","c2":"at any finite n, X̄ₙ ≠ μ with positive probability"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("When the Law of Large Numbers Applies"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Condition","features":[{"id":"c1","name":"What it requires","type":"text"},{"id":"c2","name":"What happens if it fails","type":"text"}],"items":[{"id":"r1","name":"[Independence](!/probability/independence)","values":{"c1":"observations do not influence each other","c2":"correlated data can prevent the sample mean from stabilizing"}},{"id":"r2","name":"Identical distribution","values":{"c1":"every Xᵢ is drawn from the same distribution with the same μ","c2":"mixing distributions removes a single μ to converge to"}},{"id":"r3","name":"Finite mean","values":{"c1":"μ = E[Xᵢ] exists and is finite","c2":"no target value to converge to (e.g., Cauchy distribution)"}},{"id":"r4","name":"Finite [variance](!/probability/variance) (context-dependent)","values":{"c1":"not required by WLLN; sometimes assumed in classical SLLN proofs","c2":"heavy-tailed but finite-mean distributions still converge, only more slowly"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Weak vs Strong Law of Large Numbers"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Weak Law (WLLN)","type":"text"},{"id":"c2","name":"Strong Law (SLLN)","type":"text"}],"items":[{"id":"r1","name":"Formal statement","values":{"c1":"lim$_{n→∞}$ P(|X̄ₙ − μ| > ε) = 0","c2":"P(X̄ₙ → μ as n → ∞) = 1"}},{"id":"r2","name":"Convergence type","values":{"c1":"in probability","c2":"almost sure"}},{"id":"r3","name":"What it asserts","values":{"c1":"large deviations become arbitrarily unlikely","c2":"the observed sequence itself actually converges"}},{"id":"r4","name":"Logical strength","values":{"c1":"weaker","c2":"stronger — SLLN ⟹ WLLN, not vice versa"}},{"id":"r5","name":"Typical conditions","values":{"c1":"finite mean (variance not required)","c2":"finite mean; classical proofs assume more"}},{"id":"r6","name":"Practical takeaway","values":{"c1":"a single sample mean is unlikely to stray far from μ","c2":"whatever sequence you observe, its running average converges"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Random variable methods", items: [
      { skill: "Approximate a probability with the central limit theorem", href: "/probability/random-variables/methods/clt-approximation", desc: "Scale the mean and SD to the sum or the average of $n$ terms, standardize, and read $\\Phi(z)$.", level: "composite" },
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite" },
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/large-numbers-law')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/large-numbers-law')

  const keyWords = [
    'law of large numbers',
    'law of large numbers explained',
    'weak law of large numbers',
    'strong law of large numbers',
    'sample mean convergence',
    'LLN probability',
    'law of large numbers formula',
    'convergence in probability',
    'sample mean population mean',
    'LLN vs CLT',
    'law of large numbers examples',
    'statistical convergence',
    'average convergence theorem',
    'law of large numbers applications'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj5 — comparison: Weak vs Strong Law
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Weak Law (WLLN)</th>
      <th style="${tableHeaders.comparison}">Strong Law (SLLN)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Formal statement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>n→∞</sub> P(|X̄<sub>n</sub> − μ| &gt; ε) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X̄<sub>n</sub> → μ as n → ∞) = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Convergence type</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">almost sure</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it asserts</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">large deviations become arbitrarily unlikely</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the observed sequence itself actually converges</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logical strength</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">weaker</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stronger — SLLN ⟹ WLLN, not vice versa</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Typical conditions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite mean (variance not required)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite mean; classical proofs assume more</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Practical takeaway</td>
      <td style="padding: 12px 15px; color: #34495e;">a single sample mean is unlikely to stray far from μ</td>
      <td style="padding: 12px 15px; color: #34495e;">whatever sequence you observe, its running average converges</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — aggregation: conditions for the LLN to apply
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Condition</th>
      <th style="${tableHeaders.aggregation}">What it requires</th>
      <th style="${tableHeaders.aggregation}">What happens if it fails</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">observations do not influence each other</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">correlated data can prevent the sample mean from stabilizing</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identical distribution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every X<sub>i</sub> is drawn from the same distribution with the same μ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mixing distributions removes a single μ to converge to</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Finite mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">μ = E[X<sub>i</sub>] exists and is finite</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no target value to converge to (e.g., Cauchy distribution)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Finite <a href="/probability/variance" style="${linkStyle}">variance</a> (context-dependent)</td>
      <td style="padding: 12px 15px; color: #34495e;">not required by WLLN; sometimes assumed in classical SLLN proofs</td>
      <td style="padding: 12px 15px; color: #34495e;">heavy-tailed but finite-mean distributions still converge, only more slowly</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: common misconceptions
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Misconception</th>
      <th style="${tableHeaders.aggregation}">Why it&apos;s wrong</th>
      <th style="${tableHeaders.aggregation}">Correct view</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Small samples are biased</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small samples are more variable, not systematically off</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the sample mean is an unbiased estimator of μ at any n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Convergence is guaranteed at finite n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the LLN is an asymptotic statement about n → ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no fixed n delivers certainty; practical convergence depends on the distribution</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Past outcomes affect future ones (gambler&apos;s fallacy)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence means no memory across trials</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proportions approach μ via more data, not by &quot;correcting&quot; past runs</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">LLN and CLT are the same theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">they answer different questions about averages</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">LLN gives the limit value μ; <a href="/probability/central-limit-theorem" style="${linkStyle}">CLT</a> gives the limiting shape (normal)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Convergence means equality</td>
      <td style="padding: 12px 15px; color: #34495e;">convergence in probability is not pointwise equality</td>
      <td style="padding: 12px 15px; color: #34495e;">at any finite n, X̄<sub>n</sub> ≠ μ with positive probability</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — summary capstone: Law of Large Numbers at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Core claim</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the sample mean X̄<sub>n</sub> converges to the population mean μ as n grows</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fair coin: proportion of heads → 0.5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Weak form (WLLN)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lim<sub>n→∞</sub> P(|X̄<sub>n</sub> − μ| &gt; ε) = 0 — convergence in probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">large deviations become arbitrarily unlikely</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Strong form (SLLN)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X̄<sub>n</sub> → μ) = 1 — almost sure convergence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the observed sequence itself converges, not just its probabilities</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Required structure</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/independence" style="${linkStyle}">independence</a>, identical distribution, finite mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite <a href="/probability/variance" style="${linkStyle}">variance</a> is <em>not</em> required by the WLLN</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Relation to <a href="/probability/central-limit-theorem" style="${linkStyle}">CLT</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">LLN names the target μ; CLT describes the shape of fluctuations around it</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">LLN: where we go. CLT: how we get there.</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Why it matters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">justifies estimation, polling, Monte Carlo simulation, insurance pooling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sample averages are trustworthy precisely because of the LLN</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When it fails</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strong dependence, mixed distributions, or undefined mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Cauchy: no finite mean, no convergence at all</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Most common pitfall</td>
      <td style="padding: 12px 15px; color: #34495e;">confusing &quot;long-run frequency&quot; with &quot;memory&quot; of past outcomes</td>
      <td style="padding: 12px 15px; color: #34495e;">the gambler&apos;s fallacy</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "Formal Statement of the Law of Large
    // Numbers") — template A, definition last. Running instance: the share of
    // heads in one run of fair coin flips. Old obj1 text is kept in
    // sectionsContent.obj1, unused; its five passages and three formula boxes
    // are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciShareTable = ciTableOpen(['flips', 'heads', 'share of heads']) +
      ciRow(['10', '7', '0.7']) +
      ciRow(['100', '46', '0.46'], { shade: true }) +
      ciRow(['1 000', '508', '0.508']) +
      ciRow(['10 000', '4 994', '0.4994'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
- [Expected Value](!/probability/definitions#expected_value) — $\\mu = E[X_i]$, the value the sample mean converges to
- [Random Variable](!/probability/definitions#random_variable) — the i.i.d. variables being averaged
- [Relative Frequency](!/probability/definitions#relative_frequency) — the empirical counterpart the LLN formalizes`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`Formal Statement of the Law of Large Numbers`,
      content:`
Let $X_1, X_2, \\dots, X_n$ be independent and identically distributed [random variables](!/probability/random-variables) with finite mean $\\mu$.  
Let $\\bar X_n$ denote their sample mean:

@academic[formula_callout:Formal Statement of the Law of Large Numbers
$$\\displaystyle \\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$$]@

As the sample size $n$ increases, the sample mean converges to the population mean in probability:

@academic[formula_callout:Formal Statement of the Law of Large Numbers
$$\\displaystyle \\bar X_n \\xrightarrow{P} \\mu$$]@

This means that for any $\\varepsilon > 0$, no matter how small:

@academic[formula_callout:Formal Statement of the Law of Large Numbers
$$\\displaystyle \\lim_{n \\to \\infty} P(|\\bar X_n - \\mu| > \\varepsilon) = 0$$]@

The probability that the sample mean differs from $\\mu$ by more than any fixed amount approaches zero as the sample size grows.

This result does not depend on the shape of the original distribution.  
Only [independence](!/probability/independence), identical distribution, and finite mean are required.  
Unlike the [Central Limit Theorem](!/probability/central-limit-theorem), finite [variance](!/probability/variance) is not necessary.

`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`What the Theorem Is Really Describing`,
      content:`
The Law of Large Numbers is not about individual outcomes or single measurements.

Instead, it describes the behavior of the **average** as more and more observations are collected.


When you flip a coin once, the result is completely unpredictable. When you flip it ten times, the proportion of heads might be anywhere from 0 to 1. But when you flip it a thousand times, something remarkable happens: the proportion stabilizes near 0.5, and deviations become increasingly rare.

This stabilization is not coincidence—it is mathematical necessity.

`,
  contentAfterRule1: `

The theorem explains why **averages are more reliable than individual observations**. A single measurement tells you little. The average of many measurements tells you almost everything about the underlying mean.

@academic[pitfall,aside:true,width:35%:Expecting tails to be due
Expecting tails to be more likely than $\\frac{1}{2}$ after 10 heads in a row gives the coin a memory it does not have; the next flip is still $\\frac{1}{2}$ either way. The share of heads settles by dilution: after 100 flips its expected value is $\\frac{10 + 45}{100} = 0.55$.
[Read more](!#7)]@

This is not about eliminating randomness—individual outcomes remain random. The theorem reveals that randomness, when aggregated, produces **predictable patterns**. Individual chaos becomes collective order through the simple act of averaging.
      `,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Objects Involved in the Theorem`,
      content:`
The Law of Large Numbers involves several distinct mathematical objects, each playing a specific role. Understanding these objects separately is essential for correct interpretation.

 **Population mean** ($\\mu$)  
  The true [expected value](!/probability/expected-value) of the underlying distribution. This is the fixed, deterministic value that the sample mean approaches. It represents what we would obtain if we could average infinitely many observations.

 **Random variables** ($X_1, X_2, \\dots, X_n$)  
  Independent copies of the same underlying [random variable](!/probability/random-variables), each drawn from the identical distribution with mean $\\mu$. These are the individual observations or measurements.

 **Sample mean** ($\\bar X_n$)  
  The average of the first $n$ observations,
@academic[formula_callout:Objects Involved in the Theorem
  $$\\displaystyle \\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$$]@
  This is itself a [random variable](!/probability/random-variables)—before data is collected, its value is uncertain. As $n$ increases, this random quantity becomes less random, concentrating near $\\mu$.

 **Sample size** ($n$)  
  The number of observations used to compute the average. Larger $n$ produces stronger convergence. The theorem describes behavior as $n \\to \\infty$, but practical convergence begins at finite sample sizes.

The theorem does not describe how individual observations behave.  
It describes how the **sample mean** behaves as the sample size grows—specifically, that it converges to the population mean in probability.

`,
      before:``,
      after:``,
      link:'',
  
    },
  obj4:{
  title:`Visual Intuition`,
  content:`@fact[exactly-half-heads-gets-rarer]@

### Visual Intuition

The Law of Large Numbers is best understood visually.  
Rather than focusing on formulas, this section shows how the sample mean evolves as observations accumulate.

* **Early samples (small n)**  
  When the sample size is small, the sample mean is highly volatile. It can swing dramatically with each new observation, landing far from the true mean. Random fluctuations dominate the behavior.

* **Increasing the sample size**  
  As more observations are collected, the sample mean begins to stabilize. The wild swings become smaller. The running average starts to hover near the population mean, with deviations becoming less frequent and less severe.

* **Convergence emerges (large n)**  
  For sufficiently large samples, the sample mean stays very close to the true mean. Random fluctuations persist, but they become negligible relative to the sample size. The path may wander slightly, but it remains tightly clustered around $\\mu$.

* **Universal pattern across distributions**  
  Whether the original data come from [uniform](!/probability/distributions/continuous/uniform), [exponential](!/probability/distributions/continuous/exponential), or [discrete distributions](!/probability/distributions/discrete), the sample mean always converges to the population mean. The specific distribution affects the speed of convergence, but not the eventual outcome.

These visuals highlight the core message of the theorem:  
**averaging transforms randomness into predictability**. Individual values remain uncertain, but their average becomes certain at scale.
`,
  before:``,
  after:``,
  link:'',
},

    obj5:{
  title:`Weak vs Strong Law of Large Numbers`,
  content:`
The Law of Large Numbers actually comes in two versions, differing in the strength of their convergence guarantee.

**Weak Law of Large Numbers (WLLN)**  
For any $\\varepsilon > 0$, no matter how small:
@academic[formula_callout:Weak vs Strong Law of Large Numbers
$$\\displaystyle \\lim_{n \\to \\infty} P(|\\bar X_n - \\mu| > \\varepsilon) = 0$$]@

This says: the probability of the sample mean deviating from $\\mu$ by more than any fixed amount shrinks to zero. The sample mean converges to $\\mu$ **in probability**. This is a statement about probabilities, not about individual sequences.

**Strong Law of Large Numbers (SLLN)**  
With probability 1:
@academic[formula_callout:Weak vs Strong Law of Large Numbers
$$\\displaystyle \\bar X_n \\to \\mu \\text{ as } n \\to \\infty$$]@


This says: for almost every sequence of observations, the sample mean actually converges to $\\mu$. This is **almost sure convergence**—a stronger form of convergence than the weak law provides. The set of sequences that fail to converge has probability zero.

**Key Difference**  
The weak law guarantees that large deviations become unlikely. The strong law guarantees that convergence actually happens for the sequence you observe.

The strong law implies the weak law, and the reverse fails.

In practice, both versions lead to the same intuition: **averages stabilize at the true mean**. The distinction matters primarily in theoretical contexts and when analyzing sequences with [dependence](!/probability/independence) or unusual tail behavior.

## Weak vs Strong at a Glance

The two versions can be lined up side by side: the statement, the convergence mode they invoke, the structural conditions they need, and what each one practically guarantees.
`,
  before:``,
  after:``,
  link:'',
},

    notation:{
      title:`Law of Large Numbers Notation`,
      lead:`The two laws differ by a single notational choice — where the limit stands relative to $P$ — and the arrows that state them differ only by their riders. This section fixes the rider system, the ε-anatomy of the weak guarantee, and the probability-one spelling of the strong one. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$X_1, \\dots, X_n$, the i.i.d. declaration and $\\bar{X}_n$ come from [random variable](!/probability/random-variables#notation), [independence](!/probability/independence#notation) and [central limit theorem notation](!/probability/central-limit-theorem#notation); $\\mu$ from [expected value notation](!/probability/expected-value#notation); $\\lim_{n \\to \\infty}$ from [limit notation](!/calculus/limits/two-sided#notation).`,
      entries:[
        {
          id:'convergence-riders',
          tex:`$\\xrightarrow{P}$, $\\xrightarrow{\\text{a.s.}}$`,
          read:`converges in probability — converges almost surely`,
          means:`One arrow, different riders: the rider names the mode, and the mode is the entire difference between the two laws **Weak vs Strong Law of Large Numbers** above separates. $\\xrightarrow{P}$ is the weak law's arrow from the **Formal Statement**; the strong law's own mark $\\xrightarrow{\\text{a.s.}}$ rarely appears in elementary texts, which write a bare arrow and say "with probability 1" in prose.`,
          alsoWritten:`$\\operatorname{plim}\\, \\bar{X}_n = \\mu$ — econometrics' spelling of convergence in probability, the arrow traded for a limit operator; some texts set the rider as a subscript, $\\to_P$.`,
          confusedWith:`The CLT's $\\xrightarrow{d}$ from [central limit theorem notation](!/probability/central-limit-theorem#notation). The riders rank — almost-sure implies in-probability implies in-distribution — and an unmarked arrow leans entirely on context to say which is meant, which is why careful statements never drop the rider.`,
        },
        {
          id:'epsilon-statement',
          tex:`$P(|\\bar{X}_n - \\mu| > \\varepsilon)$`,
          read:`the probability of deviating from the mean by more than epsilon`,
          means:`The anatomy of the weak law's guarantee: the [absolute-value](!/algebra/equations/absolute-value#notation) bar measures distance from the target, $\\varepsilon$ names an arbitrary tolerance, and $P(\\cdot)$ wraps the deviation into an event — the object whose probability the limit then sends to zero.`,
          cases:`The claim is quantified: "for every $\\varepsilon > 0$", so the statement must survive every shrinking of the tolerance, not one choice of it; the letter itself comes in two glyphs, $\\varepsilon$ and $\\epsilon$ — one typesetting tradition apart, mathematically identical.`,
          confusedWith:`A fixed small number. $\\varepsilon$ is not "some tiny constant" the statement picked — it is chosen by the challenger and ranges over everything positive; reading it as a single value quietly converts the law's guarantee into a far weaker claim.`,
        },
        {
          id:'lim-position',
          tex:`$P\\big(\\lim_{n \\to \\infty} \\bar{X}_n = \\mu\\big) = 1$`,
          read:`with probability one, the sequence itself converges`,
          means:`The strong law in marks — and the sharpest reading on this page: **the position of the limit is the whole difference between the two laws**. The weak law puts $\\lim$ outside $P$ — a sequence of probabilities falls to zero; the strong law puts $\\lim$ inside $P$ — the convergence itself becomes an event, and that event carries probability one.`,
          cases:`The prose abbreviations line up by tradition: "a.s." (almost surely) in probability, "w.p. 1" (with probability 1) in applied writing, and "a.e." (almost everywhere) in measure theory — three spellings of the same probability-one qualifier.`,
          confusedWith:`Certainty. Probability one is not "always": with infinitely many outcomes, exceptional sequences exist — a coin can land heads forever — but the set of them collects probability zero; the "almost" in "almost surely" is doing precise work, not hedging.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,
      link:'',
},

    obj6:{
  title:`When the Law of Large Numbers Applies`,
  content:`
The Law of Large Numbers does not apply automatically in every situation.  
Its validity depends on several key conditions.

 **Independence**  
  The observations must not influence one another. If outcomes are correlated or dependent, the stabilization effect can break down. Dependence can cause the sample mean to wander without converging, or converge to the wrong value.

 **Identical distribution**  
  Each observation must come from the same underlying distribution. Mixing different distributions—changing means, changing shapes—can prevent convergence. The theorem requires that $\\mu$ is the same for all $X_i$.

 **Finite mean**  
  The [expected value](!/probability/expected-value) $\\mu$ must exist and be finite. Distributions with undefined or infinite means (like the Cauchy distribution) violate this requirement. Without a well-defined mean, there is nothing for the sample mean to converge to.

 **Variance requirement (context-dependent)**  
  The weak law does not require finite [variance](!/probability/variance)—only finite mean. For independent, identically distributed variables the strong law also needs only a finite mean (Kolmogorov). Heavy-tailed distributions with infinite variance can still satisfy the weak law, but convergence may be slow.

When these conditions fail, the conclusion of the theorem may no longer hold.  
In particular, strongly dependent data or distributions without finite means can produce sample means that never stabilize, even as the sample size grows arbitrarily large. [Independence](!/probability/independence) and identical distribution are the core structural requirements.

## Conditions at a Glance

Each requirement plays a specific structural role, and each one fails in its own way; the table below pairs the condition with what it guarantees and the consequence of its violation.
`,
  before:``,
  after:``,
  link:'',
},

    obj7:{
  title:`Common Misconceptions`,
  content:`
The Law of Large Numbers is often misunderstood. The following clarifications address the most common errors.

 **"Small samples are unreliable."**  
  Small samples are not wrong—they are simply more variable. The sample mean from a small sample is an unbiased estimator of $\\mu$; it is not systematically incorrect. The issue is [variance](!/probability/variance), not bias. Small samples produce wider ranges of possible values, but their average is still centered at the true mean.

 **"The theorem guarantees convergence for any finite sample."**  
  The Law of Large Numbers is an **asymptotic** result. It describes behavior as $n \\to \\infty$, not at any particular finite $n$. There is no fixed sample size where convergence is guaranteed. Practical convergence depends on the distribution's properties—how skewed, how heavy-tailed, how volatile.

 **"Past results influence future outcomes" (the gambler's fallacy).**  
  [Independence](!/probability/independence) means no memory. If a fair coin lands heads ten times in a row, the next flip is still 50-50. The Law of Large Numbers does not say that tails become "due" to balance things out. It says that with enough flips, the proportion approaches 0.5, but each individual flip remains independent.

 **"LLN and CLT are the same thing."**  
  The Law of Large Numbers tells us the sample mean converges to a value ($\\mu$). The [Central Limit Theorem](!/probability/central-limit-theorem) tells us the distribution of sample means is approximately normal. LLN describes **where** we go; CLT describes **how** we get there. They are complementary, not equivalent.

 **"Convergence means the sample mean equals the population mean."**  
  Convergence in probability does not mean equality. It means the probability of large deviations shrinks. For any finite $n$, $\\bar X_n \\neq \\mu$ with positive probability. The theorem describes limiting behavior, not finite-sample certainty.

## Pitfalls at a Glance

The errors above share a common pattern: confusing what the theorem says about long-run behavior with claims about single observations or finite samples. The table below collects them with the underlying confusion and the correct view.
`,
  before:``,
  after:``,
  link:'',
},

    misconceptionsMore:{
  title:``,
  content:`One more mistake is worked through here in full, with the wrong and the right working side by side.`,
  before:``,
  after: `The law of large numbers is about the proportion of heads, not their number. The proportion $\\frac{H_n}{n}$ settles at $\\frac{1}{2}$, while the count $H_n$ typically lies further and further from $\\frac{n}{2}$ as $n$ grows, by about $\\frac{\\sqrt{n}}{2}$. Comparing the spread of the count at a large $n$ catches the slip.`,
  link:'',
},

    obj8:{
  title:`LLN vs Central Limit Theorem`,
  content:`
The Law of Large Numbers and the [Central Limit Theorem](!/probability/central-limit-theorem) are often confused because both involve sample means and large sample sizes. However, they answer fundamentally different questions.

**Law of Large Numbers (LLN)**  
Tells us that as we collect more observations, the sample mean gets closer and closer to the true population mean. This is a statement about **convergence to a specific value**. If you flip a fair coin many times, the proportion of heads approaches 0.5—that's the LLN at work.

Mathematically:
@academic[formula_callout:LLN vs Central Limit Theorem
$$\\displaystyle \\bar X_n \\xrightarrow{P} \\mu$$]@

The sample mean converges to a number. This is deterministic behavior emerging from randomness.

**Central Limit Theorem (CLT)**  
Tells us something else entirely: it describes the **shape of the distribution** that sample means follow. Even if individual observations are far from normal, the CLT guarantees that the distribution of sample means will be approximately normal, centered at the population mean, with spread determined by the sample size.

Mathematically:
@academic[formula_callout:LLN vs Central Limit Theorem
$$\\displaystyle \\frac{\\bar X_n - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1)$$]@

The sample mean follows a distribution. This is probabilistic structure revealed by aggregation.

**Key Differences**  
• **LLN**: Sample mean → a value (where we're going)
• **CLT**: Sample means → a distribution (how they're distributed around where we're going)
• **LLN**: Requires only finite mean
• **CLT**: Requires finite [variance](!/probability/variance)
• **LLN**: Describes one sequence converging
• **CLT**: Describes many sample means forming a bell curve

Both involve averaging, both require large samples, but they reveal different aspects of how randomness behaves at scale. The LLN tells us **where** the mean goes; the CLT tells us **the shape of the path**.
`,
  before:``,
  after:``,
  link:'',
},

    obj9:{
  title:`Why LLN Is So Important`,
  content:`
The Law of Large Numbers is the foundation of statistical estimation and empirical science. It's the reason we trust averages to represent underlying truths.

Without the LLN, we couldn't justify using sample means as estimates of population parameters. The theorem guarantees that **larger samples produce more reliable estimates**, not as speculation but as mathematical certainty.

**Statistical Estimation**  
Sample means are the most common estimators in statistics. The LLN proves they work: as sample size increases, the estimate converges to the true value. This justifies polls, surveys, clinical trials, and quality control sampling.

**Monte Carlo Methods**  
Simulation-based techniques rely entirely on the LLN. Generate random samples, compute averages, and those averages converge to theoretical values. This enables numerical integration, risk analysis, and computational probability where closed-form solutions don't exist.

**Insurance and Risk Management**  
Individual insurance claims are unpredictable. But portfolios of thousands of policies become remarkably stable. The LLN explains why: aggregate losses converge to expected losses. This makes insurance mathematically viable.

**Polling and Survey Research**  
Surveying 1,000 people can predict the opinions of millions. The LLN guarantees that sample proportions converge to population proportions, enabling representative sampling to work.

**Empirical Science**  
Repeated measurements converge to true values. Experimental averages approach theoretical predictions. The LLN is why replication matters in science—individual experiments may err, but their average reveals truth.

The Law of Large Numbers doesn't just describe probability—it enables the entire enterprise of learning from data. Understanding LLN means understanding why statistics works at all.
`,
  before:``,
  after:``,
  link:'',
},

    obj10:{
  title:`Interactive Tools`,
  content:`
Explore the Law of Large Numbers through hands-on visualization:

**Law of Large Numbers Simulator**  
Watch a single running mean converge to the expected value in real-time. Choose from different distributions—fair coin, biased coin, die rolls, uniform random numbers—and see how the sample mean stabilizes as observations accumulate. Adjust sample size and animation speed to see convergence unfold at your own pace.

**Convergence Visualizer**  
Track the distance between sample mean and population mean as sample size grows. See how volatility decreases and deviations become rarer. Control the starting point and watch multiple simulation runs to observe the probabilistic nature of convergence.

**Distribution Comparison Tool**  
Compare convergence speed across different distributions. See how [uniform](!/probability/distributions/continuous/uniform), [exponential](!/probability/distributions/continuous/exponential), and heavy-tailed distributions all converge to their means, but at different rates. Understand how distribution shape affects practical convergence speed.

These tools make abstract convergence tangible. The LLN describes behavior "as n approaches infinity"—but these simulators let you see exactly when "large enough" becomes large enough for practical purposes. Understanding comes from watching the process unfold, not just reading the theorem.
`,
  before:``,
  after:``,
  link:'',
},

    obj11:{
  title:`Summary`,
  content:`
The Law of Large Numbers reveals that randomness becomes predictable through repetition. Individual outcomes remain uncertain, but their average converges to stability.

The theorem doesn't eliminate randomness—it organizes it. Each observation is still random, still variable, still unpredictable. But the average of many observations escapes this chaos and approaches a fixed value with mathematical certainty.

Three core insights define the LLN:
• Averaging reduces variability systematically
• Sample means converge to population means as sample size grows
• This convergence requires only [independence](!/probability/independence), identical distribution, and finite mean

The Law of Large Numbers is why statistics works. It's why we trust sample averages to estimate population parameters. It's why polls can predict elections, why insurance companies stay solvent, why Monte Carlo methods compute probabilities, and why repeated experiments reveal truth.

Understanding the LLN means understanding why data, when collected carefully and aggregated properly, becomes trustworthy. It's the bridge between the random and the reliable, between individual uncertainty and collective certainty.

The theorem shows that chaos, when averaged, becomes order.
`,
  before:``,
  after:``,
  link:'',
},
    obj12:{
      title:`Law of Large Numbers at a Glance`,
      content:`The table below condenses the full LLN picture — its core claim, the weak and strong forms, the structural conditions it relies on, its relationship to the Central Limit Theorem, the practical reasons it matters, and the situations in which it fails — into a single quick-reference card.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj13:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },
    obj14:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    obj15:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    }
  
  }


  const introContent = {
  id: "intro",
  title: "From Randomness to Reliable Averages",
  content: `
A single observation can be wildly unpredictable, but averages behave differently. The **Law of Large Numbers** is the theorem that explains why: as you collect more independent data from the same source, the **sample mean** stabilizes and moves toward a fixed target—the true **expected value** of the distribution.

This page presents the formal statement of the theorem, clarifies what kind of convergence it guarantees, and separates the LLN from nearby ideas such as the **Central Limit Theorem**. It’s the mathematical reason that sampling, estimation, simulation, and empirical measurement can be trusted at all.
`
}

  // FAQ pass: all five originals named their own h2 — Formal Statement,
  // Weak vs Strong, When the Law Applies, LLN vs Central Limit Theorem, Why
  // LLN Is So Important. Replaced with four of the misconceptions the page
  // lists as unheaded bullets, starting with the gambler's fallacy — the
  // most consequential misreading of this theorem anywhere.
  // FAQ pass 2026-10-31: kept all four; moved obj3's sectionId from 5 to 7,
  // where the convergence-is-not-equality misconception sits. Added the count
  // of heads versus the share (pitfall box), the Cauchy failure (only in the
  // conditions and at-a-glance tables) and the sequences that never converge
  // (the "almost surely" line of the notation section).
  const faqQuestions = {
    obj1: {
      question: "Does a run of heads make tails more likely?",
      answer: "No — that is the gambler's fallacy. Independence means the coin has no memory: after ten heads, the next flip is still 50-50. The Law of Large Numbers does not say tails become “due” to balance the record. It says the proportion of heads approaches 0.5 over enough flips, which happens by dilution, not by correction.",
      sectionId: "7"
    },
    obj2: {
      question: "How large does the sample need to be for the Law of Large Numbers to apply?",
      answer: "There is no such number. The law is asymptotic: it describes behavior as n → ∞, not at any particular finite n. No sample size guarantees convergence. How quickly the sample mean settles depends on the distribution — skewness, heavy tails and high variance all slow it down. Rules of thumb like n ≥ 30 come from elsewhere, not from this theorem.",
      sectionId: "7"
    },
    obj3: {
      question: "Does convergence mean the sample mean eventually equals the true mean?",
      answer: "No. Convergence in probability means the chance of a large deviation shrinks toward zero, not that the gap closes to nothing. For any finite n, the sample mean differs from μ with positive probability. The theorem describes limiting behavior, not finite-sample certainty — there is no point at which the two become equal.",
      sectionId: "7"
    },
    obj4: {
      question: "Are small samples wrong, or just noisy?",
      answer: "Noisy. A sample mean from a small sample is an unbiased estimator — it is centered on the true mean, not systematically off it. What small samples have is higher [variance](!/probability/variance): a wider range of plausible values around the right center. The problem is spread, not bias, and the two get conflated constantly.",
      sectionId: "7"
    },
    obj5: {
      question: "Does the number of heads get closer to half the number of flips?",
      answer: "No, only the share of heads does. The count $H_n$ has variance $\\frac{n}{4}$, so its typical distance from $\\frac{n}{2}$ is $\\frac{\\sqrt{n}}{2}$: about $5$ heads after $100$ flips and $50$ after $10{,}000$. The share $\\frac{H_n}{n}$ has standard deviation $\\frac{1}{2\\sqrt{n}}$, which falls from $0.05$ to $0.005$ over the same flips. Dividing by $n$ is the step that makes the gap shrink.",
      sectionId: "7"
    },
    obj6: {
      question: "Does the Law of Large Numbers work for the Cauchy distribution?",
      answer: "No. The Cauchy distribution has no finite mean, so the law's finite-mean condition fails and there is no value for the sample mean to settle at. Its tails are so heavy that single huge observations keep dragging the average around however large $n$ becomes: the average of $n$ standard Cauchy values is again standard Cauchy, as spread out as one observation. The missing ingredient is the mean, not the variance.",
      sectionId: "6"
    },
    obj7: {
      question: "Can the share of heads fail to converge to one half?",
      answer: "Yes, in principle, but with probability zero. A fair coin can land heads forever, and that sequence's share is $1$, not $\\frac{1}{2}$; infinitely many other sequences miss too. The strong law says all such exceptional sequences together carry probability $0$, which is what almost surely means: $P\\big(\\lim_{n \\to \\infty} \\bar{X}_n = \\mu\\big) = 1$. Probability one is not the same as always.",
      sectionId: "notation"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Law of Large Numbers",
      "description": "Learn the Law of Large Numbers showing how sample means converge to population means. Understand weak vs strong LLN, conditions, and difference from CLT.",
      "url": "https://www.learnmathclass.com/probability/large-numbers-law",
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
        "name": "Law of Large Numbers"
      },
      "teaches": [
        "How sample means converge to population means",
        "The difference between weak and strong law of large numbers",
        "Conditions required for LLN: independence, identical distribution, finite mean",
        "Key differences between LLN and Central Limit Theorem",
        "Common misconceptions including the gambler's fallacy",
        "Applications in statistics, insurance, Monte Carlo, and polling"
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
          "name": "Law of Large Numbers",
          "item": "https://www.learnmathclass.com/probability/large-numbers-law"
        }
      ]
    }
  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const llRng = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const llRun = (seed) => { const r = llRng(seed); let h = 0; return Array.from({ length: 300 }, (_, i) => { h += r() < 0.5 ? 1 : 0; return h / (i + 1); }); };
  const llA = llRun(14), llB = llRun(1);
  const llAt = (run) => (x) => { const i = Math.min(299, Math.max(0, Math.round(x) - 1)); return run[i]; };
  const llPieces = (run, c) => [[1, 20], [20, 80], [80, 300]].map(([a, b]) => ({ fn: llAt(run), from: a, to: b, ends: [null, null], color: c }));
  const fpLlnRuns = { kind: 'pieces', svgTitle: 'Running proportion of heads in two simulated sequences of 300 fair coin flips: wide swings early, both settle near 0.5', xRange: [0, 300], yRange: [0, 1.1], xStep: 50, yStep: 0.25, xLetter: 'n', yLetter: 'share of heads',
    pieces: [].concat(llPieces(llA, 'f'), llPieces(llB, 'r'), [{ fn: () => 0.5, from: 0, to: 300, ends: [null, null], color: 'g', ghost: [] }]),
    notes: [{ x: 120, y: 1.02, text: 'two runs of 300 fair coin flips', pos: 'e' }, { x: 120, y: 0.94, text: 'navy line: the true mean 0.5', pos: 'e', color: 'g' }, { x: 120, y: 0.86, text: 'early: large swings', pos: 'e' }, { x: 120, y: 0.78, text: 'later: both hug 0.5', pos: 'e' }],
    caption: 'The running average settles; single flips stay random' };
  const fpLlnDilution = { kind: 'pieces', svgTitle: 'Expected share of heads after ten heads in a row: 0.5 + 5/n, falling toward 0.5 without any compensating tails', xRange: [0, 300], yRange: [0, 1.1], xStep: 50, yStep: 0.25, xLetter: 'n', yLetter: 'expected share',
    pieces: [{ fn: (n) => 0.5 + 5 / n, from: 10, to: 300, ends: ['closed', null], color: 'r', label: { text: '0.5 + 5/n', x: 40, y: 0.625, pos: 'ne' } }, { fn: () => 0.5, from: 0, to: 300, ends: [null, null], color: 'g', ghost: [] }],
    notes: [{ x: 120, y: 1.02, text: 'start: 10 heads in a row', pos: 'e' }, { x: 120, y: 0.94, text: 'every later flip still 50-50', pos: 'e' }, { x: 120, y: 0.86, text: 'expected heads: 10 + (n − 10)/2', pos: 'e', color: 'r' }, { x: 120, y: 0.78, text: 'n = 200: 0.525', pos: 'e', color: 'r' }],
    caption: 'The streak is diluted, not cancelled' };
  const conceptIntroFigures = {
    shareTable: ciShareTable,
  };

  const demoUnits = {
    u_8_0: demoUnitFrame({
      svg: distributionExplorerDiagrams['normal-pdf'],
      caption: 'Standard normal density: the shape the central limit theorem adds',
      text: 'The law of large numbers says the sample mean settles at a single value; the central limit theorem adds the shape of the remaining fluctuation around that value, this bell curve, once the deviations are scaled up by the square root of n. Without the scaling the bell would shrink to a spike, which is the law itself. Compare the bell with other density shapes on the',
      href: '/probability/visual-tools/distributions/normal',
      linkText: 'distribution explorer',
    }),
    llnRuns: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLlnRuns),
      caption: 'Two running averages of coin flips',
      text: 'Two simulated sequences of 300 fair coin flips (fixed for this figure). Each curve is the share of heads after n flips. In the first few dozen flips both swing widely, one starting at 1 and the other dropping toward 0.2. As n grows, each new flip moves the average less, and by n = 300 both sit at 0.5, the true mean. The individual flips never became less random; only their average settled.',
    }),
    llnDilution: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLlnDilution),
      caption: 'Why tails are never due',
      text: 'Suppose the first 10 flips of a fair coin are all heads. Every later flip is still heads with probability 1/2, so after n flips the expected number of heads is 10 + (n &#8722; 10)/2 and the expected share is 0.5 + 5/n. The share falls toward 0.5 only because the streak becomes a smaller part of a growing total: no extra tails are needed or expected.',
    }),
  };

  // ComparisonTable2 (obj8): lln-clt-comparison
  const llnCltComparison = {
    kicker: 'law of large numbers',
    title: 'LLN and CLT, side by side',
    intro: 'Both average large samples, and both are about the sample mean; they answer different questions about it.',
    tallyLabel: 'compared',
    subjects: [
      { name: 'Law of Large Numbers', sub: 'LLN' },
      { name: 'Central Limit Theorem', sub: 'CLT', anchor: '/probability/central-limit-theorem', anchorLabel: 'CLT page' },
    ],
    features: [
      { label: 'The question', values: ['where does the sample mean go?', 'how are sample means spread around that value?'] },
      { label: 'Statement', values: ['$\\bar X_n \\xrightarrow{P} \\mu$', '$\\dfrac{\\bar X_n - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0,1)$'] },
      { label: 'The limit is', values: ['a number, the population mean $\\mu$', 'a distribution, the standard normal'],
        note: 'One is deterministic behavior emerging from randomness; the other is probabilistic structure revealed by aggregation.' },
      { label: 'It describes', values: ['one sequence converging', 'many sample means forming a bell curve'] },
      { label: 'It requires', values: ['a finite mean', 'a finite variance'],
        note: 'The CLT asks for more: a finite variance, not just a finite mean.' },
    ],
    footnote: 'The LLN tells **where** the mean goes; the CLT tells **the shape of the path**.',
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.misconceptionsMore into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'expecting-the-count-of-heads-to-even-out', name: `Expecting the count of heads to even out`, errorAt: 0,
        what: `The law is read as a statement about the number of heads: as the flips go on, the count is expected to come closer and closer to exactly half the number of flips.`,
        wrong: [`From $\\frac{H_n}{n} \\to \\frac{1}{2}$, where $H_n$ is the number of heads in $n$ flips, conclude that $H_n - \\frac{n}{2}$ shrinks toward $0$, so that after $10{,}000$ flips the count should sit closer to $5{,}000$ than it sat to $50$ after $100$ flips.`],
        right: [`$H_n$ has variance $n \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{n}{4}$, so its distance from $\\frac{n}{2}$ has standard deviation $\\frac{\\sqrt{n}}{2}$:
$$n = 100: \\ \\frac{\\sqrt{100}}{2} = 5,$$
$$n = 10{,}000: \\ \\frac{\\sqrt{10{,}000}}{2} = 50$$`, `The share $\\frac{H_n}{n}$ has standard deviation $\\frac{1}{2\\sqrt{n}}$, which falls from $0.05$ to $0.005$. The typical gap in the count grows tenfold while the gap in the share shrinks tenfold.`],
        why: `"the average settles at 0.5" sounds like "heads and tails balance out". The law divides by $n$, and that division is what makes the deviation small.`,
        check: `At $n = 10{,}000$, two standard deviations of the count is $2 \\cdot 50 = 100$ heads, so the count usually lands anywhere from $4{,}900$ to $5{,}100$. As a share that same range is only $0.49$ to $0.51$.` },
    ],
  };

   return {
      props:{
        pageTheorems,
        pageFactData,
    pitfallData,
    llnCltComparison,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj5Table,
         obj6Table,
         obj7Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Law of Large Numbers: Sample Mean Convergence | Learn Math Class",
        description: "Learn the Law of Large Numbers showing how sample means converge to population means. Understand weak vs strong LLN, conditions, and difference from CLT.",
        keywords: keyWords.join(", "),
        url: "/probability/large-numbers-law",
        name: "Law of Large Numbers"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }
const FACT_COMPONENTS = {}

export default function LargeNumbersLawPage({ pageTheorems, pageFactData, pitfallData,llnCltComparison, 
  seoData,
  sectionsContent,
  introContent,
  obj5Table,
  obj6Table,
  obj7Table,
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
        lead: `Flip a fair coin again and again and keep track of the share of heads.`,
        content: [
          `After a few flips the share can be almost anything. Does it settle down?`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `In a typical run the share wanders at first and then stays close to 1/2.`,
        content: [
          ciTable('shareTable'),
          `These numbers are one possible run, not a rule. Another run gives other numbers, but the same narrowing around $\\frac{1}{2}$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The average of many independent tries closes in on the expected value.`,
        content: [
          `Each flip is a random variable $X_i$ equal to $1$ for heads and $0$ for tails, with mean $\\mu = \\frac{1}{2}$. The share of heads is their average.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **law of large numbers** states that the sample mean of independent, identically distributed random variables with finite mean $\\mu$ converges in probability to $\\mu$.`,
        formula: [
          `Let $X_1, X_2, \\dots, X_n$ be independent and identically distributed [random variables](!/probability/random-variables) with finite mean $\\mu$.  
Let $\\bar X_n$ denote their sample mean:`,
          `@academic[formula_callout:Formal Statement of the Law of Large Numbers
$$\\displaystyle \\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$$]@
`,
          `As the sample size $n$ increases, the sample mean converges to the population mean in probability:`,
          `@academic[formula_callout:Formal Statement of the Law of Large Numbers
$$\\displaystyle \\bar X_n \\xrightarrow{P} \\mu$$]@
`,
          `This means that for any $\\varepsilon > 0$, no matter how small:`,
          `@academic[formula_callout:Formal Statement of the Law of Large Numbers
$$\\displaystyle \\lim_{n \\to \\infty} P(|\\bar X_n - \\mu| > \\varepsilon) = 0$$]@
`,
          `The probability that the sample mean differs from $\\mu$ by more than any fixed amount approaches zero as the sample size grows.`,
        ],
        footer: `So the share of heads, the average of the $X_i$, gets arbitrarily close to $\\frac{1}{2}$ with probability approaching $1$.`,
      },
      {
        id: 'kind',
        lead: `The law holds whatever the shape of the distribution.`,
        content: [
          `This result does not depend on the shape of the original distribution.  
Only [independence](!/probability/independence), identical distribution, and finite mean are required.  
Unlike the [Central Limit Theorem](!/probability/central-limit-theorem), finite [variance](!/probability/variance) is not necessary.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The law is about the long-run average, not about the next flip.`,
        content: [
          `After $7$ heads in $10$ flips, tails is not due: the next flip is still $\\frac{1}{2}$ either way. The early surplus is diluted by many later flips, not cancelled, as explained in [what the theorem is really describing](!/probability/large-numbers-law#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers what the theorem describes, the objects involved, visual intuition, the weak and strong laws, notation, when the law applies, common misconceptions, the comparison with the central limit theorem, why it matters, interactive tools and a summary.`,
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
          <Theorem key={'thm-law-of-large-numbers'} id="law-of-large-numbers" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrameV2
            key={'four-sides-large-numbers-law-objects'}
            id="large-numbers-law-objects"
            title="Objects Involved in the Theorem"
            source="/probability/large-numbers-law"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_llnObjects} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
                  <div key={'unit-llnRuns'} dangerouslySetInnerHTML={{ __html: demoUnits.llnRuns }} />,
          `Run it again and the early paths change completely; the place they settle does not.`,
          `@academic[pitfall,aside:true,width:35%:Expecting the count of heads to even out
Expecting the number of heads to close in on $\\frac{n}{2}$ confuses the count with the share. The count's distance from $\\frac{n}{2}$ has standard deviation $\\frac{\\sqrt{n}}{2}$: $5$ at $n = 100$, $50$ at $n = 10{,}000$. Only the share's gap shrinks, from $0.05$ to $0.005$.
[Read more](!#pitfall-expecting-the-count-of-heads-to-even-out)]@

The curves in the figure follow the share of heads: the number of heads so far divided by the number of flips. The number of heads itself is a different quantity. After $n$ flips its mean is $\\frac{n}{2}$, and every new flip still moves it by a full unit, no matter how long the run has been.

The law of large numbers is a statement about the share. Dividing by $n$ is the step that turns a count which keeps wandering into an average that settles.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrameV2
            key={'feature-matrix-large-numbers-law-weak-vs-matrix'}
            id="large-numbers-law-weak-vs-matrix"
            title="Weak vs Strong Law of Large Numbers"
            source="/probability/large-numbers-law"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrameV2>,
          `@academic[punchline:The weak law makes a large miss unlikely at each n; the strong law makes the path you observe actually arrive.]@`,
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
            sheet={probLimitsNotationSheet}
            current={'/probability/large-numbers-law'}
          />,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrameV2
            key={'feature-matrix-large-numbers-law-when-law-matrix'}
            id="large-numbers-law-when-law-matrix"
            title="When the Law of Large Numbers Applies"
            source="/probability/large-numbers-law"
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
          <DiagramFrameV2
            key={'feature-matrix-large-numbers-law-common-misconceptions-matrix'}
            id="large-numbers-law-common-misconceptions-matrix"
            title="Common Misconceptions"
            source="/probability/large-numbers-law"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrameV2>,
                  <div key={'unit-llnDilution'} dangerouslySetInnerHTML={{ __html: demoUnits.llnDilution }} />,
            `The surplus of 5 heads is still expected at n = 1000; it is just 0.5% of the flips.`,
            sectionsContent.misconceptionsMore.content,
            <DiagramFrame
              key={'misconceptionsMore-mistakes'}
              id="law-of-large-numbers-pitfalls"
              title="Common pitfalls with the law of large numbers"
              source="/probability/large-numbers-law"
              after={sectionsContent.misconceptionsMore.after}
            >
              <MistakeFix data={pitfallData} variant="trace" />
            </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-u_8_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_8_0 }} />,
          `The key differences above, row by row, with the two theorems side by side.`,
          <DiagramFrameV2
            key={'obj8-comparison'}
            id="lln-clt-comparison"
            title="LLN and CLT, side by side"
            source="/probability/large-numbers-law"
          >
            <ComparisonTable2 data={llnCltComparison} />
          </DiagramFrameV2>,
          `Read across any row and the two theorems split the same way: the LLN fixes the destination, and the CLT describes how sample means scatter around it on the way. The scatter is measured by $\\sigma / \\sqrt{n}$, which is why the CLT needs a finite variance while the LLN does not.`,
          `Why the law matters is set out next.`,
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
          <DiagramFrameV2
            key={'feature-matrix-large-numbers-law-law-large-matrix'}
            id="large-numbers-law-law-large-matrix"
            title="Law of Large Numbers at a Glance"
            source="/probability/large-numbers-law"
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
        title:`Law of Large Numbers FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>The Law of Large Numbers</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}/>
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