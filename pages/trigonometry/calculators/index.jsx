import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import VisualToolsPage from '../../../app/components/page-components/visual-tools-page/VisualToolsPage'
import { buildToolIndexData } from '../../../app/components/page-components/visual-tools-page/buildToolsPageData'


export async function getStaticProps() {

  // Surfaced on the section hub via buildSectionData extraction.
  const hubMeta = {
    name: 'Trigonometry Calculators',
    hubDescription: 'Trigonometry calculators that show their answer on a picture: reference and coterminal angles, arc length and sector area, the six trigonometric functions, inverse values, amplitude and period of a wave, double, half and triple angle formulas, the basic identities, and a triangle solver.',
  }

  const keyWords = [
    'trigonometry calculators',
    'trig calculator',
    'trigonometric functions calculator',
    'sin cos tan calculator',
    'reference angle calculator',
    'inverse trig calculator',
    'arcsin arccos arctan calculator',
    'amplitude period phase shift calculator',
    'reference angle calculator',
    'arc length calculator',
    'double angle calculator',
    'half angle calculator',
    'triangle calculator',
    'law of cosines calculator',
    'online trigonometry calculator',
  ]

  // the two all-in-one tools live under /functions and are listed here too
  const customItems = [
    { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
    { title: 'Graphing Calculator', description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.', shortDescription: 'Draw any functions, equations and inequalities on one graph.', href: '/functions/calculators/graphing-calculator', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  ]

  const seoData = {
    title: 'Trigonometry Calculators | Trig Functions, Inverse Trig, Amplitude and Period | Learn Math Class',
    description: 'Free trigonometry calculators with pictures: the six trig functions of an angle, inverse trig values, and the amplitude, period and phase shift of a wave, each answer explained.',
    keywords: keyWords.join(', '),
    url: '/trigonometry/calculators',
    name: 'Trigonometry Calculators',
  }

  const schemas = {
    collectionPage: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Trigonometry Calculators',
      'description': seoData.description,
      'url': `https://www.learnmathclass.com${seoData.url}`,
      'inLanguage': 'en-US',
      'about': { '@type': 'Thing', 'name': 'Trigonometry Calculators' },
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
        { '@type': 'ListItem', 'position': 2, 'name': 'Trigonometry', 'item': 'https://www.learnmathclass.com/trigonometry' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Calculators', 'item': 'https://www.learnmathclass.com/trigonometry/calculators' },
      ],
    },
  }

  const pageArticle = `Trigonometry starts with angles, moves on to the six functions and their identities, and ends with triangles and waves. The calculators here cover all of it and draw the answer, so the number and the picture can be checked against each other.

**Angles.** The **reference angle calculator** gives the quadrant, the reference angle and the coterminal angles of any angle. The **complementary and supplementary angle calculator** gives the angles that complete a right angle, a straight line and a full turn. The **arc length and sector area calculator** turns a radius and an angle into an arc, a sector, a chord and a segment.

**Trigonometric functions.** The **trigonometric functions calculator** takes an angle in degrees or radians and gives all six functions, with exact values at the familiar angles, drawn on the unit circle.

**Inverse trigonometric functions.** The **inverse trig calculator** goes the other way: from a value to $\\arcsin$, $\\arccos$ and $\\arctan$.

**Graphs of trigonometric functions.** The **amplitude, period and phase shift calculator** reads the four numbers of any wave and marks them on its graph.

**Identities.** The **double angle**, **half angle** and **triple angle** calculators work out the functions of a multiple of an angle from the formulas, step by step. The **trig identities calculator** checks the Pythagorean, negative-angle, supplementary-angle and shift identities at any angle.

**Triangles.** The **triangle calculator** solves a triangle from three sides, two sides and an angle, or a side and two angles, by the laws of sines and cosines.

To draw the graphs themselves, or to study a trigonometric function in full, use the two all-in-one tools listed first.

Every answer comes with a short account of how it was found. Pick a calculator below.`

  const intro = {
    title: 'Free trigonometry calculators with pictures',
    description: 'Type an angle, a value, a wave or the parts of a triangle and get the answer drawn and explained step by step: functions, inverse values, identities, arcs and sectors, sides and angles.',
    tip: 'Every calculator runs in your browser; nothing to install.',
  }

  const toolsData = await buildToolIndexData('trigonometry/calculators')
  // groups in the order they are taught (the folders come in alphabetical order)
  const groupOrder = ['Angles', 'Trigonometric Functions', 'Inverse Trigonometric Functions', 'Graphs of Trigonometric Functions', 'Identities', 'Triangles']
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


export default function TrigonometryCalculatorsPage({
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
        pageTitle="Trigonometry Calculators"
        intro={intro}
        icon="🧮"
        dropdownLabel="All Calculators"
        theme="deepBlue"
        sidebar={true}
        sidebarBrandName="Trigonometry"
        sidebarBrandSub="Calculators"
        pageArticle={pageArticle}
      />
    </>
  )
}
