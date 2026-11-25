import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Head from 'next/head'
import React from 'react'
import '@/pages/pages.css'
import VisualToolsPage from '../../../app/components/page-components/visual-tools-page/VisualToolsPage'
import { buildToolIndexData } from '../../../app/components/page-components/visual-tools-page/buildToolsPageData'


// the two all-in-one tools live under /functions and are listed here too
const allInOneItems = [
  { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  { title: 'Graphing Calculator', description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.', shortDescription: 'Draw any functions, equations and inequalities on one graph.', href: '/functions/calculators/graphing-calculator', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`, category: 'All-in-One Tools', at: 'start' },
]

export async function getStaticProps(){

  const keyWords = [
    'free trigonometry visual tools',
    'free trigonometry calculator',
    'free math calculator',
    'free online calculator',
    'trigonometry visualizer',
    'angle visualizer',
    'unit circle',
    'sine cosine graphs',
    'trigonometric identities',
    'triangle solver',
    'inverse trigonometric functions',
    'interactive trigonometry'
  ]

  // Auto-pull active tools from the filesystem.
  // Scans pages/trigonometry/visual-tools/* for index files and [view].jsx
  // dynamic routes, extracts SEO + viewConfig metadata, returns { children: [...] }.
  const toolsData = await buildToolIndexData('trigonometry/visual-tools')

  // Coming-soon tools as customItems, appended after the auto-pulled ones.
  // VisualToolsPage merges these into the main list at the specified `at` positions.
  // const comingSoonItems = [
  //   {
  //     at: 'end',
  //     id: 'unit-circle',
  //     title: 'Unit Circle (coming soon)',
  //     description: 'Interactive unit circle showing angle, radian measure, sine, cosine, and tangent values at every standard position.',
  //     href: '#',
  //     hasViews: false,
  //   },
  //   {
  //     at: 'end',
  //     id: 'graphs',
  //     title: 'Sine & Cosine Graphs (coming soon)',
  //     description: 'Adjustable amplitude, period, phase shift, and vertical shift on sine and cosine curves with side-by-side comparison.',
  //     href: '#',
  //     hasViews: false,
  //   },
  //   {
  //     at: 'end',
  //     id: 'identities',
  //     title: 'Trigonometric Identities (coming soon)',
  //     description: 'Visual proofs and animated derivations of Pythagorean, sum-and-difference, double-angle, and half-angle identities.',
  //     href: '#',
  //     hasViews: false,
  //   },
  //   {
  //     at: 'end',
  //     id: 'triangle-solvers',
  //     title: 'Triangle Solvers (coming soon)',
  //     description: 'Solve any triangle from given sides and angles using the Law of Sines and Law of Cosines with full step-by-step reasoning.',
  //     href: '#',
  //     hasViews: false,
  //   },
  //   {
  //     at: 'end',
  //     id: 'inverse-functions',
  //     title: 'Inverse Functions (coming soon)',
  //     description: 'Visualizer for arcsine, arccosine, and arctangent — domain restrictions, principal branches, and inverse-pair graphs.',
  //     href: '#',
  //     hasViews: false,
  //   },
  // ]

  const intro = {
    title: "Free interactive tools for learning trigonometry",
    description: "Each tool turns a piece of trigonometry into something you can manipulate, watch, and step through — angles, the unit circle, graph transformations, identity proofs, triangle solving, and inverse functions.",
    tip: "Start with the Angle Visualizer to get a feel for how the controls and live readouts work."
  }


  const comingSoonItems = [
  {
    at: 'end',
    title: 'Unit Circle Visualizer and Calculator',
    description: 'Interactive unit circle with a draggable angle point and live readouts for all six trigonometric functions — sine, cosine, tangent, cosecant, secant, and cotangent. Set any angle in degrees or radians (including angles beyond 360° to show multiple rotations), or drag the point directly on the circle. Special angles like 30°, 45°, 60°, and their counterparts in every quadrant are marked and snap to exact values. Includes a full explanation of why the radius equals 1, how the four quadrants determine the signs of sine and cosine, and how degrees and radians relate.',
    href: '/visual-tools/unit-circle',
    svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="25" fill="none" stroke="#B5D4F4" stroke-width="1.3"/><line x1="11" y1="40" x2="69" y2="40" stroke="#B5D4F4" stroke-width="0.8"/><line x1="40" y1="11" x2="40" y2="69" stroke="#B5D4F4" stroke-width="0.8"/><line x1="61.65" y1="27.5" x2="65.98" y2="25" stroke="#B5D4F4" stroke-width="1"/><line x1="57.68" y1="22.32" x2="61.21" y2="18.79" stroke="#B5D4F4" stroke-width="1"/><line x1="52.5" y1="18.35" x2="55" y2="14.02" stroke="#B5D4F4" stroke-width="1"/><line x1="40" y1="40" x2="57.68" y2="22.32" stroke="#FAC775" stroke-width="2"/><path d="M 50 40 A 10 10 0 0 0 47.07 32.93" fill="none" stroke="#FAC775" stroke-width="1.2"/><circle cx="57.68" cy="22.32" r="3.2" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><text x="49" y="37" font-family="Georgia,serif" font-size="6" fill="#FAC775" text-anchor="middle">45&#176;</text><text x="40" y="76" font-family="Georgia,serif" font-size="7" fill="#E6F1FB" text-anchor="middle" font-style="italic">special angles</text></svg>`,
    category: 'Unit Circle',
    icon: '⊙',
  },
]

  return {
    props:{
      toolsData,
   comingSoonItems,
      intro,
      seoData: {
        title: "Free Trigonometry Visual Tools | Learn Math Class",
        description: "Free interactive trigonometry visualizers and calculators: angle explorer, unit circle, sine and cosine graphs, identity proofs, triangle solvers, and inverse functions. Step-by-step and free to use.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/visual-tools",
        name: "Trigonometry Visual Tools"
      },
    }
  }
}

export default function TrigonometryVisualToolsLanding({
  seoData,
  toolsData,
 comingSoonItems,
  intro
}) {

  return (
   <>
   <Head>
  <title>{seoData.title}</title>
  <meta name="description" content={seoData.description} />
  <meta name="keywords" content={seoData.keywords} />
  <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

  <meta property="og:title" content={seoData.title} />
  <meta property="og:description" content={seoData.description} />
  <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Learn Math Class" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={seoData.title} />
  <meta name="twitter:description" content={seoData.description} />

  <meta name="robots" content="index, follow" />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": seoData.name,
        "description": seoData.description,
        "keywords": seoData.keywords,
        "url": `https://www.learnmathclass.com${seoData.url}`,
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "mainEntity": {
          "@type": "Article",
          "name": seoData.name,
          "dateModified": new Date().toISOString(),
          "author": {
            "@type": "Organization",
            "name": "Learn Math Class"
          }
        }
      })
    }}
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
     customItems={[...allInOneItems, ...(comingSoonItems || [])]}
     pageTitle="Trigonometry Visual Tools"
     intro={intro}
     icon="📐"
     dropdownLabel="All Tools"
     theme="deepBlue"
     sidebar={true}
     sidebarBrandName="Trigonometry"
     sidebarBrandSub="Visual Tools"
   />

   <br/>
   <br/>
   <br/>
   </>
  )
}