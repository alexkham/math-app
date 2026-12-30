import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import VisualToolsPage from '../../../app/components/page-components/visual-tools-page/VisualToolsPage'
import { buildToolIndexData } from '../../../app/components/page-components/visual-tools-page/buildToolsPageData'




// the two all-in-one tools live under /functions and are listed here too
const allInOneItems = [
  { title: 'Function Explorer', description: 'Everything about one function in one place: domain, range, roots, symmetry, asymptotes, where it rises and falls, derivatives, and a comparison with a second function.', shortDescription: 'Every property of one function, worked out together.', href: '/functions/visual-tools/function-explorer', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="62" x2="74" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="70" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 12 50 Q 24 -6 40 32 Q 52 60 70 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="27.7" y1="16.6" x2="27.7" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="49.9" y1="42.6" x2="49.9" y2="62" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="19.5" y1="16.6" x2="36" y2="16.6" stroke="#FAC775" stroke-width="1.3"/><circle cx="27.7" cy="16.6" r="2.6" fill="#FAC775"/><line x1="42" y1="42.6" x2="58" y2="42.6" stroke="#97C459" stroke-width="1.3"/><circle cx="49.9" cy="42.6" r="2.6" fill="#97C459"/><circle cx="40" cy="32" r="2.1" fill="#E6F1FB"/></svg>`, category: 'All-in-One Tools', at: 'start' },
  { title: 'Graphing Calculator', description: 'Free online graphing calculator: plot functions, equations, inequalities, points, parametric and polar curves, with sliders, special points and shareable links.', shortDescription: 'Draw any functions, equations and inequalities on one graph.', href: '/functions/calculators/graphing-calculator', svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="24" y1="8" x2="24" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="24" x2="72" y2="24" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="56" y1="8" x2="56" y2="72" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="8" y1="56" x2="72" y2="56" stroke="#B5D4F4" stroke-width="0.6" stroke-opacity="0.35"/><line x1="40" y1="8" x2="40" y2="72" stroke="#B5D4F4" stroke-width="0.9"/><line x1="8" y1="40" x2="72" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 14 Q 40 86 64 14" fill="none" stroke="#85B7EB" stroke-width="1.9"/><line x1="12" y1="60" x2="68" y2="22" stroke="#FAC775" stroke-width="1.7"/><circle cx="58" cy="29" r="2.6" fill="#97C459"/></svg>`, category: 'All-in-One Tools', at: 'start' },
]

export async function getStaticProps(){

  // Surfaced on the /calculus hub via buildSectionData extraction.
  // First-match-wins: placed before the placeholder seoData below.
  const hubMeta = {
    name: 'Calculus Visual Tools',
    hubDescription: 'Eleven interactive explorers for the core ideas of calculus: limits and continuity, the derivative and tangent lines, average rate of change, Riemann sums, the Fundamental Theorem, the Mean Value Theorem, inflection points, optimization, and the Newton method — each one animated, adjustable, and built to make the definitions visible.',
  }

  const keyWords=['calculus visualizer','interactive calculus tools','derivative visualizer','riemann sum visualizer','tangent line visualizer','limit visualizer']

  // •

//   \u2022 First item
// \u2022 Second item

  
// <hr style="border-width:1px;"></hr>

// <hr style="color:blue;" />

// <hr style="border-color:#3498db; border-width:1px;" />



// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.notation)}
        // </div>,


//   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//     {processContent(sectionsContent.normal.parameters)}
// </div>,
        
//  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,


//  <div key={'dist'} style={{
//                     textAlign: 'center',
//                     transform: 'scale(0.98)',
//                     transformOrigin: 'center',
//                     marginTop:'50px',
//                     marginLeft:'-150px'
//                   }} dangerouslySetInnerHTML={{ 
//                     __html:   sectionContent.distributions.svg,
//                   }} />

    const sectionsContent={

    obj0:{
      title:`Key Terms`,
      content:``,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj1:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
  
    },
    obj2:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
  
    obj3:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj4:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj5:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj6:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj7:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj13:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },
    obj14:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    obj15:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    }
  
  }


  const introContent = {
  id: "intro",
  title: "",
  content: ``
}


const toolsData = await buildToolIndexData('/calculus/visual-tools')







   return {
      props:{
         sectionsContent,
         introContent,
         toolsData,
          seoData: {
        title: "Calculus Visualizer: Interactive Calculus Tools | Learn Math Class",
        description: "Free interactive calculus visualizers: limits and continuity, derivatives and tangent lines, Riemann sums, the Fundamental Theorem, the Mean Value Theorem and optimization.",
        keywords: keyWords.join(", "),
        url: "/calculus/visual-tools",
         name: "Calculus Visual Tools"
      },
        
       }
    }
   }

export default function PageTemplate({seoData,sectionsContent , introContent ,toolsData}) {

    
  const genericSections=[
    {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
        ]
    },
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
        ]
    },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    
]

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
   {/* <GenericNavbar/> */}
   <br/>
   <br/>
   <br/>
   <br/>
    <OperaSidebar 
           side='right'
           // topOffset='65px' 
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <br/>
   <br/>
   {/* <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Page Title</h1> */}
    <VisualToolsPage
     tools={toolsData}
     customItems={allInOneItems}
    //  customItems={comingSoonItems}
     pageTitle="Calculus Visual Tools"
    //  intro={intro}
     icon="🧮"
     dropdownLabel="All Tools"
     theme="deepBlue"
     sidebar={true}
     sidebarBrandName="Calculus"
     sidebarBrandSub="Visual Tools"
   />
   {/* <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   /> */}
   <br/>
   <br/>
   <br/>
    {/* <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          //  "#f2f2f2"
          textColor="#06357a"
        /> */}
   <br/>
    {/* <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   /> */}
   <br/>
   {/* <Sections sections={genericSections}/> */}
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}
