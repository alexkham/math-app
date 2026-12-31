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
//     'cumulative distribution function',
//     'cdf',
//     'cdf in probability',
//     'cdf definition',
//     'cdf of random variable',
//     'P(X ≤ x)',
//     'cumulative probability',
//     'cdf properties',
//     'discrete cdf',
//     'continuous cdf',
//     'cdf vs pdf',
//     'cdf vs pmf',
//     'using cdf',
//     'interval probability cdf',
//     'cdf calculation'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is a cumulative distribution function (CDF)?",
//       answer: "The cumulative distribution function (CDF) of a random variable X, denoted F_X(x), gives the probability that X takes a value less than or equal to x. It shows how probability accumulates as values increase along the number line, providing a complete characterization of the random variable's distribution."
//     },
//     obj2: {
//       question: "How is CDF different from PDF and PMF?",
//       answer: "The CDF tracks accumulated probability up to a point and exists for all random variables. The PMF applies only to discrete variables and gives probability at individual values. The PDF applies only to continuous variables and describes probability density. The CDF is the most general representation, with PMF and PDF as special cases."
//     },
//     obj3: {
//       question: "What are the key properties of a CDF?",
//       answer: "A valid CDF must be: (1) non-decreasing - it can only stay the same or increase, (2) right-continuous, (3) bounded between 0 and 1, and (4) have limits of 0 as x approaches negative infinity and 1 as x approaches positive infinity. These properties follow directly from the probability axioms."
//     },
//     obj4: {
//       question: "How do you use the CDF to calculate probabilities?",
//       answer: "To find P(a < X ≤ b), subtract CDF values: F_X(b) - F_X(a). This works uniformly for discrete, continuous, and mixed distributions. For one-sided probabilities like P(X ≤ x), simply evaluate the CDF at x. This often simplifies calculations by replacing sums or integrals with function evaluations."
//     },
//     obj5: {
//       question: "What is the difference between discrete and continuous CDFs?",
//       answer: "For discrete random variables, the CDF is a step function with jumps at possible values, where each jump size equals the probability of that value. For continuous random variables, the CDF increases smoothly without jumps, and its slope is determined by the probability density function. Mixed distributions show both behaviors."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Cumulative Distribution Function (CDF)",
//       "description": "Learn cumulative distribution function (CDF) in probability. Understand how probability accumulates, CDF properties, and calculating probabilities for random variables.",
//       "url": "https://www.learnmathclass.com/probability/cdf",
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
//         "name": "Cumulative Distribution Function"
//       },
//       "teaches": [
//         "Definition and meaning of cumulative distribution function (CDF)",
//         "Mathematical formula F_X(x) = P(X ≤ x)",
//         "Key properties of CDFs: non-decreasing, right-continuous, proper limits",
//         "How CDF works for discrete, continuous, and mixed distributions",
//         "Using CDF to calculate interval probabilities",
//         "Differences between CDF, PMF, and PDF",
//         "Visual interpretation of probability accumulation"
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
//           "name": "Cumulative Distribution Function (CDF)",
//           "item": "https://www.learnmathclass.com/probability/cdf"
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
// - [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$
// - [Joint CDF](!/probability/definitions#joint_cdf) — $F_{X,Y}(x,y) = P(X \\leq x, Y \\leq y)$
// - [Probability Mass Function](!/probability/definitions#probability_mass_function) — relates to CDF by summation for discrete variables
// - [Probability Density Function](!/probability/definitions#probability_density_function) — relates to CDF by integration for continuous variables
// - [Random Variable](!/probability/definitions#random_variable) — the object the CDF characterizes`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     from:{
//       title:`From Events to Random Variables`,
//       content:`
// Probability is first defined for events, but many questions involve numerical values rather than yes-or-no outcomes. A random variable connects these two views by assigning a number to each outcome of an experiment.

// Once a random variable is defined, statements about its value naturally form events. Expressions like $X \le x$, $X > x$, or $a < X \le b$ describe collections of outcomes and therefore have probabilities attached to them.

// The cumulative distribution function is built exactly on this connection. It takes events of the form $X \le x$ and assigns to each value $x$ the probability of that event, linking random variables back to the event-based foundation of probability.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     definition:{
//       title:`CDF Defined (Core Meaning)`,
//       content:`
// The cumulative distribution function describes how probability is distributed along the values of a random variable. For each possible value, it tells us how much probability has accumulated up to that point.

// Instead of asking whether the random variable takes one specific value, the CDF answers a broader question: how likely it is that the value does not exceed a given level. As the value increases, the accumulated probability can only stay the same or grow.

// This perspective is what makes the CDF so powerful. It focuses on accumulation rather than individual outcomes, providing a single, consistent way to describe the behavior of a random variable across its entire range.
// `,
//       before:``,
//       after:``,
  
//     },
  
//     mathematical:{
  
//       title:`Mathematical Definition`,
//       content:`
// Formally, the cumulative distribution function of a random variable $X$ is defined by

// $F_X(x) = P(X \\le x)$

// For each real number $x$, the CDF assigns the probability that the random variable takes a value less than or equal to $x$. The function $F_X$ maps numbers on the real line to values between 0 and 1.

// The choice of "less than or equal to" is not arbitrary. It ensures that the CDF behaves consistently across discrete, continuous, and mixed random variables, allowing a single definition to cover all cases.
// `,
//       before:``,
//       after:``,
  
//     },
//     properties:{
//       title:`Key Properties of the CDF`,
//       content:`
// The cumulative distribution function obeys several fundamental properties that follow directly from the probability axioms.

// - **Values between 0 and 1**  
//   For every $x$, the CDF satisfies $0 \\le F_X(x) \\le 1$.

// - **Non-decreasing**  
//   As $x$ increases, $F_X(x)$ can only stay the same or increase. Accumulated probability never decreases.

// - **Right-continuous**  
//   The value of the CDF at a point includes the probability at that point, which ensures consistent behavior for jumps in discrete cases.

// - **Limits at infinity**  
//   As $x \\to -\\infty$, $F_X(x) \\to 0$.  
//   As $x \\to +\\infty$, $F_X(x) \\to 1$.

// These properties are what distinguish a valid CDF from an arbitrary function and guarantee that it represents a genuine probability distribution.
// `,
//       before:``,
//       after:``,
  
//     },
//     discrete:{
//       title:`Discrete Random Variables`,
//       content:`
// For a discrete random variable, probability is concentrated at specific values. The CDF reflects this by increasing only at those values and remaining flat everywhere else.

// In this case, the CDF is a step function. Each jump corresponds to a value the random variable can take, and the size of the jump equals the probability assigned to that value.

// This makes the connection to the probability mass function clear: the PMF determines the jump sizes, while the CDF accumulates those jumps as the value increases. Reading the CDF from left to right shows how probability builds up one possible value at a time.
// `,
//       before:``,
//       after:``,
  
//     },
//     continuous:{
//       title:`Continuous Random Variables`,
//       content:`
// For a continuous random variable, probability is spread smoothly over intervals rather than concentrated at individual points. As a result, the CDF increases continuously instead of jumping.

// In this setting, the CDF describes how probability accumulates as the value grows along the real line. The slope of this accumulation is captured by the probability density function, which indicates how rapidly probability is building at each point.

// A key consequence is that a continuous random variable assigns zero probability to any single exact value. Probabilities are obtained only by looking at intervals, and the CDF provides a direct way to compute them.
// `,
//       before:``,
//       after:``,
  
//     },
//     mixed:{
//       title:`Mixed Distributions`,
//       content:`
// Some random variables do not fit neatly into purely discrete or purely continuous categories. They may assign positive probability to certain specific values while also spreading probability continuously over intervals.

// The CDF handles this naturally. It combines flat regions, smooth increases, and sudden jumps within a single function. Jumps represent discrete probability masses, while smooth segments represent continuously distributed probability.

// This is one reason the CDF is more general than the PMF or PDF. Even when neither of those fully describes a distribution on its own, the CDF still provides a complete and consistent representation.
// `,
//       before:``,
//       after:``,
  
//     },
//     using:{
//       title:`Using the CDF to Compute Probabilities`,
//       content:`
// One of the main advantages of the cumulative distribution function is that it allows probabilities to be computed directly from differences of values.

// For any two numbers $a < b$, the probability that the random variable lies between them is obtained by subtracting accumulated probabilities:

// $P(a < X \\le b) = F_X(b) - F_X(a)$

// This works uniformly for discrete, continuous, and mixed random variables. One-sided probabilities are handled just as easily by reading the CDF at a single point.

// Because of this, the CDF often simplifies probability calculations by replacing sums or integrals with simple evaluations of a single function.
// `,
//       before:``,
//       after:``,
  
//     },
//     vs:{
//       title:`CDF vs PMF vs PDF`,
//       content:`
// The CDF, PMF, and PDF describe probability distributions from different perspectives, but they are not interchangeable.

// The **CDF** tracks accumulated probability. It tells how much probability lies at or below a given value and always exists for any random variable.

// The **PMF** applies only to discrete random variables. It assigns probabilities to individual values, and the CDF is obtained by summing these probabilities up to a point.

// The **PDF** applies only to continuous random variables. It describes how densely probability is spread, and the CDF is obtained by accumulating this density over an interval.

// Because the CDF works in all cases, it serves as the most general representation of a probability distribution, with the PMF and PDF appearing as special cases derived from it.
// `,
//       before:``,
//       after:``,
  
//     },
//     visual:{
//       title:`Visual Interpretation`,
//       content:`
// The cumulative distribution function can be understood visually as probability accumulating along the number line.

// Starting from the far left, the CDF begins at zero and increases as more possible values are included. In discrete cases, this accumulation appears as upward jumps. In continuous cases, it appears as a smooth rising curve. Mixed distributions show both behaviors together.

// Reading the CDF from left to right shows how probability builds up. At any point, the height of the curve represents how much of the total probability lies at or below that value.
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes`,
//       content:`
// The cumulative distribution function is often misunderstood because it looks simple but encodes a lot of structure.

// A common mistake is confusing the CDF with a density or mass function. The CDF does not describe how much probability sits **at** a point, but how much has accumulated **up to** that point.

// Another frequent error is forgetting that the CDF is cumulative. Interpreting its value as a probability of an exact outcome leads to incorrect conclusions, especially in continuous cases.

// In [discrete distributions](!/probability/distributions/discrete), jumps in the CDF are sometimes misread as arbitrary features. Each jump has a precise meaning: its size equals the probability assigned to that value.

// Finally, it is easy to forget that every valid CDF must satisfy basic properties such as monotonicity and proper limits. Violating these properties means the function cannot represent a [probability distribution](!/probability/distributions).
// `,
//       before:``,
//       after:``,
  
//     },
//     matters:{
//       title:`Why the CDF Matters`,
//       content:`
// The cumulative distribution function fully characterizes the distribution of a [random variable](!/probability/random-variables). Knowing the CDF is enough to recover all probability statements about the variable.

// It provides a single framework that works for [discrete](!/probability/distributions/discrete), [continuous](!/probability/distributions/continuous), and mixed distributions. This makes it a central object in probability theory and a natural bridge between different types of models.

// Many important concepts rely directly on the CDF, including quantiles, medians, percentiles, and probability intervals. In both theory and applications, the CDF is often the most convenient way to reason about probabilities.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// The CDF ties together several core ideas in probability.

// • [Events](!/probability/events) appear as statements of the form $X \le x$.  
// • [Random variables](!/probability/random-variables) provide the numerical structure the CDF describes.  
// • [PMF](!/probability/probability-function#pmf) and [PDF](!/probability/probability-function#pdf) are specific ways probability is distributed, both derived from the CDF.  
// • [Probability axioms](!/probability/axioms) guarantee the basic properties of the CDF.  
// • **Quantiles and percentiles** are defined by inverting the CDF.  
// • [Expectation](!/probability/expected-value) and [variance](!/probability/variance) can be expressed using the CDF.

// Through these connections, the CDF serves as a unifying object that links foundational probability concepts with practical calculations.
// `,
//       before:``,
//       after:``,
  
//     },
//     obj4:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
//     obj4:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
//     obj4:{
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
  
//     }
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "Accumulating Probability",
//     content: `
// When working with [random variables](!/probability/random-variables), we are often not interested in the probability of an exact value, but in how much probability lies **up to** a certain point. Questions like "How likely is the value to be below this threshold?" or "What fraction of outcomes fall to the left of this number?" appear naturally.

// The cumulative distribution function captures this idea directly. Instead of focusing on individual outcomes, it tracks how probability accumulates as values increase along the number line. This single object provides a unified way to describe distributions, whether they are [discrete](!/probability/distributions/discrete), [continuous](!/probability/distributions/continuous), or a mixture of both.

// The sections that follow explain how this accumulation works, how it is defined formally, and why the cumulative distribution function plays a central role in probability theory.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "CDF (Cumulative Distribution Function) | Learn Math Class",
//         description: "Learn cumulative distribution function (CDF) in probability. Understand how probability accumulates, CDF properties, and calculating probabilities for random variables.",
//         keywords: keyWords.join(", "),
//         url: "/probability/cdf",
//         name: "Cumulative Distribution Function (CDF)"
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
//         title:sectionsContent.from.title,
//         link:'',
//         content:[
//             sectionsContent.from.content,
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
//         id:'mathematical',
//         title:sectionsContent.mathematical.title,
//         link:'',
//         content:[
//             sectionsContent.mathematical.content,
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
//         id:'discrete',
//         title:sectionsContent.discrete.title,
//         link:'',
//         content:[
//             sectionsContent.discrete.content,
//         ]
//     },
//     {
//         id:'continuous',
//         title:sectionsContent.continuous.title,
//         link:'',
//         content:[
//             sectionsContent.continuous.content,
//         ]
//     },
//     {
//         id:'mixed',
//         title:sectionsContent.mixed.title,
//         link:'',
//         content:[
//             sectionsContent.mixed.content,
//         ]
//     },
//     {
//         id:'using',
//         title:sectionsContent.using.title,
//         link:'',
//         content:[
//             sectionsContent.using.content,
//         ]
//     },
//     {
//         id:'vs',
//         title:sectionsContent.vs.title,
//         link:'',
//         content:[
//             sectionsContent.vs.content,
//         ]
//     },
//     {
//         id:'visual',
//         title:sectionsContent.visual.title,
//         link:'',
//         content:[
//             sectionsContent.visual.content,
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
//         id:'matters',
//         title:sectionsContent.matters.title,
//         link:'',
//         content:[
//             sectionsContent.matters.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cumulative Distribution Function (CDF)</h1>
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
//    <Sections sections={genericSections.slice(1)}
   
//    />
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-23 | 4 tables (properties aggregation, vs comparison, mistakes aggregation, overview summary capstone)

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
import discreteCdfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/CDFs/discreteCdfDiagrams'
import continuousCdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/CDF/continuousCdfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probRandomVarsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-random-variables'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The cumulative distribution function F(x) = P(X ≤ x) shows how probability builds up across the values of a random variable. The page covers the definition and notation, its key properties, the CDF for discrete, continuous and mixed distributions, how to compute probabilities from it, and how it relates to the PMF and PDF.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M10 56 L22 56 L22 44 L34 44 L34 30 L48 30 L48 20 L60 20 L60 14 L72 14" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="14" x2="72" y2="14" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="68" y="11" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle" font-style="italic">1</text><text x="40" y="72" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">F(x) = P(X &#8804; x)</text></svg>`,
}

// MistakeFix (ledger) 2026-11-18: replaces the table mistakesTable (Mistake / Correction); rows and wording taken from the table.
const conceptMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: "Mistake", instead: "Correction" },
  mistakes: [
    { id: "cdf-common-mistakes-1", wrong: "Confusing CDF with a density or mass function", truth: "$F_X(x)$ is probability accumulated up to $x$, not the probability at $x$." },
    { id: "cdf-common-mistakes-2", wrong: "Forgetting the CDF is cumulative", truth: "Reading $F_X(x)$ as a point probability misreads it, especially in continuous cases where $P(X = x) = 0$." },
    { id: "cdf-common-mistakes-3", wrong: "Misreading jumps in discrete CDFs", truth: "Each jump has a precise meaning: its size equals the probability assigned to that value." },
    { id: "cdf-common-mistakes-4", wrong: "Ignoring required properties", truth: "A function that is not monotonic or lacks the correct limits cannot represent a probability distribution." },
  ],
}
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_cdfPath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"before":[{"name":"Events","href":"/probability/events","why":"appear as statements of the form $X \\le x$"},{"name":"Random variables","href":"/probability/random-variables","why":"the numerical structure the CDF describes"},{"name":"Probability axioms","href":"/probability/axioms","why":"guarantee the basic properties of the CDF"}],"target":{"kicker":"This page","name":"CDF","text":"Links foundational probability concepts with practical calculations."},"after":[{"name":"PMF","href":"/probability/probability-function#pmf","why":"derived from the CDF, discrete case"},{"name":"PDF","href":"/probability/probability-function#pdf","why":"derived from the CDF, continuous case"},{"name":"Quantiles and percentiles","href":"/probability/median#8","why":"defined by inverting the CDF"},{"name":"Expectation","href":"/probability/expected-value","why":"can be expressed using the CDF"},{"name":"Variance","href":"/probability/variance","why":"can be expressed using the CDF"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table overviewTable ("CDF Across the Three Cases"); converted from the table's own cells.
const fm_overviewTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Variable type","features":[{"id":"c1","name":"CDF shape","type":"text"},{"id":"c2","name":"How it changes","type":"text"},{"id":"c3","name":"Companion function","type":"text"}],"items":[{"id":"r1","name":"[Discrete](!/probability/distributions/discrete)","values":{"c1":"step function — flat between values, jumps at possible values","c2":"increases only at the possible values of X","c3":"PMF — jump size at x equals p$_{X}$(x)"}},{"id":"r2","name":"[Continuous](!/probability/distributions/continuous)","values":{"c1":"smooth, continuously increasing curve, no jumps","c2":"increases continuously across the real line","c3":"PDF — slope of the CDF equals f$_{X}$(x)"}},{"id":"r3","name":"Mixed","values":{"c1":"combines flat regions, smooth segments, and isolated jumps","c2":"jumps at discrete masses and smooth growth over continuous parts","c3":"partial PMF (at the masses) and partial PDF (over the continuous parts)"}}]};

// FeatureMatrix 2026-11-14: replaces the table vsTable ("CDF vs PMF vs PDF"); converted from the table's own cells.
const fm_vsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Applies to","type":"text"},{"id":"c2","name":"What it represents","type":"text"},{"id":"c3","name":"Relation to CDF","type":"text"}],"items":[{"id":"r1","name":"CDF — F$_{X}$(x)","values":{"c1":"any random variable","c2":"accumulated probability up to x","c3":"the function itself"}},{"id":"r2","name":"[PMF](!/probability/probability-function#pmf) — p$_{X}$(x)","values":{"c1":"discrete variables only","c2":"probability at each individual value","c3":"CDF is the cumulative sum of PMF values"}},{"id":"r3","name":"[PDF](!/probability/probability-function#pdf) — f$_{X}$(x)","values":{"c1":"continuous variables only","c2":"probability density at each point","c3":"CDF is the integral of PDF from −∞ to x"}}]};

// FeatureMatrix 2026-11-14: replaces the table propertiesTable ("Key Properties of the CDF"); converted from the table's own cells.
const fm_propertiesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"What it ensures","type":"text"}],"items":[{"id":"r1","name":"Bounded","values":{"c1":"0 ≤ F$_{X}$(x) ≤ 1 for every x","c2":"every value is a valid probability"}},{"id":"r2","name":"Non-decreasing","values":{"c1":"F$_{X}$(x) stays the same or increases as x grows","c2":"accumulated probability never decreases"}},{"id":"r3","name":"Right-continuous","values":{"c1":"the value at x includes the probability at x","c2":"jumps in discrete and mixed cases behave consistently"}},{"id":"r4","name":"Limits at infinity","values":{"c1":"F$_{X}$(x) → 0 as x → −∞; F$_{X}$(x) → 1 as x → +∞","c2":"the function spans the full probability scale"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the CDF from a PMF", href: "/probability/random-variables/methods/pmf-to-cdf", desc: "Sort the values, keep a running total of the probabilities, and write the step function.", level: "composite", here: "#discrete" },
      { skill: "Find the CDF from a PDF", href: "/probability/random-variables/methods/pdf-to-cdf", desc: "Integrate the density from the left end of the support up to $x$, and add the flat pieces outside.", level: "composite", here: "#continuous" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the median and mode of a distribution", href: "/probability/random-variables/methods/median-mode", desc: "The median is where the CDF reaches one half; the mode is the peak of the pmf or pdf.", level: "composite" },
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
    ] },
    { title: "Distribution methods", items: [
      { skill: "Find a geometric probability", href: "/probability/distributions/methods/geometric-probability", desc: "Repeat a trial until the first success: $k - 1$ failures then one success, and a short tail formula for \"more than $k$ trials\".", level: "composite" },
      { skill: "Find an exponential probability", href: "/probability/distributions/methods/exponential-probability", desc: "Waiting times at a constant rate: get $\\lambda$ from the mean, then use $1 - e^{-\\lambda x}$ or the tail $e^{-\\lambda x}$.", level: "composite" },
    ] },
    { title: "Integration techniques", items: [
      { skill: "Evaluate a definite integral with the Fundamental Theorem", href: "/calculus/integrals/techniques/definite-integrals-ftc", desc: "Find an antiderivative $F$ and compute $F(b) - F(a)$; Part 1 for accumulation functions.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/cdf')

  const keyWords = [
    'cumulative distribution function',
    'cdf',
    'cdf in probability',
    'cdf definition',
    'cdf of random variable',
    'P(X ≤ x)',
    'cumulative probability',
    'cdf properties',
    'discrete cdf',
    'continuous cdf',
    'cdf vs pdf',
    'cdf vs pmf',
    'using cdf',
    'interval probability cdf',
    'cdf calculation'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // properties — aggregation: the four defining properties of a CDF
  const propertiesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">What it ensures</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bounded</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 ≤ F<sub>X</sub>(x) ≤ 1 for every x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every value is a valid probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-decreasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F<sub>X</sub>(x) stays the same or increases as x grows</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accumulated probability never decreases</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Right-continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the value at x includes the probability at x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">jumps in discrete and mixed cases behave consistently</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Limits at infinity</td>
      <td style="padding: 12px 15px; color: #34495e;">F<sub>X</sub>(x) → 0 as x → −∞;   F<sub>X</sub>(x) → 1 as x → +∞</td>
      <td style="padding: 12px 15px; color: #34495e;">the function spans the full probability scale</td>
    </tr>
  </tbody>
</table>
`

  // vs — comparison: CDF vs PMF vs PDF
  const vsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Function</th>
      <th style="${tableHeaders.comparison}">Applies to</th>
      <th style="${tableHeaders.comparison}">What it represents</th>
      <th style="${tableHeaders.comparison}">Relation to CDF</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">CDF — F<sub>X</sub>(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any random variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accumulated probability up to x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the function itself</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/probability-function#pmf" style="${linkStyle}">PMF</a> — p<sub>X</sub>(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete variables only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">probability at each individual value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">CDF is the cumulative sum of PMF values</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/probability/probability-function#pdf" style="${linkStyle}">PDF</a> — f<sub>X</sub>(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">continuous variables only</td>
      <td style="padding: 12px 15px; color: #34495e;">probability density at each point</td>
      <td style="padding: 12px 15px; color: #34495e;">CDF is the integral of PDF from −∞ to x</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: misconception → correction
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Correction</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing CDF with a density or mass function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F<sub>X</sub>(x) is probability accumulated <em>up to</em> x, not the probability <em>at</em> x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting the CDF is cumulative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reading F<sub>X</sub>(x) as a point probability misreads it, especially in continuous cases where P(X = x) = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Misreading jumps in discrete CDFs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each jump has a precise meaning — its size equals the probability assigned to that value</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Ignoring required properties</td>
      <td style="padding: 12px 15px; color: #34495e;">a function that is not monotonic or lacks the correct limits cannot represent a probability distribution</td>
    </tr>
  </tbody>
</table>
`

  // overview — summary capstone: CDF across discrete / continuous / mixed
  const overviewTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Variable type</th>
      <th style="${tableHeaders.summary}">CDF shape</th>
      <th style="${tableHeaders.summary}">How it changes</th>
      <th style="${tableHeaders.summary}">Companion function</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete" style="${linkStyle}">Discrete</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step function — flat between values, jumps at possible values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">increases only at the possible values of X</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">PMF — jump size at x equals p<sub>X</sub>(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous" style="${linkStyle}">Continuous</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smooth, continuously increasing curve, no jumps</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">increases continuously across the real line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">PDF — slope of the CDF equals f<sub>X</sub>(x)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Mixed</td>
      <td style="padding: 12px 15px; color: #34495e;">combines flat regions, smooth segments, and isolated jumps</td>
      <td style="padding: 12px 15px; color: #34495e;">jumps at discrete masses and smooth growth over continuous parts</td>
      <td style="padding: 12px 15px; color: #34495e;">partial PMF (at the masses) and partial PDF (over the continuous parts)</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — CDF Defined, CDF vs
  // PMF vs PDF, Key Properties, Using the CDF to Compute Probabilities, and
  // the discrete/continuous split across three sections. Replaced with the
  // notation section's endpoint questions, which is where every costly CDF
  // error actually lives.
  // FAQ pass 2026-10-31: kept all four; reworded one sentence of the
  // survival-function answer, which said the CDF and P(X > x) differ by the
  // mass at x (they add to 1; it is P(X ≥ x) that differs by that mass).
  // Added the CDF on values X never takes (callout under "From Events to
  // Random Variables" and the pitfall under Key Properties), the devil's
  // staircase (fact box under Mixed Distributions) and F(X) being uniform
  // (fact box under Why the CDF Matters); no heading asks these. The < vs ≤
  // question stays on probability-function/pdf.
  const faqQuestions = {
    obj1: {
      question: "Why is the CDF defined with ≤ rather than <?",
      answer: "It is a deliberate choice, not an accident. Including the point itself is what makes the CDF right-continuous, and it lets a single definition cover discrete, continuous and mixed variables alike. For continuous variables the choice is invisible, since P(X = x) = 0. For discrete ones it decides whether a jump belongs to the step before it or the step after.",
      sectionId: "notation"
    },
    obj2: {
      question: "Does F(b) − F(a) include the endpoint a?",
      answer: "No. The difference gives P(a < X ≤ b) — open on the left, closed on the right. For a continuous variable that distinction costs nothing, since single points carry no probability. For a discrete variable it matters: to get P(a ≤ X ≤ b) you must add back the mass sitting at a, which F(a) has already subtracted away.",
      sectionId: "using"
    },
    obj3: {
      question: "What is the difference between F(x) and f(x)?",
      answer: "One letter, two cases, two different objects. Capital F accumulates probability and is bounded by 1; lowercase f is a rate and may exceed 1. Calculus ties them together — f is the derivative of F, and F is the integral of f — but they answer different questions: F gives a probability directly, f does not.",
      sectionId: "notation"
    },
    obj4: {
      question: "What is the survival function?",
      answer: "The complement of the CDF: P(X > x) = 1 − F(x). Where the CDF accumulates probability up to a point, the survival function measures what is left beyond it. It leaves out the point itself, so it differs from P(X ≥ x) by exactly the mass sitting at x — invisible for continuous variables, but a real gap at a discrete jump. It is standard in reliability and time-to-event work.",
      sectionId: "notation"
    },
    obj5: {
      question: "Is the CDF defined for values the variable can never take?",
      answer: "Yes, for every real number. For a fair die, $F(4.7) = \\frac{4}{6}$, because nothing is added between $4$ and $5$, and $F(-3) = 0$. A CDF given by a formula needs the same care: $1 - e^{-x}$ for a waiting time must be paired with $F(x) = 0$ for $x < 0$, or it gives $F(-1) = 1 - e \\approx -1.72$, a negative probability.",
      sectionId: "1"
    },
    obj6: {
      question: "Can a CDF have no jumps and no density?",
      answer: "Yes. Write $X$ in base $3$ with each digit a fair choice of $0$ or $2$. Every single value has probability $0$, so the CDF never jumps, yet $X$ always lies in the Cantor set, of total length $0$, so no density can describe it. Its CDF, the devil's staircase, climbs from $0$ to $1$ while staying flat on gaps of total length $1$ inside $[0, 1]$.",
      sectionId: "mixed"
    },
    obj7: {
      question: "Why is F(X) uniformly distributed?",
      answer: "Because of how $F$ accumulates. For a continuous $X$ and any $u$ between $0$ and $1$, the event $F_X(X) \\le u$ means $X$ has not passed the point where $F_X$ reaches $u$, which happens with probability exactly $u$. So $F_X(X)$ is uniform on $[0, 1]$. Run backwards, $F_X^{-1}(U)$ for a uniform $U$ has CDF $F_X$, a standard way to simulate any distribution.",
      sectionId: "matters"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Cumulative Distribution Function (CDF)",
      "description": "Learn cumulative distribution function (CDF) in probability. Understand how probability accumulates, CDF properties, and calculating probabilities for random variables.",
      "url": "https://www.learnmathclass.com/probability/cdf",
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
        "name": "Cumulative Distribution Function"
      },
      "teaches": [
        "Definition and meaning of cumulative distribution function (CDF)",
        "Mathematical formula F_X(x) = P(X ≤ x)",
        "Key properties of CDFs: non-decreasing, right-continuous, proper limits",
        "How CDF works for discrete, continuous, and mixed distributions",
        "Using CDF to calculate interval probabilities",
        "Differences between CDF, PMF, and PDF",
        "Visual interpretation of probability accumulation"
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
          "name": "Cumulative Distribution Function (CDF)",
          "item": "https://www.learnmathclass.com/probability/cdf"
        }
      ]
    }
  }

  // Concept introduction (section 1, "from") — template A, definition last.
  // Running instance: one fair die. Old "from" text (three paragraphs, no
  // widgets) is kept in sectionsContent.from, unused, and reused verbatim.
  // Sections "definition" and "mathematical" (with the formula box) unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciQuestionsTable = ciTableOpen(['question about a die roll X', 'as an event']) +
    ciRow(['at most 4?', 'X ≤ 4']) +
    ciRow(['more than 2?', 'X &gt; 2'], { shade: true }) +
    ciRow(['between 3 and 5?', '2 &lt; X ≤ 5'], { last: true }) +
    '</tbody></table>'
  const ciRunningTable = ciTableOpen(['x', 'P(X = x)', 'P(X ≤ x): running total']) +
    ciRow(['1', '1/6', '1/6']) +
    ciRow(['2', '1/6', '2/6'], { shade: true }) +
    ciRow(['3', '1/6', '3/6']) +
    ciRow(['4', '1/6', '4/6'], { shade: true }) +
    ciRow(['5', '1/6', '5/6']) +
    ciRow(['6', '1/6', '6/6 = 1'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'
  const ciEdgeTable = ciTableOpen(['question', 'value']) +
    ciRow(['P(X ≤ 4)', '4/6']) +
    ciRow(['P(X &lt; 4)', '3/6: the jump at 4 is left out'], { shade: true, color: '#a4243b', cols: [1] }) +
    ciRow(['P(X ≤ 4.7)', '4/6: nothing new between 4 and 5'], { last: true }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$
- [Joint CDF](!/probability/definitions#joint_cdf) — $F_{X,Y}(x,y) = P(X \\leq x, Y \\leq y)$
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — relates to CDF by summation for discrete variables
- [Probability Density Function](!/probability/definitions#probability_density_function) — relates to CDF by integration for continuous variables
- [Random Variable](!/probability/definitions#random_variable) — the object the CDF characterizes`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    from:{
      title:`From Events to Random Variables`,
      content:`
Probability is first defined for events, but many questions involve numerical values rather than yes-or-no outcomes. A random variable connects these two views by assigning a number to each outcome of an experiment.

Once a random variable is defined, statements about its value naturally form events. Expressions like $X \\le x$, $X > x$, or $a < X \\le b$ describe collections of outcomes and therefore have probabilities attached to them.

The cumulative distribution function is built exactly on this connection. It takes events of the form $X \\le x$ and assigns to each value $x$ the probability of that event, linking random variables back to the event-based foundation of probability.
`,
      before:``,
      after:``,
  
  
    },
    definition:{
      title:`CDF Defined (Core Meaning)`,
      content:`
The cumulative distribution function describes how probability is distributed along the values of a random variable. For each possible value, it tells us how much probability has accumulated up to that point.

Instead of asking whether the random variable takes one specific value, the CDF answers a broader question: how likely it is that the value does not exceed a given level. As the value increases, the accumulated probability can only stay the same or grow.

This perspective is what makes the CDF so powerful. It focuses on accumulation rather than individual outcomes, providing a single, consistent way to describe the behavior of a random variable across its entire range.
`,
      before:``,
      after:``,
  
    },
  
    mathematical:{
  
      title:`Mathematical Definition`,
      content:`
Formally, the cumulative distribution function of a random variable $X$ is defined by

@academic[formula_callout:CDF Definition
$$F_X(x) = P(X \\le x)$$
/probability/formulas#cdf_definition]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

For each real number $x$, the CDF assigns the probability that the random variable takes a value less than or equal to $x$. The function $F_X$ maps numbers on the real line to values between 0 and 1.

The choice of "less than or equal to" is not arbitrary. It ensures that the CDF behaves consistently across discrete, continuous, and mixed random variables, allowing a single definition to cover all cases.
`,
      before:``,
      after:``,

    },

    notation:{
      title:`CDF Notation`,
      lead:`One capital letter, one subscript, and one inequality sign that was chosen rather than inherited. The case of the letter is the whole distinction between a probability and a density, and every mark here is catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$X$, $x$, $P(\\cdot)$ and the density $f(x)$ come from the [probability function](!/probability/probability-function#notation); the event braces $\\{X \\le x\\}$ that $P$ measures from [random variable notation](!/probability/random-variables#notation).`,
      entries:[
        {
          id:'capital-f',
          tex:`$F_X(x)$`,
          read:`capital F sub X of x — the CDF of X at x`,
          means:`Capital $F$ names the cumulative function, and the subscript names which variable it belongs to: $F_X(x) = P(X \\le x)$, per **Mathematical Definition** above. The subscript earns its place the moment two variables share a page — $F_X$ and $F_Y$ are different functions.`,
          cases:`The subscript is dropped when only one variable is in play, leaving plain $F(x)$; the argument is always a number on the real line, so $F$ is defined everywhere even where the variable never lands.`,
          confusedWith:`The density $f(x)$. One letter, two cases, two different objects: $F$ accumulates and is bounded by $1$, while lowercase $f$ is a rate that may exceed $1$ — **CDF vs PMF vs PDF** below sets them side by side, and calculus ties them together as $F' = f$.`,
        },
        {
          id:'leq-convention',
          tex:`$P(X \\le x)$`,
          read:`the probability that X is at most x`,
          means:`The inequality is a convention, not an accident: writing $\\le$ rather than $<$ includes the point itself, which is what makes the CDF right-continuous and lets one definition serve discrete, continuous and mixed variables alike.`,
          cases:`For continuous variables the choice is invisible — $P(X = x) = 0$, so $\\le$ and $<$ agree; for discrete ones it decides whether a jump belongs to the step before or after it, which is exactly where **Common Mistakes** below finds its errors.`,
          confusedWith:`A strict inequality. $F(3)$ includes the outcome $3$ — the strict version $P(X < 3)$ is what excludes it, and the two differ by exactly the mass sitting at the point.`,
        },
        {
          id:'interval-difference',
          tex:`$F(b) - F(a)$`,
          read:`F of b minus F of a`,
          means:`The idiom for interval probabilities: accumulating to $b$ and subtracting what accumulated to $a$ leaves $P(a < X \\le b)$ — the notation of **Using the CDF to Compute Probabilities** below, and the reason the CDF is a computational tool rather than a description.`,
          cases:`The same shape as the [evaluation bracket](!/calculus/integrals/definite#2) of definite integrals — and not by coincidence: for continuous variables $F(b) - F(a)$ is exactly $\\int_a^b f(x)\\,dx$.`,
          confusedWith:`Which endpoint is included. The difference gives $P(a < X \\le b)$ — open on the left, closed on the right; for discrete variables shifting to $P(a \\le X \\le b)$ requires adding the mass at $a$ back in.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
    properties:{
      title:`Key Properties of the CDF`,
      content:`
The cumulative distribution function obeys several fundamental properties that follow directly from the probability axioms.

- **Values between 0 and 1**  
  For every $x$, the CDF satisfies $0 \\le F_X(x) \\le 1$.

- **Non-decreasing**  
  As $x$ increases, $F_X(x)$ can only stay the same or increase. Accumulated probability never decreases.

- **Right-continuous**  
  The value of the CDF at a point includes the probability at that point, which ensures consistent behavior for jumps in discrete cases.

- **Limits at infinity**  
  As $x \\to -\\infty$, $F_X(x) \\to 0$.  
  As $x \\to +\\infty$, $F_X(x) \\to 1$.

Stated formally:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Forgetting where the CDF is zero
Writing $F_X(x) = 1 - e^{-x}$ for every real $x$ gives $F_X(-1) = 1 - e \\approx -1.72$, a negative probability, and $F_X(x) \\to -\\infty$ as $x \\to -\\infty$. As a CDF it must read $F_X(x) = 0$ for $x < 0$ and $1 - e^{-x}$ for $x \\ge 0$.
[Read more](!#mistakes)]@

A CDF given by a formula is usually written for the values the variable can actually take, such as $x \\ge 0$ for a waiting time, and that is where most of the work happens. The properties above, though, are statements about every real number $x$, including the values far to the left and far to the right of anything the variable can produce.

These properties are what distinguish a valid CDF from an arbitrary function and guarantee that it represents a genuine probability distribution. The table below names each property, states it formally, and gives the structural guarantee it provides.
`,
      before:``,
      after:``,
  
    },
    discrete:{
      title:`Discrete Random Variables`,
      content:`
For a discrete random variable, probability is concentrated at specific values. The CDF reflects this by increasing only at those values and remaining flat everywhere else.

In this case, the CDF is a step function. Each jump corresponds to a value the random variable can take, and the size of the jump equals the probability assigned to that value.

Formally, the CDF adds up the probabilities of all values up to $x$:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Reading the CDF as a point probability
Taking $F_X(3) = \\frac{1}{2}$ for a fair die as the chance of rolling a $3$ counts the faces $1$, $2$ and $3$ together. The chance of a $3$ alone is the jump at $3$: $F_X(3) - F_X(2) = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.
[Read more](!#mistakes)]@

This makes the connection to the probability mass function clear: the PMF determines the jump sizes, while the CDF accumulates those jumps as the value increases. Reading the CDF from left to right shows how probability builds up one possible value at a time.

On a graph of the staircase, two different heights can be read at every possible value: the level of the step that starts there, and the size of the riser that leads up to it. The level is a running total collected from the far left; the riser belongs to the single value where it stands.
`,
      before:``,
      after:``,
  
    },
    continuous:{
      title:`Continuous Random Variables`,
      content:`
For a continuous random variable, probability is spread smoothly over intervals rather than concentrated at individual points. As a result, the CDF increases continuously instead of jumping.

In this setting, the CDF describes how probability accumulates as the value grows along the real line. The slope of this accumulation is captured by the probability density function, which indicates how rapidly probability is building at each point.

In symbols, the CDF accumulates the density, and the density is the slope of the CDF:`,
  contentAfterRule5: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

`,
  contentAfterRule5AfterRule6: `

@academic[pitfall,aside:true,width:35%:Reading the density as a probability
For $X$ uniform on $[0, \\frac{1}{2}]$ the density is $f_X(x) = 2$, and taking $f_X(\\frac{1}{4}) = 2$ as $P(X \\le \\frac{1}{4})$ gives a probability above $1$. The CDF gives it: $F_X(\\frac{1}{4}) = 2 \\cdot \\frac{1}{4} = \\frac{1}{2}$.
[Read more](!#pitfall-reading-the-density-as-a-probability)]@

Probabilities are obtained only by looking at intervals, and the CDF provides a direct way to compute them.

Two functions appear in this section, and both take a number $x$ and return a number. The CDF $F_X(x)$ returns accumulated probability, so its values always lie between $0$ and $1$. The density $f_X(x)$ returns the rate at which that probability is building near $x$; where a lot of probability is packed into a short stretch, the rate is high. A narrow interval can therefore carry a large density and still hold very little probability.
`,
      before:``,
      after:``,
  
    },
    mixed:{
      title:`Mixed Distributions`,
      content:`
Some random variables do not fit neatly into purely discrete or purely continuous categories. They may assign positive probability to certain specific values while also spreading probability continuously over intervals.


The CDF handles this naturally. It combines flat regions, smooth increases, and sudden jumps within a single function. Jumps represent discrete probability masses, while smooth segments represent continuously distributed probability.

This is one reason the CDF is more general than the PMF or PDF. Even when neither of those fully describes a distribution on its own, the CDF still provides a complete and consistent representation.
`,
      before:``,
      after:``,
  
    },
    using:{
      title:`Using the CDF to Compute Probabilities`,
      content:`
One of the main advantages of the cumulative distribution function is that it allows probabilities to be computed directly from differences of values.

For any two numbers $a < b$, the probability that the random variable lies between them is obtained by subtracting accumulated probabilities:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This works uniformly for discrete, continuous, and mixed random variables. One-sided probabilities are handled just as easily by reading the CDF at a single point.

@academic[pitfall,aside:true,width:35%:Dropping the mass at the left endpoint
For a fair die, writing $P(2 \\le X \\le 4) = F_X(4) - F_X(2) = \\frac{4}{6} - \\frac{2}{6} = \\frac{1}{3}$ leaves out the face $2$. Subtracting $F_X(1)$ keeps it: $\\frac{4}{6} - \\frac{1}{6} = \\frac{1}{2}$.
[Read more](!#pitfall-dropping-the-mass-at-the-left-endpoint)]@

For a discrete variable, the interval in the formula has to match the interval in the question exactly. The left side is open at $a$ and closed at $b$, and the difference on the right reproduces precisely that: the mass sitting at $b$ is counted, the mass sitting at $a$ is not. Questions are phrased with every combination of $<$ and $\\le$, so each one is matched to this shape before any value of $F_X$ is read.

For a continuous random variable the same probability is the area under the density:`,
  contentAfterRule2AfterRule7: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Because of this, the CDF often simplifies probability calculations by replacing sums or integrals with simple evaluations of a single function.
`,
      before:``,
      after:``,
  
    },
    vs:{
      title:`CDF vs PMF vs PDF`,
      content:`
The CDF, PMF, and PDF describe probability distributions from different perspectives, but they are not interchangeable.

The **CDF** tracks accumulated probability. It tells how much probability lies at or below a given value and always exists for any random variable.

The **PMF** applies only to discrete random variables. It assigns probabilities to individual values, and the CDF is obtained by summing these probabilities up to a point.

The **PDF** applies only to continuous random variables. It describes how densely probability is spread, and the CDF is obtained by accumulating this density over an interval.

Because the CDF works in all cases, it serves as the most general representation of a probability distribution, with the PMF and PDF appearing as special cases derived from it. The table below sets the three side by side across what each function applies to, what it represents, and how it relates to the CDF.
`,
      before:``,
      after:``,
  
    },
    visual:{
      title:`Visual Interpretation`,
      content:`
The cumulative distribution function can be understood visually as probability accumulating along the number line.

Starting from the far left, the CDF begins at zero and increases as more possible values are included. In discrete cases, this accumulation appears as upward jumps. In continuous cases, it appears as a smooth rising curve. Mixed distributions show both behaviors together.

Reading the CDF from left to right shows how probability builds up. At any point, the height of the curve represents how much of the total probability lies at or below that value. The [CDF visualizers](!/probability/visual-tools/cdf) draw this for discrete and continuous distributions.
`,
      before:``,
      after:``,
  
    },
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary gathers the formulas of the page in ten rows. Each row names a formula with a short note on where it applies and a link to its section, states it, and says what it gives.

It opens with the definition of the CDF and the four properties every CDF has: values between zero and one, limits of zero and one at the two ends, growth that never reverses, and continuity from the right. Next come the links to the companion functions, a sum of the PMF for discrete variables and an integral of the PDF for continuous ones, with the density as the slope. The last two rows compute the probability of an interval.`,
      before: ``,
      after: `Most CDF questions come down to the last two rows: read the function at two points and subtract. Before subtracting, check whether each endpoint of the interval is open or closed, since for a discrete variable that decides which jumps are counted.`,
      link: '',
    },
    mistakes:{
      title:`Common Mistakes`,
      content:`
The cumulative distribution function is often misunderstood because it looks simple but encodes a lot of structure.

A common mistake is confusing the CDF with a density or mass function. The CDF does not describe how much probability sits **at** a point, but how much has accumulated **up to** that point.

Another frequent error is forgetting that the CDF is cumulative. Interpreting its value as a probability of an exact outcome leads to incorrect conclusions, especially in continuous cases.

In [discrete distributions](!/probability/distributions/discrete), jumps in the CDF are sometimes misread as arbitrary features. Each jump has a precise meaning: its size equals the probability assigned to that value.

Finally, it is easy to forget that every valid CDF must satisfy basic properties such as monotonicity and proper limits. Violating these properties means the function cannot represent a [probability distribution](!/probability/distributions). The table below pairs each common mistake with the correction that prevents it.
`,
      more:`Two further mistakes come up once the CDF is used for calculations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Both slips misread what the CDF and the density give. A density value is not a probability and can exceed $1$, and for a discrete variable $F_X(b) - F_X(a)$ leaves out the value $a$ itself. Remembering that a probability never exceeds $1$, and counting the values directly, catches both.`,
  
    },
    matters:{
      title:`Why the CDF Matters`,
      content:`
`,
  contentAfterRule3: `

It provides a single framework that works for [discrete](!/probability/distributions/discrete), [continuous](!/probability/distributions/continuous), and mixed distributions. This makes it a central object in probability theory and a natural bridge between different types of models.


Many important concepts rely directly on the CDF, including quantiles, medians, percentiles, and probability intervals. In both theory and applications, the CDF is often the most convenient way to reason about probabilities.

A quantile reads the CDF backwards. The median is the value $m$ with $F_X(m) = \\frac{1}{2}$, and the $90$th percentile is the value where $F_X$ first reaches $0.9$. For a continuous variable every level $u$ between $0$ and $1$ is reached somewhere, so the CDF and its inverse pass freely between values of $X$ and probabilities.
`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Concepts`,
      content:`
The CDF ties together several core ideas in probability.

• [Events](!/probability/events) appear as statements of the form $X \\le x$.  
• [Random variables](!/probability/random-variables) provide the numerical structure the CDF describes.  
• [PMF](!/probability/probability-function#pmf) and [PDF](!/probability/probability-function#pdf) are specific ways probability is distributed, both derived from the CDF.  
• [Probability axioms](!/probability/axioms) guarantee the basic properties of the CDF.  
• **[Quantiles and percentiles](!/probability/median#8)** are defined by inverting the CDF.  
• [Expectation](!/probability/expected-value) and [variance](!/probability/variance) can be expressed using the CDF.

Through these connections, the CDF serves as a unifying object that links foundational probability concepts with practical calculations.
`,
      before:``,
      after:``,
  
    },
    overview:{
      title:`CDF Across the Three Cases`,
      content:`
The cumulative distribution function applies uniformly to discrete, continuous, and mixed random variables, yet its visual and structural behavior differs in each setting. The table below collects these three cases — naming the CDF&apos;s shape, how it changes as x grows, and the companion function (PMF or PDF) that captures the local detail behind each pattern.
`,
      before:``,
      after:``,
    },
    obj4:{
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
  
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Accumulating Probability",
    content: `
When working with [random variables](!/probability/random-variables), we are often not interested in the probability of an exact value, but in how much probability lies **up to** a certain point. Questions like "How likely is the value to be below this threshold?" or "What fraction of outcomes fall to the left of this number?" appear naturally.

The cumulative distribution function captures this idea directly. Instead of focusing on individual outcomes, it tracks how probability accumulates as values increase along the number line. This single object provides a unified way to describe distributions, whether they are [discrete](!/probability/distributions/discrete), [continuous](!/probability/distributions/continuous), or a mixture of both.

The sections that follow explain how this accumulation works, how it is defined formally, and why the cumulative distribution function plays a central role in probability theory.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpMixedCdf = { kind: 'pieces', svgTitle: 'A mixed CDF: flat at 0, a jump of 0.3 at x = 0, then a straight rise to 1 at x = 2, then flat', xRange: [-1, 3], yRange: [-0.1, 1.2],
    pieces: [
      { fn: () => 0, from: -1, to: 0, ends: [null, 'open'], color: 'f' },
      { fn: (x) => 0.3 + 0.35 * x, from: 0, to: 2, ends: ['closed', null], color: 'f', label: { text: 'smooth rise: spread-out 0.7', x: 1.05, y: 0.3 + 0.35 * 1.05, pos: 'se' } },
      { fn: () => 1, from: 2, to: 3, ends: [null, null], color: 'f' },
    ],
    vlines: [{ x: 0 }],
    notes: [{ x: 0.08, y: 0.18, text: 'jump 0.3 = P(X = 0)', pos: 'e', color: 'r' }, { x: 2.05, y: 1.1, text: 'flat: no probability', pos: 'e', color: 'r' }],
    caption: 'One CDF, both kinds: a jump for the mass at 0, a ramp for the rest' };
  const conceptIntroFigures = {
    dieCdf: discreteCdfDiagrams.discreteUniform,
    questionsTable: ciQuestionsTable,
    runningTable: ciRunningTable,
    edgeTable: ciEdgeTable,
  };

  const demoUnits = {
    u_discrete_0: demoUnitFrame({
      svg: discreteCdfDiagrams.binomial,
      caption: 'Binomial CDF, n = 10, p = 0.5: a staircase',
      text: 'The cumulative probability is flat between the possible values and jumps at each one; the height of the jump at k is exactly P(X = k), so the whole probability mass function can be read off the risers. Nothing accumulates between integers because a discrete variable puts no probability there. Switch distributions and compare the staircases on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    u_continuous_1: demoUnitFrame({
      svg: continuousCdfDiagrams.normal,
      caption: 'Normal CDF, mean 0, standard deviation 1',
      text: 'Here the cumulative probability rises without any jumps: probability is spread over intervals, so P(X = x) is zero for every single point and the curve climbs smoothly from 0 toward 1. The steepest part of the S-curve sits where the density is largest. Move along the curve and read the accumulated probability on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    u_using_2: demoUnitFrame({
      svg: continuousCdfDiagrams.uniform,
      caption: 'Continuous uniform CDF, a = 0, b = 10: a straight ramp',
      text: 'For a uniform variable the CDF is a straight line from 0 at a to 1 at b, so the probability of any interval inside [a, b] is the difference of the two ramp heights, which is the length of the interval divided by b minus a. The difference F(b) minus F(a) is the same calculation on every distribution, only the curve changes. Pick two points and read the difference on the',
      href: '/probability/visual-tools/cdf/continuous',
      linkText: 'continuous CDF visualizer',
    }),
    mixedCdf: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMixedCdf),
      caption: 'A CDF that jumps and ramps',
      text: 'A random variable that equals 0 with probability 0.3 and otherwise spreads the remaining 0.7 evenly over (0, 2]. Its CDF is 0 to the left of 0, jumps by 0.3 at x = 0 (the filled dot: the value at 0 includes the jump), rises in a straight line from 0.3 to 1 across (0, 2], and stays at 1 after that. No PMF and no PDF describes this variable on its own, but one CDF does.',
    }),
  };

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.mistakes into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-density-as-a-probability', name: `Reading the density as a probability`, errorAt: 1,
        what: `For a continuous variable, the density $f_X(x)$ is evaluated at a point and its value is reported as a probability, either as $P(X \\le x)$ or as the chance of landing at $x$.`,
        wrong: [`For $X$ uniform on $[0, \\frac{1}{2}]$, the density is $f_X(x) = 2$ on that interval, so`, `$$P\\left(X \\le \\frac{1}{4}\\right) = f_X\\left(\\frac{1}{4}\\right) = 2$$`],
        right: [`For $X$ uniform on $[0, \\frac{1}{2}]$, the density is $f_X(x) = 2$ on that interval, so`, `The probability is the area under the density up to $\\frac{1}{4}$, which is the value of the CDF there.`, `$$F_X\\left(\\frac{1}{4}\\right) = \\int_0^{1/4} 2\\,dt = \\frac{1}{2}$$`],
        why: `For a discrete variable the PMF value at a point is a probability, and the habit carries over to the density, which looks like the same kind of function and is written with almost the same letter as $F_X$.`,
        check: `A probability can never exceed $1$, while a density can. Here $f_X(x) = 2$ at every point of $[0, \\frac{1}{2}]$, although the whole interval holds probability $F_X(\\frac{1}{2}) = 1$.` },
      { id: 'dropping-the-mass-at-the-left-endpoint', name: `Dropping the mass at the left endpoint`, errorAt: 1,
        what: `For a discrete variable, the probability of a closed interval $a \\le X \\le b$ is computed as $F_X(b) - F_X(a)$, the formula for the half-open interval $a < X \\le b$.`,
        wrong: [`For a fair die,`, `$$P(2 \\le X \\le 4) = F_X(4) - F_X(2)$$
$$= \\frac{4}{6} - \\frac{2}{6} = \\frac{1}{3}$$`],
        right: [`For a fair die,`, `$F_X(2)$ already contains the face $2$, so subtracting it removes that face from the answer. Subtract the CDF one value lower instead.`, `$$P(2 \\le X \\le 4) = F_X(4) - F_X(1)$$
$$= \\frac{4}{6} - \\frac{1}{6} = \\frac{1}{2}$$`],
        why: `The formula $P(a < X \\le b) = F_X(b) - F_X(a)$ is remembered without its strict inequality on the left. For continuous variables the slip costs nothing, since $P(X = a) = 0$, so it goes unnoticed until a discrete problem.`,
        check: `Count the values directly. The faces $2$, $3$ and $4$ give $\\frac{3}{6} = \\frac{1}{2}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it gives' },
    ],
    rows: [
      { name: 'Definition', formula: '$F_X(x) = P(X \\le x)$', says: 'the probability that $X$ takes a value less than or equal to $x$',
        sub: 'One definition for discrete, continuous and mixed variables, from [the mathematical definition](!#mathematical).' },
      { name: 'Bounded', formula: '$0 \\le F_X(x) \\le 1$', says: 'every value of the CDF is a valid probability',
        sub: 'The first of the [key properties](!#properties) every CDF has.' },
      { name: 'Limits at infinity', formula: '$\\displaystyle \\lim_{x \\to -\\infty} F_X(x) = 0, \\qquad \\lim_{x \\to +\\infty} F_X(x) = 1$', says: 'the function spans the full probability scale',
        sub: 'Far to the left nothing has accumulated yet, far to the right everything has ([key properties](!#properties)).' },
      { name: 'Monotonicity', formula: '$x_1 \\leq x_2 \\implies F_X(x_1) \\leq F_X(x_2)$', says: 'accumulated probability never decreases',
        sub: 'The CDF stays the same or increases as $x$ grows, as [key properties](!#properties) states.' },
      { name: 'Right-continuity', formula: '$\\displaystyle \\lim_{y \\to x^+} F_X(y) = F_X(x)$', says: 'the value at $x$ includes the probability at $x$',
        sub: 'This keeps the jumps of discrete and mixed variables consistent, from [key properties](!#properties).' },
      { name: 'CDF from a PMF', formula: '$\\displaystyle F_X(x) = \\sum_{k \\leq x} p_X(k)$', says: 'a step function whose jump at each value equals its probability',
        sub: 'The PMF sets the jump sizes and the CDF adds them up, as [discrete random variables](!#discrete) shows.' },
      { name: 'CDF from a PDF', formula: '$\\displaystyle F_X(x) = \\int_{-\\infty}^{x} f_X(t)\\,dt$', says: 'a smooth curve that accumulates the density from the left',
        sub: 'For [continuous random variables](!#continuous) the CDF increases without jumps.' },
      { name: 'PDF as the derivative', formula: '$\\displaystyle f_X(x) = \\frac{d}{dx} F_X(x)$', says: 'the density is the slope of the CDF',
        sub: 'The same link read the other way, from [continuous random variables](!#continuous).' },
      { name: 'Interval from the CDF', formula: '$P(a < X \\le b) = F_X(b) - F_X(a)$', says: 'the probability between two numbers $a < b$',
        sub: 'Works for discrete, continuous and mixed variables; for a discrete variable the interval must match the question exactly ([using the CDF](!#using)).' },
      { name: 'Interval from the PDF', formula: '$\\displaystyle P(a \\leq X \\leq b) = \\int_{a}^{b} f_X(x)\\,dx$', says: 'the same probability as the area under the density',
        sub: 'The continuous form of the interval rule, from [using the CDF](!#using).' },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    cdfRising: scenePicture({"expressions":[{"text":"k = 1","slider":{"min":0.2,"max":3,"step":0}},{"text":"y = 1 - e^(-k*x) {x >= 0}","color":"#2563EB","width":2.5},{"text":"y = 0 {x \u003c 0}","color":"#2563EB","width":2.5},{"text":"y = 1","color":"#94a3b8","width":1.25,"dashed":true}],"view":{"cx":2,"cy":0.5,"ux":0.0125,"uy":0.005}}, {"width":560,"height":320}),
  }
  return {
    props: {
      pageTheorems,
    gsFigures,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      propertiesTable,
      vsTable,
      mistakesTable,
      overviewTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "CDF (Cumulative Distribution Function) | Learn Math Class",
        description: "Learn cumulative distribution function (CDF) in probability. Understand how probability accumulates, CDF properties, and calculating probabilities for random variables.",
        keywords: keyWords.join(", "),
        url: "/probability/cdf",
        name: "Cumulative Distribution Function (CDF)"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function PageTemplate({ pageTheorems,  gsFigures, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  propertiesTable,
  vsTable,
  mistakesTable,
  overviewTable,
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
        lead: `Many questions about a random number ask whether it stays below some level.`,
        content: [
          `Probability is first defined for events, but many questions involve numerical values rather than yes-or-no outcomes. A random variable connects these two views by assigning a number to each outcome of an experiment.`,
          `Once a random variable is defined, statements about its value naturally form events. Expressions like $X \\le x$, $X > x$, or $a < X \\le b$ describe collections of outcomes and therefore have probabilities attached to them.`,
          ciTable('questionsTable'),
          `Answering each such question from scratch is tedious. One list that answered every "at most $x$" at once would answer the others too.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For a die, a running total of the probabilities builds that list.`,
        content: [
          `A fair die shows each face with probability $\\frac{1}{6}$. Go up the faces and keep a running total: the probability of rolling at most $x$.`,
          ciTable('runningTable'),
          `"More than $2$" is then $1 - \\frac{2}{6} = \\frac{4}{6}$, and "between $3$ and $5$" is $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6}$ — read off the same column.`,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing in the running total was chosen: each entry is the last one plus one more probability.`,
        content: `So the column can only stay the same or grow, it starts at $0$ before the smallest value and ends at $1$ after the largest. Between faces nothing is added, so the total stays flat and then jumps at each face — a staircase.`,
        visual: ciSvg('dieCdf'),
        caption: `The running total for a die, drawn: flat between faces, a jump of $\\frac{1}{6}$ at each face, ending at $1$. The same state is on the [discrete CDF visualizer](!/probability/visual-tools/cdf/discrete).`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [cumulative distribution function](!/probability/definitions#cumulative_distribution_function) of a random variable $X$ gives, for each real number $x$, the probability that $X$ is at most $x$: $F(x) = P(X \\le x)$.`,
        footer: `For the die, $F(4) = \\frac{4}{6}$. The next two sections state the meaning and the formal definition in full.`,
      },
      {
        id: 'kind',
        lead: `A CDF is a function, defined for every real number, not only for the values X can take.`,
        content: [
          `Its input is any number $x$ and its output is a probability between $0$ and $1$. For the die, $F(4.7) = \\frac{4}{6}$ and $F(-3) = 0$, even though the die never shows $4.7$ or $-3$.`,
          `The cumulative distribution function is built exactly on this connection. It takes events of the form $X \\le x$ and assigns to each value $x$ the probability of that event, linking random variables back to the event-based foundation of probability.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Running totals generalize; the jumps were particular to a die, and they make ≤ and < differ.`,
        content: [
          `What generalizes: every random variable has a CDF, built the same way. What was particular: a die's values are separate, so its CDF climbs in jumps; a continuous variable such as a measured height has a CDF that rises smoothly. And at a jump, "at most" and "less than" are different questions.`,
          ciTable('edgeTable'),
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page states the CDF's core meaning and formal definition, its notation and properties, the CDF of discrete, continuous and mixed variables, and how to use it to find probabilities.`,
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
        title:sectionsContent.from.title,
        link:'',
        content:[
            <ConceptIntro key={'from-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'definition',
        title:sectionsContent.definition.title,
        link:'',
        content:[
            sectionsContent.definition.content,
        ]
    },
    {
        id:'mathematical',
        title:sectionsContent.mathematical.title,
        link:'',
        content:[
            sectionsContent.mathematical.content,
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
            current={'/probability/cdf'}
          />,
        ]
    },
    {
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
            sectionsContent.properties.content,
            <Theorem key={'thm-cdf-properties'} id="cdf-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.properties.contentAfterRule1,
            <DiagramFrame
              key={'feature-matrix-cdf-key-properties-cdf-matrix'}
              id="cdf-key-properties-cdf-matrix"
              title="Key Properties of the CDF"
              source="/probability/cdf"
              related={false}
            >
              <FeatureMatrix data={fm_propertiesTable} />
            </DiagramFrame>,
            `@academic[punchline:These four properties are the whole test: every function that passes them is the CDF of some random variable.]@`,
        ]
    },
    {
        id:'discrete',
        title:sectionsContent.discrete.title,
        link:'',
        content:[
            sectionsContent.discrete.content,
            <Theorem key={'thm-cdf-from-pmf'} id="cdf-from-pmf" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.discrete.contentAfterRule4,
                  <div key={'unit-u_discrete_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_discrete_0 }} />,
          `Continuous variables give a very different picture.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the CDF from a PMF](!/probability/random-variables/methods/pmf-to-cdf) →@`,
        ]
    },
    {
        id:'continuous',
        title:sectionsContent.continuous.title,
        link:'',
        content:[
            sectionsContent.continuous.content,
            <Theorem key={'thm-cdf-pdf-relation'} id="cdf-pdf-relation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.continuous.contentAfterRule5,
            <Theorem key={'thm-continuous-point-probability-zero'} id="continuous-point-probability-zero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.continuous.contentAfterRule5AfterRule6,
                  <div key={'unit-u_continuous_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_continuous_1 }} />,
          `Mixed distributions combine both behaviours.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the CDF from a PDF](!/probability/random-variables/methods/pdf-to-cdf) →@`,
        ]
    },
    {
        id:'mixed',
        title:sectionsContent.mixed.title,
        link:'',
        content:[
            sectionsContent.mixed.content,
                  <div key={'unit-mixedCdf'} dangerouslySetInnerHTML={{ __html: demoUnits.mixedCdf }} />,
            `The jump gives P(X = 0) = 0.3; any interval inside (0, 2] gets 0.35 per unit of length.`,
        ]
    },
    {
        id:'using',
        title:sectionsContent.using.title,
        link:'',
        content:[
            sectionsContent.using.content,
            <Theorem key={'thm-cdf-interval'} id="cdf-interval" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.using.contentAfterRule2,
            <Theorem key={'thm-pdf-interval-probability'} id="pdf-interval-probability" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.using.contentAfterRule2AfterRule7,
                  <div key={'unit-u_using_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_using_2 }} />,
          `The comparison with the PMF and PDF makes this role precise.`,
        ]
    },
    {
        id:'vs',
        title:sectionsContent.vs.title,
        link:'',
        content:[
            sectionsContent.vs.content,
            <DiagramFrame
              key={'feature-matrix-cdf-cdf-vs-pmf-vs-matrix'}
              id="cdf-cdf-vs-pmf-vs-matrix"
              title="CDF vs PMF vs PDF"
              source="/probability/cdf"
              related={false}
            >
              <FeatureMatrix data={fm_vsTable} />
            </DiagramFrame>,
        ]
    },
    {
        id:'visual',
        title:sectionsContent.visual.title,
        link:'',
        content:[
            sectionsContent.visual.content,
          <GraphSliders key={'gs-cdfRising'} picture={gsFigures.cdfRising} caption={"The CDF of an exponential waiting time with rate $k$. It starts at $0$, rises as more values are included, and approaches $1$. The height at any point is the probability of a value at or below it; a larger $k$ makes the probability build up sooner."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "A CDF never goes down, because probability that has been counted cannot be lost. It only climbs, from $0$ toward $1$.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="cdf-formula-summary"
            title="CDF formulas"
            source="/probability/cdf"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
            sectionsContent.mistakes.content,
            <DiagramFrame
              key={'mistake-fix-cdf-common-mistakes'}
              id="cdf-common-mistakes"
              title="Common Mistakes with the CDF"
              source="/probability/cdf"
              related={false}
            >
              <MistakeFix data={conceptMistakesLedger} variant="ledger" />
            </DiagramFrame>,
            sectionsContent.mistakes.more,
            <DiagramFrame
              key={'mistakes-mistakes'}
              id="cdf-pitfalls"
              title="Common pitfalls with the CDF"
              source="/probability/cdf"
              after={sectionsContent.mistakes.after}
            >
              <MistakeFix data={pitfallData} variant="trace" />
            </DiagramFrame>,
        ]
    },
    {
        id:'matters',
        title:sectionsContent.matters.title,
        link:'',
        content:[
            sectionsContent.matters.content,
            <Theorem key={'thm-cdf-determines-distribution'} id="cdf-determines-distribution" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.matters.contentAfterRule3,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
            sectionsContent.connections.content,
            <DiagramFrame
              key={'concept-map-cdf-connections'}
              id="cdf-connections"
              title="Connections to Other Probability Concepts"
              source="/probability/cdf"
              related={false}
            >
              <ConceptMap data={cm_cdfPath} variant="path" />
            </DiagramFrame>,
        ]
    },
    {
        id:'overview',
        title:sectionsContent.overview.title,
        link:'',
        content:[
            sectionsContent.overview.content,
            <DiagramFrame
              key={'feature-matrix-cdf-cdf-across-three-cases-matrix'}
              id="cdf-cdf-across-three-cases-matrix"
              title="CDF Across the Three Cases"
              source="/probability/cdf"
              related={false}
            >
              <FeatureMatrix data={fm_overviewTable} />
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
        title:`CDF FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Cumulative Distribution Function (CDF)</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   
   />
   <LessonLinks url="/probability/cdf" />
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
   <Sections sections={genericSections.slice(1)}
   
   />
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}