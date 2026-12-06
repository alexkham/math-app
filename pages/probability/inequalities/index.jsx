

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
//     "probability inequalities",
//     "probability bounds",
//     "bounding probabilities",
//     "distribution free bounds",
//     "Markov inequality",
//     "Chebyshev inequality",
//     "tail probability bounds",
//     "concentration inequalities",
//     "deviation bounds",
//     "expectation variance inequalities",
//     "worst-case probability bounds",
//     "probabilistic bounds",
//     "probability theory inequalities",
//     "moment-based inequalities"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What are probability inequalities?",
//       answer: "Probability inequalities place limits on how likely certain events can be without requiring full knowledge of the underlying distribution. They provide guaranteed bounds that hold whenever stated assumptions are satisfied, using limited information such as expectation or variance. They don't compute exact probabilities but restrict how extreme outcomes can be."
//     },
//     obj2: {
//       question: "Why are probability inequalities important?",
//       answer: "Probability inequalities enable reasoning when exact probability calculations are unavailable or impractical. They provide bounds that hold under broad conditions with minimal assumptions, making them useful for justifying convergence results, controlling error and variability, and obtaining guarantees that remain valid across many models without knowing the full distribution."
//     },
//     obj3: {
//       question: "What's the difference between Markov's and Chebyshev's inequality?",
//       answer: "Markov's inequality uses only non-negativity and expectation, making it broadly applicable but often loose. Chebyshev's inequality adds information about variance, which tightens the bound while reducing generality. This illustrates a general trade-off: fewer assumptions give wider applicability, while more assumptions provide sharper bounds."
//     },
//     obj4: {
//       question: "When should you use probability inequalities instead of exact distributions?",
//       answer: "Use probability inequalities when the exact distribution is unknown, difficult to compute, or unnecessary for the question being asked. They become most valuable when precise information is missing, incomplete, or too costly to compute. When exact distributions are known and manageable, working directly with them is usually preferable."
//     },
//     obj5: {
//       question: "What information do probability inequalities depend on?",
//       answer: "Most probability inequalities rely on expectation, measures of spread like variance, and structural assumptions like non-negativity or boundedness. Different inequalities require different levels of information - fewer assumptions mean more general but less tight bounds, while more assumptions lead to sharper bounds with narrower applicability."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Probability Inequalities",
//       "description": "Learn probability inequalities: bounding probabilities with limited information. Understand Markov, Chebyshev, tail bounds, distribution-free bounds, and trade-offs between assumptions and tightness.",
//       "url": "https://www.learnmathclass.com/probability/inequalities",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "College",
//       "educationalUse": "Learning",
//       "audience": {
//         "@type": "EducationalAudience",
//         "educationalRole": "student"
//       },
//       "about": {
//         "@type": "Thing",
//         "name": "Probability Inequalities"
//       },
//       "teaches": [
//         "What probability inequalities do: bound events without full distribution knowledge",
//         "Why inequalities matter when exact calculations are unavailable",
//         "What inequalities depend on: expectation, variance, structural assumptions",
//         "Types of inequalities: expectation-based, variance-based, tail bounds, concentration",
//         "Markov's inequality: non-negative variables, expectation only",
//         "Chebyshev's inequality: uses expectation and variance for tighter bounds",
//         "Trade-off between assumptions and bound tightness",
//         "How inequalities are used: tail probabilities, convergence, error control"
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
//           "name": "Probability Inequalities",
//           "item": "https://www.learnmathclass.com/probability/inequalities"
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
// - [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the quantity used in Markov's inequality
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$, the quantity used in Chebyshev's inequality
// - [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, the spread measure in Chebyshev's bound
// - [Random Variable](!/probability/definitions#random_variable) — the object both inequalities constrain`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`What Probability Inequalities Do`,
//       content:`
// Probability inequalities place limits on how likely certain events can be, without requiring full knowledge of the underlying distribution.

// They do not attempt to compute exact probabilities. Instead, they provide bounds that are guaranteed to hold whenever the stated assumptions are satisfied.

// In practice, this means they can:
// • bound tail probabilities
// • control the chance of large deviations
// • give worst-case guarantees
// • remain valid even when the distribution is unknown

// Probability inequalities are therefore tools for reasoning under uncertainty when precise calculation is not possible or not necessary.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Why Inequalities Matter in Probability`,
//       content:`
// Exact probability calculations are often unavailable or impractical.

// In many situations, the full distribution of a random variable is unknown, difficult to compute, or unnecessary for the question being asked. Probability inequalities make it possible to reason in such cases by providing bounds that hold under broad conditions.

// Because they rely on minimal assumptions, inequalities are used:
// • to justify convergence results
// • to control error and variability
// • to obtain guarantees that remain valid across many models

// For this reason, probability inequalities are foundational tools in both theoretical arguments and applied probability.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`What Inequalities Depend On`,
//       content:`
// Probability inequalities are built on a small set of basic quantities associated with random variables.

// Most inequalities rely on:
// • the expectation of a random variable
// • measures of spread such as variance
// • structural assumptions like non-negativity or boundedness

// Different inequalities require different levels of information.  
// The fewer assumptions used, the more general the bound tends to be, but the less tight it becomes.

// This shared dependence on simple characteristics explains why very different random variables can be constrained by the same inequality.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Types of Probability Inequalities`,
//       content:`
// Probability inequalities can be grouped according to the kind of information they use and the type of bounds they provide.

// Common high-level categories include:
// • inequalities based only on expectation
// • inequalities that incorporate variance or higher moments
// • tail bounds that control extreme deviations
// • concentration-type inequalities that sharpen bounds under stronger assumptions

// These categories are not rigid.  
// They reflect increasing levels of available information, with stronger assumptions generally leading to tighter bounds.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Featured Inequalities`,
//       content:`
// This section highlights core probability inequalities that are used throughout probability theory.  
// Each inequality has its own page with assumptions, statements, and typical uses.

// **Markov's Inequality**
// • Applies to non-negative random variables
// • Uses expectation only
// • Provides very general, often loose bounds



// **Chebyshev's Inequality**
// • Uses both expectation and variance
// • Gives tighter bounds than Markov under stronger assumptions
// • Central for reasoning about deviations from the mean


// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Relationship Between Common Inequalities`,
//       content:`
// Probability inequalities form a hierarchy based on the assumptions they require.

// • **Markov's inequality** uses only non-negativity and expectation, making it broadly applicable but often loose.
// • **Chebyshev's inequality** adds information about variance, which tightens the bound while reducing generality.

// This illustrates a general trade-off:
// • fewer assumptions → wider applicability
// • more assumptions → sharper bounds

// Many other inequalities fit into this pattern, refining earlier ones by incorporating additional structure or moments.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`How Inequalities Are Used`,
//       content:`
// Probability inequalities are used to control uncertainty when exact calculations are unavailable or unnecessary.

// Typical uses include:
// • bounding tail probabilities
// • estimating how far a random variable can deviate from a reference value
// • proving convergence results without specifying distributions
// • comparing variability across different models

// Because they provide guarantees that hold under broad conditions, inequalities are often used as intermediate tools. They establish limits first, and more precise results are built on top of them when additional information becomes available.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Inequalities vs Exact Distributions`,
//       content:`
// Probability inequalities do not describe the full behavior of a random variable.

// They provide bounds that must hold, but they do not capture how probability is distributed within those bounds. As a result, the estimates they give may be conservative or loose.

// When the exact distribution of a random variable is known and manageable, working directly with that distribution is usually preferable. Inequalities become most valuable when such information is missing, incomplete, or too costly to compute.

// In this sense, inequalities complement exact methods rather than replace them.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`How This Section Is Organized`,
//       content:`
// This page provides an overview of probability inequalities and how they fit into probability theory.

// Each inequality is treated on its own page, where its assumptions, statement, and implications are presented in detail. The parent page focuses on connections, scope, and conceptual differences rather than formulas or proofs.

// As new inequalities are added, they are integrated into the same structure, allowing this section to expand without changing its overall organization.

// **Inequality Pages**:

// • Markov's Inequality  
// • Chebyshev's Inequality  
// • (Future additions will appear here)

// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:``,
//       content:``,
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
//     title: "Probability Inequalities",
//     content: `
// In many probability problems, the exact distribution of a random variable is unknown or too complicated to work with directly.

// Probability inequalities address this situation by providing guaranteed bounds on probabilities using limited information, such as an expected value or a variance. Instead of describing outcomes precisely, they restrict how extreme those outcomes can be.

// These results are deliberately general. They apply across wide classes of random variables and make minimal assumptions, trading sharpness for reliability. For this reason, probability inequalities play a central role in theoretical analysis, estimation, and convergence arguments.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Probability Inequalities: Bounds Without Full Distributions | Learn Math Class",
//         description: "Learn probability inequalities: bounding probabilities with limited information. Understand Markov, Chebyshev, tail bounds, distribution-free bounds, and trade-offs between assumptions and tightness.",
//         keywords: keyWords.join(", "),
//         url: "/probability/inequalities",
//         name: "Probability Inequalities"
//       }
//     }
//   }
// }
// export default function ProbabilityInequalitiesPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {
    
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
//      {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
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
   
//     // {
//     //     id:'10',
//     //     title:sectionsContent.obj10.title,
//     //     link:sectionsContent.obj10.link,
//     //     content:[
//     //       sectionsContent.obj10.content,
//     //     ]
//     // },
//     // {
//     //     id:'11',
//     //     title:sectionsContent.obj11.title,
//     //     link:sectionsContent.obj11.link,
//     //     content:[
//     //       sectionsContent.obj11.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Inequalities</h1>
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


// tables-optimized: v4 | 2026-05-23 | 2 tables (obj4 aggregation, obj10 summary capstone)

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
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import varianceDiagrams from '@/app/components/probability/variance/varianceDiagrams'
import chebyshevDiagrams from '@/app/components/probability/inequalities/chebyshevDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Probability inequalities bound a probability when you know only a little about the distribution, such as its mean or variance. The page explains what the inequalities depend on, the main types, how Markov's and Chebyshev's inequalities relate, how they are used and how they compare with exact distributions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><polygon points="37.3,56 37.3,51.1 38.1,51.5 39.0,51.8 39.9,52.0 40.8,52.3 41.6,52.6 42.5,52.8 43.4,53.0 44.2,53.2 45.1,53.4 46.0,53.6 46.8,53.7 47.7,53.9 48.6,54.0 49.4,54.2 50.3,54.3 51.2,54.4 52.0,54.5 52.9,54.6 53.8,54.7 54.6,54.8 55.5,54.9 56.4,55.0 57.2,55.0 58.1,55.1 59.0,55.2 59.8,55.2 60.7,55.3 61.6,55.3 62.5,55.4 63.3,55.4 64.2,55.4 65.1,55.5 65.9,55.5 66.8,55.5 67.7,55.6 68.5,55.6 69.4,55.6 70.3,55.7 71.1,55.7 72.0,55.7 72.0,56" fill="#FAC775" fill-opacity="0.7"/><path d="M10.0 12.0 L10.8 14.7 L11.6 17.2 L12.3 19.5 L13.1 21.7 L13.9 23.8 L14.6 25.8 L15.4 27.6 L16.2 29.3 L17.0 30.9 L17.8 32.4 L18.5 33.9 L19.3 35.2 L20.1 36.5 L20.9 37.7 L21.6 38.8 L22.4 39.8 L23.2 40.8 L24.0 41.7 L24.7 42.6 L25.5 43.4 L26.3 44.2 L27.1 44.9 L27.8 45.5 L28.6 46.2 L29.4 46.8 L30.2 47.3 L30.9 47.9 L31.7 48.4 L32.5 48.8 L33.2 49.3 L34.0 49.7 L34.8 50.0 L35.6 50.4 L36.3 50.7 L37.1 51.1 L37.9 51.4 L38.7 51.6 L39.5 51.9 L40.2 52.2 L41.0 52.4 L41.8 52.6 L42.6 52.8 L43.3 53.0 L44.1 53.2 L44.9 53.4 L45.6 53.5 L46.4 53.7 L47.2 53.8 L48.0 53.9 L48.8 54.1 L49.5 54.2 L50.3 54.3 L51.1 54.4 L51.9 54.5 L52.6 54.6 L53.4 54.7 L54.2 54.8 L54.9 54.8 L55.7 54.9 L56.5 55.0 L57.3 55.0 L58.1 55.1 L58.8 55.1 L59.6 55.2 L60.4 55.2 L61.1 55.3 L61.9 55.3 L62.7 55.4 L63.5 55.4 L64.2 55.4 L65.0 55.5 L65.8 55.5 L66.6 55.5 L67.3 55.6 L68.1 55.6 L68.9 55.6 L69.7 55.6 L70.4 55.7 L71.2 55.7 L72.0 55.7" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="37.28" y1="12" x2="37.28" y2="56" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="40" y="70" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">P(X &#8805; a) &#8804; bound</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Featured Inequalities at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Inequality","features":[{"id":"c1","name":"Applies to","type":"text"},{"id":"c2","name":"Information used","type":"text"},{"id":"c3","name":"Statement","type":"text"},{"id":"c4","name":"What it bounds","type":"text"},{"id":"c5","name":"Tightness","type":"text"}],"items":[{"id":"r1","name":"Markov","values":{"c1":"non-negative random variables","c2":"[E[X]](!/probability/expected-value) only","c3":"P(X ≥ a) ≤ E[X] / a, for any a > 0","c4":"upper tail of a non-negative variable","c5":"very broad; usually loose"}},{"id":"r2","name":"Chebyshev","values":{"c1":"any X with finite [variance](!/probability/variance)","c2":"E[X] and Var(X)","c3":"P(|X − μ| ≥ kσ) ≤ 1 / k², for any k > 0","c4":"two-sided deviation from the mean","c5":"sharper than Markov under the stronger assumption"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Types of Probability Inequalities"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Category","features":[{"id":"c1","name":"Information used","type":"text"},{"id":"c2","name":"Typical use","type":"text"}],"items":[{"id":"r1","name":"Expectation-based","values":{"c1":"E[X] only (sometimes plus non-negativity)","c2":"broadest applicability; coarsest bounds (e.g., Markov)"}},{"id":"r2","name":"Variance / higher moments","values":{"c1":"E[X] together with [Var(X)](!/probability/variance) or higher moments","c2":"sharper deviation bounds around the mean (e.g., Chebyshev)"}},{"id":"r3","name":"Tail bounds","values":{"c1":"moment information or partial distribution shape","c2":"controlling probability of extreme deviations"}},{"id":"r4","name":"Concentration-type","values":{"c1":"independence plus boundedness or sub-Gaussianity","c2":"very tight bounds for sums and averages of many variables"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Random variable methods", items: [
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite" },
      { skill: "Bound a probability with Markov's inequality", href: "/probability/random-variables/methods/markov-inequality", desc: "For a nonnegative variable, bound the upper tail by the mean: $P(X \\geq a) \\leq E[X]/a$.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

export async function getStaticProps(){

  const keyWords = [
    "probability inequalities",
    "probability bounds",
    "bounding probabilities",
    "distribution free bounds",
    "Markov inequality",
    "Chebyshev inequality",
    "tail probability bounds",
    "concentration inequalities",
    "deviation bounds",
    "expectation variance inequalities",
    "worst-case probability bounds",
    "probabilistic bounds",
    "probability theory inequalities",
    "moment-based inequalities"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation: categories of probability inequalities
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Category</th>
      <th style="${tableHeaders.aggregation}">Information used</th>
      <th style="${tableHeaders.aggregation}">Typical use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Expectation-based</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] only (sometimes plus non-negativity)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">broadest applicability; coarsest bounds (e.g., Markov)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Variance / higher moments</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] together with <a href="/probability/variance" style="${linkStyle}">Var(X)</a> or higher moments</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sharper deviation bounds around the mean (e.g., Chebyshev)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Tail bounds</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">moment information or partial distribution shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">controlling probability of extreme deviations</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Concentration-type</td>
      <td style="padding: 12px 15px; color: #34495e;">independence plus boundedness or sub-Gaussianity</td>
      <td style="padding: 12px 15px; color: #34495e;">very tight bounds for sums and averages of many variables</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — summary capstone: Featured Inequalities at a Glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Inequality</th>
      <th style="${tableHeaders.summary}">Applies to</th>
      <th style="${tableHeaders.summary}">Information used</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">What it bounds</th>
      <th style="${tableHeaders.summary}">Tightness</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Markov</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-negative random variables</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/expected-value" style="${linkStyle}">E[X]</a> only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≥ a) ≤ E[X] / a, for any a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper tail of a non-negative variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">very broad; usually loose</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Chebyshev</td>
      <td style="padding: 12px 15px; color: #34495e;">any X with finite <a href="/probability/variance" style="${linkStyle}">variance</a></td>
      <td style="padding: 12px 15px; color: #34495e;">E[X] and Var(X)</td>
      <td style="padding: 12px 15px; color: #34495e;">P(|X − μ| ≥ kσ) ≤ 1 / k², for any k &gt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">two-sided deviation from the mean</td>
      <td style="padding: 12px 15px; color: #34495e;">sharper than Markov under the stronger assumption</td>
    </tr>
  </tbody>
</table>
`


  // FAQ pass: hub page. "What they do", "why they matter", "what they
  // depend on" and "vs exact distributions" each name their own h2. Kept the
  // Markov/Chebyshev comparison — it spans both child pages, so neither can
  // own it, and the heading here reads only "Relationship Between Common
  // Inequalities". Added the orientation questions a hub can answer that
  // neither child would: why bounds are loose, and how to choose one.
  // FAQ pass 2026-10-31: kept all four. Added the independence-based bound
  // for coin tosses (fact box under "Types of Probability Inequalities") and
  // Markov applied to higher powers (fact box under "Relationship Between
  // Common Inequalities") — both span more than one inequality, so the hub
  // owns them.
  const faqQuestions = {
    obj1: {
      question: "What's the difference between Markov's and Chebyshev's inequality?",
      answer: "Markov uses only non-negativity and the expectation, so it applies almost anywhere but gives loose bounds. Chebyshev adds the variance, which tightens the bound at the cost of needing more information. That is the general pattern: each additional assumption buys a sharper bound and narrows the range of variables it covers.",
      sectionId: "6"
    },
    obj2: {
      question: "Do you need to know the distribution to use a probability inequality?",
      answer: "No — that is precisely why they exist. An inequality uses a few summary facts, typically the expectation and sometimes the variance, plus structural conditions like non-negativity. From those alone it guarantees a bound holding for every distribution that meets the conditions. You trade precision for the freedom of not needing the full distribution.",
      sectionId: "3"
    },
    obj3: {
      question: "Why do probability inequalities often give such loose bounds?",
      answer: "Because they must hold for every distribution satisfying the assumptions, including the worst one. The bound is set by that worst case, so for any particular well-behaved distribution it will be conservative. A bound can even come out above 1 and say nothing at all — technically true, practically vacuous. That is the price of not needing the distribution.",
      sectionId: "8"
    },
    obj4: {
      question: "Does a tighter bound always mean a better inequality?",
      answer: "No — tightness and applicability pull against each other. A sharper bound is bought with stronger assumptions, and if those assumptions fail the bound is not merely loose but invalid. The right choice depends on what you actually know: use the tightest inequality whose conditions you can genuinely verify, not the tightest one available.",
      sectionId: "6"
    },
    obj5: {
      question: "How much sharper is a bound that uses independence?",
      answer: "It can be many orders of magnitude sharper. For at least $600$ heads in $1000$ fair tosses, Chebyshev's inequality sees only the variance $250$ and allows up to $\\frac{250}{100^2} = 0.025$. Hoeffding's inequality also uses that the tosses are independent and each adds $0$ or $1$, and gives $e^{-20} \\approx 2 \\times 10^{-9}$. The exact chance is about $1.4 \\times 10^{-10}$.",
      sectionId: "4"
    },
    obj6: {
      question: "Can Markov's inequality be applied to higher powers of X?",
      answer: "Yes, and that is often how sharper bounds are built. For $X \\ge 0$, $X^k$ is never negative, so $P(X \\ge a) \\le \\frac{E[X^k]}{a^k}$, which falls like $\\frac{1}{a^k}$. Chebyshev's inequality is the case $k = 2$ applied to $X - \\mu$. For an exponential $X$ with mean $1$ and $a = 10$, Markov gives $0.1$, Chebyshev about $0.012$, and the tenth power $\\frac{10!}{10^{10}} \\approx 0.00036$.",
      sectionId: "6"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Probability Inequalities",
      "description": "Learn probability inequalities: bounding probabilities with limited information. Understand Markov, Chebyshev, tail bounds, distribution-free bounds, and trade-offs between assumptions and tightness.",
      "url": "https://www.learnmathclass.com/probability/inequalities",
      "inLanguage": "en-US",
      "learningResourceType": "Explanation",
      "educationalLevel": "College",
      "educationalUse": "Learning",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Probability Inequalities"
      },
      "teaches": [
        "What probability inequalities do: bound events without full distribution knowledge",
        "Why inequalities matter when exact calculations are unavailable",
        "What inequalities depend on: expectation, variance, structural assumptions",
        "Types of inequalities: expectation-based, variance-based, tail bounds, concentration",
        "Markov's inequality: non-negative variables, expectation only",
        "Chebyshev's inequality: uses expectation and variance for tighter bounds",
        "Trade-off between assumptions and bound tightness",
        "How inequalities are used: tail probabilities, convergence, error control"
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
          "name": "Probability Inequalities",
          "item": "https://www.learnmathclass.com/probability/inequalities"
        }
      ]
    }
  }

  // Concept introduction (section 1, "What Probability Inequalities Do") —
  // template A, definition last. Running instance: waits with mean 10
  // minutes; P(wait ≥ 50) for three distributions against the bound 1/5.
  // Old obj1 text is kept in sectionsContent.obj1, unused; its four passages
  // are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciBoundTable = ciTableOpen(['waiting time with mean 10', 'exact P(X ≥ 50)', 'bound 10/50']) +
    ciRow(['exponential', 'about 0.0067', '0.2']) +
    ciRow(['uniform on 0 to 20', '0', '0.2'], { shade: true }) +
    ciRow(['0 with probability 0.8, 50 with probability 0.2', '0.2', '0.2'], { last: true, color: '#2563EB', cols: [1, 2] }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the quantity used in Markov's inequality
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$, the quantity used in Chebyshev's inequality
- [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, the spread measure in Chebyshev's bound
- [Random Variable](!/probability/definitions#random_variable) — the object both inequalities constrain`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`What Probability Inequalities Do`,
      content:`
Probability inequalities place limits on how likely certain events can be, without requiring full knowledge of the underlying distribution.

They do not attempt to compute exact probabilities. Instead, they provide bounds that are guaranteed to hold whenever the stated assumptions are satisfied.

In practice, this means they can:
• bound tail probabilities
• control the chance of large deviations
• give worst-case guarantees
• remain valid even when the distribution is unknown

Probability inequalities are therefore tools for reasoning under uncertainty when precise calculation is not possible or not necessary.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Why Inequalities Matter in Probability`,
      content:`
Exact probability calculations are often unavailable or impractical.

In many situations, the full distribution of a random variable is unknown, difficult to compute, or unnecessary for the question being asked. Probability inequalities make it possible to reason in such cases by providing bounds that hold under broad conditions.

Because they rely on minimal assumptions, inequalities are used:
• to justify convergence results
• to control error and variability
• to obtain guarantees that remain valid across many models

For this reason, probability inequalities are foundational tools in both theoretical arguments and applied probability.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`What Inequalities Depend On`,
      content:`
Probability inequalities are built on a small set of basic quantities associated with random variables.

Most inequalities rely on:
• the expectation of a random variable
• measures of spread such as variance
• structural assumptions like non-negativity or boundedness

Different inequalities require different levels of information.  
The fewer assumptions used, the more general the bound tends to be, but the less tight it becomes.

This shared dependence on simple characteristics explains why very different random variables can be constrained by the same inequality.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Types of Probability Inequalities`,
      content:`
Probability inequalities can be grouped according to the kind of information they use and the type of bounds they provide.

Common high-level categories include:
• inequalities based only on expectation
• inequalities that incorporate variance or higher moments
• tail bounds that control extreme deviations
• concentration-type inequalities that sharpen bounds under stronger assumptions

These categories are not rigid.  
They reflect increasing levels of available information, with stronger assumptions generally leading to tighter bounds.


The distance between the first categories and the last one can be very large. Take $1000$ tosses of a fair coin and the event of at least $600$ heads, $100$ above the expected $500$. A variance-based bound sees only the spread of the total, a variance of $1000 \\cdot \\frac{1}{4} = 250$. A concentration inequality also uses how the total is built: as a sum of many independent tosses, each adding either $0$ or $1$.

The categories above can be lined up with the kind of information each one consumes and where each is typically most useful.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Featured Inequalities`,
      content:`
This section highlights core probability inequalities that are used throughout probability theory.  
Each inequality has its own page with assumptions, statements, and typical uses.

**Markov's Inequality**
• Applies to non-negative random variables
• Uses expectation only
• Provides very general, often loose bounds

@academic[pitfall,aside:true,width:35%:Using Markov on a variable that can be negative
Applying Markov to $X = \\pm 10$ with equal chances, where $E[X] = 0$, gives $P(X \\geq 5) \\leq \\frac{0}{5} = 0$. In fact $P(X \\geq 5) = \\frac{1}{2}$; the bound holds only for $X \\geq 0$.
[Read more](!#pitfall-using-markov-on-a-variable-that-can-be-negative)]@

In symbols, Markov's inequality states that $P(X \\geq a) \\leq \\frac{E[X]}{a}$ for every threshold $a > 0$. The only inputs are the mean and the threshold, so the bound can be written down as soon as $E[X]$ is known. A mean of $2$, for example, gives $P(X \\geq 10) \\leq \\frac{2}{10} = 0.2$ for any variable that meets the condition in the first bullet above.



**Chebyshev's Inequality**
• Uses both expectation and variance
• Gives tighter bounds than Markov under stronger assumptions
• Central for reasoning about deviations from the mean


`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Relationship Between Common Inequalities`,
      content:`
Probability inequalities form a hierarchy based on the assumptions they require.

• **Markov's inequality** uses only non-negativity and expectation, making it broadly applicable but often loose.
• **Chebyshev's inequality** adds information about variance, which tightens the bound while reducing generality.

This illustrates a general trade-off:
• fewer assumptions → wider applicability
• more assumptions → sharper bounds

Many other inequalities fit into this pattern, refining earlier ones by incorporating additional structure or moments.


The same step works with any power. Because $X^k$ is never negative when $X \\geq 0$, Markov's inequality applied to $X^k$ gives $P(X \\geq a) \\leq \\frac{E[X^k]}{a^k}$, a bound that falls like $\\frac{1}{a^k}$ instead of $\\frac{1}{a}$. Chebyshev's inequality is the case $k = 2$, applied to the deviation $X - \\mu$, and each further moment that is known adds one more bound to choose from.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`How Inequalities Are Used`,
      content:`
Probability inequalities are used to control uncertainty when exact calculations are unavailable or unnecessary.

Typical uses include:
• bounding tail probabilities
• estimating how far a random variable can deviate from a reference value
• proving convergence results without specifying distributions
• comparing variability across different models

Because they provide guarantees that hold under broad conditions, inequalities are often used as intermediate tools. They establish limits first, and more precise results are built on top of them when additional information becomes available.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Inequalities vs Exact Distributions`,
      content:`
Probability inequalities do not describe the full behavior of a random variable.

They provide bounds that must hold, but they do not capture how probability is distributed within those bounds. As a result, the estimates they give may be conservative or loose.

@academic[pitfall,aside:true,width:35%:Reading the bound as the probability
Taking Markov's $P(X \\geq 4) \\leq \\frac{1}{4}$, for an exponential $X$ with mean $1$, as $P(X \\geq 4) \\approx 0.25$ overstates the chance about 14 times. The exact value is $e^{-4} \\approx 0.018$.
[Read more](!#pitfall-reading-the-bound-as-the-probability)]@

When the exact distribution of a random variable is known and manageable, working directly with that distribution is usually preferable. Inequalities become most valuable when such information is missing, incomplete, or too costly to compute.

In this sense, inequalities complement exact methods rather than replace them.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`How This Section Is Organized`,
      content:`
This page provides an overview of probability inequalities and how they fit into probability theory.

Each inequality is treated on its own page, where its assumptions, statement, and implications are presented in detail. The parent page focuses on connections, scope, and conceptual differences rather than formulas or proofs.

As new inequalities are added, they are integrated into the same structure, allowing this section to expand without changing its overall organization.

**Inequality Pages**:

• Markov's Inequality  
• Chebyshev's Inequality  
• (Future additions will appear here)

`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Featured Inequalities at a Glance`,
      content:`The table below collects the inequalities introduced above into a single reference, lining each one up with its structural requirement, the information it consumes, the formal statement, what it actually bounds, and how tight it tends to be. As new inequalities are added to this section, they will slot into the same comparison.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:``,
      content:``,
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
  
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Each of the two mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Both slips misuse what Markov's inequality gives. It holds only for a variable that is never negative, and it gives an upper bound, not the probability itself. Looking at the smallest value $X$ can take, and writing $\\le$ in the answer, catches both.`,
      link:'',
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Probability Inequalities",
    content: `
In many probability problems, the exact distribution of a random variable is unknown or too complicated to work with directly.

Probability inequalities address this situation by providing guaranteed bounds on probabilities using limited information, such as an expected value or a variance. Instead of describing outcomes precisely, they restrict how extreme those outcomes can be.

These results are deliberately general. They apply across wide classes of random variables and make minimal assumptions, trading sharpness for reliability. For this reason, probability inequalities play a central role in theoretical analysis, estimation, and convergence arguments.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpIqCompare = { kind: 'pieces', svgTitle: 'For X exponential with mean 1 and variance 1: true tail e to the minus a, Markov bound 1/a, Chebyshev bound 1/(a-1) squared', xRange: [0, 6], yRange: [0, 1.05], yStep: 0.25, xLetter: 'a', yLetter: 'P(X ≥ a)',
    pieces: [
      { fn: (a) => 1 / a, from: 1, to: 6, ends: [null, null], color: 'g', label: { text: 'Markov 1/a', x: 4.6, y: 1 / 4.6, pos: 'ne' } },
      { fn: (a) => 1 / (a - 1) ** 2, from: 2, to: 6, ends: [null, null], color: 'r', label: { text: 'Chebyshev', x: 2.4, y: 1 / 1.96, pos: 'ne' } },
      { fn: (a) => Math.exp(-a), from: 0, to: 6, ends: [null, null], color: 'f', label: { text: 'true e^(−a)', x: 1.2, y: Math.exp(-1.2), pos: 'ne' } }],
    notes: [{ x: 3.3, y: 0.95, text: 'X exponential: mean 1, variance 1', pos: 'e' }, { x: 3.3, y: 0.87, text: 'Chebyshev wins past a ≈ 2.6', pos: 'e', color: 'r' }, { x: 3.3, y: 0.79, text: 'both stay above the true tail', pos: 'e', color: 'f' }],
    caption: 'More information, a tighter bound, still not exact' };
  const conceptIntroFigures = {
    boundTable: ciBoundTable,
  };

  const demoUnits = {
    u_3_0: demoUnitFrame({
      svg: varianceDiagrams.default,
      caption: 'A dataset with its mean and squared deviations',
      text: 'The inputs to the inequalities are exactly what this picture shows: a mean and the spread of the values around it, measured by variance. A random variable with small spread cannot often land far from its mean, and that is the fact the bounds make precise. Move the points and watch the variance respond on the',
      href: '/probability/visual-tools/variance',
      linkText: 'variance visualizer',
    }),
    u_5_1: demoUnitFrame({
      svg: chebyshevDiagrams['chebyshev-normal'],
      caption: 'Chebyshev bound for a normal variable, mean 10, variance 4, deviation 3',
      text: 'The shaded tails are the actual probability of straying at least 3 from the mean and the bound is variance over 9, which sits well above them: the inequality is valid but loose because it uses only the variance. The Markov visualizer shows the even looser bound that uses only the mean. Change the deviation and compare bound and truth on the',
      href: '/probability/visual-tools/inequalities/chebyshev',
      linkText: 'Chebyshev inequality visualizer',
    }),
    iqCompare: demoUnitFrame({
      svg: renderFunctionPlotV4(fpIqCompare),
      caption: 'Markov and Chebyshev against the true tail',
      text: 'Take X exponential with mean 1 and variance 1, so the true tail is P(X &#8805; a) = e&#8315;&#7491;. Markov, using only the mean, gives 1/a. Chebyshev, using the variance too, gives 1/(a &#8722; 1)&#178; for a &gt; 1. Past a &#8776; 2.6 Chebyshev is the smaller bound, but both stay well above the true curve: each is a guarantee, not an estimate.',
    }),
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-markov-on-a-variable-that-can-be-negative', name: `Using Markov on a variable that can be negative`, errorAt: 0,
        what: `Markov's inequality is applied to a variable that takes negative values as well as positive ones. The mean is computed correctly and put into $\\frac{E[X]}{a}$, but the condition $X \\geq 0$ is never checked.`,
        wrong: [`Let $X$ be $-10$ or $10$, each with probability $\\frac{1}{2}$.`, `$$E[X] = (-10) \\cdot \\frac{1}{2} + 10 \\cdot \\frac{1}{2} = 0$$`, `$$P(X \\geq 5) \\leq \\frac{E[X]}{5} = \\frac{0}{5} = 0$$`],
        right: [`$X$ can be negative, so Markov's inequality does not apply to it. Directly, $P(X \\geq 5) = P(X = 10) = \\frac{1}{2}$. A valid Markov bound comes from the shifted variable $X + 10$, which is never negative and has mean $10$:
$$P(X \\geq 5) = P(X + 10 \\geq 15)$$
$$\\leq \\frac{10}{15} = \\frac{2}{3}$$`],
        why: `The formula uses only $E[X]$ and $a$, so nothing in it shows the condition. Negative values cancel positive ones in the mean, and a small mean then gives a bound that is too small.`,
        check: `Look at the smallest value $X$ can take before using the formula. A bound of $0$ for an event that clearly can happen, such as $X = 10$ here, is a sign that the condition was broken.` },
      { id: 'reading-the-bound-as-the-probability', name: `Reading the bound as the probability`, errorAt: 1,
        what: `The inequality gives an upper limit on a probability, and that limit is reported as the probability itself.`,
        wrong: [`$X$ is exponential with mean $1$.`, `Markov's inequality gives
$$P(X \\geq 4) \\leq \\frac{E[X]}{4} = \\frac{1}{4}$$`, `And the answer is given as $P(X \\geq 4) \\approx 0.25$.`],
        right: [`$X$ is exponential with mean $1$.`, `The bound only says that the probability is at most $0.25$. The exponential distribution gives the exact value
$$P(X \\geq 4) = e^{-4} \\approx 0.018$$`, `Which is about one time in $55$. Chebyshev's inequality, which also uses the variance $1$, gives $\\frac{1}{(4 - 1)^2} = \\frac{1}{9} \\approx 0.11$: closer, but still about six times too large.`],
        why: `The bound is the only number the inequality produces, and it comes out of a formula just as an exact probability would. The sign $\\leq$ in front of it is easy to read past.`,
        check: `The same bound holds for every non-negative variable with mean $1$. One of them is $X = 0$ with probability $\\frac{3}{4}$ and $X = 4$ with probability $\\frac{1}{4}$, where $P(X \\geq 4) = \\frac{1}{4}$ exactly; the exponential, with the same mean, has $0.018$. A number shared by such different variables cannot be the probability for each of them.` },
    ],
  };

  return {
    props: {
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      obj4Table,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Probability Inequalities: Bounds Without Full Distributions | Learn Math Class",
        description: "Learn probability inequalities: bounding probabilities with limited information. Understand Markov, Chebyshev, tail bounds, distribution-free bounds, and trade-offs between assumptions and tightness.",
        keywords: keyWords.join(", "),
        url: "/probability/inequalities",
        name: "Probability Inequalities"
      }
    }
  }
}
export default function ProbabilityInequalitiesPage({ pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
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
        lead: `Waits at a counter average 10 minutes, and nothing else is known about them. How likely is a wait of 50 minutes or more?`,
        content: [
          `Without the distribution there is no exact answer. Something can still be said.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Whatever the distribution, the chance cannot exceed 1/5.`,
        content: [
          ciTable('boundTable'),
          `If waits of $50$ minutes or more had probability above $\\frac{1}{5}$, they alone would push the average above $10$. So the bound holds for every non-negative waiting time with that average.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Partial information gives a guarantee: a bound, not an exact value.`,
        content: [
          `They do not attempt to compute exact probabilities. Instead, they provide bounds that are guaranteed to hold whenever the stated assumptions are satisfied.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **probability inequality** bounds the probability of an event using only partial information, such as a mean or a variance, and holds for every distribution that meets its assumptions.`,
        formula: [
          `Probability inequalities place limits on how likely certain events can be, without requiring full knowledge of the underlying distribution.`,
        ],
        footer: `So $P(X \\ge 50) \\le \\frac{10}{50} = \\frac{1}{5}$ for any non-negative $X$ with mean $10$; this is [Markov's inequality](!/probability/inequalities/markov).`,
      },
      {
        id: 'kind',
        lead: `Inequalities are tools for reasoning when an exact calculation is impossible or unnecessary.`,
        content: [
          `In practice, this means they can:
• bound tail probabilities
• control the chance of large deviations
• give worst-case guarantees
• remain valid even when the distribution is unknown`,
          `Probability inequalities are therefore tools for reasoning under uncertainty when precise calculation is not possible or not necessary.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A bound can be far from the truth.`,
        content: [
          `For exponential waits the true chance is about $0.0067$, thirty times smaller than $\\frac{1}{5}$. The bound is the worst case, reached only by the two-point distribution in the last row. Sharper bounds need more information, as set out in [types of probability inequalities](!/probability/inequalities#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers why inequalities matter, what they depend on, their types, the featured inequalities and how they are related, how they are used, and how they compare with exact distributions.`,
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
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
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
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-u_3_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_3_0 }} />,
          `The inequalities are grouped by which of these inputs they use.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-inequalities-types-probability-inequalities-matrix'}
            id="inequalities-types-probability-inequalities-matrix"
            title="Types of Probability Inequalities"
            source="/probability/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-u_5_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_1 }} />,
          `How the featured inequalities relate is set out next.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-iqCompare'} dangerouslySetInnerHTML={{ __html: demoUnits.iqCompare }} />,
          `Neither bound uses the exponential shape; only the true curve does.`,
          `@academic[punchline:Each added assumption rules out distributions, so the worst case a bound must cover can only get smaller.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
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
          <DiagramFrame
            key={'feature-matrix-inequalities-featured-inequalities-at-glance-matrix'}
            id="inequalities-featured-inequalities-at-glance-matrix"
            title="Featured Inequalities at a Glance"
            source="/probability/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'obj16-mistakes'}
            id="probability-inequality-pitfalls"
            title="Common pitfalls with probability inequalities"
            source="/probability/inequalities"
            after={sectionsContent.obj16.after}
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
        title:`Probability Inequalities FAQ`,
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
    //     id:'10',
    //     title:sectionsContent.obj10.title,
    //     link:sectionsContent.obj10.link,
    //     content:[
    //       sectionsContent.obj10.content,
    //     ]
    // },
    // {
    //     id:'11',
    //     title:sectionsContent.obj11.title,
    //     link:sectionsContent.obj11.link,
    //     content:[
    //       sectionsContent.obj11.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Inequalities</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   />
   <LessonLinks url="/probability/inequalities" />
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