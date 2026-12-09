// tables-optimized: v4 | 2026-05-24 | 3 tables (obj4 aggregation, obj7 aggregation, obj8 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Derivatives that need more than the basic rules: the six inverse trigonometric functions, the hyperbolic and inverse hyperbolic functions, and piecewise functions. Each formula is derived step by step, with the patterns that make them easy to remember and a summary table.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">(arcsin x)&#8242; = 1/&#8730;(1&#8722;x&#178;)</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="5.0" fill="#042C53" text-anchor="middle" font-style="italic">(arctan x)&#8242; = 1/(1+x&#178;)</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(sinh x)&#8242; = cosh x</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(cosh x)&#8242; = sinh x</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Patterns in Inverse Trigonometric Derivatives"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Algebraic form (magnitude)","features":[{"id":"c1","name":"Cofunction pair","type":"text"},{"id":"c2","name":"Why they share the same magnitude","type":"text"}],"items":[{"id":"r1","name":"1 ⁄ √(1 − x²)","values":{"c1":"arcsin x ↔ arccos x","c2":"arcsin x + arccos x = π ⁄ 2, so the two derivatives sum to zero"}},{"id":"r2","name":"1 ⁄ (1 + x²)","values":{"c1":"arctan x ↔ arccot x","c2":"arctan x + arccot x = π ⁄ 2, so the two derivatives sum to zero"}},{"id":"r3","name":"1 ⁄ (|x| √(x² − 1))","values":{"c1":"arcsec x ↔ arccsc x","c2":"arcsec x + arccsc x = π ⁄ 2, so the two derivatives sum to zero"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Piecewise Functions"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Condition at boundary x = c","features":[{"id":"c1","name":"What it requires","type":"text"},{"id":"c2","name":"Failure mode if violated","type":"text"}],"items":[{"id":"r1","name":"Continuity at c","values":{"c1":"the two pieces meet: the left and right values both equal f(c)","c2":"jump discontinuity — no tangent line possible"}},{"id":"r2","name":"One-sided derivatives exist","values":{"c1":"both the left-hand and right-hand derivatives at c are finite","c2":"vertical tangent or cusp — slope is infinite or undefined on one side"}},{"id":"r3","name":"One-sided derivatives agree","values":{"c1":"left derivative at c equals right derivative at c","c2":"corner — e.g., |x| at 0, where the slopes are −1 and +1"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Derivative techniques", items: [
      { skill: "Differentiate inverse trig functions", href: "/calculus/derivatives/techniques#inverse-trig-derivatives", desc: "A plain $\\arcsin x$, $\\arccos x$, $\\arctan x$ (or their reciprocals).", level: "atomic" },
      { skill: "Differentiate an inverse function", href: "/calculus/derivatives/techniques/inverse-functions", desc: "Get $(f^{-1})'$ from $f'$ without finding $f^{-1}$ explicitly.", level: "composite" },
    ] },
  ],
  hub: { href: "/calculus/derivatives/techniques", label: "All derivative techniques" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/derivatives/special')
const keyWords = [
  "special derivatives",
  "inverse trigonometric derivatives",
  "arcsin derivative",
  "arctan derivative",
  "hyperbolic function derivatives",
  "inverse hyperbolic derivatives",
  "piecewise function derivative",
  "arcsecant derivative",
  "sinh cosh derivative",
  "derivative arccos",
  "tanh derivative",
  "derivative formulas calculus",
  "inverse trig differentiation",
  "special derivative formulas"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation: three algebraic forms shared by cofunction pairs
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Algebraic form (magnitude)</th>
      <th style="${tableHeaders.aggregation}">Cofunction pair</th>
      <th style="${tableHeaders.aggregation}">Why they share the same magnitude</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 ⁄ √(1 − x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin x&nbsp; ↔&nbsp; arccos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin x + arccos x = π ⁄ 2, so the two derivatives sum to zero</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 ⁄ (1 + x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arctan x&nbsp; ↔&nbsp; arccot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arctan x + arccot x = π ⁄ 2, so the two derivatives sum to zero</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 ⁄ (|x| √(x<sup>2</sup> − 1))</td>
      <td style="padding: 12px 15px; color: #34495e;">arcsec x&nbsp; ↔&nbsp; arccsc x</td>
      <td style="padding: 12px 15px; color: #34495e;">arcsec x + arccsc x = π ⁄ 2, so the two derivatives sum to zero</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: piecewise differentiability at a boundary
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Condition at boundary x = c</th>
      <th style="${tableHeaders.aggregation}">What it requires</th>
      <th style="${tableHeaders.aggregation}">Failure mode if violated</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuity at c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the two pieces meet: the left and right values both equal f(c)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">jump discontinuity — no tangent line possible</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One-sided derivatives exist</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both the left-hand and right-hand derivatives at c are finite</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical tangent or cusp — slope is infinite or undefined on one side</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">One-sided derivatives agree</td>
      <td style="padding: 12px 15px; color: #34495e;">left derivative at c equals right derivative at c</td>
      <td style="padding: 12px 15px; color: #34495e;">corner — e.g., |x| at 0, where the slopes are −1 and +1</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: master reference of 15 special derivatives
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Category</th>
      <th style="${tableHeaders.summary}">Function</th>
      <th style="${tableHeaders.summary}">Derivative</th>
      <th style="${tableHeaders.summary}">Domain</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ √(1 − x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x| &lt; 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arccos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 ⁄ √(1 − x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x| &lt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arctan x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ (1 + x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arccot x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 ⁄ (1 + x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsec x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ (|x| √(x<sup>2</sup> − 1))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x| &gt; 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arccsc x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1 ⁄ (|x| √(x<sup>2</sup> − 1))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x| &gt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sinh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cosh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cosh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sinh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tanh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sech<sup>2</sup> x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coth x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−csch<sup>2</sup> x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sech x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−sech x · tanh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">csch x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−csch x · coth x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arcsinh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ √(x<sup>2</sup> + 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse hyperbolic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">arccosh x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ √(x<sup>2</sup> − 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &gt; 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Inverse hyperbolic</td>
      <td style="padding: 12px 15px; color: #34495e;">arctanh x</td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ (1 − x<sup>2</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">|x| &lt; 1</td>
    </tr>
  </tbody>
</table>
`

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

  

//   const sectionsContent = {
//   // ─── /calculus/derivatives/special ────────────────────────────────────────

//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Derivative](!/calculus/definitions#derivative) — the formulas here extend the common derivatives to inverse trig, hyperbolic, and piecewise functions
// - [Differentiability](!/calculus/definitions#differentiability) — piecewise functions require boundary checks`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `Inverse Trigonometric Functions — Arcsine and Arccosine`,
//     content: `
// The derivatives of $\\arcsin x$ and $\\arccos x$ are:

// $$\\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1 - x^2}} \\qquad |x| < 1$$

// $$\\frac{d}{dx}[\\arccos x] = -\\frac{1}{\\sqrt{1 - x^2}} \\qquad |x| < 1$$

// The two derivatives differ only by sign. This follows from the identity $\\arcsin x + \\arccos x = \\frac{\\pi}{2}$: differentiating both sides gives $(\\arcsin x)' + (\\arccos x)' = 0$.

// To derive the arcsine formula: let $y = \\arcsin x$, so $\\sin y = x$ with $y \\in [-\\pi/2, \\pi/2]$. Differentiating implicitly: $\\cos y \\cdot \\frac{dy}{dx} = 1$. Since $y$ lies in the first or fourth quadrant, $\\cos y \\geq 0$, so $\\cos y = \\sqrt{1 - \\sin^2 y} = \\sqrt{1 - x^2}$. Solving gives $\\frac{dy}{dx} = \\frac{1}{\\sqrt{1 - x^2}}$.

// The domain restriction $|x| < 1$ reflects the range of $\\sin y$ on $[-\\pi/2, \\pi/2]$. At $x = \\pm 1$, the denominator vanishes—the graph of $\\arcsin x$ has vertical tangents at its endpoints.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Inverse Trigonometric Functions — Arctangent and Arccotangent`,
//     content: `
// $$\\frac{d}{dx}[\\arctan x] = \\frac{1}{1 + x^2} \\qquad \\qquad \\frac{d}{dx}[\\text{arccot}\\, x] = -\\frac{1}{1 + x^2}$$

// Again the derivatives are negatives of each other, following from $\\arctan x + \\text{arccot}\\, x = \\frac{\\pi}{2}$.

// To derive the arctangent formula: let $y = \\arctan x$, so $\\tan y = x$. Differentiating: $\\sec^2 y \\cdot \\frac{dy}{dx} = 1$. Using the identity $\\sec^2 y = 1 + \\tan^2 y = 1 + x^2$ gives $\\frac{dy}{dx} = \\frac{1}{1 + x^2}$.

// Unlike arcsine and arccosine, arctangent is defined for all real $x$—no domain restriction. The derivative $\\frac{1}{1 + x^2}$ is always positive, confirming that $\\arctan x$ is strictly increasing. As $x \\to \\pm\\infty$, the derivative approaches zero, reflecting the horizontal asymptotes $y = \\pm\\frac{\\pi}{2}$. The function rises everywhere but flattens out at the extremes.

// This derivative appears prominently in [integration](!/calculus/integrals/special): $\\int \\frac{1}{1 + x^2}\\,dx = \\arctan x + C$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Inverse Trigonometric Functions — Arcsecant and Arccosecant`,
//     content: `
// $$\\frac{d}{dx}[\\text{arcsec}\\, x] = \\frac{1}{|x|\\sqrt{x^2 - 1}} \\qquad |x| > 1$$

// $$\\frac{d}{dx}[\\text{arccsc}\\, x] = -\\frac{1}{|x|\\sqrt{x^2 - 1}} \\qquad |x| > 1$$

// The derivation for arcsecant: let $y = \\text{arcsec}\\, x$, so $\\sec y = x$. Differentiating: $\\sec y \\tan y \\cdot \\frac{dy}{dx} = 1$. Since $\\sec y = x$ and $\\tan y = \\pm\\sqrt{\\sec^2 y - 1} = \\pm\\sqrt{x^2 - 1}$, the sign depends on the quadrant. The absolute value $|x|$ in the formula resolves this: $\\sec y \\tan y = |x|\\sqrt{x^2 - 1}$ across the full domain.

// These derivatives are less frequently encountered than the arcsine and arctangent versions. They appear primarily in integrals of the form $\\int \\frac{1}{x\\sqrt{x^2 - 1}}\\,dx$ and in problems involving [trigonometric substitution](!/calculus/integrals/techniques).

// The domain $|x| > 1$ reflects the range of secant: $\\sec y$ never takes values between $-1$ and $1$.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Patterns in Inverse Trigonometric Derivatives`,
//     content: `
// The six inverse trigonometric derivatives organize into three pairs, each pair summing to zero:

// $(\\arcsin x)' + (\\arccos x)' = 0$, both involving $\\frac{1}{\\sqrt{1 - x^2}}$

// $(\\arctan x)' + (\\text{arccot}\\, x)' = 0$, both involving $\\frac{1}{1 + x^2}$

// $(\\text{arcsec}\\, x)' + (\\text{arccsc}\\, x)' = 0$, both involving $\\frac{1}{|x|\\sqrt{x^2 - 1}}$

// Each pair shares the same magnitude because the two functions in each pair sum to a constant ($\\frac{\\pi}{2}$). The cofunction always carries the negative sign—the same pattern seen in the [common trigonometric derivatives](!/calculus/derivatives/common) where $\\cos$, $\\cot$, and $\\csc$ derivatives are negative.

// Two distinct algebraic forms appear: $\\sqrt{1 - x^2}$ for the sine/cosine pair, $1 + x^2$ for the tangent/cotangent pair, and $|x|\\sqrt{x^2 - 1}$ for the secant/cosecant pair. These three expressions reappear in integration, where recognizing them triggers the corresponding inverse trigonometric antiderivative. The table below collects the three algebraic forms alongside their cofunction pairs and the identity that explains why each pair shares the same magnitude.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Hyperbolic Functions`,
//     content: `
// The hyperbolic functions are defined through exponentials:

// $$\\sinh x = \\frac{e^x - e^{-x}}{2} \\qquad \\cosh x = \\frac{e^x + e^{-x}}{2} \\qquad \\tanh x = \\frac{\\sinh x}{\\cosh x}$$

// Their derivatives parallel the trigonometric pattern:

// $$\\frac{d}{dx}[\\sinh x] = \\cosh x \\qquad \\qquad \\frac{d}{dx}[\\cosh x] = \\sinh x$$

// $$\\frac{d}{dx}[\\tanh x] = \\text{sech}^2\\, x \\qquad \\qquad \\frac{d}{dx}[\\coth x] = -\\text{csch}^2\\, x$$

// $$\\frac{d}{dx}[\\text{sech}\\, x] = -\\text{sech}\\, x \\tanh x \\qquad \\qquad \\frac{d}{dx}[\\text{csch}\\, x] = -\\text{csch}\\, x \\coth x$$

// The critical difference from trigonometric derivatives: $(\\cosh x)' = \\sinh x$ carries no negative sign, whereas $(\\cos x)' = -\\sin x$ does. This single sign difference propagates through all six formulas.

// Each derivative is verified directly by differentiating the exponential definitions. For $\\sinh x$: $\\frac{d}{dx}\\left[\\frac{e^x - e^{-x}}{2}\\right] = \\frac{e^x + e^{-x}}{2} = \\cosh x$. No special limits or implicit differentiation are needed—the [exponential derivative](!/calculus/derivatives/common) does all the work.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Inverse Hyperbolic Functions`,
//     content: `
// The inverse hyperbolic functions have derivatives that resemble the inverse trigonometric ones with sign changes under the radical:

// $$\\frac{d}{dx}[\\text{arcsinh}\\, x] = \\frac{1}{\\sqrt{x^2 + 1}} \\qquad \\qquad \\frac{d}{dx}[\\text{arccosh}\\, x] = \\frac{1}{\\sqrt{x^2 - 1}}, \\quad x > 1$$

// $$\\frac{d}{dx}[\\text{arctanh}\\, x] = \\frac{1}{1 - x^2}, \\quad |x| < 1$$

// Compare with inverse trigonometric derivatives: $\\sqrt{1 - x^2}$ becomes $\\sqrt{x^2 + 1}$ or $\\sqrt{x^2 - 1}$, and $1 + x^2$ becomes $1 - x^2$. The signs inside the expressions flip.

// These derivatives can be established through implicit differentiation or through the logarithmic representations. For instance, $\\text{arcsinh}\\, x = \\ln(x + \\sqrt{x^2 + 1})$. Differentiating this logarithmic form directly using the chain rule confirms $\\frac{1}{\\sqrt{x^2 + 1}}$.

// Inverse hyperbolic derivatives appear in integration: $\\int \\frac{1}{\\sqrt{x^2 + 1}}\\,dx = \\text{arcsinh}\\, x + C$ and $\\int \\frac{1}{\\sqrt{x^2 - 1}}\\,dx = \\text{arccosh}\\, x + C$ provide alternatives to trigonometric substitution for certain radical integrals.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Piecewise Functions`,
//     content: `
// A piecewise function uses different formulas on different intervals. On each interval's interior, standard [differentiation rules](!/calculus/derivatives/rules) apply to the governing formula. The derivative of the piecewise function is itself piecewise—computed piece by piece.

// The challenge lies at the boundaries. At a point $x = c$ where the formula changes, the derivative exists only if three conditions hold: the function is continuous at $c$ (the pieces connect), the left-hand derivative exists, and the right-hand derivative exists and equals the left-hand derivative.

// Consider $f(x) = x^2$ for $x \\leq 1$ and $f(x) = 2x - 1$ for $x > 1$. Continuity at $x = 1$: $f(1) = 1$ from the left, $2(1) - 1 = 1$ from the right—they match. Left derivative at $1$: $\\frac{d}{dx}[x^2]\\big|_{x=1} = 2$. Right derivative at $1$: $\\frac{d}{dx}[2x - 1]\\big|_{x=1} = 2$. Both derivatives match, so $f'(1) = 2$.

// If either continuity fails or the one-sided derivatives disagree, the function is not [differentiable](!/calculus/derivatives/differentiability) at that boundary. The absolute value function $|x|$ is the canonical example: continuous at $x = 0$, but left derivative $-1$ and right derivative $+1$ do not match. The table below names each of the three boundary conditions, what it requires, and the failure mode that appears when it is violated.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Summary of Special Derivatives`,
//     content: `
// The complete set of special derivative formulas:

// $$\\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1-x^2}} \\qquad \\frac{d}{dx}[\\arccos x] = -\\frac{1}{\\sqrt{1-x^2}}$$

// $$\\frac{d}{dx}[\\arctan x] = \\frac{1}{1+x^2} \\qquad \\frac{d}{dx}[\\text{arccot}\\, x] = -\\frac{1}{1+x^2}$$

// $$\\frac{d}{dx}[\\text{arcsec}\\, x] = \\frac{1}{|x|\\sqrt{x^2-1}} \\qquad \\frac{d}{dx}[\\text{arccsc}\\, x] = -\\frac{1}{|x|\\sqrt{x^2-1}}$$

// $$\\frac{d}{dx}[\\sinh x] = \\cosh x \\qquad \\frac{d}{dx}[\\cosh x] = \\sinh x$$

// $$\\frac{d}{dx}[\\tanh x] = \\text{sech}^2\\, x \\qquad \\frac{d}{dx}[\\coth x] = -\\text{csch}^2\\, x$$

// $$\\frac{d}{dx}[\\text{sech}\\, x] = -\\text{sech}\\, x\\tanh x \\qquad \\frac{d}{dx}[\\text{csch}\\, x] = -\\text{csch}\\, x\\coth x$$

// $$\\frac{d}{dx}[\\text{arcsinh}\\, x] = \\frac{1}{\\sqrt{x^2+1}} \\qquad \\frac{d}{dx}[\\text{arccosh}\\, x] = \\frac{1}{\\sqrt{x^2-1}}$$

// $$\\frac{d}{dx}[\\text{arctanh}\\, x] = \\frac{1}{1-x^2}$$

// Together with the [common derivatives](!/calculus/derivatives/common), these formulas cover every standard function encountered in calculus. Recognizing the algebraic forms—$\\sqrt{1-x^2}$, $1+x^2$, $\\sqrt{x^2 \\pm 1}$, $1-x^2$—is equally important for integration, where these expressions signal inverse trigonometric or inverse hyperbolic antiderivatives. The table below assembles all 15 formulas as a single reference card, organized by category and including the domain on which each derivative is valid.
// `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// formulas-optimized: v1 | 2026-06-09 | 15 callouts (obj1, obj2, obj3, obj5, obj6)
// Concept introduction (section 1, "Inverse Trigonometric Functions —
// Arcsine and Arccosine") — template A, definition last. Running instance:
// the slope of arcsin at x = 0, 0.6, 0.8 and 0.99, read through sin y = x.
// Old obj1 text is kept in sectionsContent.obj1, unused; its six passages,
// two formula boxes and link, pitfall, the arcsin demo frame and its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciArcTable = ciTableOpen(['x', 'y = arcsin x', 'cos y = √(1 − x²)', 'slope 1 ÷ cos y']) +
  ciRow(['0', '0', '1', '1']) +
  ciRow(['0.6', '0.6435', '0.8', '1.25'], { shade: true }) +
  ciRow(['0.8', '0.9273', '0.6', 'about 1.67']) +
  ciRow(['0.99', '1.4293', 'about 0.141', 'about 7.09'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/derivatives/special ────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
- [Derivative](!/calculus/definitions#derivative) — the formulas here extend the common derivatives to inverse trig, hyperbolic, and piecewise functions
- [Differentiability](!/calculus/definitions#differentiability) — piecewise functions require boundary checks`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Inverse Trigonometric Functions — Arcsine and Arccosine`,
    content: `
The derivatives of $\\arcsin x$ and $\\arccos x$ are:

@academic[formula_callout:Derivative of Arcsine
$$\\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1 - x^2}}$$
/calculus/formulas#derivative_of_arcsine]@

@academic[formula_callout:Derivative of Arccosine
$$\\frac{d}{dx}[\\arccos x] = -\\frac{1}{\\sqrt{1 - x^2}}$$
/calculus/formulas#derivative_of_arccosine]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

The two derivatives differ only by sign. This follows from the identity $\\arcsin x + \\arccos x = \\frac{\\pi}{2}$: differentiating both sides gives $(\\arcsin x)' + (\\arccos x)' = 0$.

To derive the arcsine formula: let $y = \\arcsin x$, so $\\sin y = x$ with $y \\in [-\\pi/2, \\pi/2]$. Differentiating implicitly: $\\cos y \\cdot \\frac{dy}{dx} = 1$. Since $y$ lies in the first or fourth quadrant, $\\cos y \\geq 0$, so $\\cos y = \\sqrt{1 - \\sin^2 y} = \\sqrt{1 - x^2}$. Solving gives $\\frac{dy}{dx} = \\frac{1}{\\sqrt{1 - x^2}}$.

The domain restriction $|x| < 1$ reflects the range of $\\sin y$ on $[-\\pi/2, \\pi/2]$. At $x = \\pm 1$, the denominator vanishes—the graph of $\\arcsin x$ has vertical tangents at its endpoints.

@academic[pitfall,aside:true,width:35%:Forgetting the chain rule
Writing $\\frac{1}{\\sqrt{1 - 4x^2}}$ for the derivative of $\\arcsin(2x)$ leaves out the derivative of the inner $2x$. The chain rule gives $\\frac{d}{dx}[\\arcsin(2x)] = \\frac{2}{\\sqrt{1 - 4x^2}}$.
[Read more](!#pitfall-forgetting-the-chain-rule)]@

The formulas are stated for the bare variable $x$, but in practice the argument of $\\arcsin$ or $\\arccos$ is often an expression such as $2x$, $x^2$ or $e^x$. The formula is then evaluated at that inner expression, and the [chain rule](!/calculus/derivatives/rules#7) links the result to the rate at which the inner expression changes. The same holds for every formula on this page.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Inverse Trigonometric Functions — Arctangent and Arccotangent`,
    content: ``,
  contentAfterRule1: ``,
  contentAfterRule1AfterRule2: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

Again the derivatives are negatives of each other, following from $\\arctan x + \\text{arccot}\\, x = \\frac{\\pi}{2}$.


To derive the arctangent formula: let $y = \\arctan x$, so $\\tan y = x$. Differentiating: $\\sec^2 y \\cdot \\frac{dy}{dx} = 1$. Using the identity $\\sec^2 y = 1 + \\tan^2 y = 1 + x^2$ gives $\\frac{dy}{dx} = \\frac{1}{1 + x^2}$.`,
    afterProof: `Unlike arcsine and arccosine, arctangent is defined for all real $x$—no domain restriction. The derivative $\\frac{1}{1 + x^2}$ is always positive, confirming that $\\arctan x$ is strictly increasing. As $x \\to \\pm\\infty$, the derivative approaches zero, reflecting the horizontal asymptotes $y = \\pm\\frac{\\pi}{2}$. The function rises everywhere but flattens out at the extremes.

This derivative appears prominently in [integration](!/calculus/integrals/special): $\\int \\frac{1}{1 + x^2}\\,dx = \\arctan x + C$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Inverse Trigonometric Functions — Arcsecant and Arccosecant`,
    content: ``,
  contentAfterRule3: ``,
  contentAfterRule3AfterRule4: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the absolute value
Using $\\frac{1}{x\\sqrt{x^2 - 1}}$ gives the slope $-\\frac{1}{2\\sqrt{3}} \\approx -0.289$ at $x = -2$. But $\\operatorname{arcsec} x$ rises on both parts of its domain, and the formula with $|x|$ gives $\\frac{1}{2\\sqrt{3}} \\approx 0.289$.
[Read more](!#pitfall-dropping-the-absolute-value)]@

The derivation for arcsecant: let $y = \\text{arcsec}\\, x$, so $\\sec y = x$. Differentiating: $\\sec y \\tan y \\cdot \\frac{dy}{dx} = 1$. Since $\\sec y = x$ and $\\tan y = \\pm\\sqrt{\\sec^2 y - 1} = \\pm\\sqrt{x^2 - 1}$, the sign depends on the quadrant. The absolute value $|x|$ in the formula resolves this: $\\sec y \\tan y = |x|\\sqrt{x^2 - 1}$ across the full domain.`,
    afterProof: `These derivatives are less frequently encountered than the arcsine and arctangent versions. They appear primarily in integrals of the form $\\int \\frac{1}{x\\sqrt{x^2 - 1}}\\,dx$ and in problems involving [trigonometric substitution](!/calculus/integrals/techniques).

The domain $|x| > 1$ reflects the range of secant: $\\sec y$ never takes values between $-1$ and $1$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Patterns in Inverse Trigonometric Derivatives`,
    content: `
The six inverse trigonometric derivatives organize into three pairs, each pair summing to zero:

$(\\arcsin x)' + (\\arccos x)' = 0$, both involving $\\frac{1}{\\sqrt{1 - x^2}}$

$(\\arctan x)' + (\\text{arccot}\\, x)' = 0$, both involving $\\frac{1}{1 + x^2}$

$(\\text{arcsec}\\, x)' + (\\text{arccsc}\\, x)' = 0$, both involving $\\frac{1}{|x|\\sqrt{x^2 - 1}}$

Each pair shares the same magnitude because the two functions in each pair sum to a constant ($\\frac{\\pi}{2}$). The cofunction always carries the negative sign—the same pattern seen in the [common trigonometric derivatives](!/calculus/derivatives/common) where $\\cos$, $\\cot$, and $\\csc$ derivatives are negative.

Three distinct algebraic forms appear: $\\sqrt{1 - x^2}$ for the sine/cosine pair, $1 + x^2$ for the tangent/cotangent pair, and $|x|\\sqrt{x^2 - 1}$ for the secant/cosecant pair. These three expressions reappear in integration, where recognizing them triggers the corresponding inverse trigonometric antiderivative. The table below collects the three algebraic forms alongside their cofunction pairs and the identity that explains why each pair shares the same magnitude.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Hyperbolic Functions`,
    content: `
The hyperbolic functions are defined through exponentials:

@academic[formula_callout:Hyperbolic Functions
$$\\sinh x = \\frac{e^x - e^{-x}}{2} \\qquad \\cosh x = \\frac{e^x + e^{-x}}{2} \\qquad \\tanh x = \\frac{\\sinh x}{\\cosh x}$$]@

Their derivatives parallel the trigonometric pattern:`,
  contentAfterRule5: ``,
  contentAfterRule5AfterRule6: ``,
  contentAfterRule5AfterRule6AfterRule7: ``,
  contentAfterRule5AfterRule6AfterRule7AfterRule8: ``,
  contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9: ``,
  contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9AfterRule10: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

The critical difference from trigonometric derivatives: $(\\cosh x)' = \\sinh x$ carries no negative sign, whereas $(\\cos x)' = -\\sin x$ does. The same sign difference shows up in $(\\operatorname{sech} x)' = -\\operatorname{sech} x \\tanh x$, against $(\\sec x)' = \\sec x \\tan x$; $\\sinh$, $\\tanh$, $\\coth$ and $\\operatorname{csch}$ keep the trigonometric signs.

@academic[pitfall,aside:true,width:35%:Copying the sign of sec x
Taking over $(\\sec x)' = \\sec x \\tan x$ gives $(\\operatorname{sech} x)' = \\operatorname{sech} x \\tanh x$, positive for $x > 0$. But $\\operatorname{sech} x = \\frac{1}{\\cosh x}$ falls there as $\\cosh x$ grows; the derivative is $-\\operatorname{sech} x \\tanh x$.
[Read more](!#pitfall-copying-the-sign-of-sec-x)]@

Each derivative is verified directly by differentiating the exponential definitions. For $\\sinh x$: $\\frac{d}{dx}\\left[\\frac{e^x - e^{-x}}{2}\\right] = \\frac{e^x + e^{-x}}{2} = \\cosh x$. No special limits or implicit differentiation are needed—the [exponential derivative](!/calculus/derivatives/common) does all the work.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Inverse Hyperbolic Functions`,
    content: `
The inverse hyperbolic functions have derivatives that resemble the inverse trigonometric ones with sign changes under the radical:`,
  contentAfterRule11: ``,
  contentAfterRule11AfterRule12: ``,
  contentAfterRule11AfterRule12AfterRule13: `
@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@


Compare with inverse trigonometric derivatives: $\\sqrt{1 - x^2}$ becomes $\\sqrt{x^2 + 1}$ or $\\sqrt{x^2 - 1}$, and $1 + x^2$ becomes $1 - x^2$. The signs inside the expressions flip.

These derivatives can be established through implicit differentiation or through the logarithmic representations. For instance, $\\text{arcsinh}\\, x = \\ln(x + \\sqrt{x^2 + 1})$. Differentiating this logarithmic form directly using the chain rule confirms $\\frac{1}{\\sqrt{x^2 + 1}}$.

Inverse hyperbolic derivatives appear in integration: $\\int \\frac{1}{\\sqrt{x^2 + 1}}\\,dx = \\text{arcsinh}\\, x + C$ and $\\int \\frac{1}{\\sqrt{x^2 - 1}}\\,dx = \\text{arccosh}\\, x + C$ provide alternatives to trigonometric substitution for certain radical integrals.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Piecewise Functions`,
    content: `
A piecewise function uses different formulas on different intervals. On each interval's interior, standard [differentiation rules](!/calculus/derivatives/rules) apply to the governing formula. The derivative of the piecewise function is itself piecewise—computed piece by piece.

The challenge lies at the boundaries.

@academic[fact,id:piecewise-derivative-conditions:A piecewise function needs matching pieces to have a derivative
Differentiating each piece separately seems to give the derivative everywhere. A derivative at $c$ forces continuity at $c$, and it is the common value of the two one-sided derivatives. So the pieces must meet, and their slopes at $c$ must agree.
---
builton: Differentiability | /calculus/definitions#differentiability
summary: At a break point, continuity and equal one-sided derivatives are both needed.]@

@academic[example:Example
Consider $f(x) = x^2$ for $x \\leq 1$ and $f(x) = 2x - 1$ for $x > 1$. Continuity at $x = 1$: $f(1) = 1$ from the left, $2(1) - 1 = 1$ from the right—they match. Left derivative at $1$: $\\frac{d}{dx}[x^2]\\big|_{x=1} = 2$. Right derivative at $1$: $\\frac{d}{dx}[2x - 1]\\big|_{x=1} = 2$. Both derivatives match, so $f'(1) = 2$.]@

@academic[pitfall,aside:true,width:35%:Comparing slopes without checking continuity
For $f(x) = x^2$ when $x \\leq 1$ and $f(x) = 2x$ when $x > 1$, both pieces have slope $2$ at $x = 1$, which suggests $f'(1) = 2$. But the pieces give the values $1$ and $2$ there: the graph jumps, and $f'(1)$ does not exist.
[Read more](!#pitfall-comparing-slopes-without-checking-continuity)]@

If either continuity fails or the one-sided derivatives disagree, the function is not [differentiable](!/calculus/derivatives/differentiability) at that boundary. The absolute value function $|x|$ is the canonical example: continuous at $x = 0$, but left derivative $-1$ and right derivative $+1$ do not match. The table below names each of the three boundary conditions, what it requires, and the failure mode that appears when it is violated.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Summary of Special Derivatives`,
    content: `The complete set of special derivative formulas:

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1-x^2}} \\qquad \\frac{d}{dx}[\\arccos x] = -\\frac{1}{\\sqrt{1-x^2}}$$]@

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\arctan x] = \\frac{1}{1+x^2} \\qquad \\frac{d}{dx}[\\text{arccot}\\, x] = -\\frac{1}{1+x^2}$$]@

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\text{arcsec}\\, x] = \\frac{1}{|x|\\sqrt{x^2-1}} \\qquad \\frac{d}{dx}[\\text{arccsc}\\, x] = -\\frac{1}{|x|\\sqrt{x^2-1}}$$]@

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\sinh x] = \\cosh x \\qquad \\frac{d}{dx}[\\cosh x] = \\sinh x$$]@

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\tanh x] = \\text{sech}^2\\, x \\qquad \\frac{d}{dx}[\\coth x] = -\\text{csch}^2\\, x$$]@

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\text{sech}\\, x] = -\\text{sech}\\, x\\tanh x \\qquad \\frac{d}{dx}[\\text{csch}\\, x] = -\\text{csch}\\, x\\coth x$$]@

@academic[formula_callout:Summary of Special Derivatives
$$\\frac{d}{dx}[\\text{arcsinh}\\, x] = \\frac{1}{\\sqrt{x^2+1}} \\qquad \\frac{d}{dx}[\\text{arccosh}\\, x] = \\frac{1}{\\sqrt{x^2-1}}$$]@

@academic[formula_callout:Derivative of Inverse Hyperbolic Tangent
$$\\frac{d}{dx}[\\text{arctanh}\\, x] = \\frac{1}{1-x^2}$$
/calculus/formulas#derivative_of_inverse_hyperbolic_tangent]@

@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@

Together with the [common derivatives](!/calculus/derivatives/common), these formulas cover every standard function encountered in calculus. Recognizing the algebraic forms—$\\sqrt{1-x^2}$, $1+x^2$, $\\sqrt{x^2 \\pm 1}$, $1-x^2$—is equally important for integration, where these expressions signal inverse trigonometric or inverse hyperbolic antiderivatives.

The summary sorts all fifteen formulas into three families, two formulas to a line, and the buttons above the cards show one family at a time. Each formula carries the domain on which it is valid, a short note comparing it with its partner or its trigonometric relative, and a link to the section that derives it.

The inverse trigonometric family pairs arcsine with arccosine, arctangent with arccotangent and arcsecant with arccosecant, each partner differing only in sign. The hyperbolic family follows the six trigonometric rules with a few sign changes, and the inverse hyperbolic family closes with the three derivatives of inverse hyperbolic sine, cosine and tangent.`,
    formulaSheetAfter: `When one of these derivatives slips from memory, its partner on the same line and its trigonometric relative usually bring it back. Checking the domain before using a formula matters just as much, since most of them hold only on part of the real line.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Four mistakes cause many of the wrong answers when these formulas are used. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip leaves out a piece of a special derivative. $\\arcsin(2x)$ needs the chain-rule factor $2$, the arcsecant derivative has $|x|$ in its denominator, $\\operatorname{sech} x$ has derivative $-\\operatorname{sech} x \\tanh x$, unlike $\\sec x$, and a piecewise function must be continuous before its slopes are compared. Checking the sign of the answer at a negative input, or putting the boundary value into both pieces, catches each slip.`,
    link: '',
  },
};



const introContent = {
  id: `intro`,
  title: `Derivatives That Require Deeper Techniques`,
  content: `
The [common derivatives](!/calculus/derivatives/common) cover polynomials, trigonometric functions, exponentials, and logarithms. Beyond these lie function families whose derivatives are less immediately obvious and harder to rederive on the spot. Inverse trigonometric functions produce algebraic expressions involving square roots. Hyperbolic functions mirror their trigonometric counterparts with subtle sign differences. Piecewise functions demand separate treatment on each interval with careful attention at boundaries.

Most of these derivatives are established through [implicit differentiation or the inverse function formula](!/calculus/derivatives/techniques) rather than direct computation from the limit definition. Understanding the derivation builds insight; memorizing the result builds speed. Both matter.
`
};


// FAQ pass: formula-library page — descriptive category headings, so
// formula-shaped queries survive. Cut the pattern question (its own h2) and
// the piecewise-boundary one, now owned by the differentiability page. Kept
// and extended arcsin and arctan; added the |x| in arcsec, the cosh sign
// contrast, and arcsinh so the inverse-hyperbolic section is represented.
// FAQ pass 2026-10-31: rewrote the last sentence of obj4 — "propagates
// through all six" was loose: only cosh and sech change sign against cos and
// sec; the other four keep the trigonometric signs. Added the chain rule on
// arcsin(2x) (pitfall box), the arctangent series for pi (fact box) and
// arctanh in the Mercator map (fact box). Pattern and piecewise questions
// stay cut.
const faqQuestions = {
  obj1: {
    question: "What is the derivative of arcsin x?",
    answer: "The derivative of arcsin x is 1/√(1 − x²), valid for |x| < 1. Set y = arcsin x so that sin y = x, differentiate implicitly to get cos y · dy/dx = 1, and use cos y = √(1 − sin²y), positive because y lies in [−π/2, π/2]. At x = ±1 the denominator vanishes, which is why the graph has vertical tangents at its endpoints.",
    sectionId: "1"
  },
  obj2: {
    question: "What is the derivative of arctan x?",
    answer: "The derivative of arctan x is 1/(1 + x²), valid for every real x — unlike arcsine, there is no domain restriction. Set y = arctan x so tan y = x, differentiate to get sec²y · dy/dx = 1, then use sec²y = 1 + tan²y = 1 + x². The result is always positive, so arctan x is strictly increasing.",
    sectionId: "2"
  },
  obj3: {
    question: "Why does the derivative of arcsec x have an absolute value?",
    answer: "Because the sign of tan y depends on the quadrant. Setting y = arcsec x gives sec y · tan y · dy/dx = 1, and tan y = ±√(x² − 1) — positive on one branch of the domain, negative on the other. Writing sec y · tan y as |x|√(x² − 1) makes a single formula correct across the whole domain |x| > 1.",
    sectionId: "3"
  },
  obj4: {
    question: "Why is the derivative of cosh x positive when the derivative of cos x is negative?",
    answer: "Because the hyperbolic functions are built from e^x and e^(−x) rather than from rotation. Differentiating cosh x = (e^x + e^(−x))/2 gives (e^x − e^(−x))/2, which is sinh x — no sign flip appears anywhere. The trigonometric minus sign comes from the circle; the hyperbola produces none. The same difference shows up in sech x, whose derivative −sech x tanh x carries a minus sign where sec x tan x does not; sinh, tanh, coth and csch keep the trigonometric signs.",
    sectionId: "5"
  },
  obj5: {
    question: "What is the derivative of arcsinh x?",
    answer: "The derivative of arcsinh x is 1/√(x² + 1), valid for all real x. Compare arcsin, whose derivative is 1/√(1 − x²): the signs inside the radical flip, which is the general relationship between inverse trigonometric and inverse hyperbolic derivatives. It follows from the logarithmic form arcsinh x = ln(x + √(x² + 1)) differentiated by the chain rule.",
    sectionId: "6"
  },
  obj6: {
    question: "What is the derivative of arcsin(2x)?",
    answer: "It is $\\frac{2}{\\sqrt{1 - 4x^2}}$, for $|x| < \\frac{1}{2}$. Put the inner $2x$ into the arcsine formula and then multiply by its derivative, $2$: with $u = 2x$, $\\frac{d}{dx}[\\arcsin u] = \\frac{u'}{\\sqrt{1 - u^2}}$. Leaving out the factor $2$ gives half the true slope. At $x = 0.25$ the slope is $\\frac{2}{\\sqrt{0.75}} \\approx 2.309$, not $1.155$. Every formula on this page works this way.",
    sectionId: "1"
  },
  obj7: {
    question: "How does the derivative of arctan x give a formula for pi?",
    answer: "Expand the derivative as a geometric series, $\\frac{1}{1 + x^2} = 1 - x^2 + x^4 - \\cdots$, and undo the derivative term by term: $\\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\cdots$. At $x = 1$ this gives $\\frac{\\pi}{4} = 1 - \\frac{1}{3} + \\frac{1}{5} - \\cdots$, found by Madhava around 1400 and by Gregory and Leibniz in the 1670s. It converges slowly: a thousand terms still leave $\\pi$ off by about $0.001$.",
    sectionId: "2"
  },
  obj8: {
    question: "What does arctanh have to do with the Mercator map?",
    answer: "The Mercator map places latitude $\\varphi$ at height $\\operatorname{arctanh}(\\sin \\varphi)$, measured in Earth radii. By the chain rule its rate of growth is $\\frac{\\cos \\varphi}{1 - \\sin^2 \\varphi} = \\sec \\varphi$, exactly the factor by which the map stretches east-west at that latitude. Stretching north-south by the same factor keeps small shapes in their true proportions, which is why the map preserves angles and why Greenland looks so large.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Special Derivatives",
    "description": "Derivatives of inverse trigonometric, hyperbolic, inverse hyperbolic, and piecewise functions. Complete formulas with derivations for arcsin, arctan, sinh, cosh, and more.",
    "url": "https://www.learnmathclass.com/calculus/derivatives/special",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "High School, College",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Special Derivatives"
    },
    "teaches": [
      "Derivatives of arcsin, arccos via implicit differentiation",
      "Derivatives of arctan, arccot, arcsec, arccsc",
      "Cofunction pairing patterns in inverse trig derivatives",
      "Hyperbolic function derivatives from exponential definitions",
      "Inverse hyperbolic derivatives and logarithmic forms",
      "Piecewise function differentiation at boundary points"
    ],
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
    "dateModified": new Date().toISOString()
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
        "name": "Calculus",
        "item": "https://www.learnmathclass.com/calculus"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Special Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives/special"
      }
    ]
  }
}

 

  const fpArcsin = { kind: 'pieces', svgTitle: 'arcsin x and its derivative 1/sqrt(1 - x^2): the derivative blows up at x = -1 and x = 1 where arcsin has vertical tangents', xRange: [-1.5, 1.5], yRange: [-2, 4],
    pieces: [
      { fn: Math.asin, from: -1, to: 1, ends: ['closed', 'closed'], color: 'f', label: { text: 'arcsin x', x: -0.55, y: Math.asin(-0.55), pos: 'se' } },
      { fn: (x) => 1 / Math.sqrt(1 - x * x), from: -0.97, to: 0.97, ends: [null, null], color: 'r' },
    ],
    vlines: [{ x: -1 }, { x: 1 }],
    notes: [{ x: -1.45, y: 3.6, text: 'slope → ∞ at x = ±1', pos: 'e', color: 'r' }, { x: -0.5, y: 1.55, text: 'f′(x) = 1/√(1 − x²)', pos: 'e', color: 'r' }],
    caption: 'arcsin x turns vertical at ±1, where its derivative blows up' };
  const fpArctan = { kind: 'pieces', svgTitle: 'arctan x rises everywhere between the asymptotes y = -pi/2 and pi/2; its derivative 1/(1 + x^2) is positive and tends to 0', xRange: [-6, 6], yRange: [-2, 2],
    pieces: [
      { fn: () => Math.PI / 2, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-6, 6]], label: { text: 'y = π/2', x: -5.8, y: Math.PI / 2, pos: 'ne' } },
      { fn: () => -Math.PI / 2, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-6, 6]], label: { text: 'y = −π/2', x: 4.2, y: -Math.PI / 2, pos: 'ne' } },
      { fn: Math.atan, from: -6, to: 6, ends: [null, null], color: 'f', label: { text: 'arctan x', x: 2.5, y: Math.atan(2.5), pos: 'se' } },
      { fn: (x) => 1 / (1 + x * x), from: -6, to: 6, ends: [null, null], color: 'r', label: { text: '1/(1 + x²)', x: -3.4, y: 1 / (1 + 3.4 * 3.4), pos: 'n' } },
    ],
    caption: 'Positive derivative fading to 0: arctan rises toward ±π/2' };
  const fpSmoothJoin = { kind: 'pieces', svgTitle: 'x^2 for x <= 1 and 2x - 1 for x > 1 meet at (1, 1) with the same slope 2: the join is smooth', xRange: [-1, 3], yRange: [-1, 5],
    pieces: [
      { fn: (x) => x * x, from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[1, 2.2]] },
      { fn: (x) => 2 * x - 1, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-0.2, 1]] },
      { fn: (x) => x * x, from: -1, to: 1, ends: [null, 'closed'], color: 'f' },
      { fn: (x) => 2 * x - 1, from: 1, to: 3, ends: ['open', null], color: 'r', label: { text: '2x − 1 (x > 1)', x: 2.3, y: 3.6, pos: 'se' } },
    ],
    notes: [{ x: 1.15, y: 0.6, text: 'both pieces: value 1, slope 2 at x = 1', pos: 'e', color: 'r' }, { x: -0.95, y: 2.0, text: 'x² (x ≤ 1)', pos: 'e', color: 'f' }],
    caption: 'Same value and same slope at the boundary: f′(1) = 2 exists' };
  const conceptIntroFigures = {
    arcTable: ciArcTable,
  };

  const demoUnits = {
    arcsin: demoUnitFrame({
      svg: renderFunctionPlotV4(fpArcsin),
      caption: 'arcsin x and its derivative',
      text: 'The blue curve is arcsin x on its domain [&#8722;1, 1]; the amber curve is its derivative 1/&#8730;(1 &#8722; x&#178;). In the middle the derivative is close to 1 and the graph rises like a line through the origin. Toward x = &#177;1 the denominator &#8730;(1 &#8722; x&#178;) shrinks to 0, the derivative grows without bound, and the graph of arcsin x turns vertical at its endpoints.',
    }),
    arctan: demoUnitFrame({
      svg: renderFunctionPlotV4(fpArctan),
      caption: 'arctan x and its derivative',
      text: 'The derivative 1/(1 + x&#178;) is positive for every x, so arctan x rises everywhere. It is largest, 1, at x = 0, where the graph is steepest, and it fades toward 0 in both directions, so the graph flattens against the dashed asymptotes y = &#177;&#960;/2 without ever reaching them.',
    }),
    smoothJoin: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSmoothJoin),
      caption: 'A boundary where the pieces join smoothly',
      text: 'The section&#8217;s f(x) = x&#178; for x &#8804; 1 and 2x &#8722; 1 for x &gt; 1. Both pieces give the value 1 at x = 1, so the graph is unbroken, and both have slope 2 there. The dashed lines continue each piece past the boundary: the line 2x &#8722; 1 is exactly the tangent to x&#178; at x = 1. Same value and same slope from both sides means f&#8242;(1) = 2 exists.',
    }),
  };

  const specialDerivativesOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Fifteen derivatives in three families',
    preface: 'The special derivatives come from three families: the inverse trigonometric, the hyperbolic and the inverse hyperbolic functions. Each entry shows the derivative and where it holds.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Watch the domain',
    conclusion: 'Inverse functions bring square roots and restricted domains; the hyperbolic derivatives mirror the trigonometric ones with sign changes.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Special derivatives', children: [
        { id: 'it', name: 'Inverse trigonometric', children: [
          { id: 'it1', name: 'arcsin x', def: '|x| < 1', example: '1 / √(1 − x²)' },
          { id: 'it2', name: 'arccos x', def: '|x| < 1', example: '−1 / √(1 − x²)' },
          { id: 'it3', name: 'arctan x', def: 'all real x', example: '1 / (1 + x²)' },
          { id: 'it4', name: 'arccot x', def: 'all real x', example: '−1 / (1 + x²)' },
          { id: 'it5', name: 'arcsec x', def: '|x| > 1', example: '1 / (|x| √(x² − 1))' },
          { id: 'it6', name: 'arccsc x', def: '|x| > 1', example: '−1 / (|x| √(x² − 1))' },
        ] },
        { id: 'h', name: 'Hyperbolic', children: [
          { id: 'h1', name: 'sinh x', def: 'all real x', example: 'cosh x' },
          { id: 'h2', name: 'cosh x', def: 'all real x', example: 'sinh x' },
          { id: 'h3', name: 'tanh x', def: 'all real x', example: 'sech² x' },
          { id: 'h4', name: 'coth x', def: 'x ≠ 0', example: '−csch² x' },
          { id: 'h5', name: 'sech x', def: 'all real x', example: '−sech x · tanh x' },
          { id: 'h6', name: 'csch x', def: 'x ≠ 0', example: '−csch x · coth x' },
        ] },
        { id: 'ih', name: 'Inverse hyperbolic', children: [
          { id: 'ih1', name: 'arcsinh x', def: 'all real x', example: '1 / √(x² + 1)' },
          { id: 'ih2', name: 'arccosh x', def: 'x > 1', example: '1 / √(x² − 1)' },
          { id: 'ih3', name: 'arctanh x', def: '|x| < 1', example: '1 / (1 − x²)' },
        ] },
      ] },
    ],
  };

  // MistakeFix batch 13, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'forgetting-the-chain-rule', name: `Forgetting the chain rule`, errorAt: 0,
        what: `The formulas on this page are stated for the bare variable $x$. When the argument is an expression such as $2x$, that expression is put into the formula, but the derivative of the inside is left out.`,
        wrong: [`$\\frac{d}{dx}[\\arcsin(2x)] = \\frac{1}{\\sqrt{1 - (2x)^2}} = \\frac{1}{\\sqrt{1 - 4x^2}}$.`],
        right: [`With $u = 2x$ and $u' = 2$, $\\frac{d}{dx}[\\arcsin u] = \\frac{u'}{\\sqrt{1 - u^2}} = \\frac{2}{\\sqrt{1 - 4x^2}}$.`],
        why: `The inner expression is copied into the formula correctly, so the result looks complete. The missing factor is invisible when the inside is a plain $x$, which is the only case the formulas show.`,
        check: `Compare with the slope measured from the graph. At $x = 0.25$ the slope of $\\arcsin(2x)$ is about $2.309$, which matches $\\frac{2}{\\sqrt{0.75}} \\approx 2.309$; the wrong formula gives $\\frac{1}{\\sqrt{0.75}} \\approx 1.155$, half as much.` },
      { id: 'dropping-the-absolute-value', name: `Dropping the absolute value`, errorAt: 0,
        what: `The arcsecant derivative is written as $\\frac{1}{x\\sqrt{x^2 - 1}}$, without the absolute value. For $x > 1$ this agrees with the formula, but for $x < -1$ it has the wrong sign.`,
        wrong: [`At $x = -2$, $\\frac{1}{x\\sqrt{x^2 - 1}} = \\frac{1}{-2\\sqrt{3}} \\approx -0.289$.`],
        right: [`At $x = -2$, $\\frac{1}{|x|\\sqrt{x^2 - 1}} = \\frac{1}{2\\sqrt{3}} \\approx 0.289$.`],
        why: `The derivation gives $\\frac{1}{\\sec y \\tan y}$, and replacing $\\sec y$ by $x$ and $\\tan y$ by $\\sqrt{x^2 - 1}$ looks natural. On the branch where $x < -1$, both $\\sec y$ and $\\tan y$ are negative, so their product is positive, and the absolute value records exactly that.`,
        check: `Compare nearby values of the function. $\\operatorname{arcsec}(-2.1) \\approx 2.067$ and $\\operatorname{arcsec}(-1.9) \\approx 2.125$, so the function rises near $x = -2$, at a rate of about $\\frac{2.125 - 2.067}{0.2} \\approx 0.29$. The slope must be positive.` },
      { id: 'copying-the-sign-of-sec-x', name: `Copying the sign of sec x`, errorAt: 0,
        what: `The hyperbolic derivatives are written by analogy with the trigonometric ones, sign included. Since $(\\sec x)' = \\sec x \\tan x$ has no minus sign, none is expected for $\\operatorname{sech} x$ either.`,
        wrong: [`$\\frac{d}{dx}[\\operatorname{sech} x] = \\operatorname{sech} x \\tanh x$.`],
        right: [`$\\operatorname{sech} x = (\\cosh x)^{-1}$, so $\\frac{d}{dx}[\\operatorname{sech} x] = -(\\cosh x)^{-2}\\sinh x = -\\frac{1}{\\cosh x} \\cdot \\frac{\\sinh x}{\\cosh x} = -\\operatorname{sech} x \\tanh x$.`],
        why: `Differentiating a reciprocal always produces a minus sign. For $\\sec x$ it is cancelled by the minus sign in $(\\cos x)' = -\\sin x$, which leaves $\\sec x \\tan x$ positive. For $\\operatorname{sech} x$ there is nothing to cancel it, because $(\\cosh x)' = \\sinh x$ has no minus sign.`,
        check: `$\\operatorname{sech} 0 = 1$ and $\\operatorname{sech} 1 \\approx 0.648$, so the function falls for $x > 0$, where $\\tanh x > 0$. A derivative of $\\operatorname{sech} x \\tanh x$ would be positive there; the right formula gives about $-0.494$ at $x = 1$.` },
      { id: 'comparing-slopes-without-checking-continuity', name: `Comparing slopes without checking continuity`, errorAt: 0,
        what: `At a boundary, the two pieces are differentiated and their slopes at the boundary are compared, but nobody checks that the pieces meet. Matching slopes are then taken as the derivative.`,
        wrong: [`For $f(x) = x^2$ when $x \\leq 1$ and $f(x) = 2x$ when $x > 1$, the slopes are $\\frac{d}{dx}[x^2]\\big|_{x=1} = 2$ and $\\frac{d}{dx}[2x] = 2$, so $f'(1) = 2$.`],
        right: [`Check the values first. From the left $f(1) = 1$; from the right $2x \\to 2$ as $x \\to 1^+$. The pieces do not meet, $f$ is not continuous at $1$, and $f'(1)$ does not exist.`],
        why: `Differentiating removes a constant term, so two pieces that differ by a constant have the same derivative. Here $2x$ and the section's $2x - 1$ both have slope $2$; only their values at $x = 1$ tell them apart.`,
        check: `Compute the difference quotient from the right. $\\frac{f(1 + h) - f(1)}{h} = \\frac{2(1 + h) - 1}{h} = \\frac{1 + 2h}{h}$, which is $102$ at $h = 0.01$ and grows without bound as $h \\to 0^+$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table obj8Table.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'invtrig', name: 'Inverse trigonometric', sub: 'Algebraic derivatives; each co-function is the negative of its partner.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1 - x^2}}$', text: 'Valid for $|x| < 1$, where the root is real and nonzero; derived in [arcsine and arccosine](!#1).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\arccos x] = -\\frac{1}{\\sqrt{1 - x^2}}$', text: 'Also for $|x| < 1$; the negative of the arcsine derivative, as [arcsine and arccosine](!#1) shows.' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\arctan x] = \\frac{1}{1 + x^2}$', text: 'Valid for all real $x$, since $1 + x^2$ is never zero; see [arctangent and arccotangent](!#2).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{arccot} x] = -\\frac{1}{1 + x^2}$', text: 'Also for all real $x$, with the opposite sign, from [arctangent and arccotangent](!#2).' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{arcsec} x] = \\frac{1}{|x| \\sqrt{x^2 - 1}}$', text: 'Valid for $|x| > 1$; the absolute value settles the sign on both branches of the domain, as [arcsecant and arccosecant](!#3) explains.' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{arccsc} x] = -\\frac{1}{|x| \\sqrt{x^2 - 1}}$', text: 'Also for $|x| > 1$, with the opposite sign, from [arcsecant and arccosecant](!#3).' }],
      ] },
      { id: 'hyp', name: 'Hyperbolic', sub: 'The trigonometric rules again, with sign changes.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\sinh x] = \\cosh x$', text: 'Valid for all real $x$; follows from the exponential definitions in [hyperbolic functions](!#5).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\cosh x] = \\sinh x$', text: 'Valid for all real $x$, and with no minus sign, unlike the cosine; see [hyperbolic functions](!#5).' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\tanh x] = \\operatorname{sech}^2 x$', text: 'Valid for all real $x$; the hyperbolic version of the tangent rule in [hyperbolic functions](!#5).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\coth x] = -\\operatorname{csch}^2 x$', text: 'Valid for $x \\neq 0$, where $\\coth x$ is defined ([hyperbolic functions](!#5)).' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{sech} x] = -\\operatorname{sech} x \\tanh x$', text: 'Valid for all real $x$; the hyperbolic version of the secant rule, with a minus sign ([hyperbolic functions](!#5)).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{csch} x] = -\\operatorname{csch} x \\coth x$', text: 'Valid for $x \\neq 0$, where $\\operatorname{csch} x$ is defined ([hyperbolic functions](!#5)).' }],
      ] },
      { id: 'invhyp', name: 'Inverse hyperbolic', sub: 'Algebraic derivatives, close to the inverse trigonometric ones.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{arcsinh} x] = \\frac{1}{\\sqrt{x^2 + 1}}$', text: 'Valid for all real $x$; compare the arcsine, which has $1 - x^2$ under the root ([inverse hyperbolic functions](!#6)).' },
         { formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{arccosh} x] = \\frac{1}{\\sqrt{x^2 - 1}}$', text: 'Valid for $x > 1$, where the root is real and nonzero; see [inverse hyperbolic functions](!#6).' }],
        [{ formula: '$\\displaystyle \\frac{d}{dx}[\\operatorname{arctanh} x] = \\frac{1}{1 - x^2}$', text: 'Valid for $|x| < 1$; compare the arctangent, which has $1 + x^2$ ([inverse hyperbolic functions](!#6)).' }, ''],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the derivative of arctangent" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\frac{d}{dx}[\\arctan x] = \\frac{1}{1 + x^2}$' },
    steps: [
      { math: '$\\tan y = x$', tag: 'let', why: 'With $y = \\arctan x$' },
      { math: '$\\sec^2 y \\cdot \\frac{dy}{dx} = 1$', tag: 'differentiate', why: 'Differentiate both sides' },
      { math: '$\\sec^2 y = 1 + \\tan^2 y$', tag: 'identity', key: true, why: 'Write the factor in terms of $\\tan y$' },
      { math: '$= 1 + x^2$', tag: 'substitute', why: 'Since $\\tan y = x$' },
      { math: '$\\frac{dy}{dx} = \\frac{1}{1 + x^2}$', tag: 'solve', why: 'Divide by $\\sec^2 y$' },
    ],
    conclusion: { text: '$\\frac{d}{dx}[\\arctan x] = \\frac{1}{1 + x^2}$' },
  };

  // ProofSteps 2026-11-08: "Deriving the derivative of arcsecant" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\frac{d}{dx}[\\operatorname{arcsec} x] = \\frac{1}{|x| \\sqrt{x^2 - 1}}$' },
    steps: [
      { math: '$\\sec y = x$', tag: 'let', why: 'With $y = \\text{arcsec}\\, x$' },
      { math: '$\\sec y \\tan y \\cdot \\frac{dy}{dx} = 1$', tag: 'differentiate', why: 'Differentiate both sides' },
      { math: '$\\tan y = \\pm\\sqrt{\\sec^2 y - 1}$', tag: 'identity', why: 'Express $\\tan y$ through $\\sec y$' },
      { math: '$= \\pm\\sqrt{x^2 - 1}$', tag: 'substitute', why: 'Since $\\sec y = x$; the sign depends on the quadrant' },
      { math: '$\\sec y \\tan y = |x|\\sqrt{x^2 - 1}$', tag: 'sign', key: true, why: 'The absolute value $|x|$ resolves the sign across the full domain' },
    ],
    conclusion: { text: '$\\frac{d}{dx}[\\operatorname{arcsec} x] = \\frac{1}{|x| \\sqrt{x^2 - 1}}$' },
  };

  return {
  props:{
    pageTheorems,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    specialDerivativesOutline,
    sectionsContent,
    introContent,
    obj4Table,
    obj7Table,
    obj8Table,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Special Derivatives: Inverse Trig & Hyperbolic | Learn Math Class",
      description: "Derivatives of inverse trigonometric, hyperbolic, inverse hyperbolic, and piecewise functions. Complete formulas with derivations for arcsin, arctan, sinh, cosh, and more.",
      keywords: keyWords.join(", "),
      url: "/calculus/derivatives/special",
      name: "Special Derivatives"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function PageTemplate({ pageTheorems,  proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,specialDerivativesOutline, 
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  obj7Table,
  obj8Table,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `arcsin x has no formula in powers or roots. How can its slope be found?`,
        content: [
          `Use what is known about sine: $y = \\arcsin x$ means $\\sin y = x$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Read through sin y = x, the slope of arcsin is 1 ÷ cos y, and it grows without bound as x approaches 1.`,
        content: [
          ciTable('arcTable'),
          `Near $x = 1$ the graph of $\\arcsin$ turns vertical.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Differentiating sin y = x implicitly gives the slope without a formula for y.`,
        content: [
          `To derive the arcsine formula: let $y = \\arcsin x$, so $\\sin y = x$ with $y \\in [-\\pi/2, \\pi/2]$. Differentiating implicitly: $\\cos y \\cdot \\frac{dy}{dx} = 1$. Since $y$ lies in the first or fourth quadrant, $\\cos y \\geq 0$, so $\\cos y = \\sqrt{1 - \\sin^2 y} = \\sqrt{1 - x^2}$. Solving gives $\\frac{dy}{dx} = \\frac{1}{\\sqrt{1 - x^2}}$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **derivative of arcsine** is $\\frac{d}{dx}[\\arcsin x] = \\frac{1}{\\sqrt{1 - x^2}}$ for $|x| < 1$; arccosine has the same derivative with the opposite sign.`,
        formula: [
          `The derivatives of $\\arcsin x$ and $\\arccos x$ are:`,
          <Theorem key={'thm-derivative-arcsin'} id="derivative-arcsin" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-inverse-function-derivative'} id="inverse-function-derivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-derivative-arccos'} id="derivative-arccos" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all derivative formulas
/calculus/formulas]@`,
        ],
        footer: `So at $x = 0.6$ the slope of $\\arcsin$ is $\\frac{1}{0.8} = 1.25$.`,
      },
      {
        id: 'kind',
        lead: `The two formulas differ only in sign, because arcsin x + arccos x is constant.`,
        content: [
          `The two derivatives differ only by sign. This follows from the identity $\\arcsin x + \\arccos x = \\frac{\\pi}{2}$: differentiating both sides gives $(\\arcsin x)' + (\\arccos x)' = 0$.`,
          `The domain restriction $|x| < 1$ reflects the range of $\\sin y$ on $[-\\pi/2, \\pi/2]$. At $x = \\pm 1$, the denominator vanishes—the graph of $\\arcsin x$ has vertical tangents at its endpoints.`,
          <div key={'unit-arcsin'} dangerouslySetInnerHTML={{ __html: demoUnits.arcsin }} />,
          `arccos x has the same picture turned over: its derivative is the negative of this one.`,
        ],
      },
      {
        id: 'caveat',
        lead: `With an inner expression, the chain rule adds a factor.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Forgetting the chain rule
Writing $\\frac{1}{\\sqrt{1 - 4x^2}}$ for the derivative of $\\arcsin(2x)$ leaves out the derivative of the inner $2x$. The chain rule gives $\\frac{d}{dx}[\\arcsin(2x)] = \\frac{2}{\\sqrt{1 - 4x^2}}$.
[Read more](!#pitfall-forgetting-the-chain-rule)]@`,
          `The formulas are stated for the bare variable $x$, but in practice the argument of $\\arcsin$ or $\\arccos$ is often an expression such as $2x$, $x^2$ or $e^x$. The formula is then evaluated at that inner expression, and the [chain rule](!/calculus/derivatives/rules#7) links the result to the rate at which the inner expression changes. The same holds for every formula on this page.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers arctangent, arccotangent, arcsecant and arccosecant, the patterns among these derivatives, hyperbolic and inverse hyperbolic functions, piecewise functions, a summary and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-derivative-arctan'} id="derivative-arctan" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <Theorem key={'thm-derivative-arccot'} id="derivative-arccot" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1AfterRule2,
          <DiagramFrame
            key={'proof-steps-arctangent-derivative-proof'}
            id="arctangent-derivative-proof"
            title="Deriving the derivative of arctangent"
            source="/calculus/derivatives/special"
            related={false}
            before={"The derivation above, one line at a time."}
            after={"The identity $\\sec^2 y = 1 + \\tan^2 y$ is the key step: it turns $\\sec^2 y$ into an expression in $x$ alone."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj2.afterProof,
          <div key={'unit-arctan'} dangerouslySetInnerHTML={{ __html: demoUnits.arctan }} />,
          `The same 1/(1 + x²) is the integrand whose antiderivative is arctan x + C.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-derivative-arcsec'} id="derivative-arcsec" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <Theorem key={'thm-derivative-arccsc'} id="derivative-arccsc" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3AfterRule4,
          <DiagramFrame
            key={'proof-steps-arcsecant-derivative-proof'}
            id="arcsecant-derivative-proof"
            title="Deriving the derivative of arcsecant"
            source="/calculus/derivatives/special"
            related={false}
            before={"The derivation above, one line at a time."}
            after={"The sign is the only delicate step: $\\tan y$ may be negative, and the $|x|$ in the formula takes care of it on the whole domain."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-special-patterns-inverse-trigonometric-derivatives-matrix'}
            id="special-patterns-inverse-trigonometric-derivatives-matrix"
            title="Patterns in Inverse Trigonometric Derivatives"
            source="/calculus/derivatives/special"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@academic[punchline:Two functions that add up to a constant have opposite derivatives, so the six formulas are really three.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-derivative-sinh'} id="derivative-sinh" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule5,
          <Theorem key={'thm-derivative-cosh'} id="derivative-cosh" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule5AfterRule6,
          <Theorem key={'thm-derivative-tanh'} id="derivative-tanh" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule5AfterRule6AfterRule7,
          <Theorem key={'thm-derivative-coth'} id="derivative-coth" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule5AfterRule6AfterRule7AfterRule8,
          <Theorem key={'thm-derivative-sech'} id="derivative-sech" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9,
          <Theorem key={'thm-derivative-csch'} id="derivative-csch" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule5AfterRule6AfterRule7AfterRule8AfterRule9AfterRule10,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-derivative-arcsinh'} id="derivative-arcsinh" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule11,
          <Theorem key={'thm-derivative-arccosh'} id="derivative-arccosh" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule11AfterRule12,
          <Theorem key={'thm-derivative-arctanh'} id="derivative-arctanh" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule11AfterRule12AfterRule13,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <div key={'unit-smoothJoin'} dangerouslySetInnerHTML={{ __html: demoUnits.smoothJoin }} />,
          `Replacing 2x − 1 by 3x − 2 keeps the value 1 at x = 1 but gives slope 3: a corner.`,
          <DiagramFrame
            key={'feature-matrix-special-piecewise-functions-matrix'}
            id="special-piecewise-functions-matrix"
            title="Piecewise Functions"
            source="/calculus/derivatives/special"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'formula-summary'}
            id="special-derivative-formula-summary"
            title="Special derivatives"
            source="/calculus/derivatives/special"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj8-diagram'}
            id="special-derivatives-outline"
            title="Special derivatives by family"
            source="/calculus/derivatives/special"
          >
            <TaxonomyOutline data={specialDerivativesOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="special-derivative-pitfalls"
            title="Common pitfalls with special derivatives"
            source="/calculus/derivatives/special"
            after={sectionsContent.obj9.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'skills',
        title:'Skills You Should Learn',
        link:``,
        content:[
          <SkillsToLearn key={'skills-to-learn'} data={skillsToLearn} />,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Special Derivatives FAQ`,
        link:``,
        content:[
          <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
            <FAQSection
              faqQuestions={faqQuestions}
              theme={'leftBorder'}
              width={'100%'}
              openFirst={false}
            />
          </div>,
        ]
    },
    // {
    //     id:'9',
    //     title:sectionsContent.obj9.title,
    //     link:sectionsContent.obj9.link,
    //     content:[
    //       sectionsContent.obj9.content,
    //     ]
    // },
    // {
    //     id:'10',
    //     title:sectionsContent.obj10.title,
    //     link:sectionsContent.obj10.link,
    //     content:[
    //       sectionsContent.obj10.content,
    //     ]
    // },
    // {
    //     id:'11',
    //     title:sectionsContent.obj11.title,
    //     link:sectionsContent.obj11.link,
    //     content:[
    //       sectionsContent.obj11.content,
    //     ]
    // },
    // {
    //     id:'12',
    //     title:sectionsContent.obj12.title,
    //     link:sectionsContent.obj12.link,
    //     content:[
    //       sectionsContent.obj12.content,
    //     ]
    // },
    // {
    //     id:'13',
    //     title:sectionsContent.obj13.title,
    //     link:sectionsContent.obj13.link,
    //     content:[
    //       sectionsContent.obj13.content,
    //     ]
    // },
    // {
    //     id:'14',
    //     title:sectionsContent.obj14.title,
    //     link:sectionsContent.obj14.link,
    //     content:[
    //       sectionsContent.obj14.content,
    //     ]
    // },
    // {
    //     id:'15',
    //     title:sectionsContent.obj15.title,
    //     link:sectionsContent.obj15.link,
    //     content:[
    //       sectionsContent.obj15.content,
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
      __html: JSON.stringify(schemas.learningResource)
    }}
  />

  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.breadcrumb)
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Special Derivatives</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/derivatives/special" />
   <br/>
   <br/>
   <br/>
    <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          //  "#f2f2f2"
          textColor="#06357a"
        />
   <br/>
   <KeyTermsCard
  id="0"
  title={sectionsContent.obj0.title}
  content={sectionsContent.obj0.content}
  after={sectionsContent.obj0.after}
  variant="light"
/>
   <br/>
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}