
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
//     "Chebyshev inequality",
//     "Chebyshev's inequality",
//     "variance probability bound",
//     "deviation from mean",
//     "P(|X-μ| ≥ kσ) ≤ 1/k²",
//     "distribution free bound",
//     "Chebyshev vs Markov",
//     "concentration inequality",
//     "tail probability variance",
//     "law of large numbers",
//     "finite variance inequality",
//     "mean deviation bound",
//     "probability deviation control",
//     "Chebyshev theorem probability"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is Chebyshev's inequality?",
//       answer: "Chebyshev's inequality states that for a random variable with finite mean μ and finite variance σ², the probability of deviating from the mean by k standard deviations is at most 1/k². Formally: P(|X - μ| ≥ kσ) ≤ 1/k². It bounds deviation probabilities using only mean and variance, without assuming any particular distribution shape."
//     },
//     obj2: {
//       question: "What conditions does Chebyshev's inequality require?",
//       answer: "Chebyshev's inequality requires only that the random variable has a finite mean and finite variance. No assumptions are made about the distribution's shape, symmetry, or boundedness. It applies equally to discrete and continuous random variables and requires no independence assumptions."
//     },
//     obj3: {
//       question: "How does Chebyshev's inequality improve on Markov's inequality?",
//       answer: "Markov's inequality uses only the expected value and applies to non-negative quantities, giving weak bounds. Chebyshev incorporates additional information—the variance—to measure spread around the mean, allowing much stronger control over deviations in both directions. Chebyshev effectively applies Markov's idea to squared deviations, achieving tighter bounds while remaining distribution-free."
//     },
//     obj4: {
//       question: "What is Chebyshev's inequality used for?",
//       answer: "Chebyshev's inequality is used to bound probabilities of large deviations from the mean, analyze stability of averages and estimators, provide guarantees in problems involving uncertainty, and serve as a tool in theoretical arguments. It plays a central role in proving the Law of Large Numbers by showing that sample averages concentrate around their expected value as variances shrink."
//     },
//     obj5: {
//       question: "What are the limitations of Chebyshev's inequality?",
//       answer: "The bounds Chebyshev provides are often conservative because it depends only on variance and ignores finer distribution features like shape, symmetry, or tail behavior. Two random variables with the same variance receive the same bound even if one is far more concentrated. For tighter control, additional assumptions or more specialized inequalities are needed."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Chebyshev's Inequality",
//       "description": "Learn Chebyshev's inequality: bounding deviation probabilities using variance. Understand P(|X-μ| ≥ kσ) ≤ 1/k², distribution-free bounds, improvement over Markov, and role in Law of Large Numbers.",
//       "url": "https://www.learnmathclass.com/probability/inequalities/chebyshev",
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
//         "name": "Chebyshev's Inequality"
//       },
//       "teaches": [
//         "Conditions: finite mean and variance required",
//         "Statement: P(|X - μ| ≥ kσ) ≤ 1/k² for any k > 0",
//         "Interpretation: small variance constrains large deviations",
//         "Why Chebyshev improves on Markov's inequality",
//         "Typical use cases: bounding deviations, analyzing estimators",
//         "Role in Law of Large Numbers and convergence proofs",
//         "Limitations: conservative bounds, ignores distribution shape",
//         "Connection between variability and deviation control"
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
//           "name": "Chebyshev's Inequality",
//           "item": "https://www.learnmathclass.com/probability/inequalities/chebyshev"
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
// - [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$, the key input to Chebyshev's bound
// - [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, used to express the deviation threshold
// - [Expected Value](!/probability/definitions#expected_value) — $\\mu = E[X]$, the center of the bound
// - [Random Variable](!/probability/definitions#random_variable) — must have finite mean and variance`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`What Chebyshev's Inequality Applies To`,
//       content:`
// Chebyshev's inequality applies to random variables under very broad conditions.

// Specifically:
// • the random variable must have a **finite mean**
// • the **variance must exist and be finite**
// • no assumptions are made about the distribution's shape

// The inequality applies equally to discrete and continuous random variables.  
// There is no requirement of symmetry, boundedness, or independence.

// Compared to Markov's inequality, Chebyshev uses more information — variance — and therefore provides a tighter bound, while still remaining distribution-free.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Statement of Chebyshev's Inequality`,
//       content:`
// Let $X$ be a random variable with finite mean $\mu$ and finite variance $\sigma^2$.

// For any real number $k > 0$, Chebyshev's inequality states:
 
//  $\[\\mathbb{P}\\big(|X - \\mu| \\ge k\,\\sigma\\big) \\le \\frac{1}{k^2}.\]$

// Equivalently, for any $\\varepsilon > 0$,
  
//   $\[\\mathbb{P}\\big(|X - \\mu| \\ge \\varepsilon\\big) \\le \\frac{\\sigma^2}{\\varepsilon^2}.\]$

// The bound depends only on the variance and makes no assumptions about the form of the distribution.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`What the Inequality Is Saying`,
//       content:`
// Chebyshev's inequality states that a random variable with small variance cannot stray far from its mean very often.

// The variance measures how spread out the values of the variable are. If this spread is limited, then large deviations from the mean must be rare. The inequality makes this idea precise by turning variability into a bound on deviation probabilities.

// The result does not predict where values will cluster.  
// It only guarantees that extreme departures from the mean are constrained by the size of the variance.

// For this reason, Chebyshev's inequality should be read as a **guarantee**, not as a description of typical behavior.
// `,
//       before:``,
//       after:``,
//       link:'',
//       plagiarism:'yes',
  
//     },
//     obj4:{
//       title:`Why Chebyshev Improves on Markov`,
//       content:`
// Markov's inequality uses only the expected value of a random variable and applies to non-negative quantities. As a result, it places very weak restrictions on how values are distributed.

// Chebyshev's inequality incorporates additional information: the variance. By measuring how values spread around the mean, variance allows much stronger control over deviations in both directions.

// In effect, Chebyshev's inequality applies Markov's idea to squared deviations from the mean. This extra structure tightens the bound while still avoiding any assumptions about the exact form of the distribution.

// Chebyshev therefore refines Markov's inequality: it remains distribution-free, but achieves stronger bounds by using more information.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Typical Use Cases`,
//       content:`
// Chebyshev's inequality is used when information about variability is available, but the exact distribution is unknown or unnecessary.

// Common uses include:
// • bounding the probability of large deviations from the mean
// • analyzing the stability of averages and estimators
// • providing guarantees in problems involving uncertainty and noise
// • serving as a tool in theoretical arguments where distributional details are absent

// In many applications, Chebyshev's inequality provides a first meaningful bound that can later be refined if stronger assumptions are introduced.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Role in Convergence and Limit Results`,
//       content:`
// Chebyshev's inequality plays a central role in establishing convergence results in probability.

// Because it controls the probability of deviations from the mean using variance, it is naturally suited to analyzing sequences of random variables, especially averages. When variances shrink, Chebyshev's inequality shows that large deviations become increasingly unlikely.

// This makes the inequality a key tool in proofs of the **Law of Large Numbers**, where it is used to show that sample averages concentrate around their expected value.

// In this role, Chebyshev's inequality acts as a bridge between basic moment information and asymptotic behavior.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Limitations of Chebyshev's Inequality`,
//       content:`
// Although Chebyshev's inequality is widely applicable, the bounds it provides are often conservative.

// Because it depends only on variance, the inequality ignores finer features of the distribution such as shape, symmetry, or tail behavior. As a result, the bound may be much larger than the true probability, especially for well-behaved distributions.

// Chebyshev's inequality is also insensitive to how deviations occur. Two random variables with the same variance but very different distributions receive the same bound, even if one is far more concentrated than the other.

// For tighter control, additional assumptions or more specialized inequalities are usually required.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Why Chebyshev's Inequality Matters`,
//       content:`
// Chebyshev's inequality is the first probability bound that explicitly connects variability to deviation control.

// By using variance, it shows that knowing how spread out a random variable is already imposes strong restrictions on how often extreme values can occur. This insight is fundamental in probability theory and underlies many results about stability and convergence.

// Because it makes no assumptions about distribution shape, Chebyshev's inequality remains broadly applicable while still being strong enough to support key theoretical arguments.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`Summary`,
//       content:`
// Chebyshev's inequality provides an upper bound on the probability that a random variable deviates far from its mean.

// It requires only finite mean and variance and applies to both discrete and continuous random variables. The resulting bound is distribution-free and stronger than what can be obtained from expectation alone.

// For this reason, Chebyshev's inequality is a central tool in probability theory: simple, general, and essential for understanding convergence and variability.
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
//     title: "Chebyshev's Inequality",
//     content: `
// In many probability problems, the average of a random variable is known, but its full distribution is not.

// Even in this limited setting, information about how much the variable varies around its mean can strongly restrict how often large deviations occur. Chebyshev's inequality captures this idea by relating deviation probabilities directly to the variance.

// The result is deliberately general. It applies without assuming any particular distribution shape and provides guaranteed bounds on how far values can stray from the mean, based solely on variability.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Chebyshev's Inequality: Variance-Based Deviation Bounds | Learn Math Class",
//         description: "Learn Chebyshev's inequality: bounding deviation probabilities using variance. Understand P(|X-μ| ≥ kσ) ≤ 1/k², distribution-free bounds, improvement over Markov, and role in Law of Large Numbers.",
//         keywords: keyWords.join(", "),
//         url: "/probability/inequalities/chebyshev",
//         name: "Chebyshev's Inequality"
//       }
//     }
//   }
// }

// export default function ChebyshevInequalityPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//     {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[
//           sectionsContent.obj15.content,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Chebyshev&apos;s Inequality</h1>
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
import chebyshevDiagrams from '@/app/components/probability/inequalities/chebyshevDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probLimitsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-inequalities-limits'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Chebyshev's inequality P(|X − μ| ≥ kσ) ≤ 1/k² bounds how far a random variable can stray from its mean using only the variance. The page states the inequality, explains what it says, why it improves on Markov's inequality, its typical uses, its role in the Law of Large Numbers and its limitations.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 55.8 L8.8 55.7 L9.6 55.6 L10.4 55.5 L11.2 55.3 L12.0 55.2 L12.8 55.0 L13.6 54.7 L14.4 54.4 L15.2 54.1 L16.0 53.7 L16.8 53.2 L17.6 52.6 L18.4 51.9 L19.2 51.2 L20.0 50.3 L20.8 49.4 L21.6 48.3 L22.4 47.1 L23.2 45.8 L24.0 44.4 L24.8 42.8 L25.6 41.2 L26.4 39.4 L27.2 37.6 L28.0 35.6 L28.8 33.7 L29.6 31.7 L30.4 29.6 L31.2 27.6 L32.0 25.6 L32.8 23.7 L33.6 21.9 L34.4 20.3 L35.2 18.7 L36.0 17.4 L36.8 16.3 L37.6 15.4 L38.4 14.7 L39.2 14.3 L40.0 14.2 L40.8 14.3 L41.6 14.7 L42.4 15.4 L43.2 16.3 L44.0 17.4 L44.8 18.7 L45.6 20.3 L46.4 21.9 L47.2 23.7 L48.0 25.6 L48.8 27.6 L49.6 29.6 L50.4 31.7 L51.2 33.7 L52.0 35.6 L52.8 37.6 L53.6 39.4 L54.4 41.2 L55.2 42.8 L56.0 44.4 L56.8 45.8 L57.6 47.1 L58.4 48.3 L59.2 49.4 L60.0 50.3 L60.8 51.2 L61.6 51.9 L62.4 52.6 L63.2 53.2 L64.0 53.7 L64.8 54.1 L65.6 54.4 L66.4 54.7 L67.2 55.0 L68.0 55.2 L68.8 55.3 L69.6 55.5 L70.4 55.6 L71.2 55.7 L72.0 55.8" fill="none" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="8.0,56 8.0,55.8 8.7,55.7 9.4,55.6 10.1,55.5 10.8,55.4 11.5,55.3 12.2,55.1 12.9,54.9 13.6,54.7 14.3,54.5 15.0,54.2 15.7,53.8 16.4,53.4 17.1,53.0 17.8,52.4 18.5,51.9 19.2,51.2 19.9,50.5 20.6,49.6 21.3,48.7 22.0,47.7 22.0,56" fill="#FAC775"/><polygon points="58.0,56 58.0,47.7 58.7,48.7 59.4,49.6 60.1,50.5 60.8,51.2 61.5,51.9 62.2,52.4 62.9,53.0 63.6,53.4 64.3,53.8 65.0,54.2 65.7,54.5 66.4,54.7 67.1,54.9 67.8,55.1 68.5,55.3 69.2,55.4 69.9,55.5 70.6,55.6 71.3,55.7 72.0,55.8 72.0,56" fill="#FAC775"/><text x="40" y="70" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">P(|X&#8722;&#956;| &#8805; k&#963;) &#8804; 1/k&#178;</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Chebyshev's Inequality at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Note / example","type":"text"}],"items":[{"id":"r1","name":"Applies to","values":{"c1":"any random variable with finite mean and finite variance","c2":"no symmetry, shape, or boundedness assumed; discrete or continuous"}},{"id":"r2","name":"Information used","values":{"c1":"[E[X]](!/probability/expected-value) and [Var(X)](!/probability/variance)","c2":"one extra moment beyond Markov"}},{"id":"r3","name":"Statement","values":{"c1":"P(|X − μ| ≥ kσ) ≤ 1 / k², for any k > 0","c2":"equivalently, P(|X − μ| ≥ ε) ≤ σ² / ε²"}},{"id":"r4","name":"What it bounds","values":{"c1":"two-sided deviation from the mean","c2":"covers both tails simultaneously, unlike Markov"}},{"id":"r5","name":"Plain reading","values":{"c1":"small variance ⟹ large deviations from μ must be rare","c2":"a guarantee, not a description of typical behaviour"}},{"id":"r6","name":"Why it improves on Markov","values":{"c1":"applies Markov to (X − μ)² and converts variance into a tail bound","c2":"tighter bound while still distribution-free"}},{"id":"r7","name":"Typical role","values":{"c1":"bound deviations, analyze averages and estimators","c2":"first meaningful bound when only mean and variance are known"}},{"id":"r8","name":"Key application","values":{"c1":"classical proof of the [Law of Large Numbers](!/probability/large-numbers-law)","c2":"Var(X̄ₙ) = σ² / n shrinks ⟹ concentration around μ"}},{"id":"r9","name":"Limitation","values":{"c1":"sees only variance, not shape, symmetry, or tail behaviour","c2":"two distributions with the same σ² receive the same bound"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite", here: "#5" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the standard deviation of a random variable", href: "/probability/random-variables/methods/standard-deviation", desc: "Find the variance first, then take its square root; the result is in the units of $X$.", level: "composite" },
      { skill: "Bound a probability with Markov's inequality", href: "/probability/random-variables/methods/markov-inequality", desc: "For a nonnegative variable, bound the upper tail by the mean: $P(X \\geq a) \\leq E[X]/a$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/inequalities/chebyshev')

  const keyWords = [
    "Chebyshev inequality",
    "Chebyshev's inequality",
    "variance probability bound",
    "deviation from mean",
    "P(|X-μ| ≥ kσ) ≤ 1/k²",
    "distribution free bound",
    "Chebyshev vs Markov",
    "concentration inequality",
    "tail probability variance",
    "law of large numbers",
    "finite variance inequality",
    "mean deviation bound",
    "probability deviation control",
    "Chebyshev theorem probability"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj10 — summary capstone: Chebyshev's Inequality at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any random variable with finite mean and finite variance</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no symmetry, shape, or boundedness assumed; discrete or continuous</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Information used</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/expected-value" style="${linkStyle}">E[X]</a> and <a href="/probability/variance" style="${linkStyle}">Var(X)</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one extra moment beyond Markov</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Statement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(|X − μ| ≥ kσ) ≤ 1 / k², for any k &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equivalently, P(|X − μ| ≥ ε) ≤ σ² / ε²</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it bounds</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two-sided deviation from the mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">covers both tails simultaneously, unlike Markov</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Plain reading</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small variance ⟹ large deviations from μ must be rare</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a guarantee, not a description of typical behaviour</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Why it improves on Markov</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">applies Markov to (X − μ)² and converts variance into a tail bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tighter bound while still distribution-free</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Typical role</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bound deviations, analyze averages and estimators</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first meaningful bound when only mean and variance are known</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Key application</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">classical proof of the <a href="/probability/large-numbers-law" style="${linkStyle}">Law of Large Numbers</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Var(X̄<sub>n</sub>) = σ² / n shrinks ⟹ concentration around μ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Limitation</td>
      <td style="padding: 12px 15px; color: #34495e;">sees only variance, not shape, symmetry, or tail behaviour</td>
      <td style="padding: 12px 15px; color: #34495e;">two distributions with the same σ² receive the same bound</td>
    </tr>
  </tbody>
</table>
`


  // FAQ pass: the statement, the conditions, the use cases and the
  // limitations each name their own h2, and "Why Chebyshev Improves on
  // Markov" covers the comparison twice over — the inequalities hub owns it
  // as well. Replaced with the notation section's traps, led by the
  // coverage form and its collision with the 68–95–99.7 rule.
  // FAQ pass 2026-10-31: kept all four. Added that the bound is reached
  // exactly (fact box under "What the Inequality Is Saying"), halving the
  // bound for one tail (pitfall under "Why Chebyshev Improves on Markov")
  // and the sharper bound for single-peaked distributions (fact box under
  // "Limitations").
  const faqQuestions = {
    obj1: {
      question: "How much of a distribution lies within two standard deviations?",
      answer: "At least 75%, for any distribution with a finite variance. Chebyshev's coverage form says P(|X − μ| < kσ) ≥ 1 − 1/k², giving 75% at two sigma and about 89% at three. The familiar 95% figure belongs to the [normal distribution](!/probability/distributions/continuous/normal), not to Chebyshev — quoting it for unchecked data claims the bell curve's privilege without its assumptions.",
      sectionId: "notation"
    },
    obj2: {
      question: "Why does Chebyshev's inequality use an absolute value?",
      answer: "To make the bound two-sided. |X − μ| ≥ kσ captures deviations in both directions at once — too far above the mean and too far below — where Markov's X ≥ a watches only one side. That symmetry is possible because variance measures spread around the mean rather than size, so no direction is privileged.",
      sectionId: "notation"
    },
    obj3: {
      question: "Is the bound 1/k² or σ²/ε²?",
      answer: "Both, but never mixed. They are the same inequality in two conventions: put ε = kσ and each becomes the other. The σ-units spelling gives the clean constants; the ε spelling exposes the mechanism, variance over squared tolerance. Writing σ²/k² or 1/ε² crosses the two and produces a bound silently off by a factor of σ².",
      sectionId: "notation"
    },
    obj4: {
      question: "Does k mean the same thing in Markov's and Chebyshev's inequalities?",
      answer: "No — same letter, different unit. In [Markov's](!/probability/inequalities/markov#notation) normalized form k multiplies the mean, so the threshold is k·E[X]. In Chebyshev's it multiplies the standard deviation, so the threshold is kσ. Carrying a value of k from one to the other silently changes what is being claimed.",
      sectionId: "notation"
    },
    obj5: {
      question: "Can Chebyshev's bound be reached exactly?",
      answer: "Yes, so it cannot be improved using the mean and variance alone. Take $X = -2, 0, 2$ with probabilities $\\frac{1}{8}, \\frac{3}{4}, \\frac{1}{8}$: the mean is $0$, the variance is $1$, and $P(|X| \\ge 2) = \\frac{1}{4}$, exactly the bound for $k = 2$. The worst case puts its mass in three spikes, one at the mean and two at the threshold, which is why the bound looks loose for smooth distributions.",
      sectionId: "3"
    },
    obj6: {
      question: "Can you halve Chebyshev's bound to get one tail?",
      answer: "Not without symmetry. Splitting $\\frac{1}{k^2}$ equally between the tails assumes both carry the same share, and Chebyshev assumes nothing about shape. Take $X = 2$ with probability $0.2$ and $X = -0.5$ with probability $0.8$: then $\\mu = 0$, $\\sigma = 1$, and $P(X - \\mu \\ge 2\\sigma) = 0.2$, more than the halved $0.125$. The full $\\frac{1}{k^2}$ is always a safe bound for a single tail.",
      sectionId: "4"
    },
    obj7: {
      question: "Is there a tighter version of Chebyshev's inequality for single-peaked distributions?",
      answer: "Yes. If the distribution has a single peak, the Vysochanskij–Petunin inequality lowers the bound to $\\frac{4}{9k^2}$ for $k \\ge \\sqrt{8/3} \\approx 1.63$. At $k = 3$ that is under $5\\%$, against about $11\\%$ from Chebyshev, so at least $95\\%$ of the mass lies within three standard deviations. Chebyshev's worst case has three separate spikes, which a single-peaked shape rules out.",
      sectionId: "7"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Chebyshev's Inequality",
      "description": "Learn Chebyshev's inequality: bounding deviation probabilities using variance. Understand P(|X-μ| ≥ kσ) ≤ 1/k², distribution-free bounds, improvement over Markov, and role in Law of Large Numbers.",
      "url": "https://www.learnmathclass.com/probability/inequalities/chebyshev",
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
        "name": "Chebyshev's Inequality"
      },
      "teaches": [
        "Conditions: finite mean and variance required",
        "Statement: P(|X - μ| ≥ kσ) ≤ 1/k² for any k > 0",
        "Interpretation: small variance constrains large deviations",
        "Why Chebyshev improves on Markov's inequality",
        "Typical use cases: bounding deviations, analyzing estimators",
        "Role in Law of Large Numbers and convergence proofs",
        "Limitations: conservative bounds, ignores distribution shape",
        "Connection between variability and deviation control"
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
          "name": "Chebyshev's Inequality",
          "item": "https://www.learnmathclass.com/probability/inequalities/chebyshev"
        }
      ]
    }
  }

  // Concept introduction (section 2, "Statement of Chebyshev's Inequality") —
  // template H, open question. Running instance: exam scores with mean 70 and
  // standard deviation 10; scores 20 or more points away are at most 1/4.
  // Old obj2 text is kept in sectionsContent.obj2, unused; its two formula
  // boxes, pitfall aside, five passages and the u_2_0 demo frame with its
  // line are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciScoreTable = ciTableOpen(['scores outside', 'distance from 70', 'in standard deviations k', 'at most 1/k² of the class']) +
    ciRow(['60 to 80', '10', '1', '1 — no information']) +
    ciRow(['55 to 85', '15', '1.5', '4/9 ≈ 44%'], { shade: true }) +
    ciRow(['50 to 90', '20', '2', '1/4 = 25%'], { color: '#2563EB', cols: [3] }) +
    ciRow(['40 to 100', '30', '3', '1/9 ≈ 11%'], { shade: true, last: true }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X)$, the key input to Chebyshev's bound
- [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma$, used to express the deviation threshold
- [Expected Value](!/probability/definitions#expected_value) — $\\mu = E[X]$, the center of the bound
- [Random Variable](!/probability/definitions#random_variable) — must have finite mean and variance`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`What Chebyshev's Inequality Applies To`,
      content:`
Chebyshev's inequality applies to random variables under very broad conditions.

Specifically:
• the random variable must have a **finite mean**
• the **variance must exist and be finite**
• no assumptions are made about the distribution's shape

The inequality applies equally to discrete and continuous random variables.  
There is no requirement of symmetry, boundedness, or independence.

Compared to Markov's inequality, Chebyshev uses more information — variance — and therefore provides a tighter bound, while still remaining distribution-free.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Statement of Chebyshev's Inequality`,
      content:`
Let $X$ be a random variable with finite mean $\\mu$ and finite variance $\\sigma^2$.

For any real number $k > 0$, Chebyshev's inequality states:

@academic[formula_callout:Statement of Chebyshev's Inequality
$$\\mathbb{P}\\big(|X - \\mu| \\ge k\\,\\sigma\\big) \\le \\frac{1}{k^2}$$]@

Equivalently, for any $\\varepsilon > 0$,

@academic[formula_callout:Statement of Chebyshev's Inequality
$$\\mathbb{P}\\big(|X - \\mu| \\ge \\varepsilon\\big) \\le \\frac{\\sigma^2}{\\varepsilon^2}$$]@

@academic[pitfall,aside:true,width:35%:Treating the variance as the standard deviation
With variance $4$ and a deviation of $3$, taking $\\sigma = 4$ gives $k = \\frac{3}{4}$ and a bound of $\\frac{16}{9}$, which says nothing. The standard deviation is $\\sigma = \\sqrt{4} = 2$, so $k = \\frac{3}{2}$ and the bound is $\\frac{1}{k^2} = \\frac{4}{9} \\approx 0.44$.
[Read more](!#pitfall-treating-the-variance-as-the-standard-deviation)]@

The bound depends only on the variance and makes no assumptions about the form of the distribution.

In a problem, the two forms are fed with whatever numbers it supplies: a mean, a measure of spread, and a distance from the mean. The first form needs that distance expressed as a number $k$ of standard deviations, while the second takes the distance $\\varepsilon$ as it stands and compares it with the variance. Both routes lead to the same number, because $\\varepsilon = k\\sigma$.
`,
      before:``,
      after:``,
      link:'',

    },

    notation:{
      title:`Chebyshev's Inequality Notation`,
      lead:`Chebyshev's marks refine [Markov's](!/probability/inequalities/markov#notation) in two moves: the tail turns two-sided, and the threshold changes units — from multiples of the mean to multiples of the standard deviation. This section fixes the deviation event, the bound's two equivalent spellings, and the flipped form that reads as a coverage guarantee. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The one-sided tail $P(X \\ge a)$ and the ≤-as-guarantee reading come from [Markov's inequality notation](!/probability/inequalities/markov#notation); the deviation event $|X - \\mu| > \\varepsilon$ and the quantified $\\varepsilon$ from [law of large numbers notation](!/probability/large-numbers-law#notation); $\\mu$ and $\\sigma$ from [expected value](!/probability/expected-value#notation) and [variance notation](!/probability/variance#notation).`,
      entries:[
        {
          id:'two-sided-deviation',
          tex:`$|X - \\mu| \\ge k\\sigma$`,
          read:`X lands at least k standard deviations from its mean — in either direction`,
          means:`Two refinements in one event: the absolute value makes the tail **two-sided** — both directions at once, where [Markov's](!/probability/inequalities/markov#notation) $X \\ge a$ watches only one — and the threshold $k\\sigma$ is measured in units of the standard deviation, the origin of everyday "two-sigma, three-sigma" talk.`,
          cases:`The same event in absolute units swaps $k\\sigma$ for a plain tolerance $\\varepsilon$ — the spelling the [law of large numbers](!/probability/large-numbers-law#notation) runs on; the two are interchangeable through $\\varepsilon = k\\sigma$, and which one a text uses signals whether it thinks in σ-units or in raw distance.`,
          confusedWith:`Markov's $k$. There the letter multiplies the **mean**, here the **standard deviation** — same letter, different unit, and carrying a bound from one threshold convention to the other silently changes what is being claimed.`,
        },
        {
          id:'bound-pair',
          tex:`$\\le \\dfrac{1}{k^2}$, $\\le \\dfrac{\\sigma^2}{\\varepsilon^2}$`,
          read:`at most one over k squared — at most variance over tolerance squared`,
          means:`One inequality, two dresses: substitute $\\varepsilon = k\\sigma$ and each becomes the other. The $\\sigma$-units spelling gives the clean distribution-free constants; the $\\varepsilon$ spelling exposes the mechanism — variance up top, tolerance squared below — that **Why Chebyshev Improves on Markov** below explains.`,
          cases:`The bound only says something when $k > 1$ — at $k \\le 1$ the right side reaches $1$ and the statement goes vacuous, Markov-style; the square is the visible improvement over Markov's $1/k$: twice the threshold buys four times the guarantee, not two.`,
          confusedWith:`Each other, mid-formula. Writing $\\sigma^2/k^2$ or $1/\\varepsilon^2$ mixes the two spellings — the numerator and the denominator must come from the same convention, and the mismatch produces bounds that are silently off by a factor of $\\sigma^2$.`,
        },
        {
          id:'coverage-complement',
          tex:`$\\mathbb{P}\\big(|X - \\mu| < k\\sigma\\big) \\ge 1 - \\dfrac{1}{k^2}$`,
          read:`at least the fraction one minus one-over-k-squared lies within k standard deviations`,
          means:`The same fact flipped through the complement: the tail bound becomes a **coverage guarantee**, and both marks turn around together — $\\ge$ becomes $<$ inside, $\\le$ becomes $\\ge$ outside. In numbers: at least $75\\%$ within $2\\sigma$, at least $89\\%$ within $3\\sigma$, for every distribution with a variance.`,
          cases:`This is the honest, distribution-free cousin of the [normal distribution](!/probability/distributions/continuous/normal)'s 68–95–99.7 rule — Chebyshev promises less (0, 75, 89) because it assumes nothing about shape.`,
          confusedWith:`The normal rule itself. Quoting "95% within two sigmas" for data nobody checked for normality claims the bell curve's privilege without its assumptions — Chebyshev's $75\\%$ is what the variance alone can promise, and the gap between the two numbers is exactly what normality is worth.`,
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

The variance measures how spread out the values of the variable are. If this spread is limited, then large deviations from the mean must be rare. The inequality makes this idea precise by turning variability into a bound on deviation probabilities.

The result does not predict where values will cluster.  
It only guarantees that extreme departures from the mean are constrained by the size of the variance.

For this reason, Chebyshev's inequality should be read as a **guarantee**, not as a description of typical behavior.
`,
      before:``,
      after:``,
      link:'',
      plagiarism:'yes',
  
    },
    obj4:{
      title:`Why Chebyshev Improves on Markov`,
      content:`
Markov's inequality uses only the expected value of a random variable and applies to non-negative quantities. As a result, it places very weak restrictions on how values are distributed.

Chebyshev's inequality incorporates additional information: the variance. By measuring how values spread around the mean, variance allows much stronger control over deviations in both directions.

@academic[pitfall,aside:true,width:35%:Halving the bound for one tail
Splitting $\\frac{1}{k^2}$ equally between the tails gives $\\mathbb{P}(X - \\mu \\ge 2\\sigma) \\le 0.125$. But $X = 2$ with probability $0.2$ and $X = -0.5$ with probability $0.8$ has $\\mu = 0$, $\\sigma = 1$ and that tail equal to $0.2$; without symmetry, one tail is bounded only by the full $\\frac{1}{4}$.
[Read more](!#pitfall-halving-the-bound-for-one-tail)]@

In effect, Chebyshev's inequality applies Markov's idea to squared deviations from the mean. This extra structure tightens the bound while still avoiding any assumptions about the exact form of the distribution.

Chebyshev therefore refines Markov's inequality: it remains distribution-free, but achieves stronger bounds by using more information.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Typical Use Cases`,
      content:`
Chebyshev's inequality is used when information about variability is available, but the exact distribution is unknown or unnecessary.

Common uses include:
• bounding the probability of large deviations from the mean
• analyzing the stability of averages and estimators
• providing guarantees in problems involving uncertainty and noise
• serving as a tool in theoretical arguments where distributional details are absent

In many applications, Chebyshev's inequality provides a first meaningful bound that can later be refined if stronger assumptions are introduced.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Role in Convergence and Limit Results`,
      content:`
Chebyshev's inequality plays a central role in establishing convergence results in probability.

Because it controls the probability of deviations from the mean using variance, it is naturally suited to analyzing sequences of random variables, especially averages. When variances shrink, Chebyshev's inequality shows that large deviations become increasingly unlikely.

This makes the inequality a key tool in proofs of the **Law of Large Numbers**, where it is used to show that sample averages concentrate around their expected value.

In this role, Chebyshev's inequality acts as a bridge between basic moment information and asymptotic behavior.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Limitations of Chebyshev's Inequality`,
      content:`
Although Chebyshev's inequality is widely applicable, the bounds it provides are often conservative.


Because it depends only on variance, the inequality ignores finer features of the distribution such as shape, symmetry, or tail behavior. As a result, the bound may be much larger than the true probability, especially for well-behaved distributions.

Chebyshev's inequality is also insensitive to how deviations occur. Two random variables with the same variance but very different distributions receive the same bound, even if one is far more concentrated than the other.

For tighter control, additional assumptions or more specialized inequalities are usually required.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Why Chebyshev's Inequality Matters`,
      content:`
Chebyshev's inequality is the first probability bound that explicitly connects variability to deviation control.

By using variance, it shows that knowing how spread out a random variable is already imposes strong restrictions on how often extreme values can occur. This insight is fundamental in probability theory and underlies many results about stability and convergence.

Because it makes no assumptions about distribution shape, Chebyshev's inequality remains broadly applicable while still being strong enough to support key theoretical arguments.

@academic[punchline:A single number for spread, with nothing said about shape, already limits how often extremes can occur.]@
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Summary`,
      content:`
Chebyshev's inequality provides an upper bound on the probability that a random variable deviates far from its mean.

It requires only finite mean and variance and applies to both discrete and continuous random variables. The resulting bound is distribution-free and stronger than what can be obtained from expectation alone.

For this reason, Chebyshev's inequality is a central tool in probability theory: simple, general, and essential for understanding convergence and variability.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Chebyshev's Inequality at a Glance`,
      content:`The table below collects the anatomy of Chebyshev&apos;s inequality — what it applies to, the moments it consumes, the bound it produces, how to read it, why it strengthens Markov, the role it plays, its key application, and where its sensitivity ends — into a single reference card.`,
      before:``,
      after:``,
      link:'',
  
    },
    pitfalls:{
      title:`Common Pitfalls`,
      content:`Four mistakes account for most wrong uses of Chebyshev's inequality. Three of them are marked where they happen in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip changes what goes into the bound or what comes out of it. The distance is measured in standard deviations, not in units of the variance; the result is an upper bound, not a probability; one tail keeps the whole $\\frac{1}{k^2}$ unless the distribution is symmetric; and the average of $n$ observations has variance $\\frac{\\sigma^2}{n}$. Computing the bound two ways, or checking that it shrinks as $n$ grows, catches each slip.`,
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
    title: "Chebyshev's Inequality",
    content: `
In many probability problems, the average of a random variable is known, but its full distribution is not.

Even in this limited setting, information about how much the variable varies around its mean can strongly restrict how often large deviations occur. Chebyshev's inequality captures this idea by relating deviation probabilities directly to the variance.

The result is deliberately general. It applies without assuming any particular distribution shape and provides guaranteed bounds on how far values can stray from the mean, based solely on variability.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpChebLln = { kind: 'pieces', svgTitle: 'Chebyshev bound on the chance that the average of n die rolls is at least 0.5 away from 3.5: 11.67/n, capped at 1', xRange: [0, 100], yRange: [0, 1.05], xStep: 20, yStep: 0.25, xLetter: 'n', yLetter: 'bound',
    pieces: [{ fn: (n) => Math.min(1, 35 / 3 / n), from: 1, to: 100, ends: [null, 'closed'], color: 'r', label: { text: '11.67/n', x: 30, y: 35 / 90, pos: 'ne' } }],
    notes: [{ x: 40, y: 0.95, text: 'average of n die rolls, ε = 0.5', pos: 'e' }, { x: 40, y: 0.87, text: 'σ²/(n ε²) = (35/12)/(0.25 n)', pos: 'e' }, { x: 40, y: 0.79, text: 'n = 100: at most 0.117', pos: 'e', color: 'r' }, { x: 1, y: 1, text: 'n < 12: no information', pos: 'se' }],
    caption: 'The bound for the average falls like 1/n' };
  const conceptIntroFigures = {
    scoreTable: ciScoreTable,
  };

  const demoUnits = {
    u_2_0: demoUnitFrame({
      svg: chebyshevDiagrams['chebyshev-normal'],
      caption: 'Chebyshev bound for a normal variable, mean 10, variance 4, deviation 3',
      text: 'The bound is the variance divided by the square of the deviation, here 4 over 9, and the shaded tails show the true probability of deviating by at least 3, which is much smaller. Two units of standard deviation against a deviation of three produce the same ratio for every distribution. Change the variance or the deviation and watch the bound move on the',
      href: '/probability/visual-tools/inequalities/chebyshev',
      linkText: 'Chebyshev inequality visualizer',
    }),
    u_7_1: demoUnitFrame({
      svg: chebyshevDiagrams['chebyshev-uniform'],
      caption: 'Chebyshev bound for a uniform variable',
      text: 'For a uniform variable the true tail probability can be zero while the bound stays positive: the inequality knows only the variance and cannot see that the distribution has no tails at all. That gap is the price of generality. Switch between families and see how loose the bound gets on the',
      href: '/probability/visual-tools/inequalities/chebyshev',
      linkText: 'Chebyshev inequality visualizer',
    }),
    chebLln: demoUnitFrame({
      svg: renderFunctionPlotV4(fpChebLln),
      caption: 'Chebyshev applied to an average',
      text: 'Roll a die n times and take the average. Each roll has variance 35/12, so the average has variance 35/(12n). Chebyshev with &#949; = 0.5 bounds the chance that the average misses 3.5 by at least 0.5 by (35/12)/(0.25 n) &#8776; 11.67/n. For fewer than 12 rolls the bound is above 1 and says nothing; at n = 100 it is at most 0.117, and it keeps falling toward 0.',
    }),
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-the-variance-as-the-standard-deviation', name: `Treating the variance as the standard deviation`, errorAt: 0,
        what: `A problem gives the variance, and that number is used where the standard deviation belongs, either to convert the distance into $k$ or as the $\\sigma$ in $\\varepsilon = k\\sigma$.`,
        wrong: [`For a variable with mean $10$ and variance $4$, and a deviation of $3$,
$$k = \\frac{3}{4}, \\qquad \\frac{1}{k^2} = \\frac{16}{9} \\approx 1.78$$`, `A bound above $1$ says nothing.`],
        right: [`The standard deviation is $\\sigma = \\sqrt{4} = 2$.`, `$$k = \\frac{3}{2}, \\qquad \\frac{1}{k^2} = \\frac{4}{9} \\approx 0.44$$`, `The second form gives the same number directly: $\\frac{\\sigma^2}{\\varepsilon^2} = \\frac{4}{9}$.`],
        why: `Both numbers describe spread, and problems give one or the other. The letter $\\sigma^2$ in the second form makes it easy to forget that the first form needs $\\sigma$ itself.`,
        check: `Compute the bound both ways. The $k$ route and the $\\varepsilon$ route must give the same number; here $\\frac{16}{9}$ against $\\frac{4}{9}$ shows that one of them used the wrong spread.` },
      { id: 'reading-the-bound-as-the-probability', name: `Reading the bound as the probability`, errorAt: 0,
        what: `The bound is reported as the chance of a large deviation, as if Chebyshev computed it rather than capped it.`,
        wrong: [`For a normal variable with mean $10$ and variance $4$,
$$\\mathbb{P}\\big(|X - 10| \\ge 3\\big) \\approx \\frac{4}{9} \\approx 0.44$$`],
        right: [`Chebyshev only says the probability is at most $\\frac{4}{9}$. For this normal variable the deviation is $1.5$ standard deviations, and the true probability is
$$\\mathbb{P}\\big(|Z| \\ge 1.5\\big) \\approx 0.134$$`, `About a third of the bound.`],
        why: `The bound is the only number the calculation produces, and with nothing else on the page it gets read as the answer.`,
        check: `Write $\\le$ in the answer, never $=$ or $\\approx$. If the distribution is known, compute the true probability and compare; it should come out at or below the bound, often far below.` },
      { id: 'halving-the-bound-for-one-tail', name: `Halving the bound for one tail`, errorAt: 1,
        what: `Only one direction matters, say $X$ far above its mean, and the two-sided bound $\\frac{1}{k^2}$ is split in half on the assumption that the two tails share it equally.`,
        wrong: [`With $k = 2$,`, `$$\\mathbb{P}(X - \\mu \\ge 2\\sigma) \\le \\frac{1}{2} \\cdot \\frac{1}{4} = 0.125$$`],
        right: [`With $k = 2$,`, `Take $X = 2$ with probability $0.2$ and $X = -0.5$ with probability $0.8$. Then
$$\\mu = 0.2 \\cdot 2 + 0.8 \\cdot (-0.5)$$
$$= 0,$$
$$\\sigma^2 = 0.2 \\cdot 4 + 0.8 \\cdot 0.25 = 1$$`, `And $\\mathbb{P}(X - \\mu \\ge 2\\sigma) = \\mathbb{P}(X \\ge 2) = 0.2$, more than $0.125$. Without symmetry, the event $X - \\mu \\ge k\\sigma$ is contained in $|X - \\mu| \\ge k\\sigma$, so the safe one-sided bound is the full $\\frac{1}{k^2} = 0.25$.`],
        why: `The picture of a bell curve with two equal tails is the default, and Chebyshev assumes nothing about shape, symmetry included.`,
        check: `Ask whether the distribution is known to be symmetric about its mean. If it is not, keep the whole $\\frac{1}{k^2}$ for a single tail.` },
      { id: 'using-the-variance-of-one-roll-for-the-average', name: `Using the variance of one roll for the average`, errorAt: 0,
        what: `Chebyshev is applied to the average of $n$ observations, but the variance put into the bound is that of a single observation.`,
        wrong: [`For the average of $n$ die rolls and $\\varepsilon = 0.5$,
$$\\mathbb{P}\\big(|\\bar{X}_n - 3.5| \\ge 0.5\\big) \\le \\frac{35/12}{0.25} \\approx 11.67$$`, `For every $n$, a bound that never says anything.`],
        right: [`For independent rolls, the average has variance $\\frac{\\sigma^2}{n} = \\frac{35}{12n}$, so
$$\\mathbb{P}\\big(|\\bar{X}_n - 3.5| \\ge 0.5\\big) \\le \\frac{35/12}{0.25\\, n} \\approx \\frac{11.67}{n}$$`, `Which is about $0.117$ at $n = 100$ and falls toward $0$ as $n$ grows.`],
        why: `The variance of one roll is the number that is easy to compute, and the step from one roll to the average is skipped.`,
        check: `The bound for an average must shrink as $n$ grows. If $n$ does not appear in it, the variance of the average was never used.` },
    ],
  };

  return {
    props: {
      pageTheorems,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Chebyshev's Inequality: Variance-Based Deviation Bounds | Learn Math Class",
        description: "Learn Chebyshev's inequality: bounding deviation probabilities using variance. Understand P(|X-μ| ≥ kσ) ≤ 1/k², distribution-free bounds, improvement over Markov, and role in Law of Large Numbers.",
        keywords: keyWords.join(", "),
        url: "/probability/inequalities/chebyshev",
        name: "Chebyshev's Inequality"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ChebyshevInequalityPage({ pageTheorems,  pitfallData,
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
        lead: `Exam scores have mean 70 and standard deviation 10. Knowing nothing else, what share of the class can score 20 or more points away from 70?`,
        content: [
          `The standard deviation measures how far scores typically sit from the mean. Scores far out add a lot to it, so a small spread leaves little room for many far-off scores.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Measured in standard deviations, the share outside k of them is at most 1/k²: at most a quarter of the class lies 2 deviations out.`,
        content: [
          ciTable('scoreTable'),
          `The bound holds for any shape of score distribution — skewed, lumpy or flat — as long as the mean and standard deviation are as given.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The bound uses only the mean and the spread, nothing about the shape.`,
        content: [
          `The bound depends only on the variance and makes no assumptions about the form of the distribution.`,
          `In a problem, the two forms are fed with whatever numbers it supplies: a mean, a measure of spread, and a distance from the mean. The first form needs that distance expressed as a number $k$ of standard deviations, while the second takes the distance $\\varepsilon$ as it stands and compares it with the variance. Both routes lead to the same number, because $\\varepsilon = k\\sigma$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Chebyshev's inequality** says that a random variable with finite mean $\\mu$ and standard deviation $\\sigma$ satisfies $\\mathbb{P}(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$ for every $k > 0$.`,
        formula: [
          `Let $X$ be a random variable with finite mean $\\mu$ and finite variance $\\sigma^2$.`,
          `For any real number $k > 0$, Chebyshev's inequality states:`,
          `@academic[formula_callout:Statement of Chebyshev's Inequality
$$\\mathbb{P}\\big(|X - \\mu| \\ge k\\,\\sigma\\big) \\le \\frac{1}{k^2}$$]@
`,
          `Equivalently, for any $\\varepsilon > 0$,`,
          `@academic[formula_callout:Statement of Chebyshev's Inequality
$$\\mathbb{P}\\big(|X - \\mu| \\ge \\varepsilon\\big) \\le \\frac{\\sigma^2}{\\varepsilon^2}$$]@
`,
        ],
        footer: `So with $\\mu = 70$ and $\\sigma = 10$, at most $\\frac{1}{4}$ of the scores lie outside $50$ to $90$.`,
      },
      {
        id: 'kind',
        lead: `It is a guaranteed upper bound for every distribution, so it is often far from the true share.`,
        content: [
          `For bell-shaped scores the share outside $2$ deviations is only about $5\\%$, well below the guaranteed $25\\%$. The bound pays for working everywhere by being loose in the common cases.`,
          <div key={'unit-u_2_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_2_0 }} />,
          `The next section reads the inequality in words.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Use the standard deviation, not the variance, when counting distances in units of σ.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Treating the variance as the standard deviation
With variance $4$ and a deviation of $3$, taking $\\sigma = 4$ gives $k = \\frac{3}{4}$ and a bound of $\\frac{16}{9}$, which says nothing. The standard deviation is $\\sigma = \\sqrt{4} = 2$, so $k = \\frac{3}{2}$ and the bound is $\\frac{1}{k^2} = \\frac{4}{9} \\approx 0.44$.
[Read more](!#pitfall-treating-the-variance-as-the-standard-deviation)]@`,
          `For $k \\le 1$ the bound is at least $1$ and says nothing. How it improves on its parent result is shown in [why Chebyshev improves on Markov](!/probability/inequalities/chebyshev#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, what the inequality says, why it improves on Markov's inequality, and where it is used.`,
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
          <Theorem key={'thm-chebyshev-inequality'} id="chebyshev-inequality" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            current={'/probability/inequalities/chebyshev'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to bound a probability with Chebyshev's inequality](!/probability/random-variables/methods/chebyshev-inequality) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-chebLln'} dangerouslySetInnerHTML={{ __html: demoUnits.chebLln }} />,
          `@academic[pitfall,aside:true,width:35%:Using the variance of one roll for the average
Putting the variance of a single roll, $\\frac{35}{12}$, into the bound gives $\\frac{35/12}{0.25} \\approx 11.67$ for every $n$, which says nothing. The average of $n$ rolls has variance $\\frac{35}{12n}$, so the bound is $\\frac{11.67}{n}$, at most $0.117$ at $n = 100$.
[Read more](!#pitfall-using-the-variance-of-one-roll-for-the-average)]@

In the die example the quantity being controlled is the average of the rolls, and the tolerance $\\varepsilon = 0.5$ stays fixed however many rolls are taken. The threshold does not move as $n$ grows; the bound responds only through the spread that is divided by $\\varepsilon^2$. Each roll on its own is exactly as variable after a hundred rolls as after one.`,
          `A bound that tends to 0 as n grows is exactly what the weak law of large numbers states.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-u_7_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_7_1 }} />,
          `Why the inequality matters despite this is explained next.`,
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
            key={'feature-matrix-chebyshev-chebyshev-s-inequality-at-matrix'}
            id="chebyshev-chebyshev-s-inequality-at-matrix"
            title="Chebyshev's Inequality at a Glance"
            source="/probability/inequalities/chebyshev"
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
            id="chebyshev-pitfalls"
            title="Common pitfalls with Chebyshev's inequality"
            source="/probability/inequalities/chebyshev"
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
        title:`Chebyshev's Inequality FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Chebyshev&apos;s Inequality</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <LessonLinks url="/probability/inequalities/chebyshev" />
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