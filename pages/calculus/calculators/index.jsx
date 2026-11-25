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
    hubDescription: 'Calculus calculators that show their answer on a graph: limits and continuity, derivatives, tangent lines, average rates of change, critical points, inflection points, the Mean Value Theorem, Newton\'s method, definite integrals and the area between two curves, each with a short account of how the answer was found.',
  }

  const keyWords = [
    'calculus calculators',
    'limit calculator',
    'continuity calculator',
    'derivative calculator',
    'tangent line calculator',
    'average rate of change calculator',
    'critical points calculator',
    'inflection point calculator',
    'mean value theorem calculator',
    'newtons method calculator',
    'definite integral calculator',
    'area between curves calculator',
    'integral calculator with graph',
    'derivative with graph',
    'online calculus calculator',
  ]

  // the two all-in-one tools live under /functions and are listed here too
  const customItems = [
    { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
    { title: 'Graphing Calculator', description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.', shortDescription: 'Draw any functions, equations and inequalities on one graph.', href: '/functions/calculators/graphing-calculator', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  ]

  const seoData = {
    title: 'Calculus Calculators | Limits, Derivatives, Integrals with Graphs | Learn Math Class',
    description: 'Free calculus calculators with graphs: limits, continuity, derivatives, tangent lines, critical and inflection points, Newton\'s method and integrals, each answer drawn and explained.',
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

  const pageArticle = `Calculus asks two questions about a function: how fast is it changing, and how much does it add up to. Both rest on the idea of a limit. The calculators here answer these questions and draw the answer next to the function, so the number and the picture can be checked against each other.

**Limits and continuity.** The **limit calculator** gives the two-sided limit at a point, the limits from the left and from the right, and the limits at infinity. The **continuity calculator** tests the three conditions at a point and lists every break of the function with its kind.

**Derivatives.** The **derivative calculator** writes $f'(x)$ as a formula and draws it beside $f$. The **tangent line calculator** finds the line that touches the curve at a chosen point, and the **average rate of change calculator** the slope of the secant over an interval.

**Applications of derivatives.** The **critical points calculator** finds and classifies local maxima and minima and gives the highest and lowest value on a closed interval. The **inflection point calculator** finds where the bending changes and the intervals of concavity. The **Mean Value Theorem calculator** finds the points $c$ and checks whether the theorem applies, and the **Newton's method calculator** runs the method step by step from your own starting guess.

**Integrals.** The **definite integral calculator** shades the signed area between the curve and the $x$-axis from $a$ to $b$, and the **area between curves calculator** shades the region enclosed by two functions and finds where they meet.

Every answer comes with a short account of how it was found. Pick a calculator below.`

  const intro = {
    title: 'Free calculus calculators with graphs',
    description: 'Type a function and get a limit, a derivative, its critical and inflection points, a definite integral and more, each one drawn on the graph and explained step by step.',
    tip: 'Every calculator runs in your browser; nothing to install.',
  }

  const toolsData = await buildToolIndexData('calculus/calculators')
  // groups in the order of a calculus course (the folders come in alphabetical order)
  const groupOrder = ['Limits and Continuity', 'Derivatives', 'Applications of Derivatives', 'Integrals']
  const place = item => { const i = groupOrder.indexOf(item.category); return i < 0 ? groupOrder.length : i }
  toolsData.items = toolsData.items.map((item, i) => ({ item, i })).sort((p, q) => place(p.item) - place(q.item) || p.i - q.i).map(p => p.item)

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
