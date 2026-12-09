



// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import Image from 'next/image'
// import { probabilityConceptsData } from '@/app/api/db/diagrams/probability/concepts'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'probability axioms',
//     'Kolmogorov axioms',
//     'three axioms of probability',
//     'axiomatic probability',
//     'non-negativity axiom',
//     'normalization axiom',
//     'additivity axiom',
//     'probability theory foundations',
//     'mathematical probability',
//     'probability space',
//     'sample space',
//     'probability measure',
//     'foundation of probability theory',
//     'axioms explained'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What are the three axioms of probability?",
//       answer: "The three probability axioms are: (1) Non-negativity - probabilities cannot be negative, (2) Normalization - the probability of the entire sample space equals one, and (3) Additivity - for disjoint events, the probability of their union equals the sum of their individual probabilities."
//     },
//     obj2: {
//       question: "Why does probability need axioms?",
//       answer: "Axioms provide the foundational rules that make probability theory mathematically consistent. Like axioms in geometry or algebra, they are starting assumptions accepted without proof, from which all other probability rules, theorems, and formulas can be derived through logical reasoning."
//     },
//     obj3: {
//       question: "What does the normalization axiom mean?",
//       answer: "The normalization axiom states that the probability of the entire sample space equals one. This anchors the probability scale by establishing that absolute certainty corresponds to probability one, and all other probabilities are measured relative to this fixed reference point."
//     },
//     obj4: {
//       question: "Do the axioms assume events are equally likely?",
//       answer: "No. The probability axioms do not assume equal likelihood, independence, or any specific probability values. They only enforce consistency constraints. Assumptions about fairness, symmetry, or uniform probability are modeling choices made separately from the axioms."
//     },
//     obj5: {
//       question: "How do all probability rules derive from these axioms?",
//       answer: "Every probability formula and theorem can be derived through logical deduction from the three axioms. Conditional probability, Bayes' theorem, the law of total probability, and rules for random variables all emerge by applying these foundational constraints to specific event constructions."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Probability Axioms",
//       "description": "Explore the three fundamental probability axioms that form the foundation of probability theory. Learn non-negativity, normalization, and additivity with clear explanations.",
//       "url": "https://www.learnmathclass.com/probability/axioms",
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
//         "name": "Probability Axioms"
//       },
//       "teaches": [
//         "The three fundamental axioms of probability theory",
//         "Why probability requires axiomatic foundations",
//         "Non-negativity, normalization, and additivity principles",
//         "What the axioms do not assume about probability",
//         "How all probability rules derive from these axioms",
//         "Connections between axioms and other probability concepts"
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
//           "name": "Probability Axioms",
//           "item": "https://www.learnmathclass.com/probability/axioms"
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
// - [Probability](!/probability/definitions#probability) — a number in $[0,1]$ assigned to each event
// - [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ satisfying non-negativity, normalization, and additivity
// - [Relative Frequency](!/probability/definitions#relative_frequency) — proportion of times an event occurs in $n$ trials
// - [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ with $P(\\Omega) = 1$
// - [Event](!/probability/definitions#event) — a subset to which $P$ assigns a value
// - [Null Set](!/probability/definitions#null_set) — $\\emptyset$, with $P(\\emptyset) = 0$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     why:{
//       title:`What Are Axioms and Why Do We Need Them in Probability`,
//       content:`
// Axioms are the foundation of any mathematical theory. They are the basic rules, the cornerstones, the starting assumptions that we accept without proof. Every branch of mathematics — geometry, algebra, calculus, and probability — is built on axioms. They are the bedrock statements from which everything else follows through logical reasoning.

// In geometry, we start with axioms like "a straight line can be drawn between any two points." In algebra, we have axioms about how addition and multiplication behave. These are not proven — they are assumed to be true, and from them we derive theorems, corollaries, and all the rules that make the field work. Axioms are milestones that anchor the entire structure. They provide the foundation from which we build, through logical inference, all the knowledge in that field. Without axioms, there would be no starting point, no common ground, and no way to ensure that our reasoning leads to consistent conclusions.

// Axioms in mathematics are the foundational cornerstones upon which entire theories are built. They:

// • Provide foundation without requiring proof
// • Serve as starting points for logical reasoning
// • Generate theorems and corollaries through deduction
// • Ensure internal consistency
// • Define the boundaries of what's valid in the theory
// • Create common ground for all work in that field
// • Enable construction of the entire mathematical structure
// • Prevent contradictions

// Axioms, essentially, are the foundation to any further mathematical reasoning: theorems, corollaries, inference,proofs.


// `,
//       before:``,
//       after:`

// In this sense, every mathematical field requires axioms as a foundation for further development. Probability is no different. Like any other field of mathematics, probability needs its own cornerstones to base the entire process of logical inference upon. Without axioms, probability would be nothing more than intuition and guesswork — different people reasoning in different ways with no guarantee of consistency. The axioms establish the foundation. From these basic assumptions, all the theorems, formulas, and techniques of probability theory emerge through logical deduction.

// The probability axioms are not arbitrary. They reflect fundamental properties we expect probability to have: that it cannot be negative, that certainty corresponds to a fixed value, and that probabilities combine in predictable ways when situations are mutually exclusive. These simple rules, accepted without proof, are enough to generate the entire structure of probability theory. Everything that follows — conditional probability, independence, expected values, distributions — traces back to these foundation stones.`,
  
  
//     },
//     events:{
//       title:`Probability as an Assignment to Events`,
//       content:`
// In probability, numbers are not assigned arbitrarily. A probability model assigns values to [events](!/probability/events) and [random variables](!/probability/random-variables), which represent situations that may or may not occur. These assignments are made relative to a fixed [sample space](!/probability/sample-space) which in turn describes everything that is possible.

// The axioms govern this assignment process. They do not depend on how events are described or interpreted; they apply uniformly to all [events](!/probability/events) within the same framework. What matters is not the nature of the event, but how probabilities attached to events relate to one another.

// Understanding probability as a rule-based assignment to events is essential. It clarifies that the axioms are not abstract principles floating above probability, but concrete constraints on how probabilities can be consistently attached to events.
// `,
//       before:``,
//       after:``,
  
//     },
  
//     axioms:{
  
//       title:` The Probability Axioms (Overview)`,
//       content:`
// The foundations of probability are given by a small set of rules that every valid probability assignment must satisfy. These are known as the **probability axioms**. Each axiom expresses a basic constraint that reflects how probability is expected to behave.

// **Non-negativity**  
// Probabilities cannot be negative. Every event is assigned a value that is zero or greater.

// **Normalization**  
// The event that represents "something happens" — the entire sample space — is assigned probability one. This fixes the scale of probability.

// **Additivity for Disjoint Events**  
// When two events cannot occur together, the probability that one or the other occurs is the sum of their probabilities. Disjoint situations contribute independently to the total.

// Together, these axioms define what it means for a probability assignment to be valid. All further probability rules are consequences of these basic constraints.
// `,
//       before:``,
//       after:``,
  
//     },
// //     axiom1:{
  
// //       title:`Axiom 1 — Non-Negativity`,
// //       content:`
// // Probability is meant to measure plausibility. At the most basic level, this measure cannot be negative. An event may be impossible, unlikely, or very likely, but it cannot have a "negative chance" of occurring.

// // This axiom states that every event is assigned a probability that is zero or greater. It rules out assignments that would contradict the interpretation of probability as a measure of possibility.

// // In symbolic form, the axiom is written as:

// // $P(A) \\ge 0 \\quad \\text{for every event } A$

// // Non-negativity is a structural constraint, not a computational rule. Any assignment that violates it cannot represent a valid probability model, regardless of how the probabilities were obtained.
// // `,
// //       before:``,
// //       after:``,
  
// //     },
// //     axiom2:{
  
// //       title:`Axiom 2 — Normalization`,
// //       content:`
// // Probability is measured on a fixed scale. The event that represents absolute certainty — that **something happens** — must anchor this scale.

// // This axiom states that the probability of the entire sample space is equal to one. It establishes what "100% certainty" means and ensures that all other probabilities are measured relative to this reference point.

// // In symbolic form, the axiom is written as:

// // $P(\\Omega) = 1$

// // Normalization does not describe a particular event. It fixes the scale of probability itself. Without it, probability values would have no consistent meaning across different models.
// // `,
// //       before:``,
// //       after:``,
  
// //     },
   
// axiom1:{
//   title:`Axiom 1 — Non-Negativity`,
//   content:`
// Probability is meant to measure plausibility. At the most basic level, this measure cannot be negative. An event may be impossible, unlikely, or very likely, but it cannot have a "negative chance" of occurring.

// This axiom states that every event is assigned a probability that is zero or greater. It rules out assignments that would contradict the interpretation of probability as a measure of possibility.

// In symbolic form, the axiom is written as:

// $P(A) \\ge 0 \\quad \\text{for every event } A$

// Non-negativity is a structural constraint, not a computational rule. Any assignment that violates it cannot represent a valid probability model, regardless of how the probabilities were obtained.

// These two axioms (non-negativity and normalization) are fundamental for both [Probability Mass Functions (PMF)](!/probability/probability-function/pmf#3) in the discrete case and [Probability Density Functions (PDF)](!/probability/probability-function/pdf#3) in the continuous case.
// `,
//   before:``,
//   after:``,
// },

// axiom2:{
//   title:`Axiom 2 — Normalization`,
//   content:`
// Probability is measured on a fixed scale. The event that represents absolute certainty — that **something happens** — must anchor this scale.

// This axiom states that the probability of the entire sample space is equal to one. It establishes what "100% certainty" means and ensures that all other probabilities are measured relative to this reference point.

// In symbolic form, the axiom is written as:

// $P(\\Omega) = 1$

// Normalization does not describe a particular event. It fixes the scale of probability itself. Without it, probability values would have no consistent meaning across different models.

// These two axioms (non-negativity and normalization) are fundamental for both [Probability Mass Functions (PMF)](!/probability/probability-function/pmf#3) in the discrete case and [Probability Density Functions (PDF)](!/probability/probability-function/pdf#3) in the continuous case.
// `,
//   before:``,
//   after:``,
// },

// axiom3:{
  
//       title:`Axiom 3 — Additivity for Disjoint Events`,
//       content:`
// When two events cannot occur together, their probabilities should contribute independently to the total chance that one of them occurs. Disjoint situations do not interfere with one another, so there is no overlap to account for.

// This axiom states that if events share no common outcomes, the probability that one or the other occurs is the sum of their probabilities. It formalizes how probability combines across mutually exclusive cases.

// In symbolic form, the axiom is written as:

// $P(A \\cup B) = P(A) + P(B)$  whenever $A \\cap B = \\varnothing$

// Additivity captures the idea that probability accumulates across exclusive alternatives. It is the mechanism that allows probability to be built up from separate cases into a complete description of uncertainty.
// `,
//       before:``,
//       after:``,
  
//     },
//     consequences:{
  
//       title:`Immediate Consequences of the Axioms`,
//       content:`
// Once the axioms are in place, several basic results follow automatically. These are not additional assumptions — they are direct consequences of the three axioms.

// - **Probability of the empty event**  
//   The event that cannot occur has probability zero.

// - **Probability of complements**  
//   For any event, the probability of its complement is determined by how much probability remains once the event itself is accounted for.

// - **Monotonicity**  
//   If one event is contained within another, its probability cannot be larger.

// - **Additivity for two events**  
//   For any two events, the probability of their union can be expressed by combining their individual probabilities while correcting for any overlap.

// These results show how much structure is already enforced by the axioms alone. Many familiar probability rules emerge without introducing any new principles.
// `,
//       before:``,
//       after:``,
  
//     },
//     assume:{
  
//       title:`What the Axioms Do  Not  Assume`,
//       content:`
// The probability axioms are intentionally minimal. They impose consistency, but they do **not** encode any specific modeling choices. Several common assumptions are **not** built into the axioms.

// - **No independence assumption**  
//   The axioms do not state that events are independent. Independence is an additional property that must be justified separately.

// - **No equal-likelihood assumption**  
//   Nothing in the axioms says outcomes or events are equally likely. Uniform probability is a modeling choice, not a requirement.

// - **No symmetry or fairness**  
//   The axioms do not assume coins are fair, dice are balanced, or processes are symmetric.

// - **No restriction to finite spaces**  
//   The axioms apply equally to finite, countable, and continuous sample spaces.

// This section is crucial because it separates what probability **requires** from what is often **assumed**. Many misunderstandings arise from attributing extra meaning to the axioms that they do not contain.
// `,
//       before:``,
//       after:``,
  
//     },
//     follow:{
  
//       title:`From Axioms to All Probability Rules`,
//       content:`
// The axioms are not isolated rules. Together, they are strong enough to generate the entire structure of probability theory. Many familiar probability formulas are not additional assumptions — they are logical consequences of these three constraints.

// Once probability is treated as a consistent assignment to events, concepts like conditional probability, total probability, independence, and Bayes' theorem emerge naturally. Each of these ideas can be derived by applying the axioms to specific event constructions and relationships.

// This is why the axioms sit at the foundation of probability. They do not compete with later rules; they **produce** them. Everything else in probability refines or reorganizes what the axioms already enforce.
// `,
//       before:``,
//       after:``,
  
//     },
//     practice:{
//       title:`Why the Axioms Matter in Practice`,
//       content:`
// The axioms ensure that probability models behave consistently, no matter where they are applied. They prevent contradictory assignments and make it possible to reason reliably about uncertainty across different contexts.

// Because the axioms are universal, probability models built in one domain can be transferred to another without changing their logical foundation. This is why the same probability rules apply in science, engineering, data analysis, and decision-making.

// In practice, the axioms act as a safeguard. Any model that violates them may produce numbers, but those numbers cannot be interpreted coherently as probabilities.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// The probability axioms form the base layer of the entire probability framework.

// - **Events** are the objects to which probabilities are assigned.
// - **Sample spaces** define the universe in which those events live.
// - **Conditional probability** arises by applying the axioms under restricted information.
// - **Total probability** follows from additivity across cases.
// - **Independence** describes special situations where conditioning has no effect.
// - **Random variables** and **probability distributions** extend the axioms to numerical outcomes.

// Every probability concept ultimately traces back to these axioms, making them the unifying foundation of the subject.
// `,
//       before:``,
//       after:``,
  
//     },
//     axioms_to_rules:{
//       title:`From Axioms to All Probability Rules`,
//       content:`
// The probability axioms are not isolated rules. Together, they form the foundation from which the entire structure of probability theory is constructed. Every probability formula, every theorem, every technique in probability can be derived through logical inference from these three basic constraints.

// This is what makes axioms powerful. They are minimal — just three simple statements — yet they generate everything else. Conditional probability emerges when we apply the axioms to restricted sample spaces. The law of total probability follows from additivity across mutually exclusive cases. Independence is defined by examining how probabilities behave under the axioms when events do not influence each other. Bayes' theorem is a direct consequence of how conditional probabilities relate under the axiom structure.

// Random variables and probability distributions extend the axioms to numerical outcomes, but they introduce no new foundational principles. The rules governing expected values, variances, and moment generating functions all trace back to the same three axioms applied in different contexts.

// This chain of logical inference is what transforms probability from a collection of formulas into a unified mathematical theory. The axioms sit at the base. Everything else is built upward through deduction, theorem by theorem, each step grounded in what came before, all the way back to the foundation stones.`,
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
//     title: "The Rules That Make Probability Possible",
//     content: `
// Probability is not just intuition or guesswork. Behind every probability statement lies a small set of rules that determine what is allowed and what is not. These rules do not tell us how likely something is — they define what it even means for a probability assignment to make sense.

// The probability axioms describe the basic constraints any valid probability model must obey. They act as the foundation beneath all probability reasoning, ensuring consistency across different situations, interpretations, and applications.

// Everything that follows in probability — conditional probability, independence, total probability, Bayes' reasoning, random variables — ultimately rests on these rules. This page introduces the role of the axioms and explains why they are essential before any further structure is built.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Probability Axioms: Foundation of Probability Theory | Learn Math Class",
//         description: "Explore the three fundamental probability axioms that form the foundation of probability theory. Learn non-negativity, normalization, and additivity with clear explanations.",
//         keywords: keyWords.join(", "),
//         url: "/probability/axioms",
//         name: "Probability Axioms"
//       }
//     }
//   }
// }

// export default function AxiomsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'why',
//         title:sectionsContent.why.title,
//         link:'',
//         content:[
//             sectionsContent.why.content,
//             <div dangerouslySetInnerHTML={{ __html: probabilityConceptsData['axioms'].svg }}
//             key={'pyramid'}
//             style={{width:'80%',margin:'auto'}}
//             />,
//             sectionsContent.why.after,
           
//         ]
//     },
//     // {
//     //     id:'events',
//     //     title:sectionsContent.events.title,
//     //     link:'',
//     //     content:[
//     //         sectionsContent.events.content,
//     //     ]
//     // },
//     {
//         id:'axioms',
//         title:sectionsContent.axioms.title,
//         link:'',
//         content:[
//             sectionsContent.axioms.content,
//              <div key={'axioms1'} style={{width:'60%',margin:'auto'}} >
//             <Image
//             src='/probability/3 axioms of probability.jpg'
//              alt="Description"
//             width={600}
//             height={600}
//             />
//             </div>
//         ]
//     },
//     {
//         id:'axiom1',
//         title:sectionsContent.axiom1.title,
//         link:'',
//         content:[
//             sectionsContent.axiom1.content,
//         ]
//     },
//     {
//         id:'axiom2',
//         title:sectionsContent.axiom2.title,
//         link:'',
//         content:[
//           sectionsContent.axiom2.content,
//         ]
//     },
//     {
//         id:'axiom3',
//         title:sectionsContent.axiom3.title,
//         link:'',
//         content:[
//           sectionsContent.axiom3.content,
//         ]
//     },
//     {
//         id:'consequences',
//         title:sectionsContent.consequences.title,
//         link:'',
//         content:[
//           sectionsContent.consequences.content,
//         ]
//     },
//     {
//         id:'assume',
//         title:sectionsContent.assume.title,
//         link:'',
//         content:[
//           sectionsContent.assume.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Axioms</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//     secondaryNavMode="siblings"  // or "siblings"
//     secondaryNavTitle="Other Pages in Probability Section" 
    
//     />
   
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
//   id="0"
//   title={sectionsContent.obj0.title}
//   content={sectionsContent.obj0.content}
//   after={sectionsContent.obj0.after}
//   variant="light"
// />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-23 | 4 tables (axioms aggregation, consequences aggregation, assume aggregation, overview summary capstone)




import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import Image from 'next/image'
import { probabilityConceptsData } from '@/app/api/db/diagrams/probability/concepts'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderOutcomeGrid from '@/app/utils/illustrations/probability/outcomes/outcomeGrid'
import diceSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/diceSampleSpaceDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The three axioms that all of probability theory is built on: non-negativity, normalization and additivity for disjoint events. The page explains why probability needs axioms, what each axiom says, the rules that follow directly from them, and what the axioms deliberately do not assume.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="4" height="64" fill="#185FA5"/><rect x="16" y="13" width="27.6" height="8" rx="2" fill="#185FA5"/><text x="29.8" y="19" font-family="Georgia,serif" font-size="4.8" fill="#ffffff" text-anchor="middle" font-weight="700">AXIOMS</text><text x="42" y="36" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="middle" font-style="italic">P(A) &#8805; 0,  P(&#937;) = 1</text><text x="42" y="50" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="middle" font-style="italic">P(A&#8746;B) = P(A)+P(B)</text><line x1="16" y1="58" x2="66" y2="58" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><text x="41" y="67" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">for disjoint A, B</text></svg>`,
}

// SetDiagram (operations + probability) 2026-11-15: the section's two-dice example, A = first die shows 6, B = second die shows 6.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const unionRuleDiagram = {
  labels: { elementsThat: 'Outcomes where' },
  sets: [{ id: 'A' }, { id: 'B' }],
  regionNames: { A: 'only $A$', AB: 'both $A$ and $B$', B: 'only $B$', '': 'neither' },
  given: 'Two dice, 36 outcomes: $A$ = first die shows 6, $B$ = second die shows 6. Each region shows its probability.',
  initial: 'union',
  operations: [
    { id: 'a', name: 'First die 6', notation: '$A$', regions: ['A', 'AB'], rule: 'the first die shows 6',
      prob: { calc: '$\\frac{6}{36}$' } },
    { id: 'b', name: 'Second die 6', notation: '$B$', regions: ['AB', 'B'], rule: 'the second die shows 6',
      prob: { calc: '$\\frac{6}{36}$' } },
    { id: 'both', name: 'Both', notation: '$A \\cap B$', regions: ['AB'], rule: 'both dice show 6: the single outcome $(6, 6)$',
      prob: { calc: '$\\frac{1}{36}$' } },
    { id: 'union', name: 'At least one', notation: '$A \\cup B$', regions: ['A', 'AB', 'B'], rule: 'at least one die shows 6',
      prob: { ruleLabel: 'Union rule', rule: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', calc: '$\\frac{6}{36} + \\frac{6}{36} - \\frac{1}{36} = \\frac{11}{36}$',
        note: 'Adding $\\frac{6}{36} + \\frac{6}{36} = \\frac{12}{36}$ counts the outcome $(6, 6)$ twice.' } },
  ],
  probability: {
    regions: { A: 5 / 36, AB: 1 / 36, B: 5 / 36, '': 25 / 36 },
  },
};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_axiomsPath = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', link: '#2563EB' },
  path: {
    beforeLabel: 'Stated on',
    before: [
      { name: 'Events', href: '/probability/events', why: 'the objects to which probabilities are assigned' },
      { name: 'Sample spaces', href: '/probability/sample-space', why: 'the universe in which those events live' }
    ],
    target: { kicker: 'This page', name: 'Probability axioms', text: 'The base layer of the entire probability framework.' },
    afterLabel: 'Leads to',
    after: [
      { name: 'Conditional probability', href: '/probability/conditional-probability', why: 'the axioms applied under restricted information' },
      { name: 'Total probability', href: '/probability/total-probability#cases', why: 'follows from additivity across cases' },
      { name: 'Independence', href: '/probability/independence', why: 'when conditioning has no effect' },
      { name: 'Random variables', href: '/probability/random-variables', why: 'the axioms extended to numerical outcomes' },
      { name: 'Probability distributions', href: '/probability/distributions', why: 'the axioms extended to numerical outcomes' }
    ]
  }
};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// FeatureMatrix 2026-11-14: replaces the table overviewTable ("How the Axioms Generate Probability Theory"); converted from the table's own cells.
const fm_overviewTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Concept","features":[{"id":"c1","name":"What it builds on","type":"text"},{"id":"c2","name":"What the axioms provide","type":"text"}],"items":[{"id":"r1","name":"[Conditional probability](!/probability/conditional-probability)","values":{"c1":"restriction of attention to a sub-sample-space","c2":"normalization applied inside the restricted space; the formula P(A|B) = P(A ∩ B) ⁄ P(B) follows directly"}},{"id":"r2","name":"[Total probability](!/probability/total-probability)","values":{"c1":"a partition of Ω into mutually exclusive hypotheses","c2":"additivity across the partition yields the decomposition of P(B)"}},{"id":"r3","name":"[Independence](!/probability/independence)","values":{"c1":"how conditioning interacts with axiomatic probability","c2":"a structural simplification: P(A ∩ B) = P(A) P(B) when events do not inform each other"}},{"id":"r4","name":"Bayes' theorem","values":{"c1":"conditional probability combined with total probability","c2":"a coherent rule for inverting the direction of conditioning"}},{"id":"r5","name":"[Random variables](!/probability/random-variables) and [distributions](!/probability/distributions)","values":{"c1":"events extended to numerical outcomes","c2":"the same three axioms applied uniformly across discrete, continuous, and mixed types"}}]};

// FeatureMatrix 2026-11-14: replaces the table assumeTable ("What the Axioms Do  Not  Assume"); converted from the table's own cells.
const fm_assumeTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Not assumed by the axioms","features":[{"id":"c1","name":"What this means","type":"text"},{"id":"c2","name":"Where the assumption would have to come from","type":"text"}],"items":[{"id":"r1","name":"[Independence](!/probability/independence)","values":{"c1":"the axioms do not state that any two events are independent","c2":"independence is a separate property that must be justified for each pair"}},{"id":"r2","name":"Equal likelihood","values":{"c1":"outcomes are not required to have the same probability","c2":"uniform models are a modeling choice on top of the axioms, not a default"}},{"id":"r3","name":"Symmetry or fairness","values":{"c1":"coins, dice, and processes are not assumed to be balanced","c2":"\"the coin is fair\" is an extra assumption added to the model"}},{"id":"r4","name":"Finite sample space","values":{"c1":"the axioms apply equally to finite, countable, and continuous spaces","c2":"continuous models add technical structure but no new axiom"}}]};

// FeatureMatrix 2026-11-14: replaces the table consequencesTable ("Immediate Consequences of the Axioms"); converted from the table's own cells.
const fm_consequencesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Consequence","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Why it follows","type":"text"}],"items":[{"id":"r1","name":"Empty event","values":{"c1":"P(∅) = 0","c2":"from normalization plus additivity applied to Ω and ∅"}},{"id":"r2","name":"Complement","values":{"c1":"P(A$^{c}$) = 1 − P(A)","c2":"additivity applied to the disjoint union A ∪ A$^{c}$ = Ω"}},{"id":"r3","name":"Monotonicity","values":{"c1":"A ⊆ B ⇒ P(A) ≤ P(B)","c2":"B splits as the disjoint union of A and B ∖ A, both non-negative"}},{"id":"r4","name":"Union with overlap","values":{"c1":"P(A ∪ B) = P(A) + P(B) − P(A ∩ B)","c2":"additivity on disjoint pieces plus a correction for double-counting the overlap"}}]};

// FeatureMatrix 2026-11-14: replaces the table axiomsTable ("Connections to Other Probability Concepts"); converted from the table's own cells.
const fm_axiomsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Axiom","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Meaning","type":"text"}],"items":[{"id":"r1","name":"Non-negativity","values":{"c1":"P(A) ≥ 0 for every event A","c2":"probabilities measure possibility from zero upward; negative values are not allowed"}},{"id":"r2","name":"Normalization","values":{"c1":"P(Ω) = 1","c2":"the entire sample space carries the full unit of probability — this fixes the scale"}},{"id":"r3","name":"Additivity (disjoint)","values":{"c1":"P(A ∪ B) = P(A) + P(B) whenever A ∩ B = ∅","c2":"mutually exclusive cases combine by simple summation"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Probability methods", items: [
      { skill: "Find a probability with the complement rule", href: "/probability/methods#complement-rule", desc: "The event is easier to describe by what does not happen: \"at least one\", \"not all\", \"no six\".", level: "atomic" },
      { skill: "Find the probability of A or B", href: "/probability/methods#addition-rule", desc: "The question says \"or\": a heart or a king, an even number or a number above $4$, rain or wind.", level: "atomic" },
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite" },
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/axioms')

  const keyWords = [
    'probability axioms',
    'Kolmogorov axioms',
    'three axioms of probability',
    'axiomatic probability',
    'non-negativity axiom',
    'normalization axiom',
    'additivity axiom',
    'probability theory foundations',
    'mathematical probability',
    'probability space',
    'sample space',
    'probability measure',
    'foundation of probability theory',
    'axioms explained'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // axioms — aggregation: the three axioms at a glance
  const axiomsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Axiom</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-negativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) ≥ 0 for every event A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">probabilities measure possibility from zero upward; negative values are not allowed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Normalization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(Ω) = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the entire sample space carries the full unit of probability — this fixes the scale</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Additivity (disjoint)</td>
      <td style="padding: 12px 15px; color: #34495e;">P(A ∪ B) = P(A) + P(B) whenever A ∩ B = ∅</td>
      <td style="padding: 12px 15px; color: #34495e;">mutually exclusive cases combine by simple summation</td>
    </tr>
  </tbody>
</table>
`

  // consequences — aggregation: 4 immediate consequences
  const consequencesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Consequence</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Why it follows</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Empty event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(∅) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">from normalization plus additivity applied to Ω and ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A<sup>c</sup>) = 1 − P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additivity applied to the disjoint union A ∪ A<sup>c</sup> = Ω</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ⊆ B ⇒ P(A) ≤ P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">B splits as the disjoint union of A and B ∖ A, both non-negative</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Union with overlap</td>
      <td style="padding: 12px 15px; color: #34495e;">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</td>
      <td style="padding: 12px 15px; color: #34495e;">additivity on disjoint pieces plus a correction for double-counting the overlap</td>
    </tr>
  </tbody>
</table>
`

  // assume — aggregation: what the axioms do NOT assume
  const assumeTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Not assumed by the axioms</th>
      <th style="${tableHeaders.aggregation}">What this means</th>
      <th style="${tableHeaders.aggregation}">Where the assumption would have to come from</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the axioms do not state that any two events are independent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence is a separate property that must be justified for each pair</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equal likelihood</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">outcomes are not required to have the same probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform models are a modeling choice on top of the axioms, not a default</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetry or fairness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coins, dice, and processes are not assumed to be balanced</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;the coin is fair&quot; is an extra assumption added to the model</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Finite sample space</td>
      <td style="padding: 12px 15px; color: #34495e;">the axioms apply equally to finite, countable, and continuous spaces</td>
      <td style="padding: 12px 15px; color: #34495e;">continuous models add technical structure but no new axiom</td>
    </tr>
  </tbody>
</table>
`

  // overview — summary capstone: how downstream concepts derive from the axioms
  const overviewTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">What it builds on</th>
      <th style="${tableHeaders.summary}">What the axioms provide</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/conditional-probability" style="${linkStyle}">Conditional probability</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">restriction of attention to a sub-sample-space</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normalization applied inside the restricted space; the formula P(A|B) = P(A ∩ B) ⁄ P(B) follows directly</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/total-probability" style="${linkStyle}">Total probability</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a partition of Ω into mutually exclusive hypotheses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additivity across the partition yields the decomposition of P(B)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how conditioning interacts with axiomatic probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a structural simplification: P(A ∩ B) = P(A) P(B) when events do not inform each other</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bayes&apos; theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conditional probability combined with total probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a coherent rule for inverting the direction of conditioning</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/probability/random-variables" style="${linkStyle}">Random variables</a> and <a href="/probability/distributions" style="${linkStyle}">distributions</a></td>
      <td style="padding: 12px 15px; color: #34495e;">events extended to numerical outcomes</td>
      <td style="padding: 12px 15px; color: #34495e;">the same three axioms applied uniformly across discrete, continuous, and mixed types</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: the three-axioms list, "why axioms", "what normalization
  // means" and "how rules derive" each name their own h2 — the page has a
  // heading per axiom plus an overview. Kept the equal-likelihood question
  // in its more searched form (fair coin) and added the consequences the
  // page states in one direction only. This also settles the sample-space
  // page's deferral of P(Ω) = 1, answered here as the scale question.
  // FAQ pass 2026-10-31: kept all five. Added who wrote the axioms (fact box
  // under "What Are Axioms") and the set with no probability (Vitali fact box
  // under Axiom 3); no heading asks either.
  const faqQuestions = {
    obj1: {
      question: "Does probability zero mean an event is impossible?",
      answer: "Not necessarily. The axioms give one direction: an event that cannot occur has probability zero. The reverse does not follow. On a continuous sample space every individual outcome has probability zero, yet one of them happens on every trial — drawing exactly 0.5 from [0,1] is possible but has probability zero. Impossible implies zero; zero does not imply impossible.",
      sectionId: "consequences"
    },
    obj2: {
      question: "Why is probability measured from 0 to 1?",
      answer: "Because Axiom 2 fixes the top of the scale by declaring P(Ω) = 1, and Axiom 1 fixes the bottom by forbidding negative values. The choice of 1 is a convention, not a discovery — it makes probabilities comparable across different models and lets them read directly as proportions. Percentages are the same scale multiplied by 100.",
      sectionId: "axiom2"
    },
    obj3: {
      question: "Do the probability axioms assume a coin is fair?",
      answer: "No. The axioms say nothing about fairness, symmetry, or equal likelihood. They require only that probabilities be non-negative, that the whole sample space gets 1, and that disjoint events add. A loaded die and a fair die both satisfy all three. Assuming a coin is fair is a modeling choice you make and must justify separately.",
      sectionId: "assume"
    },
    obj4: {
      question: "Do the probability axioms work for continuous sample spaces?",
      answer: "Yes. Nothing in the three axioms restricts the sample space to a finite list; they apply unchanged to finite, countably infinite, and continuous spaces. What changes is the machinery used to assign the numbers — sums for discrete spaces, integrals of a [density](!/probability/probability-function/pdf#3) for continuous ones — but the constraints are identical in every case.",
      sectionId: "assume"
    },
    obj5: {
      question: "Are the complement and monotonicity rules extra axioms?",
      answer: "No — they are consequences, proved from the three axioms rather than assumed alongside them. The same goes for the impossible event having probability zero and for the two-event union rule that corrects for overlap. Only non-negativity, normalization, and additivity for disjoint events are taken as given; everything else is derived.",
      sectionId: "consequences"
    },
    obj6: {
      question: "Who came up with the axioms of probability?",
      answer: "Andrei Kolmogorov, in his book of 1933. Euclid had set out axioms for geometry around 300 BC, and Hilbert asked for axioms of probability in 1900, but the tool they needed, measure theory, was only built around that time. Kolmogorov's step was to treat probability as a measure, in the same way as length or area, and the three axioms on this page are his.",
      sectionId: "why"
    },
    obj7: {
      question: "Can every set of outcomes be given a probability?",
      answer: "Not always. On a finite or countable sample space every subset can be an event, but on a continuous one this can fail. For a point picked uniformly on a circle, Giuseppe Vitali in 1905 cut the circle into countably many rotated copies of one set. A uniform model gives every copy the same probability, and countable additivity needs these to add up to $1$, yet countably many equal values add up to $0$ or to infinity. That set can have no probability at all.",
      sectionId: "axiom3"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Probability Axioms",
      "description": "Explore the three fundamental probability axioms that form the foundation of probability theory. Learn non-negativity, normalization, and additivity with clear explanations.",
      "url": "https://www.learnmathclass.com/probability/axioms",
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
        "name": "Probability Axioms"
      },
      "teaches": [
        "The three fundamental axioms of probability theory",
        "Why probability requires axiomatic foundations",
        "Non-negativity, normalization, and additivity principles",
        "What the axioms do not assume about probability",
        "How all probability rules derive from these axioms",
        "Connections between axioms and other probability concepts"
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
          "name": "Probability Axioms",
          "item": "https://www.learnmathclass.com/probability/axioms"
        }
      ]
    }
  }

  // Concept introduction (section "axioms", "The Probability Axioms
  // (Overview)") — template G, exclusion. Running instance: four proposed
  // assignments for a red/green/blue spinner, three of which fail. Old axioms
  // text is kept in sectionsContent.axioms, unused; its five passages, the
  // image, axiomsTable, the u_axioms_0 demo frame and its line are carried in
  // unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciProposalTable = ciTableOpen(['proposal', 'red', 'green', 'blue', 'red or green', 'what goes wrong']) +
    ciRow(['A', '0.5', '0.3', '0.2', '0.8', 'nothing'], { color: '#2563EB', cols: [5] }) +
    ciRow(['B', '0.7', '0.5', '−0.2', '1.2', 'a negative chance'], { shade: true, color: '#a4243b', cols: [3, 5] }) +
    ciRow(['C', '0.4', '0.3', '0.2', '0.7', 'the colours total 0.9, not 1'], { color: '#a4243b', cols: [5] }) +
    ciRow(['D', '0.5', '0.3', '0.2', '0.9', '0.5 + 0.3 is not 0.9'], { shade: true, last: true, color: '#a4243b', cols: [4, 5] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Probability](!/probability/definitions#probability) — a number in $[0,1]$ assigned to each event
- [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ satisfying non-negativity, normalization, and additivity
- [Relative Frequency](!/probability/definitions#relative_frequency) — proportion of times an event occurs in $n$ trials
- [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ with $P(\\Omega) = 1$
- [Event](!/probability/definitions#event) — a subset to which $P$ assigns a value
- [Null Set](!/probability/definitions#null_set) — $\\emptyset$, with $P(\\emptyset) = 0$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    why:{
      title:`What Are Axioms and Why Do We Need Them in Probability`,
      content:`
Axioms are the foundation of any mathematical theory. They are the basic rules, the cornerstones, the starting assumptions that we accept without proof. Every branch of mathematics — geometry, algebra, calculus, and probability — is built on axioms. They are the bedrock statements from which everything else follows through logical reasoning.


In geometry, we start with axioms like "a straight line can be drawn between any two points." In algebra, we have axioms about how addition and multiplication behave. These are not proven — they are assumed to be true, and from them we derive theorems, corollaries, and all the rules that make the field work. Axioms are milestones that anchor the entire structure. They provide the foundation from which we build, through logical inference, all the knowledge in that field. Without axioms, there would be no starting point, no common ground, and no way to ensure that our reasoning leads to consistent conclusions.

Axioms in mathematics are the foundational cornerstones upon which entire theories are built. They:

• Provide foundation without requiring proof
• Serve as starting points for logical reasoning
• Generate theorems and corollaries through deduction
• Ensure internal consistency
• Define the boundaries of what's valid in the theory
• Create common ground for all work in that field
• Enable construction of the entire mathematical structure
• Prevent contradictions

Axioms, essentially, are the foundation to any further mathematical reasoning: theorems, corollaries, inference,proofs.


`,
      before:``,
      after:`

In this sense, every mathematical field requires axioms as a foundation for further development. Probability is no different. Like any other field of mathematics, probability needs its own cornerstones to base the entire process of logical inference upon. Without axioms, probability would be nothing more than intuition and guesswork — different people reasoning in different ways with no guarantee of consistency. The axioms establish the foundation. From these basic assumptions, all the theorems, formulas, and techniques of probability theory emerge through logical deduction.

The probability axioms are not arbitrary. They reflect fundamental properties we expect probability to have: that it cannot be negative, that certainty corresponds to a fixed value, and that probabilities combine in predictable ways when situations are mutually exclusive. These simple rules, accepted without proof, are enough to generate the entire structure of probability theory. Everything that follows — conditional probability, independence, expected values, distributions — traces back to these foundation stones.`,
  
  
    },
    events:{
      title:`Probability as an Assignment to Events`,
      content:`
In probability, numbers are not assigned arbitrarily. A probability model assigns values to [events](!/probability/events) and [random variables](!/probability/random-variables), which represent situations that may or may not occur. These assignments are made relative to a fixed [sample space](!/probability/sample-space) which in turn describes everything that is possible.

The axioms govern this assignment process. They do not depend on how events are described or interpreted; they apply uniformly to all [events](!/probability/events) within the same framework. What matters is not the nature of the event, but how probabilities attached to events relate to one another.

Understanding probability as a rule-based assignment to events is essential. It clarifies that the axioms are not abstract principles floating above probability, but concrete constraints on how probabilities can be consistently attached to events.
`,
      before:``,
      after:``,
  
    },
  
    axioms:{
  
      title:` The Probability Axioms (Overview)`,
      content:`
The foundations of probability are given by a small set of rules that every valid probability assignment must satisfy. These are known as the **probability axioms**. Each axiom expresses a basic constraint that reflects how probability is expected to behave.

**Non-negativity**  
Probabilities cannot be negative. Every event is assigned a value that is zero or greater.

**Normalization**  
The event that represents "something happens" — the entire sample space — is assigned probability one. This fixes the scale of probability.

**Additivity for Disjoint Events**  
When two events cannot occur together, the probability that one or the other occurs is the sum of their probabilities. Disjoint situations contribute separately to the total.

Together, these axioms define what it means for a probability assignment to be valid. All further probability rules are consequences of these basic constraints. The table below collects them in compact form — the formal statement, in standard [probability notation](!/math-symbols/probability), and the meaning behind each.
`,
      before:``,
      after:``,
  
    },
//     axiom1:{
  
//       title:`Axiom 1 — Non-Negativity`,
//       content:`
// Probability is meant to measure plausibility. At the most basic level, this measure cannot be negative. An event may be impossible, unlikely, or very likely, but it cannot have a "negative chance" of occurring.

// This axiom states that every event is assigned a probability that is zero or greater. It rules out assignments that would contradict the interpretation of probability as a measure of possibility.

// In symbolic form, the axiom is written as:

// $P(A) \\ge 0 \\quad \\text{for every event } A$

// Non-negativity is a structural constraint, not a computational rule. Any assignment that violates it cannot represent a valid probability model, regardless of how the probabilities were obtained.
// `,
//       before:``,
//       after:``,
  
//     },
//     axiom2:{
  
//       title:`Axiom 2 — Normalization`,
//       content:`
// Probability is measured on a fixed scale. The event that represents absolute certainty — that **something happens** — must anchor this scale.

// This axiom states that the probability of the entire sample space is equal to one. It establishes what "100% certainty" means and ensures that all other probabilities are measured relative to this reference point.

// In symbolic form, the axiom is written as:

// $P(\\Omega) = 1$

// Normalization does not describe a particular event. It fixes the scale of probability itself. Without it, probability values would have no consistent meaning across different models.
// `,
//       before:``,
//       after:``,
  
//     },
   
axiom1:{
  title:`Axiom 1 — Non-Negativity`,
  content:`
Probability is meant to measure plausibility. At the most basic level, this measure cannot be negative. An event may be impossible, unlikely, or very likely, but it cannot have a "negative chance" of occurring.

This axiom states that every event is assigned a probability that is zero or greater. It rules out assignments that would contradict the interpretation of probability as a measure of possibility.

In symbolic form, the axiom is written as:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Non-negativity is a structural constraint, not a computational rule. Any assignment that violates it cannot represent a valid probability model, regardless of how the probabilities were obtained.
`,
  before:``,
  after:``,
},

axiom2:{
  title:`Axiom 2 — Normalization`,
  content:`
Probability is measured on a fixed scale. The event that represents absolute certainty — that **something happens** — must anchor this scale.

This axiom states that the probability of the entire sample space is equal to one. It establishes what "100% certainty" means and ensures that all other probabilities are measured relative to this reference point.

In symbolic form, the axiom is written as:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Normalization does not describe a particular event. It fixes the scale of probability itself. Without it, probability values would have no consistent meaning across different models.

These two axioms (non-negativity and normalization) are fundamental for both [Probability Mass Functions (PMF)](!/probability/probability-function/pmf#3) in the discrete case and [Probability Density Functions (PDF)](!/probability/probability-function/pdf#3) in the continuous case.
`,
  before:``,
  after:``,
},

axiom3:{
  
      title:`Axiom 3 — Additivity for Disjoint Events`,
      content:`
When two events cannot occur together, their probabilities should contribute separately to the total chance that one of them occurs. Disjoint situations do not interfere with one another, so there is no overlap to account for.

This axiom states that if events share no common outcomes, the probability that one or the other occurs is the sum of their probabilities. It formalizes how probability combines across mutually exclusive cases.

In symbolic form, the axiom is written as:

$P(A \\cup B) = P(A) + P(B)$  whenever $A \\cap B = \\varnothing$

More generally, for any countable family of pairwise disjoint events:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@


The countable form is what lets probability handle infinite sample spaces. For a point picked uniformly on a circle of circumference $1$, each arc gets probability equal to its length, and Axiom 3 must hold even when an event is cut into infinitely many disjoint pieces. Turning the circle moves every arc to an arc of the same length, so a uniform model gives a set and each rotated copy of it the same probability.

Additivity captures the idea that probability accumulates across exclusive alternatives. It is the mechanism that allows probability to be built up from separate cases into a complete description of uncertainty.
`,
      before:``,
      after:``,
  
    },
    consequences:{
  
      title:`Immediate Consequences of the Axioms`,
      content:`
Once the axioms are in place, several basic results follow automatically. These are not additional assumptions — they are direct consequences of the three axioms.

- **Probability of the empty event**  
  The event that cannot occur has probability zero.

- **Probability of complements**  
  For any event, the probability of its complement is determined by how much probability remains once the event itself is accounted for.

- **Monotonicity**  
  If one event is contained within another, its probability cannot be larger.

- **Additivity for two events**  
  For any two events, the probability of their union can be expressed by combining their individual probabilities while correcting for any overlap.

Two of these results, written out:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Adding probabilities of overlapping events
Adding $P(A) + P(B)$ for $A$ = first die shows 6 and $B$ = second die shows 6 gives $\\frac{6}{36} + \\frac{6}{36} = \\frac{12}{36}$, counting the outcome $(6, 6)$ twice. Subtracting $P(A \\cap B) = \\frac{1}{36}$ gives $\\frac{11}{36}$.
[Read more](!#pitfall-adding-probabilities-of-overlapping-events)]@

The two-event union rule applies to any pair of events, whether or not they share outcomes. Its last term, $P(A \\cap B)$, is the probability of the outcomes the two events have in common. For disjoint events that term is $0$, and the rule reduces to Axiom 3.

These results show how much structure is already enforced by the axioms alone. Many familiar probability rules emerge without introducing any new principles. The table below names each consequence with its formal statement and the line of reasoning that produces it from the axioms.
`,
      before:``,
      after:``,
  
    },
    assume:{
  
      title:`What the Axioms Do  Not  Assume`,
      content:`
The probability axioms are intentionally minimal. They impose consistency, but they do **not** encode any specific modeling choices. Several common assumptions are **not** built into the axioms.

- **No independence assumption**  
  The axioms do not state that events are independent. Independence is an additional property that must be justified separately.

- **No equal-likelihood assumption**  
  Nothing in the axioms says outcomes or events are equally likely. Uniform probability is a modeling choice, not a requirement.

- **No symmetry or fairness**  
  The axioms do not assume coins are fair, dice are balanced, or processes are symmetric.

- **No restriction to finite spaces**  
  The axioms apply equally to finite, countable, and continuous sample spaces.

@academic[pitfall,aside:true,width:35%:Assuming outcomes are equally likely
Treating the 11 possible sums of two dice as equally likely gives $P(\\text{sum} = 7) = \\frac{1}{11}$. The equally likely outcomes are the 36 ordered pairs, and six of them sum to 7, so $P(\\text{sum} = 7) = \\frac{6}{36} = \\frac{1}{6}$.
[Read more](!#pitfall-assuming-outcomes-are-equally-likely)]@

This section is crucial because it separates what probability **requires** from what is often **assumed**. Many misunderstandings arise from attributing extra meaning to the axioms that they do not contain. The table below collects each non-assumption alongside what it means and where the corresponding assumption must come from if a model needs it.
`,
      before:``,
      after:``,
  
    },
    follow:{
  
      title:`From Axioms to All Probability Rules`,
      content:`
The axioms are not isolated rules. Together, they are strong enough to generate the entire structure of probability theory. Many familiar probability formulas are not additional assumptions — they are logical consequences of these three constraints.

Once probability is treated as a consistent assignment to events, concepts like conditional probability, total probability, independence, and Bayes' theorem emerge naturally. Each of these ideas can be derived by applying the axioms to specific event constructions and relationships.

This is why the axioms sit at the foundation of probability. They do not compete with later rules; they **produce** them. Everything else in probability refines or reorganizes what the axioms already enforce.
`,
      before:``,
      after:``,
  
    },
    practice:{
      title:`Why the Axioms Matter in Practice`,
      content:`
The axioms ensure that probability models behave consistently, no matter where they are applied. They prevent contradictory assignments and make it possible to reason reliably about uncertainty across different contexts.

Because the axioms are universal, probability models built in one domain can be transferred to another without changing their logical foundation. This is why the same probability rules apply in science, engineering, data analysis, and decision-making.

In practice, the axioms act as a safeguard. Any model that violates them may produce numbers, but those numbers cannot be interpreted coherently as probabilities.
`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Concepts`,
      content:`
The probability axioms form the base layer of the entire probability framework.

- **[Events](!/probability/events)** are the objects to which probabilities are assigned.
- **[Sample spaces](!/probability/sample-space)** define the universe in which those events live.
- **[Conditional probability](!/probability/conditional-probability)** arises by applying the axioms under restricted information.
- **[Total probability](!/probability/total-probability#cases)** follows from additivity across cases.
- **[Independence](!/probability/independence)** describes special situations where conditioning has no effect.
- **[Random variables](!/probability/random-variables)** and **[probability distributions](!/probability/distributions)** extend the axioms to numerical outcomes.

Every probability concept ultimately traces back to these axioms, making them the unifying foundation of the subject.
`,
      before:``,
      after:``,
  
    },
    axioms_to_rules:{
      title:`From Axioms to All Probability Rules`,
      content:`
The probability axioms are not isolated rules. Together, they form the foundation from which the entire structure of probability theory is constructed. Every probability formula, every theorem, every technique in probability can be derived through logical inference from these three basic constraints.

This is what makes axioms powerful. They are minimal — just three simple statements — yet they generate everything else. Conditional probability emerges when we apply the axioms to restricted sample spaces. The law of total probability follows from additivity across mutually exclusive cases. Independence is defined by examining how probabilities behave under the axioms when events do not influence each other. Bayes' theorem is a direct consequence of how conditional probabilities relate under the axiom structure.

Random variables and probability distributions extend the axioms to numerical outcomes, but they introduce no new foundational principles. The rules governing expected values, variances, and moment generating functions all trace back to the same three axioms applied in different contexts.

This chain of logical inference is what transforms probability from a collection of formulas into a unified mathematical theory. The axioms sit at the base. Everything else is built upward through deduction, theorem by theorem, each step grounded in what came before, all the way back to the foundation stones.`,
      before:``,
      after:``,
  
    },
    overview:{
      title:`How the Axioms Generate Probability Theory`,
      content:`
The three probability axioms are minimal in form, yet through logical inference they generate the entire structure of probability — conditional probability, total probability, independence, Bayes&apos; theorem, random variables, and distributions all trace back to them. The table below collects the key downstream concepts, naming what each builds on and what the axioms ultimately provide.
`,
      before:``,
      after:``,
    },
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary lists the three axioms of probability and the rules that follow from them, one row each. Every row gives the name of the rule with a line on where it comes from and a link to its section, the rule in symbols, and what it says in words.

The first four rows are the axioms themselves: probabilities are never negative, the whole sample space has probability one, and disjoint events add, first for two events and then for a countable family. The remaining rows are consequences proved from those axioms alone: the empty event, the complement, monotonicity, the bounds between zero and one, and the union of two overlapping events.`,
      before: ``,
      after: `Every rule after the first four is proved, not assumed, so a forgotten consequence can be rebuilt from the axioms by splitting events into disjoint pieces and adding. Any assignment of numbers that breaks one of the three axioms is not a probability model at all.`,
      link: '',
    },
    pitfalls:{
      title:`Common Pitfalls`,
      content:`Each of the two mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Both slips go beyond what the axioms say. Axiom 3 adds probabilities only for disjoint events, so overlapping events need their overlap subtracted, and nothing in the axioms makes the outcomes equally likely. Counting the outcomes directly, on the $6 \\times 6$ grid of pairs, catches both.`,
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
    title: "The Rules That Make Probability Possible",
    content: `
Probability is not just intuition or guesswork. Behind every probability statement lies a small set of rules that determine what is allowed and what is not. These rules do not tell us how likely something is — they define what it even means for a probability assignment to make sense.

The probability axioms describe the basic constraints any valid probability model must obey. They act as the foundation beneath all probability reasoning, ensuring consistency across different situations, interpretations, and applications.

Everything that follows in probability — conditional probability, independence, total probability, Bayes' reasoning, random variables — ultimately rests on these rules. This page introduces the role of the axioms and explains why they are essential before any further structure is built.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const ogDisjoint = { kind: 'dice', svgTitle: 'Two dice: sum 7 and doubles share no outcome, so their probabilities add to 12/36',
    events: [{ label: 'A: sum is 7', test: (a, b) => a + b === 7, color: 'f' }, { label: 'B: doubles', test: (a, b) => a === b, color: 'r' }],
    notes: [{ text: 'no shared cell: A ∩ B = ∅' }, { text: 'P(A ∪ B) = 6/36 + 6/36', color: 'r' }, { text: '= 12/36 = 1/3', color: 'r' }],
    caption: 'Disjoint events: no overlap, so the probabilities simply add' };
  const conceptIntroFigures = {
    proposalTable: ciProposalTable,
  };

  const demoUnits = {
    u_axioms_0: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.none,
      caption: 'The 36 outcomes of two dice, each with probability 1/36',
      text: 'Every cell is one outcome and carries the same non-negative weight, 1/36, so no probability is negative; the 36 weights add to exactly 1, which is the normalization axiom; and any event made of separate cells has probability equal to its count of cells over 36, which is additivity for disjoint outcomes. All three axioms are visible in one grid. Highlight an event and count its cells on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    disjoint: demoUnitFrame({
      svg: renderOutcomeGrid(ogDisjoint),
      caption: 'Two events that cannot happen together',
      text: 'The 36 equally likely outcomes of rolling two dice. A, a sum of 7, takes the six blue cells on the anti-diagonal; B, doubles, takes the six amber cells on the main diagonal. No cell is in both, because a double always has an even sum, so A and B are disjoint. Axiom 3 then says the probability of A or B is the sum of the two: 6/36 + 6/36 = 12/36, exactly the 12 coloured cells.',
    }),
  };

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-probabilities-of-overlapping-events', name: `Adding probabilities of overlapping events`, errorAt: 0,
        what: `Two events can both happen, but the probability that at least one of them happens is found by adding their probabilities, as if Axiom 3 applied. The outcomes they share are then counted twice.`,
        wrong: [`Roll two dice, with $A$ = the first die shows 6 and $B$ = the second die shows 6.`, `$$P(A \\cup B) = P(A) + P(B)$$
$$= \\frac{6}{36} + \\frac{6}{36} = \\frac{12}{36} = \\frac{1}{3}$$`],
        right: [`The outcome $(6, 6)$ lies in both events, so its probability is subtracted once.`, `$$P(A \\cup B)$$
$$= P(A) + P(B) - P(A \\cap B)$$
$$= \\frac{6}{36} + \\frac{6}{36} - \\frac{1}{36} = \\frac{11}{36}$$`],
        why: `Axiom 3 is the first rule for combining events, and its condition, that the events share no outcome, is easy to drop when the events look unrelated.`,
        check: `Count outcomes directly. The pairs with at least one 6 fill one row and one column of the $6 \\times 6$ grid, which share one cell, so there are $6 + 6 - 1 = 11$ of them. With more rolls the sum gives itself away: adding $\\frac{1}{6}$ once for each of seven rolls gives $\\frac{7}{6}$, more than $1$, which breaks the bound $P(A) \\leq 1$.` },
      { id: 'assuming-outcomes-are-equally-likely', name: `Assuming outcomes are equally likely`, errorAt: 0,
        what: `The possible results of an experiment are listed, and each is given the same probability, one over the number of results. Nothing in the axioms says the results are equally likely, and often they are not.`,
        wrong: [`The sum of two dice takes the 11 values $2, 3, \\ldots, 12$, so
$$P(\\text{sum} = 7) = \\frac{1}{11}$$`],
        right: [`For fair dice the 36 ordered pairs of faces are equally likely. Six of them sum to 7, namely $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$, $(6, 1)$, so
$$P(\\text{sum} = 7) = \\frac{6}{36} = \\frac{1}{6}$$`],
        why: `For a single fair die or coin, every listed result really does have the same probability, and the habit carries over to results built from several outcomes.`,
        check: `Compare two results whose pairs are easy to count. A sum of 2 comes only from $(1, 1)$, while a sum of 7 comes from six pairs, so the two cannot have the same probability: $\\frac{1}{36}$ against $\\frac{6}{36}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Rule', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it says' },
    ],
    rows: [
      { name: 'Non-negativity', formula: '$P(A) \\ge 0$', says: 'no event can have a negative chance of occurring',
        sub: 'The first axiom holds for every event $A$, as [Axiom 1](!#axiom1) states.' },
      { name: 'Normalization', formula: '$P(\\Omega) = 1$', says: 'the whole sample space carries the full unit of probability',
        sub: 'The second axiom fixes the scale that every other probability is measured on ([Axiom 2](!#axiom2)).' },
      { name: 'Additivity for two disjoint events', formula: '$P(A \\cup B) = P(A) + P(B)$', says: 'mutually exclusive cases combine by simple addition',
        sub: 'The third axiom, for events with $A \\cap B = \\varnothing$, from [Axiom 3](!#axiom3).' },
      { name: 'Countable additivity', formula: '$\\displaystyle P\\!\\left(\\bigcup_{i=1}^{\\infty} A_i\\right) = \\sum_{i=1}^{\\infty} P(A_i)$', says: 'the same addition for any countable family of pairwise disjoint events',
        sub: 'The general form of [Axiom 3](!#axiom3), which lets probability handle infinite sample spaces.' },
      { name: 'Empty event', formula: '$P(\\emptyset) = 0$', says: 'the event that cannot occur has probability zero',
        sub: 'Follows from normalization plus additivity applied to $\\Omega$ and $\\emptyset$, as in [immediate consequences](!#consequences).' },
      { name: 'Complement', formula: '$P(A^c) = 1 - P(A)$', says: 'the probability left over once the event is accounted for',
        sub: 'Additivity applied to the disjoint union $A \\cup A^c = \\Omega$ ([immediate consequences](!#consequences)).' },
      { name: 'Monotonicity', formula: '$A \\subseteq B \\implies P(A) \\le P(B)$', says: 'an event inside another cannot be more likely',
        sub: 'The larger event splits into $A$ and $B \\setminus A$, both with non-negative probability, from [immediate consequences](!#consequences).' },
      { name: 'Bounds', formula: '$0 \\leq P(A) \\leq 1$', says: 'every probability lies between zero and one',
        sub: 'One of the two results [immediate consequences](!#consequences) writes out in symbols.' },
      { name: 'Union with overlap', formula: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', says: 'the union of any two events, disjoint or not',
        sub: 'Additivity on disjoint pieces plus a correction for counting the overlap twice; for disjoint events it reduces to Axiom 3 ([immediate consequences](!#consequences)).' },
    ],
  };

  return {
    props: {
      pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      axiomsTable,
      consequencesTable,
      assumeTable,
      overviewTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Probability Axioms: Foundation of Probability Theory | Learn Math Class",
        description: "Explore the three fundamental probability axioms that form the foundation of probability theory. Learn non-negativity, normalization, and additivity with clear explanations.",
        keywords: keyWords.join(", "),
        url: "/probability/axioms",
        name: "Probability Axioms"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function AxiomsPage({ pageTheorems,  formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  axiomsTable,
  consequencesTable,
  assumeTable,
  overviewTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "axioms" concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `A spinner lands on red, green or blue. Four people propose probabilities for it.`,
        content: [
          `Each proposal gives a number to every colour and to the event "red or green". Which of them could be probabilities at all?`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Only proposal A survives a check against what probability is supposed to mean.`,
        content: [
          ciTable('proposalTable'),
        ],
      },
      {
        id: 'fault',
        kind: 'instance',
        tone: 'break',
        lead: `Each failure breaks a different expectation: no negative chances, certainty counts as 1, separate cases add up.`,
        content: [
          `B gives blue a negative chance. In C the three colours — everything that can happen — total only $0.9$. In D, red and green cannot both occur, yet "red or green" does not get $0.5 + 0.3$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **probability axioms** are the three rules every probability assignment must satisfy: non-negativity, normalization ($P(\\Omega) = 1$) and additivity for disjoint events.`,
        formula: [
          `The foundations of probability are given by a small set of rules that every valid probability assignment must satisfy. These are known as the **probability axioms**. Each axiom expresses a basic constraint that reflects how probability is expected to behave.`,
          `**Non-negativity**  
Probabilities cannot be negative. Every event is assigned a value that is zero or greater.`,
          `**Normalization**  
The event that represents "something happens" — the entire sample space — is assigned probability one. This fixes the scale of probability.`,
          `**Additivity for Disjoint Events**  
When two events cannot occur together, the probability that one or the other occurs is the sum of their probabilities. Disjoint situations contribute separately to the total.`,
        ],
        footer: `So only proposal A is a valid assignment: B breaks non-negativity, C breaks normalization and D breaks additivity.`,
      },
      {
        id: 'kind',
        lead: `Every further rule of probability follows from these three.`,
        content: [
          `Together, these axioms define what it means for a probability assignment to be valid. All further probability rules are consequences of these basic constraints. The table below collects them in compact form — the formal statement, in standard [probability notation](!/math-symbols/probability), and the meaning behind each.`,
          <div key={'axioms1'} style={{width:'60%',margin:'auto'}} >
          <Image
          src='/probability/3 axioms of probability.jpg'
           alt="Description"
          width={600}
          height={600}
          />
          </div>,
          <DiagramFrame
            key={'feature-matrix-axioms-connections-other-probability-concepts-matrix'}
            id="axioms-connections-other-probability-concepts-matrix"
            title="Connections to Other Probability Concepts"
            source="/probability/axioms"
            related={false}
          >
            <FeatureMatrix data={fm_axiomsTable} />
          </DiagramFrame>,
          <div key={'unit-u_axioms_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_axioms_0 }} />,
        ],
      },
      {
        id: 'caveat',
        lead: `The axioms say which assignments are allowed, not which one is right.`,
        content: [
          `Proposal A passes, but so would $0.2$, $0.2$ and $0.6$. Choosing among valid assignments is the job of a [probability model](!/probability/models).`,
          `Each axiom is now stated separately.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers each axiom in turn, their immediate consequences, what they do not assume, how they lead to all probability rules, why they matter in practice, and their connections to other concepts.`,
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
        id:'why',
        title:sectionsContent.why.title,
        link:'',
        content:[
            sectionsContent.why.content,
            <div dangerouslySetInnerHTML={{ __html: probabilityConceptsData['axioms'].svg }}
            key={'pyramid'}
            style={{width:'80%',margin:'auto'}}
            />,
            sectionsContent.why.after,
           
        ]
    },
    // {
    //     id:'events',
    //     title:sectionsContent.events.title,
    //     link:'',
    //     content:[
    //         sectionsContent.events.content,
    //     ]
    // },
    {
        id:'axioms',
        title:sectionsContent.axioms.title,
        link:'',
        content:[
          <ConceptIntro key={'axioms-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'axiom1',
        title:sectionsContent.axiom1.title,
        link:'',
        content:[
            sectionsContent.axiom1.content,
            <Theorem key={'thm-axiom-nonnegativity'} id="axiom-nonnegativity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
            sectionsContent.axiom1.contentAfterRule1,
        ]
    },
    {
        id:'axiom2',
        title:sectionsContent.axiom2.title,
        link:'',
        content:[
          sectionsContent.axiom2.content,
          <Theorem key={'thm-axiom-normalization'} id="axiom-normalization" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.axiom2.contentAfterRule2,
        ]
    },
    {
        id:'axiom3',
        title:sectionsContent.axiom3.title,
        link:'',
        content:[
          sectionsContent.axiom3.content,
          <Theorem key={'thm-axiom-countable-additivity'} id="axiom-countable-additivity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.axiom3.contentAfterRule3,
                  <div key={'unit-disjoint'} dangerouslySetInnerHTML={{ __html: demoUnits.disjoint }} />,
          `With overlapping events the shared outcomes would be counted twice, which is why the axiom requires disjointness.`,
        ]
    },
    {
        id:'consequences',
        title:sectionsContent.consequences.title,
        link:'',
        content:[
          sectionsContent.consequences.content,
          <Theorem key={'thm-probability-bounds'} id="probability-bounds" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.consequences.contentAfterRule4,
          <Theorem key={'thm-complement-rule'} id="complement-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-difference-and-monotonicity'} id="difference-and-monotonicity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-addition-rule'} id="addition-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-prob-inclusion-exclusion'} id="prob-inclusion-exclusion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-boole-inequality'} id="boole-inequality" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-axioms-immediate-consequences-axioms-matrix-2'}
            id="axioms-immediate-consequences-axioms-matrix-2"
            title="Immediate Consequences of the Axioms"
            source="/probability/axioms"
            related={false}
          >
            <FeatureMatrix data={fm_consequencesTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'set-diagram-union-rule'}
            id="union-rule-two-dice"
            title="The union rule on two dice"
            source="/probability/axioms"
            related={false}
            before={'The two-dice example as a picture: the overlap of the two events is the single outcome $(6, 6)$, and the union rule takes it off once.'}
          >
            <SetDiagram data={unionRuleDiagram} variant="operations" theme={setDiagramTheme} />
          </DiagramFrame>,
          `@academic[punchline:The complement rule, monotonicity and the union rule are not extra assumptions: the three axioms already force them.]@`,
        ]
    },
    {
        id:'assume',
        title:sectionsContent.assume.title,
        link:'',
        content:[
          sectionsContent.assume.content,
          <DiagramFrame
            key={'feature-matrix-axioms-what-axioms-do-not-matrix'}
            id="axioms-what-axioms-do-not-matrix"
            title="What the Axioms Do  Not  Assume"
            source="/probability/axioms"
            related={false}
          >
            <FeatureMatrix data={fm_assumeTable} />
          </DiagramFrame>,
          `@academic[punchline:The axioms decide which assignments are allowed, not which one is right; fairness and independence are modeling choices.]@`,
        ]
    },
    {
        id:'practice',
        title:sectionsContent.practice.title,
        link:'',
        content:[
          sectionsContent.practice.content,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
          sectionsContent.connections.content,
          <DiagramFrame
            key={'concept-map-axioms-connections'}
            id="axioms-connections"
            title="Connections to Other Probability Concepts"
            source="/probability/axioms"
            related={false}
          >
            <ConceptMap data={cm_axiomsPath} variant="path" />
          </DiagramFrame>,
        ]
    },
    {
        id:'overview',
        title:sectionsContent.overview.title,
        link:'',
        content:[
          sectionsContent.overview.content,
          <DiagramFrame
            key={'feature-matrix-axioms-how-axioms-generate-probability-matrix'}
            id="axioms-how-axioms-generate-probability-matrix"
            title="How the Axioms Generate Probability Theory"
            source="/probability/axioms"
            related={false}
          >
            <FeatureMatrix data={fm_overviewTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="probability-axiom-formula-summary"
            title="Probability axioms and their consequences"
            source="/probability/axioms"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="probability-axiom-pitfalls"
            title="Common pitfalls with the axioms"
            source="/probability/axioms"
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
        title:`Probability Axioms FAQ`,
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
    // {
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Axioms</h1>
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