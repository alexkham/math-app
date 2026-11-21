import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import VisualToolsPage from '../../../app/components/page-components/visual-tools-page/VisualToolsPage'
import { buildToolIndexData } from '../../../app/components/page-components/visual-tools-page/buildToolsPageData'


export async function getStaticProps() {

  // Surfaced on the /functions hub via buildSectionData extraction.
  const hubMeta = {
    name: 'Calculus Calculators',
    hubDescription: 'Calculus calculators that show their answer on a graph: the derivative of a function, the tangent line at a point, definite integrals as signed areas, and the area between two curves, each with a short account of how the answer was found.',
  }

  const keyWords = [
    'calculus calculators',
    'derivative calculator',
    'tangent line calculator',
    'definite integral calculator',
    'area between curves calculator',
    'integral calculator with graph',
    'derivative with graph',
    'online calculus calculator',
  ]

  const customItems = []

  const seoData = {
    title: 'Calculus Calculators | Derivatives, Tangent Lines, Integrals | Learn Math Class',
    description: 'Free calculus calculators with graphs: derivatives, tangent lines, definite integrals and the area between curves, each answer drawn and explained.',
    keywords: keyWords.join(', '),
    url: '/calculus/calculators',
    name: 'Calculus Calculators',
  }

  const schemas = {
    collectionPage: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Calculus Calculators',
      'description': seoData.description,
      'url': `https://www.learnmathclass.com${seoData.url}`,
      'inLanguage': 'en-US',
      'about': { '@type': 'Thing', 'name': 'Calculus Calculators' },
      'keywords': keyWords.join(', '),
      'author': { '@type': 'Organization', 'name': 'Learn Math Class' },
      'publisher': { '@type': 'Organization', 'name': 'Learn Math Class' },
      'dateModified': new Date().toISOString(),
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://www.learnmathclass.com' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Calculus', 'item': 'https://www.learnmathclass.com/calculus' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Calculators', 'item': 'https://www.learnmathclass.com/calculus/calculators' },
      ],
    },
  }

  const pageArticle = `Calculus asks two questions about a function: how fast is it changing, and how much does it add up to. The calculators here answer both and draw the answer next to the function, so the number and the picture can be checked against each other.

The **derivative calculator** writes $f'(x)$ as a formula and draws it beside $f$, so you can see that $f'$ is zero where $f$ turns and negative where $f$ falls. The **tangent line calculator** finds the line that touches the curve at a chosen point, with its slope and equation. The **definite integral calculator** shades the signed area between the curve and the $x$-axis from $a$ to $b$, and the **area between curves calculator** shades the region enclosed by two functions and finds where they meet.

Every answer comes with a short account of how it was found. Pick a calculator below.`

  const intro = {
    title: 'Free calculus calculators with graphs',
    description: 'Type a function and get its derivative, a tangent line, a definite integral or the area between two curves, each one drawn on the graph and explained step by step.',
    tip: 'Every calculator runs in your browser; nothing to install.',
  }

  const toolsData = await buildToolIndexData('calculus/calculators')

  return {
    props: {
      seoData,
      schemas,
      pageArticle,
      intro,
      toolsData,
      customItems,
    },
  }
}


export default function CalculusCalculatorsPage({
  seoData,
  schemas,
  pageArticle,
  intro,
  toolsData,
  customItems,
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
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Learn Math Class" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />

        <meta name="robots" content="index, follow" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.collectionPage) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
        />
      </Head>

      <br/>
      <br/>
      <br/>
      <br/>

      <OperaSidebar
        side='right'
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />

      <Breadcrumb/>
      <br/>
      <br/>

      <VisualToolsPage
        tools={toolsData}
        customItems={customItems}
        pageTitle="Calculus Calculators"
        intro={intro}
        icon="🧮"
        dropdownLabel="All Calculators"
        theme="deepBlue"
        sidebar={true}
        sidebarBrandName="Calculus"
        sidebarBrandSub="Calculators"
        pageArticle={pageArticle}
      />
    </>
  )
}
