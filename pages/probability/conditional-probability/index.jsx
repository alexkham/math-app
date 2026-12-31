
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
//     'conditional probability',
//     'conditional probability formula',
//     'P(A|B)',
//     'probability given event',
//     'dependent events',
//     'conditional probability examples',
//     'restricted sample space',
//     'updating probabilities',
//     'conditional probability notation',
//     'joint probability',
//     'intersection of events',
//     'Bayes theorem foundation',
//     'conditional vs independence',
//     'conditional probability rules'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is conditional probability?",
//       answer: "Conditional probability describes how likely an event is once we know that another event has occurred. It represents a reassessment of uncertainty after information is taken into account, where all reasoning is carried out under the assumption that the condition is true. It models how probabilities change when the frame of reference shifts to a restricted situation."
//     },
//     obj2: {
//       question: "What is the conditional probability formula?",
//       answer: "The conditional probability formula is P(A|B) = P(A ∩ B) / P(B), where P(A|B) is the probability of event A given that event B has occurred. The numerator represents the part of A that is compatible with condition B, while the denominator accounts for working only inside B. This formula expresses how probabilities behave once the situation has been restricted by known information."
//     },
//     obj3: {
//       question: "How is conditional probability different from independence?",
//       answer: "Conditional probability describes how probabilities update when information is known, usually changing the probability. Independence is the special case where this shift does not occur - knowing one event happened provides no information about the other, so conditioning leaves probabilities unchanged. Independence means the update is unnecessary, not that conditioning doesn't apply."
//     },
//     obj4: {
//       question: "When do you use conditional probability?",
//       answer: "Conditional probability appears in 'given that' reasoning where information is stated explicitly, filtering where attention is restricted to cases meeting a criterion, sequential processes where earlier outcomes affect later ones, and classification problems where probabilities are evaluated within specific groups. It's required whenever probabilities must be reassessed after a condition becomes known."
//     },
//     obj5: {
//       question: "What are common mistakes with conditional probability?",
//       answer: "Common mistakes include: forgetting to restrict the situation properly and reasoning as if all outcomes were still possible, dividing by the wrong probability leading to incorrect normalization, confusing P(A|B) with P(B|A) which reverses the statement's meaning, and assuming independence implicitly without justification. Being explicit about what is known and what space is being considered helps avoid these errors."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Conditional Probability",
//       "description": "Learn conditional probability: how probabilities update with new information. Understand the P(A|B) formula, restricted sample spaces, and the difference between conditioning and independence.",
//       "url": "https://www.learnmathclass.com/probability/conditional-probability",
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
//         "name": "Conditional Probability"
//       },
//       "teaches": [
//         "How conditioning restricts the situation to a smaller set of possibilities",
//         "Conditional probability formula P(A|B) = P(A ∩ B) / P(B)",
//         "Visual representations using Venn diagrams and tree diagrams",
//         "Difference between conditional probability and independence",
//         "Common patterns where conditioning appears: given that, filtering, sequential processes",
//         "How conditional probability enables updating beliefs and inference",
//         "Common mistakes and how to avoid confusing P(A|B) with P(B|A)"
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
//           "name": "Conditional Probability",
//           "item": "https://www.learnmathclass.com/probability/conditional-probability"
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
// - [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B) = P(A \\cap B)/P(B)$
// - [Conditional PMF](!/probability/definitions#conditional_pmf) — $p_{X|Y}(x \\mid y)$ for discrete random variables
// - [Conditional PDF](!/probability/definitions#conditional_pdf) — $f_{X|Y}(x \\mid y)$ for continuous random variables
// - [Independent Events](!/probability/definitions#independent_events) — the case where conditioning changes nothing
// - [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, the numerator of the conditional formula
// - [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ being conditioned`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     conditioning:{
//       title:`Conditioning as Restricting the Situation`,
//       content:`
// When a condition is known, we no longer reason over all possible outcomes. The information tells us that only certain situations remain relevant, and everything outside that condition is discarded.

// From this point on, probabilities are evaluated **within** the condition. We are not changing the event itself — we are changing the context in which it is viewed. The situation is the same, but the frame of reference is smaller.

// This way of thinking explains why probabilities can change once information is known. Conditioning is not an extra rule added on top of probability; it is a shift in perspective caused by restricting attention to a specific part of what was originally possible.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     meaning:{
//       title:`Formal Meaning of Conditional Probability `,
//       content:`
// Conditional probability describes how likely an event is once we know that another event has occurred. It represents a reassessment of uncertainty after information is taken into account.

// The key idea is that the condition is treated as given. All reasoning is carried out under the assumption that this condition is true, and probabilities are evaluated relative to that restricted situation rather than the original one.

// This verbal description captures the essence of conditional probability before any symbols or formulas are introduced.
// `,
//       before:``,
//       after:``,
  
//     },
  
//     notation:{
  
//       title:`Useful Notation`,
//       content:`
// Before introducing the formula, we fix the symbols used to describe conditional probability:

// - $A$, $B$ — events  
// - $P(A)$, $P(B)$ — unconditional probabilities  
// - $P(A \\mid B)$ — probability of $A$ when $B$ is known to have occurred  
// - $A \\cap B$ — the event that both $A$ and $B$ occur  

// This notation allows us to express conditioning precisely and compactly in the next section.
// `,
//       before:``,
//       after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,
  
//     },
//     formula:{
  
//       title:`Conditional Probability Formula`,
//       content:`
// The idea of conditioning becomes precise through a simple normalization rule. When we restrict attention to situations where $B$ has occurred, probabilities must be rescaled so that they sum to one within that restricted context.

// This leads to the formula:

// $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$

// The numerator represents the part of $A$ that is compatible with the condition $B$.  
// The denominator accounts for the fact that we are now working only inside $B$.

// This formula does not introduce a new probability law — it expresses how probabilities behave once the situation has been restricted by known information.
// `,
//       before:``,
//       after:``,
  
//     },
//     visual:{
  
//       title:`Visual Representations`,
//       content:`
// Conditional probability becomes clearer when viewed geometrically or sequentially.

// **Venn diagram view:**  
// The condition $B$ restricts attention to a smaller region of the sample space. The probability of $A$ is then evaluated only within that region, as the proportion of the overlap $A \cap B$ relative to $B$ itself.

// **Tree diagram view:**  
// In a probability tree, conditioning corresponds to moving along a branch where a condition has already occurred. Probabilities along later branches are evaluated relative to that branch, not the entire tree.

// These visual perspectives reinforce the idea that conditioning is a change of viewpoint, not a change in the underlying events.
// `,
//       before:``,
//       after:``,
  
//     },
//     examples:{
  
//       title:`Examples`,
//       content:`
// **1. Information Changes the Probability**  
// Suppose $A$ is "a randomly chosen person has a university degree" and $B$ is "the person is over 40."  
// The probability of $A$ evaluated after knowing $B$ may differ from the overall probability of $A$, because the condition changes the relevant group.

// **2. No Change Under Conditioning**  
// If $A$ is "tomorrow is sunny" and $B$ is "a fair coin lands heads today," knowing $B$ has no effect on how we evaluate $A$. In this case, conditioning does not change the probability, illustrating a link to independence.

// **3. Sequential Situations**  
// Consider drawing two cards from a deck without replacement. Let $A$ be "the second card is an ace" and $B$ be "the first card is an ace."  
// Knowing whether $B$ occurred changes how we evaluate $A$, because the situation after the first draw is different from the original one.

// These examples show how conditional probability reflects the impact of information on how uncertainty is assessed.
// `,
//       before:``,
//       after:``,
  
//     },
//     independence:{
  
//       title:`Conditional Probability vs Independence`,
//       content:`
// Conditioning usually changes probabilities, because new information restricts the situation we are considering. Once a condition is known, the frame of reference shifts, and probabilities are re-evaluated within that restricted context.

// Independence is the special case where this shift does **not** occur. If events are independent, then knowing that one event happened provides no information about the other. In that case, conditioning leaves probabilities unchanged.

// This contrast is crucial:  
// - **Conditional probability** describes how probabilities **update** when information is known.  
// - **Independence** describes when such an update is unnecessary.

// Understanding this distinction prevents a common mistake — assuming probabilities should change just because a condition is mentioned, or assuming independence without justification.
// `,
//       before:``,
//       after:``,
  
//     },
//     patterns:{
  
//       title:`Common Patterns Where Conditioning Appears`,
//       content:`
// Conditional probability shows up naturally in many recurring situations.

// One common pattern is **"given that…"** reasoning, where information is stated explicitly and probabilities must be evaluated under that condition. Another is **filtering**, where attention is restricted to cases that meet a certain criterion before any assessment is made.

// Conditioning also appears in **sequential processes**, where earlier outcomes affect how later ones are viewed, and in **classification problems**, where probabilities are evaluated within specific groups or categories.

// Recognizing these patterns helps identify when conditional probability is required, even if the word "given" is not explicitly used.
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
  
//       title:`Common Mistakes`,
//       content:`
// Conditional probability is often misapplied, even in simple situations.

// A frequent mistake is forgetting to restrict the situation properly and continuing to reason as if all outcomes were still possible. Another common error is dividing by the wrong probability, which leads to incorrect normalization.

// Confusing $P(A \\mid B)$ with $P(B \\mid A)$ is especially widespread and can completely reverse the meaning of a statement. It is also common to assume independence implicitly, treating conditioning as irrelevant without justification.

// Being explicit about what is known and what space is being considered helps avoid these errors.
// `,
//       before:``,
//       after:``,
  
//     },
//     why:{
  
//       title:`Why Conditional Probability Matters`,
//       content:`
// Conditional probability is the mechanism by which probability responds to information. It models learning, observation, and the updating of beliefs as new facts become known.

// This idea lies at the heart of inference, decision-making, and prediction. It underpins statistical reasoning, risk assessment, and data analysis, where conclusions must be drawn in the presence of partial information.

// Without conditional probability, probability theory would be unable to describe how uncertainty evolves when knowledge changes.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// Conditional probability connects directly to many central ideas in probability.

// - **Events** provide the objects being conditioned on.  
// - **Independence** describes when conditioning has no effect.  
// - **Total probability** combines conditional probabilities across cases.  
// - **Chain rule** builds joint probabilities from conditional ones.  
// - **Bayes theorem** inverts conditional probabilities to update beliefs.  
// - **Random variables and distributions** extend conditioning to numerical outcomes.

// Understanding conditional probability clarifies how these concepts fit together into a single coherent framework.
// `,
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
//     title: "Probability When a Condition Is Known",
//     content: `
// In many situations, probabilities do not stay fixed. Once new information becomes available, how we assess a situation can change. Knowing that something has already happened often reshapes how we view what can happen next.

// Conditional probability captures this shift in perspective. It reflects how uncertainty is evaluated **after** a condition is known, when attention is restricted to a smaller set of possibilities. This idea appears naturally whenever information arrives, observations are made, or situations unfold step by step.

// The rest of the page explains how this change of viewpoint works, how it is expressed formally, and how it connects to other central ideas in probability.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Conditional Probability: P(A|B) Formula and Examples | Learn Math Class",
//         description: "Learn conditional probability: how probabilities update with new information. Understand the P(A|B) formula, restricted sample spaces, and the difference between conditioning and independence.",
//         keywords: keyWords.join(", "),
//         url: "/probability/conditional-probability",
//         name: "Conditional Probability"
//       }
//     }
//   }
// }

// export default function ConditionalProbabilityPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'conditioning',
//         title:sectionsContent.conditioning.title,
//         link:'',
//         content:[
//             sectionsContent.conditioning.content,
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
//         id:'independence',
//         title:sectionsContent.independence.title,
//         link:'',
//         content:[
//           sectionsContent.independence.content,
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
//         id:'mistakes',
//         title:sectionsContent.mistakes.title,
//         link:'',
//         content:[
//           sectionsContent.mistakes.content,
//         ]
//     },
//     {
//         id:'why',
//         title:sectionsContent.why.title,
//         link:'',
//         content:[
//           sectionsContent.why.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Conditional Probability</h1>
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



// tables-optimized: v4 | 2026-05-23 | 4 tables (examples comparison, patterns aggregation, mistakes aggregation, overview summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderOutcomeGrid from '@/app/utils/illustrations/probability/outcomes/outcomeGrid'
import conditionalTreeDiagrams from '@/app/components/probability/conditional-probability-demo/conditionalTreeDiagrams'
import partitionVennDiagrams from '@/app/components/probability/conditional-probability-demo/partitionVennDiagrams'
import contingencyTableDiagrams from '@/app/components/probability/conditional-probability-demo/contingencyTableDiagrams'
import FormulaAnatomy from '@/app/components/infographics/FormulaAnatomy/FormulaAnatomy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Conditional probability P(A | B) measures the chance of A once you know that B happened. The page explains conditioning as restricting the sample space, gives the formula and notation, shows tree and table representations with examples, contrasts conditioning with independence, and lists the common mistakes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="8" width="68" height="48" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><circle cx="32" cy="32" r="16" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><circle cx="48" cy="32" r="16" fill="none" stroke="#854F0B" stroke-width="1.2"/><defs><clipPath id="pcB"><circle cx="48" cy="32" r="16"/></clipPath></defs><g clip-path="url(#pcB)"><circle cx="32" cy="32" r="16" fill="#FAC775"/></g><circle cx="32" cy="32" r="16" fill="none" stroke="#185FA5" stroke-width="1.2"/><circle cx="48" cy="32" r="16" fill="none" stroke="#854F0B" stroke-width="1.4"/><text x="22" y="30" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="58" y="30" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">B</text><text x="40" y="70" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">P(A | B)</text></svg>`,
}

// SetDiagram (operations + probability + conditions) 2026-11-15: the page's two-dice example, A = first die even (18 of 36), B = sum 8 (5 of 36), both = 3 of 36.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const bothDirectionsDiagram = {
  labels: { elementsThat: 'Outcomes where' },
  sets: [{ id: 'A' }, { id: 'B' }],
  regionNames: { A: 'only $A$', AB: 'both $A$ and $B$', B: 'only $B$', '': 'neither' },
  given: 'Two dice, 36 outcomes: $A$ = first die even, $B$ = sum $8$. Each region shows its probability.',
  initial: 'a',
  operations: [
    { id: 'a', name: 'First die even', notation: '$A$', regions: ['A', 'AB'], rule: 'the first die is even',
      prob: { calc: '$\\frac{18}{36} = \\frac{1}{2}$' } },
    { id: 'b', name: 'Sum 8', notation: '$B$', regions: ['AB', 'B'], rule: 'the sum is $8$',
      prob: { calc: '$\\frac{5}{36}$' } },
    { id: 'both', name: 'Both', notation: '$A \\cap B$', regions: ['AB'], rule: 'the first die is even and the sum is $8$: (2,6), (4,4), (6,2)',
      prob: { calc: '$\\frac{3}{36} = \\frac{1}{12}$' } },
  ],
  probability: {
    regions: { A: 15 / 36, AB: 3 / 36, B: 2 / 36, '': 16 / 36 },
    conditions: [
      { id: 'b', label: 'given $B$', notation: '$B$', regions: ['AB', 'B'], sets: ['B'],
        note: 'With $A$ selected: $P(A \\mid B) = \\frac{3/36}{5/36} = \\frac{3}{5}$, against $P(A) = \\frac{1}{2}$.' },
      { id: 'a', label: 'given $A$', notation: '$A$', regions: ['A', 'AB'], sets: ['A'],
        note: 'With $B$ selected: $P(B \\mid A) = \\frac{3/36}{18/36} = \\frac{1}{6}$, against $P(B) = \\frac{5}{36}$.' },
    ],
  },
};
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_conditionalPath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"before":[{"name":"Events","href":"/probability/events#conditional","why":"the objects being conditioned on"}],"target":{"kicker":"This page","name":"Conditional probability","text":"Shows how these concepts fit together into a single framework."},"after":[{"name":"Independence","href":"/probability/independence#meaning","why":"when conditioning has no effect"},{"name":"Total probability","href":"/probability/total-probability#cases","why":"combines conditional probabilities across cases"},{"name":"Chain rule","href":"/probability/rules#multy","why":"builds joint probabilities from conditional ones"},{"name":"Bayes theorem","href":"/probability/bayes-theorem","why":"inverts conditional probabilities to update beliefs"},{"name":"Random variables","href":"/probability/random-variables","why":"conditioning extended to numerical outcomes"},{"name":"Distributions","href":"/probability/distributions","why":"conditioning extended to numerical outcomes"}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table overviewTable ("Overview of Conditional Probability"); converted from the table's own cells.
const fm_overviewTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"What it captures","type":"text"},{"id":"c2","name":"Key point","type":"text"}],"items":[{"id":"r1","name":"Meaning","values":{"c1":"reassessment of uncertainty when a condition is known","c2":"the condition becomes the new frame of reference"}},{"id":"r2","name":"Formula","values":{"c1":"P(A|B) = P(A ∩ B) ⁄ P(B)","c2":"renormalize so probabilities sum to 1 inside B"}},{"id":"r3","name":"Numerator","values":{"c1":"the [intersection](!/probability/definitions#intersection_of_sets) A ∩ B","c2":"only the part of A compatible with B contributes"}},{"id":"r4","name":"Denominator","values":{"c1":"total probability mass of B","c2":"requires P(B) > 0 for the expression to be defined"}},{"id":"r5","name":"[Independence](!/probability/definitions#independent_events) test","values":{"c1":"P(A|B) = P(A)","c2":"conditioning produces no shift in probability"}},{"id":"r6","name":"Asymmetry","values":{"c1":"P(A|B) ≠ P(B|A) in general","c2":"which event is the condition matters for the meaning"}}]};

// FeatureMatrix 2026-11-14: replaces the table mistakesTable ("Common Mistakes"); converted from the table's own cells.
const fm_mistakesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"What goes wrong","type":"text"},{"id":"c2","name":"Correct approach","type":"text"}],"items":[{"id":"r1","name":"Not restricting the situation","values":{"c1":"reasoning continues as if all original outcomes were still possible","c2":"recompute everything inside B; outcomes outside B are discarded"}},{"id":"r2","name":"Dividing by the wrong probability","values":{"c1":"numerator is right but denominator uses P(A) or some other quantity","c2":"denominator is always P(B), the probability of the condition"}},{"id":"r3","name":"Confusing P(A|B) with P(B|A)","values":{"c1":"the statement is reversed and its meaning changes entirely","c2":"identify which event sits after the bar (the condition) vs before it (the target)"}},{"id":"r4","name":"Implicit [independence](!/probability/definitions#independent_events) assumption","values":{"c1":"conditioning is treated as irrelevant without checking","c2":"verify P(A|B) = P(A) before treating events as independent"}}]};

// FeatureMatrix 2026-11-14: replaces the table patternsTable ("Common Patterns Where Conditioning Appears"); converted from the table's own cells.
const fm_patternsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Pattern","features":[{"id":"c1","name":"Recognition signal","type":"text"},{"id":"c2","name":"What gets restricted","type":"text"},{"id":"c3","name":"Example trigger","type":"text"}],"items":[{"id":"r1","name":"\"Given that\" reasoning","values":{"c1":"explicit words: \"given\", \"knowing\", \"assuming\"","c2":"reasoning takes place inside the stated condition","c3":"\"given that the test is positive…\""}},{"id":"r2","name":"Filtering","values":{"c1":"a subgroup is selected before any assessment","c2":"attention to cases meeting a criterion","c3":"\"among students who passed…\""}},{"id":"r3","name":"Sequential processes","values":{"c1":"step-by-step where earlier outcomes affect later ones","c2":"the state after step k affects step k+1","c3":"second card drawn after the first is removed"}},{"id":"r4","name":"Classification","values":{"c1":"probabilities evaluated within a group or category","c2":"the group of interest is the new sample space","c3":"\"among customers in segment X…\""}}]};

// FeatureMatrix 2026-11-14: replaces the table examplesTable ("Examples"); converted from the table's own cells.
const fm_examplesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Setup (events A, B)","features":[{"id":"c1","name":"Effect of knowing B","type":"text"},{"id":"c2","name":"Why","type":"text"},{"id":"c3","name":"Behavior shown","type":"text"}],"items":[{"id":"r1","name":"A: has a degree; B: over 40","values":{"c1":"P(A|B) ≠ P(A)","c2":"condition selects a different group with different proportions","c3":"information changes the probability"}},{"id":"r2","name":"A: tomorrow is sunny; B: coin lands heads today","values":{"c1":"P(A|B) = P(A)","c2":"the events are unrelated; knowing B reveals nothing about A","c3":"[independence](!/probability/definitions#independent_events)"}},{"id":"r3","name":"A: second card is an ace; B: first card is an ace (no replacement)","values":{"c1":"P(A|B) ≠ P(A)","c2":"after B, the deck composition has changed","c3":"sequential dependence"}}]};

// MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word into the MistakeFix data (trace layout).
const pitfallData = {
  mistakes: [
    { id: 'using-the-complement-of-the-condition', name: `Using the complement of the condition`, errorAt: 0,
      what: `The complement rule is applied on the wrong side of the bar. Instead of the event, the condition is replaced by its complement, and the two conditional probabilities are expected to add to $1$.`,
      wrong: [`With two dice, $P(\\text{first even} \\mid \\text{sum } 8) = \\frac{3}{5}$, so $P(\\text{first even} \\mid \\text{sum not } 8)$ is taken as $1 - \\frac{3}{5} = \\frac{2}{5}$.`],
      right: [`The 31 outcomes with a sum other than 8 include 15 with an even first die, so $P(\\text{first even} \\mid \\text{sum not } 8) = \\frac{15}{31}$. The number $\\frac{2}{5}$ belongs to the complement of the event inside the same condition: 2 of the 5 outcomes with sum 8, (3,5) and (5,3), have an odd first die, so $P(\\text{first odd} \\mid \\text{sum } 8) = \\frac{2}{5}$.`],
      why: `The rule $P(A^c) = 1 - P(A)$ is first learned without a bar, and once a bar appears it is not obvious which side the complement belongs on. Only the left side can be complemented this way; the right side fixes the restricted situation.`,
      check: `Two conditional probabilities add to $1$ only when they are measured inside the same condition. Probabilities under different conditions must instead average back to the unconditional value: $\\frac{5}{36} \\cdot \\frac{3}{5} + \\frac{31}{36} \\cdot \\frac{15}{31} = \\frac{3}{36} + \\frac{15}{36} = \\frac{1}{2} = P(\\text{first even})$.` },
  ],
};
const pitfallClosing = `The complement rule works on the left of the bar only: $P(A^c \\mid B) = 1 - P(A \\mid B)$, while changing the condition changes the whole restricted situation. Probabilities under complementary conditions average back to the unconditional probability instead, which catches the slip.`;



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite", here: "#formula" },
      { skill: "Find the probability of A and B for dependent events", href: "/probability/methods/multiplication-rule-dependent", desc: "Multiply the first probability by the second one, worked out after the first has happened.", level: "composite", here: "#patterns" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Use Bayes' theorem", href: "/probability/methods/bayes-theorem", desc: "Reverse a conditional probability: from P(evidence given cause) to P(cause given evidence).", level: "composite" },
      { skill: "Find probabilities from a two-way table", href: "/probability/methods/contingency-tables", desc: "Joint, marginal and conditional probabilities: pick the right cell and the right total.", level: "composite" },
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite" },
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite" },
      { skill: "Solve urn and ball-drawing problems", href: "/probability/methods/urn-problems", desc: "Colored balls drawn from a bag, with or without replacement: multiply step by step or count combinations.", level: "applied" },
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
  const { pageTheorems } = await getPageRuleData('/probability/conditional-probability')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/conditional-probability')

  const keyWords = [
    'conditional probability',
    'conditional probability formula',
    'P(A|B)',
    'probability given event',
    'dependent events',
    'conditional probability examples',
    'restricted sample space',
    'updating probabilities',
    'conditional probability notation',
    'joint probability',
    'intersection of events',
    'Bayes theorem foundation',
    'conditional vs independence',
    'conditional probability rules'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // examples — comparison: the three examples show three distinct behaviors
  const examplesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Setup (events A, B)</th>
      <th style="${tableHeaders.comparison}">Effect of knowing B</th>
      <th style="${tableHeaders.comparison}">Why</th>
      <th style="${tableHeaders.comparison}">Behavior shown</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A: has a degree; B: over 40</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A|B) ≠ P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">condition selects a different group with different proportions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">information changes the probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A: tomorrow is sunny; B: coin lands heads today</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A|B) = P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the events are unrelated; knowing B reveals nothing about A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/definitions#independent_events" style="${linkStyle}">independence</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A: second card is an ace; B: first card is an ace (no replacement)</td>
      <td style="padding: 12px 15px; color: #34495e;">P(A|B) ≠ P(A)</td>
      <td style="padding: 12px 15px; color: #34495e;">after B, the deck composition has changed</td>
      <td style="padding: 12px 15px; color: #34495e;">sequential dependence</td>
    </tr>
  </tbody>
</table>
`

  // patterns — aggregation: when conditional probability appears
  const patternsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Pattern</th>
      <th style="${tableHeaders.aggregation}">Recognition signal</th>
      <th style="${tableHeaders.aggregation}">What gets restricted</th>
      <th style="${tableHeaders.aggregation}">Example trigger</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;Given that&quot; reasoning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit words: &quot;given&quot;, &quot;knowing&quot;, &quot;assuming&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reasoning takes place inside the stated condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;given that the test is positive…&quot;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Filtering</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a subgroup is selected before any assessment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">attention to cases meeting a criterion</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;among students who passed…&quot;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sequential processes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">step-by-step where earlier outcomes affect later ones</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the state after step k affects step k+1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">second card drawn after the first is removed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Classification</td>
      <td style="padding: 12px 15px; color: #34495e;">probabilities evaluated within a group or category</td>
      <td style="padding: 12px 15px; color: #34495e;">the group of interest is the new sample space</td>
      <td style="padding: 12px 15px; color: #34495e;">&quot;among customers in segment X…&quot;</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: common errors and corrections
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">What goes wrong</th>
      <th style="${tableHeaders.aggregation}">Correct approach</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Not restricting the situation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reasoning continues as if all original outcomes were still possible</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">recompute everything inside B; outcomes outside B are discarded</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Dividing by the wrong probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerator is right but denominator uses P(A) or some other quantity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">denominator is always P(B), the probability of the condition</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing P(A|B) with P(B|A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the statement is reversed and its meaning changes entirely</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify which event sits after the bar (the condition) vs before it (the target)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Implicit <a href="/probability/definitions#independent_events" style="${linkStyle}">independence</a> assumption</td>
      <td style="padding: 12px 15px; color: #34495e;">conditioning is treated as irrelevant without checking</td>
      <td style="padding: 12px 15px; color: #34495e;">verify P(A|B) = P(A) before treating events as independent</td>
    </tr>
  </tbody>
</table>
`

  // overview — summary capstone: framework reference card
  const overviewTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">What it captures</th>
      <th style="${tableHeaders.summary}">Key point</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Meaning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reassessment of uncertainty when a condition is known</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the condition becomes the new frame of reference</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A|B) = P(A ∩ B) ⁄ P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">renormalize so probabilities sum to 1 inside B</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Numerator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the <a href="/probability/definitions#intersection_of_sets" style="${linkStyle}">intersection</a> A ∩ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only the part of A compatible with B contributes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Denominator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">total probability mass of B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires P(B) &gt; 0 for the expression to be defined</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/definitions#independent_events" style="${linkStyle}">Independence</a> test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A|B) = P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conditioning produces no shift in probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Asymmetry</td>
      <td style="padding: 12px 15px; color: #34495e;">P(A|B) ≠ P(B|A) in general</td>
      <td style="padding: 12px 15px; color: #34495e;">which event is the condition matters for the meaning</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — the definition, the
  // formula, vs independence, where conditioning appears, common mistakes.
  // Replaced with the specific traps the notation section catalogues.
  // Independence vs disjointness defers to /probability/independence, and
  // the P(A, B) comma form to /probability/joint-probability.
  // FAQ pass 2026-10-31: kept all five. Added the complement-of-the-condition
  // trap (pitfall box and worked mistake, no heading asks it), the
  // both-ways fact box under the formula, and the "at least one six" versus
  // "first die is six" fact box under Common Patterns.
  const faqQuestions = {
    obj1: {
      question: "Is P(A|B) the same as P(B|A)?",
      answer: "No, and swapping them reverses the claim entirely. The probability of having a disease given a positive test and the probability of a positive test given the disease are different numbers, often wildly so. The first depends on how common the disease is; the second does not. Converting between them is what [Bayes' theorem](!/probability/bayes-theorem) is for.",
      sectionId: "notation"
    },
    obj2: {
      question: "Does the vertical bar in P(A|B) mean division?",
      answer: "No. The bar reads “given” and marks which world the probability is measured in — everything to its right is assumed to have happened. Division does appear in the formula P(A|B) = P(A ∩ B)/P(B), but that comes from the definition, not from the bar. The same stroke means “such that”, “divides”, and absolute value elsewhere.",
      sectionId: "notation"
    },
    obj3: {
      question: "What is the difference between P(A and B) and P(A given B)?",
      answer: "The denominator. P(A ∩ B) measures the overlap against the whole sample space; P(A|B) measures that same overlap against B alone. They share a numerator and differ only in what counts as everything. That is why P(A|B) = P(A ∩ B)/P(B) — dividing by P(B) rescales the overlap so that B becomes the new total.",
      sectionId: "formula"
    },
    obj4: {
      question: "What happens if the conditioning event has probability zero?",
      answer: "P(A|B) is undefined. The formula divides by P(B), so the condition must satisfy P(B) > 0 — you cannot restrict attention to a world that never occurs. The multiplicative form P(A ∩ B) = P(A)P(B) survives in that case, which is one reason independence is often stated that way rather than with a bar.",
      sectionId: "formula"
    },
    obj5: {
      question: "How do you condition on more than one event?",
      answer: "Stack the conditions on the right of the bar, joined by intersection: P(A | B ∩ C) is the probability of A once both B and C are assumed to have happened. The restricted world simply shrinks further. Everything on the right is treated as known; only what stands to the left is being measured.",
      sectionId: "notation"
    },
    obj6: {
      question: "Do P(A|B) and P(A|not B) add up to 1?",
      answer: "No, they are measured inside two different conditions, so nothing makes them sum to 1. With two dice, $P(\\text{first even} \\mid \\text{sum } 8) = \\frac{3}{5}$ and $P(\\text{first even} \\mid \\text{sum not } 8) = \\frac{15}{31}$, which add to $\\frac{168}{155}$. The pair that does sum to 1 is $P(A \\mid B) + P(A^c \\mid B)$. Across conditions the two values instead average back to $P(A)$, weighted by $P(B)$ and $P(B^c)$.",
      sectionId: "mistakes"
    },
    obj7: {
      question: "If B makes A more likely, does A make B more likely too?",
      answer: "Yes, always, when both events have positive probability. $P(A \\mid B) > P(A)$ multiplies out to $P(A \\cap B) > P(A)\\,P(B)$, and so does $P(B \\mid A) > P(B)$, so the two statements are one inequality. With two dice, a sum of 8 raises the chance of an even first die from $\\frac{1}{2}$ to $\\frac{3}{5}$, and an even first die raises the chance of a sum of 8 from $\\frac{5}{36}$ to $\\frac{1}{6}$.",
      sectionId: "formula"
    },
    obj8: {
      question: "Why do “at least one die is a six” and “the first die is a six” give different answers?",
      answer: "Because the two conditions keep different outcomes. “At least one six” keeps 11 of the 36 pairs, the last row and the last column, and only (6,6) among them is a double six, so the probability of two sixes is $\\frac{1}{11}$. “The first die is a six” keeps just the 6 pairs of one row, giving $\\frac{1}{6}$. The exact wording of the information fixes the restricted sample space, and with it the answer.",
      sectionId: "patterns"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Conditional Probability",
      "description": "Learn conditional probability: how probabilities update with new information. Understand the P(A|B) formula, restricted sample spaces, and the difference between conditioning and independence.",
      "url": "https://www.learnmathclass.com/probability/conditional-probability",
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
        "name": "Conditional Probability"
      },
      "teaches": [
        "How conditioning restricts the situation to a smaller set of possibilities",
        "Conditional probability formula P(A|B) = P(A ∩ B) / P(B)",
        "Visual representations using Venn diagrams and tree diagrams",
        "Difference between conditional probability and independence",
        "Common patterns where conditioning appears: given that, filtering, sequential processes",
        "How conditional probability enables updating beliefs and inference",
        "Common mistakes and how to avoid confusing P(A|B) with P(B|A)"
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
          "name": "Conditional Probability",
          "item": "https://www.learnmathclass.com/probability/conditional-probability"
        }
      ]
    }
  }

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B) = P(A \\cap B)/P(B)$
- [Conditional PMF](!/probability/definitions#conditional_pmf) — $p_{X|Y}(x \\mid y)$ for discrete random variables
- [Conditional PDF](!/probability/definitions#conditional_pdf) — $f_{X|Y}(x \\mid y)$ for continuous random variables
- [Independent Events](!/probability/definitions#independent_events) — the case where conditioning changes nothing
- [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, the numerator of the conditional formula
- [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ being conditioned`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    conditioning:{
      title:`Conditioning as Restricting the Situation`,
      content:`@fact[sum-seven-says-nothing-about-first-die]@

When a condition is known, we no longer reason over all possible outcomes. The information tells us that only certain situations remain relevant, and everything outside that condition is discarded.

From this point on, probabilities are evaluated **within** the condition. We are not changing the event itself — we are changing the context in which it is viewed. The situation is the same, but the frame of reference is smaller.

This way of thinking explains why probabilities can change once information is known. Conditioning is not an extra rule added on top of probability; it is a shift in perspective caused by restricting attention to a specific part of what was originally possible.
`,
      before:``,
      after:``,
  
  
    },
    meaning:{
      title:`Formal Meaning of Conditional Probability `,
      content:`
Conditional probability describes how likely an event is once we know that another event has occurred. It represents a reassessment of uncertainty after information is taken into account.

The key idea is that the condition is treated as given. All reasoning is carried out under the assumption that this condition is true, and probabilities are evaluated relative to that restricted situation rather than the original one.

This verbal description captures the essence of conditional probability before any symbols or formulas are introduced.
`,
      before:``,
      after:``,
  
    },
  
    notation:{

      title:`Conditional Probability Notation`,
      lead:`One vertical stroke changes everything it stands in: inside $P(\\cdot)$ it means "given". The bar is not an operation and not a division — it marks which world the probability is being measured in. All the marks here are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$P(\\cdot)$ and the event letters come from the [probability function](!/probability/probability-function#notation); $\\cap$, $\\cup$ and complements from [set operations](!/set-theory/operations#notation); the sample space $\\Omega$ from [sample space notation](!/probability/sample-space#notation).`,
      entries:[
        {
          id:'given-bar',
          tex:`$P(A \\mid B)$`,
          read:`the probability of A given B`,
          means:`The bar reads "given": everything to its right is assumed to have happened, and the probability of what stands to its left is measured inside that restricted world — **Conditioning as Restricting the Situation** above draws the picture. The bar belongs to the notation, not to the arithmetic.`,
          cases:`The condition can be any event with $P(B) > 0$; chained conditions stack on the same side, $P(A \\mid B \\cap C)$, and the [formula](!/probability/conditional-probability#formula) below turns the bar into a ratio — the division happens because of the definition, not because the bar divides.`,
          confusedWith:`$P(B \\mid A)$. Swapping the sides reverses the statement completely — "probability of disease given a positive test" versus "probability of a positive test given disease" — the confusion **Common Mistakes** below singles out, and the reason [Bayes' theorem](!/probability/bayes-theorem) exists.`,
          sameGlyphElsewhere:`The stroke's fifth career: "such that" in [set-builder braces](!/set-theory/basics#2), "divides" in [number theory](!/arithmetic/divisibility#2), and doubled as the [absolute value](!/algebra/equations/absolute-value#notation) and [cardinality](!/set-theory/cardinality#notation) fences — position and company decide which job it holds.`,
        },
        {
          id:'joint-intersection',
          tex:`$P(A \\cap B)$`,
          read:`the probability of A and B`,
          means:`The joint probability: the intersection names the event that both occur, so $P(A \\cap B)$ measures the overlap — the numerator of the conditional formula, and the quantity the bar is silent about.`,
          alsoWritten:`$P(A, B)$ — the comma form, standard once several variables are in play, and $P(AB)$ by juxtaposition in older and applied texts; all three name the same overlap.`,
          confusedWith:`The conditional. $P(A \\cap B)$ measures inside the whole sample space while $P(A \\mid B)$ measures inside $B$ alone — the same numerator, different denominators, which is exactly what the formula makes explicit.`,
        },
        {
          id:'independence-statement',
          tex:`$P(A \\mid B) = P(A)$`,
          read:`conditioning on B changes nothing`,
          means:`Independence written as a non-event: knowing $B$ leaves $A$'s probability untouched. The equation is the notation — there is no dedicated symbol in elementary work, as **Conditional Probability vs Independence** below explains.`,
          cases:`The multiplicative form $P(A \\cap B) = P(A)P(B)$ says the same thing without a bar, and survives when $P(B) = 0$ makes the conditional undefined; advanced texts abbreviate the relation as $A \\perp B$, borrowing the [perpendicularity mark](!/linear-algebra/orthogonality/inner-product#notation).`,
          confusedWith:`Disjointness. Mutually exclusive events satisfy $P(A \\cap B) = 0$, which makes them maximally **dependent** — knowing one occurred rules the other out; independence and exclusivity are near-opposites wearing similar-looking equations.`,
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
  
      title:`Conditional Probability Formula`,
      content:`
The idea of conditioning becomes precise through a simple normalization rule. When we restrict attention to situations where $B$ has occurred, probabilities must be rescaled so that they sum to one within that restricted context.

This leads to the formula:

@academic[formula_callout:Conditional Probability
$$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$$
/probability/formulas#conditional_probability]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The numerator represents the part of $A$ that is compatible with the condition $B$.  
The denominator accounts for the fact that we are now working only inside $B$.

This formula does not introduce a new probability law — it expresses how probabilities behave once the situation has been restricted by known information.

To compute conditional probabilities from your own contingency table, use the [conditional probability calculator](!/probability/calculators/conditional-probability).
`,
      before:``,
      after:``,
  
    },
    visual:{
  
      title:`Visual Representations`,
      content:`
Conditional probability becomes clearer when viewed geometrically or sequentially.

**Venn diagram view:**  
The condition $B$ restricts attention to a smaller region of the sample space. The probability of $A$ is then evaluated only within that region, as the proportion of the overlap $A \\cap B$ relative to $B$ itself.

**Tree diagram view:**  
In a probability tree, conditioning corresponds to moving along a branch where a condition has already occurred. Probabilities along later branches are evaluated relative to that branch, not the entire tree.

These visual perspectives reinforce the idea that conditioning is a change of viewpoint, not a change in the underlying events.
`,
      before:``,
      after:``,
  
    },
    examples:{
  
      title:`Examples`,
      content:`
**1. Information Changes the Probability**  
Suppose $A$ is "a randomly chosen person has a university degree" and $B$ is "the person is over 40."  
The probability of $A$ evaluated after knowing $B$ may differ from the overall probability of $A$, because the condition changes the relevant group.

**2. No Change Under Conditioning**  
If $A$ is "tomorrow is sunny" and $B$ is "a fair coin lands heads today," knowing $B$ has no effect on how we evaluate $A$. In this case, conditioning does not change the probability, illustrating a link to independence.

**3. Sequential Situations**  
Consider drawing two cards from a deck without replacement. Let $A$ be "the second card is an ace" and $B$ be "the first card is an ace."  
Knowing whether $B$ occurred changes how we evaluate $A$, because the situation after the first draw is different from the original one.

@academic[pitfall,aside:true,width:35%:Ignoring the first draw
Taking $P(A \\mid B) = \\frac{4}{52} = \\frac{1}{13}$ treats the two draws as independent, as if the first ace went back into the deck. Given that the first card is an ace, 51 cards remain and 3 of them are aces, so $P(A \\mid B) = \\frac{3}{51} = \\frac{1}{17}$.
[Read more](!#mistakes)]@

In the card example the condition is not a filter applied after the fact; it is a change in the deck itself. The first draw removes a card, so the second card is drawn from a different collection than the first, and what that collection holds depends on whether $B$ occurred.

These examples show how conditional probability reflects the impact of information on how uncertainty is assessed. The table below sets them side by side so the three distinct behaviors — change, no change, and sequential dependence — can be compared directly.
`,
      before:``,
      after:``,
  
    },
    independence:{
  
      title:`Conditional Probability vs Independence`,
      content:`
Conditioning usually changes probabilities, because new information restricts the situation we are considering. Once a condition is known, the frame of reference shifts, and probabilities are re-evaluated within that restricted context.

Independence is the special case where this shift does **not** occur. If events are independent, then knowing that one event happened provides no information about the other. In that case, conditioning leaves probabilities unchanged.

This contrast is crucial:  
- **Conditional probability** describes how probabilities **update** when information is known.  
- **Independence** describes when such an update is unnecessary.

Understanding this distinction prevents a common mistake — assuming probabilities should change just because a condition is mentioned, or assuming independence without justification.
`,
      before:``,
      after:``,
  
    },
    patterns:{
  
      title:`Common Patterns Where Conditioning Appears`,
      content:`
Conditional probability shows up naturally in many recurring situations.


One common pattern is **"given that…"** reasoning, where information is stated explicitly and probabilities must be evaluated under that condition. Another is **filtering**, where attention is restricted to cases that meet a certain criterion before any assessment is made.

Conditioning also appears in **sequential processes**, where earlier outcomes affect how later ones are viewed, and in **classification problems**, where probabilities are evaluated within specific groups or categories.

Recognizing these patterns helps identify when conditional probability is required, even if the word "given" is not explicitly used. The table below lays out each pattern with the linguistic or structural signal that tends to flag it, what gets restricted, and a sample phrase that triggers it.
`,
      before:``,
      after:``,
  
    },
    mistakes:{
  
      title:`Common Mistakes`,
      content:`
Conditional probability is often misapplied, even in simple situations.

A frequent mistake is forgetting to restrict the situation properly and continuing to reason as if all outcomes were still possible. Another common error is dividing by the wrong probability, which leads to incorrect normalization.

Confusing $P(A \\mid B)$ with $P(B \\mid A)$ is especially widespread and can completely reverse the meaning of a statement. It is also common to assume independence implicitly, treating conditioning as irrelevant without justification.

Being explicit about what is known and what space is being considered helps avoid these errors. The table below names each pitfall, the specific way reasoning breaks down, and the corrective habit that prevents it.
`,
      before:``,
      after:``,
  
    },
    overview:{
      title:`Overview of Conditional Probability`,
      content:`
The sections above develop conditional probability piece by piece: as a shift in frame of reference, a normalization formula, a contrast with independence, and a set of recognizable patterns and pitfalls. The table below collects these threads into a single reference card — naming each essential aspect of conditioning and the key point to keep in mind when applying it.
`,
      before:``,
      after:``,
    },
    why:{
  
      title:`Why Conditional Probability Matters`,
      content:`
Conditional probability is the mechanism by which probability responds to information. It models learning, observation, and the updating of beliefs as new facts become known.

This idea lies at the heart of inference, decision-making, and prediction. It underpins statistical reasoning, risk assessment, and data analysis, where conclusions must be drawn in the presence of partial information.

Without conditional probability, probability theory would be unable to describe how uncertainty evolves when knowledge changes.
`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Concepts`,
      content:`
Conditional probability connects directly to many central ideas in probability.

- **[Events](!/probability/events#conditional)** provide the objects being conditioned on.  
- **[Independence](!/probability/independence#meaning)** describes when conditioning has no effect.  
- **[Total probability](!/probability/total-probability#cases)** combines conditional probabilities across cases.  
- **[Chain rule](!/probability/rules#multy)** builds joint probabilities from conditional ones.  
- **[Bayes theorem](!/probability/bayes-theorem)** inverts conditional probabilities to update beliefs.  
- **[Random variables](!/probability/random-variables) and [distributions](!/probability/distributions)** extend conditioning to numerical outcomes.

Understanding conditional probability clarifies how these concepts fit together into a single coherent framework.
`,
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
    title: "Probability When a Condition Is Known",
    content: `
In many situations, probabilities do not stay fixed. Once new information becomes available, how we assess a situation can change. Knowing that something has already happened often reshapes how we view what can happen next.

Conditional probability captures this shift in perspective. It reflects how uncertainty is evaluated **after** a condition is known, when attention is restricted to a smaller set of possibilities. This idea appears naturally whenever information arrives, observations are made, or situations unfold step by step.

The rest of the page explains how this change of viewpoint works, how it is expressed formally, and how it connects to other central ideas in probability.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const ogGivenSum8 = { kind: 'dice', svgTitle: 'Two dice given sum 8: five outcomes remain; three have an even first die, so P(first even | sum 8) = 3/5',
    condition: { label: 'sum not 8: removed', test: (a, b) => a + b === 8 },
    events: [{ label: 'first die even', test: (a) => a % 2 === 0, color: 'f' }],
    notes: [{ text: 'given sum 8:' }, { text: '5 outcomes remain' }, { text: 'P(first even | sum 8)', color: 'f' }, { text: '= 3/5', color: 'f' }, { text: 'unconditionally 1/2', color: 'g' }],
    caption: 'Inside the condition, count again: 3 of the 5 remaining' };
  const ogIndependent = { kind: 'dice', svgTitle: 'Two dice given an even first die: 18 outcomes remain and 3 have second die 5, so the probability stays 1/6',
    condition: { label: 'first die odd: removed', test: (a) => a % 2 === 0 },
    events: [{ label: 'second die is 5', test: (a, b) => b === 5, color: 'r' }],
    notes: [{ text: 'given first die even:' }, { text: '18 outcomes remain' }, { text: 'P(second 5 | even)', color: 'r' }, { text: '= 3/18 = 1/6', color: 'r' }, { text: 'same as without it', color: 'g' }],
    caption: 'Independent: the condition leaves the probability at 1/6' };
  const demoUnits = {
    u_meaning_0: demoUnitFrame({
      svg: conditionalTreeDiagrams.subtreeGivenA,
      caption: 'Given A: only the subtree below A remains',
      text: 'Once A is known to have occurred, the lower branch is discarded and the two branches below A are the whole remaining world. Their weights, P(B given A) and its complement, already add to 1, which is exactly what a conditional probability is: the probabilities inside the restricted situation. Change P(B given A) and watch only that subtree respond on the',
      href: '/probability/visual-tools/conditional-probability/tree-diagram',
      linkText: 'conditional probability tree diagram',
    }),
    u_visual_1: demoUnitFrame({
      svg: partitionVennDiagrams.middleSelected,
      caption: 'Event A across three compartments, the middle one selected',
      text: 'Selecting a compartment restricts attention to it: the part of A inside the compartment stays solid while the rest of A fades, and the conditional probability is the solid share of the selected compartment. The Venn view and the tree view describe the same rescaling. Select another compartment and compare the shares on the',
      href: '/probability/visual-tools/conditional-probability/venn-diagram',
      linkText: 'partition Venn diagram',
    }),
    u_examples_2: demoUnitFrame({
      svg: contingencyTableDiagrams['2x2'],
      caption: 'A 2 by 2 contingency table with row and column totals',
      text: 'Each example is a table: the row for A holds the joint counts with B and its complement, and the conditional probability P(A given B) is the A cell in the B column divided by the column total. Reading down a column instead of across the whole table is the restriction in tabular form. Edit the cells and watch the conditionals update on the',
      href: '/probability/visual-tools/contingency-tables',
      linkText: 'contingency tables explorer',
    }),
    givenSum8: demoUnitFrame({
      svg: renderOutcomeGrid(ogGivenSum8),
      caption: 'Restricting to the condition',
      text: 'Learning that the two dice sum to 8 discards every other outcome (greyed out). Five equally likely outcomes remain: (2,6), (3,5), (4,4), (5,3), (6,2). Three of them have an even first die, so P(first die even | sum 8) = 3/5, although without the information the answer is 1/2. The event is the same; only the frame it is measured in has shrunk.',
    }),
    independentGrid: demoUnitFrame({
      svg: renderOutcomeGrid(ogIndependent),
      caption: 'A condition that changes nothing',
      text: 'Now the condition is that the first die is even, which keeps 18 outcomes, rows 2, 4 and 6. In every kept row exactly one cell has a 5 on the second die, so P(second die 5 | first even) = 3/18 = 1/6, the same as with no condition. The first die carries no information about the second: the two events are independent.',
    }),
  };

  const conditionalFormulaAnatomy = {
    header: {
      kicker: 'the formula, part by part',
      title: 'Conditional probability',
      lede: 'one rule: keep the part of A that lies inside B, then rescale by the size of B',
    },
    formula: [
      { kind: 'part', id: 'left', children: [
        { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'A' }, { kind: 'op', text: '|' }, { kind: 'var', text: 'B' }, { kind: 'op', text: ')', tight: true },
      ] },
      { kind: 'op', text: '=' },
      { kind: 'frac',
        num: [ { kind: 'part', id: 'num', children: [
          { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'A' }, { kind: 'op', text: '∩' }, { kind: 'var', text: 'B' }, { kind: 'op', text: ')', tight: true },
        ] } ],
        den: [ { kind: 'part', id: 'den', children: [
          { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'B' }, { kind: 'op', text: ')', tight: true },
        ] } ],
      },
    ],
    parts: [
      { id: 'left', chip: 'P(A | B)', title: 'Probability of A given B', side: 'top',
        tip: 'The chance of A once B is known to have happened.',
        desc: 'The bar reads "given": everything to its right is the restricted world we now work in. Example: two dice, A = first die even, B = sum 8. Of the 5 outcomes with sum 8, 3 have an even first die, so P(A | B) = 3/5.' },
      { id: 'num', chip: 'P(A ∩ B)', title: 'The part of A inside B', side: 'top',
        tip: 'Only outcomes where both A and B happen count.',
        desc: 'The rest of A lies outside the condition and is dropped. Measured against the whole sample space, this is not yet the answer. Example: 3 of the 36 outcomes have an even first die and sum 8, so P(A ∩ B) = 3/36.' },
      { id: 'den', chip: 'P(B)', title: 'Rescale to the world of B', side: 'bottom',
        tip: 'Makes the probabilities inside B add up to 1.',
        desc: 'Dividing by P(B) turns B into the whole sample space. It is a rescaling, not a new law of probability. Example: P(sum 8) = 5/36, and (3/36) ÷ (5/36) = 3/5: each of the 5 remaining outcomes now carries 1/5.' },
    ],
  };

  return {
    props: {
      pageTheorems,
      pageFactData,
    demoUnits,
    conditionalFormulaAnatomy,
      sectionsContent,
      introContent,
      examplesTable,
      patternsTable,
      mistakesTable,
      overviewTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Conditional Probability: P(A|B) Formula and Examples | Learn Math Class",
        description: "Learn conditional probability: how probabilities update with new information. Understand the P(A|B) formula, restricted sample spaces, and the difference between conditioning and independence.",
        keywords: keyWords.join(", "),
        url: "/probability/conditional-probability",
        name: "Conditional Probability"
      }
    }
  }
}

const siteTheme = {
  title: '#06357A', accent: '#2563EB', panelSoft: '#eff6ff', panelSofter: '#f8fafc',
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }
const FACT_COMPONENTS = {}

export default function ConditionalProbabilityPage({ pageTheorems, pageFactData, 
  seoData,
  conditionalFormulaAnatomy,
  sectionsContent,
  introContent,
  examplesTable,
  patternsTable,
  mistakesTable,
  overviewTable,
  faqQuestions,
  schemas, demoUnits
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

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
        id:'conditioning',
        title:sectionsContent.conditioning.title,
        link:'',
        content:[
            sectionsContent.conditioning.content,
                  <div key={'unit-givenSum8'} dangerouslySetInnerHTML={{ __html: demoUnits.givenSum8 }} />,
            `Dividing by P(sum 8) = 5/36 in the formula does exactly this rescaling to the 5 remaining cells.`,
            `@academic[pitfall,aside:true,width:35%:Counting over the whole sample space
Counting the 3 favorable outcomes against all 36 gives $\\frac{3}{36} = \\frac{1}{12}$, which is $P(\\text{first even} \\cap \\text{sum } 8)$, not the conditional. Inside the condition only 5 outcomes remain, so $P(\\text{first even} \\mid \\text{sum } 8) = \\frac{3}{5}$.
[Read more](!#mistakes)]@

In the dice example the information arrives before anything is counted. The five outcomes with sum 8 become the whole sample space, each now carrying probability $\\frac{1}{5}$ instead of $\\frac{1}{36}$, and every count is taken among them.

The event is described exactly as before, in words and in outcomes. What has changed is the collection it is counted in, and with it the total that every count is compared against.`,
        ]
    },
    {
        id:'meaning',
        title:sectionsContent.meaning.title,
        link:'',
        content:[
            sectionsContent.meaning.content,
            <Theorem key={'thm-conditional-equally-likely'} id="conditional-equally-likely" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-u_meaning_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_meaning_0 }} />,
          `@academic[pitfall,aside:true,width:35%:Using the complement of the condition
Expecting $P(A \\mid B) + P(A \\mid B^c) = 1$ mixes two different conditions. For the dice, $P(\\text{first even} \\mid \\text{sum } 8) + P(\\text{first even} \\mid \\text{sum not } 8) = \\frac{3}{5} + \\frac{15}{31} = \\frac{168}{155}$. The pair that sums to 1 is $P(A \\mid B) + P(A^c \\mid B) = \\frac{3}{5} + \\frac{2}{5}$.
[Read more](!#pitfall-using-the-complement-of-the-condition)]@

Inside a restricted situation, an event and its complement split the condition between them: every outcome that remains either belongs to the event or does not. That is why the two branches below $A$ in the tree carry weights that add to $1$.

Under a different condition, a different set of outcomes remains. The probability of the same event is then measured against a different total, and it belongs to a different restricted situation.`,
          `The formula makes this restriction a division.`,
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
            current={'/probability/conditional-probability'}
          />,
        ]
    },
    {
        id:'formula',
        title:sectionsContent.formula.title,
        link:'',
        content:[
            sectionsContent.formula.content,
            <Theorem key={'thm-multiplication-rule'} id="multiplication-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `

The formula has three parts, and the lines above have named each of them: the conditional probability on the left, the joint probability $P(A \\cap B)$ in the numerator, and the probability of the condition, $P(B)$, in the denominator. Here they are taken apart and labelled.`,
          <DiagramFrame
            key={'formula-diagram'}
            id="conditional-probability-anatomy"
            title="Conditional probability, part by part"
            source="/probability/conditional-probability"
          >
            <FormulaAnatomy data={conditionalFormulaAnatomy} variant="poster" theme={siteTheme} />
          </DiagramFrame>,
          `

The part most often misread is the bar. $P(A \\mid B)$ and $P(B \\mid A)$ share the same numerator but divide by different events, so they are different numbers; [Bayes' theorem](!/probability/bayes-theorem) is the rule for converting one into the other.`,
          `
For the two dice, both directions can be read off the grid. Among the 5 outcomes with sum 8, an even first die appears 3 times, so $P(\\text{first even} \\mid \\text{sum } 8) = \\frac{3}{5}$. Among the 18 outcomes with an even first die, a sum of 8 appears 3 times, (2,6), (4,4) and (6,2), so $P(\\text{sum } 8 \\mid \\text{first even}) = \\frac{3}{18} = \\frac{1}{6}$. Each can be set against its own unconditional value, $\\frac{1}{2}$ and $\\frac{5}{36}$.`,
          <DiagramFrame
            key={'set-diagram-both-directions'}
            id="conditional-probability-both-directions"
            title="The same overlap, divided by two different events"
            source="/probability/conditional-probability"
            before={'The two-dice example as a picture. Select $A$ and condition on $B$, then select $B$ and condition on $A$: the shared region is the same, the event it is divided by is not.'}
          >
            <SetDiagram data={bothDirectionsDiagram} variant="operations" theme={setDiagramTheme} />
          </DiagramFrame>,
          `@academic[punchline:Conditioning keeps only the part of A inside B and rescales it, so that B becomes the whole sample space.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a conditional probability](!/probability/methods/conditional-probability) →@`,
        ]
    },
    {
        id:'visual',
        title:sectionsContent.visual.title,
        link:'',
        content:[
            sectionsContent.visual.content,
                  <div key={'unit-u_visual_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_visual_1 }} />,
          `Concrete examples make the same restriction numerical.`,
        ]
    },
    {
        id:'examples',
        title:sectionsContent.examples.title,
        link:'',
        content:[
          sectionsContent.examples.content,
          <DiagramFrame
            key={'feature-matrix-conditional-probability-examples-matrix'}
            id="conditional-probability-examples-matrix"
            title="Examples"
            source="/probability/conditional-probability"
            related={false}
          >
            <FeatureMatrix data={fm_examplesTable} />
          </DiagramFrame>,
                  <div key={'unit-u_examples_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_examples_2 }} />,
          `Independence is the case where this restriction changes nothing.`,
        ]
    },
    {
        id:'independence',
        title:sectionsContent.independence.title,
        link:'',
        content:[
          sectionsContent.independence.content,
                  <div key={'unit-independentGrid'} dangerouslySetInnerHTML={{ __html: demoUnits.independentGrid }} />,
          `Compare the sum-8 condition above, which moved the probability from 1/2 to 3/5.`,
          `@academic[punchline:Conditioning usually moves a probability; independence is exactly the case where the condition leaves it where it was.]@`,
        ]
    },
    {
        id:'patterns',
        title:sectionsContent.patterns.title,
        link:'',
        content:[
          sectionsContent.patterns.content,
          <DiagramFrame
            key={'feature-matrix-conditional-probability-common-patterns-where-matrix'}
            id="conditional-probability-common-patterns-where-matrix"
            title="Common Patterns Where Conditioning Appears"
            source="/probability/conditional-probability"
            related={false}
          >
            <FeatureMatrix data={fm_patternsTable} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the probability of A and B for dependent events](!/probability/methods/multiplication-rule-dependent) →@`,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
          <DiagramFrame
            key={'feature-matrix-conditional-probability-common-mistakes-matrix'}
            id="conditional-probability-common-mistakes-matrix"
            title="Common Mistakes"
            source="/probability/conditional-probability"
            related={false}
          >
            <FeatureMatrix data={fm_mistakesTable} />
          </DiagramFrame>,
          `One more mistake is worked through here in full, with the wrong and the right working side by side.`,
          <DiagramFrame
            key={'mistakes-mistakes'}
            id="conditional-probability-pitfalls"
            title="Common pitfalls with conditional probability"
            source="/probability/conditional-probability"
            after={pitfallClosing}
          >
            <MistakeFix data={pitfallData} variant="trace" />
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
            key={'feature-matrix-conditional-probability-overview-conditional-probability-matrix'}
            id="conditional-probability-overview-conditional-probability-matrix"
            title="Overview of Conditional Probability"
            source="/probability/conditional-probability"
            related={false}
          >
            <FeatureMatrix data={fm_overviewTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'why',
        title:sectionsContent.why.title,
        link:'',
        content:[
          sectionsContent.why.content,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
          sectionsContent.connections.content,
          <DiagramFrame
            key={'concept-map-conditional-probability-connections'}
            id="conditional-probability-connections"
            title="Connections to Other Probability Concepts"
            source="/probability/conditional-probability"
            related={false}
          >
            <ConceptMap data={cm_conditionalPath} variant="path" />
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
        title:`Conditional Probability FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Conditional Probability</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   
   />
   <LessonLinks url="/probability/conditional-probability" />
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