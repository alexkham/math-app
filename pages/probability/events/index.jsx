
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
//     'events in probability',
//     'probability events',
//     'sample space',
//     'mutually exclusive events',
//     'independent events',
//     'complementary events',
//     'union of events',
//     'intersection of events',
//     'disjoint events',
//     'event operations',
//     'set theory probability',
//     'Venn diagrams probability',
//     'conditional events',
//     'event relationships'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is an event in probability?",
//       answer: "An event is a meaningful collection of outcomes from a sample space. Events represent situations we care about, such as 'the result is 4' or 'the value falls in a certain range.' They can contain one outcome or many, and serve as the basic objects we reason about, compare, and assign probabilities to in probability theory."
//     },
//     obj2: {
//       question: "How are events related to sample space?",
//       answer: "The sample space is the collection of all possible outcomes of an experiment. Events are formed by grouping some of these outcomes together into meaningful situations. The sample space provides the universe of possibilities, while events provide the structure we work with inside it."
//     },
//     obj3: {
//       question: "What is the difference between union and intersection of events?",
//       answer: "The union of events represents a situation where one event or another occurs - at least one happens. The intersection captures situations where events occur together - both happen simultaneously. Union uses 'or' logic while intersection uses 'and' logic, reflecting how we combine possibilities."
//     },
//     obj4: {
//       question: "What does it mean for events to be independent?",
//       answer: "Events are independent when knowing that one occurs tells us nothing about whether the other occurs - they do not influence each other. Independence means their occurrence patterns do not interact, and the presence of one event does not change how we think about the other."
//     },
//     obj5: {
//       question: "How do events relate to set theory?",
//       answer: "Events behave exactly like sets - each event corresponds to a collection of outcomes. Set operations mirror event operations: union becomes 'or', intersection becomes 'and', complements describe what's outside the event, and relationships like subsets and overlap come directly from set structure. Venn diagrams visualize these relationships perfectly."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Events in Probability",
//       "description": "Learn probability events: how outcomes group into meaningful situations. Understand sample space, event operations, union, intersection, independence, and set-theoretic foundations.",
//       "url": "https://www.learnmathclass.com/probability/events",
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
//         "name": "Events in Probability"
//       },
//       "teaches": [
//         "How events are formed from sample space outcomes",
//         "Event types: elementary, empty, certain, complement, union, intersection, disjoint",
//         "Set-theoretic view of events and Venn diagram interpretations",
//         "Relationships between events: subsets, equality, disjointness, partitions",
//         "How probability assignments attach to events",
//         "Independence: when events do not influence each other",
//         "Conditional events and restricted sample spaces",
//         "Common event patterns in probability problems"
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
//           "name": "Events in Probability",
//           "item": "https://www.learnmathclass.com/probability/events"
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
// - [Event](!/probability/definitions#event) — a subset $A \\subseteq \\Omega$ of the sample space
// - [Elementary Event](!/probability/definitions#elementary_event) — an event containing exactly one outcome
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — events each assigned equal probability
// - [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — events with $A \\cap B = \\emptyset$, cannot occur simultaneously
// - [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ within which events are defined
// - [Union of Sets](!/probability/definitions#union_of_sets) — $A \\cup B$, all outcomes in $A$ or $B$
// - [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, outcomes in both $A$ and $B$
// - [Complement of a Set](!/probability/definitions#complement_of_set) — $A^c$, all outcomes not in $A$
// - [Null Set](!/probability/definitions#null_set) — $\\emptyset$, the impossible event`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     sample:{
//       title:`Sample Space and Events`,
//       content:`
// In probability we start with the idea of a **sample space**: the collection of all possible outcomes of an experiment or situation. Once this full list of possibilities exists, we naturally group some of them together into meaningful situations — these are the **events** we reason about.

// An event might contain just one outcome or many of them. What matters is that it represents a situation we care about: "the result is 4," "the value falls in a certain range," "the system enters a failure mode," and so on.

// Seeing events as groups of outcomes is what allows us to compare possibilities, describe relationships between them, and eventually assign probabilities. The sample space provides the universe; events provide the structure we work with inside it.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     types:{
//       title:`Event Structure and Types`,
//       content:`
// Events can take many forms depending on how outcomes are grouped together. Some events capture a very specific situation, while others represent broad conditions that include many possibilities. A few patterns appear repeatedly:

// - **Elementary event** — a situation containing exactly one outcome.
// - **Empty event** — a situation that cannot happen.
// - **Certain event** — a situation that always happens.
// - **Complement** — everything that is "not" the event.
// - **Union** — a situation where one event *or* another occurs.
// - **Intersection** — a situation where events occur **together**.
// - **Disjoint events** — situations that cannot both occur.
// - **Difference (A − B)** — situations in A that do not include B.

// These forms reflect how we describe possibilities in real situations. Some events are narrow and precise; others are broad and flexible. All of them help us organize uncertainty in a structured way.
// `,
//       before:``,
//       after:``,
  
//     },
//     sets:{
//       title:`Set-Theoretic View`,
//       content:`
// Events behave exactly like sets, and this is not an accident. Each event corresponds to a collection of outcomes, so the natural operations on events mirror the operations on sets.

// This view makes probability easier to work with. Union becomes the event that happens when at least one situation holds. Intersection captures situations that happen together. Complements describe everything outside the event. Relationships such as subsets, equality, and overlap all come directly from basic set structure.

// Venn diagrams fit perfectly here: they visualize how events relate, how they overlap, and how they combine. Thinking of events as sets gives a clear geometric intuition that supports every later concept in probability.
// `,
//       before:``,
//       after:``,
  
//     },
//     relations:{
//       title:`Relations Between Events`,
//       content:`
// Once events are viewed as sets, natural relationships between them become clear. Some events fit entirely inside others, some overlap, and some exclude each other completely. These relationships shape how we reason about uncertainty.

// - **Subset (A ⊆ B)** — whenever A happens, B happens as well.
// - **Equality of events** — two events represent exactly the same situations.
// - **Disjointness** — events share no outcomes; they cannot occur together.
// - **Overlap** — events share some situations but not all.
// - **Partitions** — a collection of disjoint events that cover all possibilities.
// - **Difference** — the part of one event that does not include the other.

// These relationships are the backbone of how events combine, how they are compared, and how more advanced ideas like conditional probability and total probability are built.
// `,
//       before:``,
//       after:``,
  
//     },
//     assignement:{
//       title:`Events and Probability Assignments
// `,
//       content:`
//       Probabilities are attached to events, not to individual outcomes in isolation. Once events are understood as meaningful collections of outcomes, assigning probabilities becomes the way we measure how likely these situations are to occur.

// Larger events naturally represent more possibilities, and smaller events represent fewer. When two events cannot happen together, their chances simply add. When events overlap, their probabilities interact through the structure of that overlap.

// This section does not introduce formulas yet — only the intuitive idea that probability is a measure placed on events, and the structure of the events themselves determines how those probabilities behave.
// `,
//       before:``,
//       after:``,
  
//     },
  
//     independence:{
  
//       title:`Independence `,
//       content:`
// Sometimes two events do not influence each other in any meaningful way. When knowing that one occurs tells us nothing about whether the other occurs, we treat them as **independent**. This idea appears constantly in real situations: repeated measurements, separate components in a system, unrelated conditions, or outcomes that come from different sources.

// Independence is not about numbers yet — it is about the absence of connection. When events are independent, their occurrence patterns do not interact. When they are not independent, the presence of one event changes how we think about the other.

// This conceptual distinction is crucial, because almost every larger structure in probability — conditional probability, total probability, Bayes' reasoning, and random variables — behaves differently depending on whether events influence each other or not.
// `,
//       before:``,
//       after:``,
  
//     },
//     conditional:{
//       title:`Conditional Events `,
//       content:`
// Sometimes we want to understand an event under the assumption that another event has already occurred. In these situations we effectively narrow our focus: instead of considering all possible outcomes, we look only at those consistent with the given condition.

// This creates a **conditional event** — the part of one event that lives inside another. Visually, it is the portion of A that lies within B when we view both as regions in a Venn diagram.

// Thinking this way captures a common real-world pattern: information changes how we view possibilities. Once a condition is known, the space of relevant outcomes shrinks, and the status of other events must be evaluated relative to that restricted space.

// This idea prepares the ground for conditional probability and forms a key step toward concepts like total probability and Bayes' reasoning.
// `,
//       before:``,
//       after:``,
  
//     },
//     patterns:{
//       title:`Common Event Patterns in Problems`,
//       content:`
// Certain forms of events appear again and again in probability questions. Recognizing these patterns makes it easier to break down situations and understand how different possibilities interact.

// - **"At least one"** — captures situations where any one of several conditions is enough.
// - **"Exactly k"** — focuses on a specific number of occurrences.
// - **Complements** — useful when it's easier to describe what does **not** happen.
// - **Case-based events** — describing a situation by splitting it into separate scenarios.
// - **Nested events** — one event happening inside a broader condition.

// These patterns are not special rules; they are simply common ways real situations get translated into event language. Once you see these structures, many probability problems become much clearer.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Topics`,
//       content:`
// Events sit at the foundation of nearly everything in probability, and many later concepts are just refinements of how events behave.

// - [Sample spaces](!/probability/sample-space) provide the universe from which events are formed.
// - [Random variables](!/probability/random-variables) turn outcomes into numerical values, but still rely on events underneath.
// - [Conditional probability](!/probability/conditional-probability) examines events under restricted information.
// - [Independence](!/probability/independence) describes when events do not influence each other.
// - [Total probability](!/probability/total-probability) breaks an event into its contributions across cases.
// - [Bayes' reasoning](!/probability/bayes-theorem) re-evaluates events when new information arrives.

// Seeing these connections early helps unify the subject: no matter how advanced the topic becomes, it always comes back to understanding how events relate to one another.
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


//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     }
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "What We Call an Event",
//     content: `
// In probability, we don't work with isolated outcomes. We work with **events** — the meaningful scenarios built from those outcomes. Whenever we say things like "the result is even," "the sensor triggers," or "the value exceeds a threshold," we are referring to these scenarios.

// Events are the starting point for everything that follows. They are the objects we compare, combine, restrict, and analyze as we move toward deeper ideas. Concepts such as conditional probability, independence, the law of total probability, Bayes' reasoning, and even the foundations of random variables all rely on how events behave.

// This page presents the idea of events and shows how they form the basic language of probability before any formulas or calculations appear.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Events in Probability: Sample Space and Event Operations | Learn Math Class",
//         description: "Learn probability events: how outcomes group into meaningful situations. Understand sample space, event operations, union, intersection, independence, and set-theoretic foundations.",
//         keywords: keyWords.join(", "),
//         url: "/probability/events",
//         name: "Events in Probability"
//       }
//     }
//   }
// }

// export default function EventsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'sample',
//         title:sectionsContent.sample.title,
//         link:'',
//         content:[
//             sectionsContent.sample.content,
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
//         id:'sets',
//         title:sectionsContent.sets.title,
//         link:'',
//         content:[
//             sectionsContent.sets.content,
//         ]
//     },
//     {
//         id:'relations',
//         title:sectionsContent.relations.title,
//         link:'',
//         content:[
//             sectionsContent.relations.content,
//         ]
//     },
//     {
//         id:'assignement',
//         title:sectionsContent.assignement.title,
//         link:'',
//         content:[
//             sectionsContent.assignement.content,
//         ]
//     },
//     {
//         id:'independence',
//         title:sectionsContent.independence.title,
//         link:'',
//         content:[
//             sectionsContent.independence.content,
//         ]
//     },
//     {
//         id:'conditional',
//         title:sectionsContent.conditional.title,
//         link:'',
//         content:[
//           sectionsContent.conditional.content,
//         ]
//     },
//     {
//         id:'patterns',
//         title:sectionsContent.patterns.title,
//         link:'',
//         content:[
//           sectionsContent.patterns.content,
//         ]
//     },
//     {
//         id:'connections',
//         title:sectionsContent.connections.title,
//         link:'',
//         content:[
//           sectionsContent.connections.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Events in Probability</h1>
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


// tables-optimized: v4 | 2026-05-23 | 3 tables (types aggregation, relations aggregation, obj5 summary capstone)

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
import renderOutcomeGrid from '@/app/utils/illustrations/probability/outcomes/outcomeGrid'
import diceSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/diceSampleSpaceDiagrams'
import vennTwoSetDiagrams from '@/app/components/probability/venn-explorer/vennTwoSetDiagrams'
import conditionalTreeDiagrams from '@/app/components/probability/conditional-probability-demo/conditionalTreeDiagrams'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Events are the sets of outcomes that probability is assigned to. The page covers sample spaces and events, the types of events, the set-theoretic view with union, intersection and complement, relations between events such as disjoint and independent events, conditional events and the event patterns that appear in problems.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="48" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><text x="14" y="16" font-family="Georgia,serif" font-size="8" fill="#185FA5" text-anchor="start" font-style="italic">&#937;</text><ellipse cx="40" cy="32" rx="14" ry="13" fill="#FAC775" fill-opacity="0.45" stroke="#854F0B" stroke-width="1.1"/><circle cx="22" cy="24" r="2" fill="#042C53"/><circle cx="34" cy="24" r="2" fill="#042C53"/><circle cx="46" cy="24" r="2" fill="#042C53"/><circle cx="58" cy="24" r="2" fill="#042C53"/><circle cx="22" cy="40" r="2" fill="#042C53"/><circle cx="34" cy="40" r="2" fill="#042C53"/><circle cx="46" cy="40" r="2" fill="#042C53"/><circle cx="58" cy="40" r="2" fill="#042C53"/><text x="40" y="70" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">event A &#8838; &#937;</text></svg>`,
}

// SetDiagram (operations + probability) 2026-11-15: the page's die example, A = {2, 4, 6} (even) and B = {4, 5, 6} (at least 4).
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const overlappingEventsDiagram = {
  labels: { elementsThat: 'Outcomes that', elements: 'Outcomes' },
  sets: [{ id: 'A' }, { id: 'B' }],
  regionNames: { A: 'only $A$', AB: 'both $A$ and $B$', B: 'only $B$', '': 'neither' },
  elements: [
    { label: '2', in: ['A'] }, { label: '4', in: ['A', 'B'] }, { label: '6', in: ['A', 'B'] }, { label: '5', in: ['B'] }, { label: '1', in: [] }, { label: '3', in: [] },
  ],
  given: 'One roll of a die: $A = \\{2, 4, 6\\}$ (even), $B = \\{4, 5, 6\\}$ (at least 4)',
  initial: 'either',
  operations: [
    { id: 'a', name: 'Even', notation: '$A$', regions: ['A', 'AB'], rule: 'are even', result: '$\\{2, 4, 6\\}$',
      prob: { calc: '$\\frac{3}{6} = \\frac{1}{2}$' } },
    { id: 'b', name: 'At least 4', notation: '$B$', regions: ['AB', 'B'], rule: 'are at least 4', result: '$\\{4, 5, 6\\}$',
      prob: { calc: '$\\frac{3}{6} = \\frac{1}{2}$' } },
    { id: 'both', name: 'Both', notation: '$A \\cap B$', regions: ['AB'], rule: 'are even and at least 4', result: '$\\{4, 6\\}$',
      prob: { calc: '$\\frac{2}{6} = \\frac{1}{3}$', note: 'These two outcomes lie in both events.' } },
    { id: 'either', name: 'Either', notation: '$A \\cup B$', regions: ['A', 'AB', 'B'], rule: 'are even or at least 4', result: '$\\{2, 4, 5, 6\\}$',
      prob: { calc: '$\\frac{4}{6} = \\frac{2}{3}$', note: 'Adding $\\frac{3}{6} + \\frac{3}{6} = 1$ counts the shared outcomes $4$ and $6$ twice.' } },
  ],
  probability: {},
};
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_eventsPath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"before":[{"name":"Sample spaces","href":"/probability/sample-space","why":"the universe from which events are formed"}],"target":{"kicker":"This page","name":"Events","text":"The foundation of nearly everything in probability."},"after":[{"name":"Random variables","href":"/probability/random-variables","why":"turn outcomes into numbers, with events underneath"},{"name":"Conditional probability","href":"/probability/conditional-probability","why":"events under restricted information"},{"name":"Independence","href":"/probability/independence","why":"when events do not influence each other"},{"name":"Total probability","href":"/probability/total-probability","why":"an event broken into its contributions across cases"},{"name":"Bayes' reasoning","href":"/probability/bayes-theorem","why":"events re-evaluated when new information arrives"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Events at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Note / example","type":"text"}],"items":[{"id":"r1","name":"What it is","values":{"c1":"a subset of the [sample space](!/probability/sample-space) — a meaningful collection of outcomes","c2":"A ⊆ Ω"}},{"id":"r2","name":"Construction","values":{"c1":"group outcomes that share a meaningful condition","c2":"\"result is even\", \"sensor triggers\", \"value > threshold\""}},{"id":"r3","name":"Set-theoretic view","values":{"c1":"events are sets; every set operation has a probabilistic reading","c2":"Venn diagrams visualize event relationships"}},{"id":"r4","name":"Combining events","values":{"c1":"union = \"or\", intersection = \"and\", complement = \"not\"","c2":"A ∪ B, A ∩ B, A$^{c}$"}},{"id":"r5","name":"Relations between events","values":{"c1":"subset, equality, disjointness, partition","c2":"the structural language for comparisons"}},{"id":"r6","name":"Probability attachment","values":{"c1":"probabilities attach to events, not to outcomes in isolation","c2":"disjoint events add; overlapping ones interact through the overlap"}},{"id":"r7","name":"[Independence](!/probability/independence)","values":{"c1":"events whose occurrence patterns do not interact","c2":"knowing A occurred does not update beliefs about B"}},{"id":"r8","name":"[Conditioning](!/probability/conditional-probability)","values":{"c1":"restricts attention to a smaller universe inside another event","c2":"foundation of conditional probability and Bayes' reasoning"}}]};

// FeatureMatrix 2026-11-14: replaces the table relationsTable ("Relations Between Events"); converted from the table's own cells.
const fm_relationsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Relation","features":[{"id":"c1","name":"What it means","type":"text"},{"id":"c2","name":"Set form","type":"text"}],"items":[{"id":"r1","name":"Subset","values":{"c1":"whenever A happens, B happens too","c2":"A ⊆ B"}},{"id":"r2","name":"Equality","values":{"c1":"A and B describe exactly the same situations","c2":"A = B (i.e., A ⊆ B and B ⊆ A)"}},{"id":"r3","name":"Disjointness","values":{"c1":"A and B share no outcomes; cannot both occur","c2":"A ∩ B = ∅"}},{"id":"r4","name":"Overlap","values":{"c1":"events share some outcomes but not all","c2":"A ∩ B ≠ ∅, neither ⊆ the other"}},{"id":"r5","name":"Partition","values":{"c1":"a collection of disjoint events covering all possibilities","c2":"⋃ᵢ Aᵢ = Ω, Aᵢ ∩ Aⱼ = ∅"}},{"id":"r6","name":"Difference","values":{"c1":"the part of one event that lies outside the other","c2":"A − B = A ∩ B$^{c}$"}}]};

// FeatureMatrix 2026-11-14: replaces the table typesTable ("Event Structure and Types"); converted from the table's own cells.
const fm_typesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"What it is","type":"text"},{"id":"c2","name":"Notation / example","type":"text"}],"items":[{"id":"r1","name":"Elementary event","values":{"c1":"a situation containing exactly one outcome","c2":"{ω}"}},{"id":"r2","name":"Empty event","values":{"c1":"cannot happen — contains no outcomes","c2":"∅"}},{"id":"r3","name":"Certain event","values":{"c1":"always happens — contains every outcome","c2":"Ω (the whole sample space)"}},{"id":"r4","name":"Complement","values":{"c1":"everything outside the event","c2":"A$^{c}$ or Ω − A"}},{"id":"r5","name":"Union","values":{"c1":"at least one of A or B occurs (\"or\")","c2":"A ∪ B"}},{"id":"r6","name":"Intersection","values":{"c1":"A and B both occur (\"and\")","c2":"A ∩ B"}},{"id":"r7","name":"Disjoint events","values":{"c1":"cannot occur together","c2":"A ∩ B = ∅"}},{"id":"r8","name":"Difference","values":{"c1":"outcomes in A but not in B","c2":"A − B (also A \\ B)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Probability methods", items: [
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite" },
      { skill: "Find a probability with the complement rule", href: "/probability/methods#complement-rule", desc: "The event is easier to describe by what does not happen: \"at least one\", \"not all\", \"no six\".", level: "atomic" },
      { skill: "Find the probability of A or B", href: "/probability/methods#addition-rule", desc: "The question says \"or\": a heart or a king, an even number or a number above $4$, rain or wind.", level: "atomic" },
      { skill: "Test whether two events are independent", href: "/probability/methods/independence-test", desc: "Compare the probability of both with the product of the single probabilities.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/events')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/events')

  const keyWords = [
    'events in probability',
    'probability events',
    'sample space',
    'mutually exclusive events',
    'independent events',
    'complementary events',
    'union of events',
    'intersection of events',
    'disjoint events',
    'event operations',
    'set theory probability',
    'Venn diagrams probability',
    'conditional events',
    'event relationships'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // types — aggregation: kinds of events
  const typesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">What it is</th>
      <th style="${tableHeaders.aggregation}">Notation / example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Elementary event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a situation containing exactly one outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{ω}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Empty event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cannot happen — contains no outcomes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∅</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Certain event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always happens — contains every outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Ω (the whole sample space)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">everything outside the event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> or Ω − A</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at least one of A or B occurs (&quot;or&quot;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B both occur (&quot;and&quot;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Disjoint events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cannot occur together</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B = ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Difference</td>
      <td style="padding: 12px 15px; color: #34495e;">outcomes in A but not in B</td>
      <td style="padding: 12px 15px; color: #34495e;">A − B (also A \\ B)</td>
    </tr>
  </tbody>
</table>
`

  // relations — aggregation: relations between events
  const relationsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Relation</th>
      <th style="${tableHeaders.aggregation}">What it means</th>
      <th style="${tableHeaders.aggregation}">Set form</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subset</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">whenever A happens, B happens too</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ⊆ B</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equality</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B describe exactly the same situations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = B (i.e., A ⊆ B and B ⊆ A)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Disjointness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B share no outcomes; cannot both occur</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B = ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overlap</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events share some outcomes but not all</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B ≠ ∅, neither ⊆ the other</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Partition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a collection of disjoint events covering all possibilities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⋃<sub>i</sub> A<sub>i</sub> = Ω, A<sub>i</sub> ∩ A<sub>j</sub> = ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Difference</td>
      <td style="padding: 12px 15px; color: #34495e;">the part of one event that lies outside the other</td>
      <td style="padding: 12px 15px; color: #34495e;">A − B = A ∩ B<sup>c</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj5 — summary capstone: Events at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a subset of the <a href="/probability/sample-space" style="${linkStyle}">sample space</a> — a meaningful collection of outcomes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ⊆ Ω</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Construction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">group outcomes that share a meaningful condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;result is even&quot;, &quot;sensor triggers&quot;, &quot;value &gt; threshold&quot;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set-theoretic view</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events are sets; every set operation has a probabilistic reading</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Venn diagrams visualize event relationships</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Combining events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">union = &quot;or&quot;, intersection = &quot;and&quot;, complement = &quot;not&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B, A ∩ B, A<sup>c</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Relations between events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subset, equality, disjointness, partition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the structural language for comparisons</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability attachment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">probabilities attach to events, not to outcomes in isolation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disjoint events add; overlapping ones interact through the overlap</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events whose occurrence patterns do not interact</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">knowing A occurred does not update beliefs about B</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/probability/conditional-probability" style="${linkStyle}">Conditioning</a></td>
      <td style="padding: 12px 15px; color: #34495e;">restricts attention to a smaller universe inside another event</td>
      <td style="padding: 12px 15px; color: #34495e;">foundation of conditional probability and Bayes&apos; reasoning</td>
    </tr>
  </tbody>
</table>
`


  // FAQ pass: "what is an event" and "how do events relate to the sample
  // space" are answered by the h1, the intro, and the "Sample Space and
  // Events" h2; "set-theoretic view" and "independence" each name their own
  // h2. Union/intersection defers to the sets page ("Core Set Operations in
  // Probability") and independence to its dedicated page. Replaced with the
  // bullets that carry real weight but are never unpacked.
  // FAQ pass 2026-10-31: kept all five. Added the number of events, 2^n
  // (fact box under Set-Theoretic View), and the chance of a six in six
  // rolls (fact box under Common Event Patterns); no heading asks either.
  const faqQuestions = {
    obj1: {
      question: "How do you handle “at least one” in a probability problem?",
      answer: "Switch to the complement. “At least one” means any number from one upward, which is awkward to count directly, but its opposite — none at all — is usually a single simple case. So P(at least one) = 1 − P(none). The two patterns work together: recognise the at-least-one shape, then describe what does not happen instead.",
      sectionId: "patterns"
    },
    obj2: {
      question: "Why don't probabilities simply add when events overlap?",
      answer: "Because the shared outcomes get counted twice. If A and B cannot both occur, their probabilities add cleanly. If they overlap, adding P(A) and P(B) counts every outcome in the intersection once from each side, so the total overshoots. The overlap has to be subtracted back out exactly once.",
      sectionId: "assignement"
    },
    obj3: {
      question: "What does it mean for one event to be a subset of another?",
      answer: "A ⊆ B means that whenever A occurs, B occurs too — A is the stricter condition. Rolling a 6 is a subset of rolling an even number, because every way to roll a 6 is also a way to roll an even number. Containment forces an ordering on probabilities as well: P(A) ≤ P(B) always.",
      sectionId: "relations"
    },
    obj4: {
      question: "What is the difference of two events, A − B?",
      answer: "A − B is the event that A occurs but B does not — the outcomes in A with anything shared with B removed. In set terms it is A ∩ Bᶜ. It is not symmetric: A − B and B − A are different events, and both differ from the union and the intersection. Use it to require one condition while explicitly excluding another.",
      sectionId: "types"
    },
    obj5: {
      question: "What is an elementary event?",
      answer: "An event containing exactly one outcome — the smallest event that is not empty. For a die roll, {4} is an elementary event while {2,4,6} is not. The braces matter: {4} is an event, a subset of the sample space, whereas 4 on its own is an outcome, an element of it.",
      sectionId: "types"
    },
    obj6: {
      question: "How many events does a sample space have?",
      answer: "For a finite sample space with $n$ outcomes, $2^n$. An event is any subset, so building one is a yes-or-no choice for each outcome: in the event or not. One die has $2^6 = 64$ events, from the empty event to the certain one, while two dice, with $36$ outcomes, have $2^{36}$, about $68.7$ billion. Only a few of them ever get a name such as “the sum is 7”.",
      sectionId: "sets"
    },
    obj7: {
      question: "What is the chance of at least one six in six rolls of a die?",
      answer: "About $0.665$, found through the complement: $1 - \\left(\\frac{5}{6}\\right)^6$. A six comes up on one roll in six, so six rolls feel like enough, but $5^6 = 15625$ of the $6^6 = 46656$ possible sequences have no six at all, about one in three. With $n$ rolls of an $n$-sided die the chance falls toward $1 - \\frac{1}{e} \\approx 0.632$ as $n$ grows.",
      sectionId: "patterns"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Events in Probability",
      "description": "Learn probability events: how outcomes group into meaningful situations. Understand sample space, event operations, union, intersection, independence, and set-theoretic foundations.",
      "url": "https://www.learnmathclass.com/probability/events",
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
        "name": "Events in Probability"
      },
      "teaches": [
        "How events are formed from sample space outcomes",
        "Event types: elementary, empty, certain, complement, union, intersection, disjoint",
        "Set-theoretic view of events and Venn diagram interpretations",
        "Relationships between events: subsets, equality, disjointness, partitions",
        "How probability assignments attach to events",
        "Independence: when events do not influence each other",
        "Conditional events and restricted sample spaces",
        "Common event patterns in probability problems"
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
          "name": "Events in Probability",
          "item": "https://www.learnmathclass.com/probability/events"
        }
      ]
    }
  }

  // Concept introduction (section "sample") — template B, definition first.
  // Running instance: events of two dice. Old sample text (three paragraphs,
  // no widgets) is kept in sectionsContent.sample, unused, and reused
  // verbatim; the even-sum demo frame with its line is carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciEventsTable = ciTableOpen(['in words', 'the outcomes it collects', 'how many']) +
    ciRow(['sum is 7', '(1,6) (2,5) (3,4) (4,3) (5,2) (6,1)', '6']) +
    ciRow(['doubles', '(1,1) (2,2) (3,3) (4,4) (5,5) (6,6)', '6'], { shade: true }) +
    ciRow(['sum is even', 'half of the grid', '18']) +
    ciRow(['sum is 13', 'none', '0'], { shade: true }) +
    ciRow(['sum is at most 12', 'all of them', '36'], { last: true }) +
    '</tbody></table>'
  const ciPromiseTable = ciTableOpen(['event', 'probability by counting', 'kept?']) +
    ciRow(['sum is 7', '6/36 = 1/6', 'a number between 0 and 1']) +
    ciRow(['sum is 13 (no outcomes)', '0/36 = 0', 'impossible gets 0'], { shade: true }) +
    ciRow(['sum is at most 12 (every outcome)', '36/36 = 1', 'certain gets 1'], { last: true }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Event](!/probability/definitions#event) — a subset $A \\subseteq \\Omega$ of the sample space
- [Elementary Event](!/probability/definitions#elementary_event) — an event containing exactly one outcome
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — events each assigned equal probability
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — events with $A \\cap B = \\emptyset$, cannot occur simultaneously
- [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ within which events are defined
- [Union of Sets](!/probability/definitions#union_of_sets) — $A \\cup B$, all outcomes in $A$ or $B$
- [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, outcomes in both $A$ and $B$
- [Complement of a Set](!/probability/definitions#complement_of_set) — $A^c$, all outcomes not in $A$
- [Null Set](!/probability/definitions#null_set) — $\\emptyset$, the impossible event`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    sample:{
      title:`Sample Space and Events`,
      content:`
In probability we start with the idea of a **sample space**: the collection of all possible outcomes of an experiment or situation. Once this full list of possibilities exists, we naturally group some of them together into meaningful situations — these are the **events** we reason about.

An event might contain just one outcome or many of them. What matters is that it represents a situation we care about: "the result is 4," "the value falls in a certain range," "the system enters a failure mode," and so on.

Seeing events as groups of outcomes is what allows us to compare possibilities, describe relationships between them, and eventually assign probabilities. The sample space provides the universe; events provide the structure we work with inside it.
`,
      before:``,
      after:``,
  
  
    },
    types:{
      title:`Event Structure and Types`,
      content:`
Events can take many forms depending on how outcomes are grouped together. Some events capture a very specific situation, while others represent broad conditions that include many possibilities. A few patterns appear repeatedly:

- **Elementary event** — a situation containing exactly one outcome.
- **Empty event** — a situation that cannot happen.
- **Certain event** — a situation that always happens.
- **Complement** — everything that is "not" the event.
- **Union** — a situation where one event **or** another occurs.
- **Intersection** — a situation where events occur **together**.
- **Disjoint events** — situations that cannot both occur.
- **Difference (A − B)** — situations in A that do not include B.

These forms reflect how we describe possibilities in real situations. Some events are narrow and precise; others are broad and flexible. All of them help us organize uncertainty in a structured way.

The forms above can be lined up with what each one represents and the [set notation](!/math-symbols/set-theory) that captures it.
`,
      before:``,
      after:``,
  
    },
    sets:{
      title:`Set-Theoretic View`,
      content:`
Events behave exactly like sets, and this is not an accident. Each event corresponds to a collection of outcomes, so the natural operations on events mirror the operations on sets.

This view makes probability easier to work with. Union becomes the event that happens when at least one situation holds. Intersection captures situations that happen together. Complements describe everything outside the event. Relationships such as subsets, equality, and overlap all come directly from basic set structure.

Venn diagrams fit perfectly here: they visualize how events relate, how they overlap, and how they combine. Thinking of events as sets gives a clear geometric intuition that supports every later concept in probability.


Because an event is any subset of $\\Omega$, building one comes down to a yes-or-no choice for each outcome: is it in the event or not? For one die that makes six separate choices. Answering no every time gives the empty event, answering yes every time gives the certain event, and every other pattern of answers gives a different event in between. Only a few of these events ever get a name such as "the sum is 7".
`,
      before:``,
      after:``,
  
    },
    relations:{
      title:`Relations Between Events`,
      content:`
Once events are viewed as sets, natural relationships between them become clear. Some events fit entirely inside others, some overlap, and some exclude each other completely. These relationships shape how we reason about uncertainty.

- **Subset (A ⊆ B)** — whenever A happens, B happens as well.
- **Equality of events** — two events represent exactly the same situations.
- **Disjointness** — events share no outcomes; they cannot occur together.
- **Overlap** — events share some situations but not all.
- **Partitions** — a collection of disjoint events that cover all possibilities.
- **Difference** — the part of one event that does not include the other.

These relationships are the backbone of how events combine, how they are compared, and how more advanced ideas like conditional probability and total probability are built.

The relations above can be packaged with their meaning and the set-form they correspond to.
`,
      before:``,
      after:``,
  
    },
    assignement:{
      title:`Events and Probability Assignments
`,
      content:`
      Probabilities are attached to events, not to individual outcomes in isolation. Once events are understood as meaningful collections of outcomes, assigning probabilities becomes the way we measure how likely these situations are to occur.

Larger events naturally represent more possibilities, and smaller events represent fewer.

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Adding probabilities of overlapping events
On a die, adding $P(\\text{even}) + P(\\text{at least 4}) = \\frac{3}{6} + \\frac{3}{6} = 1$ counts the shared outcomes 4 and 6 twice. The union $\\{2, 4, 5, 6\\}$ has probability $\\frac{4}{6} = \\frac{2}{3}$.
[Read more](!#pitfall-adding-probabilities-of-overlapping-events)]@

When events overlap, their probabilities interact through the structure of that overlap.

This section does not introduce formulas yet — only the intuitive idea that probability is a measure placed on events, and the structure of the events themselves determines how those probabilities behave.
`,
      before:``,
      after:``,
  
    },
  
    independence:{
  
      title:`Independence `,
      content:`
Sometimes two events do not influence each other in any meaningful way. When knowing that one occurs tells us nothing about whether the other occurs, we treat them as **independent**. This idea appears constantly in real situations: repeated measurements, separate components in a system, unrelated conditions, or outcomes that come from different sources.

@academic[pitfall,aside:true,width:35%:Treating disjoint events as independent
Calling a sum of 7 and doubles on two dice independent because they share no outcome gets it backwards. Once the sum is 7, doubles is impossible, so its chance drops from $\\frac{6}{36} = \\frac{1}{6}$ to $0$, and the events are dependent.
[Read more](!#pitfall-treating-disjoint-events-as-independent)]@

Independence is not about numbers yet — it is about the absence of connection. When events are independent, their occurrence patterns do not interact. When they are not independent, the presence of one event changes how we think about the other.

This conceptual distinction is crucial, because almost every larger structure in probability — conditional probability, total probability, Bayes' reasoning, and random variables — behaves differently depending on whether events influence each other or not.
`,
      before:``,
      after:``,
  
    },
    conditional:{
      title:`Conditional Events `,
      content:`
Sometimes we want to understand an event under the assumption that another event has already occurred. In these situations we effectively narrow our focus: instead of considering all possible outcomes, we look only at those consistent with the given condition.

This creates a **conditional event** — the part of one event that lives inside another. Visually, it is the portion of A that lies within B when we view both as regions in a Venn diagram.

Thinking this way captures a common real-world pattern: information changes how we view possibilities. Once a condition is known, the space of relevant outcomes shrinks, and the status of other events must be evaluated relative to that restricted space.

This idea prepares the ground for conditional probability and forms a key step toward concepts like total probability and Bayes' reasoning.
`,
      before:``,
      after:``,
  
    },
    patterns:{
      title:`Common Event Patterns in Problems`,
      content:`@fact[one-six-in-six-dice-beats-two-in-twelve]@

Certain forms of events appear again and again in probability questions. Recognizing these patterns makes it easier to break down situations and understand how different possibilities interact.

- **"At least one"** — captures situations where any one of several conditions is enough.
- **"Exactly k"** — focuses on a specific number of occurrences.
- **Complements** — useful when it's easier to describe what does **not** happen.
- **Case-based events** — describing a situation by splitting it into separate scenarios.
- **Nested events** — one event happening inside a broader condition.

@academic[pitfall,aside:true,width:35%:Taking the wrong complement
Writing $1 - \\left(\\frac{1}{6}\\right)^2 = \\frac{35}{36}$ for at least one six in two rolls subtracts the chance of two sixes. The opposite of at least one six is no six at all, so $P = 1 - \\left(\\frac{5}{6}\\right)^2 = \\frac{11}{36}$.
[Read more](!#pitfall-taking-the-wrong-complement)]@

The "at least one" and complement patterns often appear in the same problem. An event such as "at least one six in several rolls" gathers many separate cases, one six, two sixes and so on, while the event left over when it fails is a single, simpler case. Its probability is found first and then subtracted from $1$.

These patterns are not special rules; they are simply common ways real situations get translated into event language. Once you see these structures, many probability problems become much clearer.
`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Topics`,
      content:`
Events sit at the foundation of nearly everything in probability, and many later concepts are just refinements of how events behave.

- [Sample spaces](!/probability/sample-space) provide the universe from which events are formed.
- [Random variables](!/probability/random-variables) turn outcomes into numerical values, but still rely on events underneath.
- [Conditional probability](!/probability/conditional-probability) examines events under restricted information.
- [Independence](!/probability/independence) describes when events do not influence each other.
- [Total probability](!/probability/total-probability) breaks an event into its contributions across cases.
- [Bayes' reasoning](!/probability/bayes-theorem) re-evaluates events when new information arrives.

Seeing these connections early helps unify the subject: no matter how advanced the topic becomes, it always comes back to understanding how events relate to one another.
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
    obj4:{
      title:``,
      content:``,
      before:``,
      after:``,
  
    },


    obj5:{
  
      title:`Events at a Glance`,
      content:`The table below condenses the page into a single reference card — what an event is, how it&apos;s built from outcomes, the set-theoretic view that underlies it, how events combine and relate, where probability attaches, and the conceptual bridges to independence and conditioning.`,
      before:``,
      after:``,
  
    },
    pitfalls:{
      title:`Common Pitfalls`,
      content:`Each of the three mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip mixes up how two events relate. Overlapping events need their overlap subtracted, disjoint events with positive probability are never independent, and the complement of at least one success is no success, not every success. Listing the outcomes, or asking whether one event changes the chances of the other, catches each slip.`,
    }
  
  }


  const introContent = {
    id: "intro",
    title: "What We Call an Event",
    content: `
In probability, we don't work with isolated outcomes. We work with **events** — the meaningful scenarios built from those outcomes. Whenever we say things like "the result is even," "the sensor triggers," or "the value exceeds a threshold," we are referring to these scenarios.

Events are the starting point for everything that follows. They are the objects we compare, combine, restrict, and analyze as we move toward deeper ideas. Concepts such as conditional probability, independence, the law of total probability, Bayes' reasoning, and even the foundations of random variables all rely on how events behave.

This page presents the idea of events and shows how they form the basic language of probability before any formulas or calculations appear.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const ogRelations = { kind: 'dice', svgTitle: 'Two dice: both dice at least 5 lies inside sum at least 10; sum at most 4 shares no outcome with either',
    events: [{ label: 'B: sum ≥ 10', test: (a, b) => a + b >= 10, color: 'f' }, { label: 'A: both dice ≥ 5', test: (a, b) => a >= 5 && b >= 5, color: 'r' }, { label: 'C: sum ≤ 4', test: (a, b) => a + b <= 4, color: 'g' }],
    notes: [{ text: 'A ⊆ B: every A cell is in B' }, { text: 'B − A: (4,6) and (6,4)', color: 'f' }, { text: 'C ∩ B = ∅: disjoint', color: 'g' }],
    caption: 'Subset, difference and disjoint events, cell by cell' };
  const ogAtLeastOne = { kind: 'dice', svgTitle: 'Two dice: at least one six covers 11 cells, the complement no six covers 5 by 5 = 25',
    events: [{ label: 'at least one 6', test: (a, b) => a === 6 || b === 6, color: 'r' }],
    notes: [{ text: 'complement: no 6 at all' }, { text: '5 × 5 = 25 white cells' }, { text: '36 − 25 = 11 cells', color: 'r' }, { text: 'P = 11/36', color: 'r' }],
    caption: 'At least one: count the complement and subtract' };
  const ogCiSeven = { kind: 'dice', svgTitle: 'Two dice: the event sum is 7 picks out six of the 36 outcomes',
    events: [{ label: 'sum is 7', test: (a, b) => a + b === 7, color: 'f' }],
    notes: [{ text: 'the event is the set of', color: 'f' }, { text: 'shaded cells: 6 of 36', color: 'f' }],
    caption: 'An event is a set of cells in the grid' };

  const conceptIntroFigures = {
    seven: renderOutcomeGrid(ogCiSeven),
    eventsTable: ciEventsTable,
    promiseTable: ciPromiseTable,
  };

  const demoUnits = {
    u_sample_0: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.even,
      caption: 'Even sum: 18 of the 36 outcomes of two dice',
      text: 'The grid is the sample space and the highlighted cells are an event: the outcomes where the two dice sum to an even number. An event is nothing more than a chosen subset of the grid, here exactly half of it. Highlight other subsets and see them as events on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    u_sets_1: demoUnitFrame({
      svg: vennTwoSetDiagrams.intersectionSelected,
      caption: 'Two events A and B with their intersection selected',
      text: 'Events behave as sets because they are sets of outcomes: the selected overlap is A and B, the two circles together are A or B, and everything outside a circle is its complement. The four regions of the diagram partition the sample space. Click a region and read its probability on the',
      href: '/probability/visual-tools/venn-diagrams/two-sets',
      linkText: 'two-set Venn diagram tool',
    }),
    u_conditional_2: demoUnitFrame({
      svg: conditionalTreeDiagrams.subtreeGivenA,
      caption: 'Given A: the subtree below A',
      text: 'Assuming A has occurred discards the lower branch and leaves only the subtree below A, whose branch weights already sum to 1. The conditional probability of B is the weight of the B branch inside that subtree. Adjust the weights and watch the subtree renormalise on the',
      href: '/probability/visual-tools/conditional-probability/tree-diagram',
      linkText: 'conditional probability tree diagram',
    }),
    relations: demoUnitFrame({
      svg: renderOutcomeGrid(ogRelations),
      caption: 'Relations between events on two dice',
      text: 'Three events on the 36 outcomes of two dice. A, both dice at least 5, has 4 cells, and every one of them also lies in B, sum at least 10: A is a subset of B. The difference B &#8722; A is what is left of B: the two cells (4,6) and (6,4). C, sum at most 4, sits in the opposite corner and shares no cell with A or B: C and B are disjoint.',
    }),
    atLeastOne: demoUnitFrame({
      svg: renderOutcomeGrid(ogAtLeastOne),
      caption: '“At least one” through the complement',
      text: 'The event “at least one six” on two dice is the last row and the last column: 11 cells. Counting them directly double-counts the corner (6,6) unless you are careful. The complement, “no six at all”, is the 5 by 5 block of white cells, 25 outcomes. So the event has 36 &#8722; 25 = 11 outcomes, and P(at least one six) = 11/36.',
    }),
  };

  const eventTypesOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Eight kinds of event',
    preface: 'Events are subsets of the sample space. Some are defined by what they contain; others are built from other events.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Events are sets',
    conclusion: 'Every kind of event is a set, so the set operations give the vocabulary: complement, union, intersection and difference.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Types of events', children: [
        { id: 'g1', name: 'Defined by what they contain', children: [
          { id: 'elem', name: 'Elementary', def: 'exactly one outcome', example: '{ω}' },
          { id: 'empty', name: 'Empty', def: 'cannot happen', example: '∅' },
          { id: 'cert', name: 'Certain', def: 'always happens', example: 'Ω' },
        ] },
        { id: 'g2', name: 'Built from other events', children: [
          { id: 'comp', name: 'Complement', def: 'everything outside the event', example: 'Aᶜ' },
          { id: 'union', name: 'Union', def: 'at least one occurs ("or")', example: 'A ∪ B' },
          { id: 'inter', name: 'Intersection', def: 'both occur ("and")', example: 'A ∩ B' },
          { id: 'diff', name: 'Difference', def: 'in A but not in B', example: 'A − B' },
        ] },
        { id: 'g3', name: 'A relation between events', children: [
          { id: 'disj', name: 'Disjoint', def: 'cannot occur together', example: 'A ∩ B = ∅' },
        ] },
      ] },
    ],
  };

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-probabilities-of-overlapping-events', name: `Adding probabilities of overlapping events`, errorAt: 0,
        what: `The probability that at least one of two events occurs is found by adding their probabilities, although the two events share outcomes. Every shared outcome is then counted twice.`,
        wrong: [`Roll one die, with $A$ = the result is even and $B$ = the result is at least 4.`, `$$P(A \\cup B) = P(A) + P(B)$$
$$= \\frac{3}{6} + \\frac{3}{6} = 1$$`],
        right: [`$A = \\{2, 4, 6\\}$ and $B = \\{4, 5, 6\\}$ share $4$ and $6$, so the union is $\\{2, 4, 5, 6\\}$ and the shared part is subtracted once.`, `$$P(A \\cup B) = \\frac{3}{6} + \\frac{3}{6} - \\frac{2}{6} = \\frac{4}{6} = \\frac{2}{3}$$`],
        why: `"or" suggests putting two things together, and adding is the first way of combining that comes to mind. The rule that disjoint events add is then used without checking that the events are disjoint.`,
        check: `List the outcomes of the union and count them. An answer of $1$ would make the union certain, yet a roll of $1$ or $3$ lies in neither event.` },
      { id: 'treating-disjoint-events-as-independent', name: `Treating disjoint events as independent`, errorAt: 1,
        what: `Two events that share no outcome are called independent, because they seem to have nothing to do with each other. In fact, disjoint events with positive probabilities are tightly connected: if one occurs, the other cannot.`,
        wrong: [`Roll two dice, with $A$ = the sum is 7 and $B$ = doubles.`, `Since they share no outcome, they are taken as independent, so the chance of doubles is left at $\\frac{6}{36} = \\frac{1}{6}$ after the sum is known to be 7, and the product rule gives
$$P(A \\cap B) = P(A)P(B) = \\frac{1}{6} \\cdot \\frac{1}{6} = \\frac{1}{36}$$`],
        right: [`Roll two dice, with $A$ = the sum is 7 and $B$ = doubles.`, `A double always has an even sum, so no outcome is in both events.`, `$$P(A \\cap B) = 0 \\neq \\frac{1}{36} = P(A)P(B)$$`, `Once the sum is known to be 7, the chance of doubles is $0$, not $\\frac{1}{6}$. Knowing that $A$ occurred changes the view of $B$, so the events are dependent.`],
        why: `"disjoint" and "independent" both sound like "separate", and in everyday speech the two ideas blur together.`,
        check: `Ask whether learning that one event happened changes anything about the other. For disjoint events with positive probabilities it always does, because it rules the other one out.` },
      { id: 'taking-the-wrong-complement', name: `Taking the wrong complement`, errorAt: 0,
        what: `A problem that asks for "at least one" is solved through the complement, but the complement of the wrong event is used: the case where every trial succeeds is subtracted instead of the case where none does.`,
        wrong: [`For at least one six in two rolls of a die,
$$P = 1 - \\left(\\frac{1}{6}\\right)^2 = 1 - \\frac{1}{36} = \\frac{35}{36}$$`, `This is the probability of not rolling two sixes.`],
        right: [`The opposite of "at least one six" is "no six at all", which has probability $\\left(\\frac{5}{6}\\right)^2 = \\frac{25}{36}$.`, `$$P = 1 - \\frac{25}{36} = \\frac{11}{36}$$`],
        why: `The chance of a six, $\\frac{1}{6}$, is the number the problem gives, and it is raised to the number of rolls without asking which event that power describes.`,
        check: `"at least one six" in two rolls happens only if the first roll or the second roll is a six, so its probability is at most $\\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}$. An answer of $\\frac{35}{36}$ is far above that bound; counting the grid of 36 outcomes gives 11 cells.` },
    ],
  };

  return {
    props: {
      pageTheorems,
      pageFactData,
    pitfallData,
    eventTypesOutline,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      typesTable,
      relationsTable,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Events in Probability: Sample Space and Event Operations | Learn Math Class",
        description: "Learn probability events: how outcomes group into meaningful situations. Understand sample space, event operations, union, intersection, independence, and set-theoretic foundations.",
        keywords: keyWords.join(", "),
        url: "/probability/events",
        name: "Events in Probability"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }
const FACT_COMPONENTS = {}

export default function EventsPage({ pageTheorems, pageFactData, pitfallData,eventTypesOutline, 
  seoData,
  sectionsContent,
  introContent,
  typesTable,
  relationsTable,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // "Sample Space and Events" concept introduction — template B (definition first).
  const conceptIntro = {
    beats: [
      {
        id: 'difficulty',
        lead: `Probability questions are about situations, and a situation usually covers many outcomes.`,
        content: [
          `In probability we start with the idea of a **sample space**: the collection of all possible outcomes of an experiment or situation. Once this full list of possibilities exists, we naturally group some of them together into meaningful situations — these are the **events** we reason about.`,
          `"The two dice sum to $7$" is not one outcome of rolling two dice — it happens in six different ways. Without a name for such a collection, there is nothing to attach a probability to.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [event](!/probability/definitions#event) is a set of outcomes — any subset of the sample space $\\Omega$. The event happens when the experiment's outcome is one of its members.`,
        visual: ciSvg('seven'),
        caption: `The event "sum is $7$" in the $36$-cell sample space of two dice: the six shaded cells.`,
        footer: `So "sum is $7$" $= \\{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\}$.`,
      },
      {
        id: 'kind',
        lead: `An event is a set, not a probability and not a single outcome.`,
        content: [
          `An event might contain just one outcome or many of them. What matters is that it represents a situation we care about: "the result is 4," "the value falls in a certain range," "the system enters a failure mode," and so on.`,
          `An outcome such as $(3, 4)$ is one point of the sample space; the event "the first die shows $3$ and the second $4$" is the set $\\{(3, 4)\\}$ containing it. Probabilities are attached to events, never directly to bare outcomes.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `On two dice, every description picks out a set of cells.`,
        content: [
          `Write each situation as the outcomes it collects.`,
          ciTable('eventsTable'),
          `Some events are small, some large; one has no outcomes at all and one has every outcome. Each is still a subset of the grid.`,
          <div key={'unit-u_sample_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_sample_0 }} />,
        ],
      },
      {
        id: 'verification',
        lead: `The definition keeps its promise: every event can be given a probability.`,
        content: [
          `With equally likely outcomes, an event's probability is its share of the grid. Check the extreme cases as well as an ordinary one.`,
          ciTable('promiseTable'),
          `Seeing events as groups of outcomes is what allows us to compare possibilities, describe relationships between them, and eventually assign probabilities. The sample space provides the universe; events provide the structure we work with inside it.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Counting cells works only when the outcomes are equally likely.`,
        content: `The definition of an event does not depend on the outcomes being equally likely — any subset is an event. But computing its probability as "cells in the event ÷ all cells" does: for loaded dice, or for "number of heads" as on the [sample space](!/probability/sample-space) page, the event still exists, but its probability has to be found by adding the probabilities of its outcomes.`,
      },
      {
        id: 'exit',
        content: [
          `The rest of the page covers the types of events, events as sets and the operations on them, relations between events, assigning probabilities, independence, conditional events and common patterns.`,
          `Events come in several structural types.`,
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
        id:'sample',
        title:sectionsContent.sample.title,
        link:'',
        content:[
            <ConceptIntro key={'sample-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'types',
        title:sectionsContent.types.title,
        link:'',
        content:[
            sectionsContent.types.content,
            <DiagramFrame
              key={'feature-matrix-events-event-structure-types-matrix'}
              id="events-event-structure-types-matrix"
              title="Event Structure and Types"
              source="/probability/events"
              related={false}
            >
              <FeatureMatrix data={fm_typesTable} />
            </DiagramFrame>,
            <DiagramFrame
              key={'types-diagram'}
              id="event-types-outline"
              title="Eight kinds of event in three groups"
              source="/probability/events"
            >
              <TaxonomyOutline data={eventTypesOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
            </DiagramFrame>,
        ]
    },
    {
        id:'sets',
        title:sectionsContent.sets.title,
        link:'',
        content:[
            sectionsContent.sets.content,
                  <div key={'unit-u_sets_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_sets_1 }} />,
          `Relations between events follow from this set view.`,
        ]
    },
    {
        id:'relations',
        title:sectionsContent.relations.title,
        link:'',
        content:[
            sectionsContent.relations.content,
            <DiagramFrame
              key={'feature-matrix-events-relations-between-events-matrix'}
              id="events-relations-between-events-matrix"
              title="Relations Between Events"
              source="/probability/events"
              related={false}
            >
              <FeatureMatrix data={fm_relationsTable} />
            </DiagramFrame>,
                  <div key={'unit-relations'} dangerouslySetInnerHTML={{ __html: demoUnits.relations }} />,
            `A subset can only have a smaller or equal probability: P(A) = 4/36 ≤ P(B) = 6/36.`,
        ]
    },
    {
        id:'assignement',
        title:sectionsContent.assignement.title,
        link:'',
        content:[
            sectionsContent.assignement.content,
            <Theorem key={'thm-axiom-countable-additivity'} id="axiom-countable-additivity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.assignement.contentAfterRule1,
            <DiagramFrame
              key={'set-diagram-overlapping-events'}
              id="overlapping-events-die"
              title="Overlapping events on one die"
              source="/probability/events"
              related={false}
              before={'The die example as a picture: each outcome sits in the region of the events it belongs to. Pick an event to see its outcomes and its probability.'}
            >
              <SetDiagram data={overlappingEventsDiagram} variant="operations" theme={setDiagramTheme} />
            </DiagramFrame>,
        ]
    },
    {
        id:'independence',
        title:sectionsContent.independence.title,
        link:'',
        content:[
            sectionsContent.independence.content,
        ]
    },
    {
        id:'conditional',
        title:sectionsContent.conditional.title,
        link:'',
        content:[
          sectionsContent.conditional.content,
                  <div key={'unit-u_conditional_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_conditional_2 }} />,
          `Certain event patterns recur in problems and are collected next.`,
        ]
    },
    {
        id:'patterns',
        title:sectionsContent.patterns.title,
        link:'',
        content:[
          sectionsContent.patterns.content,
                  <div key={'unit-atLeastOne'} dangerouslySetInnerHTML={{ __html: demoUnits.atLeastOne }} />,
          `The same move works for any number of dice: P(at least one six) = 1 − (5/6)ⁿ.`,
          `
The formula also tests a common hunch: a six comes up on one roll in six, so six rolls ought to be enough to see one. In event language, the sample space of six rolls holds $6^6 = 46656$ ordered sequences, and "at least one six" is everything in it except the $5^6 = 15625$ sequences with no six at all. How large that leftover block is decides how safe the hunch is.`,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
          sectionsContent.connections.content,
          <DiagramFrame
            key={'concept-map-events-connections'}
            id="events-connections"
            title="Connections to Other Probability Topics"
            source="/probability/events"
            related={false}
          >
            <ConceptMap data={cm_eventsPath} variant="path" />
          </DiagramFrame>,
        ]
    },
    {
        id:'obj5',
        title:sectionsContent.obj5.title,
        link:'',
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-events-events-at-glance-matrix'}
            id="events-events-at-glance-matrix"
            title="Events at a Glance"
            source="/probability/events"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:'',
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="event-pitfalls"
            title="Common pitfalls with events"
            source="/probability/events"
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
        title:`Events FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Events in Probability</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   />
   <LessonLinks url="/probability/events" />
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