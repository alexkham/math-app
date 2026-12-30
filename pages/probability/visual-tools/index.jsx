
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

  // Surfaced on the /probability hub via buildSectionData extraction.
  const hubMeta = {
    name: 'Probability Visual Tools',
    hubDescription: 'Visual probability tools transform abstract mathematical concepts into interactive experiences that build intuitive understanding. By manipulating parameters and observing real-time changes in distributions, sample spaces, and probability outcomes, you develop the kind of deep, geometric intuition that makes probability theory truly click — moving beyond memorized formulas to genuine comprehension of how randomness behaves.',
  }

  const keyWords = [
    'probability visualization tools',
    'interactive probability tools',
    'probability visualizer',
    'visual probability learning',
    'probability diagrams',
    'probability distribution visualizer',
    'conditional probability tools',
    'probability tree diagram',
    'Venn diagram probability',
    'expected value visualizer',
    'probability interactive learning',
    'statistical visualization tools',
    'probability teaching tools',
    'visual probability calculator',
    'probability concept visualization'
  ]

  const cardsData = [
    {
      title: "Probability Distributions Explorer",
      description: "Compare probability distributions side-by-side with interactive visualization tools. Switch between discrete and continuous distributions to understand their unique properties, parameters, and real-world applications.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 2,
      image: '/images/magnifying_glass.jpg',
      href: "/probability/visual-tools/distributions"
    },
    {
      title: "Coin Toss Visualizers",
      description: "Interactive coin toss simulators demonstrate probability through repeated trials. Run probability simulations, analyze sample spaces, and watch the Law of Large Numbers emerge with real-time coin flip statistics.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 2,
      image: '/images/coin.jpg',
      href: "/probability/visual-tools/coin-toss"
    },
    {
      title: "Dice Roll Visualizers",
      description: "Calculate dice probabilities with interactive simulators and sample space explorers. Roll single or multiple dice, visualize sum distributions, and explore all possible outcomes with statistical analysis.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 2,
      image: '/images/probability3.jpg',
      href: "/probability/visual-tools/dice-roll"
    },
    {
      title: "Venn Diagrams Visualizers",
      description: "Interactive Venn diagrams reveal relationships between probability events. Understand intersections, unions, and complements through dynamic 2-set and 3-set configurations with real-time probability calculations.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/set_theory2.jpg',
      href: "/probability/visual-tools/venn-diagrams"
    },
    {
      title: "Conditional Probability Visualizers",
      description: "Explore conditional probability through tree diagrams, Venn diagrams, waffle charts, and contingency tables. See how P(A|B) changes with different visualization methods and interactive examples.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/conditional-probability2.jpg',
      href: "/probability/visual-tools/conditional-probability"
    },
    {
      title: "Expected Value Visualizers",
      description: "Learn expected value through interactive visualizations. See how probability weights combine with outcomes to determine long-run averages.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/capital_e1.jpg',
      href: "/probability/visual-tools/expected-value"
    },
    {
      title: "Variance Visualizer",
      description: "Interactive tool for understanding variance through visual exploration. Drag data points to see real-time variance calculations, toggle between population and sample variance, and watch step-by-step breakdowns of how variance measures data spread.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/variance.jpg',
      href: "/probability/visual-tools/variance"
    },
    {
      title: "Probability Inequalities Visualizers",
      description: "Interactive visualizers demonstrate Markov's and Chebyshev's inequalities with dynamic probability bound calculations. Adjust parameters to see how these fundamental theorems provide tail probability estimates across different distributions.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/inequality.jpg',
      href: "/probability/visual-tools/inequalities"
    },
    {
      title: "Probability Function Visualizers",
      description: "Visualize probability functions with interactive visualizers for both discrete and continuous distributions. Adjust parameters in real-time to see how PMF and PDF curves change for Binomial, Poisson, Normal, Exponential, and other distributions.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/probability-function.jpg',
      href: "/probability/visual-tools/probability-function"
    },
    {
      title: "Cumulative Probability Function(CDF) Visualizers",
      description: "Understand cumulative distribution functions through interactive charts for discrete (Binomial, Poisson, Geometric) and continuous distributions (Normal, Exponential, Uniform). Adjust parameters to see how probability accumulates across different distributions with real-time CDF visualizations.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/images/accumulate.jpg',
      href: "/probability/visual-tools/cdf"
    },
    {
      title: "Total Probability Visualizer",
      description: "Calculate marginal probabilities using the law of total probability with an interactive tree diagram. The tool shows how probabilities flow through partitioned sample spaces, displaying joint probabilities, conditional probabilities, and Bayes' theorem calculations in real-time.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/probability/total.jpg',
      href: "/probability/visual-tools/total-probability"
    },
    {
      title: "Contingency Tables Visualizer",
      description: "Interactive contingency tables for visualizing joint, marginal, and conditional probabilities. Click cells and conditional rows to highlight relationships and see how Bayes' theorem connects different probability perspectives. Available in 2×2, 2×3, 2×4, and 3×3 configurations with detailed explanations for each state.",
      backgroundColor: "#4F46E5",
      textColor: "#ffffff",
      ratio: 7,
      image: '/probability/cross table.jpg',
      href: "/probability/visual-tools/contingency-tables"
    },
    
  ]

  const faqQuestions = {
    obj1: {
      question: "What probability visualization tools are available?",
      answer: "The collection includes interactive visualizers for distributions, coin tosses, dice rolls, Venn diagrams, conditional probability, expected value, variance, probability inequalities, probability functions (PMF/PDF), cumulative distribution functions (CDF), and the law of total probability. Each tool provides dynamic visualizations with adjustable parameters."
    },
    obj2: {
      question: "How do probability visualization tools help learning?",
      answer: "Visual tools transform abstract probability concepts into concrete, interactive experiences. By manipulating parameters and seeing immediate visual feedback, learners develop intuition about how probability works. The tools make connections between formulas and their graphical representations explicit and memorable."
    },
    obj3: {
      question: "Which visualization tool should I use for conditional probability?",
      answer: "The Conditional Probability Visualizers page offers four different approaches: tree diagrams for sequential events, Venn diagrams for set relationships, waffle charts for proportional thinking, and contingency tables for categorical data. Choose based on your problem type or learning preference."
    },
    obj4: {
      question: "Are these probability tools free to use?",
      answer: "Yes, all probability visualization tools are completely free with no registration required. They run directly in your browser and include interactive controls, real-time calculations, and educational explanations to support learning."
    },
    obj5: {
      question: "Can I use these tools for teaching probability?",
      answer: "Absolutely. These visualization tools are designed for both self-study and classroom use. Teachers can demonstrate probability concepts during lectures, and students can interact with the tools to build understanding through hands-on exploration of parameters and immediate visual feedback."
    }
  }

  const schemas = {
    collectionPage: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Probability Visual Tools",
      "description": "Interactive visualization tools for learning probability including distribution explorers, conditional probability visualizers, Venn diagrams, probability trees, and statistical calculators with real-time visual feedback.",
      "url": "https://www.learnmathclass.com/probability/visual-tools",
      "inLanguage": "en-US",
      "about": {
        "@type": "Thing",
        "name": "Probability Visualization"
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
          "name": "Probability Distributions Explorer",
          "url": "https://www.learnmathclass.com/probability/visual-tools/distributions",
          "description": "Interactive tool for comparing discrete and continuous probability distributions"
        },
        {
          "@type": "WebPage",
          "name": "Coin Toss Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/coin-toss",
          "description": "Coin toss probability simulators and Law of Large Numbers demonstrations"
        },
        {
          "@type": "WebPage",
          "name": "Dice Roll Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/dice-roll",
          "description": "Interactive dice probability calculators and sample space explorers"
        },
        {
          "@type": "WebPage",
          "name": "Venn Diagrams Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/venn-diagrams",
          "description": "Interactive Venn diagrams for probability event relationships"
        },
        {
          "@type": "WebPage",
          "name": "Conditional Probability Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/conditional-probability",
          "description": "Multiple visualization methods for understanding conditional probability"
        },
        {
          "@type": "WebPage",
          "name": "Expected Value Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/expected-value",
          "description": "Interactive tools for learning expected value calculations"
        },
        {
          "@type": "WebPage",
          "name": "Variance Visualizer",
          "url": "https://www.learnmathclass.com/probability/visual-tools/variance",
          "description": "Visual exploration of variance with draggable data points"
        },
        {
          "@type": "WebPage",
          "name": "Probability Inequalities Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/inequalities",
          "description": "Interactive demonstrations of Markov's and Chebyshev's inequalities"
        },
        {
          "@type": "WebPage",
          "name": "Probability Function Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/probability-function",
          "description": "PMF and PDF visualizations for various distributions"
        },
        {
          "@type": "WebPage",
          "name": "Cumulative Distribution Function Visualizers",
          "url": "https://www.learnmathclass.com/probability/visual-tools/cdf",
          "description": "Interactive CDF charts for discrete and continuous distributions"
        },
        {
          "@type": "WebPage",
          "name": "Total Probability Visualizer",
          "url": "https://www.learnmathclass.com/probability/visual-tools/total-probability",
          "description": "Law of total probability demonstrated with interactive tree diagrams"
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
            "name": "Probability Distributions Explorer",
            "url": "https://www.learnmathclass.com/probability/visual-tools/distributions",
            "applicationCategory": "EducationalApplication",
            "description": "Compare discrete and continuous probability distributions side-by-side"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Coin Toss Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/coin-toss",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive coin toss simulators and probability calculators"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Dice Roll Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/dice-roll",
            "applicationCategory": "EducationalApplication",
            "description": "Dice probability calculators with sample space visualization"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Venn Diagrams Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/venn-diagrams",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive Venn diagrams for probability event relationships"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Conditional Probability Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/conditional-probability",
            "applicationCategory": "EducationalApplication",
            "description": "Multiple visualization methods for conditional probability"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Expected Value Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/expected-value",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive expected value learning tools"
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Variance Visualizer",
            "url": "https://www.learnmathclass.com/probability/visual-tools/variance",
            "applicationCategory": "EducationalApplication",
            "description": "Visual variance calculator with draggable data points"
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Probability Inequalities Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/inequalities",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive Markov's and Chebyshev's inequality demonstrations"
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Probability Function Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/probability-function",
            "applicationCategory": "EducationalApplication",
            "description": "PMF and PDF visualizations for various distributions"
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Cumulative Distribution Function Visualizers",
            "url": "https://www.learnmathclass.com/probability/visual-tools/cdf",
            "applicationCategory": "EducationalApplication",
            "description": "Interactive CDF charts for multiple distributions"
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "SoftwareApplication",
            "name": "Total Probability Visualizer",
            "url": "https://www.learnmathclass.com/probability/visual-tools/total-probability",
            "applicationCategory": "EducationalApplication",
            "description": "Law of total probability with interactive tree diagrams"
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
          "name": "Probability",
          "item": "https://www.learnmathclass.com/probability"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Probability Visual Tools",
          "item": "https://www.learnmathclass.com/probability/visual-tools"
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

  const sectionsContent = {
    obj1: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
    },
    obj2: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
    },
    obj3: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
    },
    obj4: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
    },
    obj5: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
    }
  }

  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }

  // Migrated to the auto-discovery pattern. cardsData listed 12 group-level
  // cards; buildToolIndexData walks the folder and emits one card per actual
  // tool (29), expanding the [view].jsx groups into their individual views.
  // Each tool declares its own category/subCategory so the hub groups them.
  const toolsData = await buildToolIndexData('probability/visual-tools')

  // Was the ToolsPageHeader intro block.
  const intro = {
    title: "Explore Interactive Probability Tools",
    description: "Master concepts through hands-on visualization...",
    tip: "Click any tool below to see its description..."
  }

  return {
    props: {
      sectionsContent,
      introContent,
      cardsData,
      toolsData,
      intro,
      faqQuestions,
      schemas,
      seoData: {
        title: "Probability Visualizer: Free Interactive Probability Tools | Learn Math Class",
        description: "Interactive probability visualization tools including distributions, conditional probability, Venn diagrams, expected value, variance, and probability functions with real-time feedback.",
        keywords: keyWords.join(", "),
        url: "/probability/visual-tools",
        name: "Probability Visual Tools"
      }
    }
  }
}

export default function ProbabilityVisualToolsPage({seoData, sectionsContent, introContent, cardsData, toolsData, intro, faqQuestions, schemas}) {

  const genericSections = [
    {
      id: '1',
      title: 'section1',
      link: '',
      content: ''
    },
    {
      id: '2',
      title: 'section2',
      link: '',
      content: ''
    },
    {
      id: '',
      title: '',
      link: '',
      content: ''
    }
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
      <ScrollToTop
      top={'80px'}
      center={true}

      />
      <VisualToolsPage
        tools={toolsData}
        customItems={allInOneItems}
        pageTitle="Probability Visualizer Tools"
        intro={intro}
        icon="🎲"
        dropdownLabel="All Tools"
        theme="deepBlue"
        sidebar={true}
        sidebarBrandName="Probability"
        sidebarBrandSub="Visual Tools"
      />
      <br/>
      <br/>

      {/* Replaced by VisualToolsPage above (migrated to auto-discovery).
          The old hand-listed layout is kept here for reference only.
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Probability Visual Tools</h1>
      <QuickNav items={cardsData} dropdownLabel="All Tools" />
      <ToolsPageHeader
        items={cardsData}
        icon="🔍"
        intro={{
          title: "Explore Interactive Probability Tools",
          description: "Master concepts through hands-on visualization...",
          tip: "Click any tool below to see its description..."
        }}
      />
      <ModernCardsGroup items={cardsData}/>
      */}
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