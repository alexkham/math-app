// pages/calculus/integrals/techniques/index.jsx
// Methods-tier sub-hub for integrals (overwrites the former long-form page;
// the old version is kept in line1-backups/methods-2026-11-08/).
// Data: app/components/calculation-methods/data/calculus/integrals.methods.js

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import CalculationsExplorer from '@/app/components/calculation-methods/CalculationsExplorer'
import { prepareHubData } from '@/app/components/methods/resolveMethodRefs'
import { CLEAN } from '@/app/components/calculation-methods/cleanTheme'
import { processContent } from '@/app/utils/contentProcessor'
import integralsMethods from '@/app/components/calculation-methods/data/calculus/integrals.methods'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Step-by-step how-to pages for every integration task: single-rule antiderivatives, substitution, integration by parts, trigonometric integrals and substitutions, partial fractions, areas and volumes, a guide to choosing the right technique, and applied word problems. Each method has its own page with the steps, worked examples and the common mistakes to avoid.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="6" fill="#185FA5"/><text x="14" y="17" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">1</text><rect x="24" y="8" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="16" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">spot the form</text><line x1="14" y1="20" x2="14" y2="28" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="34" r="6" fill="#185FA5"/><text x="14" y="37" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">2</text><rect x="24" y="28" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="36" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">u-sub, by parts…</text><line x1="14" y1="40" x2="14" y2="48" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="54" r="6" fill="#185FA5"/><text x="14" y="57" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">3</text><rect x="24" y="48" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="56" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">add + C</text><path d="M58 70 l4 4 l9 -9" fill="none" stroke="#27500A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="6" y="75" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="start">step by step</text></svg>`,
}

const SITE = 'https://www.learnmathclass.com'

// Hub is released separately from its leaves; flip to true once it meets the release criteria.
const HUB_INDEXED = true

export async function getStaticProps() {
  const url = integralsMethods.hubPath

  const seoData = {
    title: 'Integration Techniques: How to Integrate Any Function | Learn Math Class',
    description:
      'Every integration task in one place: single-rule antiderivatives, multi-step techniques (substitution, parts, trig, partial fractions), areas, volumes, how to choose a technique, and word problems.',
    keywords: [
      'integration techniques',
      'how to integrate',
      'u-substitution',
      'integration by parts',
      'trigonometric substitution',
      'partial fractions',
      'improper integrals',
      'which integration technique to use',
    ].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Integration Techniques',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Methods collection',
      about: { '@type': 'Thing', name: 'Integrals' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Calculus', item: `${SITE}/calculus` },
        { '@type': 'ListItem', position: 3, name: 'Integrals', item: `${SITE}/calculus/integrals` },
        { '@type': 'ListItem', position: 4, name: 'Techniques', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { seoData, schemas } }
}

const intro =
  'Every integration task on one page, from single-rule antiderivatives to multi-step techniques, areas and volumes. Pick the task that matches your problem; each one links to the rules it uses and to the [lesson](!/calculus/integrals) where they are explained.'

export default function IntegrationTechniquesHub(props) {
  const { seoData, schemas } = props
  const hubData = prepareHubData(integralsMethods)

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
          Integration Techniques: How to Integrate Any Function
        </h1>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, maxWidth: '820px', margin: '0 0 22px' }}>{processContent(intro)}</p>
        <CalculationsExplorer data={hubData} />
      </div>
    </>
  )
}
