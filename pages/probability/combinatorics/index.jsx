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
//     "combinatorics in probability",
//     "counting in probability",
//     "finite sample space",
//     "classical probability",
//     "classical probability formula",
//     "counting outcomes",
//     "equally likely outcomes",
//     "permutations probability",
//     "combinations probability",
//     "combinatorial probability",
//     "discrete probability models",
//     "counting methods probability",
//     "probability from counting"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "How is combinatorics used in probability?",
//       answer: "Combinatorics provides the counting methods needed to calculate probabilities in finite sample spaces. When outcomes are equally likely, probability equals the ratio of favorable outcomes to total outcomes. Counting these outcomes correctly determines whether probability calculations are accurate."
//     },
//     obj2: {
//       question: "What is the classical probability formula?",
//       answer: "The classical probability formula is P(A) = |A| / |Ω|, where |A| is the number of outcomes in event A and |Ω| is the total number of outcomes in the sample space. This formula applies only when the sample space is finite and all outcomes are equally likely."
//     },
//     obj3: {
//       question: "When do counting methods work for probability calculations?",
//       answer: "Counting methods work only for finite, discrete probability models with equally likely outcomes. They do not apply when the sample space is infinite or continuous, when probabilities are defined through density functions, or when outcomes are modeled empirically or through simulation."
//     },
//     obj4: {
//       question: "How does conditional probability relate to counting?",
//       answer: "Under finite, equally likely assumptions, conditional probability is a counting problem on a restricted sample space. Outcomes that contradict the given information are removed, the sample space is reduced, and probabilities are recalculated by counting outcomes within this smaller space."
//     },
//     obj5: {
//       question: "How does counting lead to probability distributions?",
//       answer: "When counting is repeated across structured experiments, probability distributions form. Counting successes in Bernoulli trials leads to the binomial distribution, counting selections without replacement leads to the hypergeometric distribution, and counting outcomes in symmetric finite models leads to the discrete uniform distribution."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Combinatorics in Probability",
//       "description": "Learn how combinatorics and counting methods form the foundation of classical probability. Understand finite sample spaces, equally likely outcomes, and the classical probability formula.",
//       "url": "https://www.learnmathclass.com/combinatorics",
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
//         "name": "Combinatorics in Probability"
//       },
//       "teaches": [
//         "Classical probability formula using counting: P(A) = |A| / |Ω|",
//         "How counting structures determine probability calculations",
//         "Counting in standard probability experiments: coins, dice, cards, urns",
//         "How counting leads to discrete probability distributions",
//         "Conditional probability as restricted counting",
//         "Computing expectation through counting arguments",
//         "Limitations and scope of counting methods in probability"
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
//           "name": "Combinatorics in Probability",
//           "item": "https://www.learnmathclass.com/combinatorics"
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
// - [Equally Likely Events](!/probability/definitions#equally_likely_events) — the foundation of classical combinatorial probability
// - [Sample Space](!/probability/definitions#sample_space) — the set being counted
// - [Event](!/probability/definitions#event) — the subset whose size determines its probability`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     obj1:{
//       title:`Finite Sample Spaces and Counting`,
//       content:`
// In classical probability models, probabilities are computed using  
   
//    $P(A)=\\dfrac{|A|}{|\\Omega|}$

// This formula applies only when the [sample space](!/probability/sample-space) $\\Omega$ is finite and all outcomes are equally likely.  
// Under these conditions, probability values are determined entirely by counting how many outcomes belong to an [event](!/probability/events) and how many outcomes are possible in total.

// When these assumptions fail, counting alone is no longer sufficient and other probability tools are required.
// `,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:`Counting Structures Used by Probability Models`,
//       content:`
// Probability calculations depend on how outcomes are organized.

// • If order matters, outcomes are counted as ordered selections.
// • If order does not matter, outcomes are counted as unordered selections.
// • In some models, repetition of outcomes is allowed; in others, it is not.

// These structural distinctions determine which counting method applies to a given probability [model](!/probability/models).  
// Choosing the wrong structure leads directly to incorrect probability values.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:`Counting in Classical Probability Experiments`,
//       content:`
// Standard probability experiments require explicit outcome definitions.

// • [Coin-toss](!/probability/models/coin-toss) experiments count sequences of results.
// • [Dice-roll](!/probability/models/dice-roll) experiments count ordered or unordered outcomes depending on the question.
// • Card draws and urn models count selections with or without replacement.

// The same physical experiment can require different counting rules depending on how outcomes are defined.  
// Probability errors often originate from defining the outcome space incorrectly before counting.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:`From Counting to Distributions`,
//       content:`
// When counting is repeated across structured experiments, probability distributions are formed.

// • In repeated [Bernoulli trials](!/probability/distributions/discrete#bernoulli), counting successes leads to the [binomial distribution](!/probability/distributions/discrete#binomial).
// • In sampling without replacement, counting selections leads to the [hypergeometric distribution](!/probability/distributions/discrete#hypergeometric).
// • In symmetric finite models, counting outcomes leads to the [discrete uniform distribution](!/probability/distributions/discrete#uniform).

// In each case, counting determines the possible values of a [random variable](!/probability/random-variables) and the probabilities assigned to those values.  
// This establishes the chain: counting → [random variable](!/probability/random-variables) → [probability distribution](!/probability/distributions).
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:`Conditional Probability as Restricted Counting`,
//       content:`
// [Conditional probability](!/probability/conditional-probability) recomputes probabilities after information is applied.

// • Outcomes that contradict the given information are removed.
// • The [sample space](!/probability/sample-space) is reduced.
// • Probabilities are recalculated by counting outcomes within this restricted space.

// Under finite, equally likely assumptions, [conditional probability](!/probability/conditional-probability) is therefore a counting problem on a smaller sample space.  
// This interpretation provides the structural basis for Bayes' theorem.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:`Expectation via Counting`,
//       content:`
// Expectation can be computed without constructing a full [probability distribution](!/probability/distributions).

// • Each outcome contributes a numerical value.
// • Outcomes are counted according to their contribution.
// • Indicator [random variables](!/probability/random-variables) isolate whether specific [events](!/probability/events) occur.

// By summing contributions across outcomes, expectation values can be obtained directly from counting arguments.  
// This approach simplifies many finite probability problems while remaining exact.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:`Scope Limits of Counting Methods`,
//       content:`
// Counting methods apply only to finite, discrete probability [models](!/probability/models).

// They do not apply when:

// • the [sample space](!/probability/sample-space) is infinite or continuous
// • probabilities are defined through [density functions](!/probability/probability-function#pdf)
// • outcomes are modeled empirically or through simulation

// In these cases, probability values are not determined by counting outcomes, and different mathematical tools are required.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:`Position Within the Probability Framework`,
//       content:`
// Probability theory is organized in layers.

// • Experiments generate outcomes.
// • Combinatorics counts those outcomes.
// • Probability assigns numerical weights to [events](!/probability/events).
// • [Distributions](!/probability/distributions) summarize the behavior of [random variables](!/probability/random-variables).

// This page connects counting to probability without duplicating the material covered in the combinatorics or distribution sections.
// `,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:`Summary`,
//       content:`
// In finite probability models, probability values are determined by counting outcomes.

// Combinatorics provides the mechanism for measuring [event](!/probability/events) sizes, defining [random variables](!/probability/random-variables), and forming [discrete probability distributions](!/probability/distributions/discrete). It underlies classical probability formulas, conditional probability calculations, and expectation computations based on indicator variables.

// This page explains how counting is used within probability theory, while all counting techniques themselves are handled in the dedicated combinatorics section.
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
//     title: "Counting as the Foundation of Classical Probability",
//     content: `In classical probability theory, calculating probabilities often reduces to a counting problem. When outcomes are finite and equally likely, the probability of an event is simply the ratio of favorable outcomes to total outcomes. This fundamental relationship makes combinatorics—the mathematics of counting—an essential tool in probability.

// Understanding how to count correctly determines whether probability calculations are accurate. The structure of an experiment dictates which counting method applies: whether order matters, whether repetition is allowed, and how outcomes are grouped. These distinctions directly affect probability values.

// This page explains how counting methods connect to probability calculations, from basic classical formulas to conditional probability, expectation, and discrete distributions. All specific counting techniques (permutations, combinations, etc.) are covered in the dedicated combinatorics section.`
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Combinatorics in Probability: Counting and Classical Formula | Learn Math Class",
//         description: "Learn how combinatorics and counting methods form the foundation of classical probability. Understand finite sample spaces, equally likely outcomes, and the classical probability formula.",
//         keywords: keyWords.join(", "),
//         url: "/combinatorics",
//         name: "Combinatorics in Probability"
//       }
//     }
//   }
// }

// export default function CombinatoricsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//     // {
//     //     id:'10',
//     //     title:sectionsContent.obj10.title,
//     //     link:sectionsContent.obj10.link,
//     //     content:[
//     //       sectionsContent.obj10.content,
//     //     ]
//     // },
//     // {
//     //     id:'11',
//     //     title:sectionsContent.obj11.title,
//     //     link:sectionsContent.obj11.link,
//     //     content:[
//     //       sectionsContent.obj11.content,
//     //     ]
//     // },
//     // {
//     //     id:'12',
//     //     title:sectionsContent.obj12.title,
//     //     link:sectionsContent.obj12.link,
//     //     content:[
//     //       sectionsContent.obj12.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Combinatorics in Probability</h1>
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



// tables-optimized: v4 | 2026-05-23 | 2 tables (obj4 aggregation/mapping, obj9 summary capstone)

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
import coinSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/coinSampleSpaceDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How counting methods power classical probability. The page covers finite sample spaces with equally likely outcomes, the counting structures probability models use, counting in classical experiments, how counting leads to distributions, conditional probability and expectation as counting problems, and where counting stops working.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">P = favorable / total</text><circle cx="12" cy="40" r="4.5" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="23" cy="40" r="4.5" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="34" cy="40" r="4.5" fill="#D3D1C7" stroke="#B4B2A9" stroke-width="1"/><circle cx="45" cy="40" r="4.5" fill="#D3D1C7" stroke="#B4B2A9" stroke-width="1"/><circle cx="56" cy="40" r="4.5" fill="#D3D1C7" stroke="#B4B2A9" stroke-width="1"/><circle cx="67" cy="40" r="4.5" fill="#D3D1C7" stroke="#B4B2A9" stroke-width="1"/><text x="40" y="62" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">C(6, 2) outcomes</text><text x="40" y="74" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">count to find P</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Application","features":[{"id":"c1","name":"Role of counting","type":"text"},{"id":"c2","name":"What it produces","type":"text"}],"items":[{"id":"r1","name":"Classical probability","values":{"c1":"count outcomes in the event and in [Ω](!/probability/sample-space)","c2":"P(A) = |A| ⁄ |Ω|"}},{"id":"r2","name":"Experiment setup","values":{"c1":"enumerate the outcomes that define Ω (with order or without, with repetition or without)","c2":"the sample space itself"}},{"id":"r3","name":"Discrete [distributions](!/probability/distributions)","values":{"c1":"count outcomes across structured trials","c2":"PMFs for binomial, hypergeometric, discrete uniform"}},{"id":"r4","name":"[Conditional probability](!/probability/conditional-probability)","values":{"c1":"count outcomes inside the restricted sample space","c2":"P(A|B) by counting on the smaller Ω"}},{"id":"r5","name":"Expectation","values":{"c1":"sum contributions across outcomes, often via indicator [random variables](!/probability/random-variables)","c2":"E[X] in finite models, no full PMF needed"}},{"id":"r6","name":"Scope boundary","values":{"c1":"counting does not apply","c2":"continuous spaces, density-based models, empirical / simulation models"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("From Counting to Distributions"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Counting situation","features":[{"id":"c1","name":"What is counted","type":"text"},{"id":"c2","name":"Resulting distribution","type":"text"}],"items":[{"id":"r1","name":"Repeated [Bernoulli trials](!/probability/distributions/discrete#bernoulli) with fixed n","values":{"c1":"number of successes across the n trials","c2":"[Binomial](!/probability/distributions/discrete#binomial)"}},{"id":"r2","name":"Sampling without replacement","values":{"c1":"number of selected items of a given type","c2":"[Hypergeometric](!/probability/distributions/discrete#hypergeometric)"}},{"id":"r3","name":"Symmetric finite model","values":{"c1":"which outcome occurs among equally likely possibilities","c2":"[Discrete uniform](!/probability/distributions/discrete#uniform)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite", here: "#3" },
      { skill: "Solve playing card probability problems", href: "/probability/methods/card-problems", desc: "One card, several cards in a row, or a whole hand from a standard 52-card deck.", level: "applied", here: "#3" },
      { skill: "Solve urn and ball-drawing problems", href: "/probability/methods/urn-problems", desc: "Colored balls drawn from a bag, with or without replacement: multiply step by step or count combinations.", level: "applied", here: "#3" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Find the probability of A and B for dependent events", href: "/probability/methods/multiplication-rule-dependent", desc: "Multiply the first probability by the second one, worked out after the first has happened.", level: "composite" },
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite" },
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite" },
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

export async function getStaticProps(){

  const keyWords = [
    "combinatorics in probability",
    "counting in probability",
    "finite sample space",
    "classical probability",
    "classical probability formula",
    "counting outcomes",
    "equally likely outcomes",
    "permutations probability",
    "combinations probability",
    "combinatorial probability",
    "discrete probability models",
    "counting methods probability",
    "probability from counting"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation/mapping: counting situation → resulting distribution
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Counting situation</th>
      <th style="${tableHeaders.aggregation}">What is counted</th>
      <th style="${tableHeaders.aggregation}">Resulting distribution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Repeated <a href="/probability/distributions/discrete#bernoulli" style="${linkStyle}">Bernoulli trials</a> with fixed n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of successes across the n trials</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/distributions/discrete#binomial" style="${linkStyle}">Binomial</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sampling without replacement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of selected items of a given type</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/distributions/discrete#hypergeometric" style="${linkStyle}">Hypergeometric</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric finite model</td>
      <td style="padding: 12px 15px; color: #34495e;">which outcome occurs among equally likely possibilities</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/probability/distributions/discrete#uniform" style="${linkStyle}">Discrete uniform</a></td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary capstone: role of counting across probability theory
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Application</th>
      <th style="${tableHeaders.summary}">Role of counting</th>
      <th style="${tableHeaders.summary}">What it produces</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Classical probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count outcomes in the event and in <a href="/probability/sample-space" style="${linkStyle}">Ω</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = |A| ⁄ |Ω|</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Experiment setup</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">enumerate the outcomes that define Ω (with order or without, with repetition or without)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the sample space itself</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete <a href="/probability/distributions" style="${linkStyle}">distributions</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count outcomes across structured trials</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">PMFs for binomial, hypergeometric, discrete uniform</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/conditional-probability" style="${linkStyle}">Conditional probability</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count outcomes inside the restricted sample space</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A|B) by counting on the smaller Ω</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Expectation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum contributions across outcomes, often via indicator <a href="/probability/random-variables" style="${linkStyle}">random variables</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">E[X] in finite models, no full PMF needed</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Scope boundary</td>
      <td style="padding: 12px 15px; color: #34495e;">counting does not apply</td>
      <td style="padding: 12px 15px; color: #34495e;">continuous spaces, density-based models, empirical / simulation models</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: scope limits, conditional-as-restricted-counting and
  // counting-to-distributions each name their own h2, and the opening
  // question restates the page title. Kept the classical formula — no
  // heading states P(A) = |A|/|Ω| — and added the ordered/unordered
  // decision, which the page lists as bullets without ever naming it.
  // FAQ pass 2026-10-31: obj2 rewritten, since its question repeated
  // /combinatorics/basics ("How do you tell whether order matters…") and
  // /probability/sample-space; it now asks the probability-side trap, mixing
  // ordered and unordered counts (pitfall box and worked pitfall). obj3's
  // answer rewritten: "both are correct" ignored the page's point that only
  // the 36 ordered pairs are equally likely. Added the tea-tasting fact box
  // and identical particles (fact box under classical experiments).
  const faqQuestions = {
    obj1: {
      question: "What is the classical probability formula?",
      answer: "P(A) = |A| / |Ω| — the number of outcomes in the event divided by the number in the sample space. The bars are [cardinality](!/set-theory/cardinality#notation): they count outcomes. The formula holds only when Ω is finite and every outcome is equally likely; under those conditions probability reduces entirely to counting.",
      sectionId: "1"
    },
    obj2: {
      question: "Can the event and the sample space be counted in different ways?",
      answer: "No, both must use the same structure, ordered or unordered. For two aces in two cards, counting both unordered gives $\\frac{\\binom{4}{2}}{\\binom{52}{2}} = \\frac{6}{1326}$ and counting both ordered gives $\\frac{4 \\cdot 3}{52 \\cdot 51} = \\frac{12}{2652}$, the same $\\frac{1}{221}$. Mixing them, $\\binom{4}{2}$ over $52 \\cdot 51$, gives $\\frac{1}{442}$. An answer off by a factor of 2, or of $k!$ for $k$ items, points to a mixed structure.",
      sectionId: "2"
    },
    obj3: {
      question: "Why can the same experiment need different counting rules?",
      answer: "Because the counting depends on how you define an outcome, not on the physical setup: coin tosses are counted as sequences, two cards as ordered draws or unordered hands. The choice is not free when the formula is |A|/|Ω|. Two dice have 21 unordered results, but only the 36 ordered pairs are equally likely, since “a 1 and a 2” covers two pairs and “two 1s” only one. Most counting errors start here, before any arithmetic.",
      sectionId: "3"
    },
    obj4: {
      question: "What happens if outcomes are not equally likely?",
      answer: "The classical formula stops working, and it fails silently — |A|/|Ω| still produces a number, just the wrong one. A loaded die has six outcomes but they do not carry equal probability, so counting them tells you nothing about likelihood. You need a [probability function](!/probability/probability-function) assigning each outcome its own weight instead.",
      sectionId: "1"
    },
    obj5: {
      question: "Why is getting 3 of 4 cups right not convincing in the tea-tasting test?",
      answer: "Because guessing gets there about one time in four. With 8 cups, 4 of them milk-first, a taster who picks 4 at random chooses one of $\\binom{8}{4} = 70$ equally likely sets. One set is all correct, so a perfect score has probability $\\frac{1}{70}$, but $\\binom{4}{3}\\binom{4}{1} = 16$ sets have exactly 3 right, so at least 3 right has probability $\\frac{17}{70}$. R. A. Fisher used this count in 1935 to argue that only a perfect score is convincing.",
      sectionId: "4"
    },
    obj6: {
      question: "Are identical particles counted as ordered or unordered outcomes?",
      answer: "Unordered, and that changes the probabilities. For two particles in two states, objects that can be told apart give four equally likely ordered arrangements, so “one in each” has probability $\\frac{1}{2}$. Photons behave as if the three unordered arrangements were equally likely, $\\frac{1}{3}$ each (Bose–Einstein statistics), and electrons go further: two of them never share a state. Coins and dice can always be told apart, so for them the ordered outcomes are the equally likely ones.",
      sectionId: "3"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Combinatorics in Probability",
      "description": "Learn how combinatorics and counting methods form the foundation of classical probability. Understand finite sample spaces, equally likely outcomes, and the classical probability formula.",
      "url": "https://www.learnmathclass.com/probability/combinatorics",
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
        "name": "Combinatorics in Probability"
      },
      "teaches": [
        "Classical probability formula using counting: P(A) = |A| / |Ω|",
        "How counting structures determine probability calculations",
        "Counting in standard probability experiments: coins, dice, cards, urns",
        "How counting leads to discrete probability distributions",
        "Conditional probability as restricted counting",
        "Computing expectation through counting arguments",
        "Limitations and scope of counting methods in probability"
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
          "name": "Combinatorics in Probability",
          "item": "https://www.learnmathclass.com/probability/combinatorics"
        }
      ]
    }
  }

  // Concept introduction (section 1, "Finite Sample Spaces and Counting") —
  // template C, failure first. Running instance: the total of two dice,
  // counted as 11 totals (wrong) and as 36 ordered pairs (right). Old obj1
  // text is kept in sectionsContent.obj1, unused; its five blocks, the u_1_0
  // demo frame, its line and the punchline are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciCountTable = ciTableOpen(['what is counted as an outcome', 'how many', 'P(total 7)', 'P(total 12)']) +
    ciRow(['the totals 2, 3, …, 12', '11', '1/11', '1/11 — the same as 7?'], { color: '#a4243b', cols: [2, 3] }) +
    ciRow(['ordered pairs (first die, second die)', '36', '6/36 = 1/6', '1/36'], { shade: true, last: true, color: '#2563EB', cols: [2, 3] }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — the foundation of classical combinatorial probability
- [Sample Space](!/probability/definitions#sample_space) — the set being counted
- [Event](!/probability/definitions#event) — the subset whose size determines its probability`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    obj1:{
      title:`Finite Sample Spaces and Counting`,
      content:`
In classical probability models, probabilities are computed using  
   
   $P(A)=\\dfrac{|A|}{|\\Omega|}$

This formula applies only when the [sample space](!/probability/sample-space) $\\Omega$ is finite and all outcomes are equally likely.
Under these conditions, probability values are determined entirely by counting — the [cardinality bars](!/set-theory/cardinality#notation) $|A|$ and $|\\Omega|$ measure how many outcomes belong to an [event](!/probability/events) and how many outcomes are possible in total.

Read aloud it is **favourable outcomes over possible outcomes**, and that phrasing is where the trouble hides: the equally-likely assumption appears nowhere in the marks. The line looks like a definition of probability and is only a special case of one, so the condition has to travel alongside it in words.

When these assumptions fail, counting alone is no longer sufficient and other probability tools are required.
`,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:`Counting Structures Used by Probability Models`,
      content:`
Probability calculations depend on how outcomes are organized.

• If order matters, outcomes are counted as ordered selections.
• If order does not matter, outcomes are counted as unordered selections.
• In some models, repetition of outcomes is allowed; in others, it is not.

@academic[pitfall,aside:true,width:35%:Counting the event and the sample space differently
For two aces in two cards, counting the event unordered, $\\binom{4}{2} = 6$, but the sample space ordered, $52 \\cdot 51 = 2652$, gives $\\frac{6}{2652} = \\frac{1}{442}$. Counted unordered both times, $P = \\frac{6}{1326} = \\frac{1}{221}$.
[Read more](!#pitfall-counting-the-event-and-the-sample-space-differently)]@

These structural distinctions determine which counting method applies to a given probability [model](!/probability/models).  
Choosing the wrong structure leads directly to incorrect probability values.

A classical probability uses the chosen structure twice: once to count the outcomes in the event $A$ and once to count the whole sample space $\\Omega$. Two cards drawn from a deck, for instance, can be listed as ordered draws, where the ace of spades followed by the king of hearts differs from the king of hearts followed by the ace of spades, or as unordered pairs, where both describe the same hand.
`,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:`Counting in Classical Probability Experiments`,
      content:`
@fact[three-coins-all-same-quarter]@

Standard probability experiments require explicit outcome definitions.

• [Coin-toss](!/probability/models/coin-toss) experiments count sequences of results.
• [Dice-roll](!/probability/models/dice-roll) experiments count ordered outcomes: with two dice, the $36$ ordered pairs are equally likely, while unordered results are not — "a 1 and a 2" is twice as likely as "two 1s".
• Card draws and urn models count selections with or without replacement.

The same physical experiment can require different counting rules depending on how outcomes are defined.  
Probability errors often originate from defining the outcome space incorrectly before counting.


The choice becomes sharper when the objects themselves cannot be told apart. Put two particles into two possible states. Listed in order there are four arrangements, (first, first), (first, second), (second, first) and (second, second); listed without order only three remain: both in the first state, one in each, or both in the second. Coins and dice can always be told apart, at least in principle, so for them the four ordered arrangements are the equally likely ones.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:`From Counting to Distributions`,
      content:`
When counting is repeated across structured experiments, probability distributions are formed.

• In repeated [Bernoulli trials](!/probability/distributions/discrete#bernoulli), counting successes leads to the [binomial distribution](!/probability/distributions/discrete#binomial).
• In sampling without replacement, counting selections leads to the [hypergeometric distribution](!/probability/distributions/discrete#hypergeometric).
• In symmetric finite models, counting outcomes leads to the [discrete uniform distribution](!/probability/distributions/discrete#uniform).

@academic[pitfall,aside:true,width:35%:Using the binomial without replacement
Drawing 3 balls without replacement from 5 red and 5 blue, the binomial gives $P(\\text{3 red}) = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$. Each draw changes the urn, so the count is hypergeometric: $\\frac{\\binom{5}{3}}{\\binom{10}{3}} = \\frac{10}{120} = \\frac{1}{12}$.
[Read more](!#pitfall-using-the-binomial-without-replacement)]@

The first two cases answer the same kind of question: how many items of one type turn up among $n$ draws. What separates them is whether each drawn item goes back before the next draw. With replacement, every draw faces the same proportions; without replacement, each draw changes what is left for the next one.

In each case, counting determines the possible values of a [random variable](!/probability/random-variables) and the probabilities assigned to those values.  
This establishes the chain: counting → [random variable](!/probability/random-variables) → [probability distribution](!/probability/distributions). The table below collects this chain in compact form, naming what is counted in each structured experiment and the distribution it produces.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:`Conditional Probability as Restricted Counting`,
      content:`
[Conditional probability](!/probability/conditional-probability) recomputes probabilities after information is applied.

• Outcomes that contradict the given information are removed.
• The [sample space](!/probability/sample-space) is reduced.
• Probabilities are recalculated by counting outcomes within this restricted space.

@academic[pitfall,aside:true,width:35%:Keeping the full sample space
For two coins, $P(\\text{two heads} \\mid \\text{at least one head})$ found as $\\frac{1}{4}$ still divides by all four outcomes. The condition removes TT, leaving HH, HT and TH, so the answer is $\\frac{1}{3}$.
[Read more](!#pitfall-keeping-the-full-sample-space)]@

Under finite, equally likely assumptions, [conditional probability](!/probability/conditional-probability) is therefore a counting problem on a smaller sample space.  
This interpretation provides the structural basis for Bayes' theorem.
`,
      before:``,
      after:``,
      link:'',
  
    },
    birthday:{
      title:`The Birthday Paradox`,
      content:`@fact[shared-birthday-23-people]@

### How It Is Counted

Take $365$ days, all equally likely, and give each of $n$ people one of them. Days may repeat, so there are $365^n$ equally likely outcomes.

Counting the outcomes with a match directly is hard: there may be one pair, two pairs, or three people on the same day. The opposite event is easy to count. If all birthdays are different, the first person has $365$ possible days, the second $364$, the third $363$, and so on:

@academic[formula_callout:All Birthdays Different
$$P(\\text{all different}) = \\frac{365 \\cdot 364 \\cdot 363 \\cdots (365 - n + 1)}{365^n}$$]@

For $n = 23$ this is about $0.493$. A shared birthday is everything else, so its probability is $1 - 0.493 = 0.507$.`,
      after:`The same thing happens with any large set of equally likely options. With $N$ options, a repeat becomes likely after about $1.2\\sqrt{N}$ random picks. For birthdays, $1.2\\sqrt{365} \\approx 23$. For a million possible codes, a repeat becomes likely after only about $1200$ codes.

@academic[pitfall:Looking for your own birthday
In a room with $22$ other people, the probability that one of them shares **your** birthday is only $1 - \\left(\\frac{364}{365}\\right)^{22} \\approx 0.06$. That question has $22$ pairs, not $253$. For an even chance you would need $253$ other people.]@`,
      before:``,
      link:'',
    },
    obj6:{
      title:`Expectation via Counting`,
      content:`
Expectation can be computed without constructing a full [probability distribution](!/probability/distributions).

• Each outcome contributes a numerical value.
• Outcomes are counted according to their contribution.
• Indicator [random variables](!/probability/random-variables) isolate whether specific [events](!/probability/events) occur.

By summing contributions across outcomes, expectation values can be obtained directly from counting arguments.  
This approach simplifies many finite probability problems while remaining exact.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:`Scope Limits of Counting Methods`,
      content:`
Counting methods apply only to finite, discrete probability [models](!/probability/models).

They do not apply when:

• the [sample space](!/probability/sample-space) is infinite or continuous
• probabilities are defined through [density functions](!/probability/probability-function#pdf)
• outcomes are modeled empirically or through simulation

In these cases, probability values are not determined by counting outcomes, and different mathematical tools are required.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:`Position Within the Probability Framework`,
      content:`
Probability theory is organized in layers.

• Experiments generate outcomes.
• Combinatorics counts those outcomes.
• Probability assigns numerical weights to [events](!/probability/events).
• [Distributions](!/probability/distributions) summarize the behavior of [random variables](!/probability/random-variables).

This page connects counting to probability without duplicating the material covered in the combinatorics or distribution sections.
`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Summary`,
      content:`
In finite probability models, probability values are determined by counting outcomes.

Combinatorics provides the mechanism for measuring [event](!/probability/events) sizes, defining [random variables](!/probability/random-variables), and forming [discrete probability distributions](!/probability/distributions/discrete). It underlies classical [probability formulas](!/probability/formulas), conditional probability calculations, and expectation computations based on [indicator variables](!/probability/indicators).

This page explains how counting is used within probability theory, while all counting techniques themselves are handled in the dedicated combinatorics section. The table below collects each application of counting introduced above — the role counting plays in each, and what counting produces.
`,
      before:``,
      after:``,
      link:'',
  
    },
    pitfalls:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below comes up in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip counts the event and the sample space in different ways. Both must be counted the same way, ordered or unordered; results described without order are not equally likely; draws without replacement change the probability at each draw; and a condition shrinks the sample space to the outcomes inside it. Working the answer out draw by draw catches each slip.`,
      link:'',
    },
    obj10:{
      title:``,
      content:``,
      before:``,
      after:``,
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
    title: "Counting as the Foundation of Classical Probability",
    content: `In classical probability theory, calculating probabilities often reduces to a counting problem. When outcomes are finite and equally likely, the probability of an event is simply the ratio of favorable outcomes to total outcomes. This fundamental relationship makes combinatorics—the mathematics of counting—an essential tool in probability.

Understanding how to count correctly determines whether probability calculations are accurate. The structure of an experiment dictates which counting method applies: whether order matters, whether repetition is allowed, and how outcomes are grouped. These distinctions directly affect probability values.

This page explains how counting methods connect to probability calculations, from basic classical formulas to conditional probability, expectation, and discrete distributions. All specific counting techniques (permutations, combinations, etc.) are covered in the dedicated combinatorics section.`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const ogOrdered = { kind: 'dice', svgTitle: 'Two dice: a 1 and a 2 is two ordered outcomes, (1,2) and (2,1); two 1s is only one, (1,1)',
    events: [{ label: 'a 1 and a 2', test: (a, b) => (a === 1 && b === 2) || (a === 2 && b === 1), color: 'f' }, { label: 'two 1s', test: (a, b) => a === 1 && b === 1, color: 'r' }],
    notes: [{ text: 'P(a 1 and a 2) = 2/36', color: 'f' }, { text: 'P(two 1s) = 1/36', color: 'r' }, { text: 'count ordered pairs,' }, { text: 'not unordered sets' }],
    caption: 'An unordered result can hide two ordered outcomes' };
  const ogRestricted = { kind: 'dice', svgTitle: 'Two dice given at least one 6: 11 outcomes remain, and only (6,6) is a double, so P(double | a 6) = 1/11',
    condition: { label: 'no 6: removed', test: (a, b) => a === 6 || b === 6 },
    events: [{ label: 'double', test: (a, b) => a === b, color: 'r' }],
    notes: [{ text: 'given at least one 6:' }, { text: '11 outcomes remain' }, { text: 'P(double | a 6) = 1/11', color: 'r' }, { text: 'unconditionally 6/36', color: 'g' }],
    caption: 'Conditioning removes outcomes, then counts again' };
  // Birthday problem: P(at least one shared birthday) in percent for n = 0..60, joined by straight lines.
  const bdMatch = [0];
  for (let n = 1, q = 1; n <= 61; n += 1) { q *= (365 - n + 1) / 365; bdMatch.push(100 * (1 - q)); }
  const bdCurve = (x) => { const i = Math.min(Math.floor(x), 60); return bdMatch[i] + (bdMatch[i + 1] - bdMatch[i]) * (x - i); };
  const fpBirthday = { kind: 'pieces', svgTitle: 'Probability of a shared birthday against group size: 50.7% at 23 people, 97% at 50 people', xRange: [0, 60], yRange: [0, 100], xStep: 10, yStep: 10, xLetter: 'n', yLetter: '%',
    pieces: [
      { fn: () => 50, from: 0, to: 0, ends: [null, null], color: 'r', ghost: [[0, 60]] },
      { fn: bdCurve, from: 0, to: 60, ends: [null, null], color: 'f' },
    ],
    points: [{ x: 23, y: bdMatch[23], label: '23 people: 50.7%', pos: 'se' }, { x: 50, y: bdMatch[50], label: '50 people: 97%', pos: 'se' }],
    caption: 'At 23 people a match is already more likely than not' };
  const conceptIntroFigures = {
    countTable: ciCountTable,
  };

  const demoUnits = {
    u_1_0: demoUnitFrame({
      svg: diceSampleSpaceDiagrams.sum7,
      caption: 'Sum equals 7: six of the 36 equally likely cells',
      text: 'The classical formula counts cells: the event has six outcomes, the sample space has 36, so its probability is 6 over 36. Counting only works because every cell carries the same 1/36, which is the equally likely assumption built into the formula. Highlight other events and count their cells on the',
      href: '/probability/visual-tools/dice-roll',
      linkText: 'dice roll sample space explorer',
    }),
    u_3_1: demoUnitFrame({
      svg: coinSampleSpaceDiagrams.none,
      caption: 'Three tosses: the eight sequences of heads and tails',
      text: 'A coin-toss experiment is counted as ordered sequences: three tosses give 2 times 2 times 2, that is 8 outcomes, each with probability 1/8. The labels group the sequences by the number of heads, which is where the binomial coefficients enter. Select a number of heads and count the matching sequences on the',
      href: '/probability/visual-tools/coin-toss',
      linkText: 'coin toss sample space explorer',
    }),
    orderedPairs: demoUnitFrame({
      svg: renderOutcomeGrid(ogOrdered),
      caption: 'Ordered outcomes behind an unordered result',
      text: 'The 36 equally likely outcomes of two distinguishable dice. The result a 1 and a 2 does not say which die shows which, so it covers two cells, (1,2) and (2,1), and has probability 2/36. Two 1s is a single cell, (1,1), with probability 1/36. Counting unordered results as if each were one outcome would make them look equally likely; the outcome space has to be defined first, then counted.',
    }),
    birthdayCurve: demoUnitFrame({
      svg: renderFunctionPlotV4(fpBirthday),
      caption: 'Probability of a shared birthday by group size',
      text: 'The horizontal axis is the number of people and the vertical axis is the probability of at least one match, in percent. The curve starts slowly, crosses the dashed 50% line between 22 people (47.6%) and 23 people (50.7%), and is already at 97% for 50 people. It rises this fast because the number of pairs grows much faster than the number of people: 10 people make 45 pairs, 23 make 253, and 50 make 1225.',
    }),
    restricted: demoUnitFrame({
      svg: renderOutcomeGrid(ogRestricted),
      caption: 'Conditioning as counting in a smaller space',
      text: 'Learning that at least one die shows a 6 removes every outcome without a 6 (greyed out). Eleven equally likely outcomes remain, the last row and the last column. Among them only (6,6) is a double, so P(double | at least one 6) = 1/11, below the unconditional 6/36 = 1/6. The probability changed because the space being counted changed.',
    }),
  };

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'counting-the-event-and-the-sample-space-differently', name: `Counting the event and the sample space differently`, errorAt: 1,
        what: `The event is counted as unordered selections and the sample space as ordered ones, or the other way round. The fraction then compares two different kinds of outcome, and the result is off by a constant factor.`,
        wrong: [`Two cards are drawn from a standard deck of $52$, and the event is that both are aces.`, `The event is counted as unordered pairs of aces, the sample space as ordered draws:
$$P = \\frac{\\binom{4}{2}}{52 \\cdot 51} = \\frac{6}{2652} = \\frac{1}{442}$$`],
        right: [`Two cards are drawn from a standard deck of $52$, and the event is that both are aces.`, `Count both unordered, or both ordered.`, `$$P = \\frac{\\binom{4}{2}}{\\binom{52}{2}} = \\frac{6}{1326} = \\frac{1}{221}$$
$$\\text{or}$$
$$P = \\frac{4 \\cdot 3}{52 \\cdot 51} = \\frac{12}{2652} = \\frac{1}{221}$$`],
        why: `The two counts are made separately, often with different tools. A combination answers "which aces", while the product rule answers "how many ways to draw", and nothing in the fraction shows that the two use different outcomes.`,
        check: `Work the answer out a second way, draw by draw: $\\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{12}{2652} = \\frac{1}{221}$. An answer that is off by a factor of $2$, or of $k!$ for $k$ items, points to a mixed structure.` },
      { id: 'counting-unordered-results-as-equally-likely', name: `Counting unordered results as equally likely`, errorAt: 1,
        what: `The results of an experiment are described without order, such as "two heads" or "a 1 and a 2", and each such result is treated as one outcome of an equally likely sample space.`,
        wrong: [`Three fair coins are tossed.`, `The number of heads can be $0$, $1$, $2$ or $3$; that is four results, so
$$P(\\text{exactly 2 heads}) = \\frac{1}{4}$$`],
        right: [`Three fair coins are tossed.`, `The equally likely outcomes are the $2^3 = 8$ ordered sequences. Exactly two heads occur in HHT, HTH and THH, so
$$P(\\text{exactly 2 heads}) = \\frac{3}{8}$$`],
        why: `The question asks about a count, and listing the possible counts feels like listing the outcomes. The classical formula is then applied to a sample space whose members are not equally likely.`,
        check: `Ask whether each listed result can happen in only one way. Here $0$ heads happens only as TTT, but $2$ heads happens in three ways; the correct probabilities $\\frac{1}{8}, \\frac{3}{8}, \\frac{3}{8}, \\frac{1}{8}$ add up to $1$ and are not all equal.` },
      { id: 'using-the-binomial-without-replacement', name: `Using the binomial without replacement`, errorAt: 1,
        what: `Items are drawn without replacement, but the draws are treated as independent trials with a fixed success probability, and the binomial formula is used.`,
        wrong: [`An urn holds $5$ red and $5$ blue balls, and $3$ are drawn without replacement.`, `With $p = \\frac{5}{10} = \\frac{1}{2}$,
$$P(\\text{3 red}) = \\binom{3}{3}\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$$`],
        right: [`An urn holds $5$ red and $5$ blue balls, and $3$ are drawn without replacement.`, `The count is hypergeometric, because every draw changes the urn.`, `$$P(\\text{3 red}) = \\frac{\\binom{5}{3}\\binom{5}{0}}{\\binom{10}{3}} = \\frac{10}{120} = \\frac{1}{12}$$`, `Draw by draw the same value appears: $\\frac{5}{10} \\cdot \\frac{4}{9} \\cdot \\frac{3}{8} = \\frac{60}{720} = \\frac{1}{12}$.`],
        why: `The first draw has the same probability in both models, $\\frac{1}{2}$, so the setup looks like repeated trials.`,
        check: `Look at the last draw. After two red balls are gone, only $3$ of the $8$ remaining balls are red, so the third draw succeeds with probability $\\frac{3}{8}$, not $\\frac{1}{2}$. The binomial is only a close approximation when the sample is a small part of a large population; here $3$ of $10$ balls are drawn.` },
      { id: 'keeping-the-full-sample-space', name: `Keeping the full sample space`, errorAt: 1,
        what: `A condition is given, the outcomes of the event inside the condition are counted correctly, but the count is divided by the size of the original sample space instead of the restricted one.`,
        wrong: [`Two fair coins are tossed, and it is known that at least one shows heads.`, `For both heads, the one outcome HH is divided by all four outcomes:
$$P(\\text{two heads} \\mid \\text{at least one head}) = \\frac{1}{4}$$`],
        right: [`Two fair coins are tossed, and it is known that at least one shows heads.`, `The condition removes TT, so the restricted space is HH, HT, TH, with $3$ outcomes.`, `$$P(A \\mid B) = \\frac{|A \\cap B|}{|B|} = \\frac{1}{3}$$`],
        why: `The classical formula has $|\\Omega|$ in the denominator, and $\\Omega$ is not rewritten after the condition is applied.`,
        check: `Compare with the unconditional probability. $P(\\text{two heads}) = \\frac{1}{4}$ as well, so the wrong answer ignores the information completely. Since HH lies inside the condition, removing outcomes can only raise its probability.` },
    ],
  };

  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/combinatorics')

  return {
    props: {
    pageFactData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      obj4Table,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Combinatorics in Probability: Counting and Classical Formula | Learn Math Class",
        description: "Learn how combinatorics and counting methods form the foundation of classical probability. Understand finite sample spaces, equally likely outcomes, and the classical probability formula.",
        keywords: keyWords.join(", "),
        url: "/probability/combinatorics",
        name: "Combinatorics in Probability"
      }
    }
  }
}

const FACT_COMPONENTS = {}

export default function CombinatoricsPage({ pageFactData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `To find a probability, count the favourable outcomes and divide by the possible ones — it seems to work everywhere.`,
        content: [
          `With one die, the chance of an even number is $\\frac{3}{6}$: three favourable faces out of six. Try the same recipe on the total of two dice.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Counting the 11 possible totals gives P(7) = P(12) = 1/11 — yet sevens come up six times as often as twelves.`,
        content: [
          ciTable('countTable'),
          `A $12$ needs both dice to show $6$; a $7$ can come from six different pairs, from $(1, 6)$ to $(6, 1)$. The two rows cannot both be right.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `The 11 totals are not equally likely; the 36 ordered pairs are — and the recipe needs equally likely outcomes.`,
        content: [
          `Read aloud it is **favourable outcomes over possible outcomes**, and that phrasing is where the trouble hides: the equally-likely assumption appears nowhere in the marks. The line looks like a definition of probability and is only a special case of one, so the condition has to travel alongside it in words.`,
          `When these assumptions fail, counting alone is no longer sufficient and other probability tools are required.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `In a **classical probability model** the sample space is finite and every outcome is equally likely, so the probability of an event $A$ is $P(A) = \\frac{|A|}{|\\Omega|}$.`,
        formula: [
          `In classical probability models, probabilities are computed using`,
          `$P(A)=\\dfrac{|A|}{|\\Omega|}$`,
          `This formula applies only when the [sample space](!/probability/sample-space) $\\Omega$ is finite and all outcomes are equally likely.
Under these conditions, probability values are determined entirely by counting — the [cardinality bars](!/set-theory/cardinality#notation) $|A|$ and $|\\Omega|$ measure how many outcomes belong to an [event](!/probability/events) and how many outcomes are possible in total.`,
        ],
        footer: `So for two dice, with $\\Omega$ the $36$ ordered pairs, $P(\\text{total } 7) = \\frac{6}{36} = \\frac{1}{6}$.`,
      },
      {
        id: 'kind',
        lead: `In such models, finding a probability becomes a counting problem.`,
        content: [
          <div key={'unit-u_1_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_1_0 }} />,
          `How outcomes are organised for counting is taken up next.`,
          `@academic[punchline:Favourable over possible is a probability only when every possible outcome is equally likely.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `The right outcomes have to be counted: pairs, not totals; arrangements, not just contents.`,
        content: `Whether order matters and whether items may repeat decides which outcomes are equally likely. These choices are set out in [counting structures used by probability models](!/probability/combinatorics#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the counting structures probability uses, counting in classical experiments, and the step from counting to distributions.`,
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
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-orderedPairs'} dangerouslySetInnerHTML={{ __html: demoUnits.orderedPairs }} />,
          `With two dice the 21 unordered results are not equally likely; the 36 ordered pairs are.`,
                  <div key={'unit-u_3_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_3_1 }} />,
          `Repeating such counts across trials produces the distributions of the next section.`,
          `@academic[punchline:The question, not the physical experiment, decides what counts as one outcome, and that decision comes before any counting.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a probability by counting outcomes](!/probability/methods/classical-probability) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve playing card probability problems](!/probability/methods/card-problems) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve urn and ball-drawing problems](!/probability/methods/urn-problems) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-combinatorics-counting-distributions-matrix'}
            id="combinatorics-counting-distributions-matrix"
            title="From Counting to Distributions"
            source="/probability/combinatorics"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `
The hypergeometric count also judges claims of skill. In a tasting test, $8$ cups of tea are prepared, $4$ with the milk poured in first and $4$ with the tea poured in first, and the taster, told that there are four of each, picks out the $4$ cups believed to be milk-first. Each possible answer is an unordered selection of $4$ cups out of $8$, and the number of milk-first cups among them is the hypergeometric count of the second row of the table: $4$ items drawn without replacement from $8$, of which $4$ are of the marked type.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-restricted'} dangerouslySetInnerHTML={{ __html: demoUnits.restricted }} />,
          `The same counting on the restricted space is what Bayes' theorem formalizes.`,
        ]
    },
    {
        id:'birthday-paradox',
        title:sectionsContent.birthday.title,
        link:sectionsContent.birthday.link,
        content:[
          sectionsContent.birthday.content,
          <div key={'unit-birthdayCurve'} dangerouslySetInnerHTML={{ __html: demoUnits.birthdayCurve }} />,
          sectionsContent.birthday.after,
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
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-combinatorics-summary-matrix'}
            id="combinatorics-summary-matrix"
            title="Summary"
            source="/probability/combinatorics"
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
            id="probability-counting-pitfalls"
            title="Common pitfalls in counting probabilities"
            source="/probability/combinatorics"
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
        title:`Combinatorics in Probability FAQ`,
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
    //     id:'10',
    //     title:sectionsContent.obj10.title,
    //     link:sectionsContent.obj10.link,
    //     content:[
    //       sectionsContent.obj10.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Combinatorics in Probability</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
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
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}