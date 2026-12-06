
// import React from 'react'
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import FormulaAccordionWrapper from '@/app/components/examples/FormulaAccordionWrapper'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import FormulasTOC from '@/app/components/examples/FormulaTOC'
// import Head from 'next/head'
// import { useRouter } from 'next/router'
// import '../../../pages/pages.css'

// export async function getStaticProps() {
//   const { default: functionsFormulasList } = await import('@/app/api/db/formulas/functions/functionsFormulas')
  
//   const keyWords = [
//     'functions formulas',
//     'functions examples',
//     'functions',
//     'functions equation',
//     'functions rules'
//   ]

//   // Define the canonical URL
//   const baseUrl = 'https://www.learnmathclass.com'
//   const path = '/functions/formulas'
//   const canonicalUrl = `${baseUrl}${path}`
  
//   const lastModified = new Date().toISOString() // Update this when content changes
  
//   return {
//     props: {
//       functionsFormulasList,
//       keyWords,
//       canonicalUrl,
//       lastModified,
//     }
//   }
// }

// export default function AlgebraFormulasPage({ 
//   functionsFormulasList, 
//   keyWords, 
//   canonicalUrl,
//   lastModified 
// }) {
//   const router = useRouter()

//   // Redirect if URL has query parameters or trailing slash
//   React.useEffect(() => {
//     if (router.asPath !== '/functions/formulas') {
//       router.push('/functions/formulas')
//     }
//   }, [router])

//   const structuredData = {
//     "@context": "https://schema.org",
//     "@type": "WebPage",
//     "name": "Algebra Formulas and Examples",
//     "description": "Comprehensive collection of functions formulas with examples and explanations. Essential reference for students and educators.",
//     "keywords": keyWords.join(", "),
//     "url": canonicalUrl,
//     "dateModified": lastModified,
//     "inLanguage": "en-US",
//     "mainEntity": {
//       "@type": "Article",
//       "name": "Algebra Formulas",
//       "dateModified": lastModified,
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       }
//     }
//   }

//   const pageTitle = "Algebra Formulas and Examples | Learn Math Class"
//   const pageDescription = "Complete collection of functions formulas with step-by-step examples and explanations. Perfect for students and teachers learning algebraic concepts."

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
//       {/* <GenericNavbar/> */}
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <OperaSidebar
//         side='right'
//         // topOffset='55px'
//         sidebarWidth='45px'
//         panelWidth='300px'
//         iconColor='white'
//         panelBackgroundColor='#f2f2f2'
//       />
//       <Breadcrumb/>
//       <main>
//         <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
//           Algebra Formulas
//         </h1>
//         <FormulasTOC data={functionsFormulasList} />
//         {/* <div style={{transform:'scale(0.95)'}}>
//           <FormulaAccordionWrapper 
//             data={functionsFormulasList}
//             groupByField={['category']}
//           />
//         </div> */}
//         <br/>
//          {/* <ScrollUpButton/> */} 
//       </main>
//     </>
//   );
// }


import functionsFormulasList from '@/app/api/db/formulas/functions/functionsFormulas'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import FormulasTOC from '@/app/components/examples/FormulaTOC'
import Head from 'next/head'
import '../../../pages/pages.css'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">(f &#8728; g)(x) = f(g(x))</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">f(f&#8315;&#185;(x)) = x</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">g(x) = a&#183;f(x &#8722; h) + k</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">f(&#8722;x) = f(x)</text></svg>`,
}

export async function getStaticProps() {

  const keyWords = [
    'functions formulas',
    'function arithmetic',
    'function composition',
    'inverse functions',
    'function transformations',
    'linear function forms',
    'quadratic function forms',
    'slope intercept form',
    'vertex form quadratic',
    'even and odd functions',
    'asymptotes rational functions',
    'average rate of change',
    'difference quotient',
    'functions reference'
  ]

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Functions Formulas Reference",
      "description": "Reference of 38 functions formulas in 9 categories: arithmetic, composition, inverses, symmetry, transformations, linear and quadratic forms, asymptotes.",
      "url": "https://www.learnmathclass.com/functions/formulas",
      "inLanguage": "en-US",
      "learningResourceType": "Reference",
      "educationalLevel": "High School, College",
      "educationalUse": "Reference",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Functions"
      },
      "teaches": [
        "Function arithmetic and combined-function domain rules",
        "Function composition, associativity, and the inverse of a composition",
        "Inverse functions and verification through composition",
        "Symmetry tests for even and odd functions",
        "Vertical and horizontal translations, reflections, and dilations",
        "Linear and quadratic function forms with conversion between them"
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
          "name": "Functions",
          "item": "https://www.learnmathclass.com/functions"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Functions Formulas Reference",
          "item": "https://www.learnmathclass.com/functions/formulas"
        }
      ]
    },
  }

  return {
    props: {
      functionsFormulasList,
      schemas,
      seoData: {
        title: "Functions Formulas: Operations & Forms | Learn Math Class",
        description: "Reference of 38 functions formulas in 9 categories: arithmetic, composition, inverses, symmetry, transformations, linear and quadratic forms, asymptotes.",
        hubDescription: `This reference collects 38 function formulas organized into 9 categories - the standard toolkit for working with functions across precalculus and into calculus.

[Function Arithmetic](!/functions/formulas#category_function_arithmetic) covers pointwise sum, difference, product, and quotient along with the domain rules for combined and quotient functions. [Composition](!/functions/formulas#category_composition) covers chaining functions, the domain of a composite, associativity, and the inverse of a composition. [Inverse Functions](!/functions/formulas#category_inverse_functions) covers the defining input-output swap, the verification by composition, the inverse of an inverse, and the domain-range exchange. [Symmetry](!/functions/formulas#category_symmetry) gives the algebraic tests for even and odd functions. [Transformations](!/functions/formulas#category_transformations) collects the master form together with vertical and horizontal translations, reflections, and dilations. [Linear Function Forms](!/functions/formulas#category_linear_function_forms) and [Quadratic Function Forms](!/functions/formulas#category_quadratic_function_forms) provide the multiple equivalent representations of these two function families, with the slope formula and perpendicular-slope condition. [Asymptotes](!/functions/formulas#category_asymptotes) covers vertical and horizontal asymptotes of rational functions. [Rates of Change](!/functions/formulas#category_rates_of_change) closes the set with the average rate of change and the difference quotient - the bridge to derivatives.

Each entry shows the formula in LaTeX, an explanation of what the formula captures, and where applicable a derivation, conditions for validity, common variants, and links to related formulas and definitions.`,
        keywords: keyWords.join(", "),
        url: "/functions/formulas",
        name: "Functions Formulas Reference"
      }
    }
  }
}

export default function FunctionsFormulasPage({ functionsFormulasList, schemas, seoData }) {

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
      <br />
      <br />
      <br />
      <br />
      <OperaSidebar
        side='right'
        // topOffset='55px'
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb />
      <main>
        <h1 className='title' style={{ marginTop: '0px', marginBottom: '10px' }}>
          Functions Formulas
        </h1>
        <FormulasTOC data={functionsFormulasList} />
        {/* <div style={{transform:'scale(0.95)'}}>
          <FormulaAccordionWrapper 
            data={functionsFormulasList}
            groupByField={['category']}
          />
        </div> */}
        <br />
        {/* <ScrollUpButton/> */}
      </main>
    </>
  );
}