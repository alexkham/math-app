

import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import '../../pages.css'
import Head from 'next/head'
import CategoriesList from '@/app/components/page-components/lists/CategoriesList'
import DefinitionGlossary from '@/app/components/examples/DefinitionsGlossary'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="10" y="6" width="60" height="12" rx="4" fill="#185FA5"/><text x="40" y="15" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">Glossary</text><rect x="15" y="22" width="4" height="4" fill="#85B7EB"/><text x="22" y="26" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Radian</text><line x1="22" y1="29" x2="64" y2="29" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="34" width="4" height="4" fill="#97C459"/><text x="22" y="38" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Sine</text><line x1="22" y1="41" x2="64" y2="41" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="46" width="4" height="4" fill="#FAC775"/><text x="22" y="50" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Unit circle</text><line x1="22" y1="53" x2="64" y2="53" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><rect x="15" y="58" width="4" height="4" fill="#B5D4F4"/><text x="22" y="62" font-family="Georgia,serif" font-size="6" fill="#042C53" text-anchor="start" font-weight="700">Period</text><line x1="22" y1="65" x2="64" y2="65" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/></svg>`,
}

export async function getStaticProps() {
  const { default: trigonometryTermsList } = await import('@/app/api/db/definitions/trigonometry/trigonometryDefinitions')
  
  const keyWords = [
    'trigonometry definitions',
    'trigonometry terms',
    'trigonometry vocabulary',
    'trigonometry glossary',
    'trig terms and definitions',
    'trigonometric functions definitions',
    'sine cosine tangent definitions',
    'unit circle terminology',
    'radian degree definition',
    'trigonometry reference angle',
    'amplitude period phase shift',
    'right triangle trigonometry terms',
    'trig function properties',
    'trigonometry concepts explained'
  ]

  const introArticle = {
    heading: "About This Glossary",
    content: `This glossary organizes 33 essential trigonometry terms into four categories, each building on the previous to form a complete foundation for the subject.

[Angles & Measurement](#category_angles_&_measurement) forms the largest group, covering angle types, degree and radian measurement systems, arc length and sector area formulas, the unit circle, and key angle relationships including coterminal, reference, complementary, and supplementary angles. These terms establish the measurement framework that all trigonometric work depends on.

[Functions](#category_functions) defines the six trigonometric functions -- sine, cosine, tangent, and their reciprocals -- along with trigonometric ratios, periodicity, and inverse trigonometric functions. Each entry includes domain, range, and key properties.

[Right Triangle](#category_right_triangle) covers the three sides of a right triangle -- hypotenuse, opposite, and adjacent -- whose ratios define the trigonometric functions geometrically. Understanding which side is which relative to a chosen angle is essential for applying SOH-CAH-TOA correctly.

[Graphs](#category_graphs) addresses the parameters that describe sinusoidal curves: amplitude, period, phase shift, and frequency. These terms are critical for analyzing transformations of trigonometric graphs and modeling periodic phenomena.

Each definition includes an intuitive explanation, key properties, worked examples where applicable, and links to the detailed lesson page where the concept is developed further. Use the search bar to filter terms or the category pills above to jump to a specific section.`
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Trigonometry Terms and Definitions",
      "description": "Complete glossary of trigonometry terms with definitions and examples. Covers angles, trig functions, right triangles, unit circle, and graph properties.",
      "url": "https://www.learnmathclass.com/trigonometry/definitions",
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
        "name": "Trigonometry Terminology"
      },
      "teaches": [
        "Angle measurement in degrees and radians",
        "Six trigonometric functions and their properties",
        "Right triangle side naming and trigonometric ratios",
        "Unit circle coordinates and standard position",
        "Graph parameters: amplitude, period, phase shift, frequency",
        "Reference angles, coterminal angles, and angle relationships"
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
          "name": "Trigonometry",
          "item": "https://www.learnmathclass.com/trigonometry"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Trigonometry Terms and Definitions",
          "item": "https://www.learnmathclass.com/trigonometry/definitions"
        }
      ]
    },
  }

  return {
    props: {
      trigonometryTermsList,
      schemas,
      introArticle,
      seoData: {
        title: "Trigonometry Definitions & Terms | Learn Math Class",
        description: "Complete glossary of trigonometry terms with definitions and examples. Covers angles, trig functions, right triangles, unit circle, and graph properties.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/definitions",
        name: "Trigonometry Terms and Definitions",
        // Surfaced on the /trigonometry hub via buildSectionData extraction.
        hubDescription: `The Trigonometry Terms and Definitions page offers a comprehensive glossary of key concepts in trigonometry, organized by categories such as Angles, Triangles, Trigonometric Functions, Identities, Graphs, and Equations. From foundational terms like sine and cosine to advanced concepts like amplitude modulation and inverse identities, each entry is clearly defined to support a deeper understanding of trigonometric principles and their mathematical applications.`
      }
    }
  }
}

export default function TrigonometryDefinitionsPage({ 
  trigonometryTermsList, 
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
        sidebarWidth='45px'
        panelWidth='300px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />

      <main>
        <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
          Trigonometry Terms and Definitions
        </h1>
        <CategoriesList
          data={trigonometryTermsList}
          baseUrl='/trigonometry/definitions'
          introArticle={introArticle}
        />
        <br />
        <DefinitionGlossary
          data={trigonometryTermsList}
          groupByField="category"
          type="Definition"
        />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </main>
    </>
  )
}