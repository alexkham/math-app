// /learning-paths – hub of all learning paths.
// Statically generated. getStaticProps also writes the runtime files the docked guide and the
// search dialog read (public/learning-paths/*.json), so the build needs no extra step.

import React from 'react'
import Head from 'next/head'
import '@/pages/pages.css'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import PathsHub from '@/app/components/learning-paths/PathsHub'

const SITE = 'https://www.learnmathclass.com'
const HUB_URL = '/learning-paths'
// The hub stays out of the index until this many paths are indexed themselves.
const MIN_INDEXED_PATHS = 3

export async function getStaticProps() {
  const { paths } = await import('@/app/api/db/learning-paths/index')
  const { writeRuntimeFiles, listEntry } = await import('@/app/api/db/learning-paths/writeRuntimeFiles')
  writeRuntimeFiles()

  const list = paths.map(listEntry)
  const indexedCount = paths.filter((path) => path.indexed).length

  const seoData = {
    title: 'Learning Paths: Step-by-Step Routes Through Math Topics | Learn Math Class',
    description: 'Ordered learning paths through the lessons of Learn Math Class: a few tasks and a short checkpoint at each step, with your progress saved in the browser.',
    keywords: ['learning paths', 'math learning path', 'learn math step by step', 'study plan', 'math course outline'].join(', '),
    url: HUB_URL,
    robots: indexedCount >= MIN_INDEXED_PATHS ? 'index, follow' : 'noindex, follow',
  }

  const schemas = {
    itemList: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Learning paths',
      numberOfItems: list.length,
      itemListElement: list.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: entry.title,
        url: `${SITE}${HUB_URL}/${entry.id}`,
      })),
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Learning paths', item: `${SITE}${HUB_URL}` },
      ],
    },
  }

  return { props: { list, seoData, schemas } }
}

export default function LearningPathsHubPage(props) {
  const { list, seoData, schemas } = props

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
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="robots" content={seoData.robots} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.itemList) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      </Head>
      <br />
      <br />
      <br />
      <br />
      <Breadcrumb />
      <br />
      <PathsHub paths={list} />
    </>
  )
}
