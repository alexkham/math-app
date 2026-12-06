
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
//     'joint probability',
//     'joint distribution',
//     'joint probability table',
//     'contingency table',
//     'P(A∩B)',
//     'marginal probability',
//     'joint PMF',
//     'joint PDF',
//     'bivariate distribution',
//     'independence of variables',
//     'conditional from joint',
//     'multivariate probability',
//     'dependence between variables',
//     'joint density function'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is joint probability?",
//       answer: "Joint probability measures the likelihood that two or more events occur simultaneously or that multiple random variables take specific values at the same time. It estimates the likelihood of combinations rather than isolated outcomes, showing how different outcomes line up within the same situation and occur side by side."
//     },
//     obj2: {
//       question: "How do you calculate joint probability?",
//       answer: "Joint probability can be calculated several ways depending on the situation: (1) direct reasoning by counting favorable combined outcomes, (2) using contingency tables for discrete variables where each cell shows the likelihood of a specific pair, (3) integrating the joint density over regions for continuous variables, (4) using the joint CDF, or (5) applying probability rules to combined conditions."
//     },
//     obj3: {
//       question: "What is a contingency table in probability?",
//       answer: "A contingency table organizes joint probabilities for discrete variables with one variable forming rows, the other forming columns, and each cell showing the likelihood of the two outcomes occurring together. The table displays the entire joint distribution at once, making it easy to see which combinations are more likely and how variables behave side by side."
//     },
//     obj4: {
//       question: "What's the difference between joint and marginal probability?",
//       answer: "Joint probability describes the likelihood of combined outcomes for multiple variables together. Marginal probability describes the likelihood of each variable on its own, obtained from the joint distribution by summing or integrating over the other variable. Marginals show standalone behavior but lose information about dependence patterns visible in the joint distribution."
//     },
//     obj5: {
//       question: "How does independence show up in joint probability?",
//       answer: "Two variables are independent when the joint probability equals the product of their marginal probabilities. In a contingency table, every cell equals (row marginal) × (column marginal). For continuous variables, the joint density breaks into the product of marginal densities. Independence means the variables don't influence each other and create no patterns together."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Joint Probability",
//       "description": "Learn joint probability: measuring combined outcomes for multiple variables. Understand contingency tables, marginal probabilities, independence, joint PMF/PDF, and connections to conditional probability.",
//       "url": "https://www.learnmathclass.com/probability/joint-probability",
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
//         "name": "Joint Probability"
//       },
//       "teaches": [
//         "Definition: joint probability measures combined outcomes for multiple variables",
//         "Notation: P(X=x, Y=y), P(A∩B), joint PMF and PDF",
//         "Contingency tables for organizing discrete joint probabilities",
//         "Ways to calculate joint probability: tables, densities, CDF, direct reasoning",
//         "Marginal probabilities: obtained by summing or integrating the joint",
//         "Independence: when joint equals product of marginals",
//         "Connection to conditional probability and Bayes' theorem",
//         "Joint distributions: multinomial, bivariate normal, joint uniform"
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
//           "name": "Joint Probability",
//           "item": "https://www.learnmathclass.com/probability/joint-probability"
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
// - [Bivariate Random Variable](!/probability/definitions#bivariate_random_variable) — a pair $(X, Y)$ considered jointly
// - [N-Variate Random Variables](!/probability/definitions#n_variate_random_variables) — a vector $(X_1, \\ldots, X_n)$ of random variables
// - [Joint PMF](!/probability/definitions#joint_pmf) — $p_{X,Y}(x,y) = P(X = x, Y = y)$
// - [Joint PDF](!/probability/definitions#joint_pdf) — $f_{X,Y}(x,y)$, joint density for continuous variables
// - [Joint CDF](!/probability/definitions#joint_cdf) — $F_{X,Y}(x,y) = P(X \\leq x, Y \\leq y)$
// - [Marginal Distribution](!/probability/definitions#marginal_distribution) — distribution of one variable from a joint distribution
// - [Conditional Probability](!/probability/definitions#conditional_probability) — used to derive conditional distributions from joint ones
// - [Independent Random Variables](!/probability/definitions#independent_random_variables) — joint distribution factorizes into marginals`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     definition:{
//       title:`Definition and Meaning of Joint Probability`,
//       content:`
// Joint probability measures the likelihood that two or more events occur simultaneously and that multiple random variables take specific values at the same time.

// This estimates the likelihood of **combinations rather than isolated outcomes**. When we ask "what is the chance that both A happens and B happens together," we are asking about joint probability. It shows how different outcomes **line up within the same situation** and how they naturally occur **side by side**.

// Joint probability also captures how **random quantities behave together**, whether their outcomes **depend on each other or not**, and how their joint behavior forms patterns that cannot be seen by looking at each variable alone. This is the point where **dependence and independence start to show up**: joint probability reveals whether outcomes tend to move together, avoid each other, or behave completely separately.

// In simple terms, it is a way to look at **the whole outcome**, and it is the first place where **any kind of relationship** between variables becomes visible.

// `,
//       before:``,
//       after:``,
  
  
//     },
//     notation:{
//       title:`Useful Notation`,
//       content:`
// Before working with joint probability formulas, we establish the standard notation:

// - $X, Y, Z$ — random variables
// - $P(X=x, Y=y)$ or $P(x,y)$ — joint probability mass function (discrete)
// - $f(x,y)$ or $f_{X,Y}(x,y)$ — joint probability density function (continuous)
// - $P(A \\cap B)$ — probability of events $A$ and $B$ both occurring
// - $(x,y)$ — a point in the joint sample space
// - $\\mathbb{R}^2, \\mathbb{R}^n$ — multidimensional spaces

// These symbols appear consistently throughout joint probability calculations and provide a compact way to express relationships between multiple random variables.


// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

// `,
//       before:``,
//       after:``,
  
//     },
  
//     tables:{
  
//       title:`Contingency Tables (Joint Probability Tables)`,
//       content:`
// A contingency table is a simple way to organize joint probabilities for discrete variables. One variable forms the rows, the other forms the columns, and each cell shows the likelihood of the two outcomes occurring together.

// The table displays the **entire joint distribution at once**, making it easy to see which combinations are more likely, which are rare, and how the variables behave side by side.

// - **Rows** represent the possible values of one variable  
// - **Columns** represent the values of the other  
// - **Cells** contain the joint probabilities for each pair of outcomes  
// - **All cell values together must sum to 1**  
// - **Patterns in the table** often hint at dependence or independence  

// A small table illustrates the idea:

// |        | \(y_1\) | \(y_2\) |
// |--------|--------|--------|
// | \(x_1\) | \(P(x_1, y_1)\) | \(P(x_1, y_2)\) |
// | \(x_2\) | \(P(x_2, y_1)\) | \(P(x_2, y_2)\) |

// This layout makes it easy to read, compare, and analyze how outcomes **pair up** across the two variables.
// `,
//       before:``,
//       after:``,
  
//     },
//     calculate:{
//       title:`Ways to Calculate Joint Probability`,
//       content:`
// Joint probability does not rely on a single formula. How we compute it depends on the situation, the type of variables, and the information available. Here are the general ways it is actually done.

// **1. Direct reasoning from the situation.**  
// Sometimes we do not start with tables, formulas, or densities. We simply look at the scenario and ask how many combined outcomes are possible and how many of them satisfy the conditions we care about.  
// If all outcomes are equally likely, joint probability can be found by counting the favourable combined outcomes and dividing by the total number of combined outcomes.  
// This is the most basic way to calculate joint probability and often the first step before any formal tool is introduced.

// **2. Using tables (discrete variables).**  
// When outcomes are discrete, we often organize all combinations into a contingency table.  
// Each cell shows the likelihood of a specific pair of values, and probabilities for larger sets are found by adding the relevant cells.  
// Tables make joint behaviour easy to read and compare.

// **3. Using densities (continuous variables).**  
// For continuous variables, we compute joint probability by integrating the joint density over the region of interest.  
// This replaces the idea of adding cell values with measuring how probability mass is spread over an area.

// **4. Using the joint CDF.**  
// Sometimes we use the joint cumulative distribution function, which gives the probability that both variables fall within certain ranges.  
// Joint probabilities for rectangles or regions can be found by evaluating or combining CDF values.

// **5. Applying probability rules to combined conditions.**  
// In both discrete and continuous settings, joint probability is obtained by applying the appropriate rules—adding probabilities for unions, integrating or summing over regions, or combining conditions that involve more than one variable.

// In short, joint probability is calculated by reasoning about the combined outcomes and then using the tool that matches the type of variables involved—whether pure logic, tables, densities, or cumulative functions.
// `,
//       before:``,
//       after:``,
  
//     },
//     marginal:{
//       title:`Marginal Probabilities`,
//       content:`
// Marginal probabilities describe the likelihood of each variable on its own, after we set aside the combined outcomes. They are obtained from the joint distribution by "collecting" all probabilities that correspond to a particular value of one variable.

// **From a table (discrete variables).**  
// In a contingency table, marginals appear naturally as the row totals and column totals.  
// • Row totals give the probabilities for the values of one variable.  
// • Column totals give the probabilities for the values of the other.  
// They represent the standalone behaviour of each variable, separated from the combinations.

// **From a density (continuous variables).**  
// For continuous variables, marginal probabilities (densities) are obtained by integrating the joint density over the other variable.  
// This gathers all the mass that belongs to a specific value or range of one variable.

// **Why marginals matter.**  
// They show how each variable behaves individually, without the influence of the other. But they also lose information: once we collapse the joint structure, any patterns of dependence disappear. Joint behaviour is richer; marginals are only the isolated pieces.

// Marginals form the bridge between the full joint picture and the behaviour of each variable on its own.
// `,
//       before:``,
//       after:``,
  
//     },
//     independence:{
//       title:`Independence in Joint Probability`,
//       content:`
// Two variables are independent when knowing the value of one tells us nothing about the other. In terms of joint probability, this means that the likelihood of their combined outcome is just the product of their individual probabilities.

// **How it appears in a table (discrete case).**  
// In a contingency table, independence shows up when every cell equals  
// (row marginal) × (column marginal).  
// The entire table follows this pattern — no row or column deviates from it.

// **How it appears with densities (continuous case).**  
// For continuous variables, independence means the joint density breaks into the product of the two marginal densities. The density surface has no tilt, stretch, or pattern linking the variables.

// **What independence means in practice.**  
// Independence says the variables do not influence each other, do not track each other, and do not create patterns together. Most real-world variables are not independent — dependence is the norm, independence is the special case.

// Independence is the cleanest possible relationship between variables: completely separate behaviour.
// `,
//       before:``,
//       after:``,
  
//     },
//     properties:{
//       title:`Properties of Joint Probability`,
//       content:`
// - **Non-negativity:** joint values can never be negative  
// - **Normalization:** all joint probabilities together sum (or integrate) to 1  
// - **Reduction to marginals:** summing or integrating over one variable gives the marginal for the other  
// - **Full description:** the joint distribution contains all information about the variables' combined behaviour  
// - **Dependence visible:** any relationship between variables shows up in the joint structure
// `,
//       before:``,
//       after:``,
  
//     },
//     conditional:{
//       title:`Connection to Conditional Probability`,
//       content:`
// • Conditional probability is built directly from the joint distribution  
// • $\(P(X=x \\mid Y=y)\)$ is found by taking the joint value and dividing by the marginal of \(Y\)  
// • In a table: cell ÷ column total  
// • In a density: joint density ÷ marginal density  
// • The chain rule comes from this relationship and breaks joint probabilities into conditional pieces  
// • Bayes' theorem is a direct consequence of joint and marginal probabilities working together
// `,
//       before:``,
//       after:``,
  
//     },
   
//     distributions:{
//       title:`Joint Distributions`,
//       content:`- **Multinomial distribution:** joint outcomes for repeated categorical trials  
// - **Bivariate normal distribution:** joint behaviour of two correlated normal variables  
// - **Joint uniform distribution:** probability spread evenly over a region  
// - **Joint Bernoulli / 2×2 models:** simplest case of two binary variables  
//  These serve as standard examples of how joint behaviour can be shaped by dependence patterns and constraints`,
//       before:``,
//       after:``,
  
//     },


//     importance:{
  
//       title:`Why Joint Probability Matters in Practice`,
//       content:`
//       • Real systems involve several quantities changing together  
// • Joint probability captures relationships that single-variable views miss  
// • Essential for modeling risk with multiple factors  
// • Forms the basis for classification and many machine-learning methods  
// • Used in finance to understand co-movement of assets  
// • Needed in weather and environmental modeling with multiple measurements  
// • Critical for interpreting medical tests, symptoms, and diagnostic patterns
// `,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
  
//       title:`Common Mistakes`,
//       content:`
// • Confusing joint probability with conditional probability  
// • Assuming independence when variables are actually dependent  
// • Treating \(P(A, B)\) as if it were \(P(A) + P(B)\)  
// • Forgetting that all joint values must sum or integrate to 1  
// • Mixing up marginals and conditionals when reading tables  
// • Misinterpreting patterns in contingency tables as independence
// `,
//       before:``,
//       after:``,
  
//     },
//     other:{
  
//       title:`Connections to Other Probability Concepts`,
//       content:`
// - **Conditional probability:** built directly from the joint distribution  
// - **Independence:** defined in terms of how the joint breaks into marginals  
// - **Marginal probability:** obtained by summing or integrating the joint  
// - **Covariance and correlation:** measure how variables move together, visible first in the joint  
// - **Bayes' theorem:** emerges from the relationship between joint and conditional probabilities  
// - **Multivariate distributions:** extend joint probability to higher dimensions
// `,
//       before:``,
//       after:``,
  
//     },
//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "When More Than One Random Variable Matters",
//     content: `
//   Joint probability appears whenever more than one outcome matters at the same time. Real situations often involve several random quantities unfolding together—[events](!/probability/events) happening simultaneously, measurements taken jointly, or variables interacting within the same scenario.

// Because of this, probability must describe not only individual outcomes but the combined possibilities they create. Joint probability provides that structure: it represents how outcomes coexist, how variables relate, and how multivariate behaviour is organized.

// The sections below outline how joint probability is represented, how it connects to marginals and [conditionals](!/probability/conditional-probability), and how it forms the foundation for analysing relationships between [random variables](!/probability/random-variables).`
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Joint Probability: Combined Outcomes for Multiple Variables | Learn Math Class",
//         description: "Learn joint probability: measuring combined outcomes for multiple variables. Understand contingency tables, marginal probabilities, independence, joint PMF/PDF, and connections to conditional probability.",
//         keywords: keyWords.join(", "),
//         url: "/probability/joint-probability",
//         name: "Joint Probability"
//       }
//     }
//   }
// }

// export default function JointProbabilityPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         ]
//     },
//     {
//         id:'tables',
//         title:sectionsContent.tables.title,
//         link:'',
//         content:[
//             sectionsContent.tables.content,
//         ]
//     },
//     {
//         id:'calculate',
//         title:sectionsContent.calculate.title,
//         link:'',
//         content:[
//             sectionsContent.calculate.content,

//         ]
//     },
//     {
//         id:'marginal',
//         title:sectionsContent.marginal.title,
//         link:'',
//         content:[
//             sectionsContent.marginal.content,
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
//         id:'properties',
//         title:sectionsContent.properties.title,
//         link:'',
//         content:[
//           sectionsContent.properties.content,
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
//         id:'distributions',
//         title:sectionsContent.distributions.title,
//         link:'',
//         content:[
//           sectionsContent.distributions.content,
//         ]
//     },
//     // {
//     //     id:'common',
//     //     title:sectionsContent.common.title,
//     //     link:'',
//     //     content:[
//     //       sectionsContent.common.content,
//     //     ]
//     // },
//     {
//         id:'importance',
//         title:sectionsContent.importance.title,
//         link:'',
//         content:[
//           sectionsContent.importance.content,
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
//         id:'other',
//         title:sectionsContent.other.title,
//         link:'',
//         content:[
//           sectionsContent.other.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Joint Probability</h1>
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



// tables-optimized: v4 | 2026-05-23 | 4 tables (calculate aggregation, distributions aggregation, mistakes aggregation, obj5 summary capstone)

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
import contingencyTableDiagrams from '@/app/components/probability/conditional-probability-demo/contingencyTableDiagrams'
import conditionalTreeDiagrams from '@/app/components/probability/conditional-probability-demo/conditionalTreeDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="10" width="19" height="16" rx="0" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><rect x="31" y="10" width="19" height="16" rx="0" fill="#185FA5" stroke="#B5D4F4" stroke-width="0.7"/><rect x="50" y="10" width="19" height="16" rx="0" fill="#185FA5" stroke="#B5D4F4" stroke-width="0.7"/><rect x="12" y="26" width="19" height="16" rx="0" fill="#185FA5" stroke="#B5D4F4" stroke-width="0.7"/><rect x="31" y="26" width="19" height="16" rx="0" fill="#FAC775" stroke="#B5D4F4" stroke-width="0.7"/><rect x="50" y="26" width="19" height="16" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.7"/><rect x="12" y="42" width="19" height="16" rx="0" fill="#185FA5" stroke="#B5D4F4" stroke-width="0.7"/><rect x="31" y="42" width="19" height="16" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.7"/><rect x="50" y="42" width="19" height="16" rx="0" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.7"/><text x="40" y="21" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle">B</text><text x="59" y="21" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle">B&#7580;</text><text x="21" y="37" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle">A</text><text x="21" y="53" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle">A&#7580;</text><text x="40" y="37" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">.12</text><text x="59" y="37" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">.28</text><text x="40" y="53" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">.18</text><text x="59" y="53" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">.42</text><text x="40" y="72" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">P(A &#8745; B)</text></svg>`,
}

const cm_jointRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"hub":{"center":{"name":"Joint probability"},"groups":[{"name":"Obtained from the joint","items":[{"name":"Conditional probability","href":"/probability/conditional-probability#meaning","why":"built directly from the joint distribution"},{"name":"Marginal probability","href":"/probability/joint-probability#marginal","why":"obtained by summing or integrating the joint"},{"name":"Independence","href":"/probability/independence#formula","why":"defined by how the joint breaks into marginals"}]},{"name":"Goes further","items":[{"name":"Covariance and correlation","href":"/probability/covariance","why":"how variables move together, visible first in the joint"},{"name":"Bayes' theorem","href":"/probability/bayes-theorem#chain","why":"from the relationship between joint and conditional"},{"name":"Multivariate distributions","href":"/probability/joint-probability#distributions","why":"joint probability in higher dimensions"}]}]}};


// FeatureMatrix 2026-11-14: replaces the table calculateTable ("Ways to Calculate Joint Probability"); converted from the table's own cells.
const fm_calculateTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"What you do","type":"text"},{"id":"c2","name":"When to use","type":"text"}],"items":[{"id":"r1","name":"Direct reasoning","values":{"c1":"count favourable combined outcomes ÷ total combined outcomes","c2":"small, equally likely discrete sample spaces"}},{"id":"r2","name":"Contingency table","values":{"c1":"read individual cells, sum relevant cells for compound conditions","c2":"discrete variables with finite support"}},{"id":"r3","name":"Joint density integration","values":{"c1":"∫∫$_{R}$ f$_{X,Y}$(x, y) dx dy over the region R","c2":"continuous variables when the joint PDF is known"}},{"id":"r4","name":"Joint CDF","values":{"c1":"evaluate F$_{X,Y}$ at the corners of a rectangle and combine","c2":"probabilities over rectangular / box-shaped regions"}},{"id":"r5","name":"Probability rules","values":{"c1":"apply union, complement, conditional, and product rules to combined events","c2":"compound conditions expressed as combinations of simpler ones"}}]};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Joint Probability at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"What it captures","type":"text"},{"id":"c2","name":"Example / note","type":"text"}],"items":[{"id":"r1","name":"What it is","values":{"c1":"likelihood that multiple outcomes occur together","c2":"P(X = x, Y = y) or P(A ∩ B)"}},{"id":"r2","name":"Discrete representation","values":{"c1":"joint PMF / contingency table with cells summing to 1","c2":"2×2 table, multinomial counts"}},{"id":"r3","name":"Continuous representation","values":{"c1":"joint PDF f$_{X,Y}$(x, y) integrating to 1 over the plane","c2":"bivariate normal, joint uniform"}},{"id":"r4","name":"Marginal from joint","values":{"c1":"sum or integrate out the other variable","c2":"row / column totals in a contingency table"}},{"id":"r5","name":"[Conditional](!/probability/conditional-probability) from joint","values":{"c1":"divide joint by the marginal of the conditioning variable","c2":"foundation of the chain rule and Bayes' theorem"}},{"id":"r6","name":"[Independence](!/probability/independence)","values":{"c1":"joint factorizes into the product of marginals","c2":"every cell equals (row marginal) × (column marginal)"}},{"id":"r7","name":"Why it matters","values":{"c1":"reveals dependence patterns invisible in single-variable marginals","c2":"risk, finance, ML classifiers, medical diagnostics"}},{"id":"r8","name":"Most common pitfall","values":{"c1":"treating P(A, B) as if it were P(A) + P(B)","c2":"addition is for disjoint events; joint co-occurrence calls for the product (and only under independence)"}}]};

// FeatureMatrix 2026-11-14: replaces the table mistakesTable ("Common Mistakes"); converted from the table's own cells.
const fm_mistakesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Why it's wrong","type":"text"},{"id":"c2","name":"Correct view","type":"text"}],"items":[{"id":"r1","name":"Confusing joint with [conditional](!/probability/conditional-probability)","values":{"c1":"P(A, B) is co-occurrence; P(A | B) is A given B already happened","c2":"conditional = joint ÷ marginal of the conditioning variable"}},{"id":"r2","name":"Assuming independence by default","values":{"c1":"real-world variables are usually dependent","c2":"independence ⇔ every cell equals (row marginal) × (column marginal)"}},{"id":"r3","name":"Treating P(A, B) as P(A) + P(B)","values":{"c1":"addition is for disjoint unions, not co-occurrence","c2":"use the product P(A) · P(B) — and only under independence"}},{"id":"r4","name":"Forgetting normalization","values":{"c1":"a joint that doesn't sum / integrate to 1 isn't a distribution","c2":"verify ∑∑ p(x, y) = 1 or ∫∫ f(x, y) dx dy = 1 before reasoning"}},{"id":"r5","name":"Mixing marginals and conditionals in a table","values":{"c1":"row / column totals are marginals, individual cells are joints","c2":"conditional = (cell) ÷ (row or column total)"}},{"id":"r6","name":"Reading \"balanced\" cells as independence","values":{"c1":"visual symmetry is not the same as factorization","c2":"independence is a quantitative product test, not a pattern check"}}]};

// FeatureMatrix 2026-11-14: replaces the table distributionsTable ("Joint Distributions"); converted from the table's own cells.
const fm_distributionsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Distribution","features":[{"id":"c1","name":"Type","type":"text"},{"id":"c2","name":"What it models","type":"text"},{"id":"c3","name":"Joint structure","type":"text"}],"items":[{"id":"r1","name":"Multinomial","values":{"c1":"discrete","c2":"counts across k categories over n trials","c3":"joint PMF over (n₁, ..., nₖ) with ∑nᵢ = n"}},{"id":"r2","name":"Bivariate normal","values":{"c1":"continuous","c2":"two correlated normal variables","c3":"bell-shaped joint density tilted by correlation ρ"}},{"id":"r3","name":"Joint uniform","values":{"c1":"continuous","c2":"probability spread evenly over a region R","c3":"f(x, y) = 1 / area(R) on R, zero elsewhere"}},{"id":"r4","name":"Joint Bernoulli (2×2)","values":{"c1":"discrete","c2":"two binary outcomes considered together","c3":"four cells P(0,0), P(0,1), P(1,0), P(1,1) summing to 1"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find probabilities from a two-way table", href: "/probability/methods/contingency-tables", desc: "Joint, marginal and conditional probabilities: pick the right cell and the right total.", level: "composite", here: "#tables" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
      { skill: "Test whether two events are independent", href: "/probability/methods/independence-test", desc: "Compare the probability of both with the product of the single probabilities.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

export async function getStaticProps(){

  const keyWords = [
    'joint probability',
    'joint distribution',
    'joint probability table',
    'contingency table',
    'P(A∩B)',
    'marginal probability',
    'joint PMF',
    'joint PDF',
    'bivariate distribution',
    'independence of variables',
    'conditional from joint',
    'multivariate probability',
    'dependence between variables',
    'joint density function'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // calculate — aggregation: ways to calculate joint probability
  const calculateTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Method</th>
      <th style="${tableHeaders.aggregation}">What you do</th>
      <th style="${tableHeaders.aggregation}">When to use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Direct reasoning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count favourable combined outcomes ÷ total combined outcomes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small, equally likely discrete sample spaces</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Contingency table</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">read individual cells, sum relevant cells for compound conditions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete variables with finite support</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Joint density integration</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∫∫<sub>R</sub> f<sub>X,Y</sub>(x, y) dx dy over the region R</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous variables when the joint PDF is known</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Joint CDF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">evaluate F<sub>X,Y</sub> at the corners of a rectangle and combine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">probabilities over rectangular / box-shaped regions</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Probability rules</td>
      <td style="padding: 12px 15px; color: #34495e;">apply union, complement, conditional, and product rules to combined events</td>
      <td style="padding: 12px 15px; color: #34495e;">compound conditions expressed as combinations of simpler ones</td>
    </tr>
  </tbody>
</table>
`

  // distributions — aggregation: standard joint distributions
  const distributionsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Distribution</th>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">What it models</th>
      <th style="${tableHeaders.aggregation}">Joint structure</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multinomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">counts across k categories over n trials</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">joint PMF over (n<sub>1</sub>, ..., n<sub>k</sub>) with ∑n<sub>i</sub> = n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bivariate normal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two correlated normal variables</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bell-shaped joint density tilted by correlation ρ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Joint uniform</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">probability spread evenly over a region R</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x, y) = 1 / area(R) on R, zero elsewhere</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Joint Bernoulli (2×2)</td>
      <td style="padding: 12px 15px; color: #34495e;">discrete</td>
      <td style="padding: 12px 15px; color: #34495e;">two binary outcomes considered together</td>
      <td style="padding: 12px 15px; color: #34495e;">four cells P(0,0), P(0,1), P(1,0), P(1,1) summing to 1</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: common errors with joint probability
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing joint with <a href="/probability/conditional-probability" style="${linkStyle}">conditional</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A, B) is co-occurrence; P(A | B) is A given B already happened</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conditional = joint ÷ marginal of the conditioning variable</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming independence by default</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real-world variables are usually dependent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence ⇔ every cell equals (row marginal) × (column marginal)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Treating P(A, B) as P(A) + P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">addition is for disjoint unions, not co-occurrence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use the product P(A) · P(B) — and only under independence</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting normalization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a joint that doesn&apos;t sum / integrate to 1 isn&apos;t a distribution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify ∑∑ p(x, y) = 1 or ∫∫ f(x, y) dx dy = 1 before reasoning</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mixing marginals and conditionals in a table</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row / column totals are marginals, individual cells are joints</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conditional = (cell) ÷ (row or column total)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reading &quot;balanced&quot; cells as independence</td>
      <td style="padding: 12px 15px; color: #34495e;">visual symmetry is not the same as factorization</td>
      <td style="padding: 12px 15px; color: #34495e;">independence is a quantitative product test, not a pattern check</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — summary capstone: Joint Probability at a Glance
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">What it captures</th>
      <th style="${tableHeaders.summary}">Example / note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">likelihood that multiple outcomes occur together</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = x, Y = y) or P(A ∩ B)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete representation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">joint PMF / contingency table with cells summing to 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2×2 table, multinomial counts</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous representation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">joint PDF f<sub>X,Y</sub>(x, y) integrating to 1 over the plane</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bivariate normal, joint uniform</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Marginal from joint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum or integrate out the other variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row / column totals in a contingency table</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/conditional-probability" style="${linkStyle}">Conditional</a> from joint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide joint by the marginal of the conditioning variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">foundation of the chain rule and Bayes&apos; theorem</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/independence" style="${linkStyle}">Independence</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">joint factorizes into the product of marginals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every cell equals (row marginal) × (column marginal)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Why it matters</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reveals dependence patterns invisible in single-variable marginals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">risk, finance, ML classifiers, medical diagnostics</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Most common pitfall</td>
      <td style="padding: 12px 15px; color: #34495e;">treating P(A, B) as if it were P(A) + P(B)</td>
      <td style="padding: 12px 15px; color: #34495e;">addition is for disjoint events; joint co-occurrence calls for the product (and only under independence)</td>
    </tr>
  </tbody>
</table>
`


  // FAQ pass: the definition, the calculation methods, contingency tables,
  // joint-vs-marginal and independence each name their own h2. Replaced
  // with the notation section's traps — including the P(A, B) comma form
  // deferred here from conditional probability notation.
  // FAQ pass 2026-10-31: kept all five. Added that marginals do not fix the
  // joint (one sentence under Marginal Probabilities, checked on the page's
  // own table) and the broken-stick fact box under Ways to Calculate; no
  // heading asks either.
  const faqQuestions = {
    obj1: {
      question: "What does the comma mean in P(X = x, Y = y)?",
      answer: "It is a quiet intersection. Each equality names an event, and the comma joins them with “and” — P(X = x, Y = y) is P({X = x} ∩ {Y = y}). With random variables the comma is the standard spelling, not an alternative; the ∩ sign all but disappears. Do not read P(x, y) as a function evaluated at the point (x, y).",
      sectionId: "notation"
    },
    obj2: {
      question: "Can you always split a joint density into a product of marginals?",
      answer: "No. f(x, y) equals f_X(x)·f_Y(y) only when X and Y are [independent](!/probability/independence#notation) — the factorization is not a rule, it is what independence means for densities. Assuming the split without justification is the most common error here, and the same trap appears one storey up with joint CDFs.",
      sectionId: "notation"
    },
    obj3: {
      question: "What is the difference between a marginal and a conditional probability?",
      answer: "A marginal averages over the other variable; a conditional pins it to one value. In a contingency table that is the difference between a row total and a single cell divided by its column total. The marginal answers how likely X is overall, the conditional how likely X is among the cases where Y took one particular value.",
      sectionId: "mistakes"
    },
    obj4: {
      question: "Why is it called a marginal probability?",
      answer: "Because of where the numbers used to be printed. In a contingency table the row and column totals are written in the margins, and those totals are exactly the individual probabilities of each variable. The name stuck even when no table is drawn: a marginal is what you get by summing the joint over everything the other variable can do.",
      sectionId: "marginal"
    },
    obj5: {
      question: "How do you find the probability of a rectangle from a joint CDF?",
      answer: "By inclusion–exclusion on the four corners: P(a < X ≤ b, c < Y ≤ d) = F(b, d) − F(a, d) − F(b, c) + F(a, c). Subtracting the two overhanging strips removes the corner region twice, so it has to be added back once. It is the two-variable analogue of F(b) − F(a).",
      sectionId: "notation"
    },
    obj6: {
      question: "Can you rebuild a joint distribution from its marginals?",
      answer: "Not in general. Marginals keep each variable's own behaviour and drop how the two move together, so many joint tables share the same margins. The table with 0.20, 0.10 in its first row and 0.30, 0.40 in its second has row totals 0.30 and 0.70 and column totals 0.50 and 0.50; so does the table 0.15, 0.15, 0.35, 0.35. Only under independence, where every cell is row total times column total, do the marginals fix the joint.",
      sectionId: "marginal"
    },
    obj7: {
      question: "What is the probability that a stick broken at two random points forms a triangle?",
      answer: "One in four. Treat the two cut points as a pair $(X, Y)$ spread uniformly over the unit square, so probability is area. The three pieces form a triangle exactly when every piece is shorter than half the stick, and the pairs that satisfy this cover a quarter of the square. It is a joint probability found by measuring a region rather than by counting cells.",
      sectionId: "calculate"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Joint Probability",
      "description": "Learn joint probability: measuring combined outcomes for multiple variables. Understand contingency tables, marginal probabilities, independence, joint PMF/PDF, and connections to conditional probability.",
      "url": "https://www.learnmathclass.com/probability/joint-probability",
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
        "name": "Joint Probability"
      },
      "teaches": [
        "Definition: joint probability measures combined outcomes for multiple variables",
        "Notation: P(X=x, Y=y), P(A∩B), joint PMF and PDF",
        "Contingency tables for organizing discrete joint probabilities",
        "Ways to calculate joint probability: tables, densities, CDF, direct reasoning",
        "Marginal probabilities: obtained by summing or integrating the joint",
        "Independence: when joint equals product of marginals",
        "Connection to conditional probability and Bayes' theorem",
        "Joint distributions: multinomial, bivariate normal, joint uniform"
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
          "name": "Joint Probability",
          "item": "https://www.learnmathclass.com/probability/joint-probability"
        }
      ]
    }
  }

  // Concept introduction (section "definition", "Definition and Meaning of
  // Joint Probability") — template A, definition last. Running instance: a
  // survey cross-tabulating smoking and exercise. Old definition text is kept
  // in sectionsContent.definition, unused; its four passages are carried in
  // unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciSurveyTable = ciTableOpen(['', 'exercises', 'does not exercise', 'total']) +
    ciRow(['smoker', '0.10', '0.20', '0.30'], { color: '#2563EB', cols: [1] }) +
    ciRow(['non-smoker', '0.50', '0.20', '0.70'], { shade: true }) +
    ciRow(['total', '0.60', '0.40', '1'], { last: true }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Bivariate Random Variable](!/probability/definitions#bivariate_random_variable) — a pair $(X, Y)$ considered jointly
- [N-Variate Random Variables](!/probability/definitions#n_variate_random_variables) — a vector $(X_1, \\ldots, X_n)$ of random variables
- [Joint PMF](!/probability/definitions#joint_pmf) — $p_{X,Y}(x,y) = P(X = x, Y = y)$
- [Joint PDF](!/probability/definitions#joint_pdf) — $f_{X,Y}(x,y)$, joint density for continuous variables
- [Joint CDF](!/probability/definitions#joint_cdf) — $F_{X,Y}(x,y) = P(X \\leq x, Y \\leq y)$
- [Marginal Distribution](!/probability/definitions#marginal_distribution) — distribution of one variable from a joint distribution
- [Conditional Probability](!/probability/definitions#conditional_probability) — used to derive conditional distributions from joint ones
- [Independent Random Variables](!/probability/definitions#independent_random_variables) — joint distribution factorizes into marginals`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    definition:{
      title:`Definition and Meaning of Joint Probability`,
      content:`
Joint probability measures the likelihood that two or more events occur simultaneously and that multiple random variables take specific values at the same time.

This estimates the likelihood of **combinations rather than isolated outcomes**. When we ask "what is the chance that both A happens and B happens together," we are asking about joint probability. It shows how different outcomes **line up within the same situation** and how they naturally occur **side by side**.

Joint probability also captures how **random quantities behave together**, whether their outcomes **depend on each other or not**, and how their joint behavior forms patterns that cannot be seen by looking at each variable alone. This is the point where **dependence and independence start to show up**: joint probability reveals whether outcomes tend to move together, avoid each other, or behave completely separately.

In simple terms, it is a way to look at **the whole outcome**, and it is the first place where **any kind of relationship** between variables becomes visible.

`,
      before:``,
      after:``,
  
  
    },
    notation:{
      title:`Joint Probability Notation`,
      lead:`Joint probability's marks are about reading several names inside one parenthesis: what the comma is doing there, which subscripts say who survived, and how to tell from the letters alone whether an expression holds the whole two-variable picture or only a shadow of it. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The event comma $P(A, B)$ and the joint $P(A \\cap B)$ come from [conditional probability notation](!/probability/conditional-probability#notation); the capital/lowercase split $X$ vs $x$ from [random variable notation](!/probability/random-variables#notation); $p$ vs $f$ and $F$ from the [probability function](!/probability/probability-function#notation) and [CDF notation](!/probability/cdf#notation); the coordinate pair $(x, y)$ and the plane $\\mathbb{R}^2$ from [vector notation](!/linear-algebra/vectors/basic-operations#notation).`,
      entries:[
        {
          id:'variable-comma',
          tex:`$P(X = x,\\, Y = y)$`,
          read:`the probability that X equals x and Y equals y`,
          means:`The comma is a quiet $\\cap$: each equality names an event, and the comma intersects them. With random variables the comma form is not an alternative spelling but the standard one — the intersection sign all but disappears once two or more variables share the parenthesis.`,
          cases:`More variables simply extend the list, $P(X = x, Y = y, Z = z)$; events and variables mix freely on the same comma, $P(A,\\, X = x)$; the fully compressed $P(x, y)$ drops the capitals and keeps only the values, readable because the lowercase letters advertise whose values they are.`,
          confusedWith:`The ordered pair. The same comma builds the point $(x, y)$ in the plane, so $P(x, y)$ can misread as "P applied to a point" — it is an intersection of two events, not a function evaluated at coordinates.`,
        },
        {
          id:'joint-pmf-pdf',
          tex:`$p(x, y)$, $f_{X,Y}(x, y)$`,
          read:`the joint mass function — the joint density`,
          means:`The one-variable split between mass $p$ and density $f$ carries over unchanged from the [probability function](!/probability/probability-function#notation); what is new is the argument list. Two names inside the parenthesis declare a function over pairs — a table of cells in the discrete case, a surface over the plane in the continuous one.`,
          cases:`The subscript pair $f_{X,Y}$ names exactly which variables the function describes — bookkeeping that becomes load-bearing the moment marginals enter and $f_X$, $f_Y$ and $f_{X,Y}$ circulate in the same computation; when only one joint function is in play, the bare $f(x, y)$ is standard.`,
          confusedWith:`A product. $f_{X,Y}(x, y)$ does not split into $f_X(x)\\,f_Y(y)$ in general — when it does, that factorization **is** [independence](!/probability/independence#notation), and assuming the split is precisely the error **Common Mistakes** below warns against.`,
        },
        {
          id:'marginal-sum',
          tex:`$p_X(x) = \\sum_y p(x, y)$`,
          read:`the marginal of X: sum the joint over every value of y`,
          means:`Marginalization: collapse the joint by adding up everything the other variable can do. The surviving variable is named in the subscript; the summed-away one appears only under the $\\sum$. For densities the sum becomes an integral, $f_X(x) = \\int f_{X,Y}(x, y)\\,dy$.`,
          alsoWritten:`The name is literal: in a contingency table these are the row and column totals written in the table's **margins** — the layout **Contingency Tables** above draws — and the notation inherited the word from the printed page.`,
          confusedWith:`The conditional. $p_X(x)$ averages over the other variable while $p(x \\mid y)$ pins it to one value — in a table, a row total versus a single cell divided by its column total; mixing the two is the table-reading error **Common Mistakes** below lists.`,
        },
        {
          id:'joint-cdf',
          tex:`$F(x, y) = P(X \\le x,\\, Y \\le y)$`,
          read:`the joint CDF: both variables at or below their thresholds`,
          means:`[CDF notation](!/probability/cdf#notation) with the comma spliced in: one accumulated probability over the quarter-plane south-west of $(x, y)$. Capital $F$ keeps its accumulate-and-bound role; the argument list keeps the comma's intersection reading.`,
          cases:`Probabilities of rectangles come out by inclusion–exclusion on corner values, $F(b, d) - F(a, d) - F(b, c) + F(a, c)$ — the two-variable analogue of the one-variable $F(b) - F(a)$ subtraction.`,
          confusedWith:`A componentwise product. $F(x, y)$ is not $F_X(x)\\,F_Y(y)$ unless the variables are independent — the same factorization trap as the density, one storey up.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
  
    tables:{
  
      title:`Contingency Tables (Joint Probability Tables)`,
      content:`
A contingency table is a simple way to organize joint probabilities for discrete variables. One variable forms the rows, the other forms the columns, and each cell shows the likelihood of the two outcomes occurring together.

The table displays the **entire joint distribution at once**, making it easy to see which combinations are more likely, which are rare, and how the variables behave side by side.

- **Rows** represent the possible values of one variable  
- **Columns** represent the values of the other  
- **Cells** contain the joint probabilities for each pair of outcomes  
- **All cell values together must sum to 1**  
- **Patterns in the table** often hint at dependence or independence  

A small table illustrates the idea:

|        | $y_1$ | $y_2$ |
|--------|--------|--------|
| $x_1$ | $P(x_1, y_1)$ | $P(x_1, y_2)$ |
| $x_2$ | $P(x_2, y_1)$ | $P(x_2, y_2)$ |

This layout makes it easy to read, compare, and analyze how outcomes **pair up** across the two variables.

To compute joint and marginal probabilities from your own 2×2 table, use the [joint probability calculator](!/probability/calculators/joint-probability).
`,
      before:``,
      after:``,
  
    },
    calculate:{
      title:`Ways to Calculate Joint Probability`,
      content:`
Joint probability does not rely on a single formula. How we compute it depends on the situation, the type of variables, and the information available. Here are the general ways it is actually done.

**1. Direct reasoning from the situation.**  
Sometimes we do not start with tables, formulas, or densities. We simply look at the scenario and ask how many combined outcomes are possible and how many of them satisfy the conditions we care about.  
If all outcomes are equally likely, joint probability can be found by counting the favourable combined outcomes and dividing by the total number of combined outcomes.  
This is the most basic way to calculate joint probability and often the first step before any formal tool is introduced.

**2. Using tables (discrete variables).**  
When outcomes are discrete, we often organize all combinations into a contingency table.  
Each cell shows the likelihood of a specific pair of values, and probabilities for larger sets are found by adding the relevant cells.  
Tables make joint behaviour easy to read and compare.


**3. Using densities (continuous variables).**  
For continuous variables, we compute joint probability by integrating the joint density over the region of interest.  
This replaces the idea of adding cell values with measuring how probability mass is spread over an area.

**4. Using the joint CDF.**  
Sometimes we use the joint cumulative distribution function, which gives the probability that both variables fall within certain ranges.  
Joint probabilities for rectangles or regions can be found by evaluating or combining CDF values.

**5. Applying probability rules to combined conditions.**  
In both discrete and continuous settings, joint probability is obtained by applying the appropriate rules—adding probabilities for unions, integrating or summing over regions, or combining conditions that involve more than one variable.

In short, joint probability is calculated by reasoning about the combined outcomes and then using the tool that matches the type of variables involved—whether pure logic, tables, densities, or cumulative functions.

The five methods above each suit a different setting; the table below collects them with what each method actually does and when to reach for it.
`,
      before:``,
      after:``,
  
    },
    marginal:{
      title:`Marginal Probabilities`,
      content:`
Marginal probabilities describe the likelihood of each variable on its own, after we set aside the combined outcomes. They are obtained from the joint distribution by "collecting" all probabilities that correspond to a particular value of one variable.

**From a table (discrete variables).**  
In a contingency table, marginals appear naturally as the row totals and column totals.  
• Row totals give the probabilities for the values of one variable.  
• Column totals give the probabilities for the values of the other.  
They represent the standalone behaviour of each variable, separated from the combinations.

@academic[pitfall,aside:true,width:35%:Reading one cell as the marginal
Taking $P(X = x_1)$ from the single cell $P(x_1, y_1) = 0.20$ leaves out the other column. The marginal is the row total, $0.20 + 0.10 = 0.30$.
[Read more](!#pitfall-reading-one-cell-as-the-marginal)]@

Suppose the first row of a table holds $P(x_1, y_1) = 0.20$ and $P(x_1, y_2) = 0.10$. Each of these cells pairs $x_1$ with one particular value of $Y$, and together the cells of the row list every way in which $x_1$ can occur.

The question $P(X = x_1)$ asks about $x_1$ alone, whatever value $Y$ happens to take. It does not single out any one column of the table.

**From a density (continuous variables).**  
For continuous variables, marginal probabilities (densities) are obtained by integrating the joint density over the other variable.  
This gathers all the mass that belongs to a specific value or range of one variable.

**Why marginals matter.**  
They show how each variable behaves individually, without the influence of the other. But they also lose information: once we collapse the joint structure, any patterns of dependence disappear. Joint behaviour is richer; marginals are only the isolated pieces.

Marginals form the bridge between the full joint picture and the behaviour of each variable on its own.
`,
      before:``,
      after:``,
  
    },
    independence:{
      title:`Independence in Joint Probability`,
      content:`
Two variables are independent when knowing the value of one tells us nothing about the other. In terms of joint probability, this means that the likelihood of their combined outcome is just the product of their individual probabilities.

**How it appears in a table (discrete case).**  
In a contingency table, independence shows up when every cell equals  
(row marginal) × (column marginal).  
The entire table follows this pattern — no row or column deviates from it.

**How it appears with densities (continuous case).**  
For continuous variables, independence means the joint density breaks into the product of the two marginal densities. The density surface has no tilt, stretch, or pattern linking the variables.

@academic[pitfall,aside:true,width:35%:Assuming independence by default
Multiplying the marginals for two cards drawn without replacement gives $P(\\text{both aces}) = \\frac{1}{13} \\cdot \\frac{1}{13} = \\frac{1}{169}$. The draws are dependent, and the joint value is $\\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{1}{221}$.
[Read more](!#mistakes)]@

**What independence means in practice.**  
Independence says the variables do not influence each other, do not track each other, and do not create patterns together. Most real-world variables are not independent — dependence is the norm, independence is the special case.

Independence is the cleanest possible relationship between variables: completely separate behaviour.
`,
      before:``,
      after:``,
  
    },
    properties:{
      title:`Properties of Joint Probability`,
      content:`
- **Non-negativity:** joint values can never be negative  
- **Normalization:** all joint probabilities together sum (or integrate) to 1  
- **Reduction to marginals:** summing or integrating over one variable gives the marginal for the other  
- **Full description:** the joint distribution contains all information about the variables' combined behaviour  
- **Dependence visible:** any relationship between variables shows up in the joint structure
`,
      before:``,
      after:``,
  
    },
    conditional:{
      title:`Connection to Conditional Probability`,
      content:`
• Conditional probability is built directly from the joint distribution
• $P(X=x \\mid Y=y)$ is found by taking the joint value and dividing by the marginal of $Y$
• In a table: cell ÷ column total
• In a density: joint density ÷ marginal density  
• The chain rule comes from this relationship and breaks joint probabilities into conditional pieces  
• Bayes' theorem is a direct consequence of joint and marginal probabilities working together

@academic[pitfall,aside:true,width:35%:Confusing joint with conditional
Reporting the cell $P(x_1, y_1) = 0.20$ as $P(X = x_1 \\mid Y = y_1)$ skips the division. With the column total $P(Y = y_1) = 0.50$, the conditional is $0.20 / 0.50 = 0.40$.
[Read more](!#mistakes)]@

The joint value and the conditional value answer different questions about the same cell. The joint $P(x_1, y_1)$ measures the cell against the whole table, whose total is $1$.

The conditional $P(X = x_1 \\mid Y = y_1)$ measures the same cell against its own column only, since conditioning on $Y = y_1$ removes every other column from view. A cell holding $0.20$ is a small share of the whole table but can be a large share of a column whose total is small.
`,
      before:``,
      after:``,
  
    },
   
    distributions:{
      title:`Joint Distributions`,
      content:`- **Multinomial distribution:** joint outcomes for repeated categorical trials  
- **Bivariate normal distribution:** joint behaviour of two correlated normal variables  
- **Joint uniform distribution:** probability spread evenly over a region  
- **Joint Bernoulli / 2×2 models:** simplest case of two binary variables  
 These serve as standard examples of how joint behaviour can be shaped by dependence patterns and constraints.

The table below lines up these standard families with the type they belong to, what each one models, and the shape of the resulting joint structure.`,
      before:``,
      after:``,
  
    },


    importance:{
  
      title:`Why Joint Probability Matters in Practice`,
      content:`
      • Real systems involve several quantities changing together  
• Joint probability captures relationships that single-variable views miss  
• Essential for modeling risk with multiple factors  
• Forms the basis for classification and many machine-learning methods  
• Used in finance to understand co-movement of assets  
• Needed in weather and environmental modeling with multiple measurements  
• Critical for interpreting medical tests, symptoms, and diagnostic patterns
`,
      before:``,
      after:``,
  
    },
    mistakes:{
  
      title:`Common Mistakes`,
      content:`
• Confusing joint probability with conditional probability  
• Assuming independence when variables are actually dependent
• Treating $P(A, B)$ as if it were $P(A) + P(B)$
• Forgetting that all joint values must sum or integrate to 1
• Mixing up marginals and conditionals when reading tables  
• Misinterpreting patterns in contingency tables as independence

The pitfalls above can be lined up with what makes each one a misreading and what the correct view actually looks like.
`,
      before:``,
      after:``,
  
    },
    mistakesEntries:{
      content:`One further mistake is marked where it happens in **Marginal Probabilities** above; here it is worked through in full.`,
      after: `The marginal probability of one value is the sum of its row of joint probabilities, not a single cell. Checking that the marginals add up to $1$ catches the slip.`,
    },
    other:{
  
      title:`Connections to Other Probability Concepts`,
      content:`
- **[Conditional probability](!/probability/conditional-probability#meaning):** built directly from the joint distribution  
- **[Independence](!/probability/independence#formula):** defined in terms of how the joint breaks into marginals  
- **[Marginal probability](!/probability/joint-probability#marginal):** obtained by summing or integrating the joint  
- **[Covariance and correlation](!/probability/covariance):** measure how variables move together, visible first in the joint  
- **[Bayes' theorem](!/probability/bayes-theorem#chain):** emerges from the relationship between joint and conditional probabilities  
- **[Multivariate distributions](!/probability/joint-probability#distributions):** extend joint probability to higher dimensions
`,
      before:``,
      after:``,
  
    },
    obj5:{
  
      title:`Joint Probability at a Glance`,
      content:`The table below condenses joint probability into a single quick-reference card — what it represents, how it is expressed in the discrete and continuous cases, how marginals and conditional probabilities are recovered from it, what independence looks like in the joint structure, why it matters in practice, and the pitfall most frequently confused with it.`,
      before:``,
      after:``,
  
    },
  
  }


  const introContent = {
    id: "intro",
    title: "When More Than One Random Variable Matters",
    content: `
  Joint probability appears whenever more than one outcome matters at the same time. Real situations often involve several random quantities unfolding together—[events](!/probability/events) happening simultaneously, measurements taken jointly, or variables interacting within the same scenario.

Because of this, probability must describe not only individual outcomes but the combined possibilities they create. Joint probability provides that structure: it represents how outcomes coexist, how variables relate, and how multivariate behaviour is organized.

The sections below outline how joint probability is represented, how it connects to marginals and [conditionals](!/probability/conditional-probability), and how it forms the foundation for analysing relationships between [random variables](!/probability/random-variables).`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const ogJointCount = { kind: 'dice', svgTitle: 'Two dice: first die even has 18 outcomes, sum at least 9 has 10, both together 6, so the joint probability is 6/36',
    events: [{ label: 'A: first die even', test: (a) => a % 2 === 0, color: 'f' }, { label: 'B: sum ≥ 9', test: (a, b) => a + b >= 9, color: 'r' }],
    notes: [{ text: 'A and B: the shared cells' }, { text: '(4,5) (4,6) (6,3)', color: 'g' }, { text: '(6,4) (6,5) (6,6)', color: 'g' }, { text: 'P(A, B) = 6/36 = 1/6', color: 'r' }],
    caption: 'Joint probability by counting combined outcomes' };
  const conceptIntroFigures = {
    surveyTable: ciSurveyTable,
  };

  const demoUnits = {
    u_notation_0: demoUnitFrame({
      svg: contingencyTableDiagrams['2x3'],
      caption: 'A 2 by 3 contingency table with marginal totals',
      text: 'Each cell holds the joint probability of one row outcome and one column outcome; the rows sum to the marginal probabilities of the first variable and the columns to those of the second, and the grand total is 1. Every joint, marginal and conditional probability of the two variables can be read from this one table. Edit the cells and watch the margins update on the',
      href: '/probability/visual-tools/contingency-tables',
      linkText: 'contingency tables explorer',
    }),
    u_conditional_1: demoUnitFrame({
      svg: conditionalTreeDiagrams.leafPath,
      caption: 'One path through the tree: the joint probability of A and B',
      text: 'The joint probability of the highlighted leaf is the product along its path, P(A) times P(B given A), so conditional probability is the joint divided by the marginal of the conditioning event. The same leaf reached from the other variable first gives the same product. Follow other paths and multiply on the',
      href: '/probability/visual-tools/conditional-probability/tree-diagram',
      linkText: 'conditional probability tree diagram',
    }),
    jointCount: demoUnitFrame({
      svg: renderOutcomeGrid(ogJointCount),
      caption: 'Method 1: counting combined outcomes',
      text: 'Two fair dice give 36 equally likely combined outcomes. A, first die even, covers the blue rows (18 cells); B, sum at least 9, covers the amber corner (10 cells). The joint event A and B is the cells that are in both, outlined in navy: (4,5), (4,6), (6,3), (6,4), (6,5), (6,6). Six favourable combined outcomes out of 36 give P(A, B) = 6/36 = 1/6.',
    }),
  };

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.mistakesEntries into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-one-cell-as-the-marginal', name: `Reading one cell as the marginal`, errorAt: 0,
        what: `A table gives the joint probabilities, and the probability of one value of $X$ on its own is needed. Instead of adding the cells across the row of that value, a single cell of the row is taken as the answer.`,
        wrong: [`In a table whose first row holds $P(x_1, y_1) = 0.20$ and $P(x_1, y_2) = 0.10$,
$$P(X = x_1) = P(x_1, y_1) = 0.20$$`],
        right: [`$x_1$ can occur together with $y_1$ or with $y_2$, so both cells count.`, `$$P(X = x_1)$$
$$= P(x_1, y_1) + P(x_1, y_2)$$
$$= 0.20 + 0.10 = 0.30$$`],
        why: `The cell sits in the row labelled $x_1$, so it looks like the number that belongs to $x_1$. But every cell also carries a value of $Y$; only the row total is free of it.`,
        check: `The marginals of one variable must add up to $1$. With the second row $P(x_2, y_1) = 0.30$ and $P(x_2, y_2) = 0.40$, the single cells of the first column give $0.20 + 0.30 = 0.50$, while the row totals give $0.30 + 0.70 = 1$.` },
    ],
  };

  return {
    props: {
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      calculateTable,
      distributionsTable,
      mistakesTable,
      summaryTable,
      faqQuestions,
      schemas,
      seoData: {
        title: "Joint Probability: Combined Outcomes for Multiple Variables | Learn Math Class",
        description: "Learn joint probability: measuring combined outcomes for multiple variables. Understand contingency tables, marginal probabilities, independence, joint PMF/PDF, and connections to conditional probability.",
        keywords: keyWords.join(", "),
        url: "/probability/joint-probability",
        name: "Joint Probability"
      }
    }
  }
}

export default function JointProbabilityPage({ pitfallData,
  seoData,
  sectionsContent,
  introContent,
  calculateTable,
  distributionsTable,
  mistakesTable,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "definition" concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A survey records two facts about each person: whether they smoke, and whether they exercise.`,
        content: [
          `The share of smokers and the share of people who exercise each describe one fact on its own. Neither says how often the two facts come together.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `A table of both facts at once gives the probability of every combination.`,
        content: [
          ciTable('surveyTable'),
          `The entry $0.10$ is the probability that a person both smokes and exercises. The totals at the edges recover each fact on its own.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Joint probability looks at the whole outcome, not at one part of it.`,
        content: [
          `This estimates the likelihood of **combinations rather than isolated outcomes**. When we ask "what is the chance that both A happens and B happens together," we are asking about joint probability. It shows how different outcomes **line up within the same situation** and how they naturally occur **side by side**.`,
          `In simple terms, it is a way to look at **the whole outcome**, and it is the first place where **any kind of relationship** between variables becomes visible.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **joint probability** of events $A$ and $B$ is the probability that both occur, $P(A \\cap B)$; for random variables, it is the probability that they take given values together.`,
        formula: [
          `Joint probability measures the likelihood that two or more events occur simultaneously and that multiple random variables take specific values at the same time.`,
        ],
        footer: `So $P(\\text{smoker} \\cap \\text{exercises}) = 0.10$ in the survey above.`,
      },
      {
        id: 'kind',
        lead: `Joint probabilities show whether outcomes move together.`,
        content: [
          `Joint probability also captures how **random quantities behave together**, whether their outcomes **depend on each other or not**, and how their joint behavior forms patterns that cannot be seen by looking at each variable alone. This is the point where **dependence and independence start to show up**: joint probability reveals whether outcomes tend to move together, avoid each other, or behave completely separately.`,
          `Here $0.30 \\times 0.60 = 0.18$, but the joint probability is only $0.10$: smokers exercise less often than everyone else.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The totals at the edges do not determine the entries inside.`,
        content: [
          `Many different tables share the totals $0.30$ and $0.60$; the joint entries carry information that the separate probabilities lack. The totals are the subject of [marginal probability](!/probability/joint-probability#marginal).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, joint probability tables, ways to calculate joint probability, marginal probability, independence, properties, conditional probability, joint distributions, why joint probability matters, common mistakes and related concepts.`,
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
            current={'/probability/joint-probability'}
          />,
                  <div key={'unit-u_notation_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_notation_0 }} />,
          `Several methods of computing the entries follow.`,
        ]
    },
    {
        id:'tables',
        title:sectionsContent.tables.title,
        link:'',
        content:[
            sectionsContent.tables.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find probabilities from a two-way table](!/probability/methods/contingency-tables) →@`,
        ]
    },
    {
        id:'calculate',
        title:sectionsContent.calculate.title,
        link:'',
        content:[
            sectionsContent.calculate.content,
            <DiagramFrame
              key={'feature-matrix-joint-probability-ways-calculate-joint-matrix'}
              id="joint-probability-ways-calculate-joint-matrix"
              title="Ways to Calculate Joint Probability"
              source="/probability/joint-probability"
              related={false}
            >
              <FeatureMatrix data={fm_calculateTable} />
            </DiagramFrame>,
                  <div key={'unit-jointCount'} dangerouslySetInnerHTML={{ __html: demoUnits.jointCount }} />,
            `Not P(A) + P(B) = 28/36, and not P(A) · P(B) = 5/36: A and B are not independent here.`,
        ]
    },
    {
        id:'marginal',
        title:sectionsContent.marginal.title,
        link:'',
        content:[
            sectionsContent.marginal.content,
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
        id:'properties',
        title:sectionsContent.properties.title,
        link:'',
        content:[
          sectionsContent.properties.content,
        ]
    },
    {
        id:'conditional',
        title:sectionsContent.conditional.title,
        link:'',
        content:[
          sectionsContent.conditional.content,
                  <div key={'unit-u_conditional_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_conditional_1 }} />,
          `Named joint distributions organise such tables at scale.`,
        ]
    },
    {
        id:'distributions',
        title:sectionsContent.distributions.title,
        link:'',
        content:[
          sectionsContent.distributions.content,
          <DiagramFrame
            key={'feature-matrix-joint-probability-joint-distributions-matrix'}
            id="joint-probability-joint-distributions-matrix"
            title="Joint Distributions"
            source="/probability/joint-probability"
            related={false}
          >
            <FeatureMatrix data={fm_distributionsTable} />
          </DiagramFrame>,
        ]
    },
    // {
    //     id:'common',
    //     title:sectionsContent.common.title,
    //     link:'',
    //     content:[
    //       sectionsContent.common.content,
    //     ]
    // },
    {
        id:'importance',
        title:sectionsContent.importance.title,
        link:'',
        content:[
          sectionsContent.importance.content,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
          <DiagramFrame
            key={'feature-matrix-joint-probability-common-mistakes-matrix'}
            id="joint-probability-common-mistakes-matrix"
            title="Common Mistakes"
            source="/probability/joint-probability"
            related={false}
          >
            <FeatureMatrix data={fm_mistakesTable} />
          </DiagramFrame>,
          sectionsContent.mistakesEntries.content,
          <DiagramFrame
            key={'mistakesEntries-mistakes'}
            id="joint-probability-pitfalls"
            title="Common pitfalls with joint probability"
            source="/probability/joint-probability"
            after={sectionsContent.mistakesEntries.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'other',
        title:sectionsContent.other.title,
        link:'',
        content:[
          sectionsContent.other.content,
          <DiagramFrame
            key={'concept-map-joint-probability-connections'}
            id="joint-probability-connections"
            title="Connections to Other Probability Concepts"
            source="/probability/joint-probability"
            related={false}
          >
            <ConceptMap data={cm_jointRelated} variant="hub" />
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
            key={'feature-matrix-joint-probability-joint-probability-at-matrix'}
            id="joint-probability-joint-probability-at-matrix"
            title="Joint Probability at a Glance"
            source="/probability/joint-probability"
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
        title:`Joint Probability FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Joint Probability</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
    secondaryNavMode="siblings"  // or "siblings"
    secondaryNavTitle="Other Pages in Probability Section" 
   />
   <LessonLinks url="/probability/joint-probability" />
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