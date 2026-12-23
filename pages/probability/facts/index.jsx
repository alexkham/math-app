// /probability/facts — facts page of the section. Same layout as /linear-algebra/facts.
// Data: app/api/db/facts/probability.facts.js

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import FactsHub from '@/app/components/page-components/facts/FactsHub'
import { processContent } from '@/app/utils/contentProcessor'

const hubMeta = {
  hubDescription: "Short probability facts that look surprising at first and follow from the basic definitions, such as why a single value can carry positive probability only for a discrete variable or why two different experiments can have the same distribution. Each fact comes with the reason behind it and a link to the lesson where it belongs.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="60" height="44" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><rect x="10" y="10" width="60" height="10" rx="4" fill="#FAC775"/><text x="40" y="18" font-family="Georgia,serif" font-size="5.6" fill="#854F0B" text-anchor="middle" font-weight="700">FACT</text><text x="40" y="34" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">every value</text><text x="40" y="46" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">can be a mode</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">short surprising facts</text></svg>`,
}

const SITE = 'https://www.learnmathclass.com'

const FACT_COMPONENTS = {}

const HUB_INDEXED = false

export async function getStaticProps() {
  const { default: factsData } = await import('@/app/api/db/facts/probability.facts')
  const { attachFactVideos } = await import('@/app/utils/getVideos.mjs')
  const data = attachFactVideos(factsData)

  const url = data.hubPath

  const seoData = {
    title: "Probability Facts: Surprising but Simple Facts About Distributions | Learn Math Class",
    description:
      "Short probability facts that look surprising and follow from basic definitions: why the CDF of a density has no jumps, why different experiments can share one distribution, and more.",
    keywords: ["probability facts", "distribution facts", "random variable facts"].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Probability Facts',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Reference',
      about: { '@type': 'Thing', name: 'Probability' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Probability', item: `${SITE}/probability` },
        { '@type': 'ListItem', position: 3, name: 'Facts', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { data, seoData, schemas } }
}

const intro =
  "Small statements that look surprising at first and turn out to be obvious. Each one follows from basic definitions, needs a short explanation rather than a proof, and links to the [definitions](!/probability/definitions) it is built on."

export default function ProbabilityFactsPage({ data, seoData, schemas }) {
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
      <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 65px 80px 20px', color: '#1f2937' }}>
        <h1 style={{ fontSize: '32px', lineHeight: 1.2, margin: '0 0 10px' }}>Probability Facts</h1>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, margin: '0 0 18px', maxWidth: '820px' }}>{processContent(intro)}</p>
        <FactsHub data={data} components={FACT_COMPONENTS} />
      </div>
    </>
  )
}
