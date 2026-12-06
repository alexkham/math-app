
import React from 'react'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import FormulaAccordionWrapper from '@/app/components/examples/FormulaAccordionWrapper'
import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import FormulasTOC from '@/app/components/examples/FormulaTOC'
import Head from 'next/head'
import '../../pages.css'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Every set theory formula in one place: union, intersection, complement and difference identities, De Morgan's laws, the distributive and absorption laws, inclusion-exclusion and cardinality formulas. Each one is explained in words and grouped by topic for fast lookup.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">|A&#8746;B| = |A|+|B|&#8722;|A&#8745;B|</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(A&#8746;B)&#7580; = A&#7580;&#8745;B&#7580;</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">|P(A)| = 2&#8319;</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">A &#8722; B = A &#8745; B&#7580;</text></svg>`,
}

export async function getStaticProps() {
  const { default: setTheoryFormulasList } = await import('@/app/api/db/formulas/set-theory/setTheoryFormulas')

  const keyWords = [
    'set theory formulas',
    'set operation laws',
    'De Morgan laws sets',
    'commutative law sets',
    'associative law sets',
    'distributive law sets',
    'complement laws set theory',
    'idempotent law sets',
    'absorption law sets',
    'identity law sets',
    'inclusion-exclusion principle',
    'cardinality of power set',
    'set difference formula',
    'symmetric difference formula',
    'set theory reference sheet'
  ]

  const seoData = {
    title: "Set Theory Formulas & Examples | Learn Math Class",
    description: "Complete set theory formulas with examples. Covers De Morgan's laws, inclusion-exclusion, complement laws, cardinality, distributive and absorption laws.",
    keywords: keyWords.join(", "),
    url: "/set-theory/formulas",
    name: "Set Theory Formulas and Examples"
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Set Theory Formulas and Examples",
      "description": "Complete set theory formulas with examples. Covers De Morgan's laws, inclusion-exclusion, complement laws, cardinality, distributive and absorption laws.",
      "url": "https://www.learnmathclass.com/set-theory/formulas",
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
        "name": "Set Theory"
      },
      "teaches": [
        "Commutative, associative, and distributive laws for sets",
        "Identity, domination, and idempotent laws",
        "Complement laws and the double complement",
        "De Morgan's laws for union and intersection",
        "Inclusion-exclusion principle and cardinality formulas",
        "Set difference, symmetric difference, and set equality"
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
          "name": "Set Theory",
          "item": "https://www.learnmathclass.com/set-theory"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Set Theory Formulas and Examples",
          "item": "https://www.learnmathclass.com/set-theory/formulas"
        }
      ]
    },
  }

  return {
    props: {
      setTheoryFormulasList,
      schemas,
      seoData,
    }
  }
}

export default function SetTheoryFormulasPage({
  setTheoryFormulasList,
  schemas,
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
      {/* <GenericNavbar/> */}
      <br/>
      <br/>
      <br/>
      <br/>
      <OperaSidebar
        side='right'
        topOffset='65px'
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb/>
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Set Theory Formulas</h1>
      {/* <div style={{transform:'scale(0.8)'}}> */}
      <FormulasTOC data={setTheoryFormulasList}/>
      {/* </div> */}
      {/* <div style={{transform:'scale(0.95)'}}>
      <FormulaAccordionWrapper data={setTheoryFormulasList} groupByField={['category']}/>
      </div> */}
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      {/* <ScrollUpButton/> */}
    </>
  )
}