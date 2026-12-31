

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
//     "coin toss probability model",
//     "binary probability model",
//     "Bernoulli trial",
//     "heads tails probability",
//     "two outcome model",
//     "coin flip model",
//     "fair coin unfair coin",
//     "repeated coin toss",
//     "binomial from coin toss",
//     "fundamental probability model",
//     "discrete binary model",
//     "coin toss random variable",
//     "simulate with coin toss",
//     "probability model example"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is the coin toss probability model?",
//       answer: "The coin toss model represents a random mechanism with two possible outcomes produced in a single trial. It abstracts away all physical details and retains only the binary nature of the outcome, typically labeled Heads and Tails. The model is defined entirely by its possible outcomes and their assigned probabilities."
//     },
//     obj2: {
//       question: "What assumptions does the coin toss model make?",
//       answer: "The coin toss model assumes: exactly one outcome occurs in each trial, the two outcomes are mutually exclusive, the probabilities assigned to the outcomes are fixed, and the mechanism has no memory of previous trials. These assumptions define the scope of the model—changing any of them creates a different model."
//     },
//     obj3: {
//       question: "How do you get different distributions from the coin toss model?",
//       answer: "Different distributions arise by defining different random variables on the model or by repeating tosses. A single toss produces simple binary distributions. Repeated tosses allow counting successes (binomial), measuring waiting times (geometric), detecting patterns, or approximating continuous distributions through aggregation and rescaling."
//     },
//     obj4: {
//       question: "What's the difference between the coin toss model and a Bernoulli trial?",
//       answer: "A Bernoulli trial is a single execution of a binary random experiment, while the coin toss model is the mathematical framework describing such an experiment. The coin toss is the most common example of a Bernoulli trial, defining the outcome space, events, and probability assignment for a two-outcome mechanism."
//     },
//     obj5: {
//       question: "Why is the coin toss model fundamental in probability?",
//       answer: "The coin toss is the smallest fully specified non-trivial probability model, containing a complete outcome space, clear probability assignment, and independence when repeated. It serves as a basic component for more complex constructions—many probability models can be reduced to, approximated by, or simulated using sequences of coin tosses."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Coin Toss Probability Model",
//       "description": "Learn the coin toss probability model: binary outcomes, events, probability assignments, random variables, and distributions from single and repeated tosses. Foundation for Bernoulli trials and binomial models.",
//       "url": "https://www.learnmathclass.com/probability/models/coin-toss",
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
//         "name": "Coin Toss Probability Model"
//       },
//       "teaches": [
//         "What the coin toss model represents: binary random mechanism",
//         "Outcome space: two mutually exclusive outcomes (Heads/Tails)",
//         "Events: collections of outcomes of interest",
//         "Probability assignment: how probabilities are distributed",
//         "Model assumptions: exclusivity, fixed probabilities, no memory",
//         "Random variables on coin toss: indicator variables, binary encodings",
//         "Distributions from single toss: simplest non-degenerate distribution",
//         "Distributions from repeated tosses: binomial, geometric, patterns",
//         "Approximating continuous distributions with coin tosses",
//         "Why coin toss is fundamental: minimal structure, maximum reusability"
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
//           "name": "Probability Models",
//           "item": "https://www.learnmathclass.com/probability/models"
//         },
//         {
//           "@type": "ListItem",
//           "position": 4,
//           "name": "Coin Toss Model",
//           "item": "https://www.learnmathclass.com/probability/models/coin-toss"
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
// - [Random Experiment](!/probability/definitions#random_experiment) — the coin toss is the canonical random experiment
// - [Sample Space](!/probability/definitions#sample_space) — $\\Omega = \\{H, T\\}$ for a single toss
// - [Event](!/probability/definitions#event) — any subset of outcomes across one or more tosses
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — each face has probability $1/2$ for a fair coin
// - [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — a single coin toss is a Bernoulli experiment`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`What Is Being Modeled`,
//       content:`
// The coin toss model represents a random mechanism with two possible outcomes produced in a single trial.

// The model does not describe the physical act of tossing a coin.  
// It abstracts away all physical details and retains only the binary nature of the outcome.

// Each trial produces exactly one outcome, and no additional information is carried over from the process itself.  
// The model is therefore defined entirely by its possible outcomes and their assigned probabilities.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Outcome Space`,
//       content:`
// The coin toss model has a finite outcome space consisting of two elements.

// These outcomes are usually labeled for convenience, for example:
// • Heads
// • Tails

// The labels themselves have no mathematical meaning.  
// They simply distinguish the two possible results of the experiment.

// At this stage, the model specifies only **what can happen**.
// No probabilities or numerical values are attached yet.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Events`,
//       content:`
// [Events](!/probability/events) in the coin toss model are collections of outcomes drawn from the outcome space.

// With two possible outcomes, the possible events include:
// • the event that the outcome is Heads
// • the event that the outcome is Tails
// • the event that some outcome occurs
// • the event that no outcome occurs

// [Events](!/probability/events) describe **which outcomes are of interest**, not how likely they are.
// At this level, the model organizes outcomes into meaningful groups without assigning probabilities.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Probability Assignment`,
//       content:`
// To complete the coin toss model, probabilities are assigned to the two outcomes.

// Each outcome is given a number between 0 and 1, representing how likely it is to occur, with the total probability equal to 1.

// In many cases, the probabilities are chosen symmetrically, assigning the same value to both outcomes.  
// However, the model does not require symmetry — unequal probabilities are equally valid and define a different model.

// These probabilities are not inferred from the outcomes.  
// They are part of the model's definition and must be specified in advance.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Assumptions`,
//       content:`
// The coin toss model relies on a small set of explicit assumptions.

// • exactly one outcome occurs in each trial  
// • the two outcomes are mutually exclusive  
// • the probabilities assigned to the outcomes are fixed  
// • the mechanism has no memory of previous trials  

// These assumptions define the scope of the model.  
// If any of them are changed or removed, the resulting model is different, even if the same outcome labels are reused.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Random Variables on the Coin Toss Model`,
//       content:`
// Once the model is fixed, numerical quantities can be defined on top of it.

// A random variable assigns a number to each outcome of the coin toss.  
// Different choices of this assignment lead to different interpretations and uses of the same model.

// Common constructions include:
// • indicator variables that mark one outcome as success
// • binary encodings such as 0 and 1
// • signed encodings such as −1 and 1

// The coin toss model itself does not prescribe any particular random variable.  
// It serves as a base on which many different measurements can be defined.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Distributions Directly Induced by a Single Toss`,
//       content:`
// When a [random variable](!/probability/random-variables) is defined on the coin toss model, its probability [distribution](!/probability/distributions) follows immediately.

// For a binary encoding of the outcomes, the resulting distribution assigns probability to two numerical values.  
// This is the simplest non-degenerate probability distribution and serves as a basic building block in probability theory.

// Other choices of random variables may collapse both outcomes to the same number, producing a distribution concentrated at a single point.

// At this level, the coin toss produces distributions that reflect the two-outcome structure of a single trial.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Distributions Built from Repeated Coin Tosses`,
//       content:`
// More complex distributions arise when the coin toss model is repeated and outcomes from multiple trials are combined.

// Each repetition adds another binary outcome, and the sequence of tosses can be used to define new random variables.  
// Different ways of combining these outcomes lead to different distributions.

// Typical constructions include:
// • counting how many times a chosen outcome occurs
// • measuring how long it takes for a specific outcome to appear
// • detecting patterns or runs within the sequence
// • grouping binary sequences into numerical values

// Although the underlying model remains a sequence of coin tosses, the resulting distributions can vary widely.  
// They depend entirely on how the outcomes are aggregated and measured, not on the coin itself.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`Approximating Continuous Distributions`,
//       content:`
// Repeated coin tosses can also be used to construct experiments whose outcomes behave like continuous random variables.

// By combining long sequences of binary outcomes and rescaling the resulting values, it is possible to produce distributions that closely resemble continuous ones.  
// As the number of tosses increases, the discrete structure becomes less visible, and smooth probability shapes emerge.

// In this way, continuous distributions can be viewed as limits or approximations of experiments built from simple binary randomness.

// The coin toss model therefore serves not only as a source of discrete distributions, but also as a foundation for simulating and approximating continuous probabilistic behavior.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:`Why the Coin Toss Model Is Fundamental`,
//       content:`
// The coin toss model is the smallest probability model that is fully specified and non-trivial.

// It contains:
// • a complete outcome space
// • a clear probability assignment
// • independence when repeated

// Because of this, it can be reused as a basic component in more complex constructions.  
// Many probability models can be reduced to, approximated by, or simulated using sequences of coin tosses.

// For this reason, the coin toss is not treated as a special case, but as a foundational source of randomness on which larger models are built.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:`Variations of the Coin Toss Model`,
//       content:`
// The basic coin toss model can be modified in several ways while keeping its core structure.

// Common variations include:
// • changing the probabilities of the two outcomes (biased coin)
// • repeating the toss a fixed number of times
// • stopping the experiment based on a condition
// • allowing dependence between successive tosses

// Each variation defines a new model, even though the same outcome labels may be reused.  
// These variations serve as entry points to more advanced probability models and distributions.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`What This Model Is Used For`,
//       content:`
// The coin toss model is used whenever a situation can be reduced to two possible alternatives.

// Typical uses include:
// • modeling success–failure experiments
// • serving as a building block for more complex probability models
// • generating and simulating discrete distributions
// • approximating continuous distributions through aggregation
// • providing a base for Monte Carlo methods

// Because of its simplicity and flexibility, the coin toss model appears repeatedly across probability theory, statistics, and simulation, even when the original problem has no obvious connection to coins.
// `,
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
//     title: "Coin Toss Probability Model",
//     content: `
// The coin toss is the simplest setting in which randomness can be isolated and studied in full detail.

// It describes a mechanism with exactly two possible outcomes, produced by a single trial.  
// Nothing about the physical coin is essential here — only the existence of a binary random outcome.

// Because of its minimal structure, the coin toss serves as a foundational probability model.  
// From this basic source of randomness, more complex experiments can be constructed, allowing a wide range of probability distributions to be generated, analyzed, and simulated.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Coin Toss Probability Model: Binary Outcomes and Distributions | Learn Math Class",
//         description: "Learn the coin toss probability model: binary outcomes, events, probability assignments, random variables, and distributions from single and repeated tosses. Foundation for Bernoulli trials and binomial models.",
//         keywords: keyWords.join(", "),
//         url: "/probability/models/coin-toss",
//         name: "Coin Toss Probability Model"
//       }
//     }
//   }
// }

// export default function CoinTossPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Coin Toss</h1>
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



// tables-optimized: v4 | 2026-05-22 | 3 tables (obj5 aggregation, obj8 aggregation, summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import coinSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/coinSampleSpaceDiagrams'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="22" r="6" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><text x="14" y="25" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-weight="700">H</text><circle cx="27" cy="22" r="6" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><text x="27" y="25" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-weight="700">T</text><circle cx="40" cy="22" r="6" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><text x="40" y="25" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-weight="700">H</text><circle cx="53" cy="22" r="6" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><text x="53" y="25" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-weight="700">H</text><circle cx="66" cy="22" r="6" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><text x="66" y="25" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-weight="700">T</text><text x="40" y="50" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">2&#8319; sequences</text><text x="40" y="64" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">P(k heads) = C(n,k)/2&#8319;</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Coin Toss Model at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"What it represents","values":{"c1":"a random mechanism with exactly two possible outcomes in a single trial","c2":"a single Bernoulli experiment"}},{"id":"r2","name":"Outcome space","values":{"c1":"a finite set with exactly two labels distinguishing the outcomes","c2":"&Omega; = {H, T}"}},{"id":"r3","name":"Events","values":{"c1":"subsets of the outcome space — including the certain and impossible events","c2":"{H}, {T}, &Omega;, ∅"}},{"id":"r4","name":"Probability assignment","values":{"c1":"two non-negative weights summing to 1; symmetry is an assumption, not a requirement","c2":"fair coin: P(H) = P(T) = 1/2; biased: P(H) = p, P(T) = 1 − p"}},{"id":"r5","name":"Modeling assumptions","values":{"c1":"single outcome, mutually exclusive, fixed probabilities, memoryless across trials","c2":"a fair coin tossed repeatedly under identical conditions"}},{"id":"r6","name":"[Random variables](!/probability/random-variables)","values":{"c1":"numerical mappings on the two outcomes; different choices give different measurements","c2":"X = 1$_{{H}}$; binary {0, 1}; signed {−1, +1}"}},{"id":"r7","name":"Distribution from one toss","values":{"c1":"the simplest non-degenerate distribution — probability mass on two values","c2":"Bernoulli(p)"}},{"id":"r8","name":"Distributions from repeated tosses","values":{"c1":"counts, waiting times, patterns, and grouped values produce richer distributions","c2":"binomial (counts), geometric (waiting), continuous-uniform approximations (grouped bits)"}}]};

// FeatureMatrix 2026-11-14: replaces the table constructionsTable ("Distributions Built from Repeated Coin Tosses"); converted from the table's own cells.
const fm_constructionsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Construction","features":[{"id":"c1","name":"What it measures","type":"text"},{"id":"c2","name":"Resulting distribution","type":"text"}],"items":[{"id":"r1","name":"Count of a chosen outcome","values":{"c1":"how many times a specific outcome occurs in n tosses","c2":"[binomial](!/probability/distributions/discrete/binomial)(n, p)"}},{"id":"r2","name":"Waiting time","values":{"c1":"number of tosses until a specific outcome first appears","c2":"[geometric](!/probability/distributions/discrete/geometric)(p)"}},{"id":"r3","name":"Patterns or runs","values":{"c1":"consecutive streaks or specific sequences within the toss history","c2":"run-length distributions; pattern-matching laws"}},{"id":"r4","name":"Grouping into a number","values":{"c1":"interpret a binary sequence as bits of a single value","c2":"discrete uniform on a power-of-two grid; approaches continuous uniform as length grows"}}]};

// FeatureMatrix 2026-11-14: replaces the table assumptionsTable ("Assumptions"); converted from the table's own cells.
const fm_assumptionsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Assumption","features":[{"id":"c1","name":"What it states","type":"text"},{"id":"c2","name":"What violating it produces","type":"text"}],"items":[{"id":"r1","name":"Single outcome per trial","values":{"c1":"each toss produces exactly one of the two outcomes","c2":"multi-result or ambiguous-outcome mechanisms (different model)"}},{"id":"r2","name":"Mutual exclusivity","values":{"c1":"the two outcomes cannot occur simultaneously","c2":"overlapping outcomes — no longer a binary mechanism"}},{"id":"r3","name":"Fixed probabilities","values":{"c1":"each outcome has a probability specified in advance, unchanging across trials","c2":"time-varying or adaptive probability models"}},{"id":"r4","name":"No memory across trials","values":{"c1":"past tosses don't influence future tosses (independence)","c2":"Markov-chain-like models, runs models, or path-dependent processes"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve coin toss probability problems", href: "/probability/methods/coin-problems", desc: "Heads and tails over several tosses: count the sequences, or use the binomial formula for a biased coin.", level: "applied", here: "#4" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite" },
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite" },
      { skill: "Solve dice probability problems", href: "/probability/methods/dice-problems", desc: "Sums, doubles and \"at least one six\": list the ordered outcomes and count.", level: "applied" },
    ] },
    { title: "Distribution methods", items: [
      { skill: "Find a binomial probability", href: "/probability/distributions/methods/binomial-probability", desc: "Count successes in $n$ independent trials: name $n$, $p$ and the values of $k$, then add PMF terms or use the complement.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/models/coin-toss')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/models/coin-toss')

  const keyWords = [
    "coin toss probability model",
    "binary probability model",
    "Bernoulli trial",
    "heads tails probability",
    "two outcome model",
    "coin flip model",
    "fair coin unfair coin",
    "repeated coin toss",
    "binomial from coin toss",
    "fundamental probability model",
    "discrete binary model",
    "coin toss random variable",
    "simulate with coin toss",
    "probability model example"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // obj5 — aggregation: 4 modeling assumptions × what they state × effect of violation
  const assumptionsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Assumption</th>
      <th style="${tableHeaders.aggregation}">What it states</th>
      <th style="${tableHeaders.aggregation}">What violating it produces</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single outcome per trial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each toss produces exactly one of the two outcomes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-result or ambiguous-outcome mechanisms (different model)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mutual exclusivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the two outcomes cannot occur simultaneously</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">overlapping outcomes &mdash; no longer a binary mechanism</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Fixed probabilities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each outcome has a probability specified in advance, unchanging across trials</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">time-varying or adaptive probability models</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">No memory across trials</td>
      <td style="padding: 12px 15px; color: #34495e;">past tosses don&apos;t influence future tosses (independence)</td>
      <td style="padding: 12px 15px; color: #34495e;">Markov-chain-like models, runs models, or path-dependent processes</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: 4 constructions from repeated tosses
  const constructionsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Construction</th>
      <th style="${tableHeaders.aggregation}">What it measures</th>
      <th style="${tableHeaders.aggregation}">Resulting distribution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Count of a chosen outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how many times a specific outcome occurs in n tosses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/distributions/discrete/binomial" style="${linkStyle}">binomial</a>(n, p)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Waiting time</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of tosses until a specific outcome first appears</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/distributions/discrete/geometric" style="${linkStyle}">geometric</a>(p)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Patterns or runs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">consecutive streaks or specific sequences within the toss history</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">run-length distributions; pattern-matching laws</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Grouping into a number</td>
      <td style="padding: 12px 15px; color: #34495e;">interpret a binary sequence as bits of a single value</td>
      <td style="padding: 12px 15px; color: #34495e;">discrete uniform on a power-of-two grid; approaches continuous uniform as length grows</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone — 8 aspects × statement × example
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it represents</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a random mechanism with exactly two possible outcomes in a single trial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single Bernoulli experiment</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Outcome space</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a finite set with exactly two labels distinguishing the outcomes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = {H, T}</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subsets of the outcome space &mdash; including the certain and impossible events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{H}, {T}, &Omega;, &empty;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability assignment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two non-negative weights summing to 1; symmetry is an assumption, not a requirement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fair coin: P(H) = P(T) = 1/2; biased: P(H) = p, P(T) = 1 &minus; p</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modeling assumptions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single outcome, mutually exclusive, fixed probabilities, memoryless across trials</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a fair coin tossed repeatedly under identical conditions</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/random-variables" style="${linkStyle}">Random variables</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical mappings on the two outcomes; different choices give different measurements</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X = 1<sub>{H}</sub>; binary {0, 1}; signed {&minus;1, +1}</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distribution from one toss</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the simplest non-degenerate distribution &mdash; probability mass on two values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Bernoulli(p)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Distributions from repeated tosses</td>
      <td style="padding: 12px 15px; color: #34495e;">counts, waiting times, patterns, and grouped values produce richer distributions</td>
      <td style="padding: 12px 15px; color: #34495e;">binomial (counts), geometric (waiting), continuous-uniform approximations (grouped bits)</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: "what is being modeled", "assumptions", "how you get
  // different distributions" and "why it is fundamental" each name their own
  // h2. Kept the Bernoulli-trial question — no heading anywhere mentions
  // Bernoulli — and added the two consequences the Variations and
  // Approximation sections state without ever asking. The no-memory
  // assumption defers to the law of large numbers, which owns the
  // gambler's fallacy. Three, not padded.
  // FAQ pass 2026-10-31: kept all three. Added whether a real toss is 50/50
  // (fact box under What Is Being Modeled), von Neumann's fair result from a
  // biased coin (fact box under Probability Assignment) and five heads in ten
  // tosses (pitfall under Distributions Built from Repeated Coin Tosses); no
  // heading asks any of them. Streaks under Assumptions left out, as the
  // no-memory topic stays with the law of large numbers.
  const faqQuestions = {
    obj1: {
      question: "What's the difference between the coin toss model and a Bernoulli trial?",
      answer: "A Bernoulli trial is one execution of a two-outcome experiment; the coin toss model is the mathematical framework describing such an experiment — its outcome space, its events, and its probability assignment. The coin toss is the canonical instance of a Bernoulli trial, which is why the two names get used interchangeably even though one is a run and the other a specification.",
      sectionId: "10"
    },
    obj2: {
      question: "Is a biased coin the same model as a fair one?",
      answer: "No — it is a different model, even though the outcome labels are identical. The probability assignment is part of the model's definition, so changing it produces a new model with new consequences. The same applies to repeating the toss, stopping on a condition, or allowing dependence between tosses: each is a separate model wearing familiar labels.",
      sectionId: "11"
    },
    obj3: {
      question: "Can coin tosses produce a continuous distribution?",
      answer: "Not exactly, but arbitrarily closely. Combine long sequences of binary outcomes and rescale the result, and the discrete steps get finer until smooth shapes emerge. Continuous distributions can be viewed as limits of experiments built entirely from binary randomness — which is why simulations reach continuous behavior from nothing more than repeated coin flips.",
      sectionId: "9"
    },
    obj4: {
      question: "Is a real coin toss exactly 50/50?",
      answer: "Not quite. A flipped coin wobbles as it spins, so a coin caught in the hand shows the face it started on slightly more often: Diaconis, Holmes and Montgomery predicted about 51% in 2007, and 350,757 recorded flips in 2023 gave 50.8%. Heads and tails overall still came out at 50.0% each, so the lean is toward the starting face, not toward heads. The model keeps none of this physics, only two labels and their probabilities.",
      sectionId: "1"
    },
    obj5: {
      question: "How do you get a fair result from a biased coin?",
      answer: "Toss it twice: call HT heads, call TH tails, and start again after HH or TT. If $P(H) = p$, then HT and TH both have probability $p(1 - p)$, so the result is exactly fair for every $0 < p < 1$, even when $p$ is unknown. The cost is extra tosses, since every HH and TT is thrown away. The trick is John von Neumann's, from 1951.",
      sectionId: "4"
    },
    obj6: {
      question: "Do ten coin tosses usually give five heads?",
      answer: "No. Five is the most likely count, but $P(5 \\text{ heads}) = \\frac{252}{1024} \\approx 0.246$, so about three times in four the count is something else. The counts $4$ and $6$ each have probability $\\frac{210}{1024} \\approx 0.205$, almost as much, and the five counts from $3$ to $7$ together carry about $0.89$. The expected count, $5$, marks the centre of the distribution, not a result that usually happens exactly.",
      sectionId: "8"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Coin Toss Probability Model",
      "description": "Learn the coin toss probability model: binary outcomes, events, probability assignments, random variables, and distributions from single and repeated tosses. Foundation for Bernoulli trials and binomial models.",
      "url": "https://www.learnmathclass.com/probability/models/coin-toss",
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
        "name": "Coin Toss Probability Model"
      },
      "teaches": [
        "What the coin toss model represents: binary random mechanism",
        "Outcome space: two mutually exclusive outcomes (Heads/Tails)",
        "Events: collections of outcomes of interest",
        "Probability assignment: how probabilities are distributed",
        "Model assumptions: exclusivity, fixed probabilities, no memory",
        "Random variables on coin toss: indicator variables, binary encodings",
        "Distributions from single toss: simplest non-degenerate distribution",
        "Distributions from repeated tosses: binomial, geometric, patterns",
        "Approximating continuous distributions with coin tosses",
        "Why coin toss is fundamental: minimal structure, maximum reusability"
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
          "name": "Probability Models",
          "item": "https://www.learnmathclass.com/probability/models"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Coin Toss Model",
          "item": "https://www.learnmathclass.com/probability/models/coin-toss"
        }
      ]
    }
  }

  // Concept introduction (section 1, "What Is Being Modeled") — template A,
  // definition last. Running instance: four two-outcome situations (coin,
  // free throw, quality check, newborn). Old obj1 text is kept in
  // sectionsContent.obj1, unused; its three passages and the component's
  // fact-aside-and-mechanics item are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciTwoTable = ciTableOpen(['situation', 'the two outcomes', 'their probabilities']) +
    ciRow(['tossing a fair coin', 'heads, tails', '1/2 and 1/2'], { color: '#2563EB', cols: [2] }) +
    ciRow(['a basketball free throw', 'in, miss', 'about 0.7 and 0.3'], { shade: true }) +
    ciRow(['checking one part off a line', 'fine, defective', 'about 0.98 and 0.02']) +
    ciRow(['the sex of a newborn', 'boy, girl', 'about 0.51 and 0.49'], { shade: true, last: true }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Random Experiment](!/probability/definitions#random_experiment) — the coin toss is the canonical random experiment
- [Sample Space](!/probability/definitions#sample_space) — $\\Omega = \\{H, T\\}$ for a single toss
- [Event](!/probability/definitions#event) — any subset of outcomes across one or more tosses
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — each face has probability $1/2$ for a fair coin
- [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — a single coin toss is a Bernoulli experiment`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`What Is Being Modeled`,
      content:`
The coin toss model represents a random mechanism with two possible outcomes produced in a single trial.

The model does not describe the physical act of tossing a coin.  
It abstracts away all physical details and retains only the binary nature of the outcome.

Each trial produces exactly one outcome, and no additional information is carried over from the process itself.  
The model is therefore defined entirely by its possible outcomes and their assigned probabilities.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Outcome Space`,
      content:`
The coin toss model has a finite outcome space consisting of two elements.

These outcomes are usually labeled for convenience, for example:
• Heads
• Tails

The labels themselves have no mathematical meaning.  
They simply distinguish the two possible results of the experiment.

At this stage, the model specifies only **what can happen**.
No probabilities or numerical values are attached yet.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Events`,
      content:`
[Events](!/probability/events) in the coin toss model are collections of outcomes drawn from the outcome space.

With two possible outcomes, the possible events include:
• the event that the outcome is Heads
• the event that the outcome is Tails
• the event that some outcome occurs
• the event that no outcome occurs

[Events](!/probability/events) describe **which outcomes are of interest**, not how likely they are.
At this level, the model organizes outcomes into meaningful groups without assigning probabilities.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Probability Assignment`,
      content:`
To complete the coin toss model, probabilities are assigned to the two outcomes.

`,
  contentAfterRule1: `

In many cases, the probabilities are chosen symmetrically, assigning the same value to both outcomes.  
However, the model does not require symmetry — unequal probabilities are equally valid and define a different model.

These probabilities are not inferred from the outcomes.  
They are part of the model's definition and must be specified in advance.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Assumptions`,
      content:`
The coin toss model relies on a small set of explicit assumptions.

• exactly one outcome occurs in each trial  
• the two outcomes are mutually exclusive  
• the probabilities assigned to the outcomes are fixed  
• the mechanism has no memory of previous trials  

These assumptions define the scope of the model.  
If any of them are changed or removed, the resulting model is different, even if the same outcome labels are reused.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Random Variables on the Coin Toss Model`,
      content:`
Once the model is fixed, numerical quantities can be defined on top of it.

A random variable assigns a number to each outcome of the coin toss.  
Different choices of this assignment lead to different interpretations and uses of the same model.

Common constructions include:
• [indicator variables](!/probability/indicators) that mark one outcome as success
• binary encodings such as 0 and 1
• signed encodings such as −1 and 1

The coin toss model itself does not prescribe any particular random variable.  
It serves as a base on which many different measurements can be defined.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Distributions Directly Induced by a Single Toss`,
      content:`
When a [random variable](!/probability/random-variables) is defined on the coin toss model, its probability [distribution](!/probability/distributions) follows immediately.

For a binary encoding of the outcomes, the resulting distribution assigns probability to two numerical values.  
This is the simplest non-degenerate probability distribution and serves as a basic building block in probability theory.

Other choices of random variables may collapse both outcomes to the same number, producing a distribution concentrated at a single point.

At this level, the coin toss produces distributions that reflect the two-outcome structure of a single trial.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Distributions Built from Repeated Coin Tosses`,
      content:`
More complex distributions arise when the coin toss model is repeated and outcomes from multiple trials are combined.

Each repetition adds another binary outcome, and the sequence of tosses can be used to define new random variables.  
Different ways of combining these outcomes lead to different distributions.

Typical constructions include:
• counting how many times a chosen outcome occurs
• measuring how long it takes for a specific outcome to appear
• detecting patterns or runs within the sequence
• grouping binary sequences into numerical values

Although the underlying model remains a sequence of coin tosses, the resulting distributions can vary widely.  
They depend entirely on how the outcomes are aggregated and measured, not on the coin itself.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Approximating Continuous Distributions`,
      content:`@fact[balls-through-pins-make-a-bell]@

Repeated coin tosses can also be used to construct experiments whose outcomes behave like continuous random variables.

By combining long sequences of binary outcomes and rescaling the resulting values, it is possible to produce distributions that closely resemble continuous ones.  
As the number of tosses increases, the discrete structure becomes less visible, and smooth probability shapes emerge.

In this way, continuous distributions can be viewed as limits or approximations of experiments built from simple binary randomness.

The coin toss model therefore serves not only as a source of discrete distributions, but also as a foundation for simulating and approximating continuous probabilistic behavior.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Why the Coin Toss Model Is Fundamental`,
      content:`
The coin toss model is the smallest probability model that is fully specified and non-trivial.

It contains:
• a complete outcome space
• a clear probability assignment
• independence when repeated

Because of this, it can be reused as a basic component in more complex constructions.  
Many probability models can be reduced to, approximated by, or simulated using sequences of coin tosses.

For this reason, the coin toss is not treated as a special case, but as a foundational source of randomness on which larger models are built.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:`Variations of the Coin Toss Model`,
      content:`
The basic coin toss model can be modified in several ways while keeping its core structure.

Common variations include:
• changing the probabilities of the two outcomes (biased coin)
• repeating the toss a fixed number of times
• stopping the experiment based on a condition
• allowing dependence between successive tosses

Each variation defines a new model, even though the same outcome labels may be reused.  
These variations serve as entry points to more advanced probability models and distributions.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`What This Model Is Used For`,
      content:`
The coin toss model is used whenever a situation can be reduced to two possible alternatives.

Typical uses include:
• modeling success–failure experiments
• serving as a building block for more complex probability models
• generating and simulating discrete distributions
• approximating continuous distributions through aggregation
• providing a base for Monte Carlo methods

Because of its simplicity and flexibility, the coin toss model appears repeatedly across probability theory, statistics, and simulation, even when the original problem has no obvious connection to coins.
`,
      before:``,
      after:``,
      link:'',
  
    },
    summary:{
      title:`Coin Toss Model at a Glance`,
      content:`The page has built up the coin toss model layer by layer &mdash; from its two-element outcome space and event structure through the probability assignment and modeling assumptions, then onto random variables and the distributions that single and repeated tosses induce. The table below collects these threads into a single reference card, pairing each aspect of the model with its concise statement and a concrete example.`,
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
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip misreads what the tosses produce. The outcomes are sequences, not counts of heads; overlapping events are not added; a streak does not make the other face due; and the most likely count of heads is not the result that usually happens. Checking that the probabilities add up to $1$ and stay below $1$, or comparing two sequences that differ only in the last toss, catches each slip.`,
      link:'',
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Coin Toss Probability Model",
    content: `
The coin toss is the simplest setting in which randomness can be isolated and studied in full detail.

It describes a mechanism with exactly two possible outcomes, produced by a single trial.  
Nothing about the physical coin is essential here — only the existence of a binary random outcome.

Because of its minimal structure, the coin toss serves as a foundational probability model.  
From this basic source of randomness, more complex experiments can be constructed, allowing a wide range of probability distributions to be generated, analyzed, and simulated.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const mdPx = (k, w) => k / w * 388;
  const mdSumMax = [].concat(
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => ({ from: 0, to: (6 - Math.abs(s - 7)) / 36, color: 'f', dx: mdPx(s, 13) - 4 })),
    [1, 2, 3, 4, 5, 6].map((k) => ({ from: 0, to: (2 * k - 1) / 36, color: 'r', dx: mdPx(k, 13) + 4 })));
  const mdBin = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c / 2 ** n; };
  const mdCoinBars = Array.from({ length: 41 }, (_, k) => ({ from: 0, to: mdBin(40, k), color: 'f', dx: mdPx(k, 40) })).filter((b) => b.to > 0.001);
  const fpCoinNormal = { kind: 'pieces', svgTitle: 'Number of heads in 40 fair tosses, bars, with the normal density of mean 20 and standard deviation 3.16 drawn over them', xRange: [0, 40], yRange: [0, 0.15], xStep: 5, yStep: 1, xLetter: 'heads',
    pieces: [{ fn: (x) => Math.exp(-((x - 20) ** 2) / 20) / Math.sqrt(20 * Math.PI), from: 5, to: 35, ends: [null, null], color: 'r', label: { text: 'normal, mean 20, sd √10', x: 25, y: 0.09, pos: 'e' } }],
    yBars: mdCoinBars,
    notes: [{ x: 1, y: 0.14, text: '40 tosses: 2⁴⁰ sequences', pos: 'e' }, { x: 1, y: 0.127, text: 'bars: P(k heads)', pos: 'e', color: 'f' }, { x: 1, y: 0.114, text: 'P(20 heads) ≈ 0.125', pos: 'e', color: 'f' }],
    caption: 'Counting heads in many tosses: a smooth bell appears' };
  const conceptIntroFigures = {
    twoTable: ciTwoTable,
  };

  const demoUnits = {
    u_2_0: demoUnitFrame({
      svg: coinSampleSpaceDiagrams.none,
      caption: 'Three tosses: the eight outcomes',
      text: 'For a single toss the outcome space has two elements; repeating the toss three times gives the eight ordered sequences shown here, each equally likely under the fair-coin assignment. The labels are conveniences and could be replaced by any two symbols. Select events and count their sequences on the',
      href: '/probability/visual-tools/coin-toss',
      linkText: 'coin toss sample space explorer',
    }),
    u_3_1: demoUnitFrame({
      svg: coinSampleSpaceDiagrams.majority,
      caption: 'Majority heads: four of the eight sequences',
      text: 'An event is a collection of outcomes: the highlighted sequences are those with at least two heads, and its probability is the count 4 over 8. Any subset of the grid, including the empty set and the whole grid, is an event. Highlight other collections on the',
      href: '/probability/visual-tools/coin-toss',
      linkText: 'coin toss sample space explorer',
    }),
    u_8_2: demoUnitFrame({
      svg: discretePmfDiagrams.binomial,
      caption: 'Binomial PMF, n = 10, p = 0.5: heads in ten tosses',
      text: 'Repeating the toss and counting heads produces the binomial distribution: ten tosses give eleven possible counts with the bars peaking at 5. Each bar collects all the sequences with the same number of heads. Change n and p and watch the pattern of bars respond on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    coinNormal: demoUnitFrame({
      svg: renderFunctionPlotV4(fpCoinNormal),
      caption: 'A bell curve from coin tosses',
      text: 'Toss a fair coin 40 times and count the heads. The count is discrete, a whole number from 0 to 40, and its probabilities are the blue bars. Their outline already follows the smooth amber curve: the normal density with mean 20 and standard deviation &#8730;10 &#8776; 3.16. P(20 heads) &#8776; 0.125, almost exactly the curve\'s peak height 0.126.',
    }),
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'counting-heads-instead-of-sequences', name: `Counting heads instead of sequences`, errorAt: 0,
        what: `Three fair tosses are summarised by the number of heads, and the four possible counts are treated as the outcomes of the experiment, each with the same probability.`,
        wrong: [`The counts are $0, 1, 2, 3$, so
$$P(\\text{two heads}) = \\frac{1}{4}$$`],
        right: [`The outcomes are the eight ordered sequences, each with probability $\\frac{1}{8}$. Two heads occur in HHT, HTH and THH, so
$$P(\\text{two heads}) = \\frac{3}{8}$$`],
        why: `The question asks about a count, so the counts look like the natural list of outcomes. But a count can be reached by several sequences, and the probability is shared out over sequences, not over counts.`,
        check: `Add up the probabilities of all counts. From the sequences they are $\\frac{1}{8}, \\frac{3}{8}, \\frac{3}{8}, \\frac{1}{8}$, which sum to $1$; the middle counts must be more likely than the extreme ones, since HHH and TTT are single sequences.` },
      { id: 'adding-the-chances-of-overlapping-events', name: `Adding the chances of overlapping events`, errorAt: 0,
        what: `The probability that at least one of several tosses shows heads is found by adding the probability of heads for each toss.`,
        wrong: [`For three tosses,
$$P(\\text{at least one head}) = \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} = \\frac{3}{2}$$`],
        right: [`The only sequence with no head is TTT, so
$$P(\\text{at least one head}) = 1 - P(TTT)$$
$$= 1 - \\frac{1}{8} = \\frac{7}{8}$$`],
        why: `Within a single toss, heads and tails are mutually exclusive, and their probabilities add. "Heads on the first toss" and "heads on the second toss" are not exclusive: both hold for HHT, so adding counts that sequence twice.`,
        check: `A probability can never exceed $1$, and $\\frac{3}{2}$ does. Counting directly also works: seven of the eight sequences contain at least one head.` },
      { id: 'expecting-a-streak-to-end', name: `Expecting a streak to end`, errorAt: 0,
        what: `After a run of the same face, the other face is believed to be due, and the next toss is given a higher probability for it.`,
        wrong: [`After HHHHH, tails "must" come soon, so
$$P(T \\text{ on toss 6}) > \\frac{1}{2}$$`],
        right: [`The mechanism has no memory, so toss 6 has the same assignment as every other toss.`, `$$P(T \\text{ on toss 6}) = \\frac{1}{2}$$`, `Both six-toss sequences HHHHHT and HHHHHH have probability $\\left(\\frac{1}{2}\\right)^6 = \\frac{1}{64}$.`],
        why: `Over many tosses the proportion of heads settles near $\\frac{1}{2}$, and this is read as the coin correcting earlier imbalances. The proportion settles because later tosses outnumber the early streak, not because the coin compensates for it.`,
        check: `Write out the two sequences that differ only in the last toss and compare their probabilities. If they are equal, the streak gives no reason to prefer either face.` },
      { id: 'expecting-exactly-half-heads', name: `Expecting exactly half heads`, errorAt: 0,
        what: `Because the most likely count of heads in ten fair tosses is $5$, that count is taken as the result that normally happens.`,
        wrong: [`"ten tosses usually give five heads", so
$$P(5 \\text{ heads}) \\text{ is close to } 1$$`],
        right: [`Five heads can occur in $\\binom{10}{5} = 252$ of the $2^{10} = 1024$ sequences, so
$$P(5 \\text{ heads}) = \\frac{252}{1024} \\approx 0.246$$`, `The count is not $5$ with probability about $0.754$.`],
        why: `The expected number of heads, $10 \\cdot \\frac{1}{2} = 5$, is confused with a count that is likely to occur exactly. The expected value describes the centre of the distribution, not a single likely result.`,
        check: `Compare the bar at $5$ with its neighbours. The bars at $4$ and $6$ each carry $\\frac{210}{1024} \\approx 0.205$, almost as much as the bar at $5$, so no single count dominates.` },
    ],
  };

  return {
    props: {
      pageFactData,
      pageTheorems,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      assumptionsTable,
      constructionsTable,
      summaryTable,
      seoData: {
        title: "Coin Toss Probability Model: Binary Outcomes and Distributions | Learn Math Class",
        description: "Learn the coin toss probability model: binary outcomes, events, probability assignments, random variables, and distributions from single and repeated tosses. Foundation for Bernoulli trials and binomial models.",
        keywords: keyWords.join(", "),
        url: "/probability/models/coin-toss",
        name: "Coin Toss Probability Model"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }
const FACT_COMPONENTS = {}

export default function CoinTossPage({ pageTheorems, pageFactData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  assumptionsTable,
  constructionsTable,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A coin toss, a free throw, a check on one part: each ends in exactly one of two results.`,
        content: [
          `The situations have nothing physical in common, yet each asks the same question: which of two things happened, and how likely was each?`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Stripped down, each situation is just two labelled outcomes and a probability for each.`,
        content: [
          ciTable('twoTable'),
          `Only the probabilities differ from row to row. The fair coin is the special case where both are $\\frac{1}{2}$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `What matters is which of the two outcomes occurs and how likely each is; every physical detail drops away.`,
        content: [
          `The model does not describe the physical act of tossing a coin.  
It abstracts away all physical details and retains only the binary nature of the outcome.`,
          `Each trial produces exactly one outcome, and no additional information is carried over from the process itself.  
The model is therefore defined entirely by its possible outcomes and their assigned probabilities.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **coin toss model** is a probability model of a single trial with exactly two possible outcomes, each given a probability, the two adding up to $1$.`,
        formula: [
          `The coin toss model represents a random mechanism with two possible outcomes produced in a single trial.`,
        ],
        footer: `So a free throw that goes in $70\\%$ of the time is a coin toss model with probabilities $0.7$ and $0.3$.`,
      },
      {
        id: 'kind',
        lead: `It is the simplest probability model there is, and the building block for repeated trials.`,
        content: [
          `
A real toss is a mechanical event. The coin leaves the thumb with some upward speed and some spin, and from that moment its flight is fixed by physics: which face is up when it is caught depends only on those starting conditions. Differences in speed and spin too small for a hand to control decide the result, and this is why the outcome looks random. The model keeps none of this, only two labels and the probabilities given to them.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The two outcomes need not be equally likely; "coin toss" names the shape of the model, not a fair coin.`,
        content: `A biased coin, a weighted die read as "six or not six", or a test that is right $95\\%$ of the time all fit the model. Its two outcomes are named in [outcome space](!/probability/models/coin-toss#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the outcome space, events, the probabilities, repeated tosses, and the distributions they lead to.`,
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
                  <div key={'unit-u_2_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_2_0 }} />,
          `@academic[pitfall,aside:true,width:35%:Counting heads instead of sequences
Treating the counts 0, 1, 2 and 3 heads as four equally likely outcomes of three tosses gives $P(\\text{two heads}) = \\frac{1}{4}$. Two heads covers three sequences, HHT, HTH and THH, so $P(\\text{two heads}) = \\frac{3}{8}$.
[Read more](!#pitfall-counting-heads-instead-of-sequences)]@

With three tosses, an outcome is a whole sequence such as HTH, recording the face of the first, second and third toss in that order. Sequences that contain the same number of heads, like HTT and TTH, are still different outcomes of the experiment. The fair-coin assignment gives each of the eight sequences the same probability, $\\frac{1}{8}$.`,
          `Events in this model are exactly the groups of such sequences.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-u_3_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_3_1 }} />,
          `@academic[pitfall,aside:true,width:35%:Adding the chances of overlapping events
Adding $\\frac{1}{2}$ for each toss gives $P(\\text{at least one head}) = \\frac{3}{2}$ for three tosses, more than 1, because sequences such as HHT are counted more than once. Only TTT has no head, so the answer is $1 - \\frac{1}{8} = \\frac{7}{8}$.
[Read more](!#pitfall-adding-the-chances-of-overlapping-events)]@

Events can also be described toss by toss. "Heads on the first toss" holds for the four sequences that begin with H, and "heads on the second toss" for the four with H in second place. Both of these events hold for HHT and for HHH, and the event "at least one head" collects every sequence in which any of the three tosses shows heads.`,
          `The probability assignment is what turns these counts into probabilities.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-axiom-nonnegativity'} id="axiom-nonnegativity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          `
A biased coin with $P(H) = p$ still keeps one symmetry. Tossed twice, it gives HH with probability $p^2$ and TT with probability $(1 - p)^2$, and these differ whenever $p \\neq \\frac{1}{2}$. The two mixed sequences behave differently: HT has probability $p(1 - p)$ and TH has probability $(1 - p)p$, the same number for every value of $p$.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve coin toss probability problems](!/probability/methods/coin-problems) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-coin-toss-assumptions-matrix'}
            id="coin-toss-assumptions-matrix"
            title="Assumptions"
            source="/probability/models/coin-toss"
            related={false}
          >
            <FeatureMatrix data={fm_assumptionsTable} />
          </DiagramFrame>,
          `@academic[pitfall,aside:true,width:35%:Expecting a streak to end
After five heads in a row, tails seems due, so the next toss is given $P(T) > \\frac{1}{2}$. The coin has no memory: the next toss still has $P(T) = \\frac{1}{2}$, and HHHHHT and HHHHHH each have probability $\\frac{1}{64}$.
[Read more](!#pitfall-expecting-a-streak-to-end)]@

The last assumption becomes visible when the coin is tossed many times in a row. Long sequences contain streaks: in 100 fair tosses, a run of at least five identical faces appears with probability about $0.97$. The model treats every toss in such a run as a new trial, with the same probability assignment as the first toss of the experiment.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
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
          <DiagramFrame
            key={'feature-matrix-coin-toss-distributions-built-repeated-matrix'}
            id="coin-toss-distributions-built-repeated-matrix"
            title="Distributions Built from Repeated Coin Tosses"
            source="/probability/models/coin-toss"
            related={false}
          >
            <FeatureMatrix data={fm_constructionsTable} />
          </DiagramFrame>,
                  <div key={'unit-u_8_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_8_2 }} />,
          `@academic[pitfall,aside:true,width:35%:Expecting exactly half heads
Treating 5 heads, the most likely count, as the usual result of ten fair tosses overrates it: $P(5 \\text{ heads}) = \\frac{252}{1024} \\approx 0.246$. About three times in four, the count is not 5.
[Read more](!#pitfall-expecting-exactly-half-heads)]@

The binomial bars for ten tosses are tallest at 5, the count equal to half the number of tosses. The neighbouring counts 4 and 6 are close behind, and the five bars from 3 to 7 together carry $\\frac{912}{1024} \\approx 0.89$ of the probability. The count of heads is spread over several values around the middle, not fixed at one.`,
          `Longer runs approximate continuous behaviour, as the next section shows.`,
          `@academic[punchline:Counting, waiting and pattern-spotting on the same tosses give different distributions: the measurement shapes the result, not the coin.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
                  <div key={'unit-coinNormal'} dangerouslySetInnerHTML={{ __html: demoUnits.coinNormal }} />,
          `With more tosses, rescaled to the standardized count, the bars match the curve ever more closely.`,
          `@academic[punchline:Continuous randomness can be approached as closely as needed with nothing but repeated two-way choices.]@`,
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
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:sectionsContent.summary.link,
        content:[
          sectionsContent.summary.content,
          <DiagramFrame
            key={'feature-matrix-coin-toss-coin-toss-model-matrix'}
            id="coin-toss-coin-toss-model-matrix"
            title="Coin Toss Model at a Glance"
            source="/probability/models/coin-toss"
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
            id="coin-toss-pitfalls"
            title="Common pitfalls with coin tosses"
            source="/probability/models/coin-toss"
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
        title:`Coin Toss Model FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Coin Toss</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}/>
   <LessonLinks url="/probability/models/coin-toss" />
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