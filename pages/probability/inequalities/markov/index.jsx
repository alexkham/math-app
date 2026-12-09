


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     "Markov inequality",
//     "Markov's inequality",
//     "P(X ≥ a) ≤ E[X]/a",
//     "tail probability bound",
//     "non-negative random variable",
//     "expectation inequality",
//     "distribution-free inequality",
//     "baseline probability bound",
//     "expectation-based bound",
//     "Markov vs Chebyshev",
//     "tail bound",
//     "probability upper bound",
//     "minimal assumptions inequality",
//     "Markov inequality probability"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is Markov's inequality?",
//       answer: "Markov's inequality states that for a non-negative random variable X with finite expected value E[X], the probability that X exceeds any threshold a > 0 is at most E[X]/a. Formally: P(X ≥ a) ≤ E[X]/a. It bounds tail probabilities using only the expected value, without assumptions about distribution shape."
//     },
//     obj2: {
//       question: "What conditions does Markov's inequality require?",
//       answer: "Markov's inequality requires only two minimal conditions: the random variable must be non-negative, and its expected value must exist and be finite. No assumptions about symmetry, boundedness, continuity, or distribution shape are needed. It applies equally to discrete and continuous random variables."
//     },
//     obj3: {
//       question: "What does Markov's inequality say in simple terms?",
//       answer: "Markov's inequality says that a non-negative random variable cannot take large values too frequently if its average size is small. If the expected value is limited, the probability of observing values far above that average must also be limited. The larger the threshold chosen, the smaller the guaranteed upper bound on exceeding it."
//     },
//     obj4: {
//       question: "How does Markov's inequality relate to Chebyshev's inequality?",
//       answer: "Markov's inequality is the most basic probability bound, using only non-negativity and expectation. Chebyshev's inequality is a direct refinement that applies Markov's inequality to squared deviations and uses variance to obtain tighter bounds. Chebyshev strengthens Markov by incorporating additional information while remaining distribution-free."
//     },
//     obj5: {
//       question: "What are the limitations of Markov's inequality?",
//       answer: "Markov's inequality often provides very loose bounds because it uses only the expected value and ignores how values are distributed around that average. The bound may be far larger than the true probability, especially for light-tailed or concentrated distributions. It's also uninformative when the threshold is close to the expected value, as the bound may approach or exceed 1."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Markov's Inequality",
//       "description": "Learn Markov's inequality: bounding tail probabilities with minimal assumptions. Understand P(X ≥ a) ≤ E[X]/a, non-negativity requirement, distribution-free bounds, and relationship to Chebyshev's inequality.",
//       "url": "https://www.learnmathclass.com/probability/inequalities/markov",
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
//         "name": "Markov's Inequality"
//       },
//       "teaches": [
//         "Conditions: non-negative random variable with finite expectation",
//         "Statement: P(X ≥ a) ≤ E[X]/a for any a > 0",
//         "Interpretation: limited expectation constrains tail probabilities",
//         "Why the bound is general: uses minimal information",
//         "Typical use cases: quick bounds, theoretical arguments, baseline results",
//         "Relationship to Chebyshev's inequality and other bounds",
//         "Limitations: often loose, ignores distribution structure",
//         "Why Markov matters: simplest connection between expectation and probability"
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
//         },
//         {
//           "@type": "ListItem",
//           "position": 4,
//           "name": "Markov's Inequality",
//           "item": "https://www.learnmathclass.com/probability/inequalities/markov"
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
// - [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the only quantity needed in Markov's bound
// - [Random Variable](!/probability/definitions#random_variable) — must be non-negative`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },
 

//     obj1:{
//       title:`What Markov's Inequality Applies To`,
//       content:`
// Markov's inequality applies to random variables that satisfy very minimal conditions.

// Specifically:
// • the random variable must be **non-negative**
// • its **expected value must exist and be finite**
// • no assumptions are made about the shape of the distribution

// There is no requirement of symmetry, boundedness, or continuity.  
// The inequality holds equally for discrete and continuous random variables, as long as non-negativity is satisfied.

// These minimal assumptions explain both the strength and the weakness of the result: it applies very broadly, but the bound it provides is often coarse.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Statement of Markov's Inequality`,
//       content:`
// Let $X$ be a non-negative random variable with finite expected value $\mathbb{E}[X]$.

// For any real number $a > 0$, Markov's inequality states:

// $\[\\mathbb{P}(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}.\]$

// This inequality provides an upper bound on the probability that $X$ exceeds a given threshold, expressed solely in terms of its expectation.

// No additional assumptions on the distribution of $X$ are required.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`What the Inequality Is Saying`,
//       content:`
// Markov's inequality states that a non-negative random variable cannot take large values too frequently if its average size is small.

// If the expected value of a quantity is limited, then the probability of observing values far above that average must also be limited. The larger the threshold chosen, the smaller the guaranteed upper bound on the probability of exceeding it.

// The inequality does not attempt to predict how likely large values actually are.  
// It only guarantees that they cannot occur more often than the bound allows.

// For this reason, Markov's inequality should be read as a **constraint**, not an approximation.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Why the Bound Is So General`,
//       content:`
// Markov's inequality is extremely general because it relies on almost no information.

// It uses only two facts:
// • the random variable cannot take negative values
// • its expected value exists

// Nothing else about the distribution matters. The inequality does not depend on symmetry, spread, shape, or tail behavior. As a result, it applies equally to very different random mechanisms.

// This generality comes at a cost.  
// Because the inequality ignores most of the structure of the distribution, the bound it produces is often far from tight.

// Markov's inequality is therefore best understood as a **baseline bound**: it sets a limit that cannot be violated, but it rarely captures the true probability accurately.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Typical Use Cases`,
//       content:`
// Markov's inequality is most often used when only minimal information about a random variable is available.

// Common situations include:
// • obtaining a quick upper bound on a tail probability
// • reasoning about extreme outcomes without knowing a distribution
// • providing a first step in theoretical arguments or proofs
// • serving as a baseline before applying stronger inequalities

// In practice, Markov's inequality is rarely the final result.  
// It is used to establish a guaranteed bound that can later be improved by introducing additional assumptions or information.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Relationship to Other Inequalities`,
//       content:`
// Markov's inequality is the most basic member of a larger family of probability bounds.

// It relies only on non-negativity and expectation, which makes it broadly applicable but weak. Other inequalities strengthen this bound by incorporating additional information about the random variable.

// A direct refinement is **Chebyshev's inequality**, which applies Markov's inequality to squared deviations and uses variance to obtain a tighter bound. Further inequalities introduce higher moments or independence assumptions to sharpen the result even more.

// In this sense, Markov's inequality serves as a starting point.  
// Many stronger probability inequalities can be viewed as extensions or refinements built on its underlying idea.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Limitations of Markov's Inequality`,
//       content:`
// Although Markov's inequality always holds under its assumptions, the bounds it provides are often very loose.

// Because it uses only the expected value, the inequality ignores how values are distributed around that average. As a result, the bound may be far larger than the true probability, especially when the random variable has light tails or is tightly concentrated.

// Markov's inequality is also uninformative when the threshold is close to the expected value, since the bound may approach or exceed 1. In such cases, it provides little practical insight.

// For these reasons, Markov's inequality is best viewed as a guarantee of what **cannot** happen too often, rather than a precise estimate of what **does** happen.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Why Markov's Inequality Matters`,
//       content:`
// Markov's inequality is the simplest non-trivial result that connects expectation to probability.

// It shows that meaningful probabilistic statements can be made even when almost no information about a random variable is available. This idea lies at the core of many arguments in probability theory: before refining estimates, one must first establish absolute limits.

// Because of its minimal assumptions, Markov's inequality appears repeatedly as a foundational tool. More advanced inequalities refine it, but none bypass the basic logic it introduces.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`Summary`,
//       content:`
// Markov's inequality provides an upper bound on the probability that a non-negative random variable exceeds a given level.

// It requires only the existence of an expected value and makes no assumptions about distribution shape. The resulting bound is universal but often loose.

// For this reason, Markov's inequality is best understood as a baseline result: simple, reliable, and foundational, but rarely the final word in probabilistic analysis.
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
//     title: "Markov's Inequality",
//     content: `
// In many situations, very little is known about a random variable beyond its average size.

// Even without knowing the distribution, it is often possible to rule out extreme behavior. Markov's inequality does exactly this: it places an upper bound on the probability that a non-negative random variable exceeds a given level, using only its expected value.

// The result is deliberately simple and broadly applicable. It trades precision for generality, providing a guaranteed bound under minimal assumptions.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Markov's Inequality: Expectation-Based Probability Bounds | Learn Math Class",
//         description: "Learn Markov's inequality: bounding tail probabilities with minimal assumptions. Understand P(X ≥ a) ≤ E[X]/a, non-negativity requirement, distribution-free bounds, and relationship to Chebyshev's inequality.",
//         keywords: keyWords.join(", "),
//         url: "/probability/inequalities/markov",
//         name: "Markov's Inequality"
//       }
//     }
//   }
// }

// export default function MarkovInequalityPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Markov Inequality</h1>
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



// tables-optimized: v4 | 2026-05-23 | 1 table (obj10 summary capstone)


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import markovDiagrams from '@/app/components/probability/inequalities/markovDiagrams'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probLimitsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-inequalities-limits'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><polygon points="37.3,56 37.3,51.1 38.1,51.5 39.0,51.8 39.9,52.0 40.8,52.3 41.6,52.6 42.5,52.8 43.4,53.0 44.2,53.2 45.1,53.4 46.0,53.6 46.8,53.7 47.7,53.9 48.6,54.0 49.4,54.2 50.3,54.3 51.2,54.4 52.0,54.5 52.9,54.6 53.8,54.7 54.6,54.8 55.5,54.9 56.4,55.0 57.2,55.0 58.1,55.1 59.0,55.2 59.8,55.2 60.7,55.3 61.6,55.3 62.5,55.4 63.3,55.4 64.2,55.4 65.1,55.5 65.9,55.5 66.8,55.5 67.7,55.6 68.5,55.6 69.4,55.6 70.3,55.7 71.1,55.7 72.0,55.7 72.0,56" fill="#FAC775" fill-opacity="0.7"/><path d="M10.0 12.0 L10.8 14.7 L11.6 17.2 L12.3 19.5 L13.1 21.7 L13.9 23.8 L14.6 25.8 L15.4 27.6 L16.2 29.3 L17.0 30.9 L17.8 32.4 L18.5 33.9 L19.3 35.2 L20.1 36.5 L20.9 37.7 L21.6 38.8 L22.4 39.8 L23.2 40.8 L24.0 41.7 L24.7 42.6 L25.5 43.4 L26.3 44.2 L27.1 44.9 L27.8 45.5 L28.6 46.2 L29.4 46.8 L30.2 47.3 L30.9 47.9 L31.7 48.4 L32.5 48.8 L33.2 49.3 L34.0 49.7 L34.8 50.0 L35.6 50.4 L36.3 50.7 L37.1 51.1 L37.9 51.4 L38.7 51.6 L39.5 51.9 L40.2 52.2 L41.0 52.4 L41.8 52.6 L42.6 52.8 L43.3 53.0 L44.1 53.2 L44.9 53.4 L45.6 53.5 L46.4 53.7 L47.2 53.8 L48.0 53.9 L48.8 54.1 L49.5 54.2 L50.3 54.3 L51.1 54.4 L51.9 54.5 L52.6 54.6 L53.4 54.7 L54.2 54.8 L54.9 54.8 L55.7 54.9 L56.5 55.0 L57.3 55.0 L58.1 55.1 L58.8 55.1 L59.6 55.2 L60.4 55.2 L61.1 55.3 L61.9 55.3 L62.7 55.4 L63.5 55.4 L64.2 55.4 L65.0 55.5 L65.8 55.5 L66.6 55.5 L67.3 55.6 L68.1 55.6 L68.9 55.6 L69.7 55.6 L70.4 55.7 L71.2 55.7 L72.0 55.7" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="37.28" y1="12" x2="37.28" y2="56" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="37.28" y="64" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">a</text><text x="40" y="74" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">P(X &#8805; a) &#8804; E[X]/a</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Markov's Inequality at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Note / example","type":"text"}],"items":[{"id":"r1","name":"Applies to","values":{"c1":"non-negative random variables with finite expectation","c2":"no symmetry, boundedness, or continuity assumed"}},{"id":"r2","name":"Information used","values":{"c1":"[E[X]](!/probability/expected-value) only","c2":"no variance, no higher moments, no distribution shape"}},{"id":"r3","name":"Statement","values":{"c1":"P(X ≥ a) ≤ E[X] / a, for any a > 0","c2":"the bound depends only on E[X] and the threshold a"}},{"id":"r4","name":"What it bounds","values":{"c1":"upper tail of a non-negative variable","c2":"one-sided: bounds only the upper tail P(X ≥ a) (by complement, P(X < a) ≥ 1 − E[X]/a)"}},{"id":"r5","name":"Plain reading","values":{"c1":"large values cannot occur too frequently if the average is small","c2":"a constraint, not an approximation"}},{"id":"r6","name":"Typical role","values":{"c1":"quick baseline bound, first step in proofs","c2":"rarely the final result; refined by stronger inequalities"}},{"id":"r7","name":"Tightness","values":{"c1":"very broad; usually loose","c2":"ignores how mass is distributed around the mean"}},{"id":"r8","name":"When it breaks down","values":{"c1":"threshold a near E[X] makes the bound ≥ 1 and useless","c2":"also loose for light-tailed or tightly concentrated X"}},{"id":"r9","name":"Natural refinement","values":{"c1":"apply Markov to (X − μ)² and use [Var(X)](!/probability/variance)","c2":"this gives Chebyshev's inequality"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Bound a probability with Markov's inequality", href: "/probability/random-variables/methods/markov-inequality", desc: "For a nonnegative variable, bound the upper tail by the mean: $P(X \\geq a) \\leq E[X]/a$.", level: "composite", here: "#5" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite" },
      { skill: "Approximate a probability with the central limit theorem", href: "/probability/random-variables/methods/clt-approximation", desc: "Scale the mean and SD to the sum or the average of $n$ terms, standardize, and read $\\Phi(z)$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/inequalities/markov')

  const keyWords = [
    "Markov inequality",
    "Markov's inequality",
    "P(X ≥ a) ≤ E[X]/a",
    "tail probability bound",
    "non-negative random variable",
    "expectation inequality",
    "distribution-free inequality",
    "baseline probability bound",
    "expectation-based bound",
    "Markov vs Chebyshev",
    "tail bound",
    "probability upper bound",
    "minimal assumptions inequality",
    "Markov inequality probability"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj10 — summary capstone: Markov's Inequality at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Applies to</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-negative random variables with finite expectation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no symmetry, boundedness, or continuity assumed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Information used</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/expected-value" style="${linkStyle}">E[X]</a> only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no variance, no higher moments, no distribution shape</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Statement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X ≥ a) ≤ E[X] / a, for any a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the bound depends only on E[X] and the threshold a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it bounds</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upper tail of a non-negative variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one-sided: bounds only the upper tail P(X ≥ a) (by complement, P(X &lt; a) ≥ 1 − E[X]/a)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Plain reading</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">large values cannot occur too frequently if the average is small</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a constraint, not an approximation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Typical role</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quick baseline bound, first step in proofs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rarely the final result; refined by stronger inequalities</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Tightness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">very broad; usually loose</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ignores how mass is distributed around the mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When it breaks down</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">threshold a near E[X] makes the bound ≥ 1 and useless</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also loose for light-tailed or tightly concentrated X</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Natural refinement</td>
      <td style="padding: 12px 15px; color: #34495e;">apply Markov to (X − μ)² and use <a href="/probability/variance" style="${linkStyle}">Var(X)</a></td>
      <td style="padding: 12px 15px; color: #34495e;">this gives Chebyshev&apos;s inequality</td>
    </tr>
  </tbody>
</table>
`


  // FAQ pass: the statement, the conditions, the plain-words reading and the
  // limitations each name their own h2. The Chebyshev comparison goes to the
  // inequalities hub, which owns it — it spans both child pages. Replaced
  // with the notation section's traps and the concrete version of the
  // "loose bound" problem the hub states in general terms.
  // FAQ pass 2026-10-31: kept all four. Added that the bound cannot be
  // improved (fact box under "Limitations") and the existence proof from an
  // expected count (fact box and paragraph under "Typical Use Cases").
  const faqQuestions = {
    obj1: {
      question: "What is the 1/k form of Markov's inequality?",
      answer: "Substitute a = k·E[X] and the bound becomes dimensionless: P(X ≥ k·E[X]) ≤ 1/k. In words, no more than a fifth of the mass can sit at five times the average, no more than a tenth at ten times, and so on — for any non-negative variable, whatever its distribution. This is the form worth remembering.",
      sectionId: "notation"
    },
    obj2: {
      question: "Does Markov's inequality estimate the probability?",
      answer: "No — it is a ceiling, not a prediction. The ≤ is a guarantee that the true probability sits at or below E[X]/a, and it may sit far below. Reading ≤ as ≈ turns a worst-case constraint into an estimate, which is the single most common misuse of the inequality.",
      sectionId: "3"
    },
    obj3: {
      question: "When does Markov's inequality tell you nothing?",
      answer: "Whenever the threshold is at or below the mean. If a ≤ E[X], then E[X]/a ≥ 1, and the bound says the probability is at most something ≥ 1 — true, but no news, since every probability already satisfies it. The inequality only becomes informative once the threshold sits meaningfully above the average.",
      sectionId: "7"
    },
    obj4: {
      question: "Does it matter whether Markov's inequality uses ≥ or >?",
      answer: "Only for discrete variables. The two spellings differ by the atom P(X = a) sitting exactly at the threshold, which is zero for a continuous variable and can be substantial for a discrete one. Markov is normally stated with ≥, so the boundary value is included; switching to > gives a smaller left side and the bound still holds.",
      sectionId: "notation"
    },
    obj5: {
      question: "If Markov's bound is so loose, can it be improved?",
      answer: "Not without more information than the mean. For any mean $m$ and threshold $a \\ge m$, the variable equal to $a$ with probability $\\frac{m}{a}$ and to $0$ otherwise has mean $m$ and $P(X \\ge a) = \\frac{m}{a}$ exactly. The waiting-time example is this case: $0$ minutes three quarters of the time and $20$ minutes otherwise gives mean $5$ and a tail of exactly $\\frac{1}{4}$.",
      sectionId: "7"
    },
    obj6: {
      question: "How is Markov's inequality used to prove that something exists?",
      answer: "Through a count. If $N$ counts objects of some kind, then $N \\ge 0$, and the threshold $a = 1$ gives $P(N \\ge 1) \\le E[N]$. When the expected count is below $1$, there is a positive chance of none, so an outcome with none exists. Erdős's 1947 argument works this way: coin-toss colourings of the links among $1024$ points expect about $7 \\times 10^{-16}$ single-coloured $20$-point groups, so some colouring has none.",
      sectionId: "5"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Markov's Inequality",
      "description": "Learn Markov's inequality: bounding tail probabilities with minimal assumptions. Understand P(X ≥ a) ≤ E[X]/a, non-negativity requirement, distribution-free bounds, and relationship to Chebyshev's inequality.",
      "url": "https://www.learnmathclass.com/probability/inequalities/markov",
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
        "name": "Markov's Inequality"
      },
      "teaches": [
        "Conditions: non-negative random variable with finite expectation",
        "Statement: P(X ≥ a) ≤ E[X]/a for any a > 0",
        "Interpretation: limited expectation constrains tail probabilities",
        "Why the bound is general: uses minimal information",
        "Typical use cases: quick bounds, theoretical arguments, baseline results",
        "Relationship to Chebyshev's inequality and other bounds",
        "Limitations: often loose, ignores distribution structure",
        "Why Markov matters: simplest connection between expectation and probability"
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
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Markov's Inequality",
          "item": "https://www.learnmathclass.com/probability/inequalities/markov"
        }
      ]
    }
  }

  // Concept introduction (section 2, "Statement of Markov's Inequality") —
  // template H, open question. Running instance: waiting times with mean
  // 5 minutes; P(wait >= 20) <= 5/20 = 1/4, reached by waits of 0 (3/4) or
  // 20 (1/4). Old obj2 text is kept in sectionsContent.obj2, unused; its
  // formula box, pitfall aside, four passages and the u_2_0 demo frame with
  // its line are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciWaitTable = ciTableOpen(['waiting times (mean 5 min)', 'chance of waiting 20 min or more']) +
    ciRow(['always exactly 5 min', '0']) +
    ciRow(['0 min or 10 min, half the time each', '0'], { shade: true }) +
    ciRow(['0 min (3/4 of the time) or 20 min (1/4)', '1/4 — as high as it can go'], { last: true, color: '#2563EB', cols: [1] }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the only quantity needed in Markov's bound
- [Random Variable](!/probability/definitions#random_variable) — must be non-negative`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
 

    obj1:{
      title:`What Markov's Inequality Applies To`,
      content:`
Markov's inequality applies to random variables that satisfy very minimal conditions.

Specifically:
• the random variable must be **non-negative**
• its **expected value must exist and be finite**
• no assumptions are made about the shape of the distribution

There is no requirement of symmetry, boundedness, or continuity.  
The inequality holds equally for discrete and continuous random variables, as long as non-negativity is satisfied.

These minimal assumptions explain both the strength and the weakness of the result: it applies very broadly, but the bound it provides is often coarse.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Statement of Markov's Inequality`,
      content:`
Let $X$ be a non-negative random variable with finite expected value $\\mathbb{E}[X]$.

For any real number $a > 0$, Markov's inequality states:

@academic[formula_callout:Statement of Markov's Inequality
$$\\mathbb{P}(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$$]@

@academic[pitfall,aside:true,width:35%:Applying it to a variable that can be negative
For $X$ equal to $-10$ or $10$ with probability $\\frac{1}{2}$ each, the bound gives $\\mathbb{P}(X \\ge 5) \\le \\frac{0}{5} = 0$, yet the true probability is $\\frac{1}{2}$. Negative values pull the mean down without shrinking the tail; the bound holds only for $X \\ge 0$.
[Read more](!#pitfall-applying-it-to-a-variable-that-can-be-negative)]@

This inequality provides an upper bound on the probability that $X$ exceeds a given threshold, expressed solely in terms of its expectation.

No additional assumptions on the distribution of $X$ are required.
`,
      before:``,
      after:``,
      link:'',

    },

    notation:{
      title:`Markov's Inequality Notation`,
      lead:`This page is the first in the inequalities family to write its marks down, so the shared grammar starts here: the tail event, the bound chain that reads as a guarantee, and the normalized threshold that hands the story on to Chebyshev. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$X$ and the event-building braces come from [random variable notation](!/probability/random-variables#notation); $E[X]$ from [expected value notation](!/probability/expected-value#notation); the blackboard register $\\mathbb{P}$, $\\mathbb{E}$ from [distribution notation](!/probability/distributions#notation).`,
      entries:[
        {
          id:'tail-event',
          tex:`$P(X \\ge a)$`,
          read:`the probability that X reaches the threshold a — a tail probability`,
          means:`The event "at least $a$" wrapped in $P(\\cdot)$: everything from the threshold rightward, which is why it is called the **right tail**. The mirror $P(X \\le a)$ is the left tail — and accumulated left tails are exactly what [CDF notation](!/probability/cdf#notation) packages as $F(a)$, making the right tail $1 - F(a)$ wherever no atom sits at the boundary.`,
          cases:`$\\ge$ versus $>$ matters only where probability concentrates at the threshold itself: for continuous variables the two spellings agree, for discrete ones they differ by the atom $P(X = a)$ — the same boundary bookkeeping the [CDF's chosen ≤](!/probability/cdf#notation) settles on the left side.`,
          confusedWith:`A value of $X$. $P(X \\ge a)$ is a number about the variable, not a region of outcomes or a truncated variable — bounding it says nothing about which particular large values occur, only about their collective weight.`,
        },
        {
          id:'bound-chain',
          tex:`$\\mathbb{P}(X \\ge a) \\le \\dfrac{\\mathbb{E}[X]}{a}$`,
          read:`the tail probability never exceeds the mean over the threshold`,
          means:`A probability on the left, a distribution-free recipe on the right, and $\\le$ standing between them as a **guarantee**, not an estimate — the reading **What the Inequality Is Saying** below insists on. The bound is a ceiling: the truth can sit far beneath it.`,
          cases:`The claim is quantified over every threshold — "for any $a > 0$" — one inequality per choice of $a$, all true at once; when the right side exceeds $1$ the statement stays true and says nothing, which is the notation's way of admitting the threshold was too small for the information used.`,
          confusedWith:`An approximation. Reading $\\le$ as $\\approx$ converts a worst-case ceiling into a prediction — the single most common misuse of the mark, and the reason the page calls the inequality a **constraint**.`,
        },
        {
          id:'normalized-threshold',
          tex:`$\\mathbb{P}(X \\ge k\\,\\mathbb{E}[X]) \\le \\dfrac{1}{k}$`,
          read:`at least k times the mean happens with probability at most one over k`,
          means:`The same inequality with the threshold rewritten in units of the mean: substituting $a = k\\,\\mathbb{E}[X]$ makes the bound dimensionless — no more than a fifth of the mass can sit at five times the average, whatever the distribution.`,
          cases:`This units-of-the-mean spelling is the bridge to [Chebyshev's inequality](!/probability/inequalities/chebyshev), which measures its threshold in units of the standard deviation instead — $k\\sigma$ rather than $k\\,\\mathbb{E}[X]$ — trading wider assumptions for a squared improvement in the bound.`,
          confusedWith:`A count. $k$ is a scale factor on the mean, not a number of events or trials — the same letter that counts successes elsewhere here stretches a threshold, and only the position next to $\\mathbb{E}[X]$ signals which job it holds.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability/inequalities`,
      parentLabel:`Probability Inequalities`,
      before:``,
      after:``,
      link:'',

    },

    obj3:{
  
      title:`What the Inequality Is Saying`,
      content:`
If the expected value of a quantity is limited, then the probability of observing values far above that average must also be limited. The larger the threshold chosen, the smaller the guaranteed upper bound on the probability of exceeding it.

The inequality does not attempt to predict how likely large values actually are.  
It only guarantees that they cannot occur more often than the bound allows.

For this reason, Markov's inequality should be read as a **constraint**, not an approximation.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Why the Bound Is So General`,
      content:`
Markov's inequality is extremely general because it relies on almost no information.

It uses only two facts:
• the random variable cannot take negative values
• its expected value exists

Nothing else about the distribution matters. The inequality does not depend on symmetry, spread, shape, or tail behavior. As a result, it applies equally to very different random mechanisms.

This generality comes at a cost.  
Because the inequality ignores most of the structure of the distribution, the bound it produces is often far from tight.

Markov's inequality is therefore best understood as a **baseline bound**: it sets a limit that cannot be violated, but it rarely captures the true probability accurately.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Typical Use Cases`,
      content:`
Markov's inequality is most often used when only minimal information about a random variable is available.

Common situations include:
• obtaining a quick upper bound on a tail probability
• reasoning about extreme outcomes without knowing a distribution
• providing a first step in theoretical arguments or proofs
• serving as a baseline before applying stronger inequalities


A common first step in proofs applies Markov's inequality to a count. If $N$ counts how many objects of some kind occur, then $N$ is never negative, and the threshold $a = 1$ gives $\\mathbb{P}(N \\ge 1) \\le \\mathbb{E}[N]$. When the expected count is below $1$, the chance of at least one such object is below $1$ as well, so with positive probability there is none.

In practice, Markov's inequality is rarely the final result.  
It is used to establish a guaranteed bound that can later be improved by introducing additional assumptions or information.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Relationship to Other Inequalities`,
      content:`
Markov's inequality is the most basic member of a larger family of probability bounds.

It relies only on non-negativity and expectation, which makes it broadly applicable but weak. Other inequalities strengthen this bound by incorporating additional information about the random variable.

A direct refinement is **Chebyshev's inequality**, which applies Markov's inequality to squared deviations and uses variance to obtain a tighter bound. Further inequalities introduce higher moments or independence assumptions to sharpen the result even more.

@academic[pitfall,aside:true,width:35%:Leaving the threshold unsquared
Applying Markov to $(X - \\mu)^2$ with threshold $\\varepsilon$ gives $\\frac{\\sigma^2}{\\varepsilon}$, which is $\\frac{4}{3}$ for $\\sigma^2 = 4$ and $\\varepsilon = 3$. The event $|X - \\mu| \\ge \\varepsilon$ is $(X - \\mu)^2 \\ge \\varepsilon^2$, so the bound is $\\frac{\\sigma^2}{\\varepsilon^2} = \\frac{4}{9}$.
[Read more](!#pitfall-leaving-the-threshold-unsquared)]@

The squared deviation $(X - \\mu)^2$ is never negative, so Markov's inequality applies to it directly, with $\\mathbb{E}[(X - \\mu)^2] = \\sigma^2$ in the place of the mean. The event of interest, a deviation of at least $\\varepsilon$ from the mean, is first rewritten as an event about the squared deviation, and the bound is then read off for that event.

In this sense, Markov's inequality serves as a starting point.  
Many stronger probability inequalities can be viewed as extensions or refinements built on its underlying idea.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Limitations of Markov's Inequality`,
      content:`
Although Markov's inequality always holds under its assumptions, the bounds it provides are often very loose.


Because it uses only the expected value, the inequality ignores how values are distributed around that average. As a result, the bound may be far larger than the true probability, especially when the random variable has light tails or is tightly concentrated.

Markov's inequality is also uninformative when the threshold is close to the expected value, since the bound may approach or exceed 1. In such cases, it provides little practical insight.

For these reasons, Markov's inequality is best viewed as a guarantee of what **cannot** happen too often, rather than a precise estimate of what **does** happen.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Why Markov's Inequality Matters`,
      content:`
Markov's inequality is the simplest non-trivial result that connects expectation to probability.

It shows that meaningful probabilistic statements can be made even when almost no information about a random variable is available. This idea lies at the core of many arguments in probability theory: before refining estimates, one must first establish absolute limits.

Because of its minimal assumptions, Markov's inequality appears repeatedly as a foundational tool. More advanced inequalities refine it, but none bypass the basic logic it introduces.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Summary`,
      content:`
Markov's inequality provides an upper bound on the probability that a non-negative random variable exceeds a given level.

It requires only the existence of an expected value and makes no assumptions about distribution shape. The resulting bound is universal but often loose.

For this reason, Markov's inequality is best understood as a baseline result: simple, reliable, and foundational, but rarely the final word in probabilistic analysis.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Markov's Inequality at a Glance`,
      content:`The table below collects the anatomy of Markov&apos;s inequality — what it applies to, the single piece of information it consumes, the bound it produces, how to read it, the role it usually plays, and the situations where it stops being informative — into a single reference card.`,
      before:``,
      after:``,
      link:'',
  
    },
    pitfalls:{
      title:`Common Pitfalls`,
      content:`Three mistakes account for most wrong uses of Markov's inequality. Two of them are marked where they happen in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip uses Markov's inequality outside its terms. The variable must never be negative, the result caps the probability rather than giving it, and applied to $(X - \\mu)^2$ the threshold becomes $\\varepsilon^2$. Asking whether $X$ can be below $0$, writing $\\le$ in the answer, or checking that the bound does not change with the units, catches each slip.`,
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
  
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Markov's Inequality",
    content: `
In many situations, very little is known about a random variable beyond its average size.

Even without knowing the distribution, it is often possible to rule out extreme behavior. Markov's inequality does exactly this: it places an upper bound on the probability that a non-negative random variable exceeds a given level, using only its expected value.

The result is deliberately simple and broadly applicable. It trades precision for generality, providing a guaranteed bound under minimal assumptions.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpMarkovCurve = { kind: 'pieces', svgTitle: 'Markov bound 2/a for a non-negative X with mean 2, against the true tail of an exponential with mean 2', xRange: [0, 10], yRange: [0, 1.05], xStep: 2, yStep: 0.25, xLetter: 'a', yLetter: 'P(X ≥ a)',
    pieces: [
      { fn: (a) => 2 / a, from: 2, to: 10, ends: ['closed', null], color: 'g', label: { text: 'Markov 2/a', x: 4, y: 0.5, pos: 'ne' } },
      { fn: (a) => Math.exp(-a / 2), from: 0, to: 10, ends: [null, null], color: 'f', label: { text: 'exponential, mean 2', x: 2.6, y: Math.exp(-1.3), pos: 'ne' } }],
    notes: [{ x: 5.2, y: 0.95, text: 'any X ≥ 0 with E[X] = 2', pos: 'e' }, { x: 5.2, y: 0.87, text: 'a = 6: bound 0.33, true 0.05', pos: 'e', color: 'g' }, { x: 5.2, y: 0.79, text: 'a ≤ 2: bound ≥ 1 says nothing', pos: 'e' }],
    caption: 'Larger thresholds, smaller bounds, never below the truth' };
  const conceptIntroFigures = {
    waitTable: ciWaitTable,
  };

  const demoUnits = {
    u_2_0: demoUnitFrame({
      svg: markovDiagrams['markov-exponential'],
      caption: 'Markov bound for an exponential variable, mean 10, threshold 15',
      text: 'The bound is the mean over the threshold, 10 over 15, and the shaded tail is the true probability of exceeding 15, which for the exponential family is e to the minus 1.5, about 0.22. The inequality holds for any non-negative variable with that mean, whatever its shape. Slide the threshold and watch bound and tail move on the',
      href: '/probability/visual-tools/inequalities/markov',
      linkText: 'Markov inequality visualizer',
    }),
    u_7_1: demoUnitFrame({
      svg: markovDiagrams['bound-exceeds-one'],
      caption: 'A threshold below the mean: the bound exceeds 1 and says nothing',
      text: 'When the threshold is smaller than the mean the ratio is larger than 1, and a probability bound above 1 carries no information. Even for thresholds above the mean the bound is usually far from the truth because it ignores everything except the expected value. Move the threshold across the mean and watch the bound become useless on the',
      href: '/probability/visual-tools/inequalities/markov',
      linkText: 'Markov inequality visualizer',
    }),
    markovCurve: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMarkovCurve),
      caption: 'The bound across all thresholds',
      text: 'For any non-negative X with E[X] = 2, Markov gives P(X &#8805; a) &#8804; 2/a. The navy curve is that bound for every threshold a; the blue curve is the true tail of one such variable, an exponential with mean 2. The bound shrinks as a grows and is never below the truth, but at a = 6 it allows 0.33 where the exponential has only 0.05. For a &#8804; 2 the bound is 1 or more and tells nothing.',
    }),
  };

  const markovFamilyLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'A family of bounds',
    preface: 'Markov\'s inequality is the most basic member of a larger family of probability bounds. Each level up uses more information about the random variable and gets a tighter bound.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Markov is the starting point',
    conclusion: 'Many stronger probability inequalities are extensions or refinements built on its idea. Chebyshev is Markov applied to squared deviations.',
    axis: { top: 'tightest', label: 'strength of the bound', bottom: 'weakest' },
    levels: [
      { id: 'higher', name: 'Further inequalities', sub: 'higher moments or independence: sharper still' },
      { id: 'chebyshev', name: '[Chebyshev](!/probability/inequalities/chebyshev)', sub: 'adds the variance: tighter' },
      { id: 'markov', name: 'Markov', sub: 'expectation only: broad but weak' },
    ],
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'applying-it-to-a-variable-that-can-be-negative', name: `Applying it to a variable that can be negative`, errorAt: 1,
        what: `The formula is applied to a variable that takes negative values, because the statement looks as if it needed only a mean and a threshold.`,
        wrong: [`Let $X$ be $-10$ or $10$, each with probability $\\frac{1}{2}$.`, `Then $\\mathbb{E}[X] = 0$ and
$$\\mathbb{P}(X \\ge 5) \\le \\frac{0}{5} = 0$$`],
        right: [`Let $X$ be $-10$ or $10$, each with probability $\\frac{1}{2}$.`, `The true probability is $\\mathbb{P}(X \\ge 5) = \\mathbb{P}(X = 10) = \\frac{1}{2}$, so the "bound" is false. Markov needs $X \\ge 0$. Shifting to $Y = X + 10$, which is never negative and has $\\mathbb{E}[Y] = 10$, gives a valid bound:
$$\\mathbb{P}(X \\ge 5) = \\mathbb{P}(Y \\ge 15) \\le \\frac{10}{15} = \\frac{2}{3}$$`, `And indeed $\\frac{1}{2} \\le \\frac{2}{3}$.`],
        why: `Non-negativity is stated once, among the conditions, and does not appear in the formula itself.`,
        check: `Before using the bound, ask whether $X$ can ever be below $0$. A mean of $0$ or below with a positive tail probability is a sure sign the condition was broken.` },
      { id: 'reading-the-bound-as-the-probability', name: `Reading the bound as the probability`, errorAt: 0,
        what: `The number $\\frac{\\mathbb{E}[X]}{a}$ is reported as the chance that $X$ reaches $a$, as if Markov computed the probability rather than capped it.`,
        wrong: [`For an exponential variable with mean $10$ and the threshold $15$,
$$\\mathbb{P}(X \\ge 15) \\approx \\frac{10}{15} \\approx 0.67$$`],
        right: [`Markov only says $\\mathbb{P}(X \\ge 15) \\le \\frac{2}{3}$. For this exponential variable the true value is
$$\\mathbb{P}(X \\ge 15) = e^{-1.5} \\approx 0.22$$`, `About a third of the bound.`],
        why: `The bound is the only number the calculation produces, and with nothing else to compare it with it gets read as the answer.`,
        check: `Write $\\le$ in the answer, never $=$ or $\\approx$. If the distribution is known, compute the true tail and compare; it should come out at or below the bound, often far below.` },
      { id: 'leaving-the-threshold-unsquared', name: `Leaving the threshold unsquared`, errorAt: 1,
        what: `Markov is applied to the squared deviation $(X - \\mu)^2$ to bound $\\mathbb{P}(|X - \\mu| \\ge \\varepsilon)$, but the threshold is left as $\\varepsilon$ instead of being squared along with the deviation.`,
        wrong: [`For $\\sigma^2 = 4$ and $\\varepsilon = 3$,`, `$$\\mathbb{P}(|X - \\mu| \\ge 3) \\le \\frac{\\mathbb{E}[(X - \\mu)^2]}{3}$$
$$= \\frac{4}{3}$$`],
        right: [`For $\\sigma^2 = 4$ and $\\varepsilon = 3$,`, `The event $|X - \\mu| \\ge 3$ is the same as $(X - \\mu)^2 \\ge 9$, so Markov is applied with threshold $9$:
$$\\mathbb{P}(|X - \\mu| \\ge 3) = \\mathbb{P}\\big((X - \\mu)^2 \\ge 9\\big)$$
$$\\le \\frac{4}{9} \\approx 0.44$$`, `This is Chebyshev's bound $\\frac{\\sigma^2}{\\varepsilon^2}$.`],
        why: `The variable is squared, and the threshold, written separately, is not carried along. With $\\varepsilon < 1$ the slip is worse than useless: for $\\sigma^2 = 0.01$ and $\\varepsilon = 0.5$ it claims $0.02$, while the correct bound is $0.04$.`,
        check: `The bound must not change when the units change. Measuring in other units multiplies $\\sigma^2$ by the square of the conversion factor; only $\\frac{\\sigma^2}{\\varepsilon^2}$ stays the same, while $\\frac{\\sigma^2}{\\varepsilon}$ does not.` },
    ],
  };

  return {
    props: {
      pageTheorems,
    pitfallData,
    markovFamilyLevels,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Markov's Inequality: Expectation-Based Probability Bounds | Learn Math Class",
        description: "Learn Markov's inequality: bounding tail probabilities with minimal assumptions. Understand P(X ≥ a) ≤ E[X]/a, non-negativity requirement, distribution-free bounds, and relationship to Chebyshev's inequality.",
        keywords: keyWords.join(", "),
        url: "/probability/inequalities/markov",
        name: "Markov's Inequality"
      }
    }
  }
}

const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function MarkovInequalityPage({ pageTheorems,  pitfallData,markovFamilyLevels, 
  seoData,
  sectionsContent,
  introContent,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `The average wait at a counter is 5 minutes. Knowing nothing else, how likely can a wait of 20 minutes or more be?`,
        content: [
          `Waits are never negative, so a long wait has to be balanced by many short ones to keep the average at $5$. That alone limits how often long waits can happen.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Different waiting patterns with the same mean give different chances — but none goes above 1/4.`,
        content: [
          ciTable('waitTable'),
          `If more than a quarter of customers waited $20$ minutes or more, those customers alone would push the average above $5$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The ceiling is the mean divided by the threshold: 5/20 = 1/4.`,
        content: [
          `This inequality provides an upper bound on the probability that $X$ exceeds a given threshold, expressed solely in terms of its expectation.`,
          `No additional assumptions on the distribution of $X$ are required.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Markov's inequality** says that a non-negative random variable $X$ with finite mean satisfies $\\mathbb{P}(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$ for every $a > 0$.`,
        formula: [
          `Let $X$ be a non-negative random variable with finite expected value $\\mathbb{E}[X]$.`,
          `For any real number $a > 0$, Markov's inequality states:`,
          `@academic[formula_callout:Statement of Markov's Inequality
$$\\mathbb{P}(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$$]@
`,
        ],
        footer: `So with $\\mathbb{E}[X] = 5$, $\\mathbb{P}(X \\ge 20) \\le \\frac{5}{20} = \\frac{1}{4}$, whatever the distribution.`,
      },
      {
        id: 'kind',
        lead: `It is a guaranteed upper bound, not an estimate: often loose, never wrong.`,
        content: [
          <div key={'unit-u_2_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_2_0 }} />,
          `What the inequality says in words is spelled out next.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The variable must be non-negative: negative values can pull the mean down without shrinking the tail.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Applying it to a variable that can be negative
For $X$ equal to $-10$ or $10$ with probability $\\frac{1}{2}$ each, the bound gives $\\mathbb{P}(X \\ge 5) \\le \\frac{0}{5} = 0$, yet the true probability is $\\frac{1}{2}$. Negative values pull the mean down without shrinking the tail; the bound holds only for $X \\ge 0$.
[Read more](!#pitfall-applying-it-to-a-variable-that-can-be-negative)]@`,
          `The conditions are listed in [what Markov's inequality applies to](!/probability/inequalities/markov#1).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, what the inequality says, when the bound is tight, and its connection to Chebyshev's inequality.`,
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
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
          <Theorem key={'thm-markov-inequality'} id="markov-inequality" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            current={'/probability/inequalities/markov'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-markovCurve'} dangerouslySetInnerHTML={{ __html: demoUnits.markovCurve }} />,
          `Doubling the threshold halves the bound: the curve is E[X]/a.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to bound a probability with Markov's inequality](!/probability/random-variables/methods/markov-inequality) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-diagram'}
            id="markov-inequality-family-ladder"
            title="From Markov to tighter bounds"
            source="/probability/inequalities/markov"
          >
            <Hierarchy data={markovFamilyLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-u_7_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_7_1 }} />,
          `Its importance lies elsewhere, as the next section argues.`,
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
          <DiagramFrame
            key={'feature-matrix-markov-markov-s-inequality-at-matrix'}
            id="markov-markov-s-inequality-at-matrix"
            title="Markov's Inequality at a Glance"
            source="/probability/inequalities/markov"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="markov-pitfalls"
            title="Common pitfalls with Markov's inequality"
            source="/probability/inequalities/markov"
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
        title:`Markov's Inequality FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Markov Inequality</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <LessonLinks url="/probability/inequalities/markov" />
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