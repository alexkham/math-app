// pages/algebra/methods/index.jsx
// Methods-tier section hub for algebra ("section hub + own items").
// It shows its own items (powers, roots, logarithms, sequences, word problems)
// from algebra.methods.js, and gathers the three sub-hubs (equations,
// inequalities, polynomials) as link cards into their own hubs.
// Data: app/components/calculation-methods/data/algebra/*.methods.js

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import CalculationsExplorer from '@/app/components/calculation-methods/CalculationsExplorer'
import { prepareHubData, itemHref, isPlanned } from '@/app/components/methods/resolveMethodRefs'
import { CLEAN } from '@/app/components/calculation-methods/cleanTheme'
import { processContent } from '@/app/utils/contentProcessor'
import algebraMethods from '@/app/components/calculation-methods/data/algebra/algebra.methods'
import equationsMethods from '@/app/components/calculation-methods/data/algebra/equations.methods'
import inequalitiesMethods from '@/app/components/calculation-methods/data/algebra/inequalities.methods'
import polynomialsMethods from '@/app/components/calculation-methods/data/algebra/polynomials.methods'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Step-by-step how-to pages for algebra: working with exponents and radicals, logarithms, sequences and growth problems, plus links to the separate hubs for equations, inequalities and polynomials. Each method has its own page with the steps, worked examples and the common mistakes to avoid.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="6" fill="#185FA5"/><text x="14" y="17" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">1</text><rect x="24" y="8" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="16" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">spot the form</text><line x1="14" y1="20" x2="14" y2="28" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="34" r="6" fill="#185FA5"/><text x="14" y="37" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">2</text><rect x="24" y="28" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="36" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">apply the rule</text><line x1="14" y1="40" x2="14" y2="48" stroke="#B5D4F4" stroke-width="1" stroke-linecap="round"/><circle cx="14" cy="54" r="6" fill="#185FA5"/><text x="14" y="57" font-family="Georgia,serif" font-size="7" fill="#ffffff" text-anchor="middle" font-weight="700">3</text><rect x="24" y="48" width="46" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="27" y="56" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="start">simplify</text><path d="M58 70 l4 4 l9 -9" fill="none" stroke="#27500A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="6" y="75" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="start">step by step</text></svg>`,
}

const SITE = 'https://www.learnmathclass.com'

// Hub is released separately from its leaves; flip to true once it meets the release criteria.
const HUB_INDEXED = true

// Sub-hubs in the order of the URL tree. `key` is the category id and the id prefix.
const SUB_HUBS = [
  { key: 'equations', label: 'Equations', data: equationsMethods },
  { key: 'inequalities', label: 'Inequalities', data: inequalitiesMethods },
  { key: 'polynomials', label: 'Polynomials', data: polynomialsMethods },
]

// Every item of a sub-hub becomes a link card: leaves link to their page,
// atomic cards link to their anchor on the sub-hub. Works on the raw items
// (with `page`), since itemHref needs it to tell a live leaf from a planned one.
function subHubItems(subHub) {
  return subHub.data.methods.map((item) => {
    const atomic = !item.slug
    return {
      id: `${subHub.key}-${item.id}`,
      name: item.name,
      description: item.description || item.when || '',
      uses: item.uses || (atomic ? item.subtitle : undefined),
      level: item.level,
      tag: item.tag,
      meta: item.meta || (atomic ? 'rule card on the hub' : undefined),
      href: itemHref(subHub.data, item) || undefined,
      planned: isPlanned(item),
      category: subHub.key,
    }
  })
}

function buildSectionHub() {
  const own = prepareHubData(algebraMethods)
  return {
    ...own,
    methods: [...own.methods, ...SUB_HUBS.flatMap(subHubItems)],
    categories: [
      ...algebraMethods.categories,
      ...SUB_HUBS.map((subHub) => ({
        id: subHub.key,
        label: subHub.label,
        blurb: `${subHub.data.methods.filter((item) => item.slug).length} pages · ${subHub.data.methods.filter((item) => !item.slug).length} rule cards on their own hub`,
      })),
    ],
    filters: {
      level: {
        label: 'Level',
        options: [
          { value: 'atomic', label: 'Atomic' },
          { value: 'composite', label: 'Composite' },
          { value: 'strategy', label: 'Strategy' },
          { value: 'applied', label: 'Applied' },
        ],
      },
    },
  }
}

export async function getStaticProps() {
  const url = algebraMethods.hubPath

  const seoData = {
    title: 'Algebra Methods: How to Solve, Simplify and Factor | Learn Math Class',
    description:
      'Every how-to in algebra on one page: exponents, radicals, logarithms, sequences and growth problems, plus the equation, inequality and polynomial methods, each with its own page.',
    keywords: [
      'algebra methods',
      'how to solve algebra problems',
      'exponent rules',
      'logarithm rules',
      'solving equations',
      'factoring polynomials',
    ].join(', '),
    url,
    robots: HUB_INDEXED ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    learningResource: {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'Algebra Methods',
      description: seoData.description,
      url: `${SITE}${url}`,
      educationalLevel: 'High School, College',
      learningResourceType: 'Methods collection',
      about: { '@type': 'Thing', name: 'Algebra' },
      inLanguage: 'en',
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Algebra', item: `${SITE}/algebra` },
        { '@type': 'ListItem', position: 3, name: 'Methods', item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { seoData, schemas } }
}

const intro =
  'Every how-to in algebra on one page: exponents, radicals, logarithms and sequences here, and the methods for [equations](!/algebra/equations/methods), [inequalities](!/algebra/inequalities/methods) and [polynomials](!/algebra/polynomials/methods) gathered from their own hubs. Each card opens its page or its rule card; the rules link back to the [lesson](!/algebra) where they are explained.'

export default function AlgebraMethodsHub(props) {
  const { seoData, schemas } = props
  const hubData = buildSectionHub()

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
          Algebra Methods: How to Solve, Simplify and Factor
        </h1>
        <p style={{ fontSize: '16.5px', lineHeight: 1.6, maxWidth: '820px', margin: '0 0 22px' }}>{processContent(intro)}</p>
        <CalculationsExplorer data={hubData} />
      </div>
    </>
  )
}
