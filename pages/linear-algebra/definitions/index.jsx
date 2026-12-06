

import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import React from 'react'
import '../../pages.css'
import FormulaAccordionWrapper from '@/app/components/examples/FormulaAccordionWrapper'
import Head from 'next/head'
import { useRouter } from 'next/router'
import CategoriesList from '@/app/components/page-components/lists/CategoriesList'
import DefinitionGlossary from '@/app/components/examples/DefinitionsGlossary'

export async function getStaticProps() {
  const { default: linearAlgebraTermsList } = await import('@/app/api/db/definitions/linear-algebra/linearAlgebraDefinitions')

  // Surfaced on the /linear-algebra hub via buildSectionData extraction.
  const hubMeta = {
    name: 'Linear Algebra Terms and Definitions',
    hubDescription: 'Discover essential linear algebra definitions that form the mathematical foundation for understanding vectors, matrices, and their relationships. This guide breaks down key terms from basic vector concepts like magnitude and direction to advanced matrix classifications and properties. Each definition includes precise mathematical notation, clear explanations, and visual examples to help grasp the concept. Whether you’re learning about vector spaces, exploring matrix types like triangular and symmetric matrices, or studying transformations, this organized reference makes complex linear algebra terminology accessible. The page serves as both a learning tool and a quick reference for students and practitioners, featuring interactive mathematical notation and practical examples throughout.',
    svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="10" y="6" width="60" height="12" rx="4" fill="#185FA5"/><text x="40" y="15" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">Glossary</text><rect x="15" y="22" width="4" height="4" fill="#85B7EB"/><text x="22" y="26" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Vector</text><line x1="22" y1="29" x2="64" y2="29" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="34" width="4" height="4" fill="#97C459"/><text x="22" y="38" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Matrix</text><line x1="22" y1="41" x2="64" y2="41" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="46" width="4" height="4" fill="#FAC775"/><text x="22" y="50" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Eigenvalue</text><line x1="22" y1="53" x2="64" y2="53" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="58" width="4" height="4" fill="#B5D4F4"/><text x="22" y="62" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Basis</text><line x1="22" y1="65" x2="64" y2="65" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/></svg>`,
  }

  const keyWords = [
    'linear algebra terminology',
    'linear algebra terms',
    'linear algebra definitions',
    'linear algebra definition and examples',
    'linear algebra vocabulary'
  ];

  const definitionsCategoryExplanations = {
    "Vector Operations": "Core vector arithmetic and geometric operations including addition, multiplication, dot/cross products that form the foundation for manipulating vectors.",
 
    "Vectors Basic Terms": "Fundamental concepts that define vectors and their components, including basic properties and representations in space.",
 
    "Vectors": "Primary vector concepts covering structure, magnitude, direction and fundamental types like unit and zero vectors.",
 
    "Vectors Orthogonality": "Concepts related to perpendicular vectors and methods to create orthogonal/orthonormal vector sets.",
 
    "Vectors Geometric Interpretations": "Geometric meaning and visualization of vectors through angles, directions, and spatial relationships.",
 
    "Vectors Transformations": "Operations that change vectors while preserving certain properties, including linear transformations and their matrix representations.",
 
    "Vectors Applications": "Practical uses of vectors in describing physical quantities, gradients, and positions.",
 
    "Matrix Operations": "Basic arithmetic operations with matrices including addition, multiplication, and scalar operations.",
 
    "Matrix Properties": "Key characteristics of matrices like determinant, rank, trace, and eigenvalues that describe their behavior.",
 
    "Matrix Transformations": "Operations that convert matrices into special forms or decompose them into simpler components.",
 
    "Matrix Applications": "Practical uses of matrices in solving systems and representing data.",
 
    "Special Matrices": "Matrices with unique properties like diagonal, triangular, orthogonal forms that have specific applications.",
 
    "Matrices Basic Terms": "Essential concepts defining matrices, their structure, and basic classifications."
 }

  // Define the canonical URL
  const baseUrl = 'https://www.learnmathclass.com'
  const path = '/linear-algebra/definitions'
  const canonicalUrl = `${baseUrl}${path}`
  
  const lastModified = new Date().toISOString() // Update this when content changes
  
  return {
    props: {
      linearAlgebraTermsList,
      keyWords,
      canonicalUrl,
      lastModified,
      definitionsCategoryExplanations
    }
  }
}

export default function LinearAlgebraDefinitionsPage({ 
  linearAlgebraTermsList, 
  keyWords, 
  canonicalUrl,
  lastModified ,
  definitionsCategoryExplanations
}) {
  const router = useRouter()

  // Redirect if URL has query parameters or trailing slash
  React.useEffect(() => {
    if (router.asPath !== '/linear-algebra/definitions') {
      router.push('/linear-algebra/definitions')
    }
  }, [router])

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Linear Algebra Terms and Definitions",
    "description": "Comprehensive list of linear algebra terms, definitions and examples for students and educators.",
    "keywords": keyWords.join(", "),
    "url": canonicalUrl,
    "dateModified": lastModified,
    "inLanguage": "en-US",
    "mainEntity": {
      "@type": "Article",
      "name": "Linear Algebra Terms and Definitions",
      "dateModified": lastModified,
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      }
    }
  }

  const pageTitle = "Linear Algebra Terms and Definitions | Learn Math Class"
  const pageDescription = "Complete guide to linear algebra terminology, definitions, and examples. Perfect for students learning algebra fundamentals and mathematical concepts."

  return (
    <>
      <Head>
        {/* Essential Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={keyWords.join(", ")} />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Canonical URL - Critical for SEO */}
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta property="og:locale" content="en_US" />
        <meta property="article:modified_time" content={lastModified} />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        
        {/* Additional Meta Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Structured Data */}
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
        topOffset='65px'
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />

      <main>
        <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
         Linear Algebra Terms and Definitions
        </h1>
        <CategoriesList data={linearAlgebraTermsList}
        baseUrl='/linear-algebra/definitions'
        categoryExplanations={definitionsCategoryExplanations}/>
        {/* <FormulaAccordionWrapper
          groupByField={'category'}
          data={linearAlgebraTermsList}
          type='Definition'
        /> */}
        <br />
        <DefinitionGlossary
  data={linearAlgebraTermsList}
  groupByField="category"
  type="Definition"
/>

        <br />
        <br />
        {/* <ScrollUpButton /> */}
      </main>
    </>
  )
}