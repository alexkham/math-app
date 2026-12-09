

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
//     "tree diagrams probability",
//     "probability tree",
//     "conditional probability tree",
//     "sequential probability",
//     "branching probability",
//     "probability paths",
//     "Bayes tree diagram",
//     "tree diagram structure",
//     "multi-stage probability",
//     "probability nodes branches",
//     "sequential events probability",
//     "tree diagram calculation",
//     "probability tree visualization",
//     "tree diagram total probability"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What does a probability tree diagram represent?",
//       answer: "A tree diagram represents a random process that unfolds in stages. Each stage corresponds to a point where several outcomes are possible, and the process branches with each branch representing one possible result. A complete path from the start to a final node represents one full sequence of outcomes. The tree organizes an already defined situation so sequential outcomes and their relationships are explicit."
//     },
//     obj2: {
//       question: "How do you compute probabilities using tree diagrams?",
//       answer: "Each complete path through the diagram represents one possible sequence of outcomes. The probability of a sequence is obtained by following the path and multiplying the probability values along its branches. When a question involves several possible sequences, combine the corresponding path probabilities. Tree diagrams turn complex probability questions into structured path-based calculations."
//     },
//     obj3: {
//       question: "How do tree diagrams relate to conditional probability?",
//       answer: "Tree diagrams make conditional probability explicit by construction. Each branch represents the probability of an outcome given that the process has reached a certain stage. Moving along a branch means accepting the condition imposed by all previous outcomes. Conditional probability is built into how the diagram is read—probabilities are interpreted step by step, with each stage conditioning on what has happened before."
//     },
//     obj4: {
//       question: "What are common mistakes with tree diagrams?",
//       answer: "Common mistakes include: treating branch probabilities as unconditional rather than conditional, assigning probabilities to paths directly instead of branches, forgetting that branch probabilities at a node must sum to 1, double-counting outcomes by summing overlapping paths, and mixing up stages with events of interest. Another error is reading the tree in the wrong direction after information is observed—only paths consistent with observed outcomes should be considered."
//     },
//     obj5: {
//       question: "When are tree diagrams most useful in probability?",
//       answer: "Tree diagrams are most effective when a random situation unfolds in a small number of clearly ordered stages. They work well when: outcomes occur sequentially, later possibilities depend on earlier outcomes, conditional probabilities are central to the problem, and the number of branches remains manageable. They become less practical as stages or outcomes grow, where tables or formulas may be more efficient."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Tree Diagrams in Probability",
//       "description": "Learn probability tree diagrams: structure, components, computing probabilities through paths, conditional probability connection, law of total probability visualization, Bayes' theorem, common mistakes, and when to use trees.",
//       "url": "https://www.learnmathclass.com/probability/tree-diagrams",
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
//         "name": "Probability Tree Diagrams"
//       },
//       "teaches": [
//         "What tree diagrams represent: sequential random processes in stages",
//         "Components: root, branches, nodes, paths",
//         "Probability values on branches: conditional by nature",
//         "Connection to conditional probability: built into structure",
//         "Law of total probability: visual interpretation through branches",
//         "Computing probabilities: multiply along paths, add across paths",
//         "Bayes' theorem visualization: reading trees forward and backward",
//         "Tree diagrams vs other representations: emphasis on order and sequence",
//         "Common mistakes: treating probabilities as unconditional, wrong sums",
//         "When most useful: sequential outcomes, small number of stages"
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
//           "name": "Tree Diagrams",
//           "item": "https://www.learnmathclass.com/probability/tree-diagrams"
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
// - [Probability Tree](!/probability/definitions#probability_tree) — a branching diagram for sequential random processes
// - [Conditional Probability](!/probability/definitions#conditional_probability) — each branch label is a conditional probability
// - [Event](!/probability/definitions#event) — each node in the tree represents an event
// - [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — branches at each node are mutually exclusive`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`What a Tree Diagram Represents`,
//       content:`
// A tree diagram represents a random process that unfolds in stages.

// Each stage corresponds to a point where several outcomes are possible.  
// From that point, the process branches, and each branch represents one possible result of the next step.

// A complete path from the start of the tree to a final node represents one full sequence of outcomes.  
// The tree does not define randomness on its own — it **organizes** an already defined situation so that sequential outcomes and their relationships are explicit.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Components of a Tree Diagram`,
//       content:`
// A tree diagram is built from a small number of structural elements, each with a specific role.

// - **Root**  
//   The starting point of the process, before any outcomes have occurred.

// - **Branches**  
//   Lines extending from a node, each representing a possible outcome at a given stage.

// - **Nodes**  
//   Points where branches meet or split, representing intermediate states of the process.

// - **Paths**  
//   Sequences of connected branches from the root to a terminal node, representing complete outcome sequences.

// These components work together to make the order of events and the structure of sequential randomness explicit.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Probability Values on a Tree Diagram`,
//       content:`
// Probabilities in a tree diagram are assigned to the branches, not to the paths directly.

// Each branch probability represents the likelihood of an outcome **given** that the process has reached the corresponding node. In this way, branch probabilities are conditional by nature.

// The probability of a complete path is obtained by following the path from the root and combining the probabilities along its branches. This reflects how uncertainty accumulates across successive stages of the process.

// Tree diagrams therefore make it explicit how local, step-by-step probabilities combine to produce probabilities of full outcome sequences.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`Tree Diagrams and Conditional Probability`,
//       content:`
// Tree diagrams make conditional probability explicit by construction.

// Each branch represents the probability of an outcome **given** that the process has reached a certain stage. Moving along a branch means accepting the condition imposed by all previous outcomes on the path.

// Because of this, conditional probability is not an extra concept added to the diagram — it is already built into how the diagram is read. Probabilities are interpreted step by step, with each stage conditioning on what has happened before.

// This is why tree diagrams are especially useful for reasoning about sequential experiments, updating information, and situations where later outcomes depend on earlier ones.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//      obj15:{
  
//       title:`Tree Diagrams and the Law of Total Probability`,
//       content:`
// Tree diagrams provide a direct visual interpretation of the Law of Total Probability.

// Each first-level branch of a tree represents a distinct case that cannot occur together with the others. These branches form a partition of all possible outcomes at that stage of the process.

// When a later event can occur through several different branches, its overall probability is obtained by accounting for **all paths** that lead to it. Each path contributes according to the probability values along that path, and the total probability is obtained by combining these contributions.

// In this way, the law of total probability is not an abstract rule added afterward.  
// It is read directly from the structure of the tree: split the process into disjoint cases, follow the branches, and combine their contributions.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Using Tree Diagrams to Compute Probabilities`,
//       content:`
// Tree diagrams provide a clear method for computing probabilities in multi-stage situations.

// Each complete path through the diagram represents one possible sequence of outcomes. The probability of such a sequence is obtained by following the path and combining the probability values along its branches.

// When a question involves several possible sequences, the corresponding path probabilities are combined to obtain the final result. In this way, tree diagrams turn complex probability questions into structured path-based calculations.

// This approach is especially helpful when outcomes depend on earlier stages and when direct formulas are difficult to apply.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Tree Diagrams and Bayes' Theorem`,
//       content:`
// Tree diagrams provide a natural visual setting for understanding Bayes' theorem.

// A tree can be read in one direction to represent how probabilities are assigned before any information is observed. Once an outcome at a later stage is known, the same tree can be used to reason backward, focusing only on the paths consistent with the observed information.

// By restricting attention to these paths and renormalizing their probability values, the diagram shows how probabilities are updated in light of new evidence. This makes the logic of Bayes' theorem visible without relying solely on algebraic formulas.

// Tree diagrams therefore serve as an intuitive bridge between conditional probability and Bayesian updating.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Tree Diagrams vs Other Representations`,
//       content:`
// Tree diagrams are one of several ways to represent probabilistic situations.

// Compared to tables, tree diagrams emphasize **order and sequence**, making them better suited for problems where outcomes occur in stages. Compared to formulas, they highlight **structure and dependencies** rather than algebraic relationships.

// However, tree diagrams are not always the best choice. As the number of stages or possible outcomes grows, diagrams can become large and difficult to read. In such cases, tabular or formula-based methods may be more efficient.

// Tree diagrams are most effective when the process is sequential and the number of stages is small enough to be visualized clearly.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Common Mistakes and Misinterpretations`,
//       content:`
// Tree diagrams are simple in structure, but they are often used incorrectly.

// Typical mistakes include:
// • treating branch probabilities as unconditional rather than conditional
// • assigning probabilities to paths directly instead of to branches
// • forgetting that branch probabilities at a node must sum to 1
// • double-counting outcomes by summing overlapping paths
// • mixing up stages of the process with events of interest

// Another common error is reading the tree in the wrong direction after information is observed. Once an outcome at a later stage is known, only the paths consistent with that outcome should be considered.

// Being careful about what each branch represents, and what information is being conditioned on at each stage, prevents most misunderstandings.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`When Tree Diagrams Are Most Useful`,
//       content:`
// Tree diagrams are most effective when a random situation unfolds in a small number of clearly ordered stages.

// They work especially well when:
// • outcomes occur sequentially rather than all at once
// • later possibilities depend on earlier outcomes
// • conditional probabilities are central to the problem
// • the number of branches remains manageable

// In contrast, tree diagrams become less practical as the number of stages or possible outcomes grows. In such cases, the visual structure can become cluttered, and alternative representations such as tables or formulas may be more efficient.

// Tree diagrams are therefore best viewed as a tool for **structured reasoning**, not a universal solution for all probability problems.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:`Interactive Tools`,
//       content:`
// • Probability Tree Visualizer  
// • Conditional Probability Explorer  
// • Bayes Tree Simulator
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:`Summary`,
//       content:`
// Tree diagrams provide a clear way to organize probability problems that unfold in stages.

// They represent sequential randomness through branches and paths, making conditional relationships explicit and traceable. By following paths through the diagram, probabilities of complex outcomes can be computed in a structured and transparent way.

// Tree diagrams connect naturally to conditional probability, the law of total probability, and Bayes' theorem, serving as a visual bridge between models, rules, and calculations.
// `,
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


   
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "When Probability Branches",
//     content: `
// Not all random situations happen in a single step.  
// In many problems, uncertainty unfolds sequentially, with each outcome opening the door to new possibilities.

// Tree diagrams provide a visual way to represent this kind of staged randomness.  
// They arrange possible outcomes as branches, making it clear how one step leads to the next and how complete outcomes are formed along paths.

// By laying out possibilities step by step, tree diagrams turn conditional probability into something visible.  
// They help track how probabilities change as information accumulates and make complex multi-stage situations easier to reason about.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Tree Diagrams: Visualizing Sequential Probability | Learn Math Class",
//         description: "Learn probability tree diagrams: structure, components, computing probabilities through paths, conditional probability connection, law of total probability visualization, Bayes' theorem, common mistakes, and when to use trees.",
//         keywords: keyWords.join(", "),
//         url: "/probability/tree-diagrams",
//         name: "Tree Diagrams in Probability"
//       }
//     }
//   }
// }

// export default function TreeDiagramsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//      {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[
//           sectionsContent.obj15.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Tree Diagrams</h1>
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



// tables-optimized: v4 | 2026-05-22 | 3 tables (obj7 comparison, obj8 aggregation, obj11 summary capstone)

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
import conditionalTreeDiagrams from '@/app/components/probability/conditional-probability-demo/conditionalTreeDiagrams'
import totalProbabilityDiagrams from '@/app/components/probability/total-probability/totalProbabilityDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Tree diagrams lay out a multi-stage experiment branch by branch. The page covers the parts of a tree and the probabilities on its branches, multiplying along paths and adding across them, conditional probability, total probability and Bayes' theorem on a tree, and when a tree beats other representations.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="36" r="2.4" fill="#042C53"/><line x1="10" y1="36" x2="36" y2="18" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><circle cx="36" cy="18" r="2.2" fill="#185FA5"/><text x="20" y="16" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">0.6</text><line x1="36" y1="18" x2="64" y2="10" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="64" cy="10" r="2" fill="#854F0B"/><line x1="36" y1="18" x2="64" y2="26" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="64" cy="26" r="2" fill="#27500A"/><line x1="10" y1="36" x2="36" y2="54" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><circle cx="36" cy="54" r="2.2" fill="#185FA5"/><text x="20" y="62" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">0.4</text><line x1="36" y1="54" x2="64" y2="46" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="64" cy="46" r="2" fill="#854F0B"/><line x1="36" y1="54" x2="64" y2="62" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="64" cy="62" r="2" fill="#27500A"/><text x="40" y="74" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">multiply along branches</text></svg>`,
}

// MistakeFix (ledger) 2026-11-18: replaces the table obj8Table (Mistake / What is actually correct); rows and wording taken from the table.
const conceptMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: "Mistake", instead: "What is actually correct" },
  mistakes: [
    { id: "tree-diagram-common-mistakes-1", wrong: "Treating branch probabilities as unconditional", truth: "Each branch label is conditional, given the path that reaches it." },
    { id: "tree-diagram-common-mistakes-2", wrong: "Assigning probabilities to paths directly", truth: "Probabilities live on branches; a path's probability is the product of its branch values." },
    { id: "tree-diagram-common-mistakes-3", wrong: "Forgetting branches at a node sum to 1", truth: "The outcomes leaving any single node form a partition and must sum to $1$." },
    { id: "tree-diagram-common-mistakes-4", wrong: "Double-counting overlapping paths", truth: "Distinct paths are mutually exclusive; sum their probabilities without overlap." },
    { id: "tree-diagram-common-mistakes-5", wrong: "Mixing up stages with events of interest", truth: "A stage is structural (where the tree splits); an event is the question being asked about outcomes." },
    { id: "tree-diagram-common-mistakes-6", wrong: "Reading the tree forward after observation", truth: "Once a later outcome is observed, restrict to the paths consistent with it and renormalize." },
  ],
}
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

const sw_treeComponents = {
  center: { name: 'Tree diagram', sub: 'its structural elements' },
  quadrants: [
    { title: 'Root', items: [ 'The starting point of the process, before any outcomes have occurred.' ] },
    { title: 'Branches', items: [ 'Lines extending from a node.', 'Each represents a possible outcome at a given stage.' ] },
    { title: 'Nodes', items: [ 'Points where branches meet or split.', 'They represent intermediate states of the process.' ] },
    { title: 'Paths', items: [ 'Sequences of connected branches from the root to a terminal node.', 'They represent complete outcome sequences.' ] }
  ],
  note: { label: 'Paths can differ in length', text: 'In a best-of-seven series some paths end after four games and others run to the seventh. Each leaf is still a complete outcome sequence.' }
};


// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Tree Diagrams vs Other Representations"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Tree diagrams","type":"text"},{"id":"c2","name":"Tables","type":"text"},{"id":"c3","name":"Formulas","type":"text"}],"items":[{"id":"r1","name":"Emphasis","values":{"c1":"order and sequence","c2":"parallel outcomes and joint counts","c3":"algebraic relationships"}},{"id":"r2","name":"Strength","values":{"c1":"makes conditional reasoning explicit","c2":"compact view of joint distributions","c3":"works at any scale, including abstract problems"}},{"id":"r3","name":"Best for","values":{"c1":"sequential processes, few stages, dependencies between stages","c2":"counting outcomes, joint events, two-variable summaries","c3":"large problems, abstract reasoning, general rules"}},{"id":"r4","name":"Limitation","values":{"c1":"clutters with many stages or outcomes","c2":"hides order; obscures conditional structure","c3":"less visual; harder to spot structure at a glance"}}]};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'

// PropertySheet (sheet) 2026-11-19: replaces the table summaryTable (tree diagrams at a glance: concept, how the tree represents it); the seven rows and their wording come from the table, sorted into two groups.
const treeSummarySheet = {
  verdicts: {
    multiply: { label: 'Multiply along a path', color: '#2563EB', bg: '#dbeafe', mark: 'none' },
    add: { label: 'Add across paths', color: '#06357A', bg: '#e8eefc', mark: 'none' },
    read: { label: 'Read the label', color: '#06357A', bg: '#e8eefc', mark: 'none' },
    backward: { label: 'Read backward', color: '#B45309', bg: '#fef3c7', mark: 'none' },
    good: { label: 'Good fit', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
    poor: { label: 'Poor fit', color: '#475569', bg: '#f1f5f9', mark: 'cross' },
  },
  options: { legend: false, verdictFilter: false },
  groups: [
    { name: 'How the tree represents each concept', properties: [
      { id: 'joint', name: 'Joint probability of a sequence', verdict: 'multiply', statement: 'multiply the branch probabilities along the path from root to terminal node' },
      { id: 'marginal', name: 'Marginal probability of a later event', verdict: 'add', statement: 'sum the path probabilities over every path that ends in that event' },
      { id: 'conditional', name: 'Conditional probability', verdict: 'read', statement: 'each branch label is itself a conditional probability, given everything that came before' },
      { id: 'total', name: 'Law of total probability', verdict: 'add', statement: 'sum contributions across the disjoint first-level branches that partition the process' },
      { id: 'bayes', name: "Bayes' theorem", verdict: 'backward', statement: 'read backward: keep only the paths consistent with the observation and renormalize their probabilities' },
    ] },
    { name: 'When to use a tree', properties: [
      { id: 'best', name: 'Best for', verdict: 'good', statement: 'sequential outcomes, few stages, dependencies between stages, central conditional probability' },
      { id: 'less', name: 'Less suitable when', verdict: 'poor', statement: 'many stages, many outcomes per stage, parallel events without natural order' },
    ] },
  ],
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite", here: "#5" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Find the probability of A and B for dependent events", href: "/probability/methods/multiplication-rule-dependent", desc: "Multiply the first probability by the second one, worked out after the first has happened.", level: "composite" },
      { skill: "Use the law of total probability", href: "/probability/methods/total-probability", desc: "Split into cases, find the chance of the event in each case, weight by the case and add.", level: "composite" },
      { skill: "Use Bayes' theorem", href: "/probability/methods/bayes-theorem", desc: "Reverse a conditional probability: from P(evidence given cause) to P(cause given evidence).", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/tree-diagrams')

  const keyWords = [
    "tree diagrams probability",
    "probability tree",
    "conditional probability tree",
    "sequential probability",
    "branching probability",
    "probability paths",
    "Bayes tree diagram",
    "tree diagram structure",
    "multi-stage probability",
    "probability nodes branches",
    "sequential events probability",
    "tree diagram calculation",
    "probability tree visualization",
    "tree diagram total probability"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj7 — comparison: trees vs tables vs formulas across 4 attributes
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Tree diagrams</th>
      <th style="${tableHeaders.comparison}">Tables</th>
      <th style="${tableHeaders.comparison}">Formulas</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Emphasis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">order and sequence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parallel outcomes and joint counts</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">algebraic relationships</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Strength</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">makes conditional reasoning explicit</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compact view of joint distributions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">works at any scale, including abstract problems</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best for</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sequential processes, few stages, dependencies between stages</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">counting outcomes, joint events, two-variable summaries</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">large problems, abstract reasoning, general rules</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Limitation</td>
      <td style="padding: 12px 15px; color: #34495e;">clutters with many stages or outcomes</td>
      <td style="padding: 12px 15px; color: #34495e;">hides order; obscures conditional structure</td>
      <td style="padding: 12px 15px; color: #34495e;">less visual; harder to spot structure at a glance</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: 6 common mistakes × what's actually correct
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">What is actually correct</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Treating branch probabilities as unconditional</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each branch label is conditional, given the path that reaches it</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assigning probabilities to paths directly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">probabilities live on branches; a path&apos;s probability is the product of its branch values</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting branches at a node sum to 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the outcomes leaving any single node form a partition and must sum to 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Double-counting overlapping paths</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct paths are mutually exclusive; sum their probabilities without overlap</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mixing up stages with events of interest</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a stage is structural (where the tree splits); an event is the question being asked about outcomes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reading the tree forward after observation</td>
      <td style="padding: 12px 15px; color: #34495e;">once a later outcome is observed, restrict to the paths consistent with it and renormalize</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: 7 concepts × how the tree represents each
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">How the tree represents it</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Joint probability of a sequence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply the branch probabilities along the path from root to terminal node</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Marginal probability of a later event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum the path probabilities over every path that ends in that event</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conditional probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each branch label is itself a conditional probability, given everything that came before</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Law of total probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum contributions across the disjoint first-level branches that partition the process</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bayes&apos; theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">read backward &mdash; keep only the paths consistent with the observation and renormalize their probabilities</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best for</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sequential outcomes, few stages, dependencies between stages, central conditional probability</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Less suitable when</td>
      <td style="padding: 12px 15px; color: #34495e;">many stages, many outcomes per stage, parallel events without natural order</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — what a tree
  // represents, computing with one, conditional probability, common
  // mistakes, when they are useful. Replaced with the multiply/add
  // justification deferred here from the total-probability page, plus three
  // of the mistake bullets, which the page lists without unpacking.
  // FAQ pass 2026-10-31: kept all four. Added paths of unequal length (the
  // best-of-seven fact box under Components) and ordered paths (the poker
  // fact box under Tree Diagrams vs Other Representations); no heading asks
  // either.
  const faqQuestions = {
    obj1: {
      question: "Why do you multiply along a path but add across paths?",
      answer: "Two different rules are at work. Multiplying along a path applies the chain rule: each branch is conditional on everything before it, so the product gives the joint probability of that whole sequence. Adding across paths applies the [law of total probability](!/probability/total-probability): distinct complete paths are disjoint outcomes, so their probabilities simply sum.",
      sectionId: "5"
    },
    obj2: {
      question: "Are the numbers on a tree's branches conditional probabilities?",
      answer: "Yes, from the second stage onward. A branch at stage two carries the probability of that outcome given everything upstream of it, not its standalone probability. Only the first stage's branches are unconditional. Reading later branches as plain probabilities is the most common tree error, and it quietly breaks every path product that follows.",
      sectionId: "3"
    },
    obj3: {
      question: "Should the branches at a node add up to 1?",
      answer: "Yes — every set of branches leaving a single node must sum to 1, because they enumerate all the ways that stage can turn out given how you got there. It is the fastest check on a tree you have just drawn. This applies node by node; the complete path probabilities also sum to 1, but that is a separate check.",
      sectionId: "8"
    },
    obj4: {
      question: "How do you read a tree diagram after you learn the outcome?",
      answer: "Keep only the paths consistent with what you observed, then compare them against each other. The branch probabilities were written for the forward direction, so you cannot read an answer straight off a branch; you divide the matching path's probability by the total of all surviving paths. That division is Bayes' theorem, done on the diagram.",
      sectionId: "6"
    },
    obj5: {
      question: "Does every path in a tree diagram have to be the same length?",
      answer: "No. A path can stop as soon as the result is settled while other branches keep splitting. In a best-of-seven series a path ends when one side reaches 4 wins, so the tree has 70 leaves rather than $2^7 = 128$, sitting after game 4, 5, 6 or 7. Each leaf is still one complete outcome; with evenly matched sides, the series ends in game 6 or in game 7 with the same probability, $\\frac{5}{16}$.",
      sectionId: "2"
    },
    obj6: {
      question: "Does a tree diagram count ordered or unordered outcomes?",
      answer: "Ordered. Each stage is one step of the process, so a path records the order in which things happened, and different orders are different paths. Dealing 5 cards one at a time gives $52 \\cdot 51 \\cdot 50 \\cdot 49 \\cdot 48 = 311{,}875{,}200$ paths, yet there are only $2{,}598{,}960$ different hands: each hand sits on $5! = 120$ paths. An unordered event, such as one red ball and one blue, adds every path that leads to it.",
      sectionId: "7"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Tree Diagrams in Probability",
      "description": "Learn probability tree diagrams: structure, components, computing probabilities through paths, conditional probability connection, law of total probability visualization, Bayes' theorem, common mistakes, and when to use trees.",
      "url": "https://www.learnmathclass.com/probability/tree-diagrams",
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
        "name": "Probability Tree Diagrams"
      },
      "teaches": [
        "What tree diagrams represent: sequential random processes in stages",
        "Components: root, branches, nodes, paths",
        "Probability values on branches: conditional by nature",
        "Connection to conditional probability: built into structure",
        "Law of total probability: visual interpretation through branches",
        "Computing probabilities: multiply along paths, add across paths",
        "Bayes' theorem visualization: reading trees forward and backward",
        "Tree diagrams vs other representations: emphasis on order and sequence",
        "Common mistakes: treating probabilities as unconditional, wrong sums",
        "When most useful: sequential outcomes, small number of stages"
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
          "name": "Tree Diagrams",
          "item": "https://www.learnmathclass.com/probability/tree-diagrams"
        }
      ]
    }
  }

  // Concept introduction (section 1) — template A, definition last. Running
  // instance: the conditional-probability tree tool's defaults, P(A) = 0.6,
  // P(B|A) = 0.7, P(B|Aᶜ) = 0.3 (state unhighlighted). Old obj1 text (three
  // paragraphs, no widgets) is kept in sectionsContent.obj1, unused, and reused
  // verbatim.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciStagesTable = ciTableOpen(['stage', 'possible results', 'probabilities']) +
    ciRow(['1: does A happen?', 'A, or not A', '0.6 and 0.4']) +
    ciRow(['2, after A: does B happen?', 'B, or not B', '0.7 and 0.3'], { shade: true }) +
    ciRow(['2, after not A: does B happen?', 'B, or not B', '0.3 and 0.7'], { last: true }) +
    '</tbody></table>'
  const ciPathsTable = ciTableOpen(['path', 'multiply along it', 'probability']) +
    ciRow(['A, then B', '0.6 × 0.7', '0.42']) +
    ciRow(['A, then not B', '0.6 × 0.3', '0.18'], { shade: true }) +
    ciRow(['not A, then B', '0.4 × 0.3', '0.12']) +
    ciRow(['not A, then not B', '0.4 × 0.7', '0.28'], { shade: true }) +
    ciRow(['all four paths', '', '1.00'], { last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Probability Tree](!/probability/definitions#probability_tree) — a branching diagram for sequential random processes
- [Conditional Probability](!/probability/definitions#conditional_probability) — each branch label is a conditional probability
- [Event](!/probability/definitions#event) — each node in the tree represents an event
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — branches at each node are mutually exclusive`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`What a Tree Diagram Represents`,
      content:`
A tree diagram represents a random process that unfolds in stages.

Each stage corresponds to a point where several outcomes are possible.  
From that point, the process branches, and each branch represents one possible result of the next step.

A complete path from the start of the tree to a final node represents one full sequence of outcomes.  
The tree does not define randomness on its own — it **organizes** an already defined situation so that sequential outcomes and their relationships are explicit.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Components of a Tree Diagram`,
      content:`
A tree diagram is built from a small number of structural elements, each with a specific role.

- **Root**  
  The starting point of the process, before any outcomes have occurred.

- **Branches**  
  Lines extending from a node, each representing a possible outcome at a given stage.

- **Nodes**  
  Points where branches meet or split, representing intermediate states of the process.

- **Paths**  
  Sequences of connected branches from the root to a terminal node, representing complete outcome sequences.

These components work together to make the order of events and the structure of sequential randomness explicit.


Not every path has to reach the same depth. When a process stops as soon as its result is settled, a node can be terminal at an early stage while other branches keep splitting. A match played as a best-of-seven series is a typical case: some paths end after four games, others run to the seventh. The leaves of such a tree sit at different stages, and each one is still a complete outcome sequence.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Probability Values on a Tree Diagram`,
      content:`
Probabilities in a tree diagram are assigned to the branches, not to the paths directly.

Each branch probability represents the likelihood of an outcome **given** that the process has reached the corresponding node. In this way, branch probabilities are conditional by nature.

The probability of a complete path is obtained by following the path from the root and combining the probabilities along its branches. This reflects how uncertainty accumulates across successive stages of the process.

@academic[pitfall,aside:true,width:35%:Adding along a path
Adding the branch values on a path, for two draws without replacement from 3 red and 2 blue balls, gives $P(R_1 \\cap R_2) = \\frac{3}{5} + \\frac{2}{4} = \\frac{11}{10}$, more than 1. Along a path the values multiply: $\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}$.
[Read more](!#pitfall-adding-along-a-path)]@

Tree diagrams therefore make it explicit how local, step-by-step probabilities combine to produce probabilities of full outcome sequences.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`Tree Diagrams and Conditional Probability`,
      content:`
Tree diagrams make conditional probability explicit by construction.

Each branch represents the probability of an outcome **given** that the process has reached a certain stage. Moving along a branch means accepting the condition imposed by all previous outcomes on the path.

@academic[pitfall,aside:true,width:35%:Treating later branches as unconditional
Copying $P(R_1) = \\frac{3}{5}$ onto the second-draw branch, for draws without replacement from 3 red and 2 blue balls, gives $P(R_1 \\cap R_2) = \\frac{3}{5} \\cdot \\frac{3}{5} = \\frac{9}{25}$. Once a red is gone the branch is $P(R_2 \\mid R_1) = \\frac{2}{4}$, so the path is $\\frac{3}{10}$.
[Read more](!#8)]@

Because of this, conditional probability is not an extra concept added to the diagram — it is already built into how the diagram is read. Probabilities are interpreted step by step, with each stage conditioning on what has happened before.

This is why tree diagrams are especially useful for reasoning about sequential experiments, updating information, and situations where later outcomes depend on earlier ones.
`,
      before:``,
      after:``,
      link:'',
  
    },
     obj15:{
  
      title:`Tree Diagrams and the Law of Total Probability`,
      content:`
Tree diagrams provide a direct visual interpretation of the Law of Total Probability.

Each first-level branch of a tree represents a distinct case that cannot occur together with the others. These branches form a partition of all possible outcomes at that stage of the process.

`,
  contentAfterRule1: `

In this way, the law of total probability is not an abstract rule added afterward.
It is read directly from the structure of the tree: split the process into disjoint cases, follow the branches, and combine their contributions — the multiply-along-a-path, add-across-paths reading that [total probability notation](!/probability/total-probability#notation) writes as marks.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Using Tree Diagrams to Compute Probabilities`,
      content:`
Tree diagrams provide a clear method for computing probabilities in multi-stage situations.

Each complete path through the diagram represents one possible sequence of outcomes. The probability of such a sequence is obtained by following the path and combining the probability values along its branches.

@academic[pitfall,aside:true,width:35%:Counting only one order
Taking only the path red then blue for one ball of each colour, drawn from 3 red and 2 blue, gives $\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}$. Blue then red is a second path, so the probability is $\\frac{3}{10} + \\frac{2}{5} \\cdot \\frac{3}{4} = \\frac{3}{5}$.
[Read more](!#pitfall-counting-only-one-order)]@

When a question involves several possible sequences, the corresponding path probabilities are combined to obtain the final result. In this way, tree diagrams turn complex probability questions into structured path-based calculations.

This approach is especially helpful when outcomes depend on earlier stages and when direct formulas are difficult to apply.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:`Tree Diagrams and Bayes' Theorem`,
      content:`
Tree diagrams provide a natural visual setting for understanding Bayes' theorem.

A tree can be read in one direction to represent how probabilities are assigned before any information is observed. Once an outcome at a later stage is known, the same tree can be used to reason backward, focusing only on the paths consistent with the observed information.

@academic[pitfall,aside:true,width:35%:Reading the branch in the wrong direction
Answering $P(R_1 \\mid B_2)$, first ball red given second blue, with the branch $P(B_2 \\mid R_1) = \\frac{2}{4}$ gives $\\frac{1}{2}$ (3 red, 2 blue, no replacement). The paths ending in blue carry $\\frac{3}{10}$ and $\\frac{1}{10}$, so $P(R_1 \\mid B_2) = \\frac{3}{10} \\div \\frac{4}{10} = \\frac{3}{4}$.
[Read more](!#8)]@

By restricting attention to these paths and renormalizing their probability values, the diagram shows how probabilities are updated in light of new evidence. This makes the logic of Bayes' theorem visible without relying solely on algebraic formulas.

Tree diagrams therefore serve as an intuitive bridge between conditional probability and Bayesian updating.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Tree Diagrams vs Other Representations`,
      content:`
Tree diagrams are one of several ways to represent probabilistic situations.


Compared to tables, tree diagrams emphasize **order and sequence**, making them better suited for problems where outcomes occur in stages. Compared to formulas, they highlight **structure and dependencies** rather than algebraic relationships.

However, tree diagrams are not always the best choice. As the number of stages or possible outcomes grows, diagrams can become large and difficult to read. In such cases, tabular or formula-based methods may be more efficient.

Tree diagrams are most effective when the process is sequential and the number of stages is small enough to be visualized clearly.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Common Mistakes and Misinterpretations`,
      content:`Tree diagrams are simple in structure, but they are often used incorrectly.

Typical mistakes include:
• treating branch probabilities as unconditional rather than conditional
• assigning probabilities to paths directly instead of to branches
• forgetting that branch probabilities at a node must sum to 1
• double-counting outcomes by summing overlapping paths
• mixing up stages of the process with events of interest

Another common error is reading the tree in the wrong direction after information is observed. Once an outcome at a later stage is known, only the paths consistent with that outcome should be considered.

Being careful about what each branch represents, and what information is being conditioned on at each stage, prevents most misunderstandings.`,
      before:``,
      after: `Both slips misread the tree. Branch values along a path multiply, because each later branch is a fraction of what came before, and an event reached by more than one path adds the probabilities of all of them. Checking that a path is never more likely than any branch on it, and listing every matching leaf, catches both.`,
      link:'',
  
    },
    obj9:{
      title:`When Tree Diagrams Are Most Useful`,
      content:`
Tree diagrams are most effective when a random situation unfolds in a small number of clearly ordered stages.

They work especially well when:
• outcomes occur sequentially rather than all at once
• later possibilities depend on earlier outcomes
• conditional probabilities are central to the problem
• the number of branches remains manageable

In contrast, tree diagrams become less practical as the number of stages or possible outcomes grows. In such cases, the visual structure can become cluttered, and alternative representations such as tables or formulas may be more efficient.

Tree diagrams are therefore best viewed as a tool for **structured reasoning**, not a universal solution for all probability problems.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:`Interactive Tools`,
      content:`
• Probability Tree Visualizer  
• Conditional Probability Explorer  
• Bayes Tree Simulator
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:`Summary`,
      content:`
Tree diagrams provide a clear way to organize probability problems that unfold in stages.

They represent sequential randomness through branches and paths, making conditional relationships explicit and traceable. By following paths through the diagram, probabilities of complex outcomes can be computed in a structured and transparent way.

Tree diagrams connect naturally to conditional probability, the law of total probability, and Bayes' theorem, serving as a visual bridge between models, rules, and calculations.
`,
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


   
  
  }


  const introContent = {
    id: "intro",
    title: "When Probability Branches",
    content: `
Not all random situations happen in a single step.  
In many problems, uncertainty unfolds sequentially, with each outcome opening the door to new possibilities.

Tree diagrams provide a visual way to represent this kind of staged randomness.  
They arrange possible outcomes as branches, making it clear how one step leads to the next and how complete outcomes are formed along paths.

By laying out possibilities step by step, tree diagrams turn conditional probability into something visible.  
They help track how probabilities change as information accumulates and make complex multi-stage situations easier to reason about.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    tree: conditionalTreeDiagrams.unhighlighted,
    stagesTable: ciStagesTable,
    pathsTable: ciPathsTable,
  };

  const demoUnits = {
    u_4_0: demoUnitFrame({
      svg: conditionalTreeDiagrams.subtreeGivenA,
      caption: 'The subtree below A: branch weights are conditional probabilities',
      text: 'Every branch beyond the root carries a conditional probability: the two branches below A are P(B given A) and its complement, and they add to 1 because they exhaust what can happen once A has occurred. The tree builds conditioning into its structure. Change P(B given A) and watch only the subtree respond on the',
      href: '/probability/visual-tools/conditional-probability/tree-diagram',
      linkText: 'conditional probability tree diagram',
    }),
    u_15_1: demoUnitFrame({
      svg: totalProbabilityDiagrams.outcome,
      caption: 'One outcome highlighted across every branch',
      text: 'The first-level branches are the disjoint cases of the law of total probability, and the highlighted outcome appears once in each; its overall probability is the sum of the path products leading to it. The tree makes the partition and the sum visible at once. Highlight an outcome and add its paths on the',
      href: '/probability/visual-tools/total-probability',
      linkText: 'law of total probability visualizer',
    }),
    u_5_2: demoUnitFrame({
      svg: conditionalTreeDiagrams.leafPath,
      caption: 'One complete path: multiply along the branches',
      text: 'A complete path is one sequence of outcomes, and its probability is the product of the branch weights along it, here P(A) times P(B given A). Adding the products of several paths gives the probability of any event made of those sequences. Follow other paths and multiply on the',
      href: '/probability/visual-tools/conditional-probability/tree-diagram',
      linkText: 'conditional probability tree diagram',
    }),
  };

  // MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-along-a-path', name: `Adding along a path`, errorAt: 0,
        what: `The probability of a complete path is found by adding the branch values on it instead of multiplying them. Each later branch is a fraction of what is left after the earlier ones, and adding ignores that.`,
        wrong: [`Two balls are drawn without replacement from a bag of 3 red and 2 blue; the path is red, then red.`, `$$P(R_1 \\cap R_2) = \\frac{3}{5} + \\frac{2}{4} = \\frac{11}{10}$$`],
        right: [`The branch values along the path multiply.`, `$$P(R_1 \\cap R_2) = P(R_1) \\cdot P(R_2 \\mid R_1)$$
$$= \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$$`],
        why: `A tree uses two operations, multiplying along a path and adding across paths, and the two are easily swapped.`,
        check: `A path probability is never larger than any branch value on it, since each step keeps only a fraction of what came before; $\\frac{11}{10}$ is not even a probability. The four paths of this tree must also add to $1$: $\\frac{3}{10} + \\frac{3}{10} + \\frac{3}{10} + \\frac{1}{10} = 1$.` },
      { id: 'counting-only-one-order', name: `Counting only one order`, errorAt: 0,
        what: `An event that can happen in more than one order is given the probability of a single path. "One red and one blue" is reached by red then blue and by blue then red, which are two different paths of the tree.`,
        wrong: [`From the same bag of 3 red and 2 blue, two draws without replacement,
$$P(\\text{one of each}) = P(R_1 \\cap B_2)$$
$$= \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}$$`],
        right: [`Both paths are added.`, `$$P(\\text{one of each}) = \\frac{3}{5} \\cdot \\frac{2}{4} + \\frac{2}{5} \\cdot \\frac{3}{4}$$
$$= \\frac{3}{10} + \\frac{3}{10} = \\frac{3}{5}$$`],
        why: `The question names colours, not an order, so only one path comes to mind; the tree records the draws in order and keeps the two orders apart.`,
        check: `List every leaf that matches the event before computing. The three events "both red", "both blue" and "one of each" must add to $1$: $\\frac{3}{10} + \\frac{1}{10} + \\frac{3}{5} = 1$.` },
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
      obj7Table,
      obj8Table,
      summaryTable,
      seoData: {
        title: "Tree Diagrams: Visualizing Sequential Probability | Learn Math Class",
        description: "Learn probability tree diagrams: structure, components, computing probabilities through paths, conditional probability connection, law of total probability visualization, Bayes' theorem, common mistakes, and when to use trees.",
        keywords: keyWords.join(", "),
        url: "/probability/tree-diagrams",
        name: "Tree Diagrams in Probability"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function TreeDiagramsPage({ pageTheorems,  pitfallData,
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  obj7Table,
  obj8Table,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Some random processes happen in stages, and the later stages depend on the earlier ones.`,
        content: [
          `A tree diagram represents a random process that unfolds in stages.`,
          `Say event $A$ happens with probability $0.6$. Whether $B$ then happens depends on how the first stage went: probability $0.7$ after $A$, but only $0.3$ when $A$ did not happen. A flat list of outcomes would lose that dependence.`,
          ciTable('stagesTable'),
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Drawing each stage as a fork, and multiplying along each route, gives every full outcome.`,
        content: [
          `Start with a fork for stage one, $A$ or not $A$. From each end, fork again for stage two with that stage's own probabilities. Each route from the start to an end is one complete outcome, and its probability is the product of the numbers along it.`,
          ciTable('pathsTable'),
          `$B$ happens on two of the paths, so $P(B) = 0.42 + 0.12 = 0.54$ — read straight off the routes.`,
        ],
        visual: ciSvg('tree'),
        caption: `The same process as a tree: one fork for $A$, then a fork for $B$ under each branch, with each end labelled by its path probability. The same state is on the [conditional probability tree](!/probability/visual-tools/conditional-probability/tree-diagram).`,
      },
      {
        id: 'forcing',
        lead: `Nothing in those numbers was chosen: each route's probability was forced by the branches it follows.`,
        content: [
          `Each stage corresponds to a point where several outcomes are possible.  
From that point, the process branches, and each branch represents one possible result of the next step.`,
          `The second-stage numbers are conditional — $0.7$ is the chance of $B$ given that $A$ already happened — so multiplying them along a route is exactly the multiplication rule. And because each fork's numbers add to $1$, the four routes together add to $1$ as well.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [tree diagram](!/probability/definitions#probability_tree) is a picture of a random process in stages: each fork shows the possible results of one stage, each branch carries the probability of its result given the path so far, and each route from the start to an end is one complete outcome.`,
        footer: `Here: two stages, four routes, probabilities $0.42$, $0.18$, $0.12$ and $0.28$.`,
      },
      {
        id: 'kind',
        lead: `A tree diagram is a way of organizing a probability problem, not a new rule.`,
        content: `A complete path from the start of the tree to a final node represents one full sequence of outcomes.  
The tree does not define randomness on its own — it **organizes** an already defined situation so that sequential outcomes and their relationships are explicit.`,
      },
      {
        id: 'caveat',
        lead: `Forking and multiplying generalize; two things grow or go wrong as trees get bigger.`,
        content: `What generalizes: any number of stages and any number of results per stage. What was particular: two stages with two results each, so only four routes. Each extra stage multiplies the number of routes, so trees for long processes get large quickly. And every branch after the first carries a conditional probability; copying a first-stage number onto a later branch, as if the stages were independent, is the commonest error — the [common mistakes](!/probability/tree-diagrams#8) section shows it.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the parts of a tree, how probability values are placed on it, its link to conditional probability and to the law of total probability, how to read paths, and the common mistakes.`,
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
          <DiagramFrame
            key={'four-sides-tree-diagram-components'}
            id="tree-diagram-components"
            title="Components of a Tree Diagram"
            source="/probability/tree-diagrams"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_treeComponents} />
          </DiagramFrame>,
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
                  <div key={'unit-u_4_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_4_0 }} />,
          `The same structure carries the law of total probability.`,
        ]
    },
     {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <Theorem key={'thm-total-probability'} id="total-probability" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj15.contentAfterRule1,
                  <div key={'unit-u_15_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_15_1 }} />,
          `Computing with paths is the subject of the next section.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-u_5_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_5_2 }} />,
          `Bayes theorem reads the same tree backwards.`,
          `@academic[punchline:Multiply along a path for one sequence, add across paths for an event: every tree calculation is these two moves.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a probability problem with a tree diagram](!/probability/methods/tree-diagrams) →@`,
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
          <DiagramFrame
            key={'feature-matrix-tree-diagrams-tree-diagrams-vs-matrix'}
            id="tree-diagrams-tree-diagrams-vs-matrix"
            title="Tree Diagrams vs Other Representations"
            source="/probability/tree-diagrams"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'mistake-fix-tree-diagram-common-mistakes'}
            id="tree-diagram-common-mistakes"
            title="Common Mistakes with Tree Diagrams"
            source="/probability/tree-diagrams"
            related={false}
          >
            <MistakeFix data={conceptMistakesLedger} variant="ledger" />
          </DiagramFrame>,
          `The list above names the mistakes in words. The frame below works two of them through with numbers.`,
          <DiagramFrame
            key={'obj8-mistakes'}
            id="tree-diagram-pitfalls"
            title="Common pitfalls with tree diagrams"
            source="/probability/tree-diagrams"
            after={sectionsContent.obj8.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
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
          <DiagramFrame
            key={'property-sheet-tree-summary'}
            id="tree-diagrams-summary"
            title="Tree Diagrams at a Glance"
            source="/probability/tree-diagrams"
            related={false}
          >
            <PropertySheet data={treeSummarySheet} variant="sheet" />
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
    // Sections 12-14 are blank placeholders (empty title and content) and
    // rendered as empty headings before the FAQ; hidden 2026-11-01.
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
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Tree Diagrams FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Tree Diagrams</h1>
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