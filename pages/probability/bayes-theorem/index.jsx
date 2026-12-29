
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
//     'Bayes theorem',
//     'Bayes rule',
//     'conditional probability',
//     'posterior probability',
//     'prior probability',
//     'Bayesian inference',
//     'likelihood',
//     'total probability',
//     'Bayes formula',
//     'Bayes theorem explained',
//     'updating probabilities',
//     'Bayesian reasoning',
//     'diagnostic reasoning',
//     'probability update',
//     'Bayes theorem examples'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is Bayes' theorem?",
//       answer: "Bayes' theorem is a fundamental formula in probability that describes how to update the probability of a situation when new information becomes available. It connects prior beliefs with observed evidence to produce updated (posterior) probabilities in a mathematically consistent way."
//     },
//     obj2: {
//       question: "How does Bayes' theorem work?",
//       answer: "Bayes' theorem works by combining three components: the prior probability (initial belief), the likelihood (how compatible the observation is with each possibility), and normalization (accounting for all ways the observation could occur). These are combined to produce an updated probability that reflects both prior knowledge and new evidence."
//     },
//     obj3: {
//       question: "What is the difference between prior and posterior probability?",
//       answer: "Prior probability is the initial assessment of how likely something is before any new information is considered. Posterior probability is the updated assessment after taking new evidence into account. Bayes' theorem provides the formula for moving from prior to posterior probabilities."
//     },
//     obj4: {
//       question: "When should I use Bayes' theorem?",
//       answer: "Use Bayes' theorem when you observe evidence and want to reason about underlying causes, when you need to update probabilities based on new information, or when you know P(B|A) but need P(A|B). It's essential for diagnostic reasoning, classification problems, and any situation requiring principled probability updates."
//     },
//     obj5: {
//       question: "What are common mistakes when using Bayes' theorem?",
//       answer: "Common mistakes include confusing P(A|B) with P(B|A), ignoring prior probabilities and focusing only on how well evidence fits, assuming independence without justification, and overlooking the normalization step that ensures updated probabilities remain consistent across all possibilities."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Bayes' Theorem",
//       "description": "Learn Bayes' theorem: how to update probabilities with new information. Understand prior, posterior, and likelihood with clear explanations and practical examples.",
//       "url": "https://www.learnmathclass.com/probability/bayes-theorem",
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
//         "name": "Bayes' Theorem"
//       },
//       "teaches": [
//         "How Bayes' theorem updates probabilities when information changes",
//         "Connection between conditional probability and Bayes' theorem",
//         "The formula for Bayes' theorem and its components",
//         "Role of prior probability, likelihood, and posterior probability",
//         "How total probability and chain rule relate to Bayes' theorem",
//         "Common mistakes in applying Bayes' theorem",
//         "Practical applications in diagnostic reasoning and classification"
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
//           "name": "Bayes' Theorem",
//           "item": "https://www.learnmathclass.com/probability/bayes-theorem"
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
// - [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, the quantity Bayes' theorem inverts
// - [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ underlying all terms in the formula
// - [Disjoint Sets](!/probability/definitions#disjoint_sets) — partition elements must be disjoint
// - [Event](!/probability/definitions#event) — the observed evidence $A$ and the hypotheses $B_j$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     situation:{
//       title:`How Information Changes Probability`,
//       content:`
// Bayes' theorem appears in situations where we observe something directly, but care about something that is not directly visible. We see evidence, data, or outcomes, while the underlying cause or explanation remains uncertain.

// In many problems, the probability of observing evidence given a cause is easier to assess than the probability of the cause given the evidence. This asymmetry creates a gap: we know how likely the evidence is under different scenarios, but we want to reason in the opposite direction.

// Bayes' theorem provides the bridge between these two perspectives. It shows how information flows from what we can observe to what we want to infer, allowing probabilities to be updated in a principled and consistent way.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     words:{
//       title:`Bayes' Theorem Explained in Words`,
//       content:`
// Bayes' theorem describes how to update the probability of a situation once new information is taken into account. It explains how what we believed before should be adjusted after an observation is made.

// The idea is simple in principle. We start with an initial assessment of how likely different possibilities are. We then consider how compatible each possibility is with what we observed. Finally, these assessments are combined and rescaled so that the updated probabilities remain consistent.

// This verbal description captures the essence of Bayes' theorem before any symbols appear. The formula that follows is simply a precise way to express this update process using [conditional probability](!/probability/conditional-probability).
// `,
//       before:``,
//       after:``,
  
//     },
  
//     conditional:{
  
//       title:`Connection to Conditional Probability`,
//       content:`
// Bayes' theorem is built entirely from [conditional probability](!/probability/conditional-probability). It does not introduce a new type of probability or a separate rule. Instead, it reorganizes conditional probabilities to answer a different kind of question.

// Conditional probability tells us how likely one event is when another has occured already. Bayes' theorem takes this idea and reverses the direction: it relates the probability of a cause given an observation to the probability of observing that outcome given the cause.

// Because of this, Bayes' theorem cannot be understood in isolation. It is a direct consequence of how [conditional probability](!/probability/conditional-probability) works, and its meaning becomes clear only when conditioning is already familiar.
// `,
//       before:``,
//       after:``,
  
//     },
//     notation:{
//       title:`Useful Notation`,
//       content:`
// Before writing Bayes' theorem formally, we fix the symbols used to describe the situation:

// - $A$ — the event or situation we want to assess  
// - $B$ — the observed event or condition  
// - $P(A)$ — the initial probability assigned to $A$  
// - $P(B \\mid A)$ — how likely $B$ is under the assumption that $A$ occurred  
// - $P(A \\mid B)$ — the updated probability of $A$ once $B$ is known  

// This notation makes it clear which quantities are known, which are updated, and how conditional probability is used to connect them in the formula that follows.
// `,
//       before:``,
//       after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,
  
//     },
//     formula:{
//       title:`Bayes' Theorem (The Formula)`,
//       content:`
// Bayes' theorem expresses the update of probability in a single relation built from conditional probability:

// $$P(A \\mid B) = \\dfrac{P(B \\mid A)\\P(A)}{P(B)}$$

// Each part of the formula has a clear role.

// The term $P(A)$ represents the starting assessment before any information is known. 

// The term $P(B \\mid A)$ measures how compatible the observation is with that situation. 

// The denominator $P(B)$ ensures that the updated probabilities remain properly scaled.

// This formula does not introduce a new rule. It follows directly from the definition of conditional probability and the basic structure of probability theory.
// `,
//       before:``,
//       after:``,
  
//     },
//     total:{
//       title:`The Role of Total Probability`,
//       content:`
// The denominator in Bayes' theorem is not arbitrary. It plays a precise role: it accounts for all the different ways the observed event could occur. This is exactly the idea captured by total probability.

// When an observation can arise from several mutually exclusive situations, total probability combines their contributions into a single overall probability. Bayes' theorem uses this combined value to normalize the update, ensuring that the revised probabilities across all possibilities remain consistent.

// Seen this way, Bayes' theorem is not complete on its own. Total probability is the mechanism that makes the update coherent, tying Bayes' theorem directly to how probability is distributed across cases.
// `,
//       before:``,
//       after:``,
  
//     },
//     chain:{
//       title:`Chain Rule Perspective`,
//       content:`
// Bayes' theorem can also be understood as a rearrangement of joint probability. The chain rule expresses a joint event as a product of conditional probabilities taken in a particular order.

// Bayes' theorem changes that order. It takes the same joint probability and factors it differently, allowing us to move from the probability of an observation given a situation to the probability of the situation given the observation.

// This perspective removes any sense of mystery. Bayes' theorem is not an extra principle layered onto probability; it is a consequence of how joint probabilities can be decomposed and recombined.
// `,
//       before:``,
//       after:``,
  
//     },
//     independence:{
//       title:`When Independence Simplifies Bayes' Theorem`,
//       content:`
// In some situations, the relationship between [events](!/probability/events) is especially simple. When an observation does not depend on a particular situation, [independence](!/probability/independence) removes part of the Bayes' formula entirely.

// If the observation behaves the same way regardless of whether a situation occurred, then knowing the situation adds no information about the observation. In this case, certain conditional terms collapse, and the update becomes much simpler.

// This is powerful, but also risky. Independence assumptions can dramatically simplify reasoning, yet they must be justified. When independence is assumed without support, Bayes' theorem may produce results that look precise but are conceptually wrong.
// `,
//       before:``,
//       after:``,
  
//     },
//     examples:{
//       title:`Examples `,
//       content:`
// **1. Diagnostic reasoning**  
// We observe an outcome and want to reason about its cause. Different situations could have produced what we saw, and Bayes' theorem weighs those possibilities according to both how plausible they were beforehand and how well they explain the observation.

// **2. Classification intuition**  
// An item belongs to one of several categories, and we observe some of its features. Bayes' theorem updates the probability of each category by combining how common the category is with how typical the features are for that category.

// **3. When intuition fails**  
// People often judge likelihoods by focusing only on how striking an observation is, ignoring how common the underlying situations are. Bayes' theorem corrects this by forcing both aspects to be considered together.

// These examples show Bayes' theorem as a reasoning tool rather than a calculation trick. It organizes how probabilities should change when information arrives.
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes`,
//       content:`
// Bayes' theorem is often misapplied, not because the formula is difficult, but because its structure is misunderstood.

// A frequent mistake is confusing $P(A \\mid B)$ with $P(B \\mid A)$. These two quantities describe different questions, and swapping them can completely change the interpretation of a result.

// Another common error is ignoring the starting probabilities and focusing only on how well an observation fits a situation. This leads to conclusions that feel intuitive but are mathematically inconsistent.

// Independence is also often assumed without justification. Treating terms as independent when they are not can simplify the formula while quietly breaking its meaning.

// Finally, the normalization step is sometimes overlooked. Without accounting for all the ways an observation can occur, the updated probabilities cannot be interpreted correctly.
// `,
//       before:``,
//       after:``,
  
//     },
//     matters:{
//       title:`Why Bayes' Theorem Matters`,
//       content:`
// Bayes' theorem provides a principled way to revise probabilities when information changes. It formalizes how uncertainty should be updated rather than left to intuition or ad-hoc adjustments.

// This update mechanism is central to learning from data, making decisions under uncertainty, and reasoning about hidden causes. It explains how observations influence beliefs without discarding prior structure or introducing inconsistencies.

// Because of this, Bayes' theorem underlies a wide range of methods in statistics, data analysis, and probabilistic modeling. Wherever probabilities are revised in light of new information, Bayes' theorem is operating in the background, whether it is stated explicitly or not.
// `,
//       before:``,
//       after:``,
  
//     },
//     fits:{
//       title:`How Bayes' Theorem Fits into Probability`,
//       content:`
// Bayes' theorem does not stand alone. It sits at a junction where several core probability ideas meet.

// It relies on the [axioms](!/probability/axioms) to ensure probabilities are assigned consistently. It is built directly from [conditional probability](!/probability/conditional-probability). It uses total probability to account for all possible ways an observation can occur. In special cases, independence simplifies its structure and interpretation.

// Seen this way, Bayes' theorem is not an isolated formula, but a structural link that connects many parts of probability into a single coherent update mechanism.
// `,
//       before:``,
//       after:``,
  
//     },
//     connections:{
//       title:`Connections to Other Probability Concepts`,
//       content:`
// Bayes' theorem connects directly to many of the core ideas in probability and helps unify them into a single framework.

// • [Conditional probability](!/probability/conditional-probability) provides the basic mechanism Bayes' theorem reorganizes.
// • [Total probability](!/probability/total-probability) supplies the normalization that keeps updated probabilities consistent.
// • [Independence](!/probability/independence) identifies special cases where the update simplifies.
// • **Chain rule** explains Bayes' theorem as a rearrangement of joint probability.
// • [Probability axioms](!/probability/axioms) guarantee that the update follows consistent rules.
// • [Random variables](!/probability/random-variables) and [distributions](!/probability/distributions) extend Bayes' theorem beyond events to numerical outcomes.

// Through these connections, Bayes' theorem acts as a bridge rather than an endpoint, linking foundational principles with practical probabilistic reasoning.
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
//     title: "Probability After Information",
//     content: `
// Probability does not stay fixed when new information appears. What we believe about a situation often changes once evidence is observed, data is collected, or a condition becomes known. Bayes' theorem captures this process in a precise and consistent way.

// At its core, Bayes' theorem describes how probabilities should update when we move from what we believed *before* seeing evidence to what we should believe *after*. It connects prior knowledge with new information and explains how both should be combined rather than treated separately.

// This idea is not an add-on to probability theory. Bayes' theorem sits at the intersection of conditional probability, total probability, and independence, tying them together into a single update mechanism. The sections that follow show how this connection works and why Bayes' theorem plays such a central role in probabilistic reasoning.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Bayes' Theorem: Updating Probabilities with New Evidence | Learn Math Class",
//         description: "Learn Bayes' theorem: how to update probabilities with new information. Understand prior, posterior, and likelihood with clear explanations and practical examples.",
//         keywords: keyWords.join(", "),
//         url: "/probability/bayes-theorem",
//         name: "Bayes' Theorem"
//       }
//     }
//   }
// }

// export default function BayesPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'situation',
//         title:sectionsContent.situation.title,
//         link:'',
//         content:[
//           sectionsContent.situation.content,
//         ]
//     },
//     {
//         id:'words',
//         title:sectionsContent.words.title,
//         link:'',
//         content:[
//           sectionsContent.words.content,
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
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:'',
//         content:[
//           sectionsContent.notation.content,
//           sectionsContent.notation.after,
//         ]
//     },
//     {
//         id:'formula',
//         title:sectionsContent.formula.title,
//         link:'',
//         content:[
//           sectionsContent.formula.content,
//         ]
//     },
//     {
//         id:'total',
//         title:sectionsContent.total.title,
//         link:'',
//         content:[
//           sectionsContent.total.content,
//         ]
//     },
//     {
//         id:'chain',
//         title:sectionsContent.chain.title,
//         link:'',
//         content:[
//           sectionsContent.chain.content,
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
//         id:'examples',
//         title:sectionsContent.examples.title,
//         link:'',
//         content:[
//           sectionsContent.examples.content,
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
//         id:'matters',
//         title:sectionsContent.matters.title,
//         link:'',
//         content:[
//           sectionsContent.matters.content,
//         ]
//     },
//     {
//         id:'fits',
//         title:sectionsContent.fits.title,
//         link:'',
//         content:[
//           sectionsContent.fits.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Bayes&apos; Theorem</h1>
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



// tables-optimized: v4 | 2026-05-23 | 3 tables (formula aggregation, mistakes aggregation, overview summary capstone)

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
import conditionalTreeDiagrams from '@/app/components/probability/conditional-probability-demo/conditionalTreeDiagrams'
import totalProbabilityDiagrams from '@/app/components/probability/total-probability/totalProbabilityDiagrams'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Bayes' theorem tells you how to update a probability when new information arrives. The page derives it from conditional probability, explains the prior, likelihood and posterior, shows the role of total probability in the denominator, and works through examples, including when independence simplifies the calculation and the common mistakes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="14" width="28" height="16" rx="3" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="20" y="25" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">P(B|A)</text><rect x="46" y="14" width="28" height="16" rx="3" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="60" y="25" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">P(A|B)</text><path d="M34 22 L44 22" fill="none" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="44,19 44,25 48,22" fill="#185FA5"/><text x="40" y="48" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">P(A|B) =</text><text x="40" y="60" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">P(B|A) P(A) / P(B)</text><text x="40" y="74" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">update with evidence</text></svg>`,
}

// MistakeFix (ledger) 2026-11-18: replaces the table mistakesTable (mistake and its correction); the four rows and their wording come from the table.
const bayesMistakesLedger = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { notTrue: 'Mistake', instead: 'Correction' },
  mistakes: [
    { id: 'bayes-swap', wrong: 'Confusing $P(A|B)$ with $P(B|A)$', truth: 'These answer different questions; swapping them reverses the meaning of the result.' },
    { id: 'bayes-priors', wrong: 'Ignoring priors and focusing only on fit', truth: 'Priors and likelihoods must both be weighed: base rates cannot be discarded just because the evidence is striking.' },
    { id: 'bayes-independence', wrong: 'Assuming independence without justification', truth: 'Independence can simplify the formula, but treating dependent terms as independent quietly breaks the update.' },
    { id: 'bayes-normalize', wrong: 'Skipping the normalization step', truth: 'Without dividing by $P(B)$ (or summing over all hypotheses), the posterior probabilities will not sum to $1$ and cannot be interpreted correctly.' },
  ],
}

const cm_bayesRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"hub":{"center":{"name":"Bayes' theorem","sub":"a bridge rather than an endpoint"},"groups":[{"name":"What it is built on","items":[{"name":"Conditional probability","href":"/probability/conditional-probability","why":"the basic mechanism Bayes' theorem reorganizes"},{"name":"Total probability","href":"/probability/total-probability","why":"supplies the normalization"},{"name":"Chain rule","href":"/probability/bayes-theorem#chain","why":"Bayes' theorem as a rearrangement of joint probability"},{"name":"Probability axioms","href":"/probability/axioms","why":"guarantee that the update follows consistent rules"}]},{"name":"Special case","items":[{"name":"Independence","href":"/probability/independence","why":"where the update simplifies"}]},{"name":"Where it extends","items":[{"name":"Random variables","href":"/probability/random-variables","why":"beyond events to numerical outcomes"},{"name":"Distributions","href":"/probability/distributions","why":"beyond events to numerical outcomes"}]}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaAnatomy from '@/app/components/infographics/FormulaAnatomy/FormulaAnatomy'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table overviewTable ("Where Bayes' Theorem Fits — At a Glance"); converted from the table's own cells.
const fm_overviewTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Concept","features":[{"id":"c1","name":"What Bayes' theorem draws from it","type":"text"},{"id":"c2","name":"What Bayes' theorem adds in return","type":"text"}],"items":[{"id":"r1","name":"[Conditional probability](!/probability/conditional-probability)","values":{"c1":"the basic mechanism of conditioning on an event","c2":"a way to reverse the direction of conditioning — from P(B|A) to P(A|B)"}},{"id":"r2","name":"[Total probability](!/probability/total-probability)","values":{"c1":"a way to express P(B) as a sum across mutually exclusive hypotheses","c2":"the denominator that keeps the posterior coherent across all hypotheses"}},{"id":"r3","name":"Chain rule","values":{"c1":"a decomposition of the joint probability of A and B","c2":"a re-factoring of that decomposition that exposes the inverse conditional"}},{"id":"r4","name":"[Independence](!/probability/independence)","values":{"c1":"cases where P(B|A) equals P(B)","c2":"a structural simplification: the formula collapses and the update becomes trivial"}},{"id":"r5","name":"Prior knowledge","values":{"c1":"an initial assessment of how likely each hypothesis is","c2":"a principled rule for revising that prior in light of evidence"}}]};

// FeatureMatrix 2026-11-14: replaces the table formulaTable ("Bayes' Theorem (The Formula)"); converted from the table's own cells.
const fm_formulaTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Symbol","features":[{"id":"c1","name":"Name","type":"text"},{"id":"c2","name":"Role in the formula","type":"text"}],"items":[{"id":"r1","name":"P(A)","values":{"c1":"Prior","c2":"the starting probability of A before any evidence is taken into account"}},{"id":"r2","name":"P(B|A)","values":{"c1":"Likelihood","c2":"how compatible the observation B is with the situation A"}},{"id":"r3","name":"P(B)","values":{"c1":"Normalization ([total probability](!/probability/total-probability))","c2":"the overall probability of B across all hypotheses; keeps the updated probabilities summing to 1"}},{"id":"r4","name":"P(A|B)","values":{"c1":"Posterior","c2":"the updated probability of A after B is observed — the output of the formula"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Use Bayes' theorem", href: "/probability/methods/bayes-theorem", desc: "Reverse a conditional probability: from P(evidence given cause) to P(cause given evidence).", level: "composite", here: "#formula" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Use the law of total probability", href: "/probability/methods/total-probability", desc: "Split into cases, find the chance of the event in each case, weight by the case and add.", level: "composite" },
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite" },
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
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
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/bayes-theorem')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/probability/bayes-theorem')

  const keyWords = [
    'Bayes theorem',
    'Bayes rule',
    'conditional probability',
    'posterior probability',
    'prior probability',
    'Bayesian inference',
    'likelihood',
    'total probability',
    'Bayes formula',
    'Bayes theorem explained',
    'updating probabilities',
    'Bayesian reasoning',
    'diagnostic reasoning',
    'probability update',
    'Bayes theorem examples'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // formula — aggregation: components of Bayes' formula
  const formulaTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Symbol</th>
      <th style="${tableHeaders.aggregation}">Name</th>
      <th style="${tableHeaders.aggregation}">Role in the formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Prior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the starting probability of A before any evidence is taken into account</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">P(B|A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Likelihood</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how compatible the observation B is with the situation A</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Normalization (<a href="/probability/total-probability" style="${linkStyle}">total probability</a>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the overall probability of B across all hypotheses; keeps the updated probabilities summing to 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">P(A|B)</td>
      <td style="padding: 12px 15px; color: #34495e;">Posterior</td>
      <td style="padding: 12px 15px; color: #34495e;">the updated probability of A after B is observed — the output of the formula</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: error → correction
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Correction</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing P(A|B) with P(B|A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">these answer different questions; swapping them reverses the meaning of the result</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Ignoring priors and focusing only on fit</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">priors and likelihoods must both be weighed — base rates cannot be discarded just because the evidence is striking</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming independence without justification</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence can simplify the formula, but treating dependent terms as independent quietly breaks the update</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Skipping the normalization step</td>
      <td style="padding: 12px 15px; color: #34495e;">without dividing by P(B) (or summing over all hypotheses), the posterior probabilities will not sum to 1 and cannot be interpreted correctly</td>
    </tr>
  </tbody>
</table>
`

  // overview — summary capstone: Bayes' adjacencies
  const overviewTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">What Bayes&apos; theorem draws from it</th>
      <th style="${tableHeaders.summary}">What Bayes&apos; theorem adds in return</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/conditional-probability" style="${linkStyle}">Conditional probability</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the basic mechanism of conditioning on an event</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a way to reverse the direction of conditioning — from P(B|A) to P(A|B)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/total-probability" style="${linkStyle}">Total probability</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a way to express P(B) as a sum across mutually exclusive hypotheses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the denominator that keeps the posterior coherent across all hypotheses</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Chain rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a decomposition of the joint probability of A and B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a re-factoring of that decomposition that exposes the inverse conditional</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cases where P(B|A) equals P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a structural simplification: the formula collapses and the update becomes trivial</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Prior knowledge</td>
      <td style="padding: 12px 15px; color: #34495e;">an initial assessment of how likely each hypothesis is</td>
      <td style="padding: 12px 15px; color: #34495e;">a principled rule for revising that prior in light of evidence</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: "what is Bayes' theorem", "how does it work", "when should I
  // use it" and "common mistakes" each name their own h2. Kept prior vs
  // posterior — no heading uses either word — and added the base-rate
  // failure, the denominator's provenance, the odds form, and sequential
  // updating, none of which any heading surfaces.
  // FAQ pass 2026-10-31: kept all five; obj2's last sentence rewritten, since
  // the notation section names the swap the transposed conditional and keeps
  // "prosecutor's fallacy" for its courtroom form. Added the Monty Hall fact
  // box and "posterior proportional to likelihood times prior" (an Also
  // written line in the notation section); no heading asks either.
  const faqQuestions = {
    obj1: {
      question: "What is the difference between prior and posterior probability?",
      answer: "Prior is the probability of a hypothesis before the evidence is taken into account; posterior is the same hypothesis re-measured once the evidence is in hand — P(A) becoming P(A | B). The words name positions relative to the evidence, not moments in time; nothing has to happen in any particular order for the labels to apply.",
      sectionId: "notation"
    },
    obj2: {
      question: "Why doesn't a 99% accurate test mean a 99% chance of having the disease?",
      answer: "Because 99% accuracy is P(positive | disease), the likelihood, while what you want is P(disease | positive), the posterior. They point in opposite directions. When the disease is rare, the few true positives are swamped by false positives drawn from a much larger healthy population, so the posterior stays small. Swapping the two is called the transposed conditional; in a courtroom it is the prosecutor's fallacy.",
      sectionId: "notation"
    },
    obj3: {
      question: "Where does the denominator P(B) in Bayes' theorem come from?",
      answer: "From the same priors and likelihoods that build the numerator. It is the [law of total probability](!/probability/total-probability) doing denominator duty: every route to the evidence, weighted by its prior. Supplying P(B) from elsewhere double-counts the evidence; omitting it leaves posteriors that no longer sum to one.",
      sectionId: "total"
    },
    obj4: {
      question: "What is the odds form of Bayes' theorem?",
      answer: "Posterior odds equal the likelihood ratio times the prior odds. State Bayes for A and for Aᶜ, then divide: P(B) cancels, leaving no denominator to compute. Watch the scale — odds of 3 mean 3:1, so a probability of 3/4, not 3.",
      sectionId: "notation"
    },
    obj5: {
      question: "Can you apply Bayes' theorem more than once?",
      answer: "Yes — that is the standard way to handle several pieces of evidence. Apply the formula to the first observation, then use the resulting posterior as the prior for the next round; the same number is the posterior of one step and the prior of the next. In odds form, [independent](!/probability/independence) pieces of evidence simply multiply their likelihood ratios.",
      sectionId: "notation"
    },
    obj6: {
      question: "Why does switching doors win two times in three in the Monty Hall problem?",
      answer: "Because the host's choice is evidence. You pick door 1, and the host, who knows where the car is, opens door 3. If the car is behind door 2 he had to open door 3; if it is behind door 1 he could open either and picks door 3 only half the time; a car behind door 3 rules it out. Bayes gives $P(\\text{car 2} \\mid \\text{opens 3}) = \\frac{\\frac{1}{3} \\cdot 1}{\\frac{1}{3} \\cdot \\frac{1}{2} + \\frac{1}{3} \\cdot 1 + \\frac{1}{3} \\cdot 0} = \\frac{2}{3}$.",
      sectionId: "situation"
    },
    obj7: {
      question: "What does “posterior is proportional to likelihood times prior” mean?",
      answer: "It is Bayes' theorem with the division postponed: $P(A \\mid B) \\propto P(B \\mid A)\\,P(A)$. The denominator $P(B)$ is the same for every hypothesis, so it does not change how they compare. Compute likelihood times prior for each hypothesis, then divide by their total at the end so the posteriors sum to 1. For the two machines the products $0.018$ and $0.010$ become $\\frac{9}{14}$ and $\\frac{5}{14}$.",
      sectionId: "notation"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Bayes' Theorem",
      "description": "Learn Bayes' theorem: how to update probabilities with new information. Understand prior, posterior, and likelihood with clear explanations and practical examples.",
      "url": "https://www.learnmathclass.com/probability/bayes-theorem",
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
        "name": "Bayes' Theorem"
      },
      "teaches": [
        "How Bayes' theorem updates probabilities when information changes",
        "Connection between conditional probability and Bayes' theorem",
        "The formula for Bayes' theorem and its components",
        "Role of prior probability, likelihood, and posterior probability",
        "How total probability and chain rule relate to Bayes' theorem",
        "Common mistakes in applying Bayes' theorem",
        "Practical applications in diagnostic reasoning and classification"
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
          "name": "Bayes' Theorem",
          "item": "https://www.learnmathclass.com/probability/bayes-theorem"
        }
      ]
    }
  }

  // Concept introduction (section "situation", "How Information Changes
  // Probability") — template H, open question. Running instance: the page's
  // own test numbers, P(D) = 0.01, P(+ | D) = 0.99, P(+ | not D) = 0.05,
  // counted out of 10,000 people; P(D | +) = 99/594 = 1/6. Old situation text
  // is kept in sectionsContent.situation, unused; its fact aside and three
  // passages are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciCountTable = ciTableOpen(['out of 10,000 people', 'how many', 'test positive']) +
    ciRow(['have the disease (1%)', '100', '99 (the test catches 99%)']) +
    ciRow(['do not have it (99%)', '9,900', '495 (5% false alarms)'], { shade: true }) +
    ciRow(['all positives', '', '594']) +
    ciRow(['positives who are sick', '', '99 out of 594 = 1/6 ≈ 17%'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent={
    obj0: {
  title: `Key Terms`,
  content: `
- [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, the quantity Bayes' theorem inverts
- [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ underlying all terms in the formula
- [Disjoint Sets](!/probability/definitions#disjoint_sets) — partition elements must be disjoint
- [Event](!/probability/definitions#event) — the hypothesis $A$ and the observed evidence $B$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    situation:{
      title:`How Information Changes Probability`,
      content:`
Bayes' theorem appears in situations where we observe something directly, but care about something that is not directly visible. We see evidence, data, or outcomes, while the underlying cause or explanation remains uncertain.


In many problems, the probability of observing evidence given a cause is easier to assess than the probability of the cause given the evidence. This asymmetry creates a gap: we know how likely the evidence is under different scenarios, but we want to reason in the opposite direction.

Bayes' theorem provides the bridge between these two perspectives. It shows how information flows from what we can observe to what we want to infer, allowing probabilities to be updated in a principled and consistent way.
`,
      before:``,
      after:``,
  
  
    },
    words:{
      title:`Bayes' Theorem Explained in Words`,
      content:`
Bayes' theorem describes how to update the probability of a situation once new information is taken into account. It explains how what we believed before should be adjusted after an observation is made.

The idea is simple in principle. We start with an initial assessment of how likely different possibilities are. We then consider how compatible each possibility is with what we observed. Finally, these assessments are combined and rescaled so that the updated probabilities remain consistent.

This verbal description captures the essence of Bayes' theorem before any symbols appear. The formula that follows is simply a precise way to express this update process using [conditional probability](!/probability/conditional-probability).

To compute a posterior probability from your own prior and likelihoods, use the [Bayes calculator](!/probability/calculators/bayes-calculator).

@academic[punchline:An updated probability weighs each possibility twice: by how likely it was beforehand and by how well it explains the observation.]@
`,
      before:``,
      after:``,
  
    },
  
    conditional:{
  
      title:`Connection to Conditional Probability`,
      content:`
Bayes' theorem is built entirely from [conditional probability](!/probability/conditional-probability). It does not introduce a new type of probability or a separate rule. Instead, it reorganizes conditional probabilities to answer a different kind of question.

Conditional probability tells us how likely one event is when another has occurred already. Bayes' theorem takes this idea and reverses the direction: it relates the probability of a cause given an observation to the probability of observing that outcome given the cause.

Because of this, Bayes' theorem cannot be understood in isolation. It is a direct consequence of how [conditional probability](!/probability/conditional-probability) works, and its meaning becomes clear only when conditioning is already familiar.
`,
      before:``,
      after:``,
  
    },
    notation:{
      title:`Bayes' Theorem Notation`,
      lead:`Bayes' theorem introduces no new marks — every symbol in it is already a conditional probability. What it adds is roles: the same $P(\\cdot)$ expressions read as prior, likelihood, evidence and posterior depending on where they stand, and the notation's whole job is keeping the bar's two directions from trading places. Every mark here is catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The given-bar $P(A \\mid B)$ and the joint $P(A \\cap B)$ come from [conditional probability notation](!/probability/conditional-probability#notation), $P(\\cdot)$ itself from the [probability function](!/probability/probability-function#notation), the complement mark $A^c$ from [set operations](!/set-theory/operations#notation), and the summation sign from [sequence notation](!/algebra/sequences/arithmetic#notation).`,
      entries:[
        {
          id:'reversal-pair',
          tex:`$P(A \\mid B),\\; P(B \\mid A)$`,
          read:`the probability of A given B — and of B given A`,
          means:`The same [given-bar](!/probability/conditional-probability#notation), standing in opposite directions: one conditions on the evidence, the other on the hypothesis. Bayes' theorem is the exchange rate between the two — it computes the direction you want from the direction you can measure.`,
          cases:`The likelihood direction $P(B \\mid A)$ is usually the computable one — a model says how the evidence behaves under each scenario; the posterior direction $P(A \\mid B)$ is usually the question being asked. The formula below converts one into the other.`,
          confusedWith:`Each other — the transposed conditional, first row of the **Common Mistakes** table below. A test with $P(\\text{positive} \\mid \\text{disease}) = 0.99$ says nothing by itself about $P(\\text{disease} \\mid \\text{positive})$, which can be small when the disease is rare; in courtroom form this is the prosecutor's fallacy.`,
        },
        {
          id:'prior-posterior',
          tex:`$P(A) \\to P(A \\mid B)$`,
          read:`from the prior of A to the posterior of A given B`,
          means:`One event, two probabilities: bare $P(A)$ carries no bar — nothing assumed — and $P(A \\mid B)$ is the same event re-measured once $B$ is in hand. "Prior" and "posterior" are positions relative to the evidence, not points in time.`,
          cases:`Evidence stacks on the right of the bar, $P(A \\mid B_1 \\cap B_2)$, or arrives in rounds — each round's posterior serves as the next round's prior; hypothesis-flavored texts trade $A, B$ for $H, E$ (hypothesis, evidence) or $H, D$ (data), changing letters and nothing else.`,
          alsoWritten:`Bayesian statistics writes the pair as densities over a parameter: $\\pi(\\theta)$ for the prior and $\\pi(\\theta \\mid x)$ for the posterior, with the [distribution](!/probability/distributions) families supplying the shapes; the objectivist school writes even the prior conditionally, $P(A \\mid I)$, with $I$ the background information.`,
          confusedWith:`A timestamp. In sequential use one and the same number is the posterior of this round and the prior of the next — the words name roles in a single application of the formula, not the order in which anything happened.`,
        },
        {
          id:'denominator-forms',
          tex:`$P(B) = \\sum_j P(B \\mid A_j)\\,P(A_j)$`,
          read:`the total probability of B, summed across all the hypotheses`,
          means:`The normalizer. Written compactly it is just $P(B)$; expanded, it is the [law of total probability](!/probability/total-probability) doing denominator duty — every route to the evidence, weighted by its prior, so the posteriors across all hypotheses sum to one.`,
          cases:`Compact $P(B)$ when the evidence's probability is known outright; the two-case split $P(B \\mid A)\\,P(A) + P(B \\mid A^c)\\,P(A^c)$ when there is only a hypothesis and its complement; the indexed sum when a full partition $A_1, \\dots, A_n$ competes.`,
          alsoWritten:`Not at all: $P(A \\mid B) \\propto P(B \\mid A)\\,P(A)$ — "posterior proportional to likelihood times prior" — postpones the division and normalizes at the end, the standard spelling in Bayesian computation.`,
          confusedWith:`An independent input. $P(B)$ is assembled from the same priors and likelihoods that fill the numerator — supplying it from elsewhere double-counts the evidence; omitting it leaves products that no longer sum to one, the **Common Mistakes** table's final row.`,
        },
        {
          id:'odds-form',
          tex:`$O(A \\mid B) = \\mathrm{LR} \\times O(A)$`,
          read:`posterior odds equal the likelihood ratio times the prior odds`,
          means:`Bayes with the denominator cancelled: state the theorem for $A$ and for $A^c$ and divide — $P(B)$ drops out. Odds are the ratio $O(A) = P(A)/P(A^c)$, and the likelihood ratio $\\mathrm{LR} = P(B \\mid A)/P(B \\mid A^c)$ carries the entire weight of the evidence in one number.`,
          cases:`[Independent](!/probability/independence) pieces of evidence multiply their ratios one after another — the cleanest spelling of sequential updating; two-hypothesis problems, a diagnosis against its absence, are its natural habitat.`,
          alsoWritten:`$\\Lambda$ for the likelihood ratio in detection and engineering texts; the **Bayes factor** in statistical model comparison — the same ratio, renamed by tradition.`,
          confusedWith:`Probability on the wrong scale. $O = 3$ means $3{:}1$, i.e. $P = 3/4$ — odds live on $[0, \\infty)$, probabilities on $[0, 1]$, and feeding one into a slot expecting the other corrupts the update without any visible error.`,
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
      title:`Bayes' Theorem (The Formula)`,
      content:`
Bayes' theorem expresses the update of probability in a single relation built from conditional probability:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

@academic[pitfall,aside:true,width:35%:Ignoring the prior
Comparing defect rates alone, $P(D \\mid M_2) = 0.10 > P(D \\mid M_1) = 0.02$, blames machine 2 for a defective part. But machine 1 makes $90\\%$ of the parts: $P(M_1 \\mid D) = \\frac{0.9 \\cdot 0.02}{0.9 \\cdot 0.02 + 0.1 \\cdot 0.10} = \\frac{9}{14} \\approx 0.64$.
[Read more](!#mistakes)]@

Each part of the formula has a clear role.

The term $P(A)$ represents the starting assessment before any information is known. 

The term $P(B \\mid A)$ measures how compatible the observation is with that situation. 

The denominator $P(B)$ ensures that the updated probabilities remain properly scaled.

This formula does not introduce a new rule. It follows directly from the definition of conditional probability and the basic structure of probability theory. The table below pairs each symbol in the formula with its name and the role it plays in the update.
`,
      before:``,
      after:``,
  
    },
    total:{
      title:`The Role of Total Probability`,
      content:`
The denominator in Bayes' theorem is not arbitrary. It plays a precise role: it accounts for all the different ways the observed event could occur. This is exactly the idea captured by total probability.

When an observation can arise from several mutually exclusive situations, total probability combines their contributions into a single overall probability. Bayes' theorem uses this combined value to normalize the update, ensuring that the revised probabilities across all possibilities remain consistent.

Seen this way, Bayes' theorem is not complete on its own. Total probability is the mechanism that makes the update coherent, tying Bayes' theorem directly to how probability is distributed across cases.
`,
      before:``,
      after:``,
  
    },
    chain:{
      title:`Chain Rule Perspective`,
      content:`
Bayes' theorem can also be understood as a rearrangement of joint probability. The chain rule expresses a joint event as a product of conditional probabilities taken in a particular order.

Bayes' theorem changes that order. It takes the same joint probability and factors it differently, allowing us to move from the probability of an observation given a situation to the probability of the situation given the observation.

This perspective removes any sense of mystery. Bayes' theorem is not an extra principle layered onto probability; it is a consequence of how joint probabilities can be decomposed and recombined.
`,
      before:``,
      after:``,
  
    },
    independence:{
      title:`When Independence Simplifies Bayes' Theorem`,
      content:`
In some situations, the relationship between [events](!/probability/events) is especially simple. When an observation does not depend on a particular situation, [independence](!/probability/independence) removes part of the Bayes' formula entirely.

If the observation behaves the same way regardless of whether a situation occurred, then knowing the situation adds no information about the observation. In this case, certain conditional terms collapse, and the update becomes much simpler.

This is powerful, but also risky. Independence assumptions can dramatically simplify reasoning, yet they must be justified. When independence is assumed without support, Bayes' theorem may produce results that look precise but are conceptually wrong.
`,
      before:``,
      after:``,
  
    },
    examples:{
      title:`Examples `,
      content:`
**1. Diagnostic reasoning**  
We observe an outcome and want to reason about its cause. Different situations could have produced what we saw, and Bayes' theorem weighs those possibilities according to both how plausible they were beforehand and how well they explain the observation.

**2. Classification intuition**  
An item belongs to one of several categories, and we observe some of its features. Bayes' theorem updates the probability of each category by combining how common the category is with how typical the features are for that category.

**3. When intuition fails**  
People often judge likelihoods by focusing only on how striking an observation is, ignoring how common the underlying situations are. Bayes' theorem corrects this by forcing both aspects to be considered together.


A classic screening question shows the effect. A disease affects one person in a thousand, and a test always detects it but also gives a false positive to 5% of healthy people. A person with no symptoms tests positive. How likely is it that this person has the disease? The striking observation is the positive result; the common situation is being healthy.

These examples show Bayes' theorem as a reasoning tool rather than a calculation trick. It organizes how probabilities should change when information arrives.
`,
      before:``,
      after:``,
  
    },
    mistakes:{
      title:`Common Mistakes`,
      content:`
@fact[reversed-conditional-equal-probabilities]@

Bayes' theorem is often misapplied, not because the formula is difficult, but because its structure is misunderstood.

A frequent mistake is confusing $P(A \\mid B)$ with $P(B \\mid A)$. These two quantities describe different questions, and swapping them can completely change the interpretation of a result.

Another common error is ignoring the starting probabilities and focusing only on how well an observation fits a situation. This leads to conclusions that feel intuitive but are mathematically inconsistent.

Independence is also often assumed without justification. Treating terms as independent when they are not can simplify the formula while quietly breaking its meaning.

Finally, the normalization step is sometimes overlooked. Without accounting for all the ways an observation can occur, the updated probabilities cannot be interpreted correctly. The table below pairs each mistake with the correction that prevents it.
`,
      before:``,
      after:``,
  
    },
    matters:{
      title:`Why Bayes' Theorem Matters`,
      content:`
Bayes' theorem provides a principled way to revise probabilities when information changes. It formalizes how uncertainty should be updated rather than left to intuition or ad-hoc adjustments.

This update mechanism is central to learning from data, making decisions under uncertainty, and reasoning about hidden causes. It explains how observations influence beliefs without discarding prior structure or introducing inconsistencies.

Because of this, Bayes' theorem underlies a wide range of methods in statistics, data analysis, and probabilistic modeling. Wherever probabilities are revised in light of new information, Bayes' theorem is operating in the background, whether it is stated explicitly or not.
`,
      before:``,
      after:``,
  
    },
    fits:{
      title:`How Bayes' Theorem Fits into Probability`,
      content:`
Bayes' theorem does not stand alone. It sits at a junction where several core probability ideas meet.

It relies on the [axioms](!/probability/axioms) to ensure probabilities are assigned consistently. It is built directly from [conditional probability](!/probability/conditional-probability). It uses total probability to account for all possible ways an observation can occur. In special cases, independence simplifies its structure and interpretation.

Seen this way, Bayes' theorem is not an isolated formula, but a structural link that connects many parts of probability into a single coherent update mechanism.
`,
      before:``,
      after:``,
  
    },
    connections:{
      title:`Connections to Other Probability Concepts`,
      content:`
Bayes' theorem connects directly to many of the core ideas in probability and helps unify them into a single framework.

• [Conditional probability](!/probability/conditional-probability) provides the basic mechanism Bayes' theorem reorganizes.
• [Total probability](!/probability/total-probability) supplies the normalization that keeps updated probabilities consistent.
• [Independence](!/probability/independence) identifies special cases where the update simplifies.
• **[Chain rule](!/probability/bayes-theorem#chain)** explains Bayes' theorem as a rearrangement of joint probability.
• [Probability axioms](!/probability/axioms) guarantee that the update follows consistent rules.
• [Random variables](!/probability/random-variables) and [distributions](!/probability/distributions) extend Bayes' theorem beyond events to numerical outcomes.

Through these connections, Bayes' theorem acts as a bridge rather than an endpoint, linking foundational principles with practical probabilistic reasoning.
`,
      before:``,
      after:``,
  
    },
    overview:{
      title:`Where Bayes' Theorem Fits — At a Glance`,
      content:`
Bayes' theorem is built from several familiar pieces of probability — conditional probability, total probability, the chain rule, independence, and prior knowledge — and contributes a specific update mechanism on top of each. The table below collects these adjacencies, naming what Bayes' theorem draws from each concept and what it adds in return.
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
    title: "Probability After Information",
    content: `
Probability does not stay fixed when new information appears. What we believe about a situation often changes once evidence is observed, data is collected, or a condition becomes known. Bayes' theorem captures this process in a precise and consistent way.

At its core, Bayes' theorem describes how probabilities should update when we move from what we believed **before** seeing evidence to what we should believe **after**. It connects prior knowledge with new information and explains how both should be combined rather than treated separately.

This idea is not an add-on to probability theory. Bayes' theorem sits at the intersection of conditional probability, total probability, and independence, tying them together into a single update mechanism. The sections that follow show how this connection works and why Bayes' theorem plays such a central role in probabilistic reasoning.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const jrBaseRate = { kind: 'split', svgTitle: 'Unit square: sick column 0.1 wide, 90% of it tests positive; healthy column 0.9 wide, 10% tests positive; both positive areas are 0.09, so P(sick | +) = 1/2',
    pA: 0.1, pBgivenA: 0.9, pBgivenNotA: 0.1, labelA: 'sick', labelNotA: 'healthy', widthLabelA: 'P(sick) = 0.1', widthLabelNotA: 'P(healthy) = 0.9',
    notes: [{ text: 'coloured parts: tested +' }, { text: 'blue: sick and +', color: 'f' }, { text: '0.1 × 0.9 = 0.09', color: 'f', indent: true }, { text: 'amber: healthy and +', color: 'r' }, { text: '0.9 × 0.1 = 0.09', color: 'r', indent: true },
      {}, { text: 'P(+ | sick) = 0.9', color: 'f' }, { text: 'P(sick | +)', color: 'r' }, { text: '= 0.09 / 0.18 = 0.5', color: 'r', indent: true }],
    caption: 'P(sick | +) is the blue share of the coloured area: one half' };
  const conceptIntroFigures = {
    countTable: ciCountTable,
  };

  const demoUnits = {
    u_conditional_0: demoUnitFrame({
      svg: conditionalTreeDiagrams.subtreeGivenA,
      caption: 'Branches below A carry P(B given A) and P(not B given A)',
      text: 'Bayes theorem rearranges two ways of reaching the same leaf: along the upper path the joint probability is P(A) times P(B given A), and the same leaf is reached the other way round through P(B) times P(A given B). Equating the two products and dividing by P(B) is the whole theorem. Change the branch weights and watch both products stay equal on the',
      href: '/probability/visual-tools/conditional-probability/tree-diagram',
      linkText: 'conditional probability tree diagram',
    }),
    u_total_1: demoUnitFrame({
      svg: totalProbabilityDiagrams.outcome,
      caption: 'One outcome highlighted across every branch of the partition',
      text: 'The denominator P(B) collects the highlighted outcome from every branch: each branch contributes P(A<sub>i</sub>) times P(B given A<sub>i</sub>), and the sum of those contributions is the total probability of B. Bayes theorem then asks what share of that sum came from a single branch. Highlight an outcome and read the contributions on the',
      href: '/probability/visual-tools/total-probability',
      linkText: 'law of total probability visualizer',
    }),
    baseRate: demoUnitFrame({
      svg: renderJointRectangle(jrBaseRate),
      caption: 'P(+ | sick) is not P(sick | +)',
      text: 'The square is the whole population, total probability 1. The sick column is only 0.1 wide; 90% of it tests positive (blue). The healthy column is 0.9 wide; just 10% of it tests positive (amber). The two coloured parts have the same area, 0.09 each: the test is good, yet false positives from the large healthy group are as common as true ones. So P(+ | sick) = 0.9, while P(sick | +) = 0.09 / 0.18 = 0.5. Swapping the two, or ignoring the column widths, is exactly the mistake this section describes.',
    }),
  };

  const bayesFoundationLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Bayes\' theorem does not stand alone',
    preface: 'It sits where several core probability ideas meet. Read the pyramid from the base up: each idea rests on the one beneath it.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'One update mechanism',
    conclusion: 'Bayes\' theorem is not an isolated formula but a structural link connecting these parts of probability. In special cases, [independence](!/probability/independence) simplifies its structure and interpretation.',
    axis: { top: 'built on the rest', label: 'dependence', bottom: 'foundation' },
    levels: [
      { id: 'bayes', name: 'Bayes\' theorem', sub: 'the update' },
      { id: 'total', name: '[Total probability](!/probability/total-probability)', sub: 'every way an observation can occur' },
      { id: 'conditional', name: '[Conditional probability](!/probability/conditional-probability)', sub: 'Bayes is built directly from it' },
      { id: 'axioms', name: '[Axioms](!/probability/axioms)', sub: 'consistent probability assignments' },
    ],
  };

  const bayesAnatomy = {
    header: {
      kicker: 'the formula, part by part',
      title: "Bayes' theorem",
      lede: 'start from the prior, weigh it by how well the observation fits, rescale so everything adds up to 1',
    },
    formula: [
      { kind: 'part', id: 'post', children: [
        { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'A' }, { kind: 'op', text: '|' }, { kind: 'var', text: 'B' }, { kind: 'op', text: ')', tight: true },
      ] },
      { kind: 'op', text: '=' },
      { kind: 'frac',
        num: [
          { kind: 'part', id: 'like', children: [
            { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'B' }, { kind: 'op', text: '|' }, { kind: 'var', text: 'A' }, { kind: 'op', text: ')', tight: true },
          ] },
          { kind: 'op', text: ' ', tight: true },
          { kind: 'part', id: 'prior', children: [
            { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'A' }, { kind: 'op', text: ')', tight: true },
          ] },
        ],
        den: [
          { kind: 'part', id: 'norm', children: [
            { kind: 'op', text: 'P(', tight: true }, { kind: 'var', text: 'B' }, { kind: 'op', text: ')', tight: true },
          ] },
        ],
      },
    ],
    parts: [
      { id: 'post', chip: 'P(A | B)', title: 'Posterior', side: 'top',
        tip: 'The updated probability of A once B is seen.',
        desc: 'The output of the formula: the probability of A after the observation B. Example: machine 1 makes 90% of the parts with a 2% defect rate, machine 2 makes 10% with 10%. For a defective part, P(machine 1 | defective) = 0.018 / 0.028 = 9/14 ≈ 0.64.' },
      { id: 'like', chip: 'P(B | A)', title: 'Likelihood', side: 'top',
        tip: 'How well the observation fits the situation A.',
        desc: 'How compatible the observation B is with A. Comparing likelihoods alone ignores how common each hypothesis is. Example: P(defective | machine 1) = 0.02, lower than machine 2’s 0.10, yet machine 1 is still the more likely source.' },
      { id: 'prior', chip: 'P(A)', title: 'Prior', side: 'top',
        tip: 'What you believed about A before any evidence.',
        desc: 'The starting probability of A, before B is taken into account. The part most often dropped. Example: P(machine 1) = 0.9, and it is this 0.9 that outweighs the lower defect rate.' },
      { id: 'norm', chip: 'P(B)', title: 'Normalization', side: 'bottom',
        tip: 'Rescales so the updated probabilities sum to 1.',
        desc: 'The overall probability of B across all hypotheses, found by [total probability](!/probability/total-probability). Example: P(defective) = 0.9 · 0.02 + 0.1 · 0.10 = 0.018 + 0.010 = 0.028.' },
    ],
  };

  return {
    props: {
      pageTheorems,
      pageFactData,
    bayesAnatomy,
    bayesFoundationLevels,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      formulaTable,
      mistakesTable,
      overviewTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Bayes' Theorem: Updating Probabilities with New Evidence | Learn Math Class",
        description: "Learn Bayes' theorem: how to update probabilities with new information. Understand prior, posterior, and likelihood with clear explanations and practical examples.",
        keywords: keyWords.join(", "),
        url: "/probability/bayes-theorem",
        name: "Bayes' Theorem"
      }
    }
  }
}

const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

const FACT_COMPONENTS = {}

export default function BayesPage({ pageTheorems, pageFactData, bayesAnatomy, bayesFoundationLevels, 
  seoData,
  sectionsContent,
  introContent,
  formulaTable,
  mistakesTable,
  overviewTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "situation" concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `A test catches 99% of people who have a disease, and the disease affects 1 person in 100. You test positive. How likely is it that you are sick?`,
        content: [
          `Most people answer about $99\\%$. But that figure is the chance of a positive result for someone who is sick — the question asks for the reverse.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Counting 10,000 people settles it: only about 1 positive in 6 is actually sick.`,
        content: [
          ciTable('countTable'),
          `The healthy people are so many that their $5\\%$ false alarms, $495$ of them, outnumber the $99$ true positives. The test is good; the disease is rare.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `What is easy to know runs one way, from cause to evidence; what is wanted runs the other way, from evidence to cause.`,
        content: [
          `Bayes' theorem appears in situations where we observe something directly, but care about something that is not directly visible. We see evidence, data, or outcomes, while the underlying cause or explanation remains uncertain.`,
          `In many problems, the probability of observing evidence given a cause is easier to assess than the probability of the cause given the evidence. This asymmetry creates a gap: we know how likely the evidence is under different scenarios, but we want to reason in the opposite direction.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Bayes' theorem** turns the probability of the evidence given a cause into the probability of the cause given the evidence: $P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$.`,
        formula: [
          `Bayes' theorem provides the bridge between these two perspectives. It shows how information flows from what we can observe to what we want to infer, allowing probabilities to be updated in a principled and consistent way.`,
        ],
        footer: `So with $P(D) = 0.01$, $P(+ \\mid D) = 0.99$ and $P(+) = 0.0594$, the chance of disease after a positive test is $P(D \\mid +) = \\frac{0.0099}{0.0594} = \\frac{1}{6}$.`,
      },
      {
        id: 'kind',
        lead: `Bayes' theorem is a rule for updating a probability when evidence arrives.`,
        content: [
          `Before the test, the chance of disease was $1\\%$; after a positive result it is about $17\\%$. The same kind of update decides the well-known game-show puzzle below, where the host's choice of door is the evidence.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The starting probability cannot be skipped: a rare cause can stay fairly unlikely even after strong evidence.`,
        content: `Here the test is $99\\%$ accurate on the sick, yet the answer is only $17\\%$, because the starting point was $1\\%$. The update is put into words in [Bayes' theorem explained in words](!/probability/bayes-theorem#words), and into symbols in [the formula](!/probability/bayes-theorem#formula).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the theorem in words, its connection to conditional probability, notation, the formula, the law of total probability, the chain rule, independence, examples, and common mistakes.`,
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
        id:'situation',
        title:sectionsContent.situation.title,
        link:'',
        content:[
          <ConceptIntro key={'situation-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'words',
        title:sectionsContent.words.title,
        link:'',
        content:[
          sectionsContent.words.content,
        ]
    },
    {
        id:'conditional',
        title:sectionsContent.conditional.title,
        link:'',
        content:[
          sectionsContent.conditional.content,
                  <div key={'unit-u_conditional_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_conditional_0 }} />,
          `@academic[pitfall,aside:true,width:35%:Swapping the two conditionals
Reading a test's $P(+ \\mid D) = 0.99$ as the chance of disease after a positive result reverses the condition. With $P(D) = 0.01$ and $P(+ \\mid D^c) = 0.05$, the posterior is $P(D \\mid +) = \\frac{0.0099}{0.0594} = \\frac{1}{6} \\approx 0.17$.
[Read more](!#mistakes)]@

In the tree, the two conditionals sit in different places. $P(B \\mid A)$ is a branch weight, read forward from the situation to the observation, and it is usually the number a problem supplies. $P(A \\mid B)$ does not appear on the tree at all: it has to be computed from the products along the paths that end in $B$.

Both quantities are built from the same joint probability $P(A \\cap B)$, but each measures it against a different event. The first measures it against $A$, the second against $B$.`,
          `The formula below writes this rearrangement out in symbols.`,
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
            current={'/probability/bayes-theorem'}
          />,
        ]
    },
    {
        id:'formula',
        title:sectionsContent.formula.title,
        link:'',
        content:[
          sectionsContent.formula.content,
          <Theorem key={'thm-bayes-theorem'} id="bayes-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.formula.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-bayes-theorem-bayes-theorem-formula-matrix'}
            id="bayes-theorem-bayes-theorem-formula-matrix"
            title="Bayes' Theorem (The Formula)"
            source="/probability/bayes-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_formulaTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'formula-diagram'}
            id="bayes-theorem-anatomy"
            title="Bayes' theorem, part by part"
            source="/probability/bayes-theorem"
            before={"Taking the formula apart: the posterior on the left, the likelihood and the prior on top, the normalization below."}
            after={"The part most often dropped is the prior: comparing likelihoods alone ignores how common each hypothesis was to begin with. The normalization $P(B)$ comes from the [law of total probability](!/probability/total-probability)."}
          >
            <FormulaAnatomy data={bayesAnatomy} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use Bayes' theorem](!/probability/methods/bayes-theorem) →@`,
        ]
    },
    {
        id:'total',
        title:sectionsContent.total.title,
        link:'',
        content:[
          sectionsContent.total.content,
                  <div key={'unit-u_total_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_total_1 }} />,
          `@academic[pitfall,aside:true,width:35%:Leaving cases out of the denominator
With $P(D) = 0.01$, $P(+ \\mid D) = 0.99$ and $P(+ \\mid D^c) = 0.05$, taking $P(+)$ from the disease branch alone, $0.0099$, gives $P(D \\mid +) = 1$. Adding the healthy branch, $0.05 \\cdot 0.99 = 0.0495$, gives $P(+) = 0.0594$ and $P(D \\mid +) = \\frac{1}{6}$.
[Read more](!#mistakes)]@

In a two-case problem the partition is a hypothesis and its complement, so $P(B)$ has exactly two contributions: $P(B \\mid A)\\,P(A)$ from the first case and $P(B \\mid A^c)\\,P(A^c)$ from the second. With more hypotheses there are more contributions, one for each branch of the partition.

The numerator of Bayes' theorem is one of these contributions, and the denominator is their sum. The posterior is therefore the share of all routes to the evidence that pass through the hypothesis in question.`,
          `The chain rule offers a second way to read the same products.`,
        ]
    },
    {
        id:'chain',
        title:sectionsContent.chain.title,
        link:'',
        content:[
          sectionsContent.chain.content,
          <Theorem key={'thm-multiplication-rule'} id="multiplication-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
        id:'examples',
        title:sectionsContent.examples.title,
        link:'',
        content:[
          sectionsContent.examples.content,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
                  <div key={'unit-baseRate'} dangerouslySetInnerHTML={{ __html: demoUnits.baseRate }} />,
          `Halving the sick column to 0.05 would cut P(sick | +) to about 0.32, with the same test.`,
          <DiagramFrame
            key={'mistake-fix-bayes-mistakes'}
            id="bayes-common-mistakes"
            title="Common Mistakes with Bayes' Theorem"
            source="/probability/bayes-theorem"
            related={false}
          >
            <MistakeFix data={bayesMistakesLedger} variant="ledger" />
          </DiagramFrame>,
        ]
    },
    {
        id:'matters',
        title:sectionsContent.matters.title,
        link:'',
        content:[
          sectionsContent.matters.content,
        ]
    },
    {
        id:'fits',
        title:sectionsContent.fits.title,
        link:'',
        content:[
          sectionsContent.fits.content,
          <DiagramFrame
            key={'fits-diagram'}
            id="bayes-foundation-ladder"
            title="What Bayes' theorem is built on"
            source="/probability/bayes-theorem"
          >
            <Hierarchy data={bayesFoundationLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'connections',
        title:sectionsContent.connections.title,
        link:'',
        content:[
          sectionsContent.connections.content,
          <DiagramFrame
            key={'concept-map-bayes-theorem-connections'}
            id="bayes-theorem-connections"
            title="Connections to Other Probability Concepts"
            source="/probability/bayes-theorem"
            related={false}
          >
            <ConceptMap data={cm_bayesRelated} variant="hub" />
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
            key={'feature-matrix-bayes-theorem-where-bayes-theorem-matrix'}
            id="bayes-theorem-where-bayes-theorem-matrix"
            title="Where Bayes' Theorem Fits — At a Glance"
            source="/probability/bayes-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_overviewTable} />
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
        title:`Bayes' Theorem FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Bayes&apos; Theorem</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   
   />
   <LessonLinks url="/probability/bayes-theorem" />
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