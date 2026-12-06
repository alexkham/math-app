


// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import Image from 'next/image'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     "random variable",
//     "random variables",
//     "discrete random variable",
//     "continuous random variable",
//     "random variable definition",
//     "X notation probability",
//     "outcomes to numbers",
//     "numerical random outcomes",
//     "discrete vs continuous",
//     "probability distributions",
//     "random variable examples",
//     "expectation variance",
//     "mapping outcomes",
//     "random variable notation"
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is a random variable?",
//       answer: "A random variable is a rule that assigns a real number to each possible outcome of a random experiment. It maps outcomes (like heads/tails or dice faces) to numerical values, making quantitative probability analysis possible. The randomness comes from the underlying experiment whose outcome is unknown in advance, not from the variable itself."
//     },
//     obj2: {
//       question: "What's the difference between discrete and continuous random variables?",
//       answer: "A discrete random variable takes isolated, countable values that can be listed individually (like the number of heads in coin flips or dice outcomes). A continuous random variable takes values from intervals of real numbers, forming a continuum rather than separate points (like measurements of time, length, weight, or temperature)."
//     },
//     obj3: {
//       question: "Why do we need random variables in probability?",
//       answer: "Random variables are the link that allows probability to move beyond describing events toward analyzing quantities. They make it possible to summarize randomness using numbers, compare outcomes across experiments, and study patterns. Concepts like averages, spread, dependence, and long-term behavior all rely on random variables. Without them, probability could not support distributions, expectation, variance, or modern statistical tools."
//     },
//     obj4: {
//       question: "How are random variables notated?",
//       answer: "Random variables are typically written using capital letters like X, Y, or Z. Individual numerical outcomes are written using lowercase letters like x or y. The capital letter refers to the entire assignment rule (the random variable itself), while the lowercase represents a specific result obtained after the experiment. This distinction is necessary for writing correct probability statements."
//     },
//     obj5: {
//       question: "What are common examples of random variables?",
//       answer: "Random variables appear whenever outcomes are counted or measured: the number of heads in coin tosses, the face value or sum of dice rolls, time until an event occurs, distance measurements, weight or temperature readings, and indicator variables that equal 1 when an event occurs and 0 when it doesn't."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Random Variables",
//       "description": "Learn random variables: mapping outcomes to numbers, discrete vs continuous types, probability statements, notation, examples, and connection to distributions and expectations.",
//       "url": "https://www.learnmathclass.com/probability/random-variables",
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
//         "name": "Random Variables"
//       },
//       "teaches": [
//         "From outcomes to numerical values: why we need numbers",
//         "Definition: rule assigning real numbers to experiment outcomes",
//         "Discrete random variables: countable, isolated values",
//         "Continuous random variables: intervals and continua",
//         "Writing probability statements with random variables",
//         "Why random variables matter: link to quantitative analysis",
//         "Common examples: counts, measurements, indicators",
//         "Notation: capital letters for variables, lowercase for values",
//         "Connection to probability distributions and expectations",
//         "Foundation for averages, variance, and dependence"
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
//           "name": "Random Variables",
//           "item": "https://www.learnmathclass.com/probability/random-variables"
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
// - [Random Variable](!/probability/definitions#random_variable) — a function $X: \\Omega \\to \\mathbb{R}$
// - [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — a random variable with countable range
// - [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — a random variable taking values in an interval
// - [Function of a Random Variable](!/probability/definitions#function_of_random_variable) — a new variable $Y = g(X)$
// - [Sample Space](!/probability/definitions#sample_space) — the domain $\\Omega$ of any random variable
// - [Probability Mass Function](!/probability/definitions#probability_mass_function) — $p_X(x) = P(X = x)$, distribution of a discrete variable
// - [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$, distribution of a continuous variable
// - [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     outcomes:{
//       title:`From Outcomes to Numerical Values`,
//       content:`
// Random experiments produce outcomes, not numbers.  
// A coin toss results in heads or tails, a dice roll produces faces, and an experiment
// ends in one of many possible outcomes.

// Many probability questions, however, are not about the outcomes themselves but about
// numerical results derived from them.  
// Counting successes, summing values, or recording measurements all require assigning
// numbers to outcomes.

// A random variable performs exactly this role: it assigns a numerical value to each
// possible outcome of a random experiment, making quantitative probability analysis
// possible.
// `,
//       before:``,
//       after:``,
  
  
//     },
//     definition:{
//       title:`What a Random Variable Is`,
//       content:`

// Random variables provide a means to quantify and manipulate probabilities using mathematical tools such as calculus. They offer a flexible and powerful framework for modeling various real-world phenomena that exhibit randomness. For example, consider rolling a [six-sided die](!/probability/models/dice-roll): the outcome of this event can be represented by a random variable X, which takes on values ranging from 1 to 6 with equal probability.

// Random variables are essential in probability theory and statistics, as they allow for the development of [probability distributions](!/probability/distributions), such as the binomial distribution, normal distribution, and Poisson distribution. These distributions describe the likelihood of various outcomes occurring and provide important insights into the behavior of random [events](!/probability/events).

// One can also define continuous random variables to represent outcomes that can take on an infinite number of values within a given range. For instance, the height of adult humans or the lifetime of a light bulb may be modeled as continuous random variables.

// In summary, a random variable is a powerful mathematical tool for representing and analyzing the outcomes of random events using probabilistic methods. By assigning real numbers to each possible outcome of an experiment, we can study [probability distributions](!/probability/distributions), make predictions, and optimize decisions in various fields, including finance, engineering, economics, and science.
// `,
//       before:`
//       A random variable is a mathematical construct that represents the numerical outcome of a random experiment or [event](!/probability/events). It acts as a function that assigns real numbers to each possible outcome of the experiment, with the understanding that multiple outcomes may result in the same value. The randomness associated with a random variable stems from the unpredictable nature of the underlying event, rather than the variable itself.


//       `,
//       after:``,
  
//     },
  
//     types:{
  
//       title:`Types of Random Variables`,
//       content:`
// Random variables are commonly classified according to the kinds of values they can take.

// ### Discrete Random Variables

// A discrete random variable takes isolated, countable values.  
// These values can be listed individually, even if the list is infinite.

// Discrete random variables typically arise from counting processes, such as the number
// of successes in repeated trials or the outcome of a dice roll.

// ### Continuous Random Variables

// A continuous random variable takes values from intervals of real numbers.  
// Its possible values form a continuum rather than separate points.

// Continuous random variables usually arise from measurement, such as time, length,
// weight, or temperature.
// `,
//       before:``,
//       after:``,
  
//     },
//     probability:{
  
//       title:`Random Variables and Probability Statements`,
//       content:`
// Once outcomes are represented numerically, probability statements can be written in
// terms of random variables.

// Instead of describing events directly, we describe conditions on numerical values,
// such as a variable equaling a value or falling within an interval.
// This allows probabilities to be written in forms like the probability that a random
// variable takes a specific value or lies between two bounds.

// Rewriting events in this way makes probability expressions easier to analyze and
// prepares the ground for probability functions and distributions introduced later.`,
//       before:``,
//       after:``,
  
//     },
//     matter:{
  
//       title:`Why Random Variables Matter`,
//       content:`
// Random variables are the link that allows probability to move beyond describing events
// and toward analyzing quantities.

// They make it possible to summarize randomness using numbers, compare outcomes across
// experiments, and study patterns in uncertain situations.  
// Concepts such as averages, spread, dependence, and long-term behavior all rely on
// random variables.

// Without random variables, probability would remain purely event-based and could not
// support distributions, expectation, variance, or any of the tools used in modern
// probability and statistics.
// `,
//       before:``,
//       after:``,
  
//     },
//     examples:{
  
//       title:`Common Examples of Random Variables`,
//       content:`
// Random variables appear naturally whenever outcomes are counted or measured.

// A coin-toss experiment may define a random variable as the number of heads obtained.  
// Rolling dice can produce a random variable equal to the face value or the sum of
// multiple rolls.  
// In measurement-based experiments, a random variable may represent time, distance,
// weight, or temperature.

// In many models, simple indicator variables are used, taking the value 1 when an event
// occurs and 0 when it does not.
// `,
//       before:``,
//       after:``,
  
//     },
//     notation:{
  
//       title:`Notation & Naming Conventions`,
//       content:`
// Random variables are typically written using capital letters, such as $X$, $Y$, or $Z$.  
// Individual numerical outcomes associated with a random variable are written using
// lowercase letters, such as $x$ or $y$.

// The symbol for a random variable refers to the entire assignment rule, not to a single
// observed number.  
// A lowercase value represents a specific result obtained after the random experiment
// has taken place.

// Keeping this distinction clear is necessary for writing correct probability statements
// and for understanding formulas introduced later.

// `,
//       before:``,
//       after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,
  
//     },
//     next:{
  
//       title:`What Comes Next`,
//       content:`
// Once randomness is represented numerically, probability can be described using
// functions that assign probabilities to values or intervals.

// Random variables lead directly to probability distributions and to tools that summarize
// and analyze their behavior, such as expectation and variance.  
// They also make it possible to study relationships between multiple quantities in joint
// and conditional settings.

// The next pages build on this idea by introducing probability distributions and the
// functions used to describe them.
// `,
//       before:``,
//       after:``,
  
//     },
//     obj3:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },
//     i3:{
  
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
//     title: "Random Variables: Turning Outcomes into Numbers",
//     content: `
// Probability begins with events, but many real questions are numerical:  
// how many times something happens, how long it lasts, or how large a value turns out to be.

// Random variables make this transition possible.  
// They connect random experiments to numbers, allowing probability to describe counts,
// measurements, and quantities in a precise and consistent way.

// Once randomness is expressed numerically, probability can move forward — toward
// distributions, averages, variability, and comparison of outcomes.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Random Variables: Mapping Outcomes to Numbers | Learn Math Class",
//         description: "Learn random variables: mapping outcomes to numbers, discrete vs continuous types, probability statements, notation, examples, and connection to distributions and expectations.",
//         keywords: keyWords.join(", "),
//         url: "/probability/random-variables",
//         name: "Random Variables"
//       }
//     }
//   }
// }

// export default function RandomVariablesPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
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
//         id:'outcomes',
//         title:sectionsContent.outcomes.title,
//         link:'',
//         content:[
//             sectionsContent.outcomes.content,
//         ]
//     },
//     {
//         id:'definition',
//         title:sectionsContent.definition.title,
//         link:'',
//         content:[

//           sectionsContent.definition.before,
//           <div key={'definition'} style={{transform:'scale(0.8)'}}>
//           <Image
//                      src='/probability/random variables.png'
//                       alt="Description"
//                      width={1200}
//                      height={700}
//                      />
//                      </div>,
//           sectionsContent.definition.content,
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
//         id:'probability',
//         title:sectionsContent.probability.title,
//         link:'',
//         content:[
//             sectionsContent.probability.content,
//         ]
//     },
//     {
//         id:'matter',
//         title:sectionsContent.matter.title,
//         link:'',
//         content:[
//             sectionsContent.matter.content,
//         ]
//     },
//     {
//         id:'examples',
//         title:sectionsContent.examples.title,
//         link:'',
//         content:[
//             sectionsContent.examples.content,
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
//         id:'next',
//         title:sectionsContent.next.title,
//         link:'',
//         content:[
//           sectionsContent.next.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Random Variables</h1>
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



// tables-optimized: v4 | 2026-05-22 | 2 tables (types comparison, summary capstone)


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import Image from 'next/image'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderPushforward from '@/app/utils/illustrations/probability/variables/pushforward'
import coinSampleSpaceDiagrams from '@/app/components/probability/sampleSpace/coinSampleSpaceDiagrams'
import continuousPdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/continuousPdfDiagrams'
import discreteCdfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/CDFs/discreteCdfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probRandomVarsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-random-variables'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A random variable turns the outcomes of an experiment into numbers. The page explains what a random variable is, discrete and continuous types, how to write probability statements about it, why random variables matter, common examples, notation, and how they lead to distributions and expected value.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="12" width="26" height="40" rx="4" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="19" y="22" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">HH</text><text x="19" y="32" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">HT</text><text x="19" y="42" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">TT</text><rect x="48" y="12" width="26" height="40" rx="4" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="61" y="22" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle">2</text><text x="61" y="32" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle">1</text><text x="61" y="42" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle">0</text><line x1="32" y1="20" x2="46" y2="20" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><polygon points="46,17 46,23 50,20" fill="#185FA5"/><line x1="32" y1="30" x2="46" y2="30" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><polygon points="46,27 46,33 50,30" fill="#185FA5"/><line x1="32" y1="40" x2="46" y2="40" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><polygon points="46,37 46,43 50,40" fill="#185FA5"/><text x="40" y="68" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">X: outcomes &#8594; numbers</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table typesTable ("Types of Random Variables"); converted from the table's own cells.
const fm_typesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Attribute","features":[{"id":"c1","name":"Discrete random variable","type":"text"},{"id":"c2","name":"Continuous random variable","type":"text"}],"items":[{"id":"r1","name":"Range","values":{"c1":"a countable set of isolated values","c2":"an interval (or union of intervals) of real numbers"}},{"id":"r2","name":"Listability","values":{"c1":"values can be listed individually, even if infinitely many","c2":"values form a continuum and cannot be listed point by point"}},{"id":"r3","name":"Typical source","values":{"c1":"counting processes (successes, occurrences, items)","c2":"measurement (time, length, weight, temperature)"}},{"id":"r4","name":"Example ranges","values":{"c1":"{0, 1, 2, …}; {1, 2, 3, 4, 5, 6}","c2":"[0, ∞); [0, 1]; (−∞, ∞)"}},{"id":"r5","name":"Probability function","values":{"c1":"[probability mass function](!/probability/probability-function) p$_{X}$(x) = P(X = x)","c2":"[probability density function](!/probability/probability-function) f$_{X}$(x)"}},{"id":"r6","name":"Example variables","values":{"c1":"number of heads, face value of a die, indicator of an event","c2":"time until arrival, height, weight, temperature"}}]};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Random Variables at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example or symbol","type":"text"}],"items":[{"id":"r1","name":"What a random variable is","values":{"c1":"a function X: &Omega; → &reals; that assigns a real number to each outcome of an experiment","c2":"rolling a die: X(face) = the face number"}},{"id":"r2","name":"Where the randomness lies","values":{"c1":"in the underlying experiment; the variable itself is a fixed rule","c2":"the flip of a coin is random; labeling H = 1, T = 0 is fixed"}},{"id":"r3","name":"Discrete type","values":{"c1":"range is a countable set of isolated values","c2":"X ∈ {1, 2, 3, 4, 5, 6}"}},{"id":"r4","name":"Continuous type","values":{"c1":"range is an interval of real numbers","c2":"X ∈ [0, ∞) for time until an event"}},{"id":"r5","name":"Notation for the rule","values":{"c1":"capital letter, referring to the entire assignment","c2":"X, Y, Z"}},{"id":"r6","name":"Notation for a value","values":{"c1":"lowercase letter, referring to a specific result after the experiment","c2":"x, y, z — e.g. &ldquo;X = 4&rdquo; means the die landed on 4"}},{"id":"r7","name":"Probability statements","values":{"c1":"events rewritten as conditions on the variable's value","c2":"P(X = x), P(X ≤ x), P(a ≤ X ≤ b)"}},{"id":"r8","name":"Indicator variable","values":{"c1":"a special binary random variable marking whether an event occurs","c2":"1$_{A}$ = 1 if A occurs, 0 otherwise"}},{"id":"r9","name":"What random variables enable","values":{"c1":"a numerical framework for analyzing randomness","c2":"[distributions](!/probability/distributions), [expectation](!/probability/expected-value), [variance](!/probability/variance), comparison across experiments"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Random variable methods", items: [
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
      { skill: "Find the variance of a random variable", href: "/probability/random-variables/methods/variance", desc: "Find the mean, then the mean of the square, and subtract: $E[X^2] - (E[X])^2$.", level: "composite" },
      { skill: "Find the standard deviation of a random variable", href: "/probability/random-variables/methods/standard-deviation", desc: "Find the variance first, then take its square root; the result is in the units of $X$.", level: "composite" },
      { skill: "Find the covariance and correlation of two random variables", href: "/probability/random-variables/methods/covariance-correlation", desc: "Compute $E[XY] - E[X]E[Y]$ from the joint table, then divide by $\\sigma_X \\sigma_Y$ for the correlation.", level: "composite" },
      { skill: "Find the CDF from a PMF", href: "/probability/random-variables/methods/pmf-to-cdf", desc: "Sort the values, keep a running total of the probabilities, and write the step function.", level: "composite" },
      { skill: "Find the CDF from a PDF", href: "/probability/random-variables/methods/pdf-to-cdf", desc: "Integrate the density from the left end of the support up to $x$, and add the flat pieces outside.", level: "composite" },
      { skill: "Find the median and mode of a distribution", href: "/probability/random-variables/methods/median-mode", desc: "The median is where the CDF reaches one half; the mode is the peak of the pmf or pdf.", level: "composite" },
      { skill: "Find an expected count with indicator variables", href: "/probability/random-variables/methods/indicator-variables", desc: "Write the count as a sum of 0-1 indicators, use $E[I] = P(A)$, and add by linearity.", level: "composite" },
      { skill: "Bound a probability with Markov's inequality", href: "/probability/random-variables/methods/markov-inequality", desc: "For a nonnegative variable, bound the upper tail by the mean: $P(X \\geq a) \\leq E[X]/a$.", level: "composite" },
      { skill: "Bound a probability with Chebyshev's inequality", href: "/probability/random-variables/methods/chebyshev-inequality", desc: "Measure the distance from the mean in standard deviations, then bound: $P(|X - \\mu| \\geq k\\sigma) \\leq 1/k^2$.", level: "composite" },
      { skill: "Approximate a probability with the central limit theorem", href: "/probability/random-variables/methods/clt-approximation", desc: "Scale the mean and SD to the sum or the average of $n$ terms, standardize, and read $\\Phi(z)$.", level: "composite" },
      { skill: "Find the expected value of a sum", href: "/probability/random-variables/methods#linearity-of-expectation", desc: "The variable is a sum or a linear combination of variables whose means you know: $X + Y$, $3X - 2Y + 5$, the total of $n$ dice. It holds whether or not the variables are independent.", level: "atomic" },
    ] },
  ],
  hub: { href: "/probability/random-variables/methods", label: "All random variable methods" },
};

export async function getStaticProps(){

  const keyWords = [
    "random variable",
    "random variables",
    "discrete random variable",
    "continuous random variable",
    "random variable definition",
    "X notation probability",
    "outcomes to numbers",
    "numerical random outcomes",
    "discrete vs continuous",
    "probability distributions",
    "random variable examples",
    "expectation variance",
    "mapping outcomes",
    "random variable notation"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // types — comparison: discrete vs continuous random variables across 6 attributes
  const typesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Attribute</th>
      <th style="${tableHeaders.comparison}">Discrete random variable</th>
      <th style="${tableHeaders.comparison}">Continuous random variable</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a countable set of isolated values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">an interval (or union of intervals) of real numbers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Listability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values can be listed individually, even if infinitely many</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">values form a continuum and cannot be listed point by point</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Typical source</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">counting processes (successes, occurrences, items)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">measurement (time, length, weight, temperature)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Example ranges</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{0, 1, 2, &hellip;}; {1, 2, 3, 4, 5, 6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, &infin;); [0, 1]; (&minus;&infin;, &infin;)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/probability-function" style="${linkStyle}">probability mass function</a> p<sub>X</sub>(x) = P(X = x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/probability/probability-function" style="${linkStyle}">probability density function</a> f<sub>X</sub>(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Example variables</td>
      <td style="padding: 12px 15px; color: #34495e;">number of heads, face value of a die, indicator of an event</td>
      <td style="padding: 12px 15px; color: #34495e;">time until arrival, height, weight, temperature</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone — 9 aspects × statement × example
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example or symbol</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What a random variable is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a function X: &Omega; &rarr; &reals; that assigns a real number to each outcome of an experiment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rolling a die: X(face) = the face number</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Where the randomness lies</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in the underlying experiment; the variable itself is a fixed rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the flip of a coin is random; labeling H = 1, T = 0 is fixed</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete type</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">range is a countable set of isolated values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X &isin; {1, 2, 3, 4, 5, 6}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous type</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">range is an interval of real numbers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X &isin; [0, &infin;) for time until an event</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation for the rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">capital letter, referring to the entire assignment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">X, Y, Z</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation for a value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lowercase letter, referring to a specific result after the experiment</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x, y, z &mdash; e.g. &ldquo;X = 4&rdquo; means the die landed on 4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Probability statements</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">events rewritten as conditions on the variable&apos;s value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(X = x), P(X &le; x), P(a &le; X &le; b)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Indicator variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a special binary random variable marking whether an event occurs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1<sub>A</sub> = 1 if A occurs, 0 otherwise</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">What random variables enable</td>
      <td style="padding: 12px 15px; color: #34495e;">a numerical framework for analyzing randomness</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/probability/distributions" style="${linkStyle}">distributions</a>, <a href="/probability/expected-value" style="${linkStyle}">expectation</a>, <a href="/probability/variance" style="${linkStyle}">variance</a>, comparison across experiments</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: all five originals named their own h2 — what a random
  // variable is, types, why they matter, notation, common examples.
  // Replaced with the notation section's reading traps, the sharpest being
  // that a random variable is a function rather than a variable at all.
  // Indicator variables defer to /probability/indicators.
  // FAQ pass 2026-10-31: kept the four notation questions. Added the
  // top-and-bottom die faces (fact box under "What a Random Variable Is")
  // and the unbounded count (pitfall under "Types of Random Variables");
  // no heading asks either. The less-than, density and two-dice pitfalls
  // are left to pmf, pdf and models/dice-roll, which already ask them.
  const faqQuestions = {
    obj1: {
      question: "Why is a random variable called a variable if it's a function?",
      answer: "The name is historical and misleading. The signature X : Ω → ℝ says what it really is: a function assigning a number to every outcome. Written in full, X(ω) is the value at a particular outcome; everyday work drops the argument and writes just X. It is not an unknown waiting to be solved for — the rule already exists, and outcomes get fed into it.",
      sectionId: "notation"
    },
    obj2: {
      question: "What does P(X ≤ x) actually mean?",
      answer: "It is the probability of a set. The condition X ≤ x collects every outcome where the variable lands at or below x, and that collection is an event — a subset of the sample space, which is the only kind of thing P can measure. Written strictly it is P({X ≤ x}); the braces are dropped by convention. It is not an inequality to solve.",
      sectionId: "notation"
    },
    obj3: {
      question: "What does the ~ symbol mean in X ~ N(μ, σ²)?",
      answer: "It reads “is distributed as” — the variable follows that distribution, with the parameters in parentheses. One symbol replaces a paragraph, fixing the entire probability function at once. It does not assert equality or approximation: X ~ N(0,1) names a law, whereas the same glyph in f(n) ~ g(n) means asymptotically equal.",
      sectionId: "notation"
    },
    obj4: {
      question: "What are the parameters in a distribution declaration?",
      answer: "Whatever the family specifies, in the order that family fixes — and the notation does not say what they mean. Bin(n, p) takes trials then success probability; Exp(λ) takes a rate; N(μ, σ²) takes a centre then a spread. The conventions vary by family and by author, so the [distributions pages](!/probability/distributions) state each one explicitly.",
      sectionId: "notation"
    },
    obj5: {
      question: "Can two random variables have the same distribution but never be equal?",
      answer: "Yes. On a die, let $X$ be the face on top and $Y$ the face underneath. Both take the values $1$ to $6$ with probability $\\frac{1}{6}$ each, so they have the same distribution. But opposite faces add up to $7$, so $Y = 7 - X$, and $X = Y$ would need $X = 3.5$, which never happens. A distribution records how likely each value is, not which outcome produces it.",
      sectionId: "definition"
    },
    obj6: {
      question: "Is a random variable with infinitely many values continuous?",
      answer: "Not necessarily; what matters is whether the values are isolated or fill an interval. The number of tosses of a fair coin until the first head can be $1, 2, 3, \\ldots$ with no upper limit, yet its values can be listed one by one, so it is discrete, with $P(X = k) = \\left(\\frac{1}{2}\\right)^k$. A waiting time in seconds is continuous because it can take every value between $2$ and $3$.",
      sectionId: "types"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Random Variables",
      "description": "Learn random variables: mapping outcomes to numbers, discrete vs continuous types, probability statements, notation, examples, and connection to distributions and expectations.",
      "url": "https://www.learnmathclass.com/probability/random-variables",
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
        "name": "Random Variables"
      },
      "teaches": [
        "From outcomes to numerical values: why we need numbers",
        "Definition: rule assigning real numbers to experiment outcomes",
        "Discrete random variables: countable, isolated values",
        "Continuous random variables: intervals and continua",
        "Writing probability statements with random variables",
        "Why random variables matter: link to quantitative analysis",
        "Common examples: counts, measurements, indicators",
        "Notation: capital letters for variables, lowercase for values",
        "Connection to probability distributions and expectations",
        "Foundation for averages, variance, and dependence"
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
          "name": "Random Variables",
          "item": "https://www.learnmathclass.com/probability/random-variables"
        }
      ]
    }
  }

  // Concept introduction (section "outcomes") — template I, naming. Running
  // instance: the number of heads in three tosses (the section's demo frame),
  // with the sum of two dice and a game's winnings as the other places. Old
  // outcomes text (three paragraphs, no widgets) is kept in
  // sectionsContent.outcomes, unused, and reused verbatim; the coin demo frame
  // with its line is carried in unchanged. Section "definition" is unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciPlacesTable = ciTableOpen(['experiment', 'an outcome', 'the number you care about']) +
    ciRow(['three coin tosses', 'HTH', 'heads: 2']) +
    ciRow(['two dice', '(3, 5)', 'sum: 8'], { shade: true }) +
    ciRow(['a game (win 10 dollars at 0.1, else lose 1)', 'a loss', 'winnings: −1']) +
    ciRow(['a light bulb', 'it fails after 812.4 hours', 'lifetime: 812.4'], { shade: true, last: true }) +
    '</tbody></table>'
  const ciHeadsTable = ciTableOpen(['outcome', 'heads', 'outcome', 'heads']) +
    ciRow(['HHH', '3', 'HTT', '1'], { color: '#2563EB', cols: [1, 3] }) +
    ciRow(['HHT', '2', 'THT', '1'], { shade: true, color: '#2563EB', cols: [1, 3] }) +
    ciRow(['HTH', '2', 'TTH', '1'], { color: '#2563EB', cols: [1, 3] }) +
    ciRow(['THH', '2', 'TTT', '0'], { shade: true, last: true, color: '#2563EB', cols: [1, 3] }) +
    '</tbody></table>'
  const ciUsesTable = ciTableOpen(['once it has a name, X', 'you can ask']) +
    ciRow(['the probability of a value', 'P(X = 2) = 3/8: three of the eight outcomes']) +
    ciRow(['its distribution', 'the probability of every value at once'], { shade: true }) +
    ciRow(['its expected value', 'E[X] = 1.5 heads in the long run']) +
    ciRow(['its variance', 'how far X typically strays from 1.5'], { shade: true, last: true }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Random Variable](!/probability/definitions#random_variable) — a function $X: \\Omega \\to \\mathbb{R}$
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — a random variable with countable range
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — a random variable taking values in an interval
- [Function of a Random Variable](!/probability/definitions#function_of_random_variable) — a new variable $Y = g(X)$
- [Sample Space](!/probability/definitions#sample_space) — the domain $\\Omega$ of any random variable
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — $p_X(x) = P(X = x)$, distribution of a discrete variable
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$, distribution of a continuous variable
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    outcomes:{
      title:`From Outcomes to Numerical Values`,
      content:`
Random experiments produce outcomes, not numbers.  
A coin toss results in heads or tails, a dice roll produces faces, and an experiment
ends in one of many possible outcomes.

Many probability questions, however, are not about the outcomes themselves but about
numerical results derived from them.  
Counting successes, summing values, or recording measurements all require assigning
numbers to outcomes.

A random variable performs exactly this role: it assigns a numerical value to each
possible outcome of a random experiment, making quantitative probability analysis
possible.
`,
      before:``,
      after:``,
  
  
    },
    definition:{
      title:`What a Random Variable Is`,
      content:`


Random variables provide a means to quantify and manipulate probabilities using mathematical tools such as calculus. They offer a flexible and powerful framework for modeling various real-world phenomena that exhibit randomness. For example, consider rolling a [six-sided die](!/probability/models/dice-roll): the outcome of this event can be represented by a random variable X, which takes on values ranging from 1 to 6 with equal probability.

Random variables are essential in probability theory and statistics, as they allow for the development of [probability distributions](!/probability/distributions), such as the binomial distribution, normal distribution, and Poisson distribution. These distributions describe the likelihood of various outcomes occurring and provide important insights into the behavior of random [events](!/probability/events).

One can also define continuous random variables to represent outcomes that can take on an infinite number of values within a given range. For instance, the height of adult humans or the lifetime of a light bulb may be modeled as continuous random variables.

In summary, a random variable is a powerful mathematical tool for representing and analyzing the outcomes of random events using probabilistic methods. By assigning real numbers to each possible outcome of an experiment, we can study [probability distributions](!/probability/distributions), make predictions, and optimize decisions in various fields, including finance, engineering, economics, and science.
`,
      before:`
      A random variable is a mathematical construct that represents the numerical outcome of a random experiment or [event](!/probability/events). It acts as a function that assigns real numbers to each possible outcome of the experiment, with the understanding that multiple outcomes may result in the same value. The randomness associated with a random variable stems from the unpredictable nature of the underlying event, rather than the variable itself.


      `,
      after:``,
  
    },
  
    types:{
  
      title:`Types of Random Variables`,
      content:`
Random variables are commonly classified according to the kinds of values they can take.

### Discrete Random Variables

A discrete random variable takes isolated, countable values.  
These values can be listed individually, even if the list is infinite.

Discrete random variables typically arise from counting processes, such as the number
of successes in repeated trials or the outcome of a dice roll.

@academic[pitfall,aside:true,width:35%:Calling an unbounded count continuous
Calling the number of tosses until the first head continuous, because its values never stop, would make $P(X = 1) = 0$. The values are isolated and can be listed, so $X$ is discrete: $P(X = k) = \\left(\\frac{1}{2}\\right)^k$, and $P(X = 1) = \\frac{1}{2}$.
[Read more](!#pitfall-calling-an-unbounded-count-continuous)]@

Some counting processes have no largest value. Tossing a coin until the first head appears can take $1$ toss, $2$ tosses, $3$ tosses, or any larger whole number of tosses.

### Continuous Random Variables

A continuous random variable takes values from intervals of real numbers.  
Its possible values form a continuum rather than separate points.

Continuous random variables usually arise from measurement, such as time, length,
weight, or temperature.

@academic[pitfall,aside:true,width:35%:Reading the density as a probability
Taking $f_X(x)$ as $P(X = x)$ fails for $X$ uniform on $[0, 0.5]$: there $f_X(x) = 2$, more than any probability can be. Each single value has $P(X = x) = 0$; intervals get areas, such as $P(0 \\le X \\le 0.25) = 0.5$.
[Read more](!#pitfall-reading-the-density-as-a-probability)]@

Because the values form a continuum, a continuous variable is not described by listing a probability for each value. Its distribution is given by a density $f_X(x)$, and probabilities are areas under that curve: $P(a \\le X \\le b) = \\int_a^b f_X(x)\\,dx$.
`,
      before:``,
      after:``,
  
    },
    probability:{
  
      title:`Random Variables and Probability Statements`,
      content:`
Once outcomes are represented numerically, probability statements can be written in
terms of random variables.

Instead of describing events directly, we describe conditions on numerical values,
such as a variable equaling a value or falling within an interval.
This allows probabilities to be written in forms like the probability that a random
variable takes a specific value or lies between two bounds.

Rewriting events in this way makes probability expressions easier to analyze and
prepares the ground for probability functions and distributions introduced later.

@academic[pitfall,aside:true,width:35%:Confusing less than with at most
For a fair die, reading $P(X < 3)$ as $P(X \\le 3) = \\frac{3}{6} = \\frac{1}{2}$ wrongly includes the face $3$. The condition $X < 3$ collects only the faces $1$ and $2$, so $P(X < 3) = \\frac{2}{6} = \\frac{1}{3}$.
[Read more](!#pitfall-confusing-less-than-with-at-most)]@

For a fair die roll $X$, the statement $X \\le 3$ collects the faces $1$, $2$ and $3$, and the statement $2 \\le X \\le 5$ collects the faces $2$, $3$, $4$ and $5$. Each condition picks out a set of outcomes, and the probability of the statement is the probability of that set.`,
      before:``,
      after:``,
  
    },
    matter:{
  
      title:`Why Random Variables Matter`,
      content:`
Random variables are the link that allows probability to move beyond describing events
and toward analyzing quantities.

They make it possible to summarize randomness using numbers, compare outcomes across
experiments, and study patterns in uncertain situations.  
Concepts such as averages, spread, dependence, and long-term behavior all rely on
random variables.

Without random variables, probability would remain purely event-based and could not
support distributions, expectation, variance, or any of the tools used in modern
probability and statistics.
`,
      before:``,
      after:``,
  
    },
    examples:{
  
      title:`Common Examples of Random Variables`,
      content:`
Random variables appear naturally whenever outcomes are counted or measured.

A coin-toss experiment may define a random variable as the number of heads obtained.  
Rolling dice can produce a random variable equal to the face value or the sum of
multiple rolls.  
In measurement-based experiments, a random variable may represent time, distance,
weight, or temperature.

@academic[pitfall,aside:true,width:35%:Treating the values as equally likely
Giving each of the $11$ sums of two dice the probability $\\frac{1}{11}$ makes $P(X = 7) = \\frac{1}{11}$. Six of the $36$ pairs give a sum of $7$, so $P(X = 7) = \\frac{6}{36} = \\frac{1}{6}$, while $P(X = 2) = \\frac{1}{36}$.
[Read more](!#pitfall-treating-the-values-as-equally-likely)]@

The sum of two dice is a case where several outcomes share one value. The experiment has $36$ equally likely ordered pairs of faces, and the random variable sends them to only $11$ possible sums, from $2$ to $12$.

In many models, simple indicator variables are used, taking the value 1 when an event
occurs and 0 when it does not.

`,
      before:``,
      after:``,
  
    },
    notation:{

      title:`Random Variable Notation`,
      lead:`Three marks make a random variable usable: the signature that reveals it is a function, the braces that turn its values into events, and the tilde that names the distribution it follows. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`The capital-versus-lowercase convention — $X$ for the variable, $x$ for a value it takes — is owned by the [probability function](!/probability/probability-function#notation), along with $P(\\cdot)$, $p(x)$ and $f(x)$; the sample space $\\Omega$ and its outcomes $\\omega$ by [sample space notation](!/probability/sample-space#notation).`,
      entries:[
        {
          id:'rv-signature',
          tex:`$X : \\Omega \\to \\mathbb{R}$`,
          read:`X maps the sample space to the real numbers`,
          means:`The signature exposes what a random variable really is — not a variable at all, but a **function** assigning a number to every outcome. The [arrow signature](!/functions/range#2) is ordinary function notation, applied to the sample space as domain.`,
          cases:`Written out, $X(\\omega)$ names the value at a particular outcome — the spelling that makes formulas like $E[X] = \\sum X(\\omega)P(\\omega)$ readable; everyday work suppresses the argument and writes just $X$.`,
          confusedWith:`An unknown to solve for. Algebra's $x$ waits for a value; a random variable already **is** the rule — there is nothing to solve, only outcomes to feed it.`,
        },
        {
          id:'event-braces',
          tex:`$\\{X \\le x\\}$`,
          read:`the event that X is at most x`,
          means:`Braces turn a condition on the variable into an event — a subset of the sample space, exactly the kind of object the [probability operator](!/probability/probability-function#notation) $P(\\cdot)$ can measure. This is why $P(X \\le x)$ is well-formed: the inequality names a set, not a number.`,
          cases:`The braces are routinely dropped inside $P$ — $P(X \\le x)$ rather than $P(\\{X \\le x\\})$ — and the same shorthand covers $\\{X = x\\}$, $\\{X > 3\\}$, $\\{a \\le X \\le b\\}$; the [cdf](!/probability/cdf) is built entirely from the $\\le$ form.`,
          confusedWith:`An algebraic inequality to solve. $\\{X \\le x\\}$ is not a constraint on $x$ — it collects the outcomes where the variable lands at or below $x$, which is a set, and the probability of that set is what follows.`,
        },
        {
          id:'distributed-as',
          tex:`$X \\sim \\text{Bin}(n, p)$`,
          read:`X is distributed as; X follows`,
          means:`The tilde declares which distribution governs a variable, with the parameters in parentheses — $X \\sim \\text{Bin}(n, p)$, $X \\sim N(\\mu, \\sigma^2)$. One symbol replaces a paragraph: it fixes the whole probability function at once.`,
          cases:`Parameter conventions vary by family and must be read from the source — the normal is written $N(\\mu, \\sigma^2)$ with a variance in most texts but $N(\\mu, \\sigma)$ with a standard deviation in some software; the [distributions pages](!/probability/distributions) state each convention explicitly.`,
          confusedWith:`Equality or approximation. The tilde does not say $X$ equals anything — it names a law, and elsewhere the same glyph means "approximately" or "asymptotically equal", which is why $X \\sim N(0,1)$ and $f(n) \\sim g(n)$ are unrelated statements.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
    next:{
  
      title:`What Comes Next`,
      content:`
Once randomness is represented numerically, probability can be described using
functions that assign probabilities to values or intervals.

Random variables lead directly to probability distributions and to tools that summarize
and analyze their behavior, such as expectation and variance.  
They also make it possible to study relationships between multiple quantities in joint
and conditional settings.

The next pages build on this idea by introducing probability distributions and the
functions used to describe them.
`,
      before:``,
      after:``,
  
    },
    summary:{
      title:`Random Variables at a Glance`,
      content:`
The page has shown that random variables turn outcomes into numbers, that they come in discrete and continuous flavors, and that a small set of notational conventions makes probability statements precise and unambiguous. The table below collects these threads into a single reference card, with each row pairing an aspect of random variables with its formal statement and a concrete example or symbol illustrating it.`,
      before:``,
      after:``,
    },
    pitfalls:{
      title:`Common Pitfalls`,
      content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip misreads what kind of variable it is or what its values carry. A variable is discrete when its values can be listed, even endlessly; a density value is not a probability; for a discrete variable $X < a$ and $X \\le a$ differ by the value $a$; and the values of a variable are not equally likely just because the outcomes are. Listing the values a condition collects, or counting the outcomes behind each value, catches each slip.`,
    },
    obj3:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    },
    i3:{
  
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
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Random Variables: Turning Outcomes into Numbers",
    content: `
Probability begins with events, but many real questions are numerical:  
how many times something happens, how long it lasts, or how large a value turns out to be.

Random variables make this transition possible.  
They connect random experiments to numbers, allowing probability to describe counts,
measurements, and quantities in a precise and consistent way.

Once randomness is expressed numerically, probability can move forward — toward
distributions, averages, variability, and comparison of outcomes.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const rvSeqs = ['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT'];
  const rvHeads = (s) => [...s].filter((c) => c === 'H').length;
  const pwHeadsMap = { kind: 'map-and-stack', svgTitle: 'Three tosses: X = number of heads maps the 8 outcomes to 0, 1, 2, 3 with masses 1/8, 3/8, 3/8, 1/8', outcomes: rvSeqs.map((s) => ({ label: s, value: rvHeads(s) })), range: [0, 3], axisLabel: 'X = heads',
    notes: [{ text: 'each outcome carries 1/8; the stacks are the PMF of X' }], caption: 'A random variable sends outcomes to numbers' };
  const conceptIntroFigures = {
    placesTable: ciPlacesTable,
    headsTable: ciHeadsTable,
    usesTable: ciUsesTable,
  };

  const demoUnits = {
    u_outcomes_0: demoUnitFrame({
      svg: coinSampleSpaceDiagrams.none,
      caption: 'Three tosses labelled by the number of heads',
      text: 'The outcomes are sequences of heads and tails, not numbers; the labels attach a number to each cell, the count of heads, and that assignment is a random variable. Eight outcomes collapse to four numerical values. Select a value and see which outcomes it collects on the',
      href: '/probability/visual-tools/coin-toss',
      linkText: 'coin toss sample space explorer',
    }),
    u_types_1: demoUnitFrame({
      svg: continuousPdfDiagrams['normal-pdf'],
      caption: 'Normal density: a continuous random variable',
      text: 'A continuous random variable spreads its probability along the line, so it is described by a density curve and the probability of any exact value is zero; a discrete variable would be described by separate bars instead. The area under this bell is 1. Toggle between the density and its CDF on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
    u_probability_2: demoUnitFrame({
      svg: discreteCdfDiagrams.binomial,
      caption: 'Binomial CDF, n = 10, p = 0.5: the statement X &le; k',
      text: 'A statement such as X &le; k is an event, and its probability is read straight off the CDF as the height of the step at k. Statements such as X = k or a &lt; X &le; b are differences of such heights. Read these probabilities from the staircase on the',
      href: '/probability/visual-tools/cdf/discrete',
      linkText: 'discrete CDF explorer',
    }),
    headsMap: demoUnitFrame({
      svg: renderPushforward(pwHeadsMap),
      caption: 'Number of heads as a map',
      text: 'The sample space of three tosses has 8 equally likely outcomes, shown in the box. The random variable X = number of heads assigns each one a number: HHH goes to 3, the three outcomes with two heads go to 2, and so on. Each arrow drops one block of probability 1/8 on its value, so the stacks show the distribution of X: 1/8, 3/8, 3/8, 1/8 on 0, 1, 2, 3.',
    }),
  };

  // MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'calling-an-unbounded-count-continuous', name: `Calling an unbounded count continuous`, errorAt: 1,
        what: `A variable whose values have no upper limit is classed as continuous, because its list of values never ends. Having infinitely many values is taken to mean having a continuum of values.`,
        wrong: [`$X$ is the number of tosses of a fair coin until the first head.`, `Its values $1, 2, 3, \\ldots$ never end, so $X$ is treated as continuous, and every single value gets probability $0$:
$$P(X = 1) = 0$$`],
        right: [`$X$ is the number of tosses of a fair coin until the first head.`, `The values are isolated whole numbers that can be listed one by one, so $X$ is discrete. The first head comes on toss $k$ when the first $k - 1$ tosses are tails and toss $k$ is a head:
$$P(X = k) = \\left(\\frac{1}{2}\\right)^{k-1} \\cdot \\frac{1}{2} = \\left(\\frac{1}{2}\\right)^k$$`, `So $P(X = 1) = \\frac{1}{2}$, $P(X = 2) = \\frac{1}{4}$, and the probabilities over all $k$ add up to $1$.`],
        why: `In everyday speech "infinite" and "continuous" both suggest something endless. The difference is between a list that goes on, which is countable, and an interval that has no gaps.`,
        check: `Ask whether the variable can take values between two neighbouring ones. Between $2$ and $3$ tosses there is nothing the count can take, while a waiting time in seconds can take every value between $2$ and $3$.` },
      { id: 'reading-the-density-as-a-probability', name: `Reading the density as a probability`, errorAt: 0,
        what: `For a continuous variable, the value of the density $f_X(x)$ at a point is read as the probability $P(X = x)$, in the same way as a value of a probability mass function.`,
        wrong: [`$X$ is uniform on $[0, 0.5]$, so $f_X(x) = 2$ on that interval, and
$$P(X = 0.25) = f_X(0.25) = 2$$`, `A "probability" larger than $1$.`],
        right: [`Probabilities of a continuous variable are areas under the density. A single value has probability $0$, and an interval gets the area above it:
$$P(X = 0.25) = 0,$$
$$P(0 \\le X \\le 0.25) = \\int_0^{0.25} 2 \\, dx$$
$$= 0.5$$`],
        why: `For a discrete variable the value $p_X(x)$ is a probability, and the density $f_X(x)$ is written in the same way, so it is read in the same way.`,
        check: `A probability is never above $1$, but a density can be. The whole area under this density is $2 \\cdot 0.5 = 1$, as it must be, even though the curve itself stands at height $2$.` },
      { id: 'confusing-less-than-with-at-most', name: `Confusing less than with at most`, errorAt: 0,
        what: `For a discrete variable, the strict condition $X < a$ is treated as if it were $X \\le a$, or the other way round, so the boundary value is counted when it should not be, or left out when it belongs.`,
        wrong: [`$X$ is the result of a fair die roll.`, `$$P(X < 3) = P(X \\le 3) = \\frac{3}{6} = \\frac{1}{2}$$`],
        right: [`$X < 3$ collects only the faces $1$ and $2$.`, `$$P(X < 3) = \\frac{2}{6} = \\frac{1}{3}$$`, `The two probabilities differ by the probability of the boundary value: $P(X \\le 3) - P(X < 3) = P(X = 3) = \\frac{1}{6}$.`],
        why: `For a continuous variable the two conditions have the same probability, because a single value has probability $0$. The habit is then carried over to discrete variables, where a single value can carry real probability.`,
        check: `List the values the condition collects and ask whether the boundary value is among them. For $X < 3$ on a die the list is $1, 2$; for $X \\le 3$ it is $1, 2, 3$.` },
      { id: 'treating-the-values-as-equally-likely', name: `Treating the values as equally likely`, errorAt: 1,
        what: `The outcomes of the experiment are equally likely, and the values of the random variable are assumed to be equally likely as well. But several outcomes can share one value, and then the values carry different probabilities.`,
        wrong: [`$X$ is the sum of two fair dice.`, `It takes the $11$ values $2, 3, \\ldots, 12$, each given the same probability:
$$P(X = 7) = \\frac{1}{11}$$`],
        right: [`$X$ is the sum of two fair dice.`, `The equally likely outcomes are the $36$ ordered pairs of faces. Six of them give a sum of $7$: $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ and $(6, 1)$.`, `$$P(X = 7) = \\frac{6}{36} = \\frac{1}{6}$$`, `Only $(1, 1)$ gives a sum of $2$, so $P(X = 2) = \\frac{1}{36}$.`],
        why: `For a single die the value and the outcome are the same thing, so equally likely outcomes do give equally likely values. A sum merges several outcomes into one value, and that link breaks.`,
        check: `Count the outcomes behind each value. For the sum of two dice the counts are $1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1$, which add up to $36$; equal probabilities would need equal counts.` },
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
      typesTable,
      summaryTable,
      seoData: {
        title: "Random Variables: Mapping Outcomes to Numbers | Learn Math Class",
        description: "Learn random variables: mapping outcomes to numbers, discrete vs continuous types, probability statements, notation, examples, and connection to distributions and expectations.",
        keywords: keyWords.join(", "),
        url: "/probability/random-variables",
        name: "Random Variables"
      }
    }
  }
}

export default function RandomVariablesPage({ pitfallData,
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  typesTable,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // "From Outcomes to Numerical Values" concept introduction — template I (naming).
  const conceptIntro = {
    beats: [
      {
        id: 'already',
        lead: `You already turn outcomes into numbers without thinking about it.`,
        content: [
          `Random experiments produce outcomes, not numbers.  
A coin toss results in heads or tails, a dice roll produces faces, and an experiment
ends in one of many possible outcomes.`,
          `Many probability questions, however, are not about the outcomes themselves but about
numerical results derived from them.  
Counting successes, summing values, or recording measurements all require assigning
numbers to outcomes.`,
        ],
      },
      {
        id: 'places',
        kind: 'instance',
        lead: `The same move appears in coins, dice, games and measurements.`,
        content: [
          `In each case the experiment ends in an outcome, and a fixed rule reads a number off it.`,
          ciTable('placesTable'),
          `Take the coins in full. Every one of the eight outcomes of three tosses gets its count of heads.`,
          ciTable('headsTable'),
          <div key={'unit-u_outcomes_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_outcomes_0 }} />,
        ],
      },
      {
        id: 'shared',
        lead: `What they share is a rule that gives every outcome exactly one number.`,
        content: `Counting heads, adding the faces, paying out the winnings, reading the lifetime: each is a rule that takes any outcome and returns a single real number. The outcomes differ — sequences, pairs, events, times — and the rule always has the same shape. Several outcomes may get the same number (three outcomes have $2$ heads), but no outcome gets two.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [random variable](!/probability/definitions#random_variable) is a rule that assigns a real number to each outcome of a random experiment — a function from the sample space to the real numbers.`,
        footer: `Here $X$ = number of heads sends HHT to $2$ and TTT to $0$. The next section states the definition in full.`,
      },
      {
        id: 'kind',
        lead: `A random variable is a function — neither random nor a variable in the usual sense.`,
        content: `The rule itself is fixed: HHT always gives $2$. What is random is which outcome the experiment produces, and so which number comes out. The name is old; "random function of the outcome" would describe it better. A random variable performs exactly this role: it assigns a numerical value to each
possible outcome of a random experiment, making quantitative probability analysis
possible.`,
      },
      {
        id: 'caveat',
        lead: `What the name buys: one set of tools for coins, dice, games and bulbs alike.`,
        content: [
          `With the outcomes replaced by numbers, the same questions can be asked of every experiment.`,
          ciTable('usesTable'),
        ],
      },
      {
        id: 'exit',
        content: [
          `The rest of the page gives the formal definition, the types of random variables, how probabilities attach to them, why they matter, examples and notation.`,
          `The definition makes this assignment precise.`,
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
        id:'outcomes',
        title:sectionsContent.outcomes.title,
        link:'',
        content:[
            <ConceptIntro key={'outcomes-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'definition',
        title:sectionsContent.definition.title,
        link:'',
        content:[

          sectionsContent.definition.before,
          <div key={'definition'} style={{transform:'scale(0.8)'}}>
          <Image
                     src='/probability/random variables.png'
                      alt="Description"
                     width={1200}
                     height={700}
                     />
                     </div>,
          sectionsContent.definition.content,
                  <div key={'unit-headsMap'} dangerouslySetInnerHTML={{ __html: demoUnits.headsMap }} />,
          `The outcomes stay where they are; X only reads a number off each one.`,
        ]
    },
    {
        id:'types',
        title:sectionsContent.types.title,
        link:'',
        content:[
            sectionsContent.types.content,
            <DiagramFrame
              key={'feature-matrix-random-variables-types-random-variables-matrix'}
              id="random-variables-types-random-variables-matrix"
              title="Types of Random Variables"
              source="/probability/random-variables"
              related={false}
            >
              <FeatureMatrix data={fm_typesTable} />
            </DiagramFrame>,
                  <div key={'unit-u_types_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_types_1 }} />,
          `Probability statements about such variables are written next.`,
        ]
    },
    {
        id:'probability',
        title:sectionsContent.probability.title,
        link:'',
        content:[
            sectionsContent.probability.content,
                  <div key={'unit-u_probability_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_probability_2 }} />,
          `Why this numerical language matters is the next question.`,
          `@academic[punchline:Every condition on a random variable names a set of outcomes, and its probability is the probability of that set.]@`,
        ]
    },
    {
        id:'matter',
        title:sectionsContent.matter.title,
        link:'',
        content:[
            sectionsContent.matter.content,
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
            sheet={probRandomVarsNotationSheet}
            current={'/probability/random-variables'}
          />,
        ]
    },
    {
        id:'next',
        title:sectionsContent.next.title,
        link:'',
        content:[
          sectionsContent.next.content,
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:'',
        content:[
          sectionsContent.summary.content,
          <DiagramFrame
            key={'feature-matrix-random-variables-random-variables-at-matrix'}
            id="random-variables-random-variables-at-matrix"
            title="Random Variables at a Glance"
            source="/probability/random-variables"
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
            id="random-variable-pitfalls"
            title="Common pitfalls with random variables"
            source="/probability/random-variables"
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
        title:`Random Variables FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Random Variables</h1>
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