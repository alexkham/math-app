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
    hubDescription: 'Calculators for functions: domain, range, asymptotes, even or odd, roots, inverse, composition, transformations and piecewise functions, each for any function you type, plus a free graphing calculator that draws functions, equations and inequalities together.',
  }

  const keyWords = [
    'functions calculators',
    'graphing calculator',
    'domain calculator',
    'range calculator',
    'asymptote calculator',
    'inverse function calculator',
    'composition of functions calculator',
    'online graphing calculator',
    'free graphing calculator',
    'function plotter',
    'graph functions online',
    'plot equations',
    'graph inequalities',
    'parametric curves',
    'polar graphs',
  ]

  // The all-in-one tools are listed in both hubs: the Function Explorer lives under
  // visual tools and is cross-listed here (the Graphing Calculator is listed there).
  const customItems = [
    { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  ]

  const seoData = {
    title: 'Functions Calculators | Learn Math Class',
    description: 'Calculators for functions: domain, range, asymptotes, even or odd, roots, inverse, composition, transformations and piecewise, plus a free graphing calculator.',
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

Beside the graphing calculator there is a calculator for each single question about a function: its domain, its range, its asymptotes, whether it is even or odd, its roots, its inverse, the composition of two functions, a shifted or stretched copy, and a function made of two pieces. Each takes any function you type, gives the answer with the reasoning, and draws it. Each is also paired with a visual tool that shows the same idea on prepared examples.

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
