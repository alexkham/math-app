// pages/probability/random-variables/methods/index.jsx
// Methods-tier sub-hub (new route, no page existed here before).
// Data: app/components/calculation-methods/data/probability/random-variables.methods.js

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import CalculationsExplorer from '@/app/components/calculation-methods/CalculationsExplorer'
import { prepareHubData } from '@/app/components/methods/resolveMethodRefs'
import { CLEAN } from '@/app/components/calculation-methods/cleanTheme'
import { processContent } from '@/app/utils/contentProcessor'
import randomVariablesMethods from '@/app/components/calculation-methods/data/probability/random-variables.methods'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Step-by-step methods for random variables: computing expected value, variance and covariance, building a CDF from a PMF or PDF, finding the median and mode, using indicators, applying Markov's and Chebyshev's bounds and the Central Limit Theorem. Each method has its own page with the steps, worked examples and the common mistakes to avoid.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="6" fill="#185FA5"/><text x="14" y="17" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">1</text><rect x="24" y="8" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="16" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">write the PMF</text><line x1="14" y1="20" x2="14" y2="28" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="34" r="6" fill="#185FA5"/><text x="14" y="37" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">2</text><rect x="24" y="28" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="36" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">compute E[X]</text><line x1="14" y1="40" x2="14" y2="48" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="54" r="6" fill="#185FA5"/><text x="14" y="57" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">3</text><rect x="24" y="48" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="56" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">then Var(X)</text><path d="M58 70 l4 4 l9 -9" fill="none" stroke="#27500A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="6" y="75" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="start">step by step</text></svg>`,
}

const SITE = 'https://www.learnmathclass.com'

// Hub is released separately from its leaves; flip to true once it meets the release criteria.
const HUB_INDEXED = true

export async function getStaticProps() {
  const url = randomVariablesMethods.hubPath

  const seoData = {
    title: "Random Variable Methods: Expected Value, Variance, CDF, CLT | Learn Math Class",
    description:
      "Random-variable methods: expected value, variance, covariance, CDFs from a PMF or PDF, median and mode, indicators, Markov and Chebyshev bounds, and the CLT.",
    keywords: ["how to find expected value","how to find variance","covariance and correlation","cdf from pdf","chebyshev inequality","central limit theorem"].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Random Variable Methods',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Methods collection',
      about: { '@type': 'Thing', name: 'Random variables' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Probability', item: `${SITE}/probability` },
        { '@type': 'ListItem', position: 3, name: 'Random variables', item: `${SITE}/probability/random-variables` },
        { '@type': 'ListItem', position: 4, name: 'Methods', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { seoData, schemas } }
}

const intro =
  "Every computation with a random variable on one page, from expected value and variance to CDFs, indicator variables, tail bounds and the central limit theorem. Each method links to the rules it uses and to the [random variables lesson](!/probability/random-variables)."

export default function RandomVariableMethodsHub(props) {
  const { seoData, schemas } = props
  const hubData = prepareHubData(randomVariablesMethods)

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
          Random Variable Methods: Expected Value, Variance, CDFs and Bounds
        </h1>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, maxWidth: '820px', margin: '0 0 22px' }}>{processContent(intro)}</p>
        <CalculationsExplorer data={hubData} />
      </div>
    </>
  )
}
