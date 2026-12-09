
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
//     "dice roll probability model",
//     "finite outcome model",
//     "categorical probability",
//     "discrete uniform distribution",
//     "six sided die probability",
//     "fair dice biased dice",
//     "multiple dice probability",
//     "dice roll random variable",
//     "multi-outcome experiment",
//     "finite probability model",
//     "repeated dice rolls",
//     "categorical randomness",
//     "dice probability distributions",
//     "probability model example"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is the dice roll probability model?",
//       answer: "The dice roll model represents a single random trial with a fixed, finite number of possible outcomes. Each trial produces exactly one outcome from mutually exclusive categories. It abstracts away physical details and keeps only the structure of a finite multi-outcome mechanism, typically with outcomes labeled 1 through 6."
//     },
//     obj2: {
//       question: "What assumptions does the dice roll model make?",
//       answer: "The model assumes: exactly one outcome occurs in each roll, all listed outcomes are mutually exclusive and exhaustive, the probability assigned to each outcome is fixed, and rolls are independent when repeated. These assumptions are part of the model definition—changing any of them produces a different model."
//     },
//     obj3: {
//       question: "How is the dice roll model different from the coin toss model?",
//       answer: "The dice roll model has more than two possible outcomes, introducing genuinely categorical behavior where outcomes are not ordered by default. Events naturally involve grouping and comparison rather than simple success-failure logic. It forms a bridge between binary models and more general discrete models."
//     },
//     obj4: {
//       question: "What distributions can be created from dice rolls?",
//       answer: "A single roll with uniform probabilities produces a discrete uniform distribution. Repeated rolls can create: sums producing triangular or normal-like shapes, counts of specific faces (binomial-type), maximum or minimum values, and aggregated values that approximate continuous distributions through rescaling."
//     },
//     obj5: {
//       question: "What is the dice roll model used for?",
//       answer: "The model is used for situations involving finite distinct categories from a single random mechanism: modeling categorical outcomes, sampling from finite populations, constructing discrete distributions, studying aggregation effects across trials, and providing a foundation for simulation and Monte Carlo methods."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Dice Roll Probability Model",
//       "description": "Learn the dice roll probability model: finite outcomes, categorical randomness, events, probability assignments, uniform distributions, and aggregations from repeated rolls.",
//       "url": "https://www.learnmathclass.com/probability/models/dice-roll",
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
//         "name": "Dice Roll Probability Model"
//       },
//       "teaches": [
//         "What the dice roll model represents: finite multi-outcome mechanism",
//         "Outcome space: finite set with more than two elements",
//         "Events: collections and groupings of outcomes",
//         "Probability assignment: non-negative values summing to 1",
//         "Model assumptions: exclusivity, fixed probabilities, independence",
//         "Random variables on dice roll: numerical assignments to outcomes",
//         "Distributions from single roll: discrete uniform distribution",
//         "Distributions from repeated rolls: sums, counts, extrema",
//         "Approximating continuous distributions through aggregation",
//         "Why dice roll matters: simplest categorical probability model"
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
//           "name": "Dice Roll Model",
//           "item": "https://www.learnmathclass.com/probability/models/dice-roll"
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
// - [Random Experiment](!/probability/definitions#random_experiment) — rolling a die is a standard random experiment
// - [Sample Space](!/probability/definitions#sample_space) — $\\Omega = \\{1,2,3,4,5,6\\}$ for a standard die
// - [Event](!/probability/definitions#event) — any subset of faces, e.g. rolling an even number
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — each face has probability $1/6$ for a fair die
// - [Discrete Uniform Distribution](!/probability/definitions#uniform_distribution_discrete) — the distribution of a fair die roll`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`What Is Being Modeled`,
//       content:`
// The dice roll model represents a single random trial with a fixed, finite number of possible outcomes.

// Each trial produces exactly one outcome, and no two outcomes can occur at the same time. The model does not depend on the physical act of rolling a die; it abstracts away all physical details and keeps only the structure of a finite multi-outcome mechanism.

// What distinguishes this model from simpler ones is not the presence of numbers, but the existence of several mutually exclusive categories generated by a single random experiment.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Outcome Space`,
//       content:`
// The outcome space of the dice roll model is a finite set containing more than two elements.

// Outcomes are often labeled using integers, such as
// - 1, 2, 3, 4, 5, 6

// These labels serve only to distinguish outcomes.  
// At this stage, they are not numerical measurements and carry no arithmetic meaning.

// The outcome space specifies **what can happen** in a single roll.
// Probabilities, numerical values, and interpretations are introduced only in later steps.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Events`,
//       content:`
// Events in the dice roll model are collections of outcomes selected from the outcome space.

// Because the outcome space contains several elements, events can be formed in many different ways, including:
// • single-outcome events
// • grouped outcomes
// • category-based events such as parity or range conditions

// Events describe **which outcomes are considered together** for a given question.
// They organize the outcome space without assigning probabilities or numerical values.

// This richer event structure is one of the main differences between the dice roll model and binary models.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Probability Assignment`,
//       content:`
// To complete the dice roll model, a probability is assigned to each outcome in the outcome space.

// Each outcome receives a non-negative number, and the total probability across all outcomes is equal to 1. These probabilities are part of the model definition and must be specified explicitly.

// In many introductory settings, all outcomes are assigned the same probability, producing a symmetric or "fair" model. This symmetry, however, is an assumption rather than a requirement. Unequal probabilities lead to a different, but equally valid, dice roll model.

// The probability assignment determines how likely each outcome is, independently of how the outcomes are labeled.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Assumptions`,
//       content:`
// The dice roll model is defined under a small set of explicit assumptions.

// • exactly one outcome occurs in each roll  
// • all listed outcomes are mutually exclusive and exhaustive  
// • the probability assigned to each outcome is fixed  
// • rolls are independent when the experiment is repeated  

// These assumptions are part of the model, not conclusions drawn from it.  
// Changing any of them produces a different model, even if the same outcome labels are used.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Random Variables on the Dice Roll Model`,
//       content:`
// Once the dice roll model is fixed, numerical quantities can be defined on top of it.

// A random variable assigns a number to each possible outcome of a roll.  
// Different choices of this assignment lead to different interpretations and uses of the same model.

// Common examples include:
// • using the outcome label itself as a numerical value
// • indicator variables for specific outcomes or groups of outcomes
// • category-based mappings such as even vs odd
// • transformed mappings such as thresholds or modular values

// The dice roll model does not privilege any particular random variable.  
// It provides a base on which many different measurements can be defined.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Distributions Directly Induced by a Single Roll`,
//       content:`
// When a random variable is defined on the dice roll model, its probability distribution is determined by the probabilities of the underlying outcomes.

// If the random variable assigns a distinct value to each outcome, the resulting distribution places probability mass on a finite set of points. In the symmetric case, this produces a discrete uniform distribution.

// Other choices of random variables may group several outcomes together or assign the same value to multiple faces. These mappings lead to categorical or degenerate distributions, depending on how outcomes are combined.

// At this level, the distributions reflect the finite, multi-outcome structure of a single roll.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Distributions Built from Repeated Dice Rolls`,
//       content:`
// Richer distributions appear when the dice roll model is repeated and outcomes from multiple rolls are combined.

// Each roll adds another categorical outcome, and sequences of rolls can be aggregated in different ways to define new random variables. The resulting distribution depends on **how** the outcomes are combined, not on the die itself.

// Common constructions include:
// • sums of multiple rolls
// • averages of rolls
// • counts of specific faces or groups of faces
// • maximum or minimum over several rolls

// These constructions produce a wide range of discrete distributions and provide natural links to topics such as convolution, multinomial models, and aggregation effects.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`Approximating Continuous Distributions`,
//       content:`
// Repeated dice rolls can also be combined to produce behavior that resembles continuous randomness.

// By aggregating many rolls and rescaling the results, the discrete nature of individual outcomes becomes less prominent. As the number of rolls increases, the distribution of the aggregated values smooths out and begins to resemble a continuous shape.

// In this way, continuous distributions can be approached as limits of experiments built from finite, multi-outcome randomness. The dice roll model therefore serves not only as a discrete model, but also as a practical foundation for simulation and approximation of continuous probabilistic behavior.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:`Why the Dice Roll Model Matters`,
//       content:`
// The dice roll model is the simplest probability model that captures randomness with more than two possible outcomes.

// It introduces genuinely categorical behavior, where outcomes are not ordered by default and where events naturally involve grouping and comparison rather than simple success–failure logic.

// Because of this, the dice roll model forms a bridge between binary models and more general discrete models. It provides a foundation for understanding categorical data, aggregation of outcomes, and the construction of complex probability distributions from finite sources of randomness.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:`Variations of the Dice Roll Model`,
//       content:`
// The basic dice roll model can be modified in several ways while preserving its finite multi-outcome structure.

// Common variations include:
// • assigning unequal probabilities to outcomes (biased dice)
// • changing the number of possible outcomes (dice with different numbers of faces)
// • conditioning outcomes on previous rolls
// • introducing stopping rules based on observed results

// Each variation defines a new probability model.  
// Although the outcome labels may look similar, the underlying assumptions and probability assignments are different.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:`What This Model Is Used For`,
//       content:`
// The dice roll model is used whenever a situation involves a finite set of distinct categories produced by a single random mechanism.

// Typical uses include:
// • modeling categorical outcomes
// • sampling from finite populations
// • constructing and combining discrete distributions
// • studying aggregation effects across repeated trials
// • providing a foundation for simulation and Monte Carlo methods

// Because it captures finite multi-outcome randomness in its simplest form, the dice roll model appears widely in probability theory, statistics, and applied modeling.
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
//     title: "Dice Roll Probability Model",
//     content: `
// The dice roll model describes a random mechanism in which a single trial produces one outcome from a finite set of distinct possibilities.

// Unlike binary models, this setting introduces randomness with multiple categories. Each outcome represents a separate case, and exactly one of them occurs on every trial.

// By allowing more than two outcomes, the dice roll model provides a basic framework for studying categorical randomness, grouping of events, and the probability distributions that arise from finite multi-outcome experiments.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Dice Roll Probability Model: Finite Multi-Outcome Randomness | Learn Math Class",
//         description: "Learn the dice roll probability model: finite outcomes, categorical randomness, events, probability assignments, uniform distributions, and aggregations from repeated rolls.",
//         keywords: keyWords.join(", "),
//         url: "/probability/models/dice-roll",
//         name: "Dice Roll Probability Model"
//       }
//     }
//   }
// }

// export default function DiceRollPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Dice Roll</h1>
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
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderOutcomeGrid from '@/app/utils/illustrations/probability/outcomes/outcomeGrid'
import diceSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/diceSampleSpaceDiagrams'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The dice roll as a probability model. The page sets out what is modeled, the outcome space, events and the probability assignment with its assumptions, then builds the random variables and distributions that come from one roll and from repeated rolls, up to approximating continuous distributions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="12" width="22" height="22" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><circle cx="18" cy="18" r="1.8" fill="#042C53"/><circle cx="23" cy="23" r="1.8" fill="#042C53"/><circle cx="28" cy="28" r="1.8" fill="#042C53"/><rect x="46" y="12" width="22" height="22" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><circle cx="52" cy="18" r="1.8" fill="#042C53"/><circle cx="62" cy="18" r="1.8" fill="#042C53"/><circle cx="52" cy="28" r="1.8" fill="#042C53"/><circle cx="62" cy="28" r="1.8" fill="#042C53"/><text x="40" y="26" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle">+</text><text x="40" y="56" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">sum = 7</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">36 outcomes</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Dice Roll Model at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"What it represents","values":{"c1":"a single random trial with a fixed, finite set of mutually exclusive outcomes","c2":"a standard six-sided die"}},{"id":"r2","name":"Outcome space","values":{"c1":"a finite set of labels distinguishing outcomes; no arithmetic meaning at this stage","c2":"&Omega; = {1, 2, 3, 4, 5, 6}"}},{"id":"r3","name":"Events","values":{"c1":"subsets of the outcome space — single outcomes, groupings, or category-based selections","c2":"&ldquo;even result&rdquo; = {2, 4, 6}"}},{"id":"r4","name":"Probability assignment","values":{"c1":"non-negative weights on each outcome that sum to 1","c2":"fair die: P(k) = 1/6 for every face"}},{"id":"r5","name":"Modeling assumptions","values":{"c1":"one outcome per roll, mutually exclusive & exhaustive, fixed probabilities, independent rolls","c2":"&ldquo;a fair die rolled repeatedly under identical conditions&rdquo;"}},{"id":"r6","name":"[Random variables](!/probability/random-variables)","values":{"c1":"numerical mappings on outcomes; different choices yield different measurements","c2":"X = face value; Y = 1$_{{even}}$; Z = face mod 3"}},{"id":"r7","name":"Distribution from one roll","values":{"c1":"finite-support discrete law; uniform when the model is symmetric","c2":"[discrete uniform](!/probability/distributions/discrete/uniform) on {1, …, 6}"}},{"id":"r8","name":"Distributions from repeated rolls","values":{"c1":"sums, counts, extrema, averages — aggregation produces richer shapes","c2":"sum of 2 dice → triangular on {2, 3, …, 12}"}}]};

// FeatureMatrix 2026-11-14: replaces the table constructionsTable ("Distributions Built from Repeated Dice Rolls"); converted from the table's own cells.
const fm_constructionsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Construction","features":[{"id":"c1","name":"What it produces","type":"text"},{"id":"c2","name":"Resulting shape or distribution","type":"text"}],"items":[{"id":"r1","name":"Sum of n rolls","values":{"c1":"total points obtained across n rolls","c2":"triangular for n = 2; bell-shaped as n grows (route to the normal limit)"}},{"id":"r2","name":"Count of a target face","values":{"c1":"how many times a specific face (or face group) appears","c2":"[binomial](!/probability/distributions/discrete/binomial)(n, p) with p equal to that face's probability"}},{"id":"r3","name":"Maximum or minimum of n rolls","values":{"c1":"extreme value across a sequence of rolls","c2":"an order-statistic distribution skewed toward the upper (or lower) faces"}},{"id":"r4","name":"Average of n rolls","values":{"c1":"mean points per roll","c2":"concentrates around the expected value as n grows (law of large numbers)"}}]};

// FeatureMatrix 2026-11-14: replaces the table assumptionsTable ("Assumptions"); converted from the table's own cells.
const fm_assumptionsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Assumption","features":[{"id":"c1","name":"What it states","type":"text"},{"id":"c2","name":"What violating it produces","type":"text"}],"items":[{"id":"r1","name":"Single outcome per roll","values":{"c1":"each roll produces exactly one outcome","c2":"a fundamentally different model (e.g. multi-result mechanisms)"}},{"id":"r2","name":"Mutually exclusive & exhaustive","values":{"c1":"outcomes don't overlap and cover every possibility","c2":"overlapping outcomes or unmodeled cases"}},{"id":"r3","name":"Fixed probabilities","values":{"c1":"each outcome has a probability set in advance, unchanging between rolls","c2":"time-varying or adaptive probability models"}},{"id":"r4","name":"Independence across rolls","values":{"c1":"outcomes of separate rolls don't influence each other","c2":"Markov-chain-like models with memory between trials"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve dice probability problems", href: "/probability/methods/dice-problems", desc: "Sums, doubles and \"at least one six\": list the ordered outcomes and count.", level: "applied", here: "#4" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite" },
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite" },
      { skill: "Solve coin toss probability problems", href: "/probability/methods/coin-problems", desc: "Heads and tails over several tosses: count the sequences, or use the binomial formula for a biased coin.", level: "applied" },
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
  const { pageTheorems } = await getPageRuleData('/probability/models/dice-roll')

  const keyWords = [
    "dice roll probability model",
    "finite outcome model",
    "categorical probability",
    "discrete uniform distribution",
    "six sided die probability",
    "fair dice biased dice",
    "multiple dice probability",
    "dice roll random variable",
    "multi-outcome experiment",
    "finite probability model",
    "repeated dice rolls",
    "categorical randomness",
    "dice probability distributions",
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single outcome per roll</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each roll produces exactly one outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a fundamentally different model (e.g. multi-result mechanisms)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mutually exclusive &amp; exhaustive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">outcomes don&apos;t overlap and cover every possibility</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">overlapping outcomes or unmodeled cases</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Fixed probabilities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each outcome has a probability set in advance, unchanging between rolls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">time-varying or adaptive probability models</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Independence across rolls</td>
      <td style="padding: 12px 15px; color: #34495e;">outcomes of separate rolls don&apos;t influence each other</td>
      <td style="padding: 12px 15px; color: #34495e;">Markov-chain-like models with memory between trials</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: 4 constructions from repeated rolls
  const constructionsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Construction</th>
      <th style="${tableHeaders.aggregation}">What it produces</th>
      <th style="${tableHeaders.aggregation}">Resulting shape or distribution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of n rolls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">total points obtained across n rolls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">triangular for n = 2; bell-shaped as n grows (route to the normal limit)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Count of a target face</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how many times a specific face (or face group) appears</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/distributions/discrete/binomial" style="${linkStyle}">binomial</a>(n, p) with p equal to that face&apos;s probability</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Maximum or minimum of n rolls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extreme value across a sequence of rolls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">an order-statistic distribution skewed toward the upper (or lower) faces</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Average of n rolls</td>
      <td style="padding: 12px 15px; color: #34495e;">mean points per roll</td>
      <td style="padding: 12px 15px; color: #34495e;">concentrates around the expected value as n grows (law of large numbers)</td>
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single random trial with a fixed, finite set of mutually exclusive outcomes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a standard six-sided die</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Outcome space</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a finite set of labels distinguishing outcomes; no arithmetic meaning at this stage</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = {1, 2, 3, 4, 5, 6}</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subsets of the outcome space &mdash; single outcomes, groupings, or category-based selections</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&ldquo;even result&rdquo; = {2, 4, 6}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability assignment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-negative weights on each outcome that sum to 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fair die: P(k) = 1/6 for every face</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modeling assumptions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one outcome per roll, mutually exclusive &amp; exhaustive, fixed probabilities, independent rolls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&ldquo;a fair die rolled repeatedly under identical conditions&rdquo;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/random-variables" style="${linkStyle}">Random variables</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical mappings on outcomes; different choices yield different measurements</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X = face value; Y = 1<sub>{even}</sub>; Z = face mod 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distribution from one roll</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite-support discrete law; uniform when the model is symmetric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/distributions/discrete/uniform" style="${linkStyle}">discrete uniform</a> on {1, &hellip;, 6}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Distributions from repeated rolls</td>
      <td style="padding: 12px 15px; color: #34495e;">sums, counts, extrema, averages &mdash; aggregation produces richer shapes</td>
      <td style="padding: 12px 15px; color: #34495e;">sum of 2 dice &rarr; triangular on {2, 3, &hellip;, 12}</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: "what is being modeled", "assumptions", "what distributions"
  // (two headings) and "what it is used for" each name their own h2. Kept
  // the coin-toss comparison — no heading mentions it, and this page owns it
  // as the generalization rather than the hub, since it is not a symmetric
  // pairing. The biased-die variation and the continuous limit both defer
  // to the coin-toss page, which already carries those lessons.
  // FAQ pass 2026-10-31: kept all three. Added the loaded-die weights (pitfall
  // under Probability Assignment; a calculation, not the biased-variation
  // lesson left to coin toss), the three dice that beat each other in turn
  // (fact box under Random Variables), a fair die from coin tosses (fact box
  // under Why the Dice Roll Model Matters) and the maximum of two dice (grid
  // figure under Distributions Built from Repeated Dice Rolls); no heading
  // asks any of them.
  const faqQuestions = {
    obj1: {
      question: "How is the dice roll model different from the coin toss model?",
      answer: "More than two outcomes, and that changes the kind of reasoning available. With two outcomes everything reduces to success-or-failure; with six, events involve grouping and comparison — “even”, “greater than four”, “not a one”. The outcomes are also categories rather than an ordered scale by default. It is the bridge from binary models to general discrete ones.",
      sectionId: "10"
    },
    obj2: {
      question: "Why isn't the sum of two dice uniform when each die is?",
      answer: "Because the sum can be reached in different numbers of ways. There is one way to make 2 and one to make 12, but six ways to make 7, so 7 is six times as likely. The uniformity belongs to the individual die; the distribution of the sum depends on how outcomes are combined, not on the die itself.",
      sectionId: "8"
    },
    obj3: {
      question: "Are the numbers on a die ordered, or just labels?",
      answer: "By default they are labels. The model treats the six outcomes as mutually exclusive categories, and nothing in it requires 3 to sit between 2 and 4. Order enters only when you define a random variable that uses it — a maximum, a sum, a comparison. The faces could be colors and the model would be unchanged.",
      sectionId: "2"
    },
    obj4: {
      question: "How do you assign probabilities to a loaded die?",
      answer: "Turn the description into weights and make them add up to $1$. For a die whose six is twice as likely as each other face, give the faces $1$ to $5$ the weight $q$ and the six $2q$; then $5q + 2q = 1$, so $q = \\frac{1}{7}$ and $P(6) = \\frac{2}{7}$. Keeping $\\frac{1}{6}$ for the other faces and doubling the six instead gives a total of $\\frac{7}{6}$, which is not a valid model.",
      sectionId: "4"
    },
    obj5: {
      question: "Can three dice each beat the next one in turn?",
      answer: "Yes. Dice marked 2, 2, 4, 4, 9, 9 and 1, 1, 6, 6, 8, 8 and 3, 3, 5, 5, 7, 7 all have mean $5$, yet the first beats the second, the second beats the third, and the third beats the first, each with probability $\\frac{5}{9}$. A win is decided pair by pair over the $36$ cells of the grid, and $20$ of them favour the winner each time, so the averages say nothing about who wins.",
      sectionId: "6"
    },
    obj6: {
      question: "Can you simulate a fair die with coin tosses?",
      answer: "Yes, but not with a fixed number of tosses. Every sequence of $k$ fair tosses has probability $\\frac{1}{2^k}$, so any rule turning $k$ tosses into a face gives it a probability $\\frac{m}{2^k}$, never $\\frac{1}{6}$. Tossing three coins, matching six of the eight results to the faces and starting again on the other two does work, at $4$ tosses on average, but no upper limit can be put on the number of tosses.",
      sectionId: "10"
    },
    obj7: {
      question: "What is the distribution of the larger of two dice?",
      answer: "$P(\\max = k) = \\frac{2k - 1}{36}$ for $k = 1, \\ldots, 6$. The maximum is at most $k$ exactly when both dice are, which is a $k$ by $k$ block of $k^2$ cells; removing the $(k - 1)^2$ cells where it is at most $k - 1$ leaves $2k - 1$. Larger faces are therefore more likely: $P(\\max = 1) = \\frac{1}{36}$, while $P(\\max = 6) = \\frac{11}{36}$, the same as the chance of at least one six.",
      sectionId: "8"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Dice Roll Probability Model",
      "description": "Learn the dice roll probability model: finite outcomes, categorical randomness, events, probability assignments, uniform distributions, and aggregations from repeated rolls.",
      "url": "https://www.learnmathclass.com/probability/models/dice-roll",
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
        "name": "Dice Roll Probability Model"
      },
      "teaches": [
        "What the dice roll model represents: finite multi-outcome mechanism",
        "Outcome space: finite set with more than two elements",
        "Events: collections and groupings of outcomes",
        "Probability assignment: non-negative values summing to 1",
        "Model assumptions: exclusivity, fixed probabilities, independence",
        "Random variables on dice roll: numerical assignments to outcomes",
        "Distributions from single roll: discrete uniform distribution",
        "Distributions from repeated rolls: sums, counts, extrema",
        "Approximating continuous distributions through aggregation",
        "Why dice roll matters: simplest categorical probability model"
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
          "name": "Dice Roll Model",
          "item": "https://www.learnmathclass.com/probability/models/dice-roll"
        }
      ]
    }
  }

  // Concept introduction (section 1, "What Is Being Modeled") — template D,
  // comparison. Running instance: a fair coin against a fair six-sided die.
  // Old obj1 text is kept in sectionsContent.obj1, unused; its three passages
  // are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciCompareTable = ciTableOpen(['', 'fair coin', 'fair six-sided die']) +
    ciRow(['possible outcomes', 'heads, tails', '1, 2, 3, 4, 5, 6']) +
    ciRow(['chance of each outcome', '1/2', '1/6'], { shade: true }) +
    ciRow(['a typical event', 'heads: 1/2', 'an even number, {2, 4, 6}: 3/6 = 1/2']) +
    ciRow(['how many different events', '2² = 4', '2⁶ = 64'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Random Experiment](!/probability/definitions#random_experiment) — rolling a die is a standard random experiment
- [Sample Space](!/probability/definitions#sample_space) — $\\Omega = \\{1,2,3,4,5,6\\}$ for a standard die
- [Event](!/probability/definitions#event) — any subset of faces, e.g. rolling an even number
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — each face has probability $1/6$ for a fair die
- [Discrete Uniform Distribution](!/probability/definitions#uniform_distribution_discrete) — the distribution of a fair die roll`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`What Is Being Modeled`,
      content:`
The dice roll model represents a single random trial with a fixed, finite number of possible outcomes.

Each trial produces exactly one outcome, and no two outcomes can occur at the same time. The model does not depend on the physical act of rolling a die; it abstracts away all physical details and keeps only the structure of a finite multi-outcome mechanism.

What distinguishes this model from simpler ones is not the presence of numbers, but the existence of several mutually exclusive categories generated by a single random experiment.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Outcome Space`,
      content:`
The outcome space of the dice roll model is a finite set containing more than two elements.

Outcomes are often labeled using integers, such as
- 1, 2, 3, 4, 5, 6

These labels serve only to distinguish outcomes.  
At this stage, they are not numerical measurements and carry no arithmetic meaning.

The outcome space specifies **what can happen** in a single roll.
Probabilities, numerical values, and interpretations are introduced only in later steps.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Events`,
      content:`
Events in the dice roll model are collections of outcomes selected from the outcome space.

Because the outcome space contains several elements, events can be formed in many different ways, including:
• single-outcome events
• grouped outcomes
• category-based events such as parity or range conditions

Events describe **which outcomes are considered together** for a given question.
They organize the outcome space without assigning probabilities or numerical values.

This richer event structure is one of the main differences between the dice roll model and binary models.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Probability Assignment`,
      content:`
To complete the dice roll model, a probability is assigned to each outcome in the outcome space.

`,
  contentAfterRule1: `

These probabilities are part of the model definition and must be specified explicitly.

@academic[pitfall,aside:true,width:35%:Weights that do not sum to 1
For a die whose six is twice as likely as each other face, taking $P(6) = \\frac{2}{6}$ and $\\frac{1}{6}$ for the rest gives a total of $\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}$. With weights $q$ and $2q$, $5q + 2q = 1$, so $q = \\frac{1}{7}$ and $P(6) = \\frac{2}{7}$.
[Read more](!#pitfall-weights-that-do-not-sum-to-1)]@

In many introductory settings, all outcomes are assigned the same probability, producing a symmetric or "fair" model. This symmetry, however, is an assumption rather than a requirement. Unequal probabilities lead to a different, but equally valid, dice roll model.

The probability assignment determines how likely each outcome is, independently of how the outcomes are labeled.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Assumptions`,
      content:`
The dice roll model is defined under a small set of explicit assumptions.

• exactly one outcome occurs in each roll  
• all listed outcomes are mutually exclusive and exhaustive  
• the probability assigned to each outcome is fixed  
• rolls are independent when the experiment is repeated  

These assumptions are part of the model, not conclusions drawn from it.  
Changing any of them produces a different model, even if the same outcome labels are used.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Random Variables on the Dice Roll Model`,
      content:`
Once the dice roll model is fixed, numerical quantities can be defined on top of it.

A random variable assigns a number to each possible outcome of a roll.  
Different choices of this assignment lead to different interpretations and uses of the same model.

Common examples include:
• using the outcome label itself as a numerical value
• indicator variables for specific outcomes or groups of outcomes
• category-based mappings such as even vs odd
• transformed mappings such as thresholds or modular values

The dice roll model does not privilege any particular random variable.  
It provides a base on which many different measurements can be defined.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Distributions Directly Induced by a Single Roll`,
      content:`
When a random variable is defined on the dice roll model, its probability distribution is determined by the probabilities of the underlying outcomes.

If the random variable assigns a distinct value to each outcome, the resulting distribution places probability mass on a finite set of points. In the symmetric case, this produces a discrete uniform distribution.

Other choices of random variables may group several outcomes together or assign the same value to multiple faces. These mappings lead to categorical or degenerate distributions, depending on how outcomes are combined.

At this level, the distributions reflect the finite, multi-outcome structure of a single roll.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Distributions Built from Repeated Dice Rolls`,
      content:`
Richer distributions appear when the dice roll model is repeated and outcomes from multiple rolls are combined.

Each roll adds another categorical outcome, and sequences of rolls can be aggregated in different ways to define new random variables. The resulting distribution depends on **how** the outcomes are combined, not on the die itself.

Common constructions include:
• sums of multiple rolls
• averages of rolls
• counts of specific faces or groups of faces
• maximum or minimum over several rolls

These constructions produce a wide range of discrete distributions and provide natural links to topics such as convolution, multinomial models, and aggregation effects.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Approximating Continuous Distributions`,
      content:`
Repeated dice rolls can also be combined to produce behavior that resembles continuous randomness.

By aggregating many rolls and rescaling the results, the discrete nature of individual outcomes becomes less prominent. As the number of rolls increases, the distribution of the aggregated values smooths out and begins to resemble a continuous shape.

In this way, continuous distributions can be approached as limits of experiments built from finite, multi-outcome randomness. The dice roll model therefore serves not only as a discrete model, but also as a practical foundation for simulation and approximation of continuous probabilistic behavior.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Why the Dice Roll Model Matters`,
      content:`
The dice roll model is the simplest probability model that captures randomness with more than two possible outcomes.

It introduces genuinely categorical behavior, where outcomes are not ordered by default and where events naturally involve grouping and comparison rather than simple success–failure logic.


Because of this, the dice roll model forms a bridge between binary models and more general discrete models. It provides a foundation for understanding categorical data, aggregation of outcomes, and the construction of complex probability distributions from finite sources of randomness.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:`Variations of the Dice Roll Model`,
      content:`
The basic dice roll model can be modified in several ways while preserving its finite multi-outcome structure.

Common variations include:
• assigning unequal probabilities to outcomes (biased dice)
• changing the number of possible outcomes (dice with different numbers of faces)
• conditioning outcomes on previous rolls
• introducing stopping rules based on observed results

Each variation defines a new probability model.  
Although the outcome labels may look similar, the underlying assumptions and probability assignments are different.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:`What This Model Is Used For`,
      content:`
The dice roll model is used whenever a situation involves a finite set of distinct categories produced by a single random mechanism.

Typical uses include:
• modeling categorical outcomes
• sampling from finite populations
• constructing and combining discrete distributions
• studying aggregation effects across repeated trials
• providing a foundation for simulation and Monte Carlo methods

Because it captures finite multi-outcome randomness in its simplest form, the dice roll model appears widely in probability theory, statistics, and applied modeling.
`,
      before:``,
      after:``,
      link:'',
  
    },
    summary:{
      title:`Dice Roll Model at a Glance`,
      content:`The page has built up the dice roll model layer by layer — from its finite outcome space and event structure through the probability assignment and modeling assumptions, then onto random variables and the distributions that single and repeated rolls induce. The table below collects these threads into a single reference card, pairing each aspect of the model with its concise statement and a concrete example.`,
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


    obj16:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip builds the model of the dice wrongly. Two dice give ordered pairs, $36$ of them; the weights of a biased die must add up to $1$; a face that has not appeared is not due; and at least one six has probability $1 - \\left(\\frac{5}{6}\\right)^2$, not $\\frac{1}{6} + \\frac{1}{6}$. Colouring the dice, adding the weights, or trying more dice catches each slip.`,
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
    title: "Dice Roll Probability Model",
    content: `
The dice roll model describes a random mechanism in which a single trial produces one outcome from a finite set of distinct possibilities.

Unlike binary models, this setting introduces randomness with multiple categories. Each outcome represents a separate case, and exactly one of them occurs on every trial.

By allowing more than two outcomes, the dice roll model provides a basic framework for studying categorical randomness, grouping of events, and the probability distributions that arise from finite multi-outcome experiments.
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
  const ogMaxL = { kind: 'dice', svgTitle: 'Two dice: maximum at most 3 is a 3 by 3 block of 9 cells; maximum exactly 4 is the L-shaped band of 7 cells around it',
    events: [{ label: 'max ≤ 3', test: (a, b) => Math.max(a, b) <= 3, color: 'f' }, { label: 'max = 4', test: (a, b) => Math.max(a, b) === 4, color: 'r' }],
    notes: [{ text: 'P(max ≤ 4) = 16/36' }, { text: 'P(max ≤ 3) = 9/36', color: 'f' }, { text: 'P(max = 4) = 7/36', color: 'r' }, { text: 'in general (2k − 1)/36' }],
    caption: 'The maximum of two rolls: square blocks and L-shaped bands' };
  const conceptIntroFigures = {
    compareTable: ciCompareTable,
  };

  const demoUnits = {
    u_2_0: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.none,
      caption: 'Two dice: 36 ordered outcomes',
      text: 'The outcome space has more than two elements: 36 ordered pairs, one per cell, with the row for the first die and the column for the second. The integer labels are convenient but carry no probability by themselves. Select events and count their cells on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    u_3_1: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.sum7,
      caption: 'Sum equals 7: six outcomes on the diagonal',
      text: 'The highlighted diagonal is an event: the six ordered pairs whose faces add to 7, with probability 6 over 36. Doubles, even sums and every other condition on the two faces pick out other groups of cells. Highlight them and compare their sizes on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    u_7_2: demoUnitFrame({
      svg: discretePmfDiagrams.discreteUniform,
      caption: 'Discrete uniform PMF, a = 1 to b = 6',
      text: 'The face value of a single fair die is a random variable with the discrete uniform distribution: six bars of equal height 1/6 at the values 1 to 6. Any other function of the roll, such as whether the face is even, induces a different distribution on the same model. Change the range and see the bars adjust on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    maxL: demoUnitFrame({
      svg: renderOutcomeGrid(ogMaxL),
      caption: 'The maximum of two rolls on the grid',
      text: 'Roll two dice and record the larger face. The maximum is at most 3 exactly when both dice are at most 3: the blue 3 by 3 block, 9 cells. It is at most 4 on the 4 by 4 block, 16 cells, so it equals 4 on the amber L-shaped band between them: 16 &#8722; 9 = 7 cells, P(max = 4) = 7/36. The same subtraction gives P(max = k) = (k&#178; &#8722; (k &#8722; 1)&#178;)/36 = (2k &#8722; 1)/36.',
    }),
  };

  // MistakeFix batch 18, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'ignoring-the-order-of-the-dice', name: `Ignoring the order of the dice`, errorAt: 0,
        what: `Two dice are rolled, and the outcomes are listed as unordered pairs of faces, so that a 1 with a 2 is one outcome however the dice fall. Each of these pairs is then given the same probability.`,
        wrong: [`There are $6$ doubles and $15$ pairs of different faces, $21$ in all, so
$$P(\\text{a 1 and a 2}) = \\frac{1}{21},$$
$$P(\\text{double six}) = \\frac{1}{21}$$`],
        right: [`The equally likely outcomes are the $36$ ordered cells. "A 1 and a 2" is the two cells (1, 2) and (2, 1); double six is the single cell (6, 6).`, `$$P(\\text{a 1 and a 2}) = \\frac{2}{36} = \\frac{1}{18},$$
$$P(\\text{double six}) = \\frac{1}{36}$$`],
        why: `The two dice look alike, so (1, 2) and (2, 1) seem to be the same result. Physically they are still two dice, and each way of landing is a separate outcome.`,
        check: `Colour the dice, one red and one blue. Every unordered pair of different faces then splits into two distinguishable results, giving $6 + 2 \\cdot 15 = 36$ outcomes, and only these $36$ are equally likely.` },
      { id: 'weights-that-do-not-sum-to-1', name: `Weights that do not sum to 1`, errorAt: 0,
        what: `A biased die is described in words, for example "a six is twice as likely as each other face", and the probabilities are written down by adjusting the fair values $\\frac{1}{6}$ without checking the total.`,
        wrong: [`$$P(6) = 2 \\cdot \\frac{1}{6} = \\frac{2}{6},$$
$$P(1) = \\dots = P(5) = \\frac{1}{6}$$`, `$$\\text{total} = 5 \\cdot \\frac{1}{6} + \\frac{2}{6} = \\frac{7}{6}$$`],
        right: [`Give each of the faces 1 to 5 the weight $q$ and the six the weight $2q$, and require the total to be $1$.`, `$$5q + 2q = 1$$`, `$$\\implies q = \\frac{1}{7}$$`, `$$P(1) = \\dots = P(5) = \\frac{1}{7},$$
$$P(6) = \\frac{2}{7}$$`],
        why: `The fair value $\\frac{1}{6}$ is so familiar that it is kept for the unchanged faces. Making one face more likely must make the others less likely, because the total is fixed at $1$.`,
        check: `Add all six probabilities before using them. Here $5 \\cdot \\frac{1}{7} + \\frac{2}{7} = 1$, and the ratio $P(6) : P(1) = 2 : 1$ is the one described.` },
      { id: 'expecting-a-missing-face-to-be-due', name: `Expecting a missing face to be due`, errorAt: 0,
        what: `A face has not appeared for many rolls, and its probability on the next roll is believed to have risen.`,
        wrong: [`After ten rolls without a six,
$$P(6 \\text{ on roll 11}) > \\frac{1}{6}$$`],
        right: [`Rolls are independent, so roll 11 has the same assignment as every other roll.`, `$$P(6 \\text{ on roll 11}) = \\frac{1}{6}$$`, `A stretch of ten rolls without a six is not rare: its probability is $\\left(\\frac{5}{6}\\right)^{10} \\approx 0.16$.`],
        why: `Over many rolls each face appears about one time in six, and this is read as the die making up for a shortage. The proportions settle because later rolls far outnumber the stretch, not because the die compensates for it.`,
        check: `Compare two sequences of eleven rolls that agree in the first ten and differ only in the last roll. Each has probability $\\left(\\frac{1}{6}\\right)^{11}$ for a fair die, so the earlier rolls give no reason to prefer any face next.` },
      { id: 'adding-the-chances-for-at-least-one-six', name: `Adding the chances for at least one six`, errorAt: 0,
        what: `The probability that at least one of two dice shows a six is found by adding the probability of a six on each die.`,
        wrong: [`$$P(\\text{at least one six}) = \\frac{1}{6} + \\frac{1}{6}$$
$$= \\frac{12}{36} = \\frac{1}{3}$$`],
        right: [`The only way to have no six is that neither die shows one, with probability $\\left(\\frac{5}{6}\\right)^2 = \\frac{25}{36}$.`, `$$P(\\text{at least one six}) = 1 - \\frac{25}{36} = \\frac{11}{36}$$`, `On the grid this is the row of the first die's 6 and the column of the second die's 6: $6 + 6 - 1 = 11$ cells.`],
        why: `Probabilities of events that cannot happen together do add, and "six on the first die" and "six on the second die" look like separate events. They can happen together, in the cell (6, 6), which the sum counts twice.`,
        check: `Try more dice. With seven dice the same addition gives $\\frac{7}{6}$, more than $1$, which no probability can be; the complement gives $1 - \\left(\\frac{5}{6}\\right)^7 \\approx 0.72$.` },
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
      faqQuestions,
      schemas,
      assumptionsTable,
      constructionsTable,
      summaryTable,
      seoData: {
        title: "Dice Roll Probability Model: Finite Multi-Outcome Randomness | Learn Math Class",
        description: "Learn the dice roll probability model: finite outcomes, categorical randomness, events, probability assignments, uniform distributions, and aggregations from repeated rolls.",
        keywords: keyWords.join(", "),
        url: "/probability/models/dice-roll",
        name: "Dice Roll Probability Model"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function DiceRollPage({ pageTheorems,  pitfallData,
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

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A coin has two faces; a die has six. Both are a single trial that ends in exactly one result.`,
        content: [
          `Rolling a die is tossing a coin with more possible results. The question is what the extra outcomes change.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `Side by side, the die has more outcomes, smaller chances for each, and far more events to ask about.`,
        content: [
          ciTable('compareTable'),
          `With six outcomes, questions like "even?", "more than 4?" or "a prime?" all make sense; the coin offers almost nothing to ask beyond which face came up.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `What changes is only the number of mutually exclusive outcomes — and with it, how rich the events can be.`,
        content: [
          `Each trial produces exactly one outcome, and no two outcomes can occur at the same time. The model does not depend on the physical act of rolling a die; it abstracts away all physical details and keeps only the structure of a finite multi-outcome mechanism.`,
          `What distinguishes this model from simpler ones is not the presence of numbers, but the existence of several mutually exclusive categories generated by a single random experiment.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **dice roll model** is a probability model of a single trial with a fixed, finite number of mutually exclusive outcomes, each given a probability, the probabilities adding up to $1$.`,
        formula: [
          `The dice roll model represents a single random trial with a fixed, finite number of possible outcomes.`,
        ],
        footer: `So a fair die is a dice roll model with six outcomes of probability $\\frac{1}{6}$ each, and a spinner with eight equal sectors is one with eight outcomes.`,
      },
      {
        id: 'kind',
        lead: `It is the general finite model, and the coin toss model is its two-outcome case.`,
        content: [
          `Any experiment with a list of possible results — a spinner, a draw from a bag, an answer on a survey — fits it, with the [coin toss model](!/probability/models/coin-toss) as the smallest instance.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The outcomes need not be equally likely, and the labels need not be numbers.`,
        content: `A loaded die still fits the model, and so does a die with colours instead of dots. The outcomes themselves are listed in [outcome space](!/probability/models/dice-roll#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the outcome space, events, the probabilities, rolling more than one die, and the distributions that follow.`,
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
          `@academic[pitfall,aside:true,width:35%:Ignoring the order of the dice
Listing two dice as 21 unordered pairs, each with probability $\\frac{1}{21}$, makes "a 1 and a 2" as likely as double six. In the grid "a 1 and a 2" fills two cells and double six one, so the probabilities are $\\frac{2}{36} = \\frac{1}{18}$ and $\\frac{1}{36}$.
[Read more](!#pitfall-ignoring-the-order-of-the-dice)]@

With two dice, an outcome records the face of the first die and the face of the second die, in that order. A 3 on the first die with a 5 on the second sits in a different cell from a 5 on the first die with a 3 on the second. For fair dice, each of the 36 cells carries the same probability, $\\frac{1}{36}$.`,
          `Events in this model are groups of these cells.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-u_3_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_3_1 }} />,
          `The probability assignment gives each cell its weight.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve dice probability problems](!/probability/methods/dice-problems) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-dice-roll-assumptions-matrix'}
            id="dice-roll-assumptions-matrix"
            title="Assumptions"
            source="/probability/models/dice-roll"
            related={false}
          >
            <FeatureMatrix data={fm_assumptionsTable} />
          </DiagramFrame>,
          `@academic[pitfall,aside:true,width:35%:Expecting a missing face to be due
After ten rolls without a six, a six seems due, so the next roll is given $P(6) > \\frac{1}{6}$. Rolls are independent: the next roll still has $P(6) = \\frac{1}{6}$, whatever the earlier rolls showed.
[Read more](!#pitfall-expecting-a-missing-face-to-be-due)]@

Long stretches without a given face are an ordinary part of repeated rolling. In ten rolls of a fair die, no six appears at all with probability $\\left(\\frac{5}{6}\\right)^{10} \\approx 0.16$, about one time in six. Under the independence assumption, each roll in such a stretch is a new trial with the same probability assignment as the first roll.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          `
The faces of a die need not carry the numbers 1 to 6: any six numbers can be written on them, and each choice is a random variable on the same six equally likely outcomes. A die marked 2, 2, 4, 4, 9, 9 has faces summing to 30, so its mean is 5, the same as a die marked 1, 1, 6, 6, 8, 8. Rolling two such dice and asking which shows the larger number compares the two random variables over the 36 cells of the grid, one pair of faces at a time.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-u_7_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_7_2 }} />,
          `Repeated rolls build richer distributions.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-dice-roll-distributions-built-repeated-matrix'}
            id="dice-roll-distributions-built-repeated-matrix"
            title="Distributions Built from Repeated Dice Rolls"
            source="/probability/models/dice-roll"
            related={false}
          >
            <FeatureMatrix data={fm_constructionsTable} />
          </DiagramFrame>,
                  <div key={'unit-maxL'} dangerouslySetInnerHTML={{ __html: demoUnits.maxL }} />,
            `Larger faces are more likely as the maximum: P(max = 6) = 11/36, P(max = 1) = 1/36.`,
          `@academic[pitfall,aside:true,width:35%:Adding the chances for at least one six
Adding $\\frac{1}{6}$ for each die gives $P(\\text{at least one six}) = \\frac{1}{6} + \\frac{1}{6} = \\frac{12}{36}$, counting the cell (6, 6) twice. The event has 11 cells, so its probability is $\\frac{11}{36}$.
[Read more](!#pitfall-adding-the-chances-for-at-least-one-six)]@

The maximum also answers questions about a single face. The larger of the two faces is 6 exactly when at least one die shows a 6, so this event is the row of the grid where the first die shows 6 together with the column where the second die shows 6. Its probability is the number of cells in that row and column, divided by 36.`,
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
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:sectionsContent.summary.link,
        content:[
          sectionsContent.summary.content,
          <DiagramFrame
            key={'feature-matrix-dice-roll-dice-roll-model-matrix'}
            id="dice-roll-dice-roll-model-matrix"
            title="Dice Roll Model at a Glance"
            source="/probability/models/dice-roll"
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
            id="dice-roll-pitfalls"
            title="Common pitfalls with dice rolls"
            source="/probability/models/dice-roll"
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
        title:`Dice Roll Model FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Dice Roll</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <LessonLinks url="/probability/models/dice-roll" />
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