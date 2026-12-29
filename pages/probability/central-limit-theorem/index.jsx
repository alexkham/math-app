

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
//     "central limit theorem",
//     "CLT",
//     "sampling distribution",
//     "distribution of sample mean",
//     "normal approximation",
//     "law of large numbers vs CLT",
//     "CLT explained",
//     "sample mean distribution",
//     "statistical inference",
//     "convergence to normal",
//     "CLT conditions",
//     "CLT applications",
//     "standardized sample mean",
//     "why normal distribution appears"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is the Central Limit Theorem?",
//       answer: "The Central Limit Theorem (CLT) states that as sample size increases, the distribution of sample means becomes approximately normal, regardless of the original distribution's shape. This occurs when sampling independent observations with finite mean and variance, and the standardized sample mean converges to a standard normal distribution."
//     },
//     obj2: {
//       question: "What's the difference between CLT and Law of Large Numbers?",
//       answer: "The Law of Large Numbers (LLN) tells us the sample mean converges to a specific value (the population mean), describing deterministic behavior. The Central Limit Theorem describes the shape of the distribution that sample means follow, showing they become normally distributed. LLN tells us where the mean goes; CLT tells us how it gets there."
//     },
//     obj3: {
//       question: "When does the Central Limit Theorem apply?",
//       answer: "The CLT requires: (1) independence - observations must not influence each other, (2) identical distribution - all observations from the same underlying distribution, (3) finite mean - the expected value must exist, and (4) finite variance - variability must be bounded. When these conditions fail, especially with heavy-tailed or strongly dependent data, the CLT may not hold."
//     },
//     obj4: {
//       question: "Why is the Central Limit Theorem important?",
//       answer: "The CLT is the foundation of statistical inference. It enables confidence intervals, hypothesis tests, and probability statements about sample statistics by guaranteeing their distribution is approximately normal. It explains why normal distributions appear everywhere in nature and science, and provides the bridge from probability theory to applied statistics."
//     },
//     obj5: {
//       question: "Does the Central Limit Theorem require normal data?",
//       answer: "No. The CLT does not require the original data to be normal. It works for skewed, discrete, uniform, exponential, or irregular distributions. The theorem states that the distribution of sample means becomes normal as sample size increases, regardless of the original distribution's shape, as long as the required conditions are met."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Central Limit Theorem",
//       "description": "Learn the Central Limit Theorem: how sample means converge to normal distribution. Understand CLT conditions, applications in statistical inference, and key differences from Law of Large Numbers.",
//       "url": "https://www.learnmathclass.com/probability/central-limit-theorem",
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
//         "name": "Central Limit Theorem"
//       },
//       "teaches": [
//         "Formal statement and mathematical definition of the Central Limit Theorem",
//         "How distribution of sample means converges to normality",
//         "Conditions required for CLT to apply: independence, finite mean and variance",
//         "Why scaling by square root of n matters in the theorem",
//         "Difference between Central Limit Theorem and Law of Large Numbers",
//         "Why CLT is fundamental to statistical inference and hypothesis testing",
//         "Common misconceptions about the Central Limit Theorem"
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
//           "name": "Central Limit Theorem",
//           "item": "https://www.learnmathclass.com/probability/central-limit-theorem"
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
// - [Normal Distribution](!/probability/definitions#normal_distribution) — the limiting distribution in the CLT
// - [Random Variable](!/probability/definitions#random_variable) — the i.i.d. variables being summed
// - [Expected Value](!/probability/definitions#expected_value) — $\\mu = E[X_i]$, the mean of each term
// - [Variance](!/probability/definitions#variance) — $\\sigma^2 = \\operatorname{Var}(X_i)$, the spread of each term
// - [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, used in the standardization formula`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`Formal Statement of the Central Limit Theorem`,
//       content:`
// ### Formal Statement of the Central Limit Theorem

// Let $X_1, X_2, \\dots, X_n$ be independent and identically distributed [random variables](!/probability/random-variables) with finite mean $\\mu$ and finite [variance](!/probability/variance) $\\sigma^2$.  
// Let $\\bar X_n$ denote their sample mean.

// As the sample size $n$ increases, the standardized sample mean converges in distribution to a normal [random variable](!/probability/random-variables):

// $\\displaystyle (\\bar X_n - \\mu)\, / \, (\\sigma / \\sqrt{n}) \;\\xrightarrow{d}\; \\mathcal{N}(0,1)$

// This result does not depend on the shape of the original distribution.  
// Only [independence](!/probability/independence), identical distribution, and finite [variance](!/probability/variance) are required.

// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`What the Theorem Is Really Describing`,
//       content:`
// The Central Limit Theorem is not concerned with individual outcomes or single measurements.  
// Instead, it describes the behavior of the *distribution of averages* formed from many observations.

// Even when the original [random variable](!/probability/random-variables) has a skewed, irregular, or discrete distribution, the distribution of the sample mean becomes approximately normal once the sample size is sufficiently large. As the number of observations increases, this distribution moves closer to the familiar bell-shaped curve.

// The theorem explains why normal patterns appear so often in aggregated data.  
// It shows that regularity emerges from the process of averaging itself, largely independent of the original source of randomness.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Objects Involved in the Theorem`,
//       content:`
// The Central Limit Theorem involves several distinct objects, each playing a different role. Keeping these roles separate is essential for correct interpretation.

// * **Original random variable** ($X$) 
//   Represents the outcome of a single experiment or measurement, with mean $\\mu$ and [variance](!/probability/variance) $\\sigma^2$.

// * **Sample** ($X_1, X_2, \\dots, X_n$)  
//   Independent copies of the original [random variable](!/probability/random-variables), drawn under identical conditions.

// * **Sample mean** ($\\bar X_n$) 
//   The average of the sample values,
//   $[ \\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i, ]$
//   which is itself a [random variable](!/probability/random-variables).

// * **Limiting normal distribution**  
//   The [normal distribution](!/probability/distributions/continuous#normal) that the standardized sample mean approaches in distribution as $n$ increases.

// The theorem does not describe how individual observations behave.  
// It describes how the **distribution of the sample mean** behaves as the sample size grows.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Visual Intuition`,
//       content:`
// The Central Limit Theorem is best understood visually.  
// Rather than focusing on formulas, this section shows how distributions change as averaging takes place.

// * **Sample means for small sample sizes**  
//   When the sample size is small, the distribution of the sample mean still reflects the shape of the original distribution. Skewness, discreteness, or irregular structure may remain visible.

// * **Increasing the sample size**  
//   As the sample size grows, the distribution of the sample mean becomes smoother and more symmetric. Random fluctuations are reduced, and a bell-shaped form begins to emerge.

// * **Convergence toward a normal shape**  
//   For sufficiently large samples, the histogram of sample means closely resembles a [normal distribution](!/probability/distributions/continuous#normal), regardless of the original distribution's shape.

// * **Different starting distributions, same outcome**  
//   Whether the original data are uniform, skewed, or discrete, the averaging process drives the sample mean toward the same normal pattern.

// These visuals highlight the core message of the theorem:  
// **it is the act of averaging that produces normality**, not the nature of the original data.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Why Scaling by $\\sqrt{n}$ Matters`,
//       content:`
// As more observations are averaged together, the variability of the sample mean naturally decreases. Larger samples produce more stable averages, with less random fluctuation from one sample to another.

// If we looked at the raw sample mean alone, this shrinking variability would eventually hide all randomness. Scaling by $\sqrt{n}$ counteracts this effect by keeping the spread of the distribution at a visible, meaningful scale.

// The factor $\\sigma / \\sqrt{n}$ reflects how uncertainty decreases with sample size. It captures the rate at which averaging reduces variability and explains why this term appears in the standardized form of the theorem.

// This scaling does not change the shape of the distribution.  
// It allows the limiting normal behavior to be observed and compared across different sample sizes.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`When the Central Limit Theorem Applies`,
//       content:`
// The Central Limit Theorem does not apply automatically in every situation.  
// Its validity depends on several key conditions.

// * **Independence**  
//   The observations must not influence one another. Dependence can distort the behavior of averages and prevent normal convergence.

// * **Identical distribution**  
//   Each observation must come from the same underlying distribution. Mixing different distributions can break the aggregation effect described by the theorem.

// * **Finite mean**  
//   The [expected value](!/probability/expected-value) of the original [random variable](!/probability/random-variables) must exist. Without a well-defined mean, averaging loses its stabilizing effect.

// * **Finite** [variance](!/probability/variance)  
//   The variability of the original distribution must be finite. Extremely heavy-tailed distributions can violate this requirement.

// When these conditions fail, the conclusion of the theorem may no longer hold.  
// In particular, heavy-tailed or strongly dependent data can produce averages that do not resemble a [normal distribution](!/probability/distributions/continuous#normal), even for large sample sizes.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Common Misconceptions`,
//       content:`
// The Central Limit Theorem is often misunderstood. The following clarifications address the most common errors.

// * **"The data become normal."**  
//   The theorem does not claim that the original data change their distribution. Only the distribution of the sample mean is involved.

// * **"The theorem works for any small sample."**  
//   There is no universal sample size at which the approximation becomes accurate. The required size depends on the shape of the original distribution.

// * **"The theorem is only about sums."**  
//   While sums appear in the mathematics, the meaningful object is the average. The scaling by $\sqrt{n}$ is what reveals the limiting behavior.

// * **"Normal data are required."**  
//   Normality of the original distribution is not an assumption. Skewed, discrete, and irregular distributions can all satisfy the theorem's conditions.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`CLT vs Law of Large Numbers`,
//       content:`
// The Central Limit Theorem and the Law of Large Numbers are often confused because both involve sample means and large sample sizes. However, they answer fundamentally different questions.

// The **Law of Large Numbers (LLN)** tells us that as we collect more observations, the sample mean gets closer and closer to the true population mean. This is a statement about **convergence to a specific value**. If you flip a fair coin many times, the proportion of heads approaches 0.5—that's the LLN at work.

// The **Central Limit Theorem (CLT)** tells us something else entirely: it describes the **shape of the distribution** that sample means follow. Even if individual observations are far from normal, the CLT guarantees that the distribution of sample means will be approximately normal, centered at the population mean, with spread determined by the sample size.

// In short:
// - **LLN** → the sample mean **converges to a number** (deterministic behavior)
// - **CLT** → the sample mean **follows a distribution** (probabilistic behavior)

// Both involve averaging, both require large samples, but they reveal different aspects of how randomness behaves at scale. The LLN tells us *where* the mean goes; the CLT tells us *how* it gets there.`,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`Why CLT Is So Important`,
//       content:`
// The Central Limit Theorem is arguably the most important result in probability and statistics. It's the reason statistical inference works at all.

// Without the CLT, we couldn't construct **confidence intervals** or perform **hypothesis tests**. These methods rely on knowing the distribution of sample statistics—and the CLT tells us that distribution is approximately normal, regardless of the underlying data. This universality is extraordinary.

// The theorem also explains why the [normal distribution](!/probability/distributions/continuous#normal) **appears everywhere** in nature and science. Measurement errors, biological traits, financial returns—many phenomena involve summing or averaging independent factors, which is exactly the setup where the CLT applies.

// In practical terms, the CLT allows researchers to:

// • Make probability statements about sample means
// • Quantify uncertainty using standard errors
// • Use z-scores and t-statistics confidently
// • Apply parametric methods even when data aren't perfectly normal

// Perhaps most remarkably, the CLT provides a **bridge from probability theory to applied statistics**. It transforms abstract mathematical results into usable tools for real-world inference. When you see a confidence interval or a p-value, you're seeing the CLT at work—it's the invisible foundation beneath nearly all of statistical practice.`,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:`Interactive Tools`,
//       content:`
// Explore the Central Limit Theorem through hands-on visualization:

// **Central Limit Theorem Simulator**  
// Watch how sample means from any distribution converge to normality. Adjust sample size, number of samples, and choose from uniform, exponential, or binomial distributions. See the histogram transform in real-time as n increases—it's the most direct way to understand what the CLT actually claims.

// **Distribution Explorer**  
// Compare original distributions with their sampling distributions side-by-side. Visualize the exact relationship between population shape and the distribution of sample means. Perfect for seeing why the CLT works across wildly different starting points.

// **Sampling Visualizer**  
// Generate random samples and track how sample means behave. Control independence, sample size, and repetition count. Watch individual samples scatter, then observe the emergent bell curve as you accumulate hundreds or thousands of trials.

// These tools make abstract convergence tangible. The CLT describes behavior "as n approaches infinity"—but these simulators let you see exactly when "large enough" becomes large enough for practical purposes. Understanding comes from seeing the process unfold, not just reading the theorem.`,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:`Summary`,
//       content:`
// The Central Limit Theorem reveals a profound pattern in randomness: when we average independent observations, the result becomes predictable, regardless of how irregular the original data appear.

// The theorem doesn't require normality in the source data. It doesn't matter if observations come from uniform distributions, exponential distributions, or discrete jumps—the distribution of sample means will approach a normal shape as sample size increases.

// This transformation happens through aggregation. Individual values may be chaotic, but their average converges to stability. The randomness doesn't disappear—it reorganizes into a predictable form.

// Three core insights define the CLT:
// • Averaging smooths randomness into regular patterns
// • The [normal distribution](!/probability/distributions/continuous#normal) emerges universally from aggregation
// • Probability becomes predictable at scale

// The Central Limit Theorem is why statistical inference works. It's why we can quantify uncertainty, build confidence intervals, and make probability statements about sample statistics. It connects the irregular world of individual observations to the ordered world of statistical theory.

// Understanding the CLT means understanding why chaos, when averaged, becomes cosmos.`,
//       before:``,
//       after:``,
//       link:'',
  
//     },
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
//     id: "intro",
//     title: "Central Limit Theorem (CLT)-Presenting the Idea",
//     content: `
// Individual random outcomes often look irregular and unpredictable.  
// Yet, when many such outcomes are combined, a striking regularity begins to appear.

// Across experiments, measurements, and simulations, averages tend to form the same familiar bell-shaped pattern — even when the original data are skewed, discrete, or uneven. This recurring behavior is not accidental. It reflects a fundamental mechanism in probability: randomness smooths out when aggregated.

// The Central Limit Theorem explains why this happens.  
// It describes how combining many independent random contributions leads to a stable and universal distribution, forming the mathematical backbone of statistical reasoning, sampling methods, and inference.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Central Limit Theorem: Sample Means and Normal Distribution | Learn Math Class",
//         description: "Learn the Central Limit Theorem: how sample means converge to normal distribution. Understand CLT conditions, applications in statistical inference, and key differences from Law of Large Numbers.",
//         keywords: keyWords.join(", "),
//         url: "/probability/central-limit-theorem",
//         name: "Central Limit Theorem"
//       }
//     }
//   }
// }

// export default function PageTemplate({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//     // {
//     //     id:'12',
//     //     title:sectionsContent.obj12.title,
//     //     link:sectionsContent.obj12.link,
//     //     content:[
//     //       sectionsContent.obj12.content,
//     //     ]
//     // },
//     // {
//     //     id:'13',
//     //     title:sectionsContent.obj13.title,
//     //     link:sectionsContent.obj13.link,
//     //     content:[
//     //       sectionsContent.obj13.content,
//     //     ]
//     // },
//     // {
//     //     id:'14',
//     //     title:sectionsContent.obj14.title,
//     //     link:sectionsContent.obj14.link,
//     //     content:[
//     //       sectionsContent.obj14.content,
//     //     ]
//     // },
//     // {
//     //     id:'15',
//     //     title:sectionsContent.obj15.title,
//     //     link:sectionsContent.obj15.link,
//     //     content:[
//     //       sectionsContent.obj15.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Central Limit Theorem</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//     secondaryNavMode="siblings"  // or "siblings"
//     secondaryNavTitle="Other Pages in Probability Section" 
   
//    />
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


// tables-optimized: v4 | 2026-05-23 | 4 tables (obj3 aggregation, obj6 aggregation, obj7 aggregation, obj8 comparison)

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
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probLimitsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-inequalities-limits'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The Central Limit Theorem says that the mean of many independent random variables is close to normally distributed, whatever their own distribution. The page states the theorem, explains what it really describes and why the scaling by √n matters, when it applies, the common misconceptions, and how it differs from the Law of Large Numbers.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="6" y1="54" x2="74" y2="54" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="6" y1="8" x2="6" y2="54" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="12.0" y="48.8" width="6" height="5.2" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="18.5" y="41.0" width="6" height="13.0" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="25.0" y="29.3" width="6" height="24.7" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="31.5" y="18.9" width="6" height="35.1" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="38.0" y="15.0" width="6" height="39.0" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="44.5" y="18.9" width="6" height="35.1" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="51.0" y="29.3" width="6" height="24.7" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="57.5" y="41.0" width="6" height="13.0" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><rect x="64.0" y="48.8" width="6" height="5.2" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.6"/><path d="M12.0 53.6 L12.7 53.5 L13.5 53.4 L14.2 53.2 L14.9 53.1 L15.7 52.8 L16.4 52.6 L17.1 52.3 L17.9 51.9 L18.6 51.5 L19.3 51.1 L20.0 50.5 L20.8 49.9 L21.5 49.2 L22.2 48.4 L23.0 47.5 L23.7 46.6 L24.4 45.5 L25.2 44.3 L25.9 43.0 L26.6 41.7 L27.4 40.2 L28.1 38.6 L28.8 37.0 L29.6 35.3 L30.3 33.6 L31.0 31.8 L31.7 30.0 L32.5 28.2 L33.2 26.5 L33.9 24.7 L34.7 23.1 L35.4 21.6 L36.1 20.1 L36.9 18.8 L37.6 17.7 L38.3 16.8 L39.1 16.0 L39.8 15.4 L40.5 15.1 L41.2 15.0 L42.0 15.1 L42.7 15.4 L43.4 16.0 L44.2 16.8 L44.9 17.7 L45.6 18.8 L46.4 20.1 L47.1 21.6 L47.8 23.1 L48.6 24.7 L49.3 26.5 L50.0 28.2 L50.8 30.0 L51.5 31.8 L52.2 33.6 L52.9 35.3 L53.7 37.0 L54.4 38.6 L55.1 40.2 L55.9 41.7 L56.6 43.0 L57.3 44.3 L58.1 45.5 L58.8 46.6 L59.5 47.5 L60.3 48.4 L61.0 49.2 L61.7 49.9 L62.5 50.5 L63.2 51.1 L63.9 51.5 L64.6 51.9 L65.4 52.3 L66.1 52.6 L66.8 52.8 L67.6 53.1 L68.3 53.2 L69.0 53.4 L69.8 53.5 L70.5 53.6" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">sums become normal</text></svg>`,
}

// MistakeFix (ledger) 2026-11-18: replaces the table obj7Table (Common misconception / What is actually true); rows and wording taken from the table.
const conceptMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: "Common misconception", instead: "What is actually true" },
  mistakes: [
    { id: "clt-common-misconceptions-1", wrong: "“The data become normal.”", truth: "Only the distribution of the sample mean approaches normal; the original data are unchanged." },
    { id: "clt-common-misconceptions-2", wrong: "“The theorem works for any small sample.”", truth: "The required sample size depends on the shape of the original distribution." },
    { id: "clt-common-misconceptions-3", wrong: "“The theorem is only about sums.”", truth: "Sums appear in the math, but the meaningful object is the average: the scaling by $\\sqrt{n}$ is what reveals the limit." },
    { id: "clt-common-misconceptions-4", wrong: "“Normal data are required.”", truth: "Skewed, discrete, or irregular distributions all satisfy the theorem when the four conditions hold." },
  ],
}
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("CLT vs Law of Large Numbers"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Law of Large Numbers","type":"text"},{"id":"c2","name":"Central Limit Theorem","type":"text"}],"items":[{"id":"r1","name":"What it describes","values":{"c1":"convergence of the sample mean to a single value","c2":"the shape of the distribution the sample mean follows"}},{"id":"r2","name":"Type of statement","values":{"c1":"convergence of the mean to the single number μ","c2":"distributional limit"}},{"id":"r3","name":"Target","values":{"c1":"the population mean μ","c2":"the standard [normal distribution](!/probability/distributions/continuous#normal) N(0, 1) after standardizing"}},{"id":"r4","name":"Scaling","values":{"c1":"none — the raw sample mean converges","c2":"divide by σ ⁄ √n to keep variability visible"}},{"id":"r5","name":"Question answered","values":{"c1":"where does the sample mean go?","c2":"how does it get there?"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("When the Central Limit Theorem Applies"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Condition","features":[{"id":"c1","name":"What it ensures","type":"text"},{"id":"c2","name":"What breaks without it","type":"text"}],"items":[{"id":"r1","name":"[Independence](!/probability/independence)","values":{"c1":"observations don't influence one another, so averaging behaves predictably","c2":"dependence distorts the distribution of the average and prevents normal convergence"}},{"id":"r2","name":"Identical distribution","values":{"c1":"a single source of randomness is being aggregated","c2":"mixing different distributions breaks the aggregation effect"}},{"id":"r3","name":"Finite [mean](!/probability/expected-value)","values":{"c1":"averages have a well-defined center to stabilize around","c2":"no stable center exists; averaging loses its stabilizing effect"}},{"id":"r4","name":"Finite [variance](!/probability/variance)","values":{"c1":"spread is bounded enough for a normal limit to emerge","c2":"heavy-tailed distributions can produce non-normal limits even for large n"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Objects Involved in the Theorem"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Object","features":[{"id":"c1","name":"Symbol","type":"text"},{"id":"c2","name":"Role in the theorem","type":"text"}],"items":[{"id":"r1","name":"Original [random variable](!/probability/random-variables)","values":{"c1":"X","c2":"a single experiment or measurement with mean μ and variance σ²"}},{"id":"r2","name":"Sample","values":{"c1":"X₁, X₂, …, Xₙ","c2":"n independent copies of X drawn under identical conditions"}},{"id":"r3","name":"Sample mean","values":{"c1":"X̄ₙ","c2":"the average (X₁ + … + Xₙ) ⁄ n; itself a random variable"}},{"id":"r4","name":"Limiting [normal distribution](!/probability/distributions/continuous#normal)","values":{"c1":"N(0, 1)","c2":"the distribution that the standardized sample mean approaches as n → ∞"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Approximate a probability with the central limit theorem", href: "/probability/random-variables/methods/clt-approximation", desc: "Scale the mean and SD to the sum or the average of $n$ terms, standardize, and read $\\Phi(z)$.", level: "composite", here: "#6" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the standard deviation of a random variable", href: "/probability/random-variables/methods/standard-deviation", desc: "Find the variance first, then take its square root; the result is in the units of $X$.", level: "composite" },
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite" },
      { skill: "Find the expected value of a sum", href: "/probability/random-variables/methods#linearity-of-expectation", desc: "The variable is a sum or a linear combination of variables whose means you know: $X + Y$, $3X - 2Y + 5$, the total of $n$ dice. It holds whether or not the variables are independent.", level: "atomic" },
    ] },
    { title: "Distribution methods", items: [
      { skill: "Find a normal probability", href: "/probability/distributions/methods/normal-probability", desc: "Standardize with $z = (x - \\mu)/\\sigma$, then read the area from $\\Phi$: left tails, right tails and intervals.", level: "composite" },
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
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/central-limit-theorem')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/central-limit-theorem')

  const keyWords = [
    "central limit theorem",
    "CLT",
    "sampling distribution",
    "distribution of sample mean",
    "normal approximation",
    "law of large numbers vs CLT",
    "CLT explained",
    "sample mean distribution",
    "statistical inference",
    "convergence to normal",
    "CLT conditions",
    "CLT applications",
    "standardized sample mean",
    "why normal distribution appears"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj3 — aggregation: the four objects in the theorem
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Object</th>
      <th style="${tableHeaders.aggregation}">Symbol</th>
      <th style="${tableHeaders.aggregation}">Role in the theorem</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Original <a href="/probability/random-variables" style="${linkStyle}">random variable</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single experiment or measurement with mean μ and variance σ²</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sample</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X₁, X₂, …, Xₙ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n independent copies of X drawn under identical conditions</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sample mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X̄ₙ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the average (X₁ + … + Xₙ) ⁄ n; itself a random variable</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Limiting <a href="/probability/distributions/continuous#normal" style="${linkStyle}">normal distribution</a></td>
      <td style="padding: 12px 15px; color: #34495e;">N(0, 1)</td>
      <td style="padding: 12px 15px; color: #34495e;">the distribution that the standardized sample mean approaches as n → ∞</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — aggregation: the four conditions
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Condition</th>
      <th style="${tableHeaders.aggregation}">What it ensures</th>
      <th style="${tableHeaders.aggregation}">What breaks without it</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">observations don&apos;t influence one another, so averaging behaves predictably</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dependence distorts the distribution of the average and prevents normal convergence</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identical distribution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single source of randomness is being aggregated</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mixing different distributions breaks the aggregation effect</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Finite <a href="/probability/expected-value" style="${linkStyle}">mean</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">averages have a well-defined center to stabilize around</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no stable center exists; averaging loses its stabilizing effect</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Finite <a href="/probability/variance" style="${linkStyle}">variance</a></td>
      <td style="padding: 12px 15px; color: #34495e;">spread is bounded enough for a normal limit to emerge</td>
      <td style="padding: 12px 15px; color: #34495e;">heavy-tailed distributions can produce non-normal limits even for large n</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: misconceptions vs corrections
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Common misconception</th>
      <th style="${tableHeaders.aggregation}">What is actually true</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;The data become normal.&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only the distribution of the sample mean approaches normal; the original data are unchanged</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;The theorem works for any small sample.&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the required sample size depends on the shape of the original distribution</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;The theorem is only about sums.&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sums appear in the math, but the meaningful object is the average — the scaling by √n is what reveals the limit</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">&quot;Normal data are required.&quot;</td>
      <td style="padding: 12px 15px; color: #34495e;">skewed, discrete, or irregular distributions all satisfy the theorem when the four conditions hold</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — comparison: CLT vs LLN, aspect-by-aspect
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Law of Large Numbers</th>
      <th style="${tableHeaders.comparison}">Central Limit Theorem</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it describes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">convergence of the sample mean to a single value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the shape of the distribution the sample mean follows</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Type of statement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">convergence of the mean to the single number μ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distributional limit</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Target</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the population mean μ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the standard <a href="/probability/distributions/continuous#normal" style="${linkStyle}">normal distribution</a> N(0, 1) after standardizing</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none — the raw sample mean converges</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide by σ ⁄ √n to keep variability visible</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Question answered</td>
      <td style="padding: 12px 15px; color: #34495e;">where does the sample mean go?</td>
      <td style="padding: 12px 15px; color: #34495e;">how does it get there?</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: the formal statement, the LLN comparison, the applicability
  // conditions and the importance question each name their own h2 — and the
  // large-numbers-law page has its own LLN-vs-CLT heading, so neither needs
  // the comparison. Kept the normal-data question, which is one of the
  // unheaded misconception bullets, and added its mirror plus the notation
  // section's standard-error and arrow traps.
  // FAQ pass 2026-10-31: kept all five. Added the CLT for a total and the
  // standard error read as the spread of single values (two of the three
  // calculation pitfalls, no heading asks them) and the twelve-uniforms
  // generator (fact box under Visual Intuition).
  const faqQuestions = {
    obj1: {
      question: "Does the Central Limit Theorem require normal data?",
      answer: "No — that is the point of it. The original distribution can be skewed, discrete, uniform, exponential or thoroughly irregular. What the theorem requires is independence, identical distribution, a finite mean and a finite variance. Normality is the conclusion about sample means, never an assumption about the data.",
      sectionId: "6"
    },
    obj2: {
      question: "Does the Central Limit Theorem make my data normal?",
      answer: "No. Nothing about the data changes — the observations keep whatever distribution they always had. What becomes approximately normal is the distribution of the sample mean, which is a different object: it describes the spread of averages across all samples you might have drawn, not the spread of values within one sample.",
      sectionId: "7"
    },
    obj3: {
      question: "How large does n need to be for the Central Limit Theorem to work?",
      answer: "There is no universal number. How fast the approximation improves depends on the shape of the original distribution: a mildly skewed one settles quickly, a heavy-tailed one may need thousands. The familiar n ≥ 30 is a rule of thumb for moderately behaved distributions, not a result the theorem provides.",
      sectionId: "7"
    },
    obj4: {
      question: "Is the standard error σ/√n or σ²/n?",
      answer: "σ/√n. The standard error is a standard deviation, so it carries the same units as the data; σ²/n is the corresponding variance. They differ by a square root, and swapping them mis-scales every confidence interval and test statistic built on the theorem. It is the same second-slot trap as N(μ, σ²) versus N(μ, σ).",
      sectionId: "notation"
    },
    obj5: {
      question: "What does the arrow in convergence in distribution mean?",
      answer: "The d above the arrow says that what converges is the distribution — the shape of the histogram — not the values themselves. That distinguishes it from the plain limit arrow of the law of large numbers, which drives the sample mean to a single constant. Convergence in distribution preserves a whole spread-out limit shape.",
      sectionId: "notation"
    },
    obj6: {
      question: "How do you use the Central Limit Theorem for a sum instead of an average?",
      answer: "Treat the total $S_n$ as approximately $N(n\\mu,\\, n\\sigma^2)$: the means add and so do the variances, so the spread is $\\sigma\\sqrt{n}$, not $n\\sigma$. For 36 packages with $\\mu = 5$ kg and $\\sigma = 2$ kg, the total has mean $180$ kg and spread $\\sqrt{144} = 12$ kg, giving $P(S_{36} > 200) \\approx 0.048$. Taking the spread as $36 \\cdot 2 = 72$ kg gives about $0.39$ instead.",
      sectionId: "7"
    },
    obj7: {
      question: "Is the standard error the spread of single observations?",
      answer: "No, it is the spread of the sample mean. Single values keep the spread $\\sigma$ of the original distribution whatever the sample size. For the exponential with $\\mu = \\sigma = 1$ on this page, about 95% of means of 30 fall between $0.63$ and $1.37$, yet only about 28% of single observations do: $e^{-0.63} - e^{-1.37} \\approx 0.28$. An interval that narrows as $n$ grows is describing the mean.",
      sectionId: "4"
    },
    obj8: {
      question: "Why does adding 12 uniform random numbers give a normal value?",
      answer: "Because the sum is already close to normal, and the numbers 12 and 6 standardize it. Each draw from $[0, 1]$ has mean $\\frac{1}{2}$ and variance $\\frac{1}{12}$, so the total of 12 has mean $6$ and variance exactly $1$; subtracting $6$ centres it at $0$. The result can never pass $\\pm 6$, so it is not exactly normal, but every probability $P(Z \\le z)$ it gives is within $0.003$ of the bell's.",
      sectionId: "4"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Central Limit Theorem",
      "description": "Learn the Central Limit Theorem: how sample means converge to normal distribution. Understand CLT conditions, applications in statistical inference, and key differences from Law of Large Numbers.",
      "url": "https://www.learnmathclass.com/probability/central-limit-theorem",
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
        "name": "Central Limit Theorem"
      },
      "teaches": [
        "Formal statement and mathematical definition of the Central Limit Theorem",
        "How distribution of sample means converges to normality",
        "Conditions required for CLT to apply: independence, finite mean and variance",
        "Why scaling by square root of n matters in the theorem",
        "Difference between Central Limit Theorem and Law of Large Numbers",
        "Why CLT is fundamental to statistical inference and hypothesis testing",
        "Common misconceptions about the Central Limit Theorem"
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
          "name": "Central Limit Theorem",
          "item": "https://www.learnmathclass.com/probability/central-limit-theorem"
        }
      ]
    }
  }

  // Concept introduction (section 1, "Formal Statement of the Central Limit
  // Theorem") — template H, open question. Running instance: averages of 1,
  // 2 and 10 fair dice; the share of averages between 3 and 4 grows from 1/3
  // to 16/36 to about two thirds. Old obj1 text is kept in
  // sectionsContent.obj1, unused; its heading, display formula and three
  // passages are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciDiceTable = ciTableOpen(['dice averaged', 'possible averages', 'chance the average is between 3 and 4', 'shape']) +
    ciRow(['1', '1, 2, 3, 4, 5, 6', '2/6 ≈ 33%', 'flat']) +
    ciRow(['2', '1, 1.5, 2, …, 6', '16/36 ≈ 44%', 'a triangle peaked at 3.5'], { shade: true }) +
    ciRow(['10', '1, 1.1, 1.2, …, 6', 'about two thirds', 'a narrow bell around 3.5'], { last: true, color: '#2563EB', cols: [3] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Normal Distribution](!/probability/definitions#normal_distribution) — the limiting distribution in the CLT
- [Random Variable](!/probability/definitions#random_variable) — the i.i.d. variables being summed
- [Expected Value](!/probability/definitions#expected_value) — $\\mu = E[X_i]$, the mean of each term
- [Variance](!/probability/definitions#variance) — $\\sigma^2 = \\operatorname{Var}(X_i)$, the spread of each term
- [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, used in the standardization formula`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`Formal Statement of the Central Limit Theorem`,
      content:`
### Formal Statement of the Central Limit Theorem

Let $X_1, X_2, \\dots, X_n$ be independent and identically distributed [random variables](!/probability/random-variables) with finite mean $\\mu$ and finite [variance](!/probability/variance) $\\sigma^2$.  
Let $\\bar X_n$ denote their sample mean.

As the sample size $n$ increases, the standardized sample mean converges in distribution to a normal [random variable](!/probability/random-variables):

$\\displaystyle (\\bar X_n - \\mu)\\, / \\, (\\sigma / \\sqrt{n}) \;\\xrightarrow{d}\; \\mathcal{N}(0,1)$

This result does not depend on the shape of the original distribution.  
Only [independence](!/probability/independence), identical distribution, and finite [variance](!/probability/variance) are required.

`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`What the Theorem Is Really Describing`,
      content:`
The Central Limit Theorem is not concerned with individual outcomes or single measurements.
Instead, it describes the behavior of the **distribution of averages** formed from many observations.

`,
  contentAfterRule1: `

As the number of observations increases, this distribution moves closer to the familiar bell-shaped curve.

The theorem explains why normal patterns appear so often in aggregated data.  
It shows that regularity emerges from the process of averaging itself, largely independent of the original source of randomness.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Objects Involved in the Theorem`,
      content:`
The Central Limit Theorem involves several distinct objects, each playing a different role. Keeping these roles separate is essential for correct interpretation.

* **Original random variable** ($X$) 
  Represents the outcome of a single experiment or measurement, with mean $\\mu$ and [variance](!/probability/variance) $\\sigma^2$.

* **Sample** ($X_1, X_2, \\dots, X_n$)  
  Independent copies of the original [random variable](!/probability/random-variables), drawn under identical conditions.

* **Sample mean** ($\\bar X_n$) 
  The average of the sample values,
  $\\bar X_n = \\frac{1}{n}\\sum_{i=1}^n X_i$,
  which is itself a [random variable](!/probability/random-variables).

* **Limiting normal distribution**  
  The [normal distribution](!/probability/distributions/continuous#normal) that the standardized sample mean approaches in distribution as $n$ increases.

The theorem does not describe how individual observations behave.
It describes how the **distribution of the sample mean** behaves as the sample size grows. The table below collects these objects with their notation and the role each plays in the theorem.
`,
      before:``,
      after:``,
      link:'',

    },

    notation:{
      title:`Central Limit Theorem Notation`,
      lead:`The theorem's statement packs three layers of marks into one line: an average that is itself a random variable, an arrow that carries convergence of distributions rather than numbers, and a standardization whose denominator earned its own name. **Objects Involved in the Theorem** above sorts the roles; this section fixes the marks. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$X_1, \\dots, X_n$, the capital/lowercase split and the i.i.d. declaration come from [random variable](!/probability/random-variables#notation) and [independence notation](!/probability/independence#notation); $\\mu$ and $\\sigma^2$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation); the family form $N(\\mu, \\sigma^2)$ from [distribution notation](!/probability/distributions#notation); the summation sign from [sequence notation](!/algebra/sequences/arithmetic#notation).`,
      entries:[
        {
          id:'sample-mean-bar',
          tex:`$\\bar{X}_n$, $S_n$`,
          read:`X-bar-sub-n — the sample mean of n observations; S-sub-n — their sum`,
          means:`The data-average bar lifted to a random variable: capital $X$ under the bar means the average is itself random, and the subscript $n$ keeps the sample size in view — the whole theorem is about what happens as that subscript grows. The partial sum $S_n = \\sum_{i=1}^n X_i$ is its sibling spelling, with $\\bar{X}_n = S_n / n$.`,
          cases:`The theorem wears both: the mean form concentrates while the sum form spreads — $S_n$ is approximately $N(n\\mu,\\, n\\sigma^2)$ while $\\bar{X}_n$ is approximately $N(\\mu,\\, \\sigma^2/n)$ — same statement, rescaled; texts pick whichever makes their application's arithmetic cleaner.`,
          confusedWith:`$\\bar{x}$ the number. Lowercase $\\bar{x}$ is one computed average from one data set; capital $\\bar{X}_n$ is the random variable ranging over every sample that might have been drawn — the [capital/lowercase convention](!/probability/random-variables#notation) doing its most important job on this page.`,
        },
        {
          id:'converges-in-distribution',
          tex:`$\\xrightarrow{d}$`,
          read:`converges in distribution, as n grows`,
          means:`An arrow with a rider: the $d$ says what converges is the **distribution** — the histogram's shape — not the values themselves. It is the moving version of the [equality in distribution](!/probability/distributions#notation) mark $\\overset{d}{=}$: one compares two laws, the other tracks a sequence of laws approaching a limit.`,
          alsoWritten:`$\\xrightarrow{D}$ with a capital rider; $\\Rightarrow$ — the bare double arrow of weak convergence in advanced probability texts, no rider at all; some sources write the limit variable over the arrow instead.`,
          confusedWith:`The plain limit arrow. $\\bar{X}_n \\to \\mu$ (the law of large numbers' statement) drives values to a constant; $\\xrightarrow{d}$ preserves a whole spread-out limit shape — reading the CLT's arrow as a plain limit collapses the bell curve the theorem exists to deliver.`,
        },
        {
          id:'standardization-anatomy',
          tex:`$Z_n = \\dfrac{\\bar{X}_n - \\mu}{\\sigma / \\sqrt{n}}$, $\\mathcal{N}(0,1)$`,
          read:`the standardized sample mean — and the standard normal it approaches`,
          means:`Subtract the center, divide by the spread: the numerator recenters at zero, and the denominator $\\sigma/\\sqrt{n}$ — the **standard error** of the mean, a mark with its own name — rescales to unit spread, which is why the limit's slots hold $(0, 1)$. **Why Scaling by the Square Root Matters** below tells the story behind the $\\sqrt{n}$.`,
          cases:`Calligraphic $\\mathcal{N}$ and plain $N$ name the same family — a typographic preference, not a distinction; for finite $n$ the exact arrow statement is often traded for the approximation idiom, $\\bar{X}_n \\approx N(\\mu, \\sigma^2/n)$, precise enough for practice and silent about the limit.`,
          confusedWith:`The standard error with the variance slot. $\\sigma/\\sqrt{n}$ is a standard deviation while $\\sigma^2/n$ is a variance — the same [second-slot convention trap](!/probability/distributions#notation) as $N(\\mu, \\sigma^2)$ vs $N(\\mu, \\sigma)$, and mixing them mis-scales every interval built on the theorem.`,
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
    obj4:{
      title:`Visual Intuition`,
      content:`
@fact[cauchy-average-never-settles]@

The Central Limit Theorem is best understood visually.  
Rather than focusing on formulas, this section shows how distributions change as averaging takes place.

* **Sample means for small sample sizes**  
  When the sample size is small, the distribution of the sample mean still reflects the shape of the original distribution. Skewness, discreteness, or irregular structure may remain visible.

* **Increasing the sample size**  
  As the sample size grows, the distribution of the sample mean becomes smoother and more symmetric. Random fluctuations are reduced, and a bell-shaped form begins to emerge.

* **Convergence toward a normal shape**  
  For sufficiently large samples, the histogram of sample means closely resembles a [normal distribution](!/probability/distributions/continuous#normal), whatever the shape of the original distribution, as long as its variance is finite.

* **Different starting distributions, same outcome**  
  Whether the original data are uniform, skewed, or discrete, the averaging process drives the sample mean toward the same normal pattern.


These visuals highlight the core message of the theorem:  
**it is the act of averaging that produces normality**, not the nature of the original data.

A flat starting distribution shows the effect at its plainest. A number drawn uniformly from $[0, 1]$ has no peak at all: every value in the interval is equally likely. The sum of two such numbers is already triangular, most likely near $1$, because a total near the middle can come from many pairs, while a total near $0$ or $2$ needs both numbers near the same end. Each further term rounds the corners of the shape a little more.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Why Scaling by $\\sqrt{n}$ Matters`,
      content:`
As more observations are averaged together, the variability of the sample mean naturally decreases. Larger samples produce more stable averages, with less random fluctuation from one sample to another.

If we looked at the raw sample mean alone, this shrinking variability would eventually hide all randomness. Scaling by $\\sqrt{n}$ counteracts this effect by keeping the spread of the distribution at a visible, meaningful scale.

@academic[pitfall,aside:true,width:35%:Standardizing the mean with σ
Finding $P(\\bar X_{25} > 106)$ for $\\mu = 100$, $\\sigma = 15$ with $z = \\frac{106 - 100}{15} = 0.4$ uses the spread of one observation and gives about $0.34$. The mean's spread is $\\frac{15}{\\sqrt{25}} = 3$, so $z = 2$ and the probability is about $0.023$.
[Read more](!#pitfall-standardizing-the-mean-with)]@

The factor $\\sigma / \\sqrt{n}$ reflects how uncertainty decreases with sample size. It captures the rate at which averaging reduces variability and explains why this term appears in the standardized form of the theorem.

This scaling does not change the shape of the distribution.  
It allows the limiting normal behavior to be observed and compared across different sample sizes.

@academic[punchline:The spread of an average shrinks like $\\frac{\\sigma}{\\sqrt{n}}$, and dividing by exactly that keeps the bell from collapsing to a point.]@
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`When the Central Limit Theorem Applies`,
      content:`
The Central Limit Theorem does not apply automatically in every situation.  
Its validity depends on several key conditions.

* **Independence**  
  The observations must not influence one another. Dependence can distort the behavior of averages and prevent normal convergence.

* **Identical distribution**  
  Each observation must come from the same underlying distribution. Mixing different distributions can break the aggregation effect described by the theorem.

* **Finite mean**  
  The [expected value](!/probability/expected-value) of the original [random variable](!/probability/random-variables) must exist. Without a well-defined mean, averaging loses its stabilizing effect.

* **Finite** [variance](!/probability/variance)  
  The variability of the original distribution must be finite. Extremely heavy-tailed distributions can violate this requirement.

When these conditions fail, the conclusion of the theorem may no longer hold.  
In particular, heavy-tailed or strongly dependent data can produce averages that do not resemble a [normal distribution](!/probability/distributions/continuous#normal), even for large sample sizes. The table below pairs each condition with what it ensures and what tends to break when it is violated.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Common Misconceptions`,
      content:`
The Central Limit Theorem is often misunderstood. The following clarifications address the most common errors.

* **"The data become normal."**  
  The theorem does not claim that the original data change their distribution. Only the distribution of the sample mean is involved.

* **"The theorem works for any small sample."**  
  There is no universal sample size at which the approximation becomes accurate. The required size depends on the shape of the original distribution.

* **"The theorem is only about sums."**
  While sums appear in the mathematics, the meaningful object is the average. The scaling by $\\sqrt{n}$ is what reveals the limiting behavior.

* **"Normal data are required."**
  Normality of the original distribution is not an assumption. Skewed, discrete, and irregular distributions can all satisfy the theorem's conditions.

The table below sets each misconception alongside the corresponding correct view so the contrasts are easy to scan.
`,
      before:``,
      after:``,
      link:'',
  
    },
    misconceptionsMore:{
      title:``,
      content:`The misconceptions above concern what the theorem says. Three more errors appear when it is used in a calculation, and each one comes from taking the wrong spread. Each is marked where it happens in the sections above.`,
      before:``,
      after: `Each slip uses the wrong spread. The total of $n$ observations has standard deviation $\\sqrt{n}\\,\\sigma$, not $n\\sigma$; single values keep the spread $\\sigma$; and the sample mean is standardized with $\\frac{\\sigma}{\\sqrt{n}}$. Checking how the answer should depend on $n$ catches each slip.`,
      link:'',

    },
    obj8:{
      title:`CLT vs Law of Large Numbers`,
      content:`
The Central Limit Theorem and the [Law of Large Numbers](!/probability/large-numbers-law) are often confused because both involve sample means and large sample sizes. However, they answer fundamentally different questions.

The **Law of Large Numbers (LLN)** tells us that as we collect more observations, the sample mean gets closer and closer to the true population mean. This is a statement about **convergence to a specific value**. If you flip a fair coin many times, the proportion of heads approaches 0.5—that's the LLN at work.


The **Central Limit Theorem (CLT)** tells us something else entirely: it describes the **shape of the distribution** that sample means follow. Even if individual observations are far from normal, the CLT guarantees that the distribution of sample means will be approximately normal, centered at the population mean, with spread determined by the sample size.

In short:
- **LLN** → the sample mean **converges to a number** (deterministic behavior)
- **CLT** → the sample mean **follows a distribution** (probabilistic behavior)

Both involve averaging, both require large samples, but they reveal different aspects of how randomness behaves at scale. The LLN tells us **where** the mean goes; the CLT tells us **how** it gets there. The table below sets the two theorems side by side across the aspects that most often get confused.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Why CLT Is So Important`,
      content:`
The Central Limit Theorem is arguably the most important result in probability and statistics. It's the reason statistical inference works at all.

Without the CLT, we couldn't construct **confidence intervals** or perform **hypothesis tests**. These methods rely on knowing the distribution of sample statistics—and the CLT tells us that distribution is approximately normal, regardless of the underlying data. This universality is extraordinary.

The theorem also explains why the [normal distribution](!/probability/distributions/continuous#normal) **appears everywhere** in nature and science. Measurement errors, biological traits, financial returns—many phenomena involve summing or averaging independent factors, which is exactly the setup where the CLT applies.

In practical terms, the CLT allows researchers to:

• Make probability statements about sample means
• Quantify uncertainty using standard errors
• Use z-scores and t-statistics confidently
• Apply parametric methods even when data aren't perfectly normal

Perhaps most remarkably, the CLT provides a **bridge from probability theory to applied statistics**. It transforms abstract mathematical results into usable tools for real-world inference. When you see a confidence interval or a p-value, you're seeing the CLT at work—it's the invisible foundation beneath nearly all of statistical practice.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Interactive Tools`,
      content:`
Explore the Central Limit Theorem through hands-on visualization:

**Central Limit Theorem Simulator**  
Watch how sample means from any distribution converge to normality. Adjust sample size, number of samples, and choose from uniform, exponential, or binomial distributions. See the histogram transform in real-time as n increases—it's the most direct way to understand what the CLT actually claims.

**Distribution Explorer**  
Compare original distributions with their sampling distributions side-by-side. Visualize the exact relationship between population shape and the distribution of sample means. Perfect for seeing why the CLT works across wildly different starting points.

**Sampling Visualizer**  
Generate random samples and track how sample means behave. Control independence, sample size, and repetition count. Watch individual samples scatter, then observe the emergent bell curve as you accumulate hundreds or thousands of trials.

These tools make abstract convergence tangible. The CLT describes behavior "as n approaches infinity"—but these simulators let you see exactly when "large enough" becomes large enough for practical purposes. Understanding comes from seeing the process unfold, not just reading the theorem.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:`Summary`,
      content:`
The Central Limit Theorem reveals a profound pattern in randomness: when we average independent observations, the result becomes predictable, regardless of how irregular the original data appear.

The theorem doesn't require normality in the source data. It doesn't matter if observations come from uniform distributions, exponential distributions, or discrete jumps—the distribution of sample means will approach a normal shape as sample size increases.

This transformation happens through aggregation. Individual values may be chaotic, but their average converges to stability. The randomness doesn't disappear—it reorganizes into a predictable form.

Three core insights define the CLT:
• Averaging smooths randomness into regular patterns
• The [normal distribution](!/probability/distributions/continuous#normal) emerges universally from aggregation
• Probability becomes predictable at scale

The Central Limit Theorem is why statistical inference works. It's why we can quantify uncertainty, build confidence intervals, and make probability statements about sample statistics. It connects the irregular world of individual observations to the ordered world of statistical theory.

Understanding the CLT means understanding why chaos, when averaged, becomes cosmos.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:``,
      content:``,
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
    title: "Central Limit Theorem (CLT)-Presenting the Idea",
    content: `
Individual random outcomes often look irregular and unpredictable.  
Yet, when many such outcomes are combined, a striking regularity begins to appear.

Across experiments, measurements, and simulations, averages tend to form the same familiar bell-shaped pattern — even when the original data are skewed, discrete, or uneven. This recurring behavior is not accidental. It reflects a fundamental mechanism in probability: randomness smooths out when aggregated.

The Central Limit Theorem explains why this happens.  
It describes how combining many independent random contributions leads to a stable and universal distribution, forming the mathematical backbone of statistical reasoning, sampling methods, and inference.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const cltFact = (k) => { let f = 1; for (let i = 2; i <= k; i++) f *= i; return f; };
  const cltMean = (n) => (x) => (x < 0 ? 0 : n === 1 ? Math.exp(-x) : x === 0 ? 0 : Math.exp(n * Math.log(n) + (n - 1) * Math.log(x) - n * x - Math.log(cltFact(n - 1))));
  const fpCltShapes = { kind: 'pieces', svgTitle: 'Density of the mean of n exponential observations for n = 1, 4 and 30: skewed at n = 1, a narrowing bell around 1 by n = 30', xRange: [0, 3], yRange: [0, 2.6], xLetter: 'x̄',
    pieces: [
      { fn: cltMean(1), from: 0, to: 3, ends: [null, null], color: 'r', label: { text: 'n = 1', x: 0.18, y: cltMean(1)(0.18), pos: 'ne' } },
      { fn: cltMean(4), from: 0, to: 3, ends: [null, null], color: 'f', label: { text: 'n = 4', x: 1.45, y: cltMean(4)(1.45), pos: 'ne' } },
      { fn: cltMean(30), from: 0.2, to: 2, ends: [null, null], color: 'g', label: { text: 'n = 30', x: 1.12, y: cltMean(30)(1.12), pos: 'ne' } },
    ],
    vlines: [{ x: 1, label: 'μ = 1' }],
    notes: [{ x: 1.8, y: 2.2, text: 'original data: skewed', pos: 'e', color: 'r' }, { x: 1.8, y: 1.95, text: 'means of 30: a bell', pos: 'e', color: 'g' }, { x: 1.8, y: 1.7, text: 'spread shrinks like 1/√n', pos: 'e' }],
    caption: 'Averaging a skewed variable: the sample mean turns bell-shaped' };
  const conceptIntroFigures = {
    diceTable: ciDiceTable,
  };

  const demoUnits = {
    u_notation_0: demoUnitFrame({
      svg: distributionExplorerDiagrams['normal-pdf'],
      caption: 'The standard normal density, the limit shape of averages',
      text: 'The bell curve is the destination of the theorem: whatever shape the original distribution has, the standardised sample mean approaches this density as the sample size grows. Its centre is the population mean and its spread shrinks with the square root of the sample size. Compare the bell with the skewed and flat shapes it emerges from on the',
      href: '/probability/visual-tools/distributions/normal',
      linkText: 'distribution explorer',
    }),
    cltShapes: demoUnitFrame({
      svg: renderFunctionPlotV4(fpCltShapes),
      caption: 'Means of a skewed variable becoming a bell',
      text: 'Start from a strongly skewed variable: an exponential with mean 1 (amber, n = 1). The blue curve is the distribution of the average of 4 such observations: still lopsided, but with a hump. The navy curve is the average of 30: nearly symmetric, bell-shaped and centred on the mean 1, and much narrower. The data never change shape; it is the distribution of the sample mean that turns normal, with spread shrinking like 1/&#8730;n.',
    }),
  };

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.misconceptionsMore into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-by-n-for-a-sum', name: `Multiplying σ by n for a sum`, errorAt: 0,
        what: `A question asks about the total of $n$ observations, and the spread of the total is taken as $n$ times the spread of one observation. The standard deviations are added as if they were lengths laid end to end.`,
        wrong: [`For 36 independent packages, each with mean weight $5$ kg and standard deviation $2$ kg, the total $S_{36}$ has mean $36 \\cdot 5 = 180$ kg and
$$\\sigma_{S} = 36 \\cdot 2 = 72,$$
$$z = \\frac{200 - 180}{72} \\approx 0.28,$$
$$P(S_{36} > 200) \\approx 0.39$$`],
        right: [`The variances of independent terms add, so the variance of the sum is $n\\sigma^2$.`, `$$\\operatorname{Var}(S_{36}) = 36 \\cdot 2^2 = 144,$$
$$\\sigma_{S} = \\sqrt{144} = 12,$$
$$z = \\frac{200 - 180}{12} \\approx 1.67,$$
$$P(S_{36} > 200) \\approx 0.048$$`],
        why: `The mean of the sum is $n\\mu$, so multiplying the standard deviation by $n$ looks like the same step. But independent deviations partly cancel, and the spread of the total grows like $\\sqrt{n}$, not like $n$.`,
        check: `Compare the spread with the mean. With spread $n\\sigma$, the total would be exactly as uncertain relative to its mean, $\\frac{72}{180} = 0.4$, as a single package is, $\\frac{2}{5} = 0.4$, and adding packages would steady nothing. The correct spread gives $\\frac{12}{180} \\approx 0.067$, which keeps shrinking as $n$ grows.` },
      { id: 'using-the-standard-error-for-single-values', name: `Using the standard error for single values`, errorAt: 0,
        what: `The spread $\\frac{\\sigma}{\\sqrt{n}}$ of the sample mean is used to describe individual observations, as though the narrow bell of averages showed where single values fall.`,
        wrong: [`For the exponential variable with $\\mu = \\sigma = 1$ from the Visual Intuition figure, with $n = 30$,
$$\\frac{\\sigma}{\\sqrt{30}} \\approx 0.183,$$
$$1 \\pm 2 \\cdot 0.183 \\approx 0.63 \\text{ to } 1.37$$`, `And this interval is read as holding about 95% of single observations.`],
        right: [`About 95% of sample means of 30 fall in that interval, but single observations keep their own skewed distribution. For one observation,
$$P(0.63 < X < 1.37) = e^{-0.63} - e^{-1.37}$$
$$\\approx 0.53 - 0.25 = 0.28$$`],
        why: `Both spreads come from the same $\\sigma$, and the standard error is the quantity written in the theorem's formula, so it is the one at hand.`,
        check: `The spread of single values does not depend on $n$. If an interval meant for single observations gets narrower when the sample size grows, it is describing the mean, not the observations.` },
      { id: 'standardizing-the-mean-with', name: `Standardizing the mean with σ`, errorAt: 1,
        what: `A probability about the sample mean is found by standardizing with $\\sigma$, the spread of one observation, instead of with the standard error $\\frac{\\sigma}{\\sqrt{n}}$.`,
        wrong: [`For $\\mu = 100$, $\\sigma = 15$ and $n = 25$,`, `$$z = \\frac{106 - 100}{15} = 0.4,$$
$$P(\\bar X_{25} > 106) \\approx 0.34$$`],
        right: [`For $\\mu = 100$, $\\sigma = 15$ and $n = 25$,`, `The spread of the mean is the standard error.`, `$$\\frac{\\sigma}{\\sqrt{n}} = \\frac{15}{\\sqrt{25}} = 3,$$
$$z = \\frac{106 - 100}{3} = 2,$$
$$P(\\bar X_{25} > 106) \\approx 0.023$$`],
        why: `The z-score $\\frac{x - \\mu}{\\sigma}$ is first learned for single values, and the same pattern is reused for the mean with the denominator left unchanged.`,
        check: `The answer must depend on $n$. With $\\sigma$ in the denominator the probability is $0.34$ for a sample of 25 and for a sample of 2,500 alike, although the mean of a larger sample strays less from $\\mu$.` },
    ],
  };

  return {
    props: {
      pageTheorems,
      pageFactData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      obj3Table,
      obj6Table,
      obj7Table,
      obj8Table,
      faqQuestions,
      schemas,
      seoData: {
        title: "Central Limit Theorem: Sample Means and Normal Distribution | Learn Math Class",
        description: "Learn the Central Limit Theorem: how sample means converge to normal distribution. Understand CLT conditions, applications in statistical inference, and key differences from Law of Large Numbers.",
        keywords: keyWords.join(", "),
        url: "/probability/central-limit-theorem",
        name: "Central Limit Theorem"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

const FACT_COMPONENTS = {}

export default function PageTemplate({ pageTheorems, pageFactData,  pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj6Table,
  obj7Table,
  obj8Table,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `One roll of a fair die is equally likely to show 1, 2, 3, 4, 5 or 6 — a flat pattern. What pattern does the average of several rolls follow?`,
        content: [
          `Each roll on its own stays flat however often the die is thrown. The question is about the average of a handful of rolls, taken again and again.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `As more dice are averaged, the averages crowd toward 3.5 and take on a bell shape.`,
        content: [
          ciTable('diceTable'),
          `Extreme averages need every die to land high, or every die low, which grows rare as the number of dice grows. Middling averages can happen in many ways.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Averages pile up around the true mean in a bell shape, whatever the shape of a single observation.`,
        content: [
          `This result does not depend on the shape of the original distribution.  
Only [independence](!/probability/independence), identical distribution, and finite [variance](!/probability/variance) are required.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **central limit theorem** says that the average of $n$ independent, identically distributed observations with finite mean $\\mu$ and variance $\\sigma^2$ is approximately normal for large $n$, centred at $\\mu$ with spread $\\frac{\\sigma}{\\sqrt{n}}$.`,
        formula: [
          `### Formal Statement of the Central Limit Theorem`,
          `Let $X_1, X_2, \\dots, X_n$ be independent and identically distributed [random variables](!/probability/random-variables) with finite mean $\\mu$ and finite [variance](!/probability/variance) $\\sigma^2$.  
Let $\\bar X_n$ denote their sample mean.`,
          `As the sample size $n$ increases, the standardized sample mean converges in distribution to a normal [random variable](!/probability/random-variables):`,
          `$\\displaystyle (\\bar X_n - \\mu)\\, / \\, (\\sigma / \\sqrt{n}) \;\\xrightarrow{d}\; \\mathcal{N}(0,1)$`,
        ],
        footer: `So the average of many dice is close to a normal distribution centred at $3.5$, with a spread that shrinks as $\\frac{1}{\\sqrt{n}}$.`,
      },
      {
        id: 'kind',
        lead: `The theorem is about the distribution of averages, not about single observations.`,
        content: [
          `A single roll never becomes bell-shaped; only the average does. The next section, [what the theorem is really describing](!/probability/central-limit-theorem#2), puts this in words.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The conditions are not decoration: the observations must be independent, share one distribution, and have finite variance.`,
        content: `When the variance is infinite, averages need not settle into a bell at all. The ingredients are listed one by one in [objects involved in the theorem](!/probability/central-limit-theorem#3).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers what the theorem describes, the objects involved, notation, and how it is used.`,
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
          <Theorem key={'thm-central-limit-theorem'} id="central-limit-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-central-limit-theorem-objects-involved-matrix'}
            id="central-limit-theorem-objects-involved-matrix"
            title="Objects Involved in the Theorem"
            source="/probability/central-limit-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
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
            current={'/probability/central-limit-theorem'}
          />,
          `@academic[pitfall,aside:true,width:35%:Multiplying σ by n for a sum
Giving the total of 36 packages, each with $\\mu = 5$ kg and $\\sigma = 2$ kg, the spread $36 \\cdot 2 = 72$ kg adds standard deviations and gives $P(S_{36} > 200) \\approx 0.39$. Variances add: $36 \\cdot 2^2 = 144$, so the spread is $\\sqrt{144} = 12$ kg and the probability is about $0.048$.
[Read more](!#pitfall-multiplying-by-n-for-a-sum)]@

Many applied questions ask about a total rather than an average: the combined weight of a shipment, the total waiting time of a day's customers, the total claims an insurer pays in a year. The sum $S_n = X_1 + \\dots + X_n$ is the sample mean multiplied by $n$, so the theorem covers it under the same conditions, and its distribution is approximately normal as well, centered at $n\\mu$.

The two forms move in opposite directions as $n$ grows. The mean concentrates around $\\mu$, while the sum spreads out, because every new observation brings its own variability into the total.`,
                  <div key={'unit-u_notation_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_notation_0 }} />,
          `The scaling behind that shrinking spread is the subject of the next section.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-cltShapes'} dangerouslySetInnerHTML={{ __html: demoUnits.cltShapes }} />,
          `For a skewed start like this one, n = 30 is a reasonable size; a symmetric start needs far fewer.`,
          `@academic[pitfall,aside:true,width:35%:Using the standard error for single values
Reading the narrow bell of means as the spread of single values: for the exponential above, with $\\mu = \\sigma = 1$, about 95% of means of 30 lie within $1 \\pm \\frac{2}{\\sqrt{30}}$, from $0.63$ to $1.37$. Only about 28% of single observations do: $e^{-0.63} - e^{-1.37} \\approx 0.28$.
[Read more](!#pitfall-using-the-standard-error-for-single-values)]@

The figure holds two different spreads. The amber curve is the distribution of a single observation, and it keeps the same shape and width whatever the sample size. The navy curve is the distribution of the average of 30 observations, and it narrows as the sample grows.

Every probability question built on the theorem refers to one of these curves. A question about one waiting time or one measurement is answered from the original distribution; a question about the average of a sample is answered from the distribution of the sample mean.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-central-limit-theorem-when-central-matrix'}
            id="central-limit-theorem-when-central-matrix"
            title="When the Central Limit Theorem Applies"
            source="/probability/central-limit-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to approximate a probability with the central limit theorem](!/probability/random-variables/methods/clt-approximation) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'mistake-fix-clt-common-misconceptions'}
            id="clt-common-misconceptions"
            title="Common Misconceptions about the Central Limit Theorem"
            source="/probability/central-limit-theorem"
            related={false}
          >
            <MistakeFix data={conceptMistakesLedger} variant="ledger" />
          </DiagramFrame>,
          sectionsContent.misconceptionsMore.content,
          <DiagramFrame
            key={'misconceptionsMore-mistakes'}
            id="clt-pitfalls"
            title="Common pitfalls with the central limit theorem"
            source="/probability/central-limit-theorem"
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
          <DiagramFrame
            key={'feature-matrix-central-limit-theorem-clt-vs-matrix'}
            id="central-limit-theorem-clt-vs-matrix"
            title="CLT vs Law of Large Numbers"
            source="/probability/central-limit-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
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
        title:`Central Limit Theorem FAQ`,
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
    //     id:'12',
    //     title:sectionsContent.obj12.title,
    //     link:sectionsContent.obj12.link,
    //     content:[
    //       sectionsContent.obj12.content,
    //     ]
    // },
    // {
    //     id:'13',
    //     title:sectionsContent.obj13.title,
    //     link:sectionsContent.obj13.link,
    //     content:[
    //       sectionsContent.obj13.content,
    //     ]
    // },
    // {
    //     id:'14',
    //     title:sectionsContent.obj14.title,
    //     link:sectionsContent.obj14.link,
    //     content:[
    //       sectionsContent.obj14.content,
    //     ]
    // },
    // {
    //     id:'15',
    //     title:sectionsContent.obj15.title,
    //     link:sectionsContent.obj15.link,
    //     content:[
    //       sectionsContent.obj15.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Central Limit Theorem</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   
   />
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
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}