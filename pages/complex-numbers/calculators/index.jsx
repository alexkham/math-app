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
    name: 'Complex Numbers Calculators',
    hubDescription: 'Complex number calculators that show their answer on the complex plane: adding, subtracting, multiplying and dividing, conjugate and modulus, distance and midpoint, polar and exponential form, Euler\'s formula, and powers and roots by De Moivre\'s theorem.',
  }

  const keyWords = [
    'complex numbers calculators',
    'complex number calculator',
    'polar form calculator',
    'multiplying complex numbers calculator',
    'dividing complex numbers calculator',
    'complex conjugate calculator',
    "de moivre's theorem calculator",
    'powers of i calculator',
    'rectangular to polar calculator',
    'polar to rectangular calculator',
    'modulus and argument calculator',
    "euler's formula calculator",
    'e^ix calculator',
    'online complex number calculator',
  ]

  // the two all-in-one tools live under /functions and are listed here too
  const customItems = [
    { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
    { title: 'Graphing Calculator', description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.', shortDescription: 'Draw any functions, equations and inequalities on one graph.', href: '/functions/calculators/graphing-calculator', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  ]

  const seoData = {
    title: "Complex Numbers Calculators | Arithmetic, Polar Form, Powers and Roots | Learn Math Class",
    description: "Free complex number calculators with pictures: add, subtract, multiply, divide, conjugate, modulus, polar form, Euler's formula, powers and roots, each answer explained.",
    keywords: keyWords.join(', '),
    url: '/complex-numbers/calculators',
    name: 'Complex Numbers Calculators',
  }

  const schemas = {
    collectionPage: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Complex Numbers Calculators',
      'description': seoData.description,
      'url': `https://www.learnmathclass.com${seoData.url}`,
      'inLanguage': 'en-US',
      'about': { '@type': 'Thing', 'name': 'Complex Numbers Calculators' },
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
        { '@type': 'ListItem', 'position': 2, 'name': 'Complex Numbers', 'item': 'https://www.learnmathclass.com/complex-numbers' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Calculators', 'item': 'https://www.learnmathclass.com/complex-numbers/calculators' },
      ],
    },
  }

  const pageArticle = `A complex number can be written by its two parts, $a + bi$, or by its distance and direction, $r(\\cos\\theta + i\\sin\\theta)$. The calculators here work with both and draw every answer on the complex plane, so the number and the picture can be checked against each other.

**Arithmetic.** Three calculators cover the four operations: **adding and subtracting**, **multiplying** and **dividing** complex numbers. Each shows the steps in $a + bi$ form and what the operation does on the plane: the parallelogram for a sum, the turn and stretch for a product, the conjugate method for a quotient.

**Modulus and conjugate.** The **complex conjugate calculator** gives the conjugate, the modulus, the product $z\\,\\overline{z}$ and the reciprocal. The **distance calculator** gives the distance between two numbers and their midpoint.

**Forms of a complex number.** The **polar form calculator** takes $a + bi$ and gives the modulus, the argument, the polar form and the exponential form, and goes back the other way.

**Exponential form.** The **Euler's formula calculator** takes an angle and gives $e^{i\\theta}$ as $\\cos\\theta + i\\sin\\theta$ and as a number, with its point on the unit circle.

**Powers and roots.** The **De Moivre's theorem calculator** raises a complex number to any whole power and finds all its $n$th roots. The **powers of i calculator** reduces any power of $i$ to $1$, $i$, $-1$ or $-i$.

The two all-in-one tools listed first draw and study functions of a real variable, such as the sine and cosine that appear in these forms.

Every answer comes with a short account of how it was found. Pick a calculator below.`

  const intro = {
    title: 'Free complex number calculators with pictures',
    description: 'Type one or two complex numbers and get the sum, product, quotient, conjugate, polar form, power or roots, each one drawn on the complex plane and explained step by step.',
    tip: 'Every calculator runs in your browser; nothing to install.',
  }

  const toolsData = await buildToolIndexData('complex-numbers/calculators')
  // groups in the order they are taught (the folders come in alphabetical order)
  const groupOrder = ['Arithmetic', 'Modulus and Conjugate', 'Forms of a Complex Number', 'Exponential Form', 'Powers and Roots']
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


export default function ComplexNumbersCalculatorsPage({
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
        pageTitle="Complex Numbers Calculators"
        intro={intro}
        icon="🧮"
        dropdownLabel="All Calculators"
        theme="deepBlue"
        sidebar={true}
        sidebarBrandName="Complex Numbers"
        sidebarBrandSub="Calculators"
        pageArticle={pageArticle}
      />
    </>
  )
}
