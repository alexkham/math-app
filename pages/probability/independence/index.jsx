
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
//     'independent events',
//     'statistical independence',
//     'probability independence',
//     'independence formula',
//     'P(A∩B) = P(A)P(B)',
//     'independent vs dependent',
//     'independent vs disjoint',
//     'conditional independence',
//     'testing independence',
//     'no influence between events',
//     'mutually independent',
//     'independence assumptions',
//     'shared causes dependence',
//     'independence in probability'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What does independence mean for events in probability?",
//       answer: "Two events are independent when knowing that one has occurred does not alter the chance of the other. The occurrence of one event provides no information about the other, and learning that one situation happened does not change how we think about the likelihood of the second."
//     },
//     obj2: {
//       question: "What is the independence formula?",
//       answer: "Events A and B are independent when P(A ∩ B) = P(A) · P(B). This means their joint probability equals the product of their individual probabilities. Equivalently, P(A|B) = P(A) and P(B|A) = P(B), showing that conditioning on one event doesn't change the probability of the other."
//     },
//     obj3: {
//       question: "What's the difference between independent and disjoint events?",
//       answer: "Disjoint events cannot occur together (they are mutually exclusive), while independent events can and usually do occur together. Disjoint events are actually dependent because if one occurs, the other cannot. Independence means events don't influence each other; disjointness means they exclude each other."
//     },
//     obj4: {
//       question: "What is conditional independence?",
//       answer: "Conditional independence occurs when two events that influence each other in general become unrelated once additional information is known. The relationship between events depends on a third condition - knowing this extra information blocks the influence between them, so learning about one no longer changes how we think about the other."
//     },
//     obj5: {
//       question: "How do you know if events are truly independent?",
//       answer: "Check if P(A ∩ B) = P(A) · P(B), or equivalently if P(A|B) = P(A). However, independence should never be assumed blindly - justify it by understanding why one event truly doesn't influence another. Common failures include shared causes, structural restrictions, and hidden constraints that introduce dependence even when events look unrelated."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Independence of Events",
//       "description": "Learn independence in probability: when events don't influence each other. Understand the independence formula P(A∩B) = P(A)P(B), difference from disjoint events, and conditional independence.",
//       "url": "https://www.learnmathclass.com/probability/independence",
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
//         "name": "Independence of Events"
//       },
//       "teaches": [
//         "What independence means: no influence between events",
//         "Formal definition and independence formula P(A ∩ B) = P(A)P(B)",
//         "Equivalent formulations using conditional probability",
//         "Visual representations through Venn diagrams and probability trees",
//         "Examples: repeated trials, separate components, independence vs dependence",
//         "How independence fails: shared causes and structural restrictions",
//         "Conditional independence and context-dependent relationships",
//         "Common mistakes: confusing disjoint with independent events"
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
//           "name": "Independence of Events",
//           "item": "https://www.learnmathclass.com/probability/independence"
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
// - [Independent Events](!/probability/definitions#independent_events) — events where $P(A \\cap B) = P(A) \\cdot P(B)$
// - [Independent Random Variables](!/probability/definitions#independent_random_variables) — variables where joint distribution factorizes
// - [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, unchanged when $A$ and $B$ are independent
// - [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — distinct from independence: disjoint events with positive probability are never independent
// - [Uncorrelated Random Variables](!/probability/definitions#uncorrelated_random_variables) — a weaker condition than independence`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     meaning:{
//       title:`What Independence Means for Events`,
//       content:`
// Before introducing any formal definition, it helps to understand the basic idea. Two events do not influence each other when the occurrence of one provides no information about the other. Learning that one situation happened does not change how we think about the likelihood of the second.

// This is an information-based view: independence is about the absence of update. If seeing one event occur leaves our expectations about the other exactly as they were before, then the two events behave independently.

// This perspective captures the core intuition and prepares the ground for the formal definition that follows.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     definition:{
//       title:`Formal Definition of Independence (In Words)`,
//       content:`
// Two events are considered independent when knowing that one has occurred does not alter the chance of the other. In other words, the likelihood of event A remains exactly the same whether event B happens or not, and vice versa.

// This definition focuses on the idea of unchanged information. If the occurrence of one event never forces us to revise our expectation about the other, the two events meet the formal standard of independence, even before introducing any symbolic expressions.
// `,
//       before:``,
//       after:``,
  
//     },
  
//     notation:{
  
//       title:`Useful Notation`,
//       content:`
// Before writing the independence formulas, we fix the symbols used to describe the events and their relationships:

// - $A$ and $B$ — the events under discussion  
// - $P(A)$ and $P(B)$ — their individual probabilities  
// - $P(A \\mid B)$ and $P(B \\mid A)$ — probabilities evaluated under given conditions  
// - $P(A \\cap B)$ — the event in which both occur  

// These symbols allow us to express independence in a compact way once the formal statements appear in the following section.


// `,
//       before:``,
//       after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,
  
//     },
//     formula:{
//       title:`Independence Formula`,
//       content:`
// The intuitive idea of independence becomes precise when expressed in terms of probabilities. Two events are independent exactly when their joint occurrence behaves like the product of their separate chances:

// - $P(A \\cap B) = P(A) \, P(B)$

// This statement captures the idea that combining the events does not introduce any new influence between them. It is the compact formal expression of "no change in information."  

// An equivalent way to view the same idea is through conditional probabilities:

// - $P(A \\mid B) = P(A)$  
// - $P(B \\mid A) = P(B)$

// Each form highlights a different aspect, but they all represent the same underlying condition: the occurrence of one event leaves the probability of the other untouched.
// `,
//       before:``,
//       after:``,
  
//     },
//     visual:{
//       title:`Visual Representations`,
//       content:`
// Independence can be understood more clearly by comparing it to situations where events do influence one another.

// **Venn-style view:**  
// Although real probabilities cannot be read from the areas of a standard Venn diagram, the picture helps convey the idea: the region representing $A$ contains no "information distortion" from $B$, and vice versa. The overlap simply reflects the product structure implied by independence.

// **Tree diagram view:**  
// A probability tree makes independence especially clear. When events are independent, the branches for one event look the same regardless of whether the other event occurred. The structure of the tree does not change from one branch to the other, visually showing that no event alters the chances of the other.

// These representations help highlight the contrast with dependent situations, where the shapes or branch weights change once one event is known to have occurred.
// `,
//       before:``,
//       after:``,
  
//     },
//     examples:{
//       title:`Examples`,
//       content:`
// Independence shows up in many simple and practical situations:

// **1. Repeated Trials**  
// Consider flipping a fair coin twice. The result of the first flip does not affect the result of the second. If $A$ is "first flip is heads" and $B$ is "second flip is heads," then  
// $P(A \\cap B) = P(A)P(B)$, reflecting the independence of the trials.

// **2. Separate Components**  
// Imagine two unrelated sensors operating in different parts of a system. If their detections come from unrelated mechanisms, the event "sensor 1 triggers" and the event "sensor 2 triggers" behave independently. Observing one does not update our belief about the other.

// **3. Contrast With Dependence**  
// Suppose $A$ is "it rains today" and $B$ is "the ground is wet." These events are not independent: knowing $B$ changes how we evaluate $A$. This contrast helps clarify what true independence looks like.

// **4. Table-Based Illustration**  
// A simple table of outcomes where every combination is equally likely (such as rolling two dice) often provides an easy demonstration of independent structure: each coordinate behaves as if the other were irrelevant.

// These examples show both the appearance of independence and how it differs from scenarios where events influence one another.
// `,
//       before:``,
//       after:``,
  
//     },
//     patterns:{
//       title:`How Independence Fails (Dependence Patterns)`,
//       content:`
// Many situations look independent at first glance but are not. Dependence appears whenever the occurrence of one event changes how we evaluate another.

// A common failure pattern is **shared causes**. Two events may seem unrelated, but both are influenced by the same underlying factor. Observing one then provides information about the other.

// Another pattern is **structural restriction**. When events draw from a limited set of possibilities, the occurrence of one may remove options for the other, creating dependence.

// Dependence also arises through **conditioning**. Events that are independent in isolation may become dependent once additional information is known, or dependent events may appear independent only within a restricted context.

// Recognizing these patterns is essential, because assuming independence where it does not exist is one of the most common sources of error in probability reasoning.
// `,
//       before:``,
//       after:``,
  
//     },
//     conditional:{
//       title:`Conditional Independence`,
//       content:`
// In some situations, two events may influence each other in general, but become unrelated once additional information is known. This phenomenon is called **conditional independence**.

// Here, the relationship between events depends on a third event or condition. Knowing this extra information can block the flow of influence between them, so that learning about one event no longer changes how we think about the other.

// This idea appears frequently in real systems: hidden variables, background conditions, or common causes can create apparent dependence that disappears once the underlying factor is taken into account. Conditional independence plays a central role in probabilistic modeling, graphical models, and Bayesian reasoning.
// `,
//       before:``,
//       after:``,
  
//     },
//     problems:{
//       title:`Independence in Problem Solving`,
//       content:`
// Recognizing independence can dramatically simplify probability problems. When events are independent, complex joint situations break into simpler pieces that can be handled separately.

// Independence allows probability trees to collapse into repeated patterns, makes joint probabilities easier to compute, and reduces the number of cases that must be considered. Many models in practice rely on independence assumptions precisely because they make reasoning tractable.

// At the same time, independence should never be assumed blindly. In problem solving, the key skill is not using independence, but **justifying** it — understanding why one event truly does not influence another in the given context.
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes`,
//       content:`
// Independence is often misused or misunderstood, leading to incorrect conclusions.

// A frequent mistake is confusing **disjoint** events with **independent** ones. Disjoint events cannot occur together, while independent events can — and usually do.

// Another error is assuming independence simply because events look unrelated. Shared causes, hidden constraints, or limited resources often introduce dependence even when it is not obvious.

// Independence is also mistakenly treated as permanent. Events that are independent in one context may become dependent once additional information is introduced, and vice versa.

// Carefully checking assumptions is essential, because incorrect independence assumptions can invalidate an entire probability argument.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// Independence does not stand alone. It interacts directly with many of the central ideas in probability.

// - **Conditional probability** explains how probabilities change when information is known; independence describes when they do not change.
// - **Total probability** combines contributions from different cases and often relies on independence assumptions to simplify models.
// - **Bayes' reasoning** depends critically on understanding when events are independent or conditionally independent.
// - **Random variables** extend independence from events to numerical quantities.
// - **Joint distributions** reflect independence through their factorization structure.

// Seeing these connections makes independence easier to recognize and prevents it from being treated as an isolated rule rather than a structural idea running through probability.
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
//     title: "The Idea Behind Independence",
//     content: `
// In many situations, one outcome happening tells us nothing about another. A system works, a coin lands heads, a sensor triggers, a value exceeds a threshold — and these situations unfold without affecting each other. Probability treats this kind of "no influence" as a distinct idea.

// Independence captures the situations where events stand on their own. Nothing about one event changes how we think about the other, and no new information is gained from seeing one occur. This idea appears everywhere: repeated experiments, separate components, unrelated conditions, or processes that evolve without interaction.

// The rest of the page develops what independence means, how it is expressed formally, and how it connects to other probability concepts.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Independence of Events: When Events Don't Influence Each Other | Learn Math Class",
//         description: "Learn independence in probability: when events don't influence each other. Understand the independence formula P(A∩B) = P(A)P(B), difference from disjoint events, and conditional independence.",
//         keywords: keyWords.join(", "),
//         url: "/probability/independence",
//         name: "Independence of Events"
//       }
//     }
//   }
// }

// export default function IndependencePage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'meaning',
//         title:sectionsContent.meaning.title,
//         link:'',
//         content:[
//             sectionsContent.meaning.content,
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
//         id:'formula',
//         title:sectionsContent.formula.title,
//         link:'',
//         content:[
//             sectionsContent.formula.content,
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
//         id:'examples',
//         title:sectionsContent.examples.title,
//         link:'',
//         content:[
//           sectionsContent.examples.content,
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
//         id:'conditional',
//         title:sectionsContent.conditional.title,
//         link:'',
//         content:[
//           sectionsContent.conditional.content,
//         ]
//     },
//     {
//         id:'problems',
//         title:sectionsContent.problems.title,
//         link:'',
//         content:[
//           sectionsContent.problems.content,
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
//         id:'connections',
//         title:sectionsContent.connections.title,
//         link:'',
//         content:[
//           sectionsContent.connections.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Independence of Events</h1>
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



// tables-optimized: v4 | 2026-05-23 | 3 tables (examples aggregation, mistakes aggregation, obj4 summary capstone)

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
import renderJointRectangle from '@/app/utils/illustrations/probability/areas/jointRectangle'
import waffleChartDiagrams from '@/app/components/probability/conditional-probability-demo/waffleChartDiagrams'
import contingencyTableDiagrams from '@/app/components/probability/conditional-probability-demo/contingencyTableDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Two events are independent when one does not change the probability of the other. The page gives the definition and the formula P(A ∩ B) = P(A)P(B), shows independence with diagrams and examples, explains how it fails, how it differs from disjoint events, conditional independence and the common mistakes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="30" r="15" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><circle cx="56" cy="30" r="15" fill="#E9F3DD" stroke="#27500A" stroke-width="1.2"/><text x="24" y="33" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="56" y="33" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">B</text><text x="40" y="62" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">P(A&#8745;B) = P(A)P(B)</text><text x="40" y="74" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">one does not change the other</text></svg>`,
}

// SetDiagram (operations + probability + condition) 2026-11-15: the section's one-die example, "even" and "at most 2".
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const oneDieIndependentDiagram = {
  labels: { elementsThat: 'Outcomes that', elements: 'Outcomes' },
  sets: [{ id: 'A' }, { id: 'B' }],
  regionNames: { A: 'only $A$', AB: 'both $A$ and $B$', B: 'only $B$', '': 'neither' },
  elements: [
    { label: '4', in: ['A'] }, { label: '6', in: ['A'] }, { label: '2', in: ['A', 'B'] }, { label: '1', in: ['B'] }, { label: '3', in: [] }, { label: '5', in: [] },
  ],
  given: 'One fair die: $A$ = even, $B$ = at most $2$',
  initial: 'both',
  operations: [
    { id: 'a', name: 'Even', notation: '$A$', regions: ['A', 'AB'], rule: 'are even', result: '$\\{2, 4, 6\\}$',
      prob: { calc: '$\\frac{3}{6} = \\frac{1}{2}$' } },
    { id: 'b', name: 'At most 2', notation: '$B$', regions: ['AB', 'B'], rule: 'are at most $2$', result: '$\\{1, 2\\}$',
      prob: { calc: '$\\frac{2}{6} = \\frac{1}{3}$' } },
    { id: 'both', name: 'Both', notation: '$A \\cap B$', regions: ['AB'], rule: 'are even and at most $2$', result: '$\\{2\\}$',
      prob: { calc: '$\\frac{1}{6} = \\frac{1}{2} \\cdot \\frac{1}{3}$', note: 'The probability that both occur equals the product, so the events are independent.' } },
  ],
  probability: {
    conditions: [
      { id: 'b', label: 'given $B$', notation: '$B$', regions: ['AB', 'B'], sets: ['B'],
        note: 'With $A$ selected: one of the two outcomes in $B$ is even, so $P(A \\mid B) = \\frac{1}{2} = P(A)$. Learning $B$ leaves the chance of $A$ unchanged.' },
    ],
  },
};
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

const tx_dependencePatterns = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  tree: {
    root: { name: 'Dependence', sub: 'one event changes how we evaluate another' },
    branches: [
      { leaves: [
        { name: 'Shared causes', condition: 'Both events are influenced by the same underlying factor.', example: 'observing one then provides information about the other' },
        { name: 'Structural restriction', condition: 'The events draw from a limited set of possibilities.', example: 'the occurrence of one may remove options for the other' },
        { name: 'Conditioning', condition: 'Events independent in isolation may become dependent once additional information is known.', example: 'dependent events may also appear independent within a restricted context' }
      ] }
    ]
  },
  note: { label: 'A reason to check, not a verdict', text: 'Whether learning one event changes the chance of the other is settled only by the numbers: the probability that both occur against the product of the two separate probabilities.' }
};

import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_independencePath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"before":[{"name":"Conditional probability","href":"/probability/conditional-probability","why":"how probabilities change with information; independence is when they do not"}],"target":{"kicker":"This page","name":"Independence","text":"A structural idea running through probability."},"after":[{"name":"Total probability","href":"/probability/total-probability","why":"often relies on independence to simplify models"},{"name":"Bayes' reasoning","href":"/probability/bayes-theorem#independence","why":"depends on knowing when events are independent"},{"name":"Random variables","href":"/probability/random-variables","why":"independence extended to numerical quantities"},{"name":"Joint distributions","href":"/probability/joint-probability#distributions","why":"independence shows as factorization"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Independence at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Note / example","type":"text"}],"items":[{"id":"r1","name":"Plain meaning","values":{"c1":"knowing one event occurred does not change the probability of the other","c2":"absence of information update"}},{"id":"r2","name":"Joint formula","values":{"c1":"P(A ∩ B) = P(A) · P(B)","c2":"the compact formal statement of independence"}},{"id":"r3","name":"[Conditional](!/probability/conditional-probability) forms","values":{"c1":"P(A | B) = P(A) and P(B | A) = P(B)","c2":"equivalent reformulations of the joint formula"}},{"id":"r4","name":"Independent vs disjoint","values":{"c1":"disjoint = cannot co-occur; independent = no influence","c2":"disjoint events with positive probability are never independent"}},{"id":"r5","name":"How it fails","values":{"c1":"shared causes, structural restriction, hidden conditioning","c2":"check the mechanism, not the surface appearance"}},{"id":"r6","name":"Conditional independence","values":{"c1":"events can become independent (or dependent) once a third event is known","c2":"central to graphical models and Bayesian reasoning"}},{"id":"r7","name":"Why it matters","values":{"c1":"factorizes joint distributions, collapses tree branches, reduces cases","c2":"justifying independence is the real work; using it is the reward"}},{"id":"r8","name":"Most common pitfall","values":{"c1":"confusing disjoint with independent","c2":"disjoint events with positive probability are never independent"}}]};

// FeatureMatrix 2026-11-14: replaces the table mistakesTable ("Common Mistakes"); converted from the table's own cells.
const fm_mistakesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Why it's wrong","type":"text"},{"id":"c2","name":"Correct view","type":"text"}],"items":[{"id":"r1","name":"Confusing disjoint with independent","values":{"c1":"disjoint events cannot co-occur; independent events can and usually do","c2":"disjoint events with positive probability are always dependent"}},{"id":"r2","name":"Assuming independence because events \"look unrelated\"","values":{"c1":"shared causes and hidden constraints often introduce hidden dependence","c2":"verify P(A ∩ B) = P(A) P(B), or justify causally"}},{"id":"r3","name":"Treating independence as permanent","values":{"c1":"conditioning can both create and destroy independence","c2":"independence is context-dependent; always specify the conditioning set"}},{"id":"r4","name":"Confusing P(A ∩ B) with P(A) + P(B)","values":{"c1":"addition is for disjoint unions, not co-occurrence","c2":"use the product P(A) · P(B), and only under independence"}}]};

// FeatureMatrix 2026-11-14: replaces the table examplesTable ("Examples"); converted from the table's own cells.
const fm_examplesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Scenario","features":[{"id":"c1","name":"Verdict","type":"text"},{"id":"c2","name":"Why","type":"text"}],"items":[{"id":"r1","name":"Two flips of a fair coin (A: 1st is H; B: 2nd is H)","values":{"c1":"independent","c2":"the second flip's mechanism is unaffected by the first"}},{"id":"r2","name":"Two separate sensors firing (A: sensor 1; B: sensor 2)","values":{"c1":"independent","c2":"detections come from unrelated mechanisms"}},{"id":"r3","name":"Rolling two dice (A: first die value; B: second die value)","values":{"c1":"independent","c2":"every (a, b) cell is equally likely; each coordinate is unaffected by the other"}},{"id":"r4","name":"Rain today (A) and wet ground (B)","values":{"c1":"dependent","c2":"B is a downstream effect of A; learning B substantially updates P(A)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Test whether two events are independent", href: "/probability/methods/independence-test", desc: "Compare the probability of both with the product of the single probabilities.", level: "composite", here: "#formula" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Find the probability of A and B for independent events", href: "/probability/methods#multiplication-rule-independent", desc: "The question says \"and\" and one event has no effect on the other: two dice, repeated coin tosses, draws with replacement.", level: "atomic" },
      { skill: "Find the probability of A and B for dependent events", href: "/probability/methods/multiplication-rule-dependent", desc: "Multiply the first probability by the second one, worked out after the first has happened.", level: "composite" },
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
      { skill: "Find probabilities from a two-way table", href: "/probability/methods/contingency-tables", desc: "Joint, marginal and conditional probabilities: pick the right cell and the right total.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/independence')

  const keyWords = [
    'independent events',
    'statistical independence',
    'probability independence',
    'independence formula',
    'P(A∩B) = P(A)P(B)',
    'independent vs dependent',
    'independent vs disjoint',
    'conditional independence',
    'testing independence',
    'no influence between events',
    'mutually independent',
    'independence assumptions',
    'shared causes dependence',
    'independence in probability'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // examples — aggregation: scenarios + verdict
  const examplesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Scenario</th>
      <th style="${tableHeaders.aggregation}">Verdict</th>
      <th style="${tableHeaders.aggregation}">Why</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two flips of a fair coin (A: 1st is H; B: 2nd is H)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the second flip&apos;s mechanism is unaffected by the first</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two separate sensors firing (A: sensor 1; B: sensor 2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">detections come from unrelated mechanisms</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rolling two dice (A: first die value; B: second die value)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every (a, b) cell is equally likely; each coordinate is unaffected by the other</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Rain today (A) and wet ground (B)</td>
      <td style="padding: 12px 15px; color: #34495e;">dependent</td>
      <td style="padding: 12px 15px; color: #34495e;">B is a downstream effect of A; learning B substantially updates P(A)</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: common errors
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Why it&apos;s wrong</th>
      <th style="${tableHeaders.aggregation}">Correct view</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing disjoint with independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disjoint events cannot co-occur; independent events can and usually do</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disjoint events with positive probability are <em>always</em> dependent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming independence because events &quot;look unrelated&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shared causes and hidden constraints often introduce hidden dependence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify P(A ∩ B) = P(A) P(B), or justify causally</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Treating independence as permanent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conditioning can both create and destroy independence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence is context-dependent; always specify the conditioning set</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Confusing P(A ∩ B) with P(A) + P(B)</td>
      <td style="padding: 12px 15px; color: #34495e;">addition is for disjoint unions, not co-occurrence</td>
      <td style="padding: 12px 15px; color: #34495e;">use the product P(A) · P(B), and only under independence</td>
    </tr>
  </tbody>
</table>
`

  // obj4 — summary capstone: Independence at a Glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Plain meaning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">knowing one event occurred does not change the probability of the other</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absence of information update</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Joint formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A ∩ B) = P(A) · P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the compact formal statement of independence</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/conditional-probability" style="${linkStyle}">Conditional</a> forms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A | B) = P(A) and P(B | A) = P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equivalent reformulations of the joint formula</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Independent vs disjoint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disjoint = cannot co-occur; independent = no influence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disjoint events with positive probability are never independent</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">How it fails</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shared causes, structural restriction, hidden conditioning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check the mechanism, not the surface appearance</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conditional independence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events can become independent (or dependent) once a third event is known</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">central to graphical models and Bayesian reasoning</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Why it matters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factorizes joint distributions, collapses tree branches, reduces cases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">justifying independence is the real work; using it is the reward</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Most common pitfall</td>
      <td style="padding: 12px 15px; color: #34495e;">confusing disjoint with independent</td>
      <td style="padding: 12px 15px; color: #34495e;">disjoint events with positive probability are <em>never</em> independent</td>
    </tr>
  </tbody>
</table>
`


  // FAQ pass: "what independence means", "the formula", "conditional
  // independence" and the how-to-check question all name their own h2.
  // Kept independent-vs-disjoint — the claim deferred here from conditional
  // probability, and the one confusion no heading serves. Added the
  // collection-level traps from the notation section. Uncorrelated versus
  // independent defers to /probability/covariance, which owns correlation.
  // FAQ pass 2026-10-31: kept all five. Added self-independence (fact box
  // under the formal definition) and two events from one die roll (fact box
  // under How Independence Fails); no heading asks either.
  const faqQuestions = {
    obj1: {
      question: "What's the difference between independent and disjoint events?",
      answer: "They are near-opposites. Disjoint events cannot happen together: P(A ∩ B) = 0. Independent events satisfy P(A ∩ B) = P(A)P(B), which is nonzero whenever both are possible. So two disjoint events with positive probability are strongly dependent — learning one occurred rules the other out completely. The similar-looking equations are what make the pair easy to confuse.",
      sectionId: "mistakes"
    },
    obj2: {
      question: "Does pairwise independence imply mutual independence?",
      answer: "No. Mutual independence demands the product rule for every sub-collection, not just the pairs — for three events that is four equations, and for n events it is 2ⁿ − n − 1. Toss two fair coins and take “first is heads”, “second is heads”, “both match”: every pair is independent, yet the triple product fails.",
      sectionId: "notation"
    },
    obj3: {
      question: "Does conditional independence imply independence?",
      answer: "No, and neither direction holds. Two events can be dependent in general yet independent once a shared cause is fixed — conditioning removes the link. They can also be independent outright yet become dependent inside a condition. Independence and conditional independence are separate claims, and establishing one says nothing about the other.",
      sectionId: "conditional"
    },
    obj4: {
      question: "What does the symbol A ⊥ B mean?",
      answer: "A is independent of B — the whole defining equation compressed into one mark, borrowed from the perpendicularity symbol. Graphical-models texts double the stroke so that a single ⊥ keeps its geometric job, while elementary texts skip the symbol and write the equation out. Between random variables it asserts that the joint distribution factors.",
      sectionId: "notation"
    },
    obj5: {
      question: "What does i.i.d. mean?",
      answer: "Independent and identically distributed — one tag making two separate claims. Independent: the whole collection is mutually independent, not merely pairwise. Identically distributed: every variable follows the same distribution. Breaking either half breaks the abbreviation, and both together are what license results such as the [law of large numbers](!/probability/large-numbers-law).",
      sectionId: "notation"
    },
    obj6: {
      question: "Can an event be independent of itself?",
      answer: "Only if its probability is 0 or 1. Taking $B = A$, the product rule asks for $P(A \\cap A) = P(A)^2$, and since $A \\cap A = A$ this reads $P(A) = P(A)^2$, whose only solutions are 0 and 1. In words, learning that $A$ occurred makes $A$ certain, so the information changes nothing only when $A$ was already certain or impossible.",
      sectionId: "definition"
    },
    obj7: {
      question: "Can two events from the same roll of a die be independent?",
      answer: "Yes. Coming from one roll is a reason to check, not a verdict. On a fair die, “even” has probability $\\frac{1}{2}$ and “at most 2” has $\\frac{1}{3}$; both happen only on a 2, with probability $\\frac{1}{6} = \\frac{1}{2} \\cdot \\frac{1}{3}$, so they are independent. Change the second event to “at most 3” and the product becomes $\\frac{1}{4}$, while both still happen only on a 2, so the events are dependent.",
      sectionId: "patterns"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Independence of Events",
      "description": "Learn independence in probability: when events don't influence each other. Understand the independence formula P(A∩B) = P(A)P(B), difference from disjoint events, and conditional independence.",
      "url": "https://www.learnmathclass.com/probability/independence",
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
        "name": "Independence of Events"
      },
      "teaches": [
        "What independence means: no influence between events",
        "Formal definition and independence formula P(A ∩ B) = P(A)P(B)",
        "Equivalent formulations using conditional probability",
        "Visual representations through Venn diagrams and probability trees",
        "Examples: repeated trials, separate components, independence vs dependence",
        "How independence fails: shared causes and structural restrictions",
        "Conditional independence and context-dependent relationships",
        "Common mistakes: confusing disjoint with independent events"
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
          "name": "Independence of Events",
          "item": "https://www.learnmathclass.com/probability/independence"
        }
      ]
    }
  }

  // Concept introduction (section "meaning", "What Independence Means for
  // Events") — template A, definition last. Running instance: one card from a
  // deck; how P(ace) changes after learning its suit, colour or that it is a
  // face card. Old meaning text is kept in sectionsContent.meaning, unused;
  // its three passages are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciCardTable = ciTableOpen(['what you learn about the card', 'P(ace) after learning it']) +
    ciRow(['nothing yet', '4/52 = 1/13']) +
    ciRow(['it is a heart', '1/13 — unchanged'], { shade: true, color: '#2563EB', cols: [1] }) +
    ciRow(['it is red', '2/26 = 1/13 — unchanged'], { color: '#2563EB', cols: [1] }) +
    ciRow(['it is a face card', '0 — changed'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Independent Events](!/probability/definitions#independent_events) — events where $P(A \\cap B) = P(A) \\cdot P(B)$
- [Independent Random Variables](!/probability/definitions#independent_random_variables) — variables where joint distribution factorizes
- [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, unchanged when $A$ and $B$ are independent
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — distinct from independence: disjoint events with positive probability are never independent
- [Uncorrelated Random Variables](!/probability/definitions#uncorrelated_random_variables) — a weaker condition than independence`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    meaning:{
      title:`What Independence Means for Events`,
      content:`
Before introducing any formal definition, it helps to understand the basic idea. Two events do not influence each other when the occurrence of one provides no information about the other. Learning that one situation happened does not change how we think about the likelihood of the second.

This is an information-based view: independence is about the absence of update. If seeing one event occur leaves our expectations about the other exactly as they were before, then the two events behave independently.

This perspective captures the core intuition and prepares the ground for the formal definition that follows.
`,
      before:``,
      after:``,
  
  
    },
    definition:{
      title:`Formal Definition of Independence (In Words)`,
      content:`

Two events are considered independent when knowing that one has occurred does not alter the chance of the other. In other words, the likelihood of event A remains exactly the same whether event B happens or not, and vice versa.

This definition focuses on the idea of unchanged information. If the occurrence of one event never forces us to revise our expectation about the other, the two events meet the formal standard of independence, even before introducing any symbolic expressions.
`,
      before:``,
      after:``,
  
    },
  
    notation:{

      title:`Independence Notation`,
      lead:`The defining equations of independence for a single pair are written — and owned — at [conditional probability notation](!/probability/conditional-probability#notation). This page's marks begin where two events end: what independence looks like across a whole collection, inside a condition, between random variables, and compressed into statistics' favorite abbreviation. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The equalities $P(A \\mid B) = P(A)$ and $P(A \\cap B) = P(A)\\,P(B)$ — and the warning that disjointness is their near-opposite — come from [conditional probability notation](!/probability/conditional-probability#notation); $P(\\cdot)$ from the [probability function](!/probability/probability-function#notation); the distribution tilde from [random variable notation](!/probability/random-variables#notation).`,
      entries:[
        {
          id:'mutual-pairwise',
          tex:`$P(A \\cap B \\cap C) = P(A)\\,P(B)\\,P(C)$`,
          read:`the triple product — and every pair besides`,
          means:`For a collection, the product must hold for **every** sub-collection: three [events](!/probability/events) are mutually independent only when the triple equation and all three pairwise equations hold — four statements, not one. For $n$ events the count is $2^n - n - 1$.`,
          cases:`Pairwise independence — all pairs checked, the triple not — is strictly weaker: with two fair coins, "first is heads", "second is heads", "both show the same" are independent in every pair, yet the triple product fails. When a text calls a collection "independent" it means mutual unless it says otherwise.`,
          confusedWith:`One equation standing in for all of them. Checking only the triple product, or only the pairs, each accepts collections that are not mutually independent — the shortfall runs in both directions.`,
        },
        {
          id:'perp-family',
          tex:`$A \\perp B$, $X \\perp\\!\\!\\!\\perp Y$`,
          read:`A is independent of B`,
          means:`The whole defining equation in a single mark, borrowed from the [perpendicularity symbol](!/linear-algebra/orthogonality/inner-product#notation) — the [mathematical keyboard](!/keyboard) carries it. Between random variables, $X \\perp Y$ asserts that the joint distribution factors: every event about $X$ is independent of every event about $Y$, infinitely many statements at once.`,
          alsoWritten:`With the stroke doubled, $X \\perp\\!\\!\\!\\perp Y$ — Dawid's notation, standard in the graphical-models literature precisely so that single $\\perp$ keeps its geometric job; elementary texts avoid the symbol entirely and write the equation out.`,
          confusedWith:`Orthogonality proper. For zero-mean random variables $E[XY] = 0$ means [uncorrelated](!/probability/covariance#7) — a strictly weaker property than independence, so reading probability's $\\perp$ with geometry's meaning quietly downgrades the claim.`,
        },
        {
          id:'conditional-independence',
          tex:`$A \\perp B \\mid C$`,
          read:`A is independent of B, given C`,
          means:`The bar and the perp compose: inside the world where $C$ holds, the product factors — $P(A \\cap B \\mid C) = P(A \\mid C)\\,P(B \\mid C)$. **Conditional Independence** below tells this story in prose; this line is its formula.`,
          cases:`The slots take events or whole variables, $X \\perp Y \\mid Z$ — the workhorse mark of graphical models and the reasoning behind [Bayes' theorem](!/probability/bayes-theorem)'s sequential use; in those texts it usually wears the doubled stroke.`,
          confusedWith:`The unconditional kind. Neither implies the other: dependence can vanish once a shared cause is fixed — the **How Independence Fails** patterns — and independent events can turn dependent inside a condition; both directions genuinely fail.`,
        },
        {
          id:'iid',
          tex:`$X_1, \\dots, X_n \\overset{\\text{iid}}{\\sim} F$`,
          read:`independent and identically distributed, drawn from F`,
          means:`Statistics' compression: one tag making two separate claims — mutual independence of the whole collection, and one shared [distribution](!/probability/distributions) declared by the tilde.`,
          cases:`Spelled iid, i.i.d., or IID by house style; the tag rides above the tilde or trails the sentence. It is the standing assumption of sample-based statistics — sums, averages and the [law of large numbers](!/probability/large-numbers-law) all open with "let $X_1, \\dots, X_n$ be i.i.d.".`,
          confusedWith:`A single claim. Independent-but-differently-distributed and identically-distributed-but-dependent each break exactly one half of the abbreviation — and only the two halves together license the standard limit theorems.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
    formula:{
      title:`Independence Formula`,
      content:`
The intuitive idea of independence becomes precise when expressed in terms of probabilities. Two events are independent exactly when their joint occurrence behaves like the product of their separate chances:

@academic[formula_callout:Independence Formula
$$P(A \\cap B) = P(A) \\, P(B)$$
/probability/formulas#independence_formula]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This statement captures the idea that combining the events does not introduce any new influence between them. It is the compact formal expression of "no change in information."  

An equivalent way to view the same idea is through conditional probabilities:

- $P(A \\mid B) = P(A)$  
- $P(B \\mid A) = P(B)$

@academic[pitfall,aside:true,width:35%:Calling disjoint events independent
Treating "roll a 1" and "roll a 2" on one die as independent because they share no outcomes fails the test: $P(A \\cap B) = 0$, but $P(A)\\,P(B) = \\frac{1}{36}$. Disjoint events with positive probability are dependent: $P(A \\mid B) = 0$, not $\\frac{1}{6}$.
[Read more](!#mistakes)]@

Each form highlights a different aspect, but they all represent the same underlying condition: the occurrence of one event leaves the probability of the other untouched.

In practice the formula works as a test. Given two events with known probabilities, compute $P(A)\\,P(B)$ and compare it with the probability that both occur; the events are independent only when the two numbers agree. The joint probability $P(A \\cap B)$ has to be found separately, from the outcomes the two events share.
`,
      before:``,
      after:``,
  
    },
    visual:{
      title:`Visual Representations`,
      content:`
Independence can be understood more clearly by comparing it to situations where events do influence one another.

**Venn-style view:**  
Although real probabilities cannot be read from the areas of a standard Venn diagram, the picture helps convey the idea: the region representing $A$ contains no "information distortion" from $B$, and vice versa. The overlap simply reflects the product structure implied by independence.

**Tree diagram view:**  
A probability tree makes independence especially clear. When events are independent, the branches for one event look the same regardless of whether the other event occurred. The structure of the tree does not change from one branch to the other, visually showing that no event alters the chances of the other.

These representations help highlight the contrast with dependent situations, where the shapes or branch weights change once one event is known to have occurred. Try both cases in the [probability tree diagram maker](!/probability/visual-tools/conditional-probability/tree-diagram): set the two conditional probabilities equal and the two pairs of branches match.
`,
      before:``,
      after:``,
  
    },
    examples:{
      title:`Examples`,
      content:`
Independence shows up in many simple and practical situations:

**1. Repeated Trials**  
Consider flipping a fair coin twice. The result of the first flip does not affect the result of the second. If $A$ is "first flip is heads" and $B$ is "second flip is heads," then  
$P(A \\cap B) = P(A)P(B)$, reflecting the independence of the trials.

**2. Separate Components**  
Imagine two unrelated sensors operating in different parts of a system. If their detections come from unrelated mechanisms, the event "sensor 1 triggers" and the event "sensor 2 triggers" behave independently. Observing one does not update our belief about the other.

**3. Contrast With Dependence**  
Suppose $A$ is "it rains today" and $B$ is "the ground is wet." These events are not independent: knowing $B$ changes how we evaluate $A$. This contrast helps clarify what true independence looks like.

**4. Table-Based Illustration**  
A simple table of outcomes where every combination is equally likely (such as rolling two dice) often provides an easy demonstration of independent structure: each coordinate behaves as if the other were irrelevant.

@academic[pitfall,aside:true,width:35%:Multiplying dependent events
Taking $P(\\text{rain} \\cap \\text{wet}) = P(\\text{rain})\\,P(\\text{wet})$, with rain on 30% of days and wet ground on 41%, gives $0.3 \\cdot 0.41 \\approx 0.12$. Rain makes wet ground likely: if it is wet on 90% of rainy days, $P(\\text{rain} \\cap \\text{wet}) = 0.3 \\cdot 0.9 = 0.27$.
[Read more](!#mistakes)]@

In the first, second and fourth examples the two events come from separate mechanisms: two flips, two sensors, two dice. In the third, the wet ground is partly produced by the rain, so the two events are tied together by how the situation works. Problems usually state the separate probabilities of such events, and the chance that both happen is the quantity left to find.

These examples show both the appearance of independence and how it differs from scenarios where events influence one another.

The four scenarios above can be lined up with their independence verdict and the reason behind it.
`,
      before:``,
      after:``,
  
    },
    patterns:{
      title:`How Independence Fails (Dependence Patterns)`,
      content:`
Many situations look independent at first glance but are not. Dependence appears whenever the occurrence of one event changes how we evaluate another.

A common failure pattern is **shared causes**. Two events may seem unrelated, but both are influenced by the same underlying factor. Observing one then provides information about the other.

Another pattern is **structural restriction**. When events draw from a limited set of possibilities, the occurrence of one may remove options for the other, creating dependence.


A shared mechanism is a reason to check, not a verdict. Two events about a single roll of one fair die, such as "the roll is even" and "the roll is at most 2", come from the same roll and even share an outcome, the 2. Whether learning one changes the chance of the other is still settled only by the numbers: the probability that both occur against the product of the two separate probabilities.

Dependence also arises through **conditioning**. Events that are independent in isolation may become dependent once additional information is known, or dependent events may appear independent only within a restricted context.

Recognizing these patterns is essential, because assuming independence where it does not exist is one of the most common sources of error in probability reasoning.
`,
      before:``,
      after:``,
  
    },
    conditional:{
      title:`Conditional Independence`,
      content:`
In some situations, two events may influence each other in general, but become unrelated once additional information is known. This phenomenon is called **conditional independence**.

Here, the relationship between events depends on a third event or condition. Knowing this extra information can block the flow of influence between them, so that learning about one event no longer changes how we think about the other.

In symbols, for events $A$ and $B$ given a third event $C$:

@academic[formula_callout:Conditional Independence
$$P(A \\cap B \\mid C) = P(A \\mid C)\\,P(B \\mid C)$$
/probability/formulas#conditional_independence]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Assuming independence survives a condition
With two fair coins, "first is heads" and "second is heads" are independent. Keeping them independent given "exactly one head" fails: each then has probability $\\frac{1}{2}$, but both together have probability $0$, not $\\frac{1}{4}$.
[Read more](!#mistakes)]@

This idea appears frequently in real systems: hidden variables, background conditions, or common causes can create apparent dependence that disappears once the underlying factor is taken into account. Conditional independence plays a central role in probabilistic modeling, graphical models, and Bayesian reasoning.

Whether two events are independent is a statement about a particular setting. The same pair can be checked once with no extra information and again inside a condition $C$, and the two checks use different numbers: $P(A)$, $P(B)$ and $P(A \\cap B)$ in the first, and the same probabilities given $C$ in the second.
`,
      before:``,
      after:``,
  
    },
    problems:{
      title:`Independence in Problem Solving`,
      content:`
Recognizing independence can dramatically simplify probability problems. When events are independent, complex joint situations break into simpler pieces that can be handled separately.

Independence allows probability trees to collapse into repeated patterns, makes joint probabilities easier to compute, and reduces the number of cases that must be considered. Many models in practice rely on independence assumptions precisely because they make reasoning tractable.

At the same time, independence should never be assumed blindly. In problem solving, the key skill is not using independence, but **justifying** it — understanding why one event truly does not influence another in the given context.
`,
      before:``,
      after:``,
  
    },
    mistakes:{
      title:`Common Mistakes`,
      content:`
Independence is often misused or misunderstood, leading to incorrect conclusions.

A frequent mistake is confusing **disjoint** events with **independent** ones. Disjoint events cannot occur together, while independent events can — and usually do.

Another error is assuming independence simply because events look unrelated. Shared causes, hidden constraints, or limited resources often introduce dependence even when it is not obvious.

Independence is also mistakenly treated as permanent. Events that are independent in one context may become dependent once additional information is introduced, and vice versa.

Carefully checking assumptions is essential, because incorrect independence assumptions can invalidate an entire probability argument.

The pitfalls above can be packaged with the underlying confusion and the correct view.
`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Concepts`,
      content:`
Independence does not stand alone. It interacts directly with many of the central ideas in probability.

- **[Conditional probability](!/probability/conditional-probability)** explains how probabilities change when information is known; independence describes when they do not change.
- **[Total probability](!/probability/total-probability)** combines contributions from different cases and often relies on independence assumptions to simplify models.
- **[Bayes' reasoning](!/probability/bayes-theorem#independence)** depends critically on understanding when events are independent or conditionally independent.
- **[Random variables](!/probability/random-variables)** extend independence from events to numerical quantities.
- **[Joint distributions](!/probability/joint-probability#distributions)** reflect independence through their factorization structure.

Seeing these connections makes independence easier to recognize and prevents it from being treated as an isolated rule rather than a structural idea running through probability.
`,
      before:``,
      after:``,
  
    },
    obj4:{
      title:`Independence at a Glance`,
      content:`The table below condenses independence into a single reference — its plain meaning, the joint and conditional formulas that express it, its distinction from disjointness, the patterns by which it fails, the role of conditional independence, why it matters in practice, and the pitfall most often confused with it.`,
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
    title: "The Idea Behind Independence",
    content: `
In many situations, one outcome happening tells us nothing about another. A system works, a coin lands heads, a sensor triggers, a value exceeds a threshold — and these situations unfold without affecting each other. Probability treats this kind of "no influence" as a distinct idea.

Independence captures the situations where events stand on their own. Nothing about one event changes how we think about the other, and no new information is gained from seeing one occur. This idea appears everywhere: repeated experiments, separate components, unrelated conditions, or processes that evolve without interaction.

The rest of the page develops what independence means, how it is expressed formally, and how it connects to other probability concepts.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const jrIndependentSquare = { kind: 'split', svgTitle: 'Unit square with P(A) = 0.4 and B taking height 0.3 in both columns: P(A and B) = 0.12 = 0.4 times 0.3',
    pA: 0.4, pBgivenA: 0.3, pBgivenNotA: 0.3, labelA: 'A', labelNotA: 'not A',
    notes: [{ text: 'B has height 0.3' }, { text: 'in both columns', indent: true }, { text: '' }, { text: 'P(B | A) = 0.3', color: 'f' }, { text: 'P(B | not A) = 0.3', color: 'r' }, { text: '= P(B)', indent: true }, { text: '' }, { text: 'P(A ∩ B) = 0.4 · 0.3', color: 'f' }, { text: '= 0.12', color: 'f', indent: true }],
    caption: 'Independent: B takes the same share of every column' };
  const jrRainWet = { kind: 'split', svgTitle: 'Unit square with P(rain) = 0.3, P(wet | rain) = 0.9 and P(wet | no rain) = 0.2: the heights differ, so the events are dependent',
    pA: 0.3, pBgivenA: 0.9, pBgivenNotA: 0.2, labelA: 'rain', labelNotA: 'no rain',
    notes: [{ text: 'B: the ground is wet' }, { text: '' }, { text: 'P(wet | rain) = 0.9', color: 'f' }, { text: 'P(wet | no rain) = 0.2', color: 'r' }, { text: '' }, { text: 'P(wet) = 0.27 + 0.14' }, { text: '= 0.41', indent: true }, { text: 'P(rain ∩ wet) = 0.27', color: 'f' }, { text: '≠ 0.3 · 0.41 ≈ 0.12', color: 'f', indent: true }],
    caption: 'Dependent: the wet share changes from column to column' };
  const conceptIntroFigures = {
    cardTable: ciCardTable,
  };

  const demoUnits = {
    u_visual_0: demoUnitFrame({
      svg: waffleChartDiagrams.allEqual,
      caption: 'A waffle chart with equal columns: independence',
      text: 'Each column is a value of one variable and the shaded share in every column is the same: knowing the column tells you nothing about the shading, which is what independence looks like. Unequal shares across columns would mean dependence. Drag the shares apart and watch the events become dependent on the',
      href: '/probability/visual-tools/conditional-probability/waffle-chart',
      linkText: 'conditional probability waffle chart',
    }),
    u_mistakes_1: demoUnitFrame({
      svg: contingencyTableDiagrams['2x2'],
      caption: 'A 2 by 2 contingency table',
      text: 'Independence is a check on the table: the cell for A and B must equal the product of the row total and the column total, divided by the grand total. Disjoint events fail that check badly, because their shared cell is zero while the product is not, so disjoint and independent are opposite situations. Edit the cells and test the product rule on the',
      href: '/probability/visual-tools/contingency-tables',
      linkText: 'contingency tables explorer',
    }),
    independentSquare: demoUnitFrame({
      svg: renderJointRectangle(jrIndependentSquare),
      caption: 'The product rule as an area',
      text: 'The unit square is all of the probability. Column A has width P(A) = 0.4. Event B takes the bottom 0.3 of the height in both columns, so P(B | A) = P(B | not A) = P(B) = 0.3. The blue rectangle A &#8745; B is then 0.4 wide and 0.3 high, and its area is exactly P(A) &#183; P(B) = 0.12. Equal heights in both columns and the product formula are the same fact.',
    }),
    rainWet: demoUnitFrame({
      svg: renderJointRectangle(jrRainWet),
      caption: 'Rain and wet ground: dependent',
      text: 'Example 3 with numbers chosen for illustration: rain on 30% of days, the ground wet on 90% of rainy days and on 20% of dry ones. The wet part of the rain column is much taller than in the no-rain column, so learning the ground is wet changes the chance of rain. P(rain &#8745; wet) = 0.27, far from P(rain) &#183; P(wet) = 0.3 &#183; 0.41 &#8776; 0.12: the product rule fails.',
    }),
  };

  return {
    props: {
      pageTheorems,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      examplesTable,
      mistakesTable,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Independence of Events: When Events Don't Influence Each Other | Learn Math Class",
        description: "Learn independence in probability: when events don't influence each other. Understand the independence formula P(A∩B) = P(A)P(B), difference from disjoint events, and conditional independence.",
        keywords: keyWords.join(", "),
        url: "/probability/independence",
        name: "Independence of Events"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function IndependencePage({ pageTheorems, 
  seoData,
  sectionsContent,
  introContent,
  examplesTable,
  mistakesTable,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "meaning" concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Draw a card, and someone tells you one fact about it. Does that change the chance that it is an ace?`,
        content: [
          `Before introducing any formal definition, it helps to understand the basic idea. Two events do not influence each other when the occurrence of one provides no information about the other. Learning that one situation happened does not change how we think about the likelihood of the second.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Learning the suit or the colour leaves the chance at 1/13; learning that it is a face card drops it to 0.`,
        content: [
          ciTable('cardTable'),
          `A heart is as likely to be an ace as any card: $1$ ace among $13$ hearts. Face cards contain no aces at all.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Independence is the absence of an update.`,
        content: [
          `This is an information-based view: independence is about the absence of update. If seeing one event occur leaves our expectations about the other exactly as they were before, then the two events behave independently.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `Two events are [independent](!/probability/definitions#independent_events) when learning that one of them occurred leaves the probability of the other unchanged.`,
        footer: `So "ace" and "heart" are independent events, while "ace" and "face card" are not.`,
      },
      {
        id: 'kind',
        lead: `Independence is a statement about information, not about physical separation.`,
        content: [
          `The suit and the rank in the second row belong to the same card, yet neither tells anything about the other.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Independent is not the same as mutually exclusive.`,
        content: [
          `"Ace" and "face card" can never happen together, and that is exactly why they are dependent: learning one rules the other out.`,
          `This perspective captures the core intuition and prepares the ground for the formal definition that follows.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the formal definition, notation, the independence formula, visual representations, examples, how independence fails, conditional independence, problem solving, common mistakes and connections to other concepts.`,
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
        id:'meaning',
        title:sectionsContent.meaning.title,
        link:'',
        content:[
          <ConceptIntro key={'meaning-intro'} data={conceptIntro} />,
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
            current={'/probability/independence'}
          />,
        ]
    },
    {
        id:'formula',
        title:sectionsContent.formula.title,
        link:'',
        content:[
            sectionsContent.formula.content,
            <Theorem key={'thm-independence-conditional-form'} id="independence-conditional-form" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            <Theorem key={'thm-independence-complements'} id="independence-complements" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-independentSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.independentSquare }} />,
            `Change either column's height and the blue area stops being P(A) · P(B).`,
            `@academic[punchline:Independence is a numerical test: two events are independent exactly when the chance of both equals the product of their chances.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to test whether two events are independent](!/probability/methods/independence-test) →@`,
        ]
    },
    {
        id:'visual',
        title:sectionsContent.visual.title,
        link:'',
        content:[
            sectionsContent.visual.content,
                  <div key={'unit-u_visual_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_visual_0 }} />,
          `Examples show where such equal shares actually arise.`,
        ]
    },
    {
        id:'examples',
        title:sectionsContent.examples.title,
        link:'',
        content:[
          sectionsContent.examples.content,
          <DiagramFrame
            key={'feature-matrix-independence-examples-matrix'}
            id="independence-examples-matrix"
            title="Examples"
            source="/probability/independence"
            related={false}
          >
            <FeatureMatrix data={fm_examplesTable} />
          </DiagramFrame>,
                  <div key={'unit-rainWet'} dangerouslySetInnerHTML={{ __html: demoUnits.rainWet }} />,
            `Given wet ground, the chance of rain rises from 0.3 to 0.27/0.41 ≈ 0.66.`,
        ]
    },
    {
        id:'patterns',
        title:sectionsContent.patterns.title,
        link:'',
        content:[
          sectionsContent.patterns.content,
          <DiagramFrame
            key={'taxonomy-independence-dependence-patterns'}
            id="independence-dependence-patterns"
            title="How Independence Fails (Dependence Patterns)"
            source="/probability/independence"
            related={false}
          >
            <Taxonomy data={tx_dependencePatterns} variant="tree" />
          </DiagramFrame>,
          <DiagramFrame
            key={'set-diagram-one-die-independent'}
            id="one-die-independent-events"
            title="One die, two independent events"
            source="/probability/independence"
            related={false}
            before={'The one-die example as a picture. The two events share the outcome $2$ and are still independent: select $A$, switch the condition to "given $B$", and its probability stays at $\\frac{1}{2}$.'}
          >
            <SetDiagram data={oneDieIndependentDiagram} variant="operations" theme={setDiagramTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'conditional',
        title:sectionsContent.conditional.title,
        link:'',
        content:[
          sectionsContent.conditional.content,
          `@academic[punchline:Independence belongs to a setting: a new condition can create it or destroy it.]@`,
        ]
    },
    {
        id:'problems',
        title:sectionsContent.problems.title,
        link:'',
        content:[
          sectionsContent.problems.content,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
          <DiagramFrame
            key={'feature-matrix-independence-common-mistakes-matrix'}
            id="independence-common-mistakes-matrix"
            title="Common Mistakes"
            source="/probability/independence"
            related={false}
          >
            <FeatureMatrix data={fm_mistakesTable} />
          </DiagramFrame>,
                  <div key={'unit-u_mistakes_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_mistakes_1 }} />,
          `The connections below place independence among the other core ideas.`,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
          sectionsContent.connections.content,
          <DiagramFrame
            key={'concept-map-independence-connections'}
            id="independence-connections"
            title="Connections to Other Probability Concepts"
            source="/probability/independence"
            related={false}
          >
            <ConceptMap data={cm_independencePath} variant="path" />
          </DiagramFrame>,
        ]
    },
    {
        id:'obj4',
        title:sectionsContent.obj4.title,
        link:'',
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-independence-independence-at-glance-matrix'}
            id="independence-independence-at-glance-matrix"
            title="Independence at a Glance"
            source="/probability/independence"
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
        title:`Independence FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Independence of Events</h1>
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