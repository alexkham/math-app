// Graph Studio — the layout of a calculator page
//
// Every Graph Studio calculator page has the same frame: head tags,
// sidebar, breadcrumb, title, "How to use", the calculator, the links to
// its partner tools (ToolLinks, read from toolLinks.js by the page url), then the
// table of contents and the sections. The page file keeps its own
// getStaticProps (with seoData, which the section hub reads) and passes
// what it has here.
//
//   <CalculatorPage seoData={seoData} title="Derivative Calculator"
//                   instructions={instructions} sections={sections}>
//     <CalculatorGraphShell task="derivative" />
//   </CalculatorPage>

import React from 'react'
import Head from 'next/head'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolLinks from './ToolLinks.jsx'

export default function CalculatorPage({ seoData, title, instructions, sections, children }) {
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          'name': seoData.name,
          'description': seoData.description,
          'url': `https://www.learnmathclass.com${seoData.url}`,
          'applicationCategory': 'EducationalApplication',
          'operatingSystem': 'Any',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
          'inLanguage': 'en-US'
        }) }} />
      </Head>
      <br/>
      <br/>
      <br/>
      <br/>
      <OperaSidebar side='right' sidebarWidth='45px' panelWidth='200px' iconColor='white' panelBackgroundColor='#f2f2f2' />
      <Breadcrumb/>
      <br/>
      <h1 className='title' style={{ marginTop: '0px', marginBottom: '30px' }}>{title}</h1>
      <div style={{ width: '80%', margin: 'auto' }}>
        <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
      </div>
      <br/>
      <div style={{ width: '94%', maxWidth: 1400, margin: '0 auto 300px' }}>
        {children}
        <ToolLinks url={seoData.url} />
      </div>
      <SectionTableOfContents sections={sections} showSecondaryNav={true} secondaryNavMode="siblings" secondaryNavTitle="More in this Section" />
      <br/>
      <Sections sections={sections} />
      <br/>
      <br/>
    </>
  )
}
