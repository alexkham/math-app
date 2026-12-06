
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
// import React from 'react'
// import '../../pages.css'
// import FormulaAccordionWrapper from '@/app/components/examples/FormulaAccordionWrapper'
// import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
// import Head from 'next/head'
// import { useRouter } from 'next/router'
// import CategoriesList from '@/app/components/page-components/lists/CategoriesList'
// import DefinitionGlossary from '@/app/components/examples/DefinitionsGlossary'

// export async function getStaticProps() {
//   const { default: logicTermsList } = await import('@/app/api/db/definitions/logic/logicDefinitions')
  
//   const keyWords = [
//     'logic terminology',
//     'logic terms',
//     'logic definitions',
//     'logic definition and examples',
//     'logic vocabulary'
//   ]

//   // Define the canonical URL
//   const baseUrl = 'https://www.learnmathclass.com'
//   const path = '/logic/definitions'
//   const canonicalUrl = `${baseUrl}${path}`
  
//   const lastModified = new Date().toISOString() // Update this when content changes
  
//   return {
//     props: {
//       logicTermsList,
//       keyWords,
//       canonicalUrl,
//       lastModified,
//     }
//   }
// }

// export default function LogicDefinitionsPage({ 
//   logicTermsList, 
//   keyWords, 
//   canonicalUrl,
//   lastModified 
// }) {
//   const router = useRouter()

//   // Redirect if URL has query parameters or trailing slash
//   React.useEffect(() => {
//     if (router.asPath !== '/logic/definitions') {
//       router.push('/logic/definitions')
//     }
//   }, [router])

//   const structuredData = {
//     "@context": "https://schema.org",
//     "@type": "WebPage",
//     "name": "Logic Terms and Definitions",
//     "description": "Comprehensive list of mathematicsl logic terms, definitions and examples for students and educators.",
//     "keywords": keyWords.join(", "),
//     "url": canonicalUrl,
//     "dateModified": lastModified,
//     "inLanguage": "en-US",
//     "mainEntity": {
//       "@type": "Article",
//       "name": "Logic Terms and Definitions",
//       "dateModified": lastModified,
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       }
//     }
//   }

//   const pageTitle = "Logic Terms and Definitions | Learn Math Class"
//   const pageDescription = "Complete guide to logic terminology, definitions, and examples. Perfect for students learning mathematical logic fundamentals and mathematical concepts."

//   return (
//     <>
//       <Head>
//         {/* Essential Meta Tags */}
//         <title>{pageTitle}</title>
//         <meta name="description" content={pageDescription} />
//         <meta name="keywords" content={keyWords.join(", ")} />
//         <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
//         {/* Canonical URL - Critical for SEO */}
//         <link rel="canonical" href={canonicalUrl} />
        
//         {/* Open Graph Tags */}
//         <meta property="og:title" content={pageTitle} />
//         <meta property="og:description" content={pageDescription} />
//         <meta property="og:type" content="article" />
//         <meta property="og:url" content={canonicalUrl} />
//         <meta property="og:site_name" content="Learn Math Class" />
//         <meta property="og:locale" content="en_US" />
//         <meta property="article:modified_time" content={lastModified} />
        
//         {/* Twitter Card Tags */}
//         <meta name="twitter:card" content="summary" />
//         <meta name="twitter:title" content={pageTitle} />
//         <meta name="twitter:description" content={pageDescription} />
        
//         {/* Additional Meta Tags */}
//         <meta name="robots" content="index, follow" />
//         <meta name="googlebot" content="index, follow" />
//         <meta name="revisit-after" content="7 days" />
        
//         {/* Structured Data */}
//         <script 
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
//         />
//       </Head>

//       {/* <GenericNavbar /> */}
//       <br />
//       <br />
//       <br />
//       <br />
//       <Breadcrumb />
//       <OperaSidebar
//         side='right'
//         topOffset='55px'
//         sidebarWidth='45px'
//         panelWidth='300px'
//         iconColor='white'
//         panelBackgroundColor='#f2f2f2'
//       />

//       <main>
//         <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
//           Logic Terms and Definitions
//         </h1>
//         <CategoriesList
//         data={logicTermsList}
//         baseUrl='/logic/definitions'/>
//         {/* <FormulaAccordionWrapper
//           groupByField={'category'}
//           data={logicTermsList}
//           type='Definition'
//         /> */}
//         <br />
//         <DefinitionGlossary
//   data={logicTermsList}
//   groupByField="category"
//   type="Definition"
// />

//         <br />
//         <br />
//         {/* <ScrollUpButton /> */}
//       </main>
//     </>
//   )
// }



import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import '../../pages.css'
import Head from 'next/head'
import CategoriesList from '@/app/components/page-components/lists/CategoriesList'
import DefinitionGlossary from '@/app/components/examples/DefinitionsGlossary'

export async function getStaticProps() {
  const { default: logicTermsList } = await import('@/app/api/db/definitions/logic/logicDefinitions')

  // Surfaced on the /logic hub via buildSectionData extraction.
  const hubMeta = {
    hubDescription: 'The Logic Terms and Definitions page presents key concepts and terminology organized in multiple categories including Logic Basics, Reasoning, Formal Logic, Proof Methods, Logical Principles, and Structures. It covers fundamental concepts like propositions and predicates, reasoning methods, formal systems, and proof techniques. Each term is clearly defined to help understand the building blocks of mathematical logic and logical reasoning.',
    svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="10" y="6" width="60" height="12" rx="4" fill="#185FA5"/><text x="40" y="15" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">Glossary</text><rect x="15" y="22" width="4" height="4" fill="#85B7EB"/><text x="22" y="26" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Proposition</text><line x1="22" y1="29" x2="64" y2="29" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="34" width="4" height="4" fill="#97C459"/><text x="22" y="38" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Tautology</text><line x1="22" y1="41" x2="64" y2="41" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="46" width="4" height="4" fill="#FAC775"/><text x="22" y="50" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Implication</text><line x1="22" y1="53" x2="64" y2="53" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="58" width="4" height="4" fill="#B5D4F4"/><text x="22" y="62" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Equivalence</text><line x1="22" y1="65" x2="64" y2="65" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/></svg>`,
  }

  const keyWords = [
    'logic definitions',
    'logic terms',
    'logic vocabulary',
    'logic glossary',
    'propositional logic definitions',
    'logical connectives definitions',
    'tautology contradiction contingency',
    'truth table terminology',
    'conjunction disjunction negation',
    'conditional biconditional logic',
    'CNF DNF normal forms',
    'logical equivalence definition',
    'mathematical logic terms',
    'propositional logic vocabulary'
  ]

  const introArticle = {
    heading: "About This Glossary",
    content: `This glossary organizes 28 propositional logic terms into two categories that cover the building blocks of logical reasoning and their meaning.

[Syntax](#category_syntax) defines the structural side of propositional logic across 11 entries: propositions (elementary and compound), well-formed formulas, literals, the five standard [logical connectives](!/math-symbols/math-logic) (negation, conjunction, disjunction, and their roles in building expressions), and the two canonical normal forms -- Disjunctive Normal Form (DNF) and Conjunctive Normal Form (CNF). These terms describe how valid logical expressions are constructed from symbols.

[Semantics](#category_semantics) addresses meaning and truth across 17 entries: the conditional and biconditional connectives, the anatomy of implications (antecedent, consequent, converse, contrapositive, inverse), logical equivalence, the three truth-value classifications (tautology, contradiction, contingency), satisfiability, truth tables, assignments, absorption, and the foundational laws of excluded middle and non-contradiction. These terms describe how logical expressions are evaluated and what their truth values reveal.

Each definition includes an intuitive explanation, formal properties, worked examples, and links to detailed lesson pages. Use the search bar or category filters above to navigate.`
  }


  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Logic Terms and Definitions",
      "description": "Complete glossary of propositional logic terms with definitions and examples. Covers syntax, semantics, connectives, truth tables, and normal forms.",
      "url": "https://www.learnmathclass.com/logic/definitions",
      "inLanguage": "en-US",
      "learningResourceType": "Reference",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Propositional Logic Terminology"
      },
      "teaches": [
        "Propositions, well-formed formulas, and logical syntax",
        "Logical connectives: negation, conjunction, disjunction, conditional, biconditional",
        "Truth value classifications: tautology, contradiction, contingency",
        "Normal forms: CNF and DNF",
        "Implication structure: antecedent, consequent, converse, contrapositive",
        "Foundational laws: excluded middle and non-contradiction"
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
          "name": "Logic",
          "item": "https://www.learnmathclass.com/logic"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Logic Terms and Definitions",
          "item": "https://www.learnmathclass.com/logic/definitions"
        }
      ]
    }
  }

  return {
    props: {
      logicTermsList,
      schemas,
      introArticle,
      seoData: {
        title: "Logic Definitions & Terms | Learn Math Class",
        description: "Complete glossary of propositional logic terms with definitions and examples. Covers syntax, semantics, connectives, truth tables, and normal forms.",
        keywords: keyWords.join(", "),
        url: "/logic/definitions",
        name: "Logic Terms and Definitions"
      }
    }
  }
}

export default function LogicDefinitionsPage({
  logicTermsList,
  schemas,
  introArticle,
  seoData
}) {

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
        />
      </Head>

      {/* <GenericNavbar /> */}
      <br />
      <br />
      <br />
      <br />
      <Breadcrumb />
      <OperaSidebar
        side='right'
        topOffset='55px'
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />

      <main>
        <h1 className='title' style={{marginTop:'0px', marginBottom:'10px'}}>
          Logic Terms and Definitions
        </h1>
        <CategoriesList
          data={logicTermsList}
          baseUrl='/logic/definitions'
          introArticle={introArticle}
        />
        <br />
        <DefinitionGlossary
          data={logicTermsList}
          groupByField="category"
          type="Definition"
        />
        <br />
        <br />
      </main>
    </>
  )
}