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
    name: 'Functions Calculators',
    hubDescription: 'Calculators for functions: a free graphing calculator that draws functions, equations, inequalities, points and parametric curves, with sliders for any letter, special points on the curves, and links you can share.',
  }

  const keyWords = [
    'functions calculators',
    'graphing calculator',
    'online graphing calculator',
    'free graphing calculator',
    'function plotter',
    'graph functions online',
    'plot equations',
    'graph inequalities',
    'parametric curves',
    'polar graphs',
  ]

  const customItems = []

  const seoData = {
    title: 'Functions Calculators | Learn Math Class',
    description: 'Calculators for functions: a free online graphing calculator for functions, equations, inequalities, points, parametric and polar curves, with sliders and shareable links.',
    keywords: keyWords.join(', '),
    url: '/functions/calculators',
    name: 'Functions Calculators',
  }

  const schemas = {
    collectionPage: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Functions Calculators',
      'description': seoData.description,
      'url': `https://www.learnmathclass.com${seoData.url}`,
      'inLanguage': 'en-US',
      'about': { '@type': 'Thing', 'name': 'Functions Calculators' },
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
        { '@type': 'ListItem', 'position': 2, 'name': 'Functions', 'item': 'https://www.learnmathclass.com/functions' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Calculators', 'item': 'https://www.learnmathclass.com/functions/calculators' },
      ],
    },
  }

  const pageArticle = `A function is easiest to understand when you can see it. The graphing calculator draws whatever you type, one row at a time: functions of $x$ such as $y = x^2 - 3$, named functions such as $f(x) = \\sin(x)$, equations in $x$ and $y$ such as $x^2 + y^2 = 9$, inequalities that shade a region, points, parametric curves and polar curves.

Any letter you use becomes a slider. Type $y = a\\sin(bx)$ and two sliders appear for $a$ and $b$; move them, or press play, and watch the graph respond. Click a curve to see its roots, highest and lowest points, and where it crosses other curves. Every graph can be saved as a picture or passed on as a link that opens exactly the same graph.

Pick a calculator below.`

  const intro = {
    title: 'Free graphing calculator for functions, equations and inequalities',
    description: 'Type a function, an equation or an inequality and see it drawn at once. Letters become sliders, curves show their special points, and any graph can be shared as a link or saved as a picture.',
    tip: 'Every graph runs in your browser; nothing to install.',
  }

  const toolsData = await buildToolIndexData('functions/calculators')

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


export default function FunctionsCalculatorsPage({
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
        pageTitle="Functions Calculators"
        intro={intro}
        icon="🧮"
        dropdownLabel="All Calculators"
        theme="deepBlue"
        sidebar={true}
        sidebarBrandName="Functions"
        sidebarBrandSub="Calculators"
        pageArticle={pageArticle}
      />
    </>
  )
}
