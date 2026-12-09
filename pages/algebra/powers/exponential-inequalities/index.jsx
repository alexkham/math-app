
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import IntervalLine from '@/app/components/infographics/IntervalLine/IntervalLine'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve inequalities with the variable in the exponent. The key principle is that the base decides the direction: it stays for a base greater than 1 and flips for a base between 0 and 1. The page covers basic cases, inequalities that need simplifying, domain and sign issues and compound inequalities.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="1.1" stroke-linecap="round"/><line x1="14.0" y1="30" x2="14.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="22.666666666666664" y1="30" x2="22.666666666666664" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="31.333333333333332" y1="30" x2="31.333333333333332" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="30" x2="40.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="48.666666666666664" y1="30" x2="48.666666666666664" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="57.333333333333336" y1="30" x2="57.333333333333336" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="66.0" y1="30" x2="66.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="6" y1="32" x2="40" y2="32" stroke="#854F0B" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="32" r="2.6" fill="#ffffff" stroke="#854F0B" stroke-width="1.3"/><text x="40" y="52" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">2&#739; &lt; 8</text><text x="40" y="64" font-family="Georgia,serif" font-size="9" fill="#854F0B" text-anchor="middle" font-style="italic">x &lt; 3</text><text x="40" y="75" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">base decides the direction</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Inequalities Requiring Simplification"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Inequality","features":[{"id":"c1","name":"Common-base rewrite","type":"text"},{"id":"c2","name":"Exponent inequality (base > 1: preserved)","type":"text"},{"id":"c3","name":"Solution","type":"text"}],"items":[{"id":"r1","name":"4ˣ < 32","values":{"c1":"2²ˣ < 2⁵","c2":"2x < 5","c3":"x < 5⁄2"}},{"id":"r2","name":"9ˣ⁺¹ ≥ 27ˣ","values":{"c1":"3$^{2x + 2}$ ≥ 3³ˣ","c2":"2x + 2 ≥ 3x","c3":"x ≤ 2"}},{"id":"r3","name":"(1/4)ˣ > (1/8)²","values":{"c1":"2⁻²ˣ > 2⁻⁶","c2":"−2x > −6","c3":"x < 3"}}]};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Cases"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"How to recognize","type":"text"},{"id":"c2","name":"Solving move","type":"text"},{"id":"c3","name":"Example","type":"text"},{"id":"c4","name":"Solution","type":"text"}],"items":[{"id":"r1","name":"Basic","values":{"c1":"one or both sides already a power of a common base","c2":"match bases, then apply the base-direction rule","c3":"2ˣ > 8 → 2ˣ > 2³","c4":"x > 3"}},{"id":"r2","name":"Requires simplification","values":{"c1":"bases differ but share a common prime","c2":"use exponent laws to rewrite each side over a common base, then apply direction","c3":"4ˣ < 32 → 2²ˣ < 2⁵","c4":"x < 5⁄2"}},{"id":"r3","name":"Sign shortcut","values":{"c1":"aˣ compared to 0 or a negative number (a > 0)","c2":"recognize aˣ > 0 always; no computation needed","c3":"2ˣ > −5 / 2ˣ < −1","c4":"all real x / no solution"}},{"id":"r4","name":"Compound","values":{"c1":"exponential sandwiched between two bounds","c2":"rewrite both bounds in the common base, solve both halves with the direction rule","c3":"1⁄4 < 2ˣ < 16","c4":"−2 < x < 4"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve an exponential inequality", href: "/algebra/methods/exponential-inequalities", desc: "Match bases and compare exponents; flip the sign when the base is between 0 and 1.", level: "composite", here: "#2" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Solve an exponential equation by matching bases", href: "/algebra/methods/exponential-equations-same-base", desc: "Write both sides as powers of one base, then set the exponents equal.", level: "composite" },
      { skill: "Solve a logarithmic inequality", href: "/algebra/methods/logarithmic-inequalities", desc: "Remove the logs keeping or flipping the direction by the base, then intersect with the domain.", level: "composite" },
      { skill: "Solve an exponential equation with logarithms", href: "/algebra/methods/exponential-equations-logarithms", desc: "Isolate the power, take a log of both sides, bring the exponent down, solve.", level: "composite" },
    ] },
    { title: "Inequality methods", items: [
      { skill: "Solve a linear inequality", href: "/algebra/inequalities/methods/linear-inequalities", desc: "Solve like an equation, but flip the sign when multiplying or dividing by a negative.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

// CaseSplit (poster) 2026-11-15: replaces the table obj1Table (base condition, behaviour of a^x, what a^x > a^y means, example); the three cases come from the table.
const baseCasesTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }
const baseCases = {
  parent: {
    kicker: 'Exponential inequality',
    formula: '$a^x > a^y$',
    splitBy: 'the size of the base $a$',
  },
  cases: [
    {
      id: 'above', condition: '$a > 1$',
      count: { n: '↗' },
      headline: '$a^x$ is increasing',
      formula: '$x > y$ (direction preserved)',
      example: '$2^x > 8$',
      picture: '$x > 3$',
    },
    {
      id: 'between', condition: '$0 < a < 1$',
      count: { n: '↘' },
      headline: '$a^x$ is decreasing',
      formula: '$x < y$ (direction reversed)',
      example: '$\\left(\\frac{1}{3}\\right)^x > 9$',
      picture: '$x < -2$',
    },
    {
      id: 'one', condition: '$a = 1$',
      count: { n: '→' },
      headline: 'Constant: $1^x = 1$ for all $x$',
      formula: 'no inequality between distinct powers',
      picture: 'excluded from the framework',
    },
  ],
}

// IntervalLine: the three compound examples of obj5
const il_expCompound = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', condition: '#2563EB', gold: '#B45309', goldInk: '#B45309', solution: '#B45309' },
  compound: {
    range: [-4, 6],
    wrongNote: { label: 'AND, not OR', text: 'A chain needs both bounds at once. With OR every real number would qualify.' },
    cases: [
      { name: '$\\frac{1}{4} < 2^x < 16$', connective: 'and', source: '$\\frac{1}{4} < 2^x < 16$',
        rewrite: '$2^{-2} < 2^x < 2^4$ $\\Rightarrow$ $-2 < x < 4$',
        conditions: [{ label: '$x > -2$', op: '>', value: -2 }, { label: '$x < 4$', op: '<', value: 4 }],
        note: { label: 'Both bounds at once', text: 'Base $2 > 1$ keeps both directions, and the solution is the overlap of the two rays.' } },
      { name: '$\\frac{1}{27} \\leq 3^{x-1} \\leq 81$', connective: 'and', source: '$\\frac{1}{27} \\leq 3^{x-1} \\leq 81$',
        rewrite: '$-3 \\leq x - 1 \\leq 4$ $\\Rightarrow$ $-2 \\leq x \\leq 5$',
        conditions: [{ label: '$x \\geq -2$', op: '>=', value: -2 }, { label: '$x \\leq 5$', op: '<=', value: 5 }],
        note: { label: 'Non-strict bounds', text: 'Both signs allow equality, so both endpoints belong to the solution.' } },
      { name: '$\\frac{1}{9} < \\left(\\frac{1}{3}\\right)^x < 3$', connective: 'and', source: '$\\frac{1}{9} < \\left(\\frac{1}{3}\\right)^x < 3$',
        rewrite: '$2 > x > -1$: both directions reverse',
        conditions: [{ label: '$x < 2$', op: '<', value: 2 }, { label: '$x > -1$', op: '>', value: -1 }],
        note: { label: 'Base below 1', text: 'Both comparisons reverse, so the bounds change places: read left to right the answer is $-1 < x < 2$.' } }
    ]
  }
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/powers/exponential-inequalities')
const keyWords = [
  "exponential inequalities",
  "solve exponential inequality",
  "exponential inequality rules",
  "base greater than 1",
  "base less than 1",
  "inequality direction flip",
  "exponential inequality examples",
  "compound exponential inequality",
  "2^x inequality",
  "solving inequalities with exponents",
  "exponential function increasing decreasing",
  "when to flip inequality sign",
  "exponential inequality domain",
  "compare exponential expressions",
  "exponential inequality steps"
]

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

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — comparison: base condition determines inequality direction
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Base condition</th>
      <th style="${tableHeaders.comparison}">Function a<sup>x</sup></th>
      <th style="${tableHeaders.comparison}">What a<sup>x</sup> &gt; a<sup>y</sup> means for x, y</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &gt; y &nbsp;(direction preserved)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x</sup> &gt; 8 &nbsp;⟹&nbsp; x &gt; 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; a &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decreasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &lt; y &nbsp;(direction reversed)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1/3)<sup>x</sup> &gt; 9 &nbsp;⟹&nbsp; x &lt; −2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a = 1</td>
      <td style="padding: 12px 15px; color: #34495e;">constant: 1<sup>x</sup> = 1 for all x</td>
      <td style="padding: 12px 15px; color: #34495e;">no inequality between distinct powers</td>
      <td style="padding: 12px 15px; color: #34495e;">excluded from the framework</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: worked examples that require rewriting both sides to a common base before comparing
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Inequality</th>
      <th style="${tableHeaders.aggregation}">Common-base rewrite</th>
      <th style="${tableHeaders.aggregation}">Exponent inequality &nbsp;(base &gt; 1: preserved)</th>
      <th style="${tableHeaders.aggregation}">Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">4<sup>x</sup> &lt; 32</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>2x</sup> &lt; 2<sup>5</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2x &lt; 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &lt; 5⁄2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">9<sup>x+1</sup> ≥ 27<sup>x</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3<sup>2x + 2</sup> ≥ 3<sup>3x</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2x + 2 ≥ 3x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≤ 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(1/4)<sup>x</sup> &gt; (1/8)<sup>2</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">2<sup>−2x</sup> &gt; 2<sup>−6</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">−2x &gt; −6</td>
      <td style="padding: 12px 15px; color: #34495e;">x &lt; 3</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — summary: capstone catalog of exponential-inequality types and their solving moves
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Type</th>
      <th style="${tableHeaders.summary}">How to recognize</th>
      <th style="${tableHeaders.summary}">Solving move</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Basic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one or both sides already a power of a common base</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">match bases, then apply the base-direction rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x</sup> &gt; 8 &nbsp;→&nbsp; 2<sup>x</sup> &gt; 2<sup>3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &gt; 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Requires simplification</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bases differ but share a common prime</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use exponent laws to rewrite each side over a common base, then apply direction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4<sup>x</sup> &lt; 32 &nbsp;→&nbsp; 2<sup>2x</sup> &lt; 2<sup>5</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &lt; 5⁄2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign shortcut</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup> compared to 0 or a negative number &nbsp;(a &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">recognize a<sup>x</sup> &gt; 0 always; no computation needed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x</sup> &gt; −5 &nbsp;/ &nbsp;2<sup>x</sup> &lt; −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real x &nbsp;/ &nbsp;no solution</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Compound</td>
      <td style="padding: 12px 15px; color: #34495e;">exponential sandwiched between two bounds</td>
      <td style="padding: 12px 15px; color: #34495e;">rewrite both bounds in the common base, solve both halves with the direction rule</td>
      <td style="padding: 12px 15px; color: #34495e;">1⁄4 &lt; 2<sup>x</sup> &lt; 16</td>
      <td style="padding: 12px 15px; color: #34495e;">−2 &lt; x &lt; 4</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "Key Principle: Base Determines
    // Direction") — template C, failure first. Running instance:
    // (1/2)^x > 1/8 against 2^x > 8. Old obj1 text is kept in
    // sectionsContent.obj1, unused; its rule box, three paragraphs and
    // obj1Table are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciTestTable = ciTableOpen(['x', 'claimed by "x > 3"?', '(1/2)ˣ', 'really greater than 1/8?']) +
      ciRow(['0', 'no', '1', 'yes'], { color: '#a4243b', cols: [3] }) +
      ciRow(['2', 'no', '1/4', 'yes'], { shade: true, color: '#a4243b', cols: [3] }) +
      ciRow(['3', 'no', '1/8', 'no (equal)']) +
      ciRow(['4', 'yes', '1/16', 'no'], { shade: true, color: '#a4243b', cols: [3] }) +
      ciRow(['5', 'yes', '1/32', 'no'], { last: true, color: '#a4243b', cols: [3] }) +
      '</tbody></table>'

    const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
## Inequality Concepts
 
- [Exponential Inequality](!/algebra/definitions#exponential_inequality) — direction depends on whether base is greater than or less than $1$
- [Exponential Function](!/algebra/definitions#exponential_function) — monotonicity determines direction
- [Base (of a Power)](!/algebra/definitions#base_(of_a_power)) — $a > 1$ preserves direction; $0 < a < 1$ reverses it
- [Exponential Equation](!/algebra/definitions#exponential_equation) — same techniques, different operator`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Key Principle: Base Determines Direction`,
  content: `The behavior of an exponential inequality depends entirely on whether the base is greater than $1$ or between $0$ and $1$. This is the central idea on this page, and every solving method flows from it.

The base $a = 1$ is excluded because $1^x = 1$ for all $x$ — no inequality between distinct powers is possible.

This directional rule sits alongside the familiar "multiply or divide by a negative flips the inequality" from linear inequalities, which still applies once the exponents are compared. At the step that drops the exponentials, it is not the sign of a multiplier but the size of the base that governs whether the inequality reverses.`,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `Solving Basic Exponential Inequalities`,
  content: `The simplest exponential inequalities are solved by expressing both sides as powers of the same base and then applying the directional rule.

The inequality $2^x > 8$ rewrites as $2^x > 2^3$. Since the base $2$ is greater than $1$, the function is increasing and the inequality preserves direction: $x > 3$.

@academic[example:Example
The inequality $\\left(\\frac{1}{3}\\right)^x > 9$ requires more care. Rewrite $9$ as a power of $\\frac{1}{3}$: since $\\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9$, the inequality becomes $\\left(\\frac{1}{3}\\right)^x > \\left(\\frac{1}{3}\\right)^{-2}$. The base $\\frac{1}{3}$ is between $0$ and $1$, so the function is decreasing and the inequality flips: $x < -2$.]@

The inequality $5^{x-1} \\leq 125$ rewrites as $5^{x-1} \\leq 5^3$. Base greater than $1$, direction preserved: $x - 1 \\leq 3$, so $x \\leq 4$.

@academic[pitfall,aside:true,width:35%:Keeping the direction with a base below 1
Turning $\\left(\\frac{1}{3}\\right)^x > \\left(\\frac{1}{3}\\right)^{-2}$ into $x > -2$ keeps the sign, as for base $2$. That includes $x = 0$, where $\\left(\\frac{1}{3}\\right)^0 = 1 < 9$. The solution is $x < -2$.
[Read more](!#pitfall-keeping-the-direction-with-a-base-below-1)]@

The procedure is consistent: rewrite both sides with a common base, then read off the inequality between exponents — preserving direction if the base exceeds $1$, reversing it if the base is a proper fraction.

To solve your own exponential inequality with each step shown, use the [exponential inequality solver](!/algebra/calculators/inequalities/exponential).`,
  before: ``,
  after: ``,
  link: '',
},


obj3: {
  title: `Inequalities Requiring Simplification`,
  content: `When the two sides of an inequality do not immediately share a base, the [laws of exponents](!/algebra/powers/exponent-rules/) are needed to rewrite one or both sides before comparison.


The inequality $4^x < 32$ involves $4 = 2^2$ and $32 = 2^5$. Rewriting: $(2^2)^x < 2^5$, so $2^{2x} < 2^5$. Base $2 > 1$, direction preserved: $2x < 5$, giving $x < \\frac{5}{2}$.

@academic[example:Example
The inequality $9^{x+1} \\geq 27^x$ involves $9 = 3^2$ and $27 = 3^3$. Rewriting: $3^{2(x+1)} \\geq 3^{3x}$, which gives $3^{2x+2} \\geq 3^{3x}$. Base $3 > 1$, direction preserved: $2x + 2 \\geq 3x$, so $2 \\geq x$, meaning $x \\leq 2$.]@

@academic[example:Example
The inequality $\\left(\\frac{1}{4}\\right)^x > \\left(\\frac{1}{8}\\right)^2$ requires converting both bases. Since $\\frac{1}{4} = 2^{-2}$ and $\\frac{1}{8} = 2^{-3}$, the inequality becomes $(2^{-2})^x > (2^{-3})^2$, or $2^{-2x} > 2^{-6}$. Base $2 > 1$: $-2x > -6$, so $x < 3$.]@

@academic[pitfall,aside:true,width:35%:Skipping the flip in the exponent step
Dividing $-2x > -6$ by $-2$ without reversing the sign gives $x > 3$. But $x = 4$ gives $\\left(\\frac{1}{4}\\right)^4 = \\frac{1}{256}$, less than $\\left(\\frac{1}{8}\\right)^2 = \\frac{1}{64}$. The solution is $x < 3$.
[Read more](!#pitfall-skipping-the-flip-in-the-exponent-step)]@

The algebraic manipulation happens before the directional rule is applied. Simplify first, compare second.`,
  before: ``,
  after: ``,
  link: '',
},


obj4: {
  title: `Domain and Sign Considerations`,
  content: ``,
  contentAfterRule1: `

No real exponent can make a positive base produce zero or a negative result. The equation $2^x = 0$ has no solution. The inequality $3^x < 0$ has no solution. This fact is not just a technicality — it eliminates entire branches of potential answers.

The inequality $2^x > -5$ is satisfied by every real $x$, because $2^x$ is always positive and thus always greater than $-5$. No computation is needed once the sign property is recognized.

The inequality $2^x < -1$ has no solution at all, for the same reason.

@academic[pitfall,aside:true,width:35%:Reading a negative side as no solution
Since no power of $2$ equals $-5$, $2^x > -5$ is declared to have no solution, as if it were $2^x = -5$. But $2^x > 0 > -5$ for every $x$, so every real $x$ is a solution.
[Read more](!#pitfall-reading-a-negative-side-as-no-solution)]@

In both inequalities the right side is negative, while the left side is a power of a positive base. Which way the inequality points is what separates the two cases: one asks whether a positive quantity can exceed a negative number, the other whether it can fall below one.

When [negative exponents](!/algebra/powers/negative-exponents) appear with variable bases, domain restrictions must be checked. The expression $x^{-2} > 4$ requires $x \\neq 0$, and the solution set must exclude zero regardless of what the algebra produces. Similarly, expressions involving [rational exponents](!/algebra/powers/rational-exponents) with even roots require the base to be non-negative.`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `Compound Inequalities`,
  content: `A compound exponential inequality places an exponential expression between two bounds, requiring the variable to satisfy both constraints simultaneously.

The inequality $\\frac{1}{4} < 2^x < 16$ sets lower and upper bounds on $2^x$. Rewrite each bound as a power of $2$: $2^{-2} < 2^x < 2^4$. Since the base $2 > 1$ preserves direction, the solution is $-2 < x < 4$.

The inequality $\\frac{1}{27} \\leq 3^{x-1} \\leq 81$ rewrites as $3^{-3} \\leq 3^{x-1} \\leq 3^4$. Preserving direction: $-3 \\leq x - 1 \\leq 4$, so $-2 \\leq x \\leq 5$.

With a base between $0$ and $1$, both inequality directions flip.

@academic[example:Example
The inequality $\\frac{1}{9} < \\left(\\frac{1}{3}\\right)^x < 3$ rewrites as $\\left(\\frac{1}{3}\\right)^{2} < \\left(\\frac{1}{3}\\right)^x < \\left(\\frac{1}{3}\\right)^{-1}$. Since $\\frac{1}{3} < 1$, the function is decreasing, so both comparisons reverse: $2 > x > -1$. Copied carelessly as $2 < x < -1$ it looks empty; read left to right it is $-1 < x < 2$.]@

Care with the direction at each step prevents this kind of error.

Systems involving multiple exponential inequalities with different bases are handled by solving each inequality independently and then intersecting the solution sets.`,
  before: ``,
  after: ``,
  link: '',
},
    obj6:{
      title:`Summary of Cases`,
      content:`Across the techniques covered above, exponential inequalities fall into a small number of canonical types — each recognized by its shape and resolved by a characteristic move. The table below collects them, with the recognition cue, the solving move, a worked example, and the resulting solution.`,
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
  
    },

    obj16:{
      title:`Common Pitfalls`,
      content:`Three mistakes account for many wrong answers to exponential inequalities. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Two of the three slips lose track of the direction of the sign: it reverses when the exponents are compared under a base between $0$ and $1$, and again when both sides are divided by a negative number. The third forgets that an exponential is always positive, and so greater than every negative number. One test value, substituted into the original inequality, catches all three.`,
      link:'',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "When We Compare Powers",
  content: `[Exponential equations](!/algebra/powers/exponential-equations) ask when two exponential expressions are equal. Exponential inequalities ask when one is larger than the other — and the answer hinges on a single property of the base that changes everything about how the inequality behaves.`
}

// FAQ pass 2026-10-31: rewrote the first question's answer: it said the
// negative-multiplier rule is irrelevant, but the page now shows it still
// applies in the linear step (-2x > -6 example and its pitfall), so the
// answer and sectionId point there. Kept the other three. Added 2^300 versus
// 3^200 (fact box under "Inequalities Requiring Simplification").
const faqQuestions = {
  obj1: {
    question: "Does the rule about flipping when you multiply by a negative apply here?",
    answer: "Yes, but not at the step that drops the exponentials. There the direction depends only on the base: kept for $a > 1$, reversed for $0 < a < 1$. What remains is an ordinary inequality between the exponents, and the usual rule applies to it: dividing $-2x > -6$ by $-2$ still turns it into $x < 3$. Checking the base first and any negative divisor second, as two separate steps, avoids most sign errors.",
    sectionId: "3"
  },
  obj2: {
    question: "Can an exponential inequality be true for every real number?",
    answer: "Yes, and it can also be true for none. Since $a^x > 0$ for any positive base, $2^x > -5$ holds for every real $x$ with no computation required, while $2^x < -1$ and $2^x = 0$ have no solutions at all. Checking the sign of the other side first can settle the whole problem immediately.",
    sectionId: "4"
  },
  obj3: {
    question: "Why is a base of $1$ excluded?",
    answer: "Because $1^x = 1$ for every exponent, so distinct powers of $1$ are never distinct. There is nothing to compare: $1^x$ and $1^y$ are equal no matter what $x$ and $y$ are, which makes every strict inequality between them false and every non-strict one trivially true. The base must be positive and different from $1$.",
    sectionId: "1"
  },
  obj4: {
    question: "How do you flip a compound inequality with a fractional base?",
    answer: "Reverse both comparisons and then rewrite the chain so it reads left to right. With $\\frac{1}{3}$ as the base, the exponents $2$ and $-1$ give $2 > x > -1$ after reversing, which looks like the empty set if it is transcribed as $2 < x < -1$; the correct reading is $-1 < x < 2$. Reorder the endpoints after reversing, and check that the smaller bound ends up on the left.",
    sectionId: "5"
  },
  obj5: {
    question: "Which is bigger, $2^{300}$ or $3^{200}$?",
    answer: "$3^{200}$, by a factor of more than $130{,}000$. The two share no base, but they can share an exponent: $2^{300} = (2^3)^{100} = 8^{100}$ and $3^{200} = (3^2)^{100} = 9^{100}$. With the exponent fixed at $100$, the larger base gives the larger power, since $9 > 8$. The ratio is $\\left(\\frac{9}{8}\\right)^{100} \\approx 130{,}000$.",
    sectionId: "3"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Exponential Inequalities",
    "description": "Learn to solve exponential inequalities: when to preserve vs flip inequality direction based on base, rewriting with common bases, compound inequalities, and domain considerations.",
    "url": "https://www.learnmathclass.com/algebra/powers/exponential-inequalities",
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
      "name": "Exponential Inequalities"
    },
    "teaches": [
      "Base determines inequality direction",
      "Solving basic exponential inequalities",
      "Rewriting with common bases",
      "When to flip the inequality sign",
      "Domain and sign considerations",
      "Compound exponential inequalities",
      "No solution and all real number cases"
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
        "name": "Algebra",
        "item": "https://www.learnmathclass.com/algebra"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Powers",
        "item": "https://www.learnmathclass.com/algebra/powers"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Exponential Inequalities",
        "item": "https://www.learnmathclass.com/algebra/powers/exponential-inequalities"
      }
    ]
  }
}


  const fpExpFlip = { kind: 'pieces', svgTitle: '(1/3)^x > 9 holds exactly for x < -2', xRange: [-3, 2], yRange: [-2, 14],
    pieces: [
      { fn: (x) => (1 / 3) ** x, from: -2.45, to: 2, ends: [null, null], color: 'f', label: { text: '(1/3)ˣ', x: -1, y: 3, pos: 'e' } },
      { fn: () => 9, from: -3, to: 2, ends: [null, null], color: 'g', label: { text: 'y = 9', x: 1.5, y: 9, pos: 'n' } },
    ],
    points: [{ x: -2, y: 9, label: 'x = −2', pos: 'sw' }],
    notes: [{ x: -1.5, y: 12, text: 'above 9 only for x < −2: the base 1/3 flips >', pos: 'e', color: 'r' }],
    caption: 'A decreasing base reverses >: (1/3)ˣ > 9 means x < −2' };
  const fpExpSign = { kind: 'pieces', svgTitle: '2^x is always positive: 2^x > -5 always, 2^x < -1 never', xRange: [-4, 3], yRange: [-6, 8],
    pieces: [
      { fn: () => -1, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-4, 3]], label: { text: 'y = −1: 2ˣ < −1 never holds', x: -2, y: -1, pos: 's' } },
      { fn: () => -5, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-4, 3]], label: { text: 'y = −5: 2ˣ > −5 holds for every x', x: -1, y: -5, pos: 's' } },
      { fn: (x) => 2 ** x, from: -4, to: 3, ends: [null, null], color: 'f', label: { text: 'y = 2ˣ', x: 2.5, y: 2 ** 2.5, pos: 'w' } },
    ],
    notes: [{ x: -3.8, y: 6.8, text: '2ˣ > 0 for every x: the curve never reaches the axis', pos: 'e' }],
    caption: 'Positivity alone settles 2ˣ > −5 and 2ˣ < −1' };
  const fpExpBand = { kind: 'pieces', svgTitle: '1/4 < 2^x < 16 exactly for -2 < x < 4', xRange: [-3, 5], yRange: [-2, 18], yStep: 2,
    pieces: [
      { fn: () => 0.25, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-3, 5]], label: { text: 'y = 1/4', x: -2.6, y: 0.25, pos: 'n' } },
      { fn: () => 16, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-3, 5]], label: { text: 'y = 16', x: -2, y: 16, pos: 'n' } },
      { fn: (x) => 2 ** x, from: -3, to: 4.1, ends: [null, null], color: 'f' },
    ],
    points: [{ x: -2, y: 0.25 }, { x: 4, y: 16, label: '(4, 16)', pos: 'nw' }],
    notes: [{ x: -2.8, y: 9, text: 'solution −2 < x < 4: 2⁻² < 2ˣ < 2⁴', pos: 'e', color: 'r' }],
    caption: '1/4 < 2ˣ < 16 is 2⁻² < 2ˣ < 2⁴, so −2 < x < 4' };

  const conceptIntroFigures = {
    testTable: ciTestTable,
  };

  const demoUnits = {
    expFlip: demoUnitFrame({
      svg: renderFunctionPlotV4(fpExpFlip),
      caption: 'The decreasing case',
      text: 'The section\'s (1/3)&#739; &gt; 9, with 9 written as (1/3)&#8315;&#178;. The curve (1/3)&#739; falls from left to right, so it is above the level 9 only to the left of the crossing at x = &#8722;2. Comparing exponents therefore turns &gt; into &lt;: the solution is x &lt; &#8722;2.',
    }),
    expSign: demoUnitFrame({
      svg: renderFunctionPlotV4(fpExpSign),
      caption: 'Answers settled by positivity',
      text: 'The curve 2&#739; stays above the axis for every x. It therefore lies above any negative level, so 2&#739; &gt; &#8722;5 holds for all real x, and it never comes down to a negative level, so 2&#739; &lt; &#8722;1 has no solution. No computation is needed in either case.',
    }),
    expBand: demoUnitFrame({
      svg: renderFunctionPlotV4(fpExpBand),
      caption: 'Bounding an exponential on both sides',
      text: 'The section\'s 1/4 &lt; 2&#739; &lt; 16. Writing the bounds as 2&#8315;&#178; and 2&#8308; shows where the curve sits between the two dashed levels: exactly while x runs from &#8722;2 to 4. Base 2 is greater than 1, so both bounds keep their direction: &#8722;2 &lt; x &lt; 4.',
    }),
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'keeping-the-direction-with-a-base-below-1', name: `Keeping the direction with a base below 1`, errorAt: 2,
        what: `The base lies between $0$ and $1$, but the exponents are compared exactly as for a base greater than $1$, so the inequality sign is kept.`,
        wrong: [`$$\\left(\\frac{1}{3}\\right)^x > 9$$`, `$$\\implies \\left(\\frac{1}{3}\\right)^x > \\left(\\frac{1}{3}\\right)^{-2}$$`, `$$\\implies x > -2$$`],
        right: [`$$\\left(\\frac{1}{3}\\right)^x > 9$$`, `$$\\implies \\left(\\frac{1}{3}\\right)^x > \\left(\\frac{1}{3}\\right)^{-2}$$`, `$\\left(\\frac{1}{3}\\right)^x$ is decreasing, so the sign flips when the exponents are compared.`, `$$\\left(\\frac{1}{3}\\right)^x > \\left(\\frac{1}{3}\\right)^{-2}$$`, `$$\\implies x < -2$$`],
        why: `The step "same base, compare the exponents" is first learned with bases like $2$, $3$ and $5$, where it keeps the sign, and the size of the base is not checked.`,
        check: `Test one value from each answer. $x = 0$ lies in the wrong answer, and $\\left(\\frac{1}{3}\\right)^0 = 1$, which is not greater than $9$. A value from the right answer, $x = -3$, gives $\\left(\\frac{1}{3}\\right)^{-3} = 27 > 9$.` },
      { id: 'skipping-the-flip-in-the-exponent-step', name: `Skipping the flip in the exponent step`, errorAt: 3,
        what: `The base is checked, found to be greater than $1$, and the direction is kept. The same direction is then kept again in the linear step that follows, even though that step divides by a negative number.`,
        wrong: [`$$\\left(\\frac{1}{4}\\right)^x > \\left(\\frac{1}{8}\\right)^2$$`, `$$\\implies 2^{-2x} > 2^{-6}$$`, `$$\\implies -2x > -6$$`, `$$\\implies x > 3$$`],
        right: [`$$\\left(\\frac{1}{4}\\right)^x > \\left(\\frac{1}{8}\\right)^2$$`, `$$\\implies 2^{-2x} > 2^{-6}$$`, `$$\\implies -2x > -6$$`, `Base $2 > 1$, so $-2x > -6$ is correct. Dividing both sides by $-2$ reverses the sign.`, `$$-2x > -6$$`, `$$\\implies x < 3$$`],
        why: `Two separate direction rules meet in one problem. The base rule decides the sign when the exponentials are dropped; the ordinary rule for dividing by a negative decides it in the linear step. After "base above $1$, keep the direction", the second rule is easy to skip.`,
        check: `Test a value from the wrong answer. $x = 4$ gives $\\left(\\frac{1}{4}\\right)^4 = \\frac{1}{256}$, which is less than $\\left(\\frac{1}{8}\\right)^2 = \\frac{1}{64}$. A value from the right answer, $x = 2$, gives $\\left(\\frac{1}{4}\\right)^2 = \\frac{1}{16} > \\frac{1}{64}$.` },
      { id: 'reading-a-negative-side-as-no-solution', name: `Reading a negative side as no solution`, errorAt: 0,
        what: `The right side is negative, so it cannot be written as a power of the base. The inequality is then treated like the equation with the same two sides, which has no solution.`,
        wrong: [`No exponent gives $2^x = -5$, so $2^x > -5$ is declared to have no solution.`],
        right: [`$2^x > 0$ for every real $x$, and $0 > -5$, so $2^x > -5$ holds for every real $x$. Only the opposite direction, as in $2^x < -5$, has no solution.`],
        why: `Equations such as $2^x = -4$ have no solution for exactly this reason, and the same conclusion is carried over to inequalities without looking at which way the sign points.`,
        check: `Substitute any value. $x = 0$ gives $2^0 = 1 > -5$, and even $x = -10$ gives $2^{-10} = \\frac{1}{1024} > -5$.` },
    ],
  };

  // Procedure rollout 2026-11-14: Solving a basic exponential inequality (obj2).
  const expInequalitySteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\left(\\frac{1}{3}\\right)^x > 9$',
      rows: [
        { step: 'Rewrite both sides with a common base', stepSub: '$9 = 3^2 = \\left(\\frac{1}{3}\\right)^{-2}$', example: '$\\left(\\frac{1}{3}\\right)^x > \\left(\\frac{1}{3}\\right)^{-2}$' },
        { step: 'Look at the base', stepSub: 'Above $1$ the direction is kept; between $0$ and $1$ it is reversed', example: '$\\frac{1}{3}$ is between $0$ and $1$: reverse' },
        { step: 'Read off the inequality between the exponents', example: '$x < -2$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    expInequalitySteps,
    pitfallData,
    sectionsContent,
    introContent,
    obj1Table,
    obj3Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Exponential Inequalities: When to Flip the Sign | Learn Math Class",
      description: "Learn to solve exponential inequalities: when to preserve vs flip inequality direction based on base, rewriting with common bases, compound inequalities, and domain considerations.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/exponential-inequalities",
      name: "Exponential Inequalities"
    },
  }
}
   }

// export default function InequalitiesPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function InequalitiesPage({ pageTheorems,  expInequalitySteps, pitfallData,seoData, sectionsContent, introContent, obj1Table, obj3Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `With matching bases, it seems enough to compare the exponents and keep the sign.`,
        content: [
          `$2^x > 8$ is $2^x > 2^3$, and comparing exponents gives $x > 3$ — which is right. So $\\left(\\frac{1}{2}\\right)^x > \\frac{1}{8}$, which is $\\left(\\frac{1}{2}\\right)^x > \\left(\\frac{1}{2}\\right)^3$, should give $x > 3$ as well.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Test it: every value that "x > 3" claims fails, and every value it rejects below 3 works.`,
        content: [
          ciTable('testTable'),
        ],
      },
      {
        id: 'diagnosis',
        lead: `The failure was predictable: halving again and again makes the value smaller, so a larger exponent gives a smaller result.`,
        content: [
          `With base $2$ the powers climb; with base $\\frac{1}{2}$ they fall, like walking downhill — the further you go, the lower you are. Comparing exponents tells which number is further along, and whether "further" means bigger or smaller depends on the base.`,
          `The behavior of an exponential inequality depends entirely on whether the base is greater than $1$ or between $0$ and $1$. This is the central idea on this page, and every solving method flows from it.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [exponential inequality](!/algebra/definitions#exponential_inequality) has the unknown in an exponent and compares with $<$, $\\leq$, $>$ or $\\geq$. With a common base: for $a > 1$, $a^x > a^y$ exactly when $x > y$; for $0 < a < 1$, $a^x > a^y$ exactly when $x < y$.`,
        formula: [
          `When $a > 1$, the function $a^x$ is increasing — larger exponents produce larger values. So the inequality $a^x > a^y$ holds exactly when $x > y$. The direction of the inequality is preserved.

When $0 < a < 1$, the function $a^x$ is decreasing — larger exponents produce smaller values. So the inequality $a^x > a^y$ holds exactly when $x < y$. The direction of the inequality flips.`,
        ],
        footer: `So $\\left(\\frac{1}{2}\\right)^x > \\frac{1}{8}$ has the solution $x < 3$, while $2^x > 8$ has $x > 3$.`,
      },
      {
        id: 'kind',
        lead: `Its answer is a range of exponents, and the base alone decides which side of the boundary it lies on.`,
        content: [
          `This directional rule sits alongside the familiar "multiply or divide by a negative flips the inequality" from linear inequalities, which still applies once the exponents are compared. At the step that drops the exponentials, it is not the sign of a multiplier but the size of the base that governs whether the inequality reverses.`,
          <DiagramFrame
            key={'case-split-exponential-base-cases'}
            id="exponential-inequality-base-cases"
            title="The Base Decides the Direction"
            source="/algebra/powers/exponential-inequalities"
            related={false}
            layout="top"
          >
            <CaseSplit data={baseCases} variant="poster" proseStyle="cards" theme={baseCasesTheme} />
          </DiagramFrame>,
        ],
      },
      {
        id: 'caveat',
        lead: `Read backwards, the diagnosis is a test: look at the base before writing the inequality between exponents.`,
        content: [
          `A base above $1$ keeps the sign, a base between $0$ and $1$ reverses it, and any answer can be checked by putting one value back in.`,
          `The base $a = 1$ is excluded because $1^x = 1$ for all $x$ — no inequality between distinct powers is possible.`,
          `The next section, [solving basic exponential inequalities](!/algebra/powers/exponential-inequalities#2), applies the test to rewritten bases.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers solving basic exponential inequalities, inequalities that need simplifying, domain and sign considerations, and compound inequalities.`,
      },
    ],
  }
    
  const genericSections=[
      {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
        ]
    },

    // obj1: prose + base-direction comparison table
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          <Theorem key={'thm-exponential-monotonic'} id="exponential-monotonic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'obj2-procedure'}
            id="exponential-inequality-steps"
            title="Solving a basic exponential inequality"
            source="/algebra/powers/exponential-inequalities"
            before={"The procedure on the example with a base below 1. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={expInequalitySteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-expFlip'} dangerouslySetInnerHTML={{ __html: demoUnits.expFlip }} />,
          `With 2ˣ > 8 the curve rises and the direction is kept: x > 3.`,
          `@academic[punchline:Once both sides are powers of one base, the inequality passes to the exponents, and the base decides its direction.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve an exponential inequality](!/algebra/methods/exponential-inequalities) →@`,
        ]
    },

    // obj3: prose + worked simplification examples aggregation table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-exponential-inequalities-inequalities-requiring-simplification-matrix'}
            id="exponential-inequalities-inequalities-requiring-simplification-matrix"
            title="Inequalities Requiring Simplification"
            source="/algebra/powers/exponential-inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-exponential-positive'} id="exponential-positive" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <div key={'unit-expSign'} dangerouslySetInnerHTML={{ __html: demoUnits.expSign }} />,
          `Checking the sign first can finish an exponential inequality before any algebra.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-expBand'} dangerouslySetInnerHTML={{ __html: demoUnits.expBand }} />,
          `With a base between 0 and 1, both bounds would flip and change places.`,
          <DiagramFrame
            key={'expBand-interval-line'}
            id="exponential-compound-number-line"
            title="The compound examples on the number line"
            source="/algebra/powers/exponential-inequalities"
            related={false}
            before={"The three examples of this section, each as two conditions on $x$ and the interval they share."}
          >
            <IntervalLine data={il_expCompound} variant="compound" />
          </DiagramFrame>,
        ]
    },

    // obj6: NEW capstone with summary table — inequality-type taxonomy
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-exponential-inequalities-summary-cases-matrix'}
            id="exponential-inequalities-summary-cases-matrix"
            title="Summary of Cases"
            source="/algebra/powers/exponential-inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'obj16-mistakes'}
            id="exponential-inequality-pitfalls"
            title="Common pitfalls in exponential inequalities"
            source="/algebra/powers/exponential-inequalities"
            after={sectionsContent.obj16.after}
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
        title:`Exponential Inequalities FAQ`,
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
    //     id:'7',
    //     title:sectionsContent.obj7.title,
    //     link:sectionsContent.obj7.link,
    //     content:[
    //       sectionsContent.obj7.content,
    //     ]
    // },
    // {
    //     id:'8',
    //     title:sectionsContent.obj8.title,
    //     link:sectionsContent.obj8.link,
    //     content:[
    //       sectionsContent.obj8.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Exponential Inequalities</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/powers/exponential-inequalities" />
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
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}