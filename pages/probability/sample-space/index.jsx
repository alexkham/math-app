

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
//     'sample space',
//     'sample space probability',
//     'sample space definition',
//     'outcomes in probability',
//     'possible outcomes',
//     'finite sample space',
//     'infinite sample space',
//     'continuous sample space',
//     'discrete sample space',
//     'Omega notation',
//     'types of sample spaces',
//     'events as subsets',
//     'sample space and events',
//     'listing outcomes probability'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is a sample space in probability?",
//       answer: "The sample space is the complete collection of all possible outcomes a scenario can produce. Every outcome that can happen belongs to it, and anything that cannot happen is not included. Each outcome represents one full, specific result of the situation. For example, rolling a die has sample space {1, 2, 3, 4, 5, 6}."
//     },
//     obj2: {
//       question: "What are the different types of sample spaces?",
//       answer: "Sample spaces fall into three categories: finite sample spaces with a limited number of outcomes (like rolling a die: {1,2,3,4,5,6}), countably infinite sample spaces where outcomes can be listed in sequence (like {1,2,3,...}), and uncountable or continuous sample spaces where outcomes fill an interval (like [0,∞) for measuring time)."
//     },
//     obj3: {
//       question: "How do events relate to the sample space?",
//       answer: "Events are built directly from the sample space as subsets that collect the outcomes we care about. If the sample space describes everything that can happen, an event selects specific outcomes where something particular happens. For example, with die roll sample space {1,2,3,4,5,6}, the event 'roll an even number' is the subset {2,4,6}."
//     },
//     obj4: {
//       question: "What properties must a sample space have?",
//       answer: "A sample space must: include every outcome that can occur in the scenario, exclude outcomes that cannot occur, have mutually exclusive outcomes (only one outcome happens per trial), be collectively exhaustive (something from the set must occur), and allow events to be formed as subsets. These properties ensure probabilities behave consistently."
//     },
//     obj5: {
//       question: "How do you represent a sample space?",
//       answer: "Sample spaces can be represented using: explicit lists for small finite spaces {1,2,3,4,5,6}, ordered pairs for multi-step experiments like {(H,H), (H,T), (T,H), (T,T)}, intervals for continuous outcomes like [0,1], set-builder notation {x : 0 ≤ x ≤ 10}, or Cartesian products for combining spaces. The representation depends on the scenario and size of the outcome set."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Sample Space",
//       "description": "Learn sample space in probability: definition, notation, types (finite, infinite, continuous), listing outcomes, properties, relationship to events, and practical examples.",
//       "url": "https://www.learnmathclass.com/probability/sample-space",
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
//         "name": "Sample Space"
//       },
//       "teaches": [
//         "Definition: complete collection of all possible outcomes",
//         "Notation: Ω for sample space, ω for single outcome, set notation",
//         "Types: finite, countably infinite, uncountable/continuous",
//         "Listing and representing outcomes: explicit lists, pairs, intervals",
//         "Properties: exhaustive, mutually exclusive, complete",
//         "Relationship to events: events as subsets of sample space",
//         "Sample space in practice: dice, coins, measurements, time",
//         "Common mistakes: incomplete outcomes, wrong order, mixed types",
//         "Connections: events, probability, random variables, independence"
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
//           "name": "Sample Space",
//           "item": "https://www.learnmathclass.com/probability/sample-space"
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
// - [Random Experiment](!/probability/definitions#random_experiment) — a process whose outcome is uncertain
// - [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ of all possible outcomes
// - [Elementary Event](!/probability/definitions#elementary_event) — an event containing exactly one outcome
// - [Event](!/probability/definitions#event) — a subset $A \\subseteq \\Omega$ of the sample space
// - [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ assigning values in $[0,1]$ to events
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — events each assigned equal probability`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     definition:{
//       title:`Definition of Sample Space`,
//       content:`
// The sample space is the complete collection of all possible outcomes a scenario can produce. Every outcome that can happen belongs to it, and anything that cannot happen is not included.

// Each outcome represents one full, specific result of the situation. Together, these outcomes form the background on which events are defined and probabilities are assigned.

// **Examples**:
// Rolling a die → {1, 2, 3, 4, 5, 6}
//  Tossing two coins → {HH, HT, TH, TT}
//  Measuring a persons height → all real numbers in an interval (for example, [0, 3] meters)
// `,
//       before:``,
//       after:``,
  
  
//     },
//     notation:{
//       title:`Useful Notation
// `,
//       content:`
//       Before working with sample spaces in probability, a few standard symbols are used to describe outcomes and the sets they belong to:

// $\(\\Omega\)$ — the sample space (the set of all possible outcomes)
//  $\(\\omega\)$ — a single outcome (an element of $\(\\Omega\))$
//  \{\ \} — explicit listing of outcomes for finite sample spaces
//  Set-builder notation, e.g. $\(\\{x : x > 0\\}\)$
//  Intervals for continuous outcomes, e.g. $\([0,\\infty)\)$
//  Cartesian products for multi-step scenarios, e.g. $\(\\Omega = A \\times B\)$
//  Events as subsets of the sample space: $\(A \\subseteq \\Omega\)$

// These symbols will appear throughout the page whenever we describe outcomes or refer to parts of the sample space.

// `,
//       before:``,
//       after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,
  
//     },
  
//     types:{
  
//       title:`Types of Sample Spaces`,
//       content:`
// Different scenarios produce different kinds of sample spaces. They generally fall into a few common categories:

// - **Finite sample spaces:** a limited number of outcomes, e.g. rolling a die  
//   $\(\\Omega = \{1,2,3,4,5,6\}\)$

// - **Countably infinite sample spaces:** outcomes can be listed in sequence, e.g. number of trials until first success  
//   $\(\\Omega = \{1,2,3,\\ldots\}\)$

// - **Uncountable or continuous sample spaces:** outcomes fill an interval or region, e.g. measuring time or height  
//   $\(\\Omega = [0,\\infty)\)$

// These categories help determine how probabilities are assigned and what tools are used to work with the sample space.
// `,
//       before:``,
//       after:``,
  
//     },
//     outcomes:{
//       title:`Listing and Representing Outcomes`,
//       content:`
// Once the sample space is identified, it can be written in different ways depending on the scenario and the size of the outcome set:

// - **Explicit lists** for small finite spaces, e.g.  
//   $\(\\Omega = \{1,2,3,4,5,6\}\)$

// - **Ordered pairs** for multi-step experiments, e.g. two coin tosses  
//   $\(\\Omega = \{(H,H), (H,T), (T,H), (T,T)\}\)$

// - **Sequences or tuples** when more than two components are involved, e.g. three dice  
//   $\(\\Omega = \{(x_1, x_2, x_3) : x_i \in \{1,\ldots,6\}\}\)$

// - **Intervals** when outcomes vary continuously, e.g. a measurement  
//   $\(\\Omega = [0,1]\)$

// - **Set-builder notation** for describing outcomes by a rule, e.g.  
//   $\(\\Omega = \{x : 0 \le x \le 10\}\)$

// - **Cartesian products** for combining simpler spaces, e.g.  
//   $\(\\Omega = A \\times B\)$

// These representations make it easier to see how outcomes are organized and how events will be formed from them.
// `,
//       before:``,
//       after:``,
  
//     },
//     properties:{
//       title:`Properties of a Sample Space`,
//       content:`
// A sample space is not just any set—it must satisfy a few basic requirements so that probability can be defined consistently:

// • It must include **every** outcome that can occur in the scenario.
// • It must exclude outcomes that **cannot** occur.
// • Its outcomes must be **mutually exclusive** (only one outcome happens in a single trial).
// • Its outcomes must be **collectively exhaustive** (something from the set must occur).
// • Events are formed by selecting subsets of the sample space: \(A \subseteq \Omega\).

// These properties ensure that probabilities assigned to events make sense and behave consistently.
// `,
//       before:``,
//       after:``,
  
//     },
//     events:{
//       title:`Relationship to Events`,
//       content:`
// Events are built directly from the sample space. An event is simply a subset of \(\Omega\) that collects the outcomes we care about in a particular question.

// • If $\(\\Omega\)$ describes everything that can happen, an event selects the outcomes where something specific happens.
// • For a die roll with $\(\\Omega = \{1,2,3,4,5,6\}\)$, the event "roll an even number" is \(\{2,4,6\}\).
// • For two coin tosses with $\(\\Omega = \{(H,H),(H,T),(T,H),(T,T)\}\)$, the event "at least one head" is \(\{(H,H),(H,T),(T,H)\}\).
// • For a continuous outcome like height, an event might be an interval such as \([1.6, 1.8]\).

// Viewing events as subsets of $\(\\Omega\)$ makes probability assignments consistent and ties every event back to the underlying structure of the scenario.
// `,
//       before:``,
//       after:``,
  
//     },
//     practice:{
//       title:`Sample Space in Practice`,
//       content:`
// Different situations lead to different forms of sample spaces. A few common examples show how the idea appears in everyday probability questions:

// • A die roll: $\(\\Omega = \{1,2,3,4,5,6\}\)$
// • A deck draw: $\(\\Omega =\)$ all 52 individual cards
// • Two coin tosses: $\(\Omega = \{(H,H), (H,T), (T,H), (T,T)\}\)$
// • Measuring a person's height: $\(\\Omega = [0,3]\)$
// • Time until an event occurs: $\(\\Omega = [0,\infty)\)$
// • Choosing two items without replacement: outcomes are ordered pairs of objects

// These examples show how the structure of $\(\\Omega\)$ changes with the scenario, but the idea remains the same: it captures every outcome the situation can produce.
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes`,
//       content:`
// • Leaving out outcomes that actually can occur in the scenario  
// • Including outcomes that cannot occur  
// • Ignoring the order of outcomes when order matters  
// • Mixing outcomes of different types within the same sample space  
// • Using an incomplete \(\Omega\), which leads to incorrect event definitions or wrong probabilities  

// A correct sample space removes ambiguity and prevents errors in later calculations.
// `,
//       before:``,
//       after:``,
  
//     },
//     connection:{
//       title:`Connections to Other Concepts`,
//       content:`
// • Events are subsets of $\(\\Omega\)$, built directly from the sample space  
// • Probability of events is defined only after $\(\\Omega\)$ is fixed  
// • Random variables map outcomes in $\(\\Omega\)$ to numerical values  
// • Joint sample spaces describe outcomes of several variables together  
// • Independence and dependence are interpreted through how outcomes combine in $\(\\Omega\)$  

// The sample space anchors every other concept in probability, making it the natural starting point for the entire subject.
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


//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     }
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "Sample Space — The First Step in Probability",
//     content: `
// As explained on the page about the probability of events, probability compares the outcomes we want to the full set of outcomes that could happen. The basic expression we already introduced there is:

// **Probability = (favourable outcomes) / (all possible outcomes)**

// Since "all possible outcomes" appears directly in the formula, it makes sense to understand what this collection actually is and how we identify it for different situations. That collection is the **sample space**. It describes every outcome the scenario can produce and forms the foundation for defining events and assigning probabilities.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Sample Space: All Possible Outcomes in Probability | Learn Math Class",
//         description: "Learn sample space in probability: definition, notation, types (finite, infinite, continuous), listing outcomes, properties, relationship to events, and practical examples.",
//         keywords: keyWords.join(", "),
//         url: "/probability/sample-space",
//         name: "Sample Space"
//       }
//     }
//   }
// }

// export default function SampleSpacePage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'definition',
//         title:sectionsContent.definition.title,
//         link:'',
//         content:[
//             sectionsContent.definition.content,
//         ]
//     },
//     {
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:'',
//         content:[
//             sectionsContent.notation.content,
//             sectionsContent.notation.after,
//         ]
//     },
//     {
//         id:'types',
//         title:sectionsContent.types.title,
//         link:'',
//         content:[
//             sectionsContent.types.content,
//         ]
//     },
//     {
//         id:'outcomes',
//         title:sectionsContent.outcomes.title,
//         link:'',
//         content:[
//           sectionsContent.outcomes.content,
//         ]
//     },
//     {
//         id:'properties',
//         title:sectionsContent.properties.title,
//         link:'',
//         content:[
//           sectionsContent.properties.content,
//         ]
//     },
//     {
//         id:'events',
//         title:sectionsContent.events.title,
//         link:'',
//         content:[
//           sectionsContent.events.content,
//         ]
//     },
//     {
//         id:'practice',
//         title:sectionsContent.practice.title,
//         link:'',
//         content:[
//           sectionsContent.practice.content,
//         ]
//     },
//     {
//         id:'mistakes',
//         title:sectionsContent.mistakes.title,
//         link:'',
//         content:[
//           sectionsContent.mistakes.content,
//         ]
//     },
//     {
//         id:'connection',
//         title:sectionsContent.connection.title,
//         link:'',
//         content:[
//           sectionsContent.connection.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Sample Space</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
//          secondaryNavTitle="More in Probability Section"
   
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



// tables-optimized: v4 | 2026-05-22 | 3 tables (outcomes aggregation, mistakes aggregation, summary capstone)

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
import renderOutcomeGrid from '@/app/utils/illustrations/probability/outcomes/outcomeGrid'
import diceSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/diceSampleSpaceDiagrams'
import coinSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/coinSampleSpaceDiagrams'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The sample space is the set of all possible outcomes, the first step in any probability problem. The page covers its definition and notation, finite, infinite and continuous sample spaces, how to list and represent outcomes, its properties, how events sit inside it, and the common mistakes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="64" height="40" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><text x="14" y="19" font-family="Georgia,serif" font-size="8" fill="#185FA5" text-anchor="start" font-style="italic">&#937;</text><circle cx="16.0" cy="34" r="4.2" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="16.0" y="36.4" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">1</text><circle cx="25.6" cy="34" r="4.2" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="25.6" y="36.4" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">2</text><circle cx="35.2" cy="34" r="4.2" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="35.2" y="36.4" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">3</text><circle cx="44.8" cy="34" r="4.2" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="44.8" y="36.4" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">4</text><circle cx="54.4" cy="34" r="4.2" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="54.4" y="36.4" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">5</text><circle cx="64.0" cy="34" r="4.2" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="64.0" y="36.4" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="middle">6</text><text x="40" y="64" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">&#937; = {1, 2, 3, 4, 5, 6}</text><text x="40" y="75" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">all possible outcomes</text></svg>`,
}

const sw_sampleSpaceRequirements = {
  center: { name: 'Sample space $\\Omega$', sub: 'the basic requirements' },
  options: { bullets: false },
  quadrants: [
    { title: 'Includes every outcome', items: [ 'Every outcome that can occur in the scenario is in the set.' ] },
    { title: 'Excludes impossible outcomes', items: [ 'Outcomes that cannot occur are left out.' ] },
    { title: 'Mutually exclusive', items: [ 'Only one outcome happens in a single trial.' ] },
    { title: 'Collectively exhaustive', items: [ 'Something from the set must occur.' ] }
  ],
  note: { label: 'Checked together', text: 'Every result of the experiment must match exactly one listed outcome. Events are then formed by selecting subsets of the sample space: $A \\subseteq \\Omega$.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// MistakeFix (ledger) 2026-11-18: replaces the table mistakesTable (Mistake / What is actually correct); rows and wording taken from the table.
const conceptMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: "Mistake", instead: "What is actually correct" },
  mistakes: [
    { id: "sample-space-common-mistakes-1", wrong: "Leaving out outcomes that can occur", truth: "$Ω$ must include every outcome the scenario can produce." },
    { id: "sample-space-common-mistakes-2", wrong: "Including outcomes that cannot occur", truth: "$Ω$ must exclude any outcome the scenario cannot produce." },
    { id: "sample-space-common-mistakes-3", wrong: "Ignoring order when order matters", truth: "Distinguishable outcomes need distinct entries in $Ω$." },
    { id: "sample-space-common-mistakes-4", wrong: "Mixing outcomes of different types in one $Ω$", truth: "A single sample space should use one consistent kind of outcome." },
    { id: "sample-space-common-mistakes-5", wrong: "Using an incomplete $Ω$", truth: "Events must reference the full $Ω$, not a truncated version." },
  ],
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Sample Spaces at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Scenario","features":[{"id":"c1","name":"Sample space &Omega;","type":"text"},{"id":"c2","name":"Example outcome &omega;","type":"text"},{"id":"c3","name":"Example event (subset of &Omega;)","type":"text"}],"items":[{"id":"r1","name":"Roll a fair die","values":{"c1":"{1, 2, 3, 4, 5, 6}","c2":"4","c3":"{2, 4, 6} — &ldquo;even result&rdquo;"}},{"id":"r2","name":"Toss two coins","values":{"c1":"{HH, HT, TH, TT}","c2":"HT","c3":"{HH, HT, TH} — &ldquo;at least one head&rdquo;"}},{"id":"r3","name":"Draw a card from a deck","values":{"c1":"52 individual cards","c2":"&ldquo;Ace of Spades&rdquo;","c3":"the 13 hearts — &ldquo;draw a heart&rdquo;"}},{"id":"r4","name":"Trials until first success","values":{"c1":"{1, 2, 3, …}","c2":"4","c3":"{1, 2, 3} — &ldquo;succeed within 3 trials&rdquo;"}},{"id":"r5","name":"Measure a person's height","values":{"c1":"[0, 3] meters","c2":"1.75","c3":"[1.6, 1.8] — &ldquo;between 1.6 and 1.8 m&rdquo;"}},{"id":"r6","name":"Time until an event","values":{"c1":"[0, ∞)","c2":"t = 3.7","c3":"[0, 5] — &ldquo;within 5 minutes&rdquo;"}}]};

// FeatureMatrix 2026-11-14: replaces the table outcomesTable ("Listing and Representing Outcomes"); converted from the table's own cells.
const fm_outcomesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Format","features":[{"id":"c1","name":"When to use","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Explicit list","values":{"c1":"small finite sample spaces","c2":"&Omega; = {1, 2, 3, 4, 5, 6}"}},{"id":"r2","name":"Ordered pairs","values":{"c1":"two-step experiments where order matters","c2":"&Omega; = {(H, H), (H, T), (T, H), (T, T)}"}},{"id":"r3","name":"Sequences / tuples","values":{"c1":"three or more components per outcome","c2":"&Omega; = {(x₁, x₂, x₃) : xᵢ ∈ {1, …, 6}}"}},{"id":"r4","name":"Intervals","values":{"c1":"continuous outcomes on the real line","c2":"&Omega; = [0, 1]"}},{"id":"r5","name":"Set-builder notation","values":{"c1":"outcomes defined by a rule or condition","c2":"&Omega; = {x : 0 ≤ x ≤ 10}"}},{"id":"r6","name":"Cartesian product","values":{"c1":"combining two or more simpler sample spaces","c2":"&Omega; = A × B"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite", here: "#outcomes" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite" },
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite" },
      { skill: "Solve dice probability problems", href: "/probability/methods/dice-problems", desc: "Sums, doubles and \"at least one six\": list the ordered outcomes and count.", level: "applied" },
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
  const { pageTheorems } = await getPageRuleData('/probability/sample-space')

  const keyWords = [
    'sample space',
    'sample space probability',
    'sample space definition',
    'outcomes in probability',
    'possible outcomes',
    'finite sample space',
    'infinite sample space',
    'continuous sample space',
    'discrete sample space',
    'Omega notation',
    'types of sample spaces',
    'events as subsets',
    'sample space and events',
    'listing outcomes probability'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // outcomes — aggregation: 6 representation formats × when to use × example
  const outcomesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Format</th>
      <th style="${tableHeaders.aggregation}">When to use</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Explicit list</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small finite sample spaces</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = {1, 2, 3, 4, 5, 6}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Ordered pairs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two-step experiments where order matters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = {(H, H), (H, T), (T, H), (T, T)}</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sequences / tuples</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three or more components per outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = {(x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>) : x<sub>i</sub> &isin; {1, &hellip;, 6}}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intervals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous outcomes on the real line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = [0, 1]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set-builder notation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">outcomes defined by a rule or condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; = {x : 0 &le; x &le; 10}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Cartesian product</td>
      <td style="padding: 12px 15px; color: #34495e;">combining two or more simpler sample spaces</td>
      <td style="padding: 12px 15px; color: #34495e;">&Omega; = A &times; B</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: 5 misconceptions × what is actually correct
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">What is actually correct</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leaving out outcomes that can occur</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; must include every outcome the scenario can produce</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Including outcomes that cannot occur</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&Omega; must exclude any outcome the scenario cannot produce</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Ignoring order when order matters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinguishable outcomes need distinct entries in &Omega;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mixing outcomes of different types in one &Omega;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single sample space should use one consistent kind of outcome</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Using an incomplete &Omega;</td>
      <td style="padding: 12px 15px; color: #34495e;">events must reference the full &Omega;, not a truncated version</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone: 6 scenarios × Ω × example outcome × example event
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Scenario</th>
      <th style="${tableHeaders.summary}">Sample space &Omega;</th>
      <th style="${tableHeaders.summary}">Example outcome &omega;</th>
      <th style="${tableHeaders.summary}">Example event (subset of &Omega;)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Roll a fair die</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3, 4, 5, 6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{2, 4, 6} &mdash; &ldquo;even result&rdquo;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Toss two coins</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{HH, HT, TH, TT}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">HT</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{HH, HT, TH} &mdash; &ldquo;at least one head&rdquo;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Draw a card from a deck</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">52 individual cards</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&ldquo;Ace of Spades&rdquo;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the 13 hearts &mdash; &ldquo;draw a heart&rdquo;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trials until first success</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3, &hellip;}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} &mdash; &ldquo;succeed within 3 trials&rdquo;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Measure a person&apos;s height</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, 3] meters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1.75</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1.6, 1.8] &mdash; &ldquo;between 1.6 and 1.8 m&rdquo;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Time until an event</td>
      <td style="padding: 12px 15px; color: #34495e;">[0, &infin;)</td>
      <td style="padding: 12px 15px; color: #34495e;">t = 3.7</td>
      <td style="padding: 12px 15px; color: #34495e;">[0, 5] &mdash; &ldquo;within 5 minutes&rdquo;</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — definition, types,
  // relationship to events, properties, and representing outcomes. Replaced
  // with the element-versus-subset confusions the notation section catalogues
  // and the ordering question the Common Mistakes list mentions but does not
  // resolve. P(Ω) = 1 is left to the axioms page.
  // FAQ pass 2026-10-31: kept all five. Added the impossible fair draw from
  // all whole numbers (fact box under Types), Galileo's 9-versus-10 with
  // three dice (fact box under Sample Space in Practice) and the total above
  // 1 as the sign of overlapping outcomes (the "How to check" of the first
  // worked mistake); no heading asks any of them.
  const faqQuestions = {
    obj1: {
      question: "What is the difference between an outcome and an event?",
      answer: "An outcome is a single element of the sample space, written ω ∈ Ω. An event is a subset, written A ⊆ Ω, and may contain many outcomes, one, or none. The distinction is element versus subset: the event that a particular outcome occurs is the singleton {ω}, not ω itself. Membership and containment do not swap.",
      sectionId: "notation"
    },
    obj2: {
      question: "Is (H, T) one outcome or two?",
      answer: "One. An outcome can be a compound object — an ordered pair, a triple, or any tuple — and it still counts as a single element of the sample space. For two coin tosses, Ω = {(H,H), (H,T), (T,H), (T,T)} has exactly four outcomes, not eight. Treating the components separately is what makes multi-step experiments look harder than they are.",
      sectionId: "outcomes"
    },
    obj3: {
      question: "Does order matter when listing a sample space?",
      answer: "It depends on the experiment, and getting it wrong is a standard error. For two coin tosses with distinguishable coins, (H,T) and (T,H) are different outcomes and Ω has four elements. If only the number of heads matters, the space is smaller. Decide what counts as one full result of the experiment, then list accordingly.",
      sectionId: "mistakes"
    },
    obj4: {
      question: "Does an event with more outcomes always have a higher probability?",
      answer: "Not in general. If one event is contained in another, A ⊆ B, then P(A) ≤ P(B) — that much always holds. But merely having more elements guarantees nothing, because outcomes need not be equally likely: a two-outcome event built from likely results can beat a ten-outcome event built from rare ones. The subset mark records structure; P supplies the number.",
      sectionId: "notation"
    },
    obj5: {
      question: "Why is the sample space written Ω instead of S?",
      answer: "Both are standard and name the same thing. Capital omega is the convention in measure-theoretic and university-level texts, while S — from the words sample space — is common in school textbooks. Older and applied writing sometimes uses U, borrowing the [universal set](!/set-theory/operations#notation) from set theory. The letter carries no mathematical content, only house style.",
      sectionId: "notation"
    },
    obj6: {
      question: "Can you pick a whole number at random with every number equally likely?",
      answer: "No, no such probability model exists. If each of $1, 2, 3, \\ldots$ gets the same probability $p$, [countable additivity](!/probability/axioms#axiom3) makes the total a sum of infinitely many copies of $p$: $0$ when $p = 0$, and past $1$ when $p > 0$, never exactly $1$. A countably infinite sample space needs shares that shrink, such as $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\ldots$ for the toss on which the first head appears.",
      sectionId: "types"
    },
    obj7: {
      question: "Why does a total of 10 come up more often than 9 with three dice?",
      answer: "Because the equally likely outcomes are the $216$ ordered triples, not the ways of writing the total. Each total can be written as a sum of three faces in six ways, but a sum like $1 + 3 + 6$ covers six triples, $2 + 2 + 6$ covers three, and $3 + 3 + 3$ only one. Counted as triples, $27$ outcomes give $10$ and $25$ give $9$; Galileo settled the puzzle this way in the early 1600s.",
      sectionId: "practice"
    },
    obj8: {
      question: "What does it mean if the outcome probabilities add up to more than 1?",
      answer: "Some result has been counted in two outcomes, so the outcomes are not mutually exclusive. For one card, $\\Omega = \\{\\text{heart}, \\text{king}, \\text{other}\\}$ puts the king of hearts in both of the first two, and the probabilities add to $\\frac{53}{52}$. Moving that card into one group only, with $\\{\\text{heart}, \\text{other king}, \\text{other}\\}$, brings the total to exactly $1$. A total below $1$ means the opposite fault: some result is missing.",
      sectionId: "mistakes"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Sample Space",
      "description": "Learn sample space in probability: definition, notation, types (finite, infinite, continuous), listing outcomes, properties, relationship to events, and practical examples.",
      "url": "https://www.learnmathclass.com/probability/sample-space",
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
        "name": "Sample Space"
      },
      "teaches": [
        "Definition: complete collection of all possible outcomes",
        "Notation: Ω for sample space, ω for single outcome, set notation",
        "Types: finite, countably infinite, uncountable/continuous",
        "Listing and representing outcomes: explicit lists, pairs, intervals",
        "Properties: exhaustive, mutually exclusive, complete",
        "Relationship to events: events as subsets of sample space",
        "Sample space in practice: dice, coins, measurements, time",
        "Common mistakes: incomplete outcomes, wrong order, mixed types",
        "Connections: events, probability, random variables, independence"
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
          "name": "Sample Space",
          "item": "https://www.learnmathclass.com/probability/sample-space"
        }
      ]
    }
  }

  // Concept introduction (section "definition") — template A, definition last.
  // Running instance: tossing two coins. Old definition text (no widgets) is
  // kept in sectionsContent.definition, unused, and reused verbatim; the
  // two-dice demo frame with its line is carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciQuestionTable = ciTableOpen(['question', 'what must be known first']) +
    ciRow(['chance of exactly one head in two tosses?', 'every way two tosses can come out']) +
    ciRow(['chance of a sum of 7 with two dice?', 'every way two dice can land'], { shade: true, last: true }) +
    '</tbody></table>'
  const ciCoinsTable = ciTableOpen(['', 'second coin H', 'second coin T']) +
    ciRow(['<b>first coin H</b>', 'HH', 'HT']) +
    ciRow(['<b>first coin T</b>', 'TH', 'TT'], { shade: true, last: true }) +
    '</tbody></table>'
  const ciDescribeTable = ciTableOpen(['described as', 'outcomes', 'equally likely?']) +
    ciRow(['what each coin shows', 'HH, HT, TH, TT', 'yes: 1/4 each'], { color: '#2563EB', cols: [2] }) +
    ciRow(['number of heads', '0, 1, 2', 'no: 1/4, 1/2, 1/4'], { shade: true, last: true, color: '#a4243b', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Random Experiment](!/probability/definitions#random_experiment) — a process whose outcome is uncertain
- [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ of all possible outcomes
- [Elementary Event](!/probability/definitions#elementary_event) — an event containing exactly one outcome
- [Event](!/probability/definitions#event) — a subset $A \\subseteq \\Omega$ of the sample space
- [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ assigning values in $[0,1]$ to events
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — events each assigned equal probability`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    definition:{
      title:`Definition of Sample Space`,
      content:`
The sample space is the complete collection of all possible outcomes a scenario can produce. Every outcome that can happen belongs to it, and anything that cannot happen is not included.

Each outcome represents one full, specific result of the situation. Together, these outcomes form the background on which events are defined and probabilities are assigned.

**Examples**:
Rolling a die → {1, 2, 3, 4, 5, 6}
 Tossing two coins → {HH, HT, TH, TT}
 Measuring a person's height → all real numbers in an interval (for example, [0, 3] meters)
`,
      before:``,
      after:``,
  
  
    },
    notation:{
      title:`Sample Space Notation`,
      lead:`Two Greek letters carry the whole page — one capital for the set of everything that could happen, one lowercase for a single thing that did. The set-theory machinery they sit inside is borrowed wholesale, and every mark is catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The braces, set-builder bar, $\\in$ and $\\subseteq$ that describe sample spaces are owned by [set theory](!/set-theory/basics#2) and the [subsets page](!/set-theory/subsets#6); interval spellings like $[0, \\infty)$ by [domain notation](!/functions/domain#2); $P(\\cdot)$ by the [probability function](!/probability/probability-function#notation).`,
      entries:[
        {
          id:'omega-capital',
          tex:`$\\Omega$`,
          read:`omega — the sample space`,
          means:`Capital omega names the set of every possible outcome of an experiment — the universe the whole problem lives inside, as **Definition of Sample Space** above establishes. Nothing outside $\\Omega$ can occur, which is exactly why $P(\\Omega) = 1$.`,
          cases:`Its shape varies with the experiment: a finite roster $\\{1,2,3,4,5,6\\}$, a countable list, or a continuous interval $[0,\\infty)$ — **Types of Sample Spaces** below sorts them; multi-step experiments build it as a Cartesian product, $\\Omega = A \\times B$.`,
          alsoWritten:`$S$ — the school-textbook letter, from "sample space"; older and applied texts also write $U$, borrowing the [universal set](!/set-theory/operations#notation) that plays the same role in set theory.`,
          confusedWith:`An event. $\\Omega$ is the ground everything else is measured against, not one outcome competing for probability — it is the certain event, the only one whose probability is fixed in advance.`,
        },
        {
          id:'omega-lowercase',
          tex:`$\\omega$`,
          read:`little omega — a single outcome`,
          means:`Lowercase omega names one individual outcome, an element of the sample space: $\\omega \\in \\Omega$. The case distinction does the work — capital for the whole collection, lowercase for one member, the same convention [random variables](!/probability/probability-function#notation) use for $X$ and $x$.`,
          cases:`Outcomes can be compound objects — an ordered pair $(H, T)$ or a triple $(x_1, x_2, x_3)$ is still a single $\\omega$, which is what makes multi-step experiments fit the same framework.`,
          confusedWith:`An event. $\\omega$ is an element and $A$ a subset, so membership and containment do not swap: $\\omega \\in \\Omega$ but $A \\subseteq \\Omega$, and the singleton $\\{\\omega\\}$ — not $\\omega$ — is the event that outcome occurs. The [element-versus-subset error](!/set-theory/basics#2) arrives here in probability dress.`,
          sameGlyphElsewhere:`The same letter is the [primitive root of unity](!/complex-numbers/demoivre-theorem#notation) in complex numbers and angular frequency in physics — unrelated tenants of a much-used letter.`,
        },
        {
          id:'event-subset',
          tex:`$A \\subseteq \\Omega$`,
          read:`A is a subset of the sample space`,
          means:`Events are written as subsets: any collection of outcomes is an event, so the containment mark is how probability declares what it is about to measure — the bridge that lets [set operations](!/set-theory/operations#notation) become event algebra.`,
          cases:`The two extremes are named: $\\Omega$ itself is the certain event and $\\varnothing$ the impossible one; unions, intersections and complements of events are those set operations unchanged, which is what the [events page](!/probability/events) exploits.`,
          confusedWith:`A statement about likelihood. The subset mark records structure only — which outcomes belong — while $P(A)$ supplies the number; a large event is not automatically a probable one.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
    },
  
    types:{
  
      title:`Types of Sample Spaces`,
      content:`
Different scenarios produce different kinds of sample spaces. They generally fall into a few common categories:

- **Finite sample spaces:** a limited number of outcomes, e.g. rolling a die  
  $\\Omega = \\{1,2,3,4,5,6\\}$

- **Countably infinite sample spaces:** outcomes can be listed in sequence, e.g. number of trials until first success  
  $\\Omega = \\{1,2,3,\\ldots\\}$

- **Uncountable or continuous sample spaces:** outcomes fill an interval or region, e.g. measuring time or height  
  $\\Omega = [0,\\infty)$

These categories help determine how probabilities are assigned and what tools are used to work with the sample space.


Each type calls for its own way of spreading probability over the outcomes. On a finite space the simplest choice gives every outcome the same share, such as $\\frac{1}{6}$ for each face of a die. On $\\{1, 2, 3, \\ldots\\}$, the number of tosses until the first head, the shares are $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\ldots$, which shrink fast enough to add up to $1$. On an interval such as $[0, \\infty)$, probability is given to stretches of time or length rather than listed outcome by outcome.
`,
      before:``,
      after:``,
  
    },
    outcomes:{
      title:`Listing and Representing Outcomes`,
      content:`
Once the sample space is identified, it can be written in different ways depending on the scenario and the size of the outcome set:

- **Explicit lists** for small finite spaces, e.g.  
  $\\Omega = \\{1,2,3,4,5,6\\}$

- **Ordered pairs** for multi-step experiments, e.g. two coin tosses  
  $\\Omega = \\{(H,H), (H,T), (T,H), (T,T)\\}$

- **Sequences or tuples** when more than two components are involved, e.g. three dice  
  $\\Omega = \\{(x_1, x_2, x_3) : x_i \\in \\{1,\\ldots,6\\}\\}$

- **Intervals** when outcomes vary continuously, e.g. a measurement  
  $\\Omega = [0,1]$

- **Set-builder notation** for describing outcomes by a rule, e.g.  
  $\\Omega = \\{x : 0 \\le x \\le 10\\}$

- **Cartesian products** for combining simpler spaces, e.g.  
  $\\Omega = A \\times B$

@academic[pitfall,aside:true,width:35%:Ignoring the order
Listing two tosses as $\\{HH, HT, TT\\}$ merges $HT$ and $TH$, so the event "the first toss is heads" cannot be written as a subset. With ordered pairs it is $\\{(H,H), (H,T)\\}$, with probability $\\frac{2}{4} = \\frac{1}{2}$.
[Read more](!#mistakes)]@

These representations make it easier to see how outcomes are organized and how events will be formed from them.
`,
      before:``,
      after:``,
  
    },
    properties:{
      title:`Properties of a Sample Space`,
      content:`
A sample space is not just any set—it must satisfy a few basic requirements so that probability can be defined consistently:

• It must include **every** outcome that can occur in the scenario.
• It must exclude outcomes that **cannot** occur.
• Its outcomes must be **mutually exclusive** (only one outcome happens in a single trial).
• Its outcomes must be **collectively exhaustive** (something from the set must occur).
• Events are formed by selecting subsets of the sample space: $A \\subseteq \\Omega$.

These properties ensure that probabilities assigned to events make sense and behave consistently.

@academic[pitfall,aside:true,width:35%:Listing overlapping outcomes
Taking $\\Omega = \\{\\text{heart}, \\text{king}, \\text{other}\\}$ for one card puts the king of hearts in two outcomes, and the probabilities add to $\\frac{13 + 4 + 36}{52} = \\frac{53}{52}$. With $\\{\\text{heart}, \\text{other king}, \\text{other}\\}$ they add to $\\frac{13 + 3 + 36}{52} = 1$.
[Read more](!#pitfall-listing-overlapping-outcomes)]@

The two middle requirements are checked together: every result of the experiment must match exactly one listed outcome. For a single card drawn from a deck, the 52 individual cards pass this test at once, and outcomes that describe groups of cards have to be tested group by group.

When the outcomes are equally likely, probability reduces to counting:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Counting outcomes that are not equally likely
Using $\\Omega = \\{2, 3, \\ldots, 12\\}$ for the sum of two dice gives $P(\\text{sum} = 7) = \\frac{1}{11}$, but these 11 sums are not equally likely. Over the 36 ordered pairs, $P(\\text{sum} = 7) = \\frac{6}{36} = \\frac{1}{6}$.
[Read more](!#pitfall-counting-outcomes-that-are-not-equally-likely)]@

Applying the formula takes two counts: the outcomes in $A$ and the outcomes in $\\Omega$. For one die, both come straight from the list $\\{1, 2, 3, 4, 5, 6\\}$. For two dice, the list is the grid of 36 ordered pairs from the definition above, each with probability $\\frac{1}{36}$.

@academic[punchline:Every result of the experiment must land in exactly one outcome; only then do the outcome probabilities add to 1.]@
`,
      before:``,
      after:``,
  
    },
    events:{
      title:`Relationship to Events`,
      content:`
Events are built directly from the sample space. An event is simply a subset of $\\Omega$ that collects the outcomes we care about in a particular question.

• If $\\Omega$ describes everything that can happen, an event selects the outcomes where something specific happens.
• For a die roll with $\\Omega = \\{1,2,3,4,5,6\\}$, the event "roll an even number" is $\\{2,4,6\\}$.
• For two coin tosses with $\\Omega = \\{(H,H),(H,T),(T,H),(T,T)\\}$, the event "at least one head" is $\\{(H,H),(H,T),(T,H)\\}$.
• For a continuous outcome like height, an event might be an interval such as $[1.6, 1.8]$.

Viewing events as subsets of $\\Omega$ makes probability assignments consistent and ties every event back to the underlying structure of the scenario.
`,
      before:``,
      after:``,
  
    },
    practice:{
      title:`Sample Space in Practice`,
      content:`
Different situations lead to different forms of sample spaces. A few common examples show how the idea appears in everyday probability questions:

• A die roll: $\\Omega = \\{1,2,3,4,5,6\\}$
• A deck draw: $\\Omega =$ all 52 individual cards
• Two coin tosses: $\\Omega = \\{(H,H), (H,T), (T,H), (T,T)\\}$
• Measuring a person's height: $\\Omega = [0,3]$
• Time until an event occurs: $\\Omega = [0,\\infty)$
• Choosing two items without replacement: outcomes are ordered pairs of objects

These examples show how the structure of $\\Omega$ changes with the scenario, but the idea remains the same: it captures every outcome the situation can produce.


Rolling three dice gives a sample space of $6^3 = 216$ ordered triples $(x_1, x_2, x_3)$. Questions about the total are answered by counting triples, not by counting the ways to write the total as a sum. The sum $9$ can be written as $1 + 2 + 6$, $1 + 3 + 5$, $1 + 4 + 4$, $2 + 2 + 5$, $2 + 3 + 4$ or $3 + 3 + 3$, and the sum $10$ as $1 + 3 + 6$, $1 + 4 + 5$, $2 + 2 + 6$, $2 + 3 + 5$, $2 + 4 + 4$ or $3 + 3 + 4$: six ways each.
`,
      before:``,
      after:``,
  
    },
    mistakes:{
      title:`Common Mistakes`,
      content:`• Leaving out outcomes that actually can occur in the scenario  
• Including outcomes that cannot occur  
• Ignoring the order of outcomes when order matters  
• Mixing outcomes of different types within the same sample space  
• Using an incomplete $\\Omega$, which leads to incorrect event definitions or wrong probabilities  

A correct sample space removes ambiguity and prevents errors in later calculations.`,
      before:``,
      after: `Both slips build a sample space that the counting formula cannot use. The outcomes must not overlap, and $\\frac{|A|}{|\\Omega|}$ needs outcomes that are equally likely. Checking that the probabilities of all outcomes add up to exactly $1$, or comparing two outcomes directly, catches both.`,
  
    },
    connection:{
      title:`Connections to Other Concepts`,
      content:`
• Events are subsets of $\\Omega$, built directly from the sample space  
• Probability of events is defined only after $\\Omega$ is fixed  
• Random variables map outcomes in $\\Omega$ to numerical values  
• Joint sample spaces describe outcomes of several variables together  
• Independence and dependence are interpreted through how outcomes combine in $\\Omega$  

The sample space anchors every other concept in probability, making it the natural starting point for the entire subject.
`,
      before:``,
      after:``,
  
    },
    summary:{
      title:`Sample Spaces at a Glance`,
      content:`
The page has shown that the sample space takes many shapes depending on the scenario, and that events live as subsets of whichever &Omega; the situation defines. The table below collects representative scenarios in one place, pairing each with its sample space, a single outcome from it, and an example event constructed as a subset — making explicit the pattern that runs through every section of the page.`,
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
    title: "Sample Space — The First Step in Probability",
    content: `
As explained on the page about the probability of events, probability compares the outcomes we want to the full set of outcomes that could happen. The basic expression we already introduced there is:

**Probability = (favourable outcomes) / (all possible outcomes)**

Since "all possible outcomes" appears directly in the formula, it makes sense to understand what this collection actually is and how we identify it for different situations. That collection is the **sample space**. It describes every outcome the scenario can produce and forms the foundation for defining events and assigning probabilities.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const ogOrderMatters = { kind: 'dice', svgTitle: 'Two dice: the unordered result one 1 and one 2 covers two ordered outcomes, (1,2) and (2,1); a double 1 covers only (1,1)',
    events: [{ label: '{1, 2}: one 1, one 2', test: (a, b) => (a === 1 && b === 2) || (a === 2 && b === 1), color: 'r' }, { label: '{1, 1}: double 1', test: (a, b) => a === 1 && b === 1, color: 'f' }],
    notes: [{ text: '{1, 2}: 2 cells, P = 2/36', color: 'r' }, { text: '{1, 1}: 1 cell, P = 1/36', color: 'f' }, { text: '21 unordered results,' }, { text: 'not equally likely' }],
    caption: 'Drop the order and the outcomes stop being equally likely' };
  const conceptIntroFigures = {
    questionTable: ciQuestionTable,
    coinsTable: ciCoinsTable,
    describeTable: ciDescribeTable,
  };

  const demoUnits = {
    u_definition_0: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.none,
      caption: 'The sample space of two dice: 36 ordered outcomes',
      text: 'Every possible result of the two rolls appears exactly once: the row gives the first die, the column the second, and no cell is missing or repeated. The whole grid is the sample space and each event will be a group of its cells. Highlight groups and see them become events on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    u_events_1: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.even,
      caption: 'Even sum: an event as a subset of the sample space',
      text: 'The highlighted cells are an event, a subset of the grid picked out by a condition on the outcome. Half of the 36 cells satisfy it, so its probability is 18 over 36, and the complement is the unhighlighted half. Switch conditions and watch different subsets light up on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    u_practice_2: demoUnitFrame({
      svg: coinSampleSpaceDiagrams.none,
      caption: 'Three coin tosses: eight equally likely sequences',
      text: 'Repeating a two-outcome experiment three times gives a sample space of eight ordered sequences, each with probability 1/8. Listing them explicitly is the first step in every question about the experiment. Group the sequences by number of heads on the',
      href: '/probability/visual-tools/coin-toss',
      linkText: 'coin toss sample space explorer',
    }),
    orderMatters: demoUnitFrame({
      svg: renderOutcomeGrid(ogOrderMatters),
      caption: 'Ignoring order changes the probabilities',
      text: 'Two dice have 36 equally likely ordered outcomes. If the order is dropped, the result “one 1 and one 2” covers two of them, (1,2) and (2,1), while “double 1” covers only (1,1). The 21 unordered results are therefore not equally likely: P({1, 2}) = 2/36 but P({1, 1}) = 1/36. Treating them as 21 equal outcomes would give 1/21 to each and get both wrong.',
    }),
  };

  const sampleSpaceSizeLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Sample spaces by size',
    preface: 'Different scenarios produce sample spaces of different sizes: a list that ends, a list that never ends, and outcomes that fill a whole interval.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Why the size matters',
    conclusion: 'The kind of sample space decides how probabilities are assigned and which tools are used: sums over listed outcomes, or [continuous](!/probability/distributions/continuous) densities over intervals.',
    axis: { top: 'largest', label: 'size of the sample space', bottom: 'smallest' },
    levels: [
      { id: 'unc', name: 'Uncountable', sub: 'time or height: $\\Omega = [0, \\infty)$' },
      { id: 'count', name: 'Countably infinite', sub: 'trials until first success: $\\{1, 2, 3, \\ldots\\}$' },
      { id: 'fin', name: 'Finite', sub: 'a die: $\\{1, 2, 3, 4, 5, 6\\}$' },
    ],
  };

  // MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.mistakes into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'listing-overlapping-outcomes', name: `Listing overlapping outcomes`, errorAt: 0,
        what: `The outcomes of a sample space are written as groups of results, and some result falls into two of the groups. The outcomes are then not mutually exclusive, and a single draw counts as two outcomes at once.`,
        wrong: [`For one card from a standard deck, with $\\Omega = \\{\\text{heart}, \\text{king}, \\text{other}\\}$, where "other" means neither a heart nor a king,
$$P(\\text{heart}) + P(\\text{king})$$
$$+ P(\\text{other})$$
$$= \\frac{13}{52} + \\frac{4}{52} + \\frac{36}{52}$$
$$= \\frac{53}{52}$$`],
        right: [`The king of hearts goes into one group only, so the three remaining kings form their own outcome.`, `$$\\Omega = \\{\\text{heart}, \\text{other king}, \\text{other}\\},$$
$$\\frac{13}{52} + \\frac{3}{52} + \\frac{36}{52} = \\frac{52}{52} = 1$$`],
        why: `Each group is described by one feature, on its own, and the places where two groups meet are never looked at. A card with both features is easy to miss when the groups are named rather than listed card by card.`,
        check: `The probabilities of all outcomes in $\\Omega$ must add to exactly $1$. A total above $1$ means some result is counted twice; a total below $1$ means some result is missing.` },
      { id: 'counting-outcomes-that-are-not-equally-likely', name: `Counting outcomes that are not equally likely`, errorAt: 0,
        what: `The counting formula $P(A) = \\frac{|A|}{|\\Omega|}$ is applied to a sample space whose outcomes have different probabilities.`,
        wrong: [`For the sum of two dice, with $\\Omega = \\{2, 3, \\ldots, 12\\}$,
$$|\\Omega| = 11, \\quad P(\\text{sum} = 7) = \\frac{1}{11}$$`],
        right: [`Count in the sample space of 36 equally likely ordered pairs. Six of them give a sum of $7$: $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$.`, `$$P(\\text{sum} = 7) = \\frac{6}{36} = \\frac{1}{6}$$`],
        why: `The list of sums is a correct sample space, so it looks ready for counting. But a correct list says nothing about whether its outcomes are equally likely: the sum $2$ comes from one pair, the sum $7$ from six.`,
        check: `Compare two outcomes directly. A sum of $2$ needs both dice to show $1$, while a sum of $7$ can be made in six ways, so the two cannot share the probability $\\frac{1}{11}$. Over the 36 pairs, the sums $2$ to $12$ have probabilities $\\frac{1}{36}, \\frac{2}{36}, \\ldots, \\frac{6}{36}, \\ldots, \\frac{1}{36}$, which add to $1$.` },
    ],
  };

  return {
    props: {
      pageTheorems,
    pitfallData,
    sampleSpaceSizeLevels,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      outcomesTable,
      mistakesTable,
      summaryTable,
      seoData: {
        title: "Sample Space: All Possible Outcomes in Probability | Learn Math Class",
        description: "Learn sample space in probability: definition, notation, types (finite, infinite, continuous), listing outcomes, properties, relationship to events, and practical examples.",
        keywords: keyWords.join(", "),
        url: "/probability/sample-space",
        name: "Sample Space"
      }
    }
  }
}

const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function SampleSpacePage({ pageTheorems,  pitfallData,sampleSpaceSizeLevels, 
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  outcomesTable,
  mistakesTable,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // "Definition" section concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Before asking how likely something is, you need to know everything that could happen.`,
        content: [
          `"What is the chance of exactly one head in two tosses?" has no answer until the possible results are on the table. A chance compares the ways something can happen with all the ways things can go — and the second list has to be written down first.`,
          ciTable('questionTable'),
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For two coins, pairing each result of the first with each of the second lists everything.`,
        content: [
          `The first coin lands H or T; so does the second. Take every combination.`,
          ciTable('coinsTable'),
          `Four results: HH, HT, TH, TT. Exactly one head happens in two of them, HT and TH — so the chance is $\\frac{2}{4} = \\frac{1}{2}$.`,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing in that list was chosen: each entry is one complete result, and no result is missing or repeated.`,
        content: [
          `Each outcome represents one full, specific result of the situation. Together, these outcomes form the background on which events are defined and probabilities are assigned. HT and TH both count because they are different results — the first coin differs. Leave one out and some result has nowhere to go; list one twice and it is counted double. The same rule built the grid of two dice: every pair of faces exactly once.`,
          <div key={'unit-u_definition_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_definition_0 }} />,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [sample space](!/probability/definitions#sample_space) is the complete collection of all possible outcomes a scenario can produce. Every outcome that can happen belongs to it, and anything that cannot happen is not included.`,
        footer: `For two coins, $\\Omega = \\{HH, HT, TH, TT\\}$.`,
      },
      {
        id: 'kind',
        lead: `A sample space is a set: the set of all outcomes, written Ω.`,
        content: [
          `It is not a number and not a probability — it is the collection everything else is measured against. It can be small, large, or infinite:`,
          `**Examples**:
Rolling a die → {1, 2, 3, 4, 5, 6}
 Tossing two coins → {HH, HT, TH, TT}
 Measuring a person's height → all real numbers in an interval (for example, [0, 3] meters)`,
        ],
      },
      {
        id: 'caveat',
        lead: `Listing every full result once generalizes; how the results are described needs care.`,
        content: [
          `What generalizes: write down every complete result once. What was particular: the four coin results happen to be equally likely. Describe the same tosses by the number of heads instead and the sample space is still valid — but its outcomes are not equally likely, so counting them gives wrong chances.`,
          ciTable('describeTable'),
          `Counting "$1$ head out of $3$ possibilities" would give $\\frac{1}{3}$, not the true $\\frac{1}{2}$: the outcome "one head" covers two results, HT and TH.`,
        ],
      },
      {
        id: 'exit',
        content: [
          `The rest of the page covers notation, the types of sample spaces, how to write outcomes, the properties of a sample space, events as subsets of it, worked practice, and the mistakes to avoid.`,
          `Sample spaces come in several types, listed next.`,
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
        id:'definition',
        title:sectionsContent.definition.title,
        link:'',
        content:[
            <ConceptIntro key={'definition-intro'} data={conceptIntro} />,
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
            sheet={probEventsNotationSheet}
            current={'/probability/sample-space'}
          />,
        ]
    },
    {
        id:'types',
        title:sectionsContent.types.title,
        link:'',
        content:[
            sectionsContent.types.content,
            <DiagramFrame
              key={'types-diagram'}
              id="sample-space-size-pyramid"
              title="Sample spaces by size"
              source="/probability/sample-space"
            >
              <Hierarchy data={sampleSpaceSizeLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
            </DiagramFrame>,
        ]
    },
    {
        id:'outcomes',
        title:sectionsContent.outcomes.title,
        link:'',
        content:[
          sectionsContent.outcomes.content,
          <DiagramFrame
            key={'feature-matrix-sample-space-listing-representing-outcomes-matrix'}
            id="sample-space-listing-representing-outcomes-matrix"
            title="Listing and Representing Outcomes"
            source="/probability/sample-space"
            related={false}
          >
            <FeatureMatrix data={fm_outcomesTable} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to list a sample space](!/probability/methods/sample-space) →@`,
        ]
    },
    {
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
          sectionsContent.properties.content,
          <Theorem key={'thm-classical-probability'} id="classical-probability" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.properties.contentAfterRule1,
          <DiagramFrame
            key={'four-sides-sample-space-requirements'}
            id="sample-space-requirements"
            title="Properties of a Sample Space"
            source="/probability/sample-space"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_sampleSpaceRequirements} />
          </DiagramFrame>,
        ]
    },
    {
        id:'events',
        title:sectionsContent.events.title,
        link:'',
        content:[
          sectionsContent.events.content,
                  <div key={'unit-u_events_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_events_1 }} />,
          `Practical examples show how the sample space shapes such subsets.`,
        ]
    },
    {
        id:'practice',
        title:sectionsContent.practice.title,
        link:'',
        content:[
          sectionsContent.practice.content,
                  <div key={'unit-u_practice_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_practice_2 }} />,
          `Common mistakes usually come from getting this list wrong.`,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
          <DiagramFrame
            key={'mistake-fix-sample-space-common-mistakes'}
            id="sample-space-common-mistakes"
            title="Common Mistakes with Sample Spaces"
            source="/probability/sample-space"
            related={false}
          >
            <MistakeFix data={conceptMistakesLedger} variant="ledger" />
          </DiagramFrame>,
          `The figure below shows why the third mistake matters, on two dice.`,
                  <div key={'unit-orderMatters'} dangerouslySetInnerHTML={{ __html: demoUnits.orderMatters }} />,
            `Counting with ordered pairs keeps every outcome at 1/36, so probabilities can be found by counting cells.`,
          <DiagramFrame
            key={'mistakes-mistakes'}
            id="sample-space-pitfalls"
            title="Common pitfalls with sample spaces"
            source="/probability/sample-space"
            after={sectionsContent.mistakes.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'connection',
        title:sectionsContent.connection.title,
        link:'',
        content:[
          sectionsContent.connection.content,
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:'',
        content:[
          sectionsContent.summary.content,
          <DiagramFrame
            key={'feature-matrix-sample-space-sample-spaces-at-matrix'}
            id="sample-space-sample-spaces-at-matrix"
            title="Sample Spaces at a Glance"
            source="/probability/sample-space"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
        title:`Sample Space FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Sample Space</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Probability Section"
   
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
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}