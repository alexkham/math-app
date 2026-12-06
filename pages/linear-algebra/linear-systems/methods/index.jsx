// pages/linear-algebra/linear-systems/methods/index.jsx
// Methods-tier sub-hub (new route, no page existed here before).
// Data: app/components/calculation-methods/data/linear-algebra/linear-systems.methods.js

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import CalculationsExplorer from '@/app/components/calculation-methods/CalculationsExplorer'
import { prepareHubData } from '@/app/components/methods/resolveMethodRefs'
import { CLEAN } from '@/app/components/calculation-methods/cleanTheme'
import { processContent } from '@/app/utils/contentProcessor'
import linearSystemsMethods from '@/app/components/calculation-methods/data/linear-algebra/linear-systems.methods'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Step-by-step how-to pages for linear systems: Gaussian and Gauss-Jordan elimination, echelon forms, back substitution, deciding solvability, solving homogeneous systems, and solving with Cramer's rule or the inverse matrix. Each method has its own page with the steps, worked examples and the common mistakes to avoid.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="6" fill="#185FA5"/><text x="14" y="17" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">1</text><rect x="24" y="8" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="16" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">augmented matrix</text><line x1="14" y1="20" x2="14" y2="28" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="34" r="6" fill="#185FA5"/><text x="14" y="37" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">2</text><rect x="24" y="28" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="36" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">eliminate</text><line x1="14" y1="40" x2="14" y2="48" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="54" r="6" fill="#185FA5"/><text x="14" y="57" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">3</text><rect x="24" y="48" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="56" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">back substitute</text><path d="M58 70 l4 4 l9 -9" fill="none" stroke="#27500A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="6" y="75" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="start">step by step</text></svg>`,
}

const SITE = 'https://www.learnmathclass.com'

// Hub is released separately from its leaves; flip to true once it meets the release criteria.
const HUB_INDEXED = true

export async function getStaticProps() {
  const url = linearSystemsMethods.hubPath

  const seoData = {
    title: "Linear System Methods: Gaussian Elimination, RREF, Cramer and More | Learn Math Class",
    description:
      "Every method for linear systems in one place: Gaussian and Gauss-Jordan elimination, echelon forms, back substitution, solvability, homogeneous systems, Cramer and inverses.",
    keywords: ["how to solve linear systems","gaussian elimination steps","reduced row echelon form","cramers rule","parametric solution","systems word problems"].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Linear System Methods',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Methods collection',
      about: { '@type': 'Thing', name: 'Linear systems' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Linear algebra', item: `${SITE}/linear-algebra` },
        { '@type': 'ListItem', position: 3, name: 'Linear systems', item: `${SITE}/linear-algebra/linear-systems` },
        { '@type': 'ListItem', position: 4, name: 'Methods', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { seoData, schemas } }
}

const intro =
  "Every way to solve a system of linear equations on one page, from a single row operation to elimination, echelon forms, Cramer's rule and word problems. Each method links to the [linear systems lesson](!/linear-algebra/linear-systems)."

export default function LinearSystemsMethodsHub(props) {
  const { seoData, schemas } = props
  const hubData = prepareHubData(linearSystemsMethods)

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={`${SITE}${seoData.url}`} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:url" content={`${SITE}${seoData.url}`} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="robots" content={seoData.robots} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      </Head>
      <br />
      <br />
      <br />
      <br />
      <OperaSidebar side="right" sidebarWidth="45px" panelWidth="200px" iconColor="white" panelBackgroundColor="#f2f2f2" />
      <Breadcrumb />
      <br />
      <div style={{ maxWidth: CLEAN.maxWidth, margin: '0 auto', padding: `0 ${CLEAN.gutter} 80px`, color: CLEAN.text }}>
        <h1 style={{ color: CLEAN.title, fontSize: '32px', lineHeight: 1.2, margin: '0 0 10px' }}>
          Linear System Methods: How to Solve Ax = b
        </h1>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, maxWidth: '820px', margin: '0 0 22px' }}>{processContent(intro)}</p>
        <CalculationsExplorer data={hubData} />
      </div>
    </>
  )
}
