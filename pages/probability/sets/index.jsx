


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'sets in probability',
//     'probability set theory',
//     'events and sets',
//     'sample space and sets',
//     'probability set operations',
//     'union intersection probability',
//     'complement in probability',
//     'set notation probability',
//     'probability events as sets',
//     'disjoint events',
//     'sets and probability models',
//     'finite infinite sets probability',
//     'continuous sets probability',
//     'set operations examples'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is a set in probability?",
//       answer: "A set in probability is a collection of possible outcomes of a random experiment. Unlike abstract sets in set theory, sets in probability always describe 'what can happen' when an experiment is run. Their elements are outcomes, and these sets help form events, define sample spaces, and build probability models. Examples include {H, T} for a coin toss or {1, 2, 3, 4, 5, 6} for a die roll."
//     },
//     obj2: {
//       question: "Why are sets important in probability?",
//       answer: "Sets are the basic way we describe everything that can happen in probability. Every outcome belongs to a set, and every event is just a set of outcomes. Sample spaces become the 'universe' of all outcomes, events become meaningful groups inside that universe, and probability models use these sets to assign chances. Sets provide the framework that all later concepts—events, probability functions, and distributions—rely on."
//     },
//     obj3: {
//       question: "What set operations are used in probability?",
//       answer: "Probability uses union (at least one event happens), intersection (both events happen), complement (event not happening), and difference (in one event but not the other). When two events share no outcomes, they are disjoint. These operations turn real-life statements about uncertainty into precise events that can be assigned probabilities, describing how events relate inside a sample space."
//     },
//     obj4: {
//       question: "How do sets become events in probability?",
//       answer: "An event is simply a set of outcomes within a sample space. Meaningful statements about what might happen are translated into sets: 'die shows even number' becomes {2, 4, 6}; 'waiting time less than 3 minutes' becomes interval (0, 3). Once expressed as a set, probability's tools—complements, unions, intersections, conditional relationships—can be applied to it."
//     },
//     obj5: {
//       question: "What types of sets are used in probability?",
//       answer: "Probability uses three main types: finite sets for discrete outcomes like coin flips or die rolls, countably infinite sets for counts like non-negative integers, and continuous sets (intervals on the real line) for measurements that can take any value in a range. These different types let us represent everything from simple discrete outcomes to full continuous scales."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Sets in Probability",
//       "description": "Learn sets in probability: definition, notation, types, set operations (union, intersection, complement), how sets become events, role in probability models, and connections to other concepts.",
//       "url": "https://www.learnmathclass.com/probability/sets",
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
//         "name": "Sets in Probability"
//       },
//       "teaches": [
//         "What sets are in probability: collections of possible outcomes",
//         "Why sets matter: framework for events, sample spaces, and models",
//         "Types of sets: finite, countably infinite, continuous intervals",
//         "Set operations: union, intersection, complement, difference, disjoint",
//         "How sets become events: translating statements to subsets",
//         "Sets in probability models: sample space, events, probability assignment",
//         "Common mistakes: confusing outcomes with events, mixing operations",
//         "Notation: {}, ∈, ⊆, ∪, ∩, ∅, Ω, complement symbols",
//         "Connections: sample spaces, events, probability functions, CDF, independence"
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
//           "name": "Sets in Probability",
//           "item": "https://www.learnmathclass.com/probability/sets"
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
// - [Random Variable](!/probability/definitions#random_variable) — an indicator is a binary-valued random variable
// - [Bernoulli Distribution](!/probability/definitions#bernoulli_distribution) — an indicator follows a Bernoulli distribution
// - [Expected Value](!/probability/definitions#expected_value) — $E[\\mathbf{1}_A] = P(A)$
// - [Event](!/probability/definitions#event) — the event $A$ that the indicator tracks`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     definition:{
//       title:`What Is a Set in Probability?`,
//       content:`
// A set in probability is simply a collection of possible outcomes of a random experiment. It plays the same structural role as a set in mathematics, but the focus is different.

// In set theory, a set is an abstract collection of objects with no context attached. In probability, a set always describes "what can happen" when an experiment is run. Its elements are outcomes, and these sets help us form events, define sample spaces, and build probability models.

// **Examples**:
// •  S{H, T}  — the outcomes of a coin toss
// • $ {1, 2, 3, 4, 5, 6}$ — the outcomes of a die roll
// • intervals like $[0, 5]$ — possible values of a continuous measurement

// In probability, sets are not abstract objects — they are the language we use to describe outcomes, events, and everything built on top of them.`,
//       before:``,
//       after:``,
  
  
//     },
//     purpose:{
//       title:`Why Sets Matter in Probability`,
//       content:`
// Sets matter in probability because they are the basic way we describe everything that can happen. Every outcome of a random experiment belongs to a set, and every event we talk about in probability is just a set of those outcomes. Once we see probability through sets, the entire structure becomes clearer: sample spaces become the "universe" of all outcomes, events become meaningful groups inside that universe, and probability models use these sets to assign chances to different possibilities.

// This is why sets come before every other concept — before events, before probability functions, and even before distributions. They give us the framework that all later ideas rely on.`,
//       before:``,
//       after:``,
  
//     },
  
//     types:{
  
//       title:`Types of Sets Used in Probability`,
//       content:`
// Probability deals with a few main kinds of sets, each matching a different type of random experiment. Some sets are small and finite, like the possible results of flipping a coin or rolling a die. Others are countably infinite, such as the set of non-negative integers when modeling counts. And in continuous situations, the sets are intervals on the real line, describing measurements that can take any value in a range. These different types of sets let us represent everything from simple discrete outcomes to full continuous scales, depending on the nature of the experiment.
// `,
//       before:``,
//       after:``,
  
//     },
//     operations:{
//       title:`Core Set Operations in Probability`,
//       content:`
// Probability uses the same basic operations as set theory, but with a different purpose. In set theory, union, intersection, complement, and difference are abstract tools for manipulating collections of objects. In probability, these operations gain a concrete interpretation: they describe how events relate to one another inside a sample space. The union of two events represents any outcome where at least one of them happens; the intersection represents outcomes where both occur; the complement represents the event "not happening"; and the difference keeps outcomes belonging to one event but not the other. When two events share no outcomes, they are disjoint. The full technical treatment of these operations belongs to the set-theory section, but here we use them as the machinery that turns real-life statements about uncertainty into precise events we can assign probabilities to.
// `,
//       before:``,
//       after:``,
  
//     },
//     events:{
//       title:`How Sets Become Events`,
//       content:`
// In probability, an event is nothing more than a set of outcomes. Once a sample space is defined, every meaningful statement about what might happen is translated into a set inside that space. Saying "the die shows an even number" becomes the set {2, 4, 6}; saying "the waiting time is less than 3 minutes" becomes the interval (0, 3). This translation is what turns everyday language into precise mathematical objects. Once an event is expressed as a set, all of probability's tools—probabilities, complements, unions, intersections, conditional relationships—can be applied to it. In this way, sets are not just background structure; they are the actual form that events take.
// `,
//       before:``,
//       after:``,
  
//     },
//     models:{
//       title:`Sets Inside Probability Models`,
//       content:`
// A probability model is built from three parts: the sample space, the collection of events, and the rule that assigns probabilities. All three rely directly on sets. The sample space is the set of all possible outcomes. Events are subsets of that space that describe meaningful statements about the experiment. And the probability function assigns a numerical value to each event-set, telling us how likely it is to occur. Whether the model is a simple coin toss, a multi-step random process, or a continuous measurement, sets provide the structure that the probability assignment is built on. Without sets, there would be no way to organize outcomes or define events that probabilities can attach to.
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes and Misunderstandings`,
//       content:`
// Several errors show up repeatedly when learners first connect sets to probability. One common mistake is confusing a single outcome with an event, even though an event can contain many outcomes. Another is mixing up union and intersection, which leads to incorrect interpretations such as treating "A or B" as "A and B." Some people treat complements incorrectly by forgetting that they are defined relative to the entire sample space, not just the part of the problem they happen to be focusing on. In continuous settings, a frequent misunderstanding is expecting individual points to have nonzero probability, even though their probability is actually zero. Recognizing these mistakes early helps prevent deeper errors when working with conditional probability, independence, and probability distributions.
// `,
//       before:``,
//       after:``,
  
//     },
//     connection:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// Sets link directly to every major idea in probability. [Sample spaces](!/probability/sample-space) are simply the largest sets that describe every possible outcome. Events are subsets that capture specific conditions we care about. Probability functions assign numerical values to these event-sets, turning structure into measurable likelihoods. The cumulative distribution function (CDF) is built from sets of the form (−∞, x], and conditional probability is defined by comparing intersections of sets. Even independence is expressed through the relationship between event-sets and how their probabilities combine. Because every major concept rests on sets, understanding them makes the entire framework of probability much easier to navigate.
// `,
//       before:``,
//       after:``,
  
//     },


//     notation:{
  
//       title:`Notation Used for Sets in Probability`,
//       content:`
// Notation Used for Sets in Probability

// Probability relies on a small collection of symbols to describe outcomes, events, and their relationships inside a sample space. These symbols come from set theory but gain specific meaning when applied to probability models. Here is the notation used most often:

// • { } — lists the outcomes inside a set  
// • $∈$ — indicates that an outcome belongs to a set  
// • $∉$ — indicates that an outcome does not belong to a set  
// • $⊆$ — shows that one set is contained inside another  
// • $⊂$ — strict subset (contained but not equal)  
// • $∪$ — union of two sets (either event occurs)  
// • $∩$ — intersection of two sets (both events occur)  
// • \\ — difference of sets (in one event but not the other)  
// • $∅$ — the empty set, containing no outcomes  
// • $Ω$ — the full sample space of all possible outcomes  
// • $Aᶜ$ or $A′$ — the complement of event A  
// • $(a, b), [a, b], (−∞, x]$ — intervals used for continuous outcomes  
// • $|A|$ — the number of elements in a finite set A

// These symbols allow us to write [events](!/probability/events) precisely, express how they relate to each other, and apply probability rules consistently.


// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@
      
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Symbols and Notations](!/math-symbols/set-theory) →@
      
// `,
//       before:``,
//       after:``,
  
//     },
//     // obj5:{
  
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
  
//     // },
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "Sets: The Starting Point of Probability",
//     content: `
// Probability starts with sets. Before we talk about events, sample spaces, random variables, or probability functions, we first need a way to describe "what can happen." Sets give us that language. They let us collect outcomes, group them into meaningful events, combine them, compare them, and build the entire structure of probability on top of them. Once sets are in place, everything else in probability becomes much easier to define and understand.`
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Sets in Probability: Foundation for Events and Models | Learn Math Class",
//         description: "Learn sets in probability: definition, notation, types, set operations (union, intersection, complement), how sets become events, role in probability models, and connections to other concepts.",
//         keywords: keyWords.join(", "),
//         url: "/probability/sets",
//         name: "Sets in Probability"
//       }
//     }
//   }
// }

// export default function SetsInProbabilityPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//           sectionsContent.definition.content,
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
//     {
//         id:'purpose',
//         title:sectionsContent.purpose.title,
//         link:'',
//         content:[
//           sectionsContent.purpose.content,
//         ]
//     },
//     {
//         id:'types',
//         title:sectionsContent.types.title,
//         link:'',
//         content:[
//           sectionsContent.types.content,
//         ]
//     },
//     {
//         id:'operations',
//         title:sectionsContent.operations.title,
//         link:'',
//         content:[
//           sectionsContent.operations.content,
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
//         id:'models',
//         title:sectionsContent.models.title,
//         link:'',
//         content:[
//           sectionsContent.models.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability of Sets</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (operations aggregation, mistakes aggregation, summary capstone)


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import vennTwoSetDiagrams from '@/app/components/probability/venn-explorer/vennTwoSetDiagrams'
import vennThreeSetDiagrams from '@/app/components/probability/venn-explorer/vennThreeSetDiagrams'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The set ideas probability is built on. The page covers what a set is in probability, the types of sets used, the core operations of union, intersection and complement, how sets become events, how they sit inside probability models, notation, and the common misunderstandings.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="46" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1"/><circle cx="32" cy="31" r="14" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.1"/><circle cx="48" cy="31" r="14" fill="none" stroke="#854F0B" stroke-width="1.1"/><path d="M40 19.5 A14 14 0 0 1 40 42.5 A14 14 0 0 1 40 19.5 Z" fill="#FAC775"/><circle cx="32" cy="31" r="14" fill="none" stroke="#185FA5" stroke-width="1.1"/><circle cx="48" cy="31" r="14" fill="none" stroke="#854F0B" stroke-width="1.1"/><text x="40" y="68" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle">&#8746;  &#8745;  complement</text></svg>`,
}

// MistakeFix (ledger) 2026-11-18: replaces the table mistakesTable (Mistake / What is actually correct); rows and wording taken from the table.
const conceptMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: "Mistake", instead: "What is actually correct" },
  mistakes: [
    { id: "events-as-sets-common-mistakes-1", wrong: "Treating a single outcome as an event", truth: "An event is a set of outcomes; a single outcome is one element of such a set." },
    { id: "events-as-sets-common-mistakes-2", wrong: "Mixing up union and intersection", truth: "“A or B” is the union $A ∪ B$; “A and B” is the intersection $A ∩ B$." },
    { id: "events-as-sets-common-mistakes-3", wrong: "Taking complements against a partial set", truth: "The complement $A^c$ is defined relative to the entire sample space $Ω$, not a subregion." },
    { id: "events-as-sets-common-mistakes-4", wrong: "Expecting individual points to have nonzero probability (continuous)", truth: "In continuous settings, single points have probability zero; only intervals carry positive probability." },
  ],
}
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

const tx_probabilitySetTypes = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { branchIf: 'for' },
  tree: {
    root: { name: 'Sets used in probability', sub: 'each kind matches a type of random experiment' },
    branches: [
      { condition: 'discrete outcomes', leaves: [
        { name: 'Finite', condition: 'Small sets with a limited number of elements.', example: 'the possible results of flipping a coin or rolling a die' },
        { name: 'Countably infinite', condition: 'Infinitely many elements that can still be listed one by one.', example: 'the non-negative integers, when modeling counts' }
      ] },
      { condition: 'continuous scales', leaves: [
        { name: 'Intervals', condition: 'Intervals on the real line.', example: 'measurements that can take any value in a range' }
      ] }
    ]
  }
};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// FormulaSheet (grouped) 2026-11-19: replaces the table summaryTable (probability concept and its set-theoretic definition); the ten rows, their wording and the two links come from the table, grouped into three families.
const probabilityAsSetsSheet = {
  groups: [
    { id: 'space', name: 'The space and its parts', pairs: [
      [{ formula: '$\\Omega$', text: '[Sample space](!/probability/sample-space): the set containing every possible outcome of the experiment' },
       { formula: 'one element of $\\Omega$', text: 'Outcome: a single element of $\\Omega$' }],
      [{ formula: '$A \\subseteq \\Omega$', text: '[Event](!/probability/events): any subset of $\\Omega$' },
       { formula: '$P(A)$', text: 'Probability of an event: a number assigned to a subset $A$ of $\\Omega$ by the probability function' }],
    ] },
    { id: 'special', name: 'Two special events', pairs: [
      [{ formula: '$\\varnothing$', text: 'Impossible event: the empty set' },
       { formula: '$\\Omega$', text: 'Certain event: the full sample space' }],
    ] },
    { id: 'combining', name: 'Combining events', pairs: [
      [{ formula: '$A \\cup B$', text: '“A or B”: the union' },
       { formula: '$A \\cap B$', text: '“A and B”: the intersection' }],
      [{ formula: '$A^c = \\Omega \\setminus A$', text: '“not A”: the complement' },
       { formula: '$A \\cap B = \\varnothing$', text: 'Disjoint events: two events $A$, $B$ with nothing in common' }],
    ] },
  ],
}

// FeatureMatrix 2026-11-14: replaces the table operationsTable ("Core Set Operations in Probability"); converted from the table's own cells.
const fm_operationsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Symbol","type":"text"},{"id":"c2","name":"Set meaning","type":"text"},{"id":"c3","name":"Probability meaning","type":"text"}],"items":[{"id":"r1","name":"Union","values":{"c1":"A ∪ B","c2":"elements in A, in B, or in both","c3":"at least one of the events occurs"}},{"id":"r2","name":"Intersection","values":{"c1":"A ∩ B","c2":"elements in both A and B","c3":"both events occur simultaneously"}},{"id":"r3","name":"Complement","values":{"c1":"A$^{c}$ or A&prime;","c2":"elements of &Omega; that are not in A","c3":"event A does not occur"}},{"id":"r4","name":"Difference","values":{"c1":"A \\ B","c2":"elements in A but not in B","c3":"A occurs and B does not"}},{"id":"r5","name":"Disjoint","values":{"c1":"A ∩ B = ∅","c2":"A and B share no elements","c3":"the two events cannot both occur"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Probability methods", items: [
      { skill: "Find the probability of A or B", href: "/probability/methods#addition-rule", desc: "The question says \"or\": a heart or a king, an even number or a number above $4$, rain or wind.", level: "atomic" },
      { skill: "Find probabilities from a two-way table", href: "/probability/methods/contingency-tables", desc: "Joint, marginal and conditional probabilities: pick the right cell and the right total.", level: "composite" },
    ] },
    { title: "Set theory methods", items: [
      { skill: "Fill a two-set Venn diagram", href: "/set-theory/methods/venn-two-sets", desc: "Place elements or counts in the four regions of a two-set Venn diagram: the overlap first, then each set alone, then the outside.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

export async function getStaticProps(){

  const keyWords = [
    'sets in probability',
    'probability set theory',
    'events and sets',
    'sample space and sets',
    'probability set operations',
    'union intersection probability',
    'complement in probability',
    'set notation probability',
    'probability events as sets',
    'disjoint events',
    'sets and probability models',
    'finite infinite sets probability',
    'continuous sets probability',
    'set operations examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // operations — aggregation: 5 set operations × symbol × set meaning × probability meaning
  const operationsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Symbol</th>
      <th style="${tableHeaders.aggregation}">Set meaning</th>
      <th style="${tableHeaders.aggregation}">Probability meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A &cup; B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">elements in A, in B, or in both</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at least one of the events occurs</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A &cap; B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">elements in both A and B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both events occur simultaneously</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> or A&prime;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">elements of &Omega; that are not in A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">event A does not occur</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">elements in A but not in B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A occurs and B does not</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Disjoint</td>
      <td style="padding: 12px 15px; color: #34495e;">A &cap; B = &empty;</td>
      <td style="padding: 12px 15px; color: #34495e;">A and B share no elements</td>
      <td style="padding: 12px 15px; color: #34495e;">the two events cannot both occur</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: 4 misconceptions × what is actually correct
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Treating a single outcome as an event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">an event is a set of outcomes; a single outcome is one element of such a set</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mixing up union and intersection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&ldquo;A or B&rdquo; is the union A &cup; B; &ldquo;A and B&rdquo; is the intersection A &cap; B</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Taking complements against a partial set</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the complement A<sup>c</sup> is defined relative to the entire sample space &Omega;, not a subregion</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Expecting individual points to have nonzero probability (continuous)</td>
      <td style="padding: 12px 15px; color: #34495e;">in continuous settings, single points have probability zero; only intervals carry positive probability</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone: 10 probability concepts × set-theoretic definition
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Probability concept</th>
      <th style="${tableHeaders.summary}">Set-theoretic definition</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/sample-space" style="${linkStyle}">Sample space</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the set &Omega; containing every possible outcome of the experiment</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a single element of &Omega;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/events" style="${linkStyle}">Event</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any subset of &Omega;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Impossible event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the empty set &empty;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Certain event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the full sample space &Omega;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&ldquo;A or B&rdquo;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the union A &cup; B</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&ldquo;A and B&rdquo;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the intersection A &cap; B</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&ldquo;not A&rdquo;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the complement A<sup>c</sup> = &Omega; \\ A</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Disjoint events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two events A, B with A &cap; B = &empty;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Probability of an event</td>
      <td style="padding: 12px 15px; color: #34495e;">a number P(A) assigned to a subset A of &Omega; by the probability function</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — what a set is, why
  // sets matter, core operations, how sets become events, types of sets.
  // The events page deferred union vs intersection here; the operations h2
  // serves the list, so what survives is the specific or/and error the
  // Common Mistakes section flags. Proper vs improper subset defers to
  // /set-theory/subsets, and the continuous point-probability question to
  // probability-function/pdf, the dedicated page for densities.
  // FAQ pass 2026-10-31: kept all three. Added "exactly one of A and B" as a
  // set (the wrong working of the first worked mistake, {2, 5}) and the
  // heart-or-king count (pitfall under How Sets Become Events); no heading
  // asks either.
  const faqQuestions = {
    obj1: {
      question: "Does “A or B” mean union or intersection?",
      answer: "Union. “A or B” is A ∪ B, the event that at least one of them occurs; “A and B” is A ∩ B, the event that both occur. Swapping the two is among the most common errors here. Note also that mathematical “or” is inclusive — A ∪ B includes the outcomes where both happen, not just where exactly one does.",
      sectionId: "mistakes"
    },
    obj2: {
      question: "What is the complement of an event taken relative to?",
      answer: "The entire sample space, always. Aᶜ contains every outcome in Ω that is not in A — not merely the outcomes in whatever sub-part of the problem you happen to be looking at. Narrowing the reference set silently is a common error, and it breaks the rule that P(A) and P(Aᶜ) together account for all the probability.",
      sectionId: "mistakes"
    },
    obj3: {
      question: "Are sets in probability different from sets in set theory?",
      answer: "Same objects, different job. Set theory treats union, intersection and complement as abstract operations on arbitrary collections. Probability fixes the collections to be outcomes of an experiment, so the same operations acquire meanings: union becomes “at least one happens”, intersection “both happen”, complement “does not happen”. The machinery is borrowed unchanged; only the interpretation is new.",
      sectionId: "operations"
    },
    obj4: {
      question: "How do you write “exactly one of A and B” as an event?",
      answer: "As $(A \\setminus B) \\cup (B \\setminus A)$: the outcomes of $A$ outside $B$ together with those of $B$ outside $A$. It is the union with the overlap removed, $(A \\cup B) \\setminus (A \\cap B)$, and it matches the everyday exclusive “or”. On a die, with $A = \\{2, 4, 6\\}$ and $B = \\{4, 5, 6\\}$, it is $\\{2, 5\\}$ with probability $\\frac{1}{3}$, against $\\frac{2}{3}$ for the union.",
      sectionId: "mistakes"
    },
    obj5: {
      question: "What is the probability of drawing a heart or a king?",
      answer: "$\\frac{16}{52} = \\frac{4}{13}$. “A heart or a king” is the union of the $13$ hearts and the $4$ kings, and the king of hearts belongs to both, so the union holds $13 + 4 - 1 = 16$ cards. Reading the “or” as an intersection leaves only the king of hearts, $\\frac{1}{52}$, and adding $13 + 4$ without the subtraction gives $\\frac{17}{52}$, counting that card twice.",
      sectionId: "events"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Sets in Probability",
      "description": "Learn sets in probability: definition, notation, types, set operations (union, intersection, complement), how sets become events, role in probability models, and connections to other concepts.",
      "url": "https://www.learnmathclass.com/probability/sets",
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
        "name": "Sets in Probability"
      },
      "teaches": [
        "What sets are in probability: collections of possible outcomes",
        "Why sets matter: framework for events, sample spaces, and models",
        "Types of sets: finite, countably infinite, continuous intervals",
        "Set operations: union, intersection, complement, difference, disjoint",
        "How sets become events: translating statements to subsets",
        "Sets in probability models: sample space, events, probability assignment",
        "Common mistakes: confusing outcomes with events, mixing operations",
        "Notation: {}, ∈, ⊆, ∪, ∩, ∅, Ω, complement symbols",
        "Connections: sample spaces, events, probability functions, CDF, independence"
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
          "name": "Sets in Probability",
          "item": "https://www.learnmathclass.com/probability/sets"
        }
      ]
    }
  }

  // Concept introduction (section "definition", "What Is a Set in
  // Probability?") — template F, two descriptions shown to agree. Running
  // instance: statements about a die roll written as sets of faces. Old
  // definition text is kept in sectionsContent.definition, unused; its four
  // passages are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciDieSetsTable = ciTableOpen(['statement about the roll', 'as a set of faces', 'probability']) +
    ciRow(['an even number', '{2, 4, 6}', '3/6']) +
    ciRow(['at least 5', '{5, 6}', '2/6'], { shade: true }) +
    ciRow(['any face at all', '{1, 2, 3, 4, 5, 6}', '6/6 = 1']) +
    ciRow(['a 7', '∅, the empty set', '0'], { shade: true, last: true }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Sample Space](!/probability/definitions#sample_space) — the set of all possible outcomes of a random experiment
- [Event](!/probability/definitions#event) — a subset of the sample space
- [Elementary Event](!/probability/definitions#elementary_event) — an event consisting of exactly one outcome
- [Union of Sets](!/probability/definitions#union_of_sets) — the event that at least one of $A$ or $B$ occurs
- [Intersection of Sets](!/probability/definitions#intersection_of_sets) — the event that both $A$ and $B$ occur simultaneously
- [Complement of a Set](!/probability/definitions#complement_of_set) — all outcomes in the sample space that are not in $A$
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — $A$ and $B$ cannot happen at the same time: $A \\cap B = \\emptyset$
- [Venn Diagram](!/probability/definitions#venn_diagram) — overlapping circles that depict events and their relationships within a sample space`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    definition:{
      title:`What Is a Set in Probability?`,
      content:`
A set in probability is simply a collection of possible outcomes of a random experiment. It plays the same structural role as a set in mathematics, but the focus is different.

In set theory, a set is an abstract collection of objects with no context attached. In probability, a set always describes "what can happen" when an experiment is run. Its elements are outcomes, and these sets help us form events, define sample spaces, and build probability models.

**Examples**:
•  {H, T}  — the outcomes of a coin toss
• {1, 2, 3, 4, 5, 6} — the outcomes of a die roll
• intervals like $[0, 5]$ — possible values of a continuous measurement

In probability, sets are not abstract objects — they are the language we use to describe outcomes, events, and everything built on top of them.`,
      before:``,
      after:``,
  
  
    },
    purpose:{
      title:`Why Sets Matter in Probability`,
      content:`
Sets matter in probability because they are the basic way we describe everything that can happen. Every outcome of a random experiment belongs to a set, and every event we talk about in probability is just a set of those outcomes. Once we see probability through sets, the entire structure becomes clearer: sample spaces become the "universe" of all outcomes, events become meaningful groups inside that universe, and probability models use these sets to assign chances to different possibilities.

This is why sets come before every other concept — before events, before probability functions, and even before distributions. They give us the framework that all later ideas rely on.`,
      before:``,
      after:``,
  
    },
  
    types:{
  
      title:`Types of Sets Used in Probability`,
      content:`
Probability deals with a few main kinds of sets, each matching a different type of random experiment. Some sets are small and finite, like the possible results of flipping a coin or rolling a die. Others are countably infinite, such as the set of non-negative integers when modeling counts. And in continuous situations, the sets are intervals on the real line, describing measurements that can take any value in a range. These different types of sets let us represent everything from simple discrete outcomes to full continuous scales, depending on the nature of the experiment.
`,
      before:``,
      after:``,
  
    },
    operations:{
      title:`Core Set Operations in Probability`,
      content:`
Probability uses the same basic operations as set theory, but with a different purpose. In set theory, union, intersection, complement, and difference are abstract tools for manipulating collections of objects. In probability, these operations gain a concrete interpretation: they describe how events relate to one another inside a sample space. The union of two events represents any outcome where at least one of them happens; the intersection represents outcomes where both occur; the complement represents the event "not happening"; and the difference keeps outcomes belonging to one event but not the other. When two events share no outcomes, they are disjoint. The full technical treatment of these operations belongs to the set-theory section, but here we use them as the machinery that turns real-life statements about uncertainty into precise events we can assign probabilities to.

@academic[pitfall,aside:true,width:35%:Dropping the overlap from a union
Taking "even or greater than 3" on a die as one or the other but not both gives $\\{2, 5\\}$ and $P = \\frac{2}{6}$. The union keeps the overlap: $\\{2, 4, 5, 6\\}$, so $P = \\frac{4}{6} = \\frac{2}{3}$.
[Read more](!#pitfall-dropping-the-overlap-from-a-union)]@

Each operation can be tried on a single die roll. With $A = \\{2, 4, 6\\}$, the event "even", and $B = \\{4, 5, 6\\}$, the event "greater than 3", the union $A \\cup B$ is the event "even or greater than 3", the intersection $A \\cap B$ is "even and greater than 3", and the complement $A^c$ is "odd".
`,
      before:``,
      after:``,
  
    },
    events:{
      title:`How Sets Become Events`,
      content:`
In probability, an event is nothing more than a set of outcomes. Once a sample space is defined, every meaningful statement about what might happen is translated into a set inside that space. Saying "the die shows an even number" becomes the set {2, 4, 6}; saying "the waiting time is less than 3 minutes" becomes the interval (0, 3). This translation is what turns everyday language into precise mathematical objects. Once an event is expressed as a set, all of probability's tools—probabilities, complements, unions, intersections, conditional relationships—can be applied to it. In this way, sets are not just background structure; they are the actual form that events take.

@academic[pitfall,aside:true,width:35%:Swapping union and intersection
Reading "a heart or a king" as the intersection leaves only the king of hearts, $P = \\frac{1}{52}$. The union holds $13 + 4 - 1 = 16$ cards, so $P = \\frac{16}{52} = \\frac{4}{13}$.
[Read more](!#mistakes)]@

Statements that join two conditions are translated the same way: each condition becomes its own set, and the connecting word decides how the two sets are combined. For a card drawn from a standard deck, "a heart" is a set of 13 cards and "a king" is a set of 4.
`,
      before:``,
      after:``,
  
    },
    models:{
      title:`Sets Inside Probability Models`,
      content:`
A probability model is built from three parts: the sample space, the collection of events, and the rule that assigns probabilities. All three rely directly on sets. The sample space is the set of all possible outcomes. Events are subsets of that space that describe meaningful statements about the experiment. And the probability function assigns a numerical value to each event-set, telling us how likely it is to occur. Whether the model is a simple coin toss, a multi-step random process, or a continuous measurement, sets provide the structure that the probability assignment is built on. Without sets, there would be no way to organize outcomes or define events that probabilities can attach to.
`,
      before:``,
      after:``,
  
    },
    mistakes:{
      title:`Common Mistakes and Misunderstandings`,
      content:`Several errors show up repeatedly when learners first connect sets to probability. One common mistake is confusing a single outcome with an event, even though an event can contain many outcomes. Another is mixing up union and intersection, which leads to incorrect interpretations such as treating "A or B" as "A and B." Some people treat complements incorrectly by forgetting that they are defined relative to the entire sample space, not just the part of the problem they happen to be focusing on. In continuous settings, a frequent misunderstanding is expecting individual points to have nonzero probability, even though their probability is actually zero. Recognizing these mistakes early helps prevent deeper errors when working with conditional probability, independence, and probability distributions.`,
      before:``,
      after: `In probability, or is inclusive: the union $A \\cup B$ contains the outcomes that lie in both events, and $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. Checking that the union is never less likely than the larger of the two events catches the slip.`,
  
    },
    connection:{
      title:`Connections to Other Probability Concepts`,
      content:`
Sets link directly to every major idea in probability. [Sample spaces](!/probability/sample-space) are simply the largest sets that describe every possible outcome. Events are subsets that capture specific conditions we care about. Probability functions assign numerical values to these event-sets, turning structure into measurable likelihoods. The cumulative distribution function (CDF) is built from sets of the form (−∞, x], and conditional probability is defined by comparing intersections of sets. Even independence is expressed through the relationship between event-sets and how their probabilities combine. Because every major concept rests on sets, understanding them makes the entire framework of probability much easier to navigate.
`,
      before:``,
      after:``,
  
    },


    notation:{
      title:`Notation Used for Sets in Probability`,
      lead:`The symbols of set theory, read as statements about events — each operation on sets becomes a sentence about what happens on one trial. All are catalogued among the [probability symbols](!/math-symbols/probability) and the [set theory symbols](!/math-symbols/set-theory).`,
      inherited:`Braces, $\\in$ and $\\notin$ come from [set basics](!/set-theory/basics#2); $\\subseteq$ and $\\subset$ from [subsets](!/set-theory/subsets#6); the operation symbols themselves from [set operations notation](!/set-theory/operations#notation); $\\Omega$ from [sample space notation](!/probability/sample-space#notation); $|A|$ from [cardinality](!/set-theory/cardinality#notation).`,
      entries:[
        {
          id:'union-event',
          tex:`$A \\cup B$`,
          read:`A or B`,
          means:`The event that at least one of $A$, $B$ happens — every outcome in $A$, in $B$, or in both.`,
          cases:`On a die, with $A = \\{2, 4, 6\\}$ (even) and $B = \\{4, 5, 6\\}$ (greater than 3), $A \\cup B$ is "even or greater than 3": $\\{2, 4, 5, 6\\}$.`,
          confusedWith:`The everyday exclusive "or". The union keeps the overlap: dropping $\\{4, 6\\}$ leaves $\\{2, 5\\}$ and a probability of $\\frac{2}{6}$ instead of $\\frac{4}{6}$, as **Common Mistakes and Misunderstandings** below works through.`,
        },
        {
          id:'intersection-event',
          tex:`$A \\cap B$`,
          read:`A and B`,
          means:`The event that both $A$ and $B$ happen — the outcomes the two events share.`,
          cases:`With the same die events, $A \\cap B$ is "even and greater than 3": $\\{4, 6\\}$.`,
          confusedWith:`The union. Treating "A or B" as "A and B" is one of the most common slips when sets are first read as events.`,
        },
        {
          id:'complement-event',
          tex:`$A^c$`,
          read:`not A — the complement of A`,
          means:`The event that $A$ does not happen: every outcome of the sample space $\\Omega$ that is not in $A$.`,
          cases:`For $A = \\{2, 4, 6\\}$ on a die, $A^c$ is "odd": $\\{1, 3, 5\\}$.`,
          alsoWritten:`$A'$`,
          confusedWith:`A complement taken within part of the problem. The complement is always relative to the whole sample space $\\Omega$, not to the outcomes currently in view.`,
        },
        {
          id:'difference-event',
          tex:`$A \\setminus B$`,
          read:`A but not B`,
          means:`The outcomes that belong to $A$ but not to $B$ — the event that $A$ happens and $B$ does not.`,
          cases:`With the same die events, $A \\setminus B$ is "even but not greater than 3": $\\{2\\}$.`,
          confusedWith:`The complement. $A \\setminus B$ removes only $B$ from $A$; $A^c$ removes $A$ from the whole sample space.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,
    },

    summary:{
      title:`Sets and Probability at a Glance`,
      content:`
The page has shown that sets are not just background scaffolding — they are the language probability speaks. Every concept introduced so far reduces, when read carefully, to a precise statement about subsets of a sample space. The sheet below collects this correspondence in one place: each major probability concept is paired with its set-theoretic definition, making explicit the mapping that runs through every section of the page.`,
      before:``,
      after:``,
    },
    // obj5:{
  
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
  
    // },
  
  }


  const introContent = {
    id: "intro",
    title: "Sets: The Starting Point of Probability",
    content: `
Probability starts with sets. Before we talk about events, sample spaces, random variables, or probability functions, we first need a way to describe "what can happen." Sets give us that language. They let us collect outcomes, group them into meaningful events, combine them, compare them, and build the entire structure of probability on top of them. Once sets are in place, everything else in probability becomes much easier to define and understand.`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    dieSetsTable: ciDieSetsTable,
  };

  const demoUnits = {
    u_operations_0: demoUnitFrame({
      svg: vennTwoSetDiagrams.intersectionSelected,
      caption: 'Two events with their intersection selected',
      text: 'Union, intersection and complement act on events exactly as on sets, and the Venn diagram shows them as regions: the selected overlap is A and B, both circles together are A or B, and the outside is the complement of their union. Each region carries a probability and the four regions add to 1. Click a region and read its probability on the',
      href: '/probability/visual-tools/venn-diagrams/two-sets',
      linkText: 'two-set Venn diagram tool',
    }),
    u_events_1: demoUnitFrame({
      svg: vennThreeSetDiagrams.outsideRegionSelected,
      caption: 'Three events inside a sample space, the outside region selected',
      text: 'The rectangle is the sample space and the circles are events inside it; the selected region holds the outcomes that belong to none of the three events, and its probability is what remains after the seven inner regions are accounted for. Every region is itself an event. Select regions and add their probabilities on the',
      href: '/probability/visual-tools/venn-diagrams/three-sets',
      linkText: 'three-set Venn diagram tool',
    }),
  };


  // MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.mistakes into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-overlap-from-a-union', name: `Dropping the overlap from a union`, errorAt: 0,
        what: `The event "A or B" is read as one or the other but not both, so the outcomes that belong to both events are left out. In probability, "or" is inclusive: the union keeps every outcome that is in $A$, in $B$, or in both.`,
        wrong: [`On a die, with $A = \\{2, 4, 6\\}$ (even) and $B = \\{4, 5, 6\\}$ (greater than 3), only the outcomes in exactly one of the events are kept.`, `$$\\{2, 5\\}, \\quad P = \\frac{2}{6} = \\frac{1}{3}$$`],
        right: [`The union also keeps the overlap $A \\cap B = \\{4, 6\\}$.`, `$$A \\cup B = \\{2, 4, 5, 6\\},$$
$$P(A \\cup B) = \\frac{4}{6} = \\frac{2}{3}$$`],
        why: `In everyday speech "or" often means one choice only, as in "tea or coffee". The set union carries no such restriction.`,
        check: `The union contains each of the two events, so its probability is never smaller than the larger of $P(A)$ and $P(B)$. Here $P(A) = \\frac{3}{6}$, and the wrong answer $\\frac{2}{6}$ is smaller.` },
    ],
  };

  return {
    props: {
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      operationsTable,
      mistakesTable,
      summaryTable,
      seoData: {
        title: "Sets in Probability: Foundation for Events and Models | Learn Math Class",
        description: "Learn sets in probability: definition, notation, types, set operations (union, intersection, complement), how sets become events, role in probability models, and connections to other concepts.",
        keywords: keyWords.join(", "),
        url: "/probability/sets",
        name: "Sets in Probability"
      }
    }
  }
}

export default function SetsInProbabilityPage({ pitfallData,
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  operationsTable,
  mistakesTable,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "definition" concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `"Roll an even number" is a sentence. To give it a probability, it helps to say exactly which outcomes it covers.`,
        content: [
          `A die has six faces, and each statement about the roll is true for some of them and false for the rest.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Every statement about a die roll picks out a collection of faces.`,
        content: [
          ciTable('dieSetsTable'),
          `Once the collection is written down, the probability for a fair die is a count: the faces in the collection over $6$.`,
        ],
      },
      {
        id: 'agree',
        lead: `The words and the set say the same thing; the set is what can be counted and combined.`,
        content: [
          `In set theory, a set is an abstract collection of objects with no context attached. In probability, a set always describes "what can happen" when an experiment is run. Its elements are outcomes, and these sets help us form events, define sample spaces, and build probability models.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **set** in probability is a collection of possible outcomes of a random experiment.`,
        formula: [
          `A set in probability is simply a collection of possible outcomes of a random experiment. It plays the same structural role as a set in mathematics, but the focus is different.`,
          `**Examples**:
•  {H, T}  — the outcomes of a coin toss
• {1, 2, 3, 4, 5, 6} — the outcomes of a die roll
• intervals like $[0, 5]$ — possible values of a continuous measurement`,
        ],
        footer: `So "an even number" on a die is the set $\\{2, 4, 6\\}$, with probability $\\frac{3}{6} = \\frac{1}{2}$.`,
      },
      {
        id: 'kind',
        lead: `Sets are the language in which outcomes, events and models are written.`,
        content: [
          `In probability, sets are not abstract objects — they are the language we use to describe outcomes, events, and everything built on top of them.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A set records which outcomes are included — not their order, and not how often they are listed.`,
        content: [
          `$\\{2, 4, 6\\}$ and $\\{6, 2, 4, 4\\}$ are the same set. Experiments in which order matters need outcomes that record it, such as ordered pairs. How sets turn into events is set out in [how sets become events](!/probability/sets#events).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, why sets matter, the types of sets used, the core operations, how sets become events, sets inside probability models, common mistakes and connections to other concepts.`,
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
            current={'/probability/sets'}
          />,
        ]
    },
    {
        id:'purpose',
        title:sectionsContent.purpose.title,
        link:'',
        content:[
          sectionsContent.purpose.content,
        ]
    },
    {
        id:'types',
        title:sectionsContent.types.title,
        link:'',
        content:[
          sectionsContent.types.content,
          <DiagramFrame
            key={'taxonomy-probability-set-types'}
            id="probability-set-types"
            title="Types of Sets Used in Probability"
            source="/probability/sets"
            related={false}
          >
            <Taxonomy data={tx_probabilitySetTypes} variant="tree" />
          </DiagramFrame>,
        ]
    },
    {
        id:'operations',
        title:sectionsContent.operations.title,
        link:'',
        content:[
          sectionsContent.operations.content,
          <DiagramFrame
            key={'feature-matrix-sets-core-set-operations-probability-matrix'}
            id="sets-core-set-operations-probability-matrix"
            title="Core Set Operations in Probability"
            source="/probability/sets"
            related={false}
          >
            <FeatureMatrix data={fm_operationsTable} />
          </DiagramFrame>,
                  <div key={'unit-u_operations_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_operations_0 }} />,
          `These regions are what turn sets into events.`,
          `@academic[punchline:In probability, "or", "and" and "not" are union, intersection and complement, applied to sets of outcomes.]@`,
        ]
    },
    {
        id:'events',
        title:sectionsContent.events.title,
        link:'',
        content:[
          sectionsContent.events.content,
                  <div key={'unit-u_events_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_events_1 }} />,
          `Probability models are built from exactly these sets.`,
        ]
    },
    {
        id:'models',
        title:sectionsContent.models.title,
        link:'',
        content:[
          sectionsContent.models.content,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
          <DiagramFrame
            key={'mistake-fix-events-as-sets-common-mistakes'}
            id="events-as-sets-common-mistakes"
            title="Common Mistakes with Events as Sets"
            source="/probability/sets"
            related={false}
          >
            <MistakeFix data={conceptMistakesLedger} variant="ledger" />
          </DiagramFrame>,
          `The list above names the mistakes in words. The frame below works one of them through with numbers.`,
          <DiagramFrame
            key={'mistakes-mistakes'}
            id="probability-set-pitfalls"
            title="Common pitfalls with events as sets"
            source="/probability/sets"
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
            key={'formula-sheet-probability-as-sets'}
            id="probability-concepts-as-sets"
            title="Probability Concepts in Set Language"
            source="/probability/sets"
            related={false}
          >
            <FormulaSheet data={probabilityAsSetsSheet} variant="grouped" />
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
        title:`Sets in Probability FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability of Sets</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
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
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}