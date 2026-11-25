
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import ModernCardsGroup from '@/app/components/cards/ModernCardsGroup'
import QuickNav from '@/app/components/cards/QuickNav'
import ScrollToTop from '@/app/components/scroll-up-button/ScrollToTop'
import ToolsPageHeader from '@/app/components/cards/ToolsPageHeader'
import VisualToolsPage from '../../../app/components/page-components/visual-tools-page/VisualToolsPage'
import { buildToolIndexData } from '../../../app/components/page-components/visual-tools-page/buildToolsPageData'



// the two all-in-one tools live under /functions and are listed here too
const allInOneItems = [
  { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  { title: 'Graphing Calculator', description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.', shortDescription: 'Draw any functions, equations and inequalities on one graph.', href: '/functions/calculators/graphing-calculator', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`, category: 'All-in-One Tools', at: 'start' },
]

export async function getStaticProps(){

  const keyWords = [
    'algebra visualization tools',
    'interactive algebra tools',
    'algebra visualizer',
    'visual algebra learning',
    'algebraic identities visualizer',
    'algebra geometric proofs',
    'powers table',
    'visual algebraic proofs',
    'algebra interactive learning',
    'algebra teaching tools',
    'visual algebra calculator',
    'algebra concept visualization',
    'animated algebra proofs',
    'algebra dissection proofs',
    'visual mathematics tools'
  ]

  const cardsData = [
    {
      title: "Algebraic Identities Visualizers",
      description: "Interactive geometric proofs of fundamental algebraic identities. Watch (a+b)², (a-b)², (a+b+c)², and a²-b² come alive through animated dissection — see exactly why each identity holds, step by step.",
      backgroundColor: "#2c5d99",
      textColor: "#ffffff",
      ratio: 2,
      image: '/images/algebra-identities.jpg',
      href: "/algebra/visual-tools/identities"
    },
    {
      title: "Powers Table",
      description: "Searchable reference table of powers from 1¹ to 10¹⁰. Find any power instantly, compare growth rates across bases, and explore the fundamental patterns of exponentiation in a clean side-by-side layout.",
      backgroundColor: "#2c5d99",
      textColor: "#ffffff",
      ratio: 2,
      image: '/images/powers-table.jpg',
      href: "/algebra/visual-tools/powers-table"
    },
  ]

  const faqQuestions = {
    obj1: {
      question: "What algebra visualization tools are available?",
      answer: "The collection currently includes interactive visualizers for algebraic identities — (a+b)², (a-b)², (a+b+c)², and a²-b² — each demonstrated through animated geometric dissection, plus a searchable powers reference table covering bases 1 through 10."
    },
    obj2: {
      question: "How do algebra visualization tools help learning?",
      answer: "Visual tools turn abstract algebraic identities into concrete geometric pictures. Instead of just memorizing formulas, learners see why each identity is true. Areas, lengths, and rearrangements replace symbol manipulation, building durable intuition."
    },
    obj3: {
      question: "Are the geometric proofs rigorous?",
      answer: "Yes. Each animated proof is a valid dissection argument: total area is preserved, pieces are accounted for, and the final equation follows from comparing areas before and after rearrangement. The visuals match the algebra exactly."
    },
    obj4: {
      question: "Are these algebra tools free to use?",
      answer: "Yes, all algebra visualization tools are completely free with no registration required. They run directly in your browser with interactive controls, animation playback, and step-by-step explanations."
    },
    obj5: {
      question: "Can I use these tools for teaching algebra?",
      answer: "Absolutely. The animated identities are particularly useful for classroom demonstrations, where the geometric proof can be paused, rewound, and discussed step by step. Students can also explore the tools independently to build understanding at their own pace."
    }
  }

  const seoData = {
    title: "Algebra Visual Tools - Interactive Visualizers | Learn Math Class",
    description: "Interactive algebra visualization tools including animated identity proofs and powers reference. Learn algebra through geometric dissection and visual exploration.",
    keywords: keyWords.join(", "),
    url: "/algebra/visual-tools",
    name: "Algebra Visual Tools"
  }

  const schemas = {
    collectionPage: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Algebra Visual Tools",
      "description": "Interactive visualization tools for learning algebra including animated identity proofs, powers table, and geometric dissection demonstrations.",
      "url": "https://www.learnmathclass.com/algebra/visual-tools",
      "inLanguage": "en-US",
      "about": {
        "@type": "Thing",
        "name": "Algebra Visualization"
      },
      "keywords": keyWords.join(", "),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "hasPart": [
        {
          "@type": "WebPage",
          "name": "Algebraic Identities Visualizers",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/identities",
          "description": "Animated geometric proofs of fundamental algebraic identities"
        },
        {
          "@type": "WebPage",
          "name": "Powers Table",
          "url": "https://www.learnmathclass.com/algebra/visual-tools/powers-table",
          "description": "Searchable reference table of powers from 1 to 10"
        }
      ]
    },

    itemList: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Algebraic Identities Visualizers",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/identities",
            "applicationCategory": "EducationalApplication",
            "description": "Animated geometric dissection proofs of algebraic identities"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Powers Table",
            "url": "https://www.learnmathclass.com/algebra/visual-tools/powers-table",
            "applicationCategory": "EducationalApplication",
            "description": "Searchable reference table of integer powers"
          }
        }
      ]
    },

    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.learnmathclass.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Algebra",
          "item": "https://www.learnmathclass.com/algebra"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Algebra Visual Tools",
          "item": "https://www.learnmathclass.com/algebra/visual-tools"
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(faqQuestions).map(key => ({
        "@type": "Question",
        "name": faqQuestions[key].question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faqQuestions[key].answer
        }
      }))
    }
  }

  const pageArticle = `Algebra often feels like a world of symbols pushed around by rules. These visualization tools turn that abstraction into geometry — every identity becomes a picture, every formula becomes a thing you can see, dissect, and rearrange.

The Algebraic Identities Visualizers animate four of the most fundamental identities — (a+b)², (a-b)², (a+b+c)², and a²-b² — through geometric dissection. A square is decomposed, slid apart, and recombined while you watch. Total area is preserved throughout; only its arrangement changes. That conservation of area is the proof. By the end of each animation, you have seen exactly why the identity holds, not just memorized that it does.

(a+b)² appears as a square of side a+b broken into a², 2ab, and b². The mixed term 2ab shows up as two identical rectangles, making the doubling immediately obvious. (a-b)² rearranges differently, starting from a larger square and subtracting strips. The structure of each identity dictates the shape of its proof.

The a²-b² identity is especially elegant. A square of side b is removed from a square of side a, and the L-shaped region that remains is cut and reassembled into a rectangle with sides (a+b) and (a-b). The factorization a² - b² = (a+b)(a-b) is no longer a trick to memorize — it is a piece of paper, cut and rearranged.

The Powers Table complements the visualizers with a clean, searchable reference for every integer power from 1¹ to 10¹⁰. Compare growth rates side by side, spot patterns in trailing digits, and look up specific values without reaching for a calculator.

Each tool runs directly in your browser with no installation required. Use them for self-study, classroom demonstrations, or any moment when an algebraic identity needs a picture to make it stick.`

  const sectionsContent = {
    obj1: { title: ``, content: ``, before: ``, after: `` },
    obj2: { title: ``, content: ``, before: ``, after: `` },
    obj3: { title: ``, content: ``, before: ``, after: `` },
    obj4: { title: ``, content: ``, before: ``, after: `` },
    obj5: { title: ``, content: ``, before: ``, after: `` }
  }

 const introContent = {
  id: "intro",
  title: "Algebra You Can See",
  content: `Animated dissection proofs of identities like (a+b)², step-by-step explorers for equations and inequalities, cell-by-cell visualizers for matrix and vector operations, and a searchable powers reference — every tool turns symbolic manipulation into something you can drag, dissect, or step through. Pick one below to explore a concept geometrically.`
}
const intro = {
  title: "Free interactive tools for learning algebra",
  description: "Animated dissection proofs turn algebraic identities into geometry you can watch fall apart and snap back together. Step-by-step explorers solve equations and inequalities with a draggable marble and a live sign chart. Cell-by-cell visualizers walk through matrix and vector addition, scalar multiplication, and linear combinations, with curved arrows showing exactly which entries flow where. A searchable powers table rounds out the collection as a reference you can scan side by side.",
  tip: "Start with the Algebraic Identities Visualizers to see why (a+b)² is geometry before it is algebra."
}



const toolsData = await buildToolIndexData('algebra/visual-tools')



  //  const comingSoonItems = [
  //   {
  //     at: 'end',
  //     title: 'Matrix Multiplication Visualizer',
  //     description: 'Step-by-step animated matrix multiplication with full control over the calculation. Watch each dot product form element-by-element, with red highlighting on the specific pair of values currently being multiplied and yellow on the full row-and-column being combined. Step forward and back, pause, resume, or let it auto-play. Resize either matrix from 1×1 up to 10×10, generate random values within any range, or edit cells by hand — the result matrix dimensions update automatically, and incompatible dimensions are caught before computation starts. A running commentary below the grids spells out every multiplication and the accumulating sum, so the formula C[i][j] = Σ A[i][k]·B[k][j] becomes concrete arithmetic you can verify by hand.',
  //     href: '/visual-tools/matrix-multiplication',
  //     category: 'Matrices',
  //     subCategory:'Matrix Operations',
  //     icon: '',
  //   },
  //   {
  //     at: 'end',
  //     title: 'Gaussian Elimination Calculator',
  //     description: 'Transform any matrix to row echelon form (REF) or reduced row echelon form (RREF) one row operation at a time. Choose a size from 2×3 up to 5×6, fill the cells by hand or generate random values, then pick which form to reduce to. Each stage shows the operation performed — row swap, scaling, or elimination — with the affected rows highlighted in the matrix and the row state before and after spelled out in textbook notation. Step manually with Previous and Next, or hit Play for automatic 1-second advance. RREF makes solutions immediately readable; REF stops earlier and leaves back-substitution to you.',
  //     href: '/visual-tools/gauss-elimination',
  //     category: 'Matrices',
  //     subCategory:'Matrix Operations',
  //     icon: '',
  //   },
  // ]


  return {
    props: {
      sectionsContent,
      introContent,
      cardsData,
      faqQuestions,
      schemas,
      pageArticle,
      seoData,
      toolsData,
      intro
    }
  }
}

export default function AlgebraVisualToolsPage({seoData, sectionsContent, introContent,
   cardsData, faqQuestions, schemas, pageArticle ,toolsData,intro}) {

  const genericSections = [
    { id: '1', title: 'section1', link: '', content: '' },
    { id: '2', title: 'section2', link: '', content: '' },
    { id: '',  title: '',         link: '', content: '' }
  ]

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
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Learn Math Class" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />

        <meta name="robots" content="index, follow" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.collectionPage)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.itemList)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.breadcrumb)
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemas.faq)
          }}
        />
      </Head>
      {/* <GenericNavbar/> */}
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
      {/* <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Algebra Visual Tools</h1> */}
      {/* <QuickNav items={cardsData} dropdownLabel="All Tools"
      
      accentColor="#2c5d99"
  accentColorHover="#1e4170"
      /> */}
    
      {/* <ScrollToTop
        top={'80px'}
        center={true}
      /> */}
     
       <VisualToolsPage
     tools={toolsData}
     customItems={allInOneItems}
    //  customItems={comingSoonItems}
     pageTitle="Algebra Visual Tools"
     intro={intro}
     icon="🧮"
     dropdownLabel="All Tools"
     theme="deepBlue"
     sidebar={true}
     sidebarBrandName="Algebra"
     sidebarBrandSub="Visual Tools"
   />

      {/* <ToolsPageHeader
       accentColor="#2c5d99"
  accentColorSecondary="#3a72b8"
        items={cardsData}
        icon="🔍"
        intro={{
          title: "Explore Interactive Algebra Tools",
          description: "Master algebraic concepts through hands-on geometric visualization and animated dissection proofs.",
          tip: "Click any tool below to see its description and start exploring."
        }}
        article={pageArticle}
        onFilteredItemsChange={(filtered) => setDisplayedItems(filtered)}
      /> */}
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>

      {/* <ModernCardsGroup items={cardsData}/> */}
      <br/>
      {/* <SectionTableOfContents sections={genericSections}/> */}
      <br/>
      <br/>
      <br/>
      {/* <IntroSection
        id={introContent.id}
        title={introContent.title}
        content={introContent.content}
        backgroundColor='#f9fafb'
        textColor="#06357a"
      /> */}
      <br/>
      <br/>
      {/* <Sections sections={genericSections}/> */}
      <br/>
      <br/>
      <br/>
      {/* <ScrollUpButton/> */}
    </>
  )
}