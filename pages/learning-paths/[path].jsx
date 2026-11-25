// /learning-paths/[path] – overview page of one learning path.
// Statically generated from app/api/db/learning-paths. Pattern: pages/probability/methods/[view].jsx.
// robots follows the path's `indexed` flag; generate-sitemap.mjs skips noindex pages by itself.

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import PathOverview from '@/app/components/learning-paths/PathOverview'

const SITE = 'https://www.learnmathclass.com'
const HUB_URL = '/learning-paths'
const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' }

export async function getStaticPaths() {
  const { paths } = await import('@/app/api/db/learning-paths/index')
  return {
    paths: paths.map((path) => ({ params: { path: path.id } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const { paths, getPath, totalMinutes } = await import('@/app/api/db/learning-paths/index')
  const { writeRuntimeFiles } = await import('@/app/api/db/learning-paths/writeRuntimeFiles')
  writeRuntimeFiles()

  const item = getPath(params.path)
  const seo = item.seo || {}
  const url = `${HUB_URL}/${item.id}`
  const minutes = totalMinutes(item)
  const coreSteps = item.steps.filter((step) => step.track !== 'extended')

  // Only what the overview shows: no tasks, no checkpoint questions.
  const overview = {
    id: item.id,
    title: item.title,
    subject: item.subject,
    level: item.level,
    tier: item.tier,
    intent: item.intent,
    audience: item.audience,
    description: item.description,
    totalMinutes: minutes,
    differsFrom: (item.differsFrom || [])
      .map((sibling) => {
        const other = paths.find((path) => path.id === sibling.id)
        return other ? { id: other.id, title: other.title, note: sibling.note || '' } : null
      })
      .filter(Boolean),
    coreMinutes: coreSteps.reduce((sum, step) => sum + (step.minutes || 0), 0),
    hasExtended: item.steps.some((step) => step.track === 'extended'),
    // Every step, with its track: the page shows the core ones unless the visitor picks Extended.
    steps: item.steps.map((step) => ({
      id: step.id,
      track: step.track === 'extended' ? 'extended' : 'core',
      title: step.title,
      route: step.route,
      minutes: step.minutes || 0,
      optional: !!step.optional,
      essence: step.essence,
      keyIdea: step.keyIdea || '',
      outcome: step.outcome,
    })),
  }

  const seoData = {
    title: seo.title || `${item.intent} – Learning Path | Learn Math Class`,
    description: seo.description || item.description || '',
    keywords: (seo.keywords && seo.keywords.length ? seo.keywords : [`${item.subject} learning path`, item.intent.toLowerCase(), `${item.subject} for ${item.level}s`]).join(', '),
    url,
    robots: item.indexed ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    course: {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: item.title,
      description: seoData.description,
      url: `${SITE}${url}`,
      provider: { '@type': 'Organization', name: 'Learn Math Class', sameAs: SITE },
      educationalLevel: LEVEL_NAMES[item.level] || item.level,
      inLanguage: 'en',
      isAccessibleForFree: item.tier === 'free',
      timeRequired: `PT${minutes}M`,
      about: { '@type': 'Thing', name: item.subject },
    },
    itemList: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${item.title}: steps`,
      numberOfItems: coreSteps.length,
      itemListElement: coreSteps.map((step, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: step.title,
        url: `${SITE}${url}#step-${index + 1}`,
      })),
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Learning paths', item: `${SITE}${HUB_URL}` },
        { '@type': 'ListItem', position: 3, name: item.title, item: `${SITE}${url}` },
      ],
    },
  }

  return { props: { overview, seoData, schemas } }
}

export default function LearningPathOverviewPage(props) {
  const { overview, seoData, schemas } = props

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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.course) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.itemList) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      </Head>
      <br />
      <br />
      <br />
      <br />
      <Breadcrumb />
      <br />
      <PathOverview path={overview} />
    </>
  )
}
