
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
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Square root, cube root and other radical functions. The page draws the graphs of √x and ∛x, covers general nth root functions, finding domains, transformations, the inverse relationship with power functions and how to find inverses of radical functions, with a graphing strategy.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="72" y2="40" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="24" y1="8" x2="24" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M20.8 36.3 L21.4 33.3 L22.1 32.1 L22.7 31.1 L23.4 30.3 L24.0 29.6 L24.6 29.0 L25.3 28.4 L25.9 27.8 L26.6 27.3 L27.2 26.8 L27.8 26.4 L28.5 25.9 L29.1 25.5 L29.8 25.1 L30.4 24.7 L31.0 24.4 L31.7 24.0 L32.3 23.6 L33.0 23.3 L33.6 22.9 L34.2 22.6 L34.9 22.3 L35.5 22.0 L36.2 21.7 L36.8 21.4 L37.4 21.1 L38.1 20.8 L38.7 20.5 L39.4 20.2 L40.0 20.0 L40.6 19.7 L41.3 19.4 L41.9 19.2 L42.6 18.9 L43.2 18.7 L43.8 18.4 L44.5 18.2 L45.1 17.9 L45.8 17.7 L46.4 17.4 L47.0 17.2 L47.7 17.0 L48.3 16.7 L49.0 16.5 L49.6 16.3 L50.2 16.1 L50.9 15.9 L51.5 15.6 L52.2 15.4 L52.8 15.2 L53.4 15.0 L54.1 14.8 L54.7 14.6 L55.4 14.4 L56.0 14.2 L56.6 14.0 L57.3 13.8 L57.9 13.6 L58.6 13.4 L59.2 13.2 L59.8 13.0 L60.5 12.8 L61.1 12.6 L61.8 12.4 L62.4 12.3 L63.0 12.1 L63.7 11.9 L64.3 11.7 L65.0 11.5 L65.6 11.4 L66.2 11.2 L66.9 11.0 L67.5 10.8 L68.2 10.7 L68.8 10.5 L69.4 10.3 L70.1 10.1 L70.7 10.0 L71.4 9.8 L72.0 9.6" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.0 48.7 L8.8 48.4 L9.6 48.2 L10.4 47.9 L11.2 47.6 L12.0 47.2 L12.8 46.9 L13.6 46.5 L14.4 46.1 L15.2 45.7 L16.0 45.2 L16.8 44.7 L17.6 44.1 L18.4 43.4 L19.2 42.5 L20.0 41.2 L20.8 36.3 L21.6 31.3 L22.4 30.0 L23.2 29.1 L24.0 28.4 L24.8 27.8 L25.6 27.3 L26.4 26.8 L27.2 26.4 L28.0 26.0 L28.8 25.6 L29.6 25.3 L30.4 25.0 L31.2 24.7 L32.0 24.4 L32.8 24.1 L33.6 23.8 L34.4 23.6 L35.2 23.3 L36.0 23.1 L36.8 22.9 L37.6 22.6 L38.4 22.4 L39.2 22.2 L40.0 22.0 L40.8 21.8 L41.6 21.6 L42.4 21.4 L43.2 21.3 L44.0 21.1 L44.8 20.9 L45.6 20.7 L46.4 20.6 L47.2 20.4 L48.0 20.3 L48.8 20.1 L49.6 20.0 L50.4 19.8 L51.2 19.7 L52.0 19.5 L52.8 19.4 L53.6 19.2 L54.4 19.1 L55.2 19.0 L56.0 18.8 L56.8 18.7 L57.6 18.6 L58.4 18.4 L59.2 18.3 L60.0 18.2 L60.8 18.1 L61.6 17.9 L62.4 17.8 L63.2 17.7 L64.0 17.6 L64.8 17.5 L65.6 17.4 L66.4 17.3 L67.2 17.1 L68.0 17.0 L68.8 16.9 L69.6 16.8 L70.4 16.7 L71.2 16.6 L72.0 16.5" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="66" y="22" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">&#8730;x</text><text x="66" y="40" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">&#8731;x</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">domain decides the graph</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Transformations"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"Effect on graph","type":"text"},{"id":"c3","name":"Effect on domain / range","type":"text"}],"items":[{"id":"r1","name":"Vertical shift","values":{"c1":"√x + k","c2":"shifts up (k > 0) or down (k < 0)","c3":"range becomes [k, ∞)"}},{"id":"r2","name":"Horizontal shift","values":{"c1":"√(x − h)","c2":"shifts right (h > 0) or left (h < 0)","c3":"domain becomes [h, ∞)"}},{"id":"r3","name":"Vertical stretch / compression","values":{"c1":"a √x","c2":"stretches (|a| > 1) or compresses (|a| < 1)","c3":"no change"}},{"id":"r4","name":"Reflection over x-axis","values":{"c1":"− √x","c2":"flips upside down","c3":"range becomes (−∞, 0]"}},{"id":"r5","name":"Reflection over y-axis","values":{"c1":"√(−x)","c2":"flips horizontally","c3":"domain becomes (−∞, 0]"}}]};
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSteps } from '@/app/components/graph-studio/lesson'
import { sceneSteps } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Parent Functions at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Square root f(x) = √x","type":"text"},{"id":"c2","name":"Cube root f(x) = ∛x","type":"text"}],"items":[{"id":"r1","name":"Domain","values":{"c1":"[0, ∞)","c2":"(−∞, ∞)"}},{"id":"r2","name":"Range","values":{"c1":"[0, ∞)","c2":"(−∞, ∞)"}},{"id":"r3","name":"Key points","values":{"c1":"(0, 0), (1, 1), (4, 2), (9, 3)","c2":"(−8, −2), (0, 0), (1, 1), (8, 2)"}},{"id":"r4","name":"Graph shape & symmetry","values":{"c1":"starts at origin, rises and bends, concave down; no symmetry","c2":"S-curve through origin; odd symmetry, f(−x) = −f(x)"}},{"id":"r5","name":"Inverse function","values":{"c1":"x² (restricted to x ≥ 0)","c2":"x³ (no restriction)"}},{"id":"r6","name":"Generalizes to","values":{"c1":"even-index ⁿ√x — flatter for higher n","c2":"odd-index ⁿ√x — flatter for higher n"}}]};


// ProcedureV2 (stages) 2026-11-15: replaces the table obj10Table (graphing strategy: step, action, what it gives you); actions and results taken from the table, run on the section's own example.
const radicalGraphingStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { exprNow: 'Found so far' },
  run: {
    label: 'Graph $f(x) = -\\sqrt{x + 2} + 4$',
    start: '$f(x) = -\\sqrt{x + 2} + 4$',
  },
  groups: [
    { label: 'Before plotting', sub: 'steps 1 and 2', kind: 'must', stages: [
      { n: 1, name: 'Parent', what: 'Identify the parent function based on the index', cond: 'Gives: square root family (even) or cube root family (odd)',
        example: 'Parent: $\\sqrt{x}$', exampleNote: 'index $2$ is even, so the square root family' },
      { n: 2, name: 'Domain', what: 'Determine the domain by setting the radicand appropriately', cond: 'Gives: valid input range',
        example: '$x + 2 \\geq 0$, so $x \\geq -2$', exampleNote: 'even index: the radicand must be non-negative' },
    ] },
    { label: 'The points', sub: 'steps 3 and 4', kind: 'must', stages: [
      { n: 3, name: 'Anchor', what: 'Find the starting point (even index) or center point (odd index) after applying shifts', cond: 'Gives: anchor for the graph',
        example: 'Starting point: $(-2, 4)$', exampleNote: 'shifted $2$ left and $4$ up' },
      { n: 4, name: 'More points', what: 'Plot additional points using the transformed function', cond: 'Gives: shape verification',
        example: '$f(2) = -\\sqrt{4} + 4 = 2$', exampleNote: 'the point $(2, 2)$' },
    ] },
    { label: 'The curve', sub: 'step 5', kind: 'out', stages: [
      { n: 5, name: 'Sketch', what: 'Sketch the curve, respecting concavity', cond: 'Gives: finished graph',
        example: 'From $(-2, 4)$ through $(2, 2)$', exampleNote: 'reflected over the $x$-axis, so the curve descends to the right',
        result: 'starts at $(-2, 4)$ and curves downward to the right' },
    ] },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/roots/functions')
const keyWords = [
  "radical functions",
  "square root function",
  "cube root function",
  "graph square root",
  "graph cube root",
  "domain of radical functions",
  "radical function transformations",
  "nth root function",
  "square root graph",
  "inverse of radical function",
  "radical function domain and range",
  "parent radical function",
  "transforming square root functions",
  "radical function examples",
  "graphing radical functions"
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

// obj7 — aggregation: transformations of radical functions
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Transformation</th>
      <th style="${tableHeaders.aggregation}">Form</th>
      <th style="${tableHeaders.aggregation}">Effect on graph</th>
      <th style="${tableHeaders.aggregation}">Effect on domain / range</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x + k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts up (k &gt; 0) or down (k &lt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">range becomes [k, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x − h)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts right (h &gt; 0) or left (h &lt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">domain becomes [h, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical stretch / compression</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a √x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretches (|a| &gt; 1) or compresses (|a| &lt; 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no change</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflection over x-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">− √x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flips upside down</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">range becomes (−∞, 0]</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reflection over y-axis</td>
      <td style="padding: 12px 15px; color: #34495e;">√(−x)</td>
      <td style="padding: 12px 15px; color: #34495e;">flips horizontally</td>
      <td style="padding: 12px 15px; color: #34495e;">domain becomes (−∞, 0]</td>
    </tr>
  </tbody>
</table>
`

// obj10 — aggregation (process): graphing strategy
const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">What it gives you</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">identify the parent function based on the index</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square root family (even) or cube root family (odd)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">determine the domain by setting the radicand appropriately</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">valid input range</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find the starting point (even index) or center point (odd index) after applying shifts</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">anchor for the graph</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">plot additional points using the transformed function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shape verification</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">sketch the curve, respecting concavity</td>
      <td style="padding: 12px 15px; color: #34495e;">finished graph</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary: parent radical functions at a glance
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Property</th>
      <th style="${tableHeaders.summary}">Square root &nbsp; f(x) = √x</th>
      <th style="${tableHeaders.summary}">Cube root &nbsp; f(x) = ∛x</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Key points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 0), (1, 1), (4, 2), (9, 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−8, −2), (0, 0), (1, 1), (8, 2)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph shape &amp; symmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">starts at origin, rises and bends, concave down; no symmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-curve through origin; odd symmetry, f(−x) = −f(x)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² &nbsp; (restricted to x ≥ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x³ &nbsp; (no restriction)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Generalizes to</td>
      <td style="padding: 12px 15px; color: #34495e;">even-index <sup>n</sup>√x — flatter for higher n</td>
      <td style="padding: 12px 15px; color: #34495e;">odd-index <sup>n</sup>√x — flatter for higher n</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "The Square Root Function") — template A,
// definition last. Running instance: f(x) = √x, the side of a square of area
// x, beside √(x + 4), ∛x and √(2x − 1). Old obj1 text is kept in
// sectionsContent.obj1, unused; its two formula boxes, seven passages and
// the square-root FunctionAnalysis frame with its two lines are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciAreaTable = ciTableOpen(['area of the square, x', '0', '1', '4', '9', '16', '2']) +
  ciRow(['side of the square, √x', '0', '1', '2', '3', '4', '≈ 1.414'], { last: true, color: '#2563EB', cols: [1, 2, 3, 4, 5, 6] }) +
  '</tbody></table>'
const ciKinTable = ciTableOpen(['rule', 'question it answers', 'root', 'under the root']) +
  ciRow(['√x', 'side of a square of area x', 'square root', 'x']) +
  ciRow(['√(x + 4)', 'side of a square of area x + 4', 'square root', 'x + 4'], { shade: true }) +
  ciRow(['∛x', 'edge of a cube of volume x', 'cube root', 'x']) +
  ciRow(['√(2x − 1)', 'side of a square of area 2x − 1', 'square root', '2x − 1'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
  title: `Key Terms`,
  content: `
## Function Concepts
 
- [Radical Function](!/algebra/definitions#radical_function) — a function of the form $f(x) = \\sqrt[n]{g(x)}$, where the radicand contains a variable
- [Square Root](!/algebra/definitions#square_root) — the parent function $f(x) = \\sqrt{x}$ with domain $[0, \\infty)$
- [Cube Root](!/algebra/definitions#cube_root) — the parent function $f(x) = \\sqrt[3]{x}$ with domain $(-\\infty, \\infty)$
 
## Determining Behavior
 
- [Index](!/algebra/definitions#index) — even index restricts domain to non-negative radicands; odd index allows all reals
- [Principal Root](!/algebra/definitions#principal_root) — ensures the radical produces one output per input, making it a function
- [Rational Exponent](!/algebra/definitions#rational_exponent) — connects radical functions to power functions as inverses`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

  obj1: {
    title: `The Square Root Function`,
    content: `The parent square root function is:

@academic[formula_callout:The Square Root Function
$$f(x) = \\sqrt{x}$$]@

For each non-negative input, it returns the principal square root.

Domain: $[0, \\infty)$ — only non-negative inputs allowed, following the [properties of radicals](!/algebra/roots/properties).

Range: $[0, \\infty)$ — outputs are non-negative by the principal root convention.

Key points on the graph:

@academic[formula_callout:The Square Root Function
$$(0, 0), \\quad (1, 1), \\quad (4, 2), \\quad (9, 3), \\quad (16, 4)$$]@

The graph starts at the origin and rises to the right. It increases throughout its domain but the rate of increase slows — the curve bends downward, concave down.

The function is one-to-one. It passes the horizontal line test and has an inverse.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Graph of the Square Root Function`,
    content: `The square root graph has a distinctive shape: it begins at a point and curves gradually upward to the right.

At $x = 0$, the graph has an endpoint — no values exist to the left.

As $x$ increases, $\\sqrt{x}$ increases, but each additional unit of input produces less additional output. From $x = 0$ to $x = 1$, the output increases by 1. From $x = 1$ to $x = 4$, only another 1. From $x = 4$ to $x = 9$, another 1.

@academic[formula_callout:Graph of the Square Root Function
$$\\sqrt{100} = 10, \\quad \\sqrt{10000} = 100$$]@

Multiplying the input by 100 only multiplies the output by 10.

The curve is the upper half of a parabola lying on its side. This connection becomes clear when considering inverse functions — the square root is the inverse of squaring restricted to non-negative values.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `The Cube Root Function`,
    content: `The parent cube root function is:

@academic[formula_callout:The Cube Root Function
$$f(x) = \\sqrt[3]{x}$$]@

Unlike the square root, it accepts all real inputs.

Domain: $(-\\infty, \\infty)$ — any real number has a real cube root.

Range: $(-\\infty, \\infty)$ — outputs span all real numbers.

Key points:

@academic[formula_callout:The Cube Root Function
$$(-8, -2), \\quad (-1, -1), \\quad (0, 0), \\quad (1, 1), \\quad (8, 2)$$]@

The graph passes through the origin and extends in both directions.

@academic[fact,id:cube-root-preserves-sign:The cube root keeps the sign
Square roots are never negative, so cube roots might seem the same. $(-y)^3 = -y^3$, so the cube root of a negative number is the negative of the cube root of its absolute value: $\\sqrt[3]{-8} = -2$.
---
builton: Cube root | /algebra/definitions#cube_root
summary: $\\sqrt[3]{x}$ has the sign of $x$.]@

The cube root function is also one-to-one, with the cubing function as its inverse.

@academic[pitfall,aside:true,width:35%:Restricting an odd root
Applying the square root's condition $x \\geq 0$ to $\\sqrt[3]{x}$ cuts off the left half of the graph, losing points like $(-8, -2)$. Since $(-2)^3 = -8$, every real input has a cube root: the domain is $(-\\infty, \\infty)$.
[Read more](!#pitfall-restricting-an-odd-root)]@

The square root and the cube root are written with the same radical sign; only the small index in its crook tells them apart. That index decides which inputs the function accepts, and with it how much of the number line the graph covers. Reading it first is the quickest way to know where a radical graph lives.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Graph of the Cube Root Function`,
    content: `The cube root graph has an S-like shape, though gentler than a cubic.

At $x = 0$, the graph passes through the origin — not an endpoint but an inflection point where concavity changes.

For $x > 0$, the curve rises but flattens as $x$ increases. For $x < 0$, it falls but flattens as $x$ decreases toward negative infinity.

The function is symmetric about the origin:

@academic[formula_callout:Graph of the Cube Root Function
$$f(-x) = -f(x)$$]@

This is odd symmetry. Reflecting the graph across both axes leaves it unchanged.

Growth is slow. Large inputs produce relatively modest outputs:

@academic[formula_callout:Graph of the Cube Root Function
$$\\sqrt[3]{1000} = 10, \\quad \\sqrt[3]{1000000} = 100$$]@

Cube roots tame large numbers, compressing wide ranges into narrower ones.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `General Nth Root Functions`,
    content: `The pattern extends to any positive integer index:

@academic[formula_callout:General Nth Root Functions
$$f(x) = \\sqrt[n]{x}$$]@

For even $n$ (fourth root, sixth root, etc.):

Domain: $[0, \\infty)$

Range: $[0, \\infty)$

Shape resembles the square root — starts at origin, rises to the right, concave down.

Higher even indices produce flatter curves. The fourth root rises more slowly than the square root.

For odd $n$ (fifth root, seventh root, etc.):

Domain: $(-\\infty, \\infty)$

Range: $(-\\infty, \\infty)$

Shape resembles the cube root — S-curve through origin, odd symmetry.

Higher odd indices produce flatter curves. The fifth root is flatter than the cube root.


The index acts on inputs above $1$ and below $1$ in opposite ways. Above $1$, a higher index gives a smaller output: $\\sqrt{16} = 4$, $\\sqrt[4]{16} = 2$, $\\sqrt[8]{16} \\approx 1.41$. Between $0$ and $1$, a higher index gives a larger output: $\\sqrt{0.0625} = 0.25$, $\\sqrt[4]{0.0625} = 0.5$, $\\sqrt[8]{0.0625} \\approx 0.71$. At $x = 1$ itself every root equals $1$, so all these curves pass through the point $(1, 1)$.

`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Domain of Radical Functions`,
    content: `When the radicand is an expression, solve for valid inputs.

@academic[formula_callout:Domain of Radical Functions
$$f(x) = \\sqrt{x - 3}$$]@

The radicand $x - 3$ must be non-negative:

@academic[formula_callout:Domain of Radical Functions
$$x - 3 \\geq 0 \\quad \\Rightarrow \\quad x \\geq 3$$]@

Domain: $[3, \\infty)$.

@academic[formula_callout:Domain of Radical Functions
$$g(x) = \\sqrt{5 - 2x}$$]@

@academic[formula_callout:Domain of Radical Functions
$$5 - 2x \\geq 0 \\quad \\Rightarrow \\quad x \\leq \\frac{5}{2}$$]@

Domain: $(-\\infty, \\frac{5}{2}]$.

@academic[formula_callout:Domain of Radical Functions
$$h(x) = \\sqrt[3]{x + 4}$$]@

Odd index — no restriction on the radicand.

Domain: $(-\\infty, \\infty)$.

These domain calculations use the same principles as [simplifying](!/algebra/roots/simplifying) expressions and solving [radical equations](!/algebra/roots/equations). The index determines whether restrictions apply.

@academic[pitfall,aside:true,width:35%:Forgetting to flip the inequality
Dividing $-2x \\geq -5$ by $-2$ without flipping the sign gives $x \\geq \\frac{5}{2}$, but $x = 3$ makes the radicand $5 - 6 = -1$. Flipping it gives $x \\leq \\frac{5}{2}$, the domain $(-\\infty, \\frac{5}{2}]$.
[Read more](!#pitfall-forgetting-to-flip-the-inequality)]@

The second example is the only one of the three where the variable term has a negative coefficient. The first needs only an addition to isolate $x$, and the third needs nothing at all. In the second, isolating $x$ in $5 - 2x \\geq 0$ ends with a division by $-2$, the one step of solving an inequality that does more than change the numbers.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Transformations`,
    content: `Radical functions transform like any function family.

Vertical shift: $f(x) = \\sqrt{x} + k$

Shifts the graph up if $k > 0$, down if $k < 0$. Range becomes $[k, \\infty)$.

Horizontal shift: $f(x) = \\sqrt{x - h}$

Shifts the graph right if $h > 0$, left if $h < 0$. Domain becomes $[h, \\infty)$.

Vertical stretch or compression: $f(x) = a\\sqrt{x}$

Stretches if $|a| > 1$, compresses if $|a| < 1$.

Reflection over the $x$-axis: $f(x) = -\\sqrt{x}$

The graph flips upside down. Range becomes $(-\\infty, 0]$.

Reflection over the $y$-axis: $f(x) = \\sqrt{-x}$

The graph reflects horizontally. Domain becomes $(-\\infty, 0]$.

Combined example:

@academic[formula_callout:Transformations
$$f(x) = 2\\sqrt{x - 1} + 3$$]@

Start at $(1, 3)$, stretched vertically by factor 2, rising to the right.

@academic[pitfall,aside:true,width:35%:Shifting the wrong way
Reading $\\sqrt{x + 2}$ as a shift right by $2$ puts the start at $(2, 0)$, but $\\sqrt{2 + 2} = 2$, not $0$. The radicand is $0$ at $x = -2$: the graph shifts left and starts at $(-2, 0)$.
[Read more](!#pitfall-shifting-the-wrong-way)]@

Every transformed square root graph is anchored at its starting point, and the rest of the curve is drawn from there. The two coordinates of that point come from different places: the first from inside the radical, the second from the constant added outside it. In the combined example both shifts are positive numbers, yet only one of them appears with a plus sign.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Inverse Relationship with Power Functions`,
    content: `Radical functions and power functions are inverses.

The square root function $f(x) = \\sqrt{x}$ is the inverse of $g(x) = x^2$ when $g$ is restricted to $x \\geq 0$.

@academic[formula_callout:Inverse Relationship with Power Functions
$$f(g(x)) = \\sqrt{x^2} = x \\quad \\text{for } x \\geq 0$$]@

@academic[formula_callout:Inverse Relationship with Power Functions
$$g(f(x)) = (\\sqrt{x})^2 = x \\quad \\text{for } x \\geq 0$$]@

The cube root function $f(x) = \\sqrt[3]{x}$ is the inverse of $g(x) = x^3$ with no restriction needed.

@academic[formula_callout:Inverse Relationship with Power Functions
$$f(g(x)) = \\sqrt[3]{x^3} = x \\quad \\text{for all real } x$$]@

@academic[formula_callout:Inverse Relationship with Power Functions
$$g(f(x)) = (\\sqrt[3]{x})^3 = x \\quad \\text{for all real } x$$]@

`,
  contentAfterRule2: `

The parabola $y = x^2$ and the square root curve are mirror images across this diagonal.

The identity $\\sqrt{x^2} = |x|$ from [properties](!/algebra/roots/properties) explains why the restriction $x \\geq 0$ is needed for the square function. Without it, the square function is not one-to-one and has no inverse.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Finding Inverses of Radical Functions`,
    content: `To find the inverse of a radical function, swap $x$ and $y$, then solve.

@academic[formula_callout:Finding Inverses of Radical Functions
$$f(x) = \\sqrt{x - 5}, \\quad x \\geq 5$$]@

Write as $y = \\sqrt{x - 5}$.

Swap: $x = \\sqrt{y - 5}$

Solve: $x^2 = y - 5$, so $y = x^2 + 5$

The inverse is $f^{-1}(x) = x^2 + 5$, with domain $x \\geq 0$ (matching the range of the original).

@academic[formula_callout:Finding Inverses of Radical Functions
$$g(x) = \\sqrt[3]{2x + 1}$$]@

Swap: $x = \\sqrt[3]{2y + 1}$

Cube: $x^3 = 2y + 1$

Solve: $y = \\frac{x^3 - 1}{2}$

The inverse is $g^{-1}(x) = \\frac{x^3 - 1}{2}$, valid for all real $x$.


Both inverses above are polynomials: once each side is raised to the index, no radical is left. That changes when the radicand already contains a square of $x$. For $f(x) = \\sqrt{1 - x^2}$ with $0 \\leq x \\leq 1$, swapping gives $x = \\sqrt{1 - y^2}$, and squaring gives $x^2 = 1 - y^2$, so solving for $y$ needs one more square root.

The connection between [rational exponents](!/algebra/roots/rational-exponents) and roots makes these inverse relationships algebraically natural. Roots undo powers; powers undo roots.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Graphing Strategy`,
    content: `To graph a transformed radical function:

Identify the parent function based on the index.

Determine the domain by setting the radicand appropriately — non-negative for even index, unrestricted for odd.

Find the starting point (for even index) or the center point (for odd index) after applying shifts.

Plot additional points using the transformed function.

Sketch the curve, respecting concavity — down for even index (up when the curve is reflected over the $x$-axis), changing at inflection for odd index.

@academic[example:Example
$f(x) = -\\sqrt{x + 2} + 4$

Parent: $\\sqrt{x}$

Domain: $x + 2 \\geq 0$, so $x \\geq -2$

Starting point: $(-2, 4)$

Reflected over $x$-axis, so the curve descends to the right.

Additional point: $x = 2$ gives $f(2) = -\\sqrt{4} + 4 = -2 + 4 = 2$

The graph starts at $(-2, 4)$ and curves downward to the right.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Parent Functions at a Glance`,
    content: `The two parent radical functions covered in the sections above can be set side by side as a single reference. The table below collects their domains and ranges, key points, graph shape and symmetry, inverses, and how each pattern generalizes to higher-index roots — useful as a study card and as a quick check when working with transformations or finding inverses.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for most wrong answers with radical functions. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misplaces where a radical function starts. An odd root accepts every real input; an even root needs a radicand of at least $0$, which can mean dividing by a negative number and reversing the inequality; and the graph of $\\sqrt{x - h}$ starts at $x = h$, where the radicand is $0$. Substituting the claimed starting point, or a test value, into the radicand settles each case.`,
    link: '',
  },

}


 const introContent = {
  id: "intro",
  title: "Radicals as Functions",
  content: `When the radicand contains a variable, the radical becomes a function. Each input produces an output through the root operation. The index determines which inputs are valid and what shape the graph takes.

Square root functions and cube root functions are the most common, but the patterns extend to any index. Understanding these functions connects radicals to the broader study of function behavior.`
}


// FAQ pass 2026-10-31: kept the four existing questions. Added how the index
// orders roots above and below 1 (a paragraph and fact box under "General Nth
// Root Functions") and the radical that is its own inverse (fact box under
// "Finding Inverses of Radical Functions"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "Why does the square root graph flatten out as $x$ grows?",
    answer: "Because the output grows far more slowly than the input. Going from $x = 0$ to $x = 1$ raises the output by $1$; earning the next $1$ takes you all the way out to $x = 4$, and the one after that to $x = 9$. Put sharply, $\\sqrt{100} = 10$ but $\\sqrt{10000} = 100$, so multiplying the input by $100$ only multiplies the output by $10$.",
    sectionId: "2"
  },
  obj2: {
    question: "Why does $\\sqrt{x - h}$ shift the graph right rather than left?",
    answer: "Because the endpoint sits where the radicand is zero, and $x - h = 0$ means $x = h$. Subtracting $h$ moves the starting point out to $h$, so a minus sign shifts right. The vertical case only looks opposite because $+k$ acts on the output directly, lifting the whole curve. Inputs and outputs are adjusted on different sides of the function.",
    sectionId: "7"
  },
  obj3: {
    question: "Why isn't $\\sqrt{-x}$ undefined?",
    answer: "Because $-x$ is positive whenever $x$ is negative. The requirement is that the radicand be non-negative, not that the expression under the bar look positive. Solving $-x \\geq 0$ gives $x \\leq 0$, so the domain is $(-\\infty, 0]$ and the graph is the square root curve reflected across the $y$-axis.",
    sectionId: "7"
  },
  obj4: {
    question: "Why does the inverse of $\\sqrt{x}$ need the restriction $x \\geq 0$?",
    answer: "Because $x^2$ on its own is not one-to-one: $3$ and $-3$ both square to $9$, so there is no single value to send $9$ back to. Restricting the squaring function to $x \\geq 0$ makes it one-to-one and gives $\\sqrt{x}$ something to invert. Cube roots need no such restriction, since $x^3$ is already one-to-one over all reals.",
    sectionId: "8"
  },
  obj5: {
    question: "Does a higher index always give a smaller root?",
    answer: "No, only for inputs above $1$. There $\\sqrt{16} = 4$, $\\sqrt[4]{16} = 2$ and $\\sqrt[8]{16} \\approx 1.41$. Between $0$ and $1$ the order reverses: $\\sqrt{0.0625} = 0.25$, but $\\sqrt[4]{0.0625} = 0.5$. At $x = 1$ every root equals $1$. On both sides a higher index pulls the value toward $1$: the $100$th root of a billion is only about $1.23$.",
    sectionId: "5"
  },
  obj6: {
    question: "Is there a radical function that is its own inverse?",
    answer: "Yes, $f(x) = \\sqrt{1 - x^2}$ on $0 \\leq x \\leq 1$. Swapping $x$ and $y$ gives $x = \\sqrt{1 - y^2}$, squaring gives $x^2 = 1 - y^2$, and solving for $y \\geq 0$ returns $y = \\sqrt{1 - x^2}$, the formula it started from. Its graph is a quarter of the unit circle, which is symmetric across the line $y = x$, exactly the mirror an inverse requires.",
    sectionId: "9"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Radical Functions",
    "description": "Learn radical functions: square root and cube root graphs, domain and range, transformations, inverse relationships with power functions, and graphing strategies.",
    "url": "https://www.learnmathclass.com/algebra/roots/functions",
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
      "name": "Radical Functions"
    },
    "teaches": [
      "Square root function definition and graph",
      "Cube root function definition and graph",
      "General nth root functions",
      "Domain of radical functions",
      "Transformations of radical functions",
      "Inverse relationship with power functions",
      "Finding inverses of radical functions",
      "Graphing strategy for radical functions",
      "Comparison of square root and cube root parent functions"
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
        "name": "Roots",
        "item": "https://www.learnmathclass.com/algebra/roots"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Radical Functions",
        "item": "https://www.learnmathclass.com/algebra/roots/functions"
      }
    ]
  }
}



  const fpSqrtRuns = { kind: 'pieces', svgTitle: 'sqrt x rises by 1 over runs of 1, 3 and 5 in x', xRange: [0, 10], yRange: [-1, 4],
    pieces: [
      { fn: () => 1, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[1, 4]], label: { text: 'run 3', x: 2.5, y: 1, pos: 's' } },
      { fn: () => 2, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[4, 9]], label: { text: 'run 5', x: 6.5, y: 2, pos: 's' } },
      { fn: (x) => Math.sqrt(x), from: 0, to: 10, ends: ['closed', null], color: 'f', label: { text: 'y = √x', x: 9.6, y: Math.sqrt(9.6), pos: 's' } },
    ],
    points: [{ x: 1, y: 1, label: '(1, 1)', pos: 'nw' }, { x: 4, y: 2, label: '(4, 2)', pos: 'nw' }, { x: 9, y: 3, label: '(9, 3)', pos: 'nw' }],
    notes: [{ x: 0.3, y: 3.6, text: 'each +1 in output needs a longer run: 1, 3, 5', pos: 'e', color: 'r' }],
    caption: 'Equal rises in √x need ever longer runs in x: 1, 3, 5, …' };
  const fpCbrtOdd = { kind: 'pieces', svgTitle: 'The cube root graph is symmetric about the origin: (8, 2) and (-8, -2)', xRange: [-10, 10], yRange: [-3, 3], xStep: 2,
    pieces: [
      { fn: (x) => x / 4, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-8, 8]] },
      { fn: (x) => Math.cbrt(x), from: -10, to: 10, ends: [null, null], color: 'f', label: { text: 'y = ∛x', x: -5, y: Math.cbrt(-5), pos: 'se' } },
    ],
    points: [{ x: 8, y: 2, label: '(8, 2)', pos: 'nw' }, { x: -8, y: -2, label: '(−8, −2)', pos: 'se' }, { x: 0, y: 0 }],
    notes: [{ x: -9.6, y: 2.5, text: 'f(−x) = −f(x)', pos: 'e', color: 'r' }],
    caption: 'The cube root is odd: ∛(−8) = −2 mirrors ∛8 = 2 through O' };
  const fpEvenIndex = { kind: 'pieces', svgTitle: 'sqrt x and the fourth root of x: equal at 0 and 1, the fourth root lower for x > 1', xRange: [0, 16], yRange: [-1, 5], xStep: 2,
    pieces: [
      { fn: (x) => Math.sqrt(x), from: 0, to: 16, ends: ['closed', null], color: 'f', label: { text: 'y = √x', x: 11, y: Math.sqrt(11), pos: 'nw' } },
      { fn: (x) => x ** 0.25, from: 0, to: 16, ends: ['closed', null], color: 'g', label: { text: 'y = ⁴√x', x: 11, y: 11 ** 0.25, pos: 'se' } },
    ],
    points: [{ x: 1, y: 1, label: 'both 1 at x = 1', pos: 'se' }, { x: 16, y: 4, label: '√16 = 4', pos: 'w' }, { x: 16, y: 2, label: '⁴√16 = 2', pos: 'nw' }],
    notes: [{ x: 0.5, y: 4.6, text: 'higher even index: flatter, still starting at the origin', pos: 'e', color: 'r' }],
    caption: 'Both even roots need x ≥ 0; the fourth root rises more slowly' };
  const fpRadDomains = { kind: 'pieces', svgTitle: 'Domains: sqrt(x-3) for x >= 3, sqrt(5-2x) for x <= 5/2, cube root of (x+4) for all x', xRange: [-6, 8], yRange: [-3, 5],
    pieces: [
      { fn: (x) => Math.cbrt(x + 4), from: -6, to: 8, ends: [null, null], color: 'r', label: { text: 'y = ∛(x+4): all x', x: 7.8, y: Math.cbrt(11.8), pos: 'nw' } },
      { fn: (x) => Math.sqrt(5 - 2 * x), from: -5.5, to: 2.5, ends: [null, 'closed'], color: 'g', label: { text: 'y = √(5−2x): x ≤ 5/2', x: -3, y: Math.sqrt(11), pos: 'ne' } },
      { fn: (x) => Math.sqrt(x - 3), from: 3, to: 8, ends: ['closed', null], color: 'f', label: { text: 'y = √(x−3): x ≥ 3', x: 5.5, y: Math.sqrt(2.5), pos: 'se' } },
    ],
    notes: [{ x: -5.8, y: -2.5, text: 'even roots stop where the radicand reaches 0', pos: 'e', color: 'r' }],
    caption: 'Even-index radicals end at radicand 0; the cube root runs on' };
  const fpRadInverse = { kind: 'pieces', svgTitle: 'f(x) = sqrt(x-5) and its inverse x^2 + 5, x >= 0, mirror images across y = x', xRange: [-1, 12], yRange: [-1, 12],
    pieces: [
      { fn: (x) => x, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-1, 12]], label: { text: 'y = x', x: 11, y: 11, pos: 'nw' } },
      { fn: (x) => Math.sqrt(x - 5), from: 5, to: 12, ends: ['closed', null], color: 'f', label: { text: 'f(x) = √(x − 5)', x: 10, y: Math.sqrt(5), pos: 'se' } },
      { fn: (x) => x * x + 5, from: 0, to: Math.sqrt(7), ends: ['closed', null], color: 'r', label: { text: 'f⁻¹(x) = x² + 5, x ≥ 0', x: 2.2, y: 2.2 * 2.2 + 5, pos: 'e' } },
    ],
    points: [{ x: 9, y: 2, label: '(9, 2)', pos: 'nw' }, { x: 2, y: 9, label: '(2, 9)', pos: 'w' }],
    notes: [{ x: 4.8, y: 0.6, text: 'starts at (5, 0)', pos: 'w' }, { x: 0.3, y: 4.4, text: 'starts at (0, 5)', pos: 'e' }],
    caption: 'Swapping x and y: f⁻¹ takes inputs x ≥ 0, the outputs of f' };
  const conceptIntroFigures = {
    areaTable: ciAreaTable,
    kinTable: ciKinTable,
  };

  const demoUnits = {
    sqrtRuns: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSqrtRuns),
      caption: 'Equal rises, longer runs',
      text: 'The section&#8217;s steps on the graph of y = &#8730;x. The output climbs from 1 to 2 while x runs from 1 to 4, a run of 3, and from 2 to 3 while x runs from 4 to 9, a run of 5. Each further unit of height costs a longer run: the curve keeps rising but flattens.',
    }),
    cbrtOdd: demoUnitFrame({
      svg: renderFunctionPlotV4(fpCbrtOdd),
      caption: 'Odd symmetry of the cube root',
      text: '&#8731;8 = 2 and &#8731;(&#8722;8) = &#8722;2, so (8, 2) and (&#8722;8, &#8722;2) sit on the curve, joined by a dashed segment through the origin. Every point (a, b) has its partner (&#8722;a, &#8722;b): a half-turn about the origin carries the curve onto itself, which is f(&#8722;x) = &#8722;f(x).',
    }),
    evenIndex: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEvenIndex),
      caption: 'Square root and fourth root',
      text: 'Both curves start at the origin and need x &#8805; 0. They meet again at x = 1, where both equal 1. Beyond that the fourth root stays lower: at x = 16 it reaches only 2 while &#8730;16 = 4. The higher even index gives the flatter curve.',
    }),
    radDomains: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRadDomains),
      caption: 'Where each radical exists',
      text: 'The section&#8217;s three functions. &#8730;(x &#8722; 3) begins at x = 3 and runs right; &#8730;(5 &#8722; 2x) runs in from the left and ends at x = 5/2. Each even root stops exactly where its radicand reaches 0. &#8731;(x + 4) has no such point: it continues through x = &#8722;4 and across the whole axis.',
    }),
    radInverse: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRadInverse),
      caption: 'A radical and its inverse',
      text: 'f(x) = &#8730;(x &#8722; 5) starts at (5, 0); its inverse x&#178; + 5 starts at (0, 5). The point (9, 2) on f becomes (2, 9) on the inverse, mirrored across the dashed line y = x. The outputs of f are the numbers y &#8805; 0, so the inverse accepts only x &#8805; 0.',
    }),
  };

  const sqrtProfile = {
    header: {
      kicker: 'parent function',
      title: 'Profile of the square root',
      formula: '$f(x) = \\sqrt{x}$',
    },
    quickStats: [
      { n: '[0, ∞)', label: 'domain' },
      { n: '1-to-1', label: 'invertible' },
    ],
    graph: {
      xRange: [-2, 17.5], yRange: [-0.6, 4.6],
      points: Array.from({ length: 351 }, (_, i) => {
        const x = i * 0.05;
        return [Number(x.toFixed(2)), Number(Math.sqrt(x).toFixed(4))];
      }),
      xTicks: [0, 1, 4, 9, 16], yTicks: [1, 2, 3, 4],
    },
    features: [
      { id: 'start', points: [{ x: 0, y: 0 }] },
      { id: 'keys', points: [{ x: 1, y: 1 }, { x: 4, y: 2 }, { x: 9, y: 3 }, { x: 16, y: 4 }] },
    ],
    intervals: [
      { label: 'domain', spans: [
        { from: null, to: 0, kind: 'soft', text: 'undefined' },
        { from: 0, to: null, kind: 'pos', text: 'defined, x ≥ 0' },
      ] },
      { label: 'direction', spans: [
        { from: 0, to: null, kind: 'pos', text: 'increasing', arrow: 'right' },
      ] },
      { label: 'concavity', spans: [
        { from: 0, to: null, kind: 'neg', text: 'concave down' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'start', label: 'Starts at', value: '(0, 0)' },
        { featureId: 'keys', label: 'Squares', value: '(1,1) to (16,4)' },
      ] },
      { name: 'Global', rows: [
        { label: 'Domain', value: '$[0, \\infty)$', sub: 'only non-negative inputs' },
        { label: 'Range', value: '$[0, \\infty)$', sub: 'principal root is never negative' },
        { label: 'Direction', value: 'increasing throughout' },
        { label: 'Shape', value: 'concave down', sub: 'the rise slows' },
        { label: 'One-to-one', value: 'yes', sub: 'passes the horizontal line test' },
      ] },
    ],
  };

  const cbrtProfile = {
    header: {
      kicker: 'parent function',
      title: 'Profile of the cube root',
      formula: '$f(x) = \\sqrt[3]{x}$',
    },
    quickStats: [
      { n: 'ℝ', label: 'domain' },
      { n: '1-to-1', label: 'invertible' },
    ],
    graph: {
      xRange: [-9, 9], yRange: [-2.6, 2.6],
      points: Array.from({ length: 361 }, (_, i) => {
        const x = -9 + i * 0.05;
        return [Number(x.toFixed(2)), Number(Math.cbrt(x).toFixed(4))];
      }),
      xTicks: [-8, -4, -1, 0, 1, 4, 8], yTicks: [-2, -1, 0, 1, 2],
    },
    features: [
      { id: 'origin', points: [{ x: 0, y: 0 }] },
      { id: 'keys', points: [{ x: -8, y: -2 }, { x: -1, y: -1 }, { x: 1, y: 1 }, { x: 8, y: 2 }] },
    ],
    intervals: [
      { label: 'sign', spans: [
        { from: null, to: 0, kind: 'neg', sign: '−' },
        { from: 0, to: null, kind: 'pos', sign: '+' },
      ] },
      { label: 'direction', spans: [
        { from: null, to: null, kind: 'pos', text: 'increasing everywhere', arrow: 'right' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'origin', label: 'Through', value: '(0, 0)' },
        { featureId: 'keys', label: 'Perfect cubes', value: '(±1, ±1) (±8, ±2)' },
      ] },
      { name: 'Global', rows: [
        { label: 'Domain', value: '$(-\\infty, \\infty)$', sub: 'every real number has a real cube root' },
        { label: 'Range', value: '$(-\\infty, \\infty)$' },
        { label: 'Sign', value: 'preserved', sub: 'negative in, negative out' },
        { label: 'One-to-one', value: 'yes', sub: 'inverse: the cubing function' },
      ] },
    ],
  };

  const radicalStrategyProfile = {
    header: { kicker: 'the worked example', title: 'Profile of a transformed root', formula: 'f(x) = −√(x + 2) + 4' },
    quickStats: [ { n: 'x ≥ −2', label: 'domain' }, { n: '√x', label: 'parent' } ],
    graph: {
      xRange: [-4, 17], yRange: [-1.6, 4.8],
      points: Array.from({ length: 381 }, (_, i) => { const x = -2 + i * 0.05; return [Number(x.toFixed(2)), Number((-Math.sqrt(Math.max(0, x + 2)) + 4).toFixed(4))]; }),
      xTicks: [-2, 0, 2, 7, 14], yTicks: [0, 1, 2, 3, 4],
    },
    features: [
      { id: 'start', kind: 'warm', points: [{ x: -2, y: 4 }] },
      { id: 'pt', points: [{ x: 2, y: 2 }] },
      { id: 'zero', points: [{ x: 14, y: 0 }] },
    ],
    intervals: [
      { label: 'domain', spans: [ { from: null, to: -2, kind: 'soft', text: 'undefined' }, { from: -2, to: null, kind: 'pos', text: 'defined, x ≥ −2' } ] },
      { label: 'direction', spans: [ { from: -2, to: null, kind: 'neg', text: 'decreasing (reflected)' } ] },
      { label: 'concavity', spans: [ { from: -2, to: null, kind: 'pos', text: 'concave up (reflected)' } ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'start', label: 'Starts at', value: '(−2, 4)', tone: 'warm' },
        { featureId: 'pt', label: 'Point', value: '(2, 2)' },
        { featureId: 'zero', label: 'x-intercept', value: '(14, 0)' },
      ] },
      { name: 'Global', rows: [
        { label: 'Parent', value: '$\\sqrt{x}$', sub: 'even index: start point, not centre' },
        { label: 'Domain', value: '$x \\geq -2$', sub: 'from $x + 2 \\geq 0$' },
        { label: 'Range', value: '$(-\\infty, 4]$', sub: 'the start is the highest point' },
        { label: 'Transformations', value: 'left 2, reflect, up 4' },
      ] },
    ],
  };

  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'restricting-an-odd-root', name: `Restricting an odd root`, errorAt: 0,
        what: `The rule that a radicand must be non-negative is learned with square roots and then applied to every radical, so the cube root is given the domain of the square root.`,
        wrong: [`$\\sqrt[3]{x}$ needs $x \\geq 0$, so its domain is $[0, \\infty)$ and $\\sqrt[3]{-8}$ is undefined. In the same way, $h(x) = \\sqrt[3]{x + 4}$ would need $x + 4 \\geq 0$, that is $x \\geq -4$.`],
        right: [`$(-2)^3 = -8$, so $\\sqrt[3]{-8} = -2$. Every real number has exactly one real cube root, so $\\sqrt[3]{x}$ has domain $(-\\infty, \\infty)$, and $h(x) = \\sqrt[3]{x + 4}$ has domain $(-\\infty, \\infty)$ as well.`],
        why: `Square roots come first, and the rule is remembered as "no negatives under a radical" instead of "no negatives under an even root".`,
        check: `Look at the index. If it is odd, try a negative input: $h(-12) = \\sqrt[3]{-8} = -2$ is a real number, although $-12 < -4$.` },
      { id: 'forgetting-to-flip-the-inequality', name: `Forgetting to flip the inequality`, errorAt: 2,
        what: `The domain condition is set up correctly, but the last step, a division by a negative number, keeps the inequality sign as it is.`,
        wrong: [`$$5 - 2x \\geq 0$$`, `$$\\implies -2x \\geq -5$$`, `$$\\implies x \\geq \\frac{5}{2}$$`],
        right: [`$$5 - 2x \\geq 0$$`, `$$\\implies -2x \\geq -5$$`, `Dividing by $-2$ reverses the inequality.`, `$$\\implies x \\leq \\frac{5}{2}$$`, `The domain of $g(x) = \\sqrt{5 - 2x}$ is $(-\\infty, \\frac{5}{2}]$.`],
        why: `Domain conditions are usually solved quickly, like equations, and most of them, such as $x - 3 \\geq 0$, never need a division by a negative number.`,
        check: `Test a value from the wrong answer. $x = 3$ gives $5 - 6 = -1$ under the root, which is not allowed. A value from the right answer, $x = 0$, gives $g(0) = \\sqrt{5}$, a real number.` },
      { id: 'shifting-the-wrong-way', name: `Shifting the wrong way`, errorAt: 0,
        what: `The number added inside the radical is read like the number added outside it, so a plus sign inside is taken as a shift to the right.`,
        wrong: [`$\\sqrt{x + 2}$ is $\\sqrt{x}$ moved right by $2$, so the graph starts at $(2, 0)$ and the domain is $[2, \\infty)$.`],
        right: [`The graph starts where the radicand is $0$. Solving $x + 2 = 0$ gives $x = -2$, so $\\sqrt{x + 2} = \\sqrt{x - (-2)}$ is $\\sqrt{x}$ moved left by $2$. It starts at $(-2, 0)$ and has domain $[-2, \\infty)$. The same reading gives the starting point $(-2, 4)$ of $-\\sqrt{x + 2} + 4$ in the graphing strategy.`],
        why: `Outside the radical, $+k$ moves the graph up, in the direction of its sign. Inside, the shift acts on the input, and it moves the graph against the sign.`,
        check: `Substitute the $x$-coordinate of the starting point into the radicand; it must give $0$. For $x = 2$, $\\sqrt{2 + 2} = 2$, so $(2, 0)$ is not even on the graph. For $x = -2$, $\\sqrt{0} = 0$.` },
    ],
  };

  // Procedure rollout 2026-11-14: The inverse of a radical function, step by step (obj9).
  const radicalInverseSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$f(x) = \\sqrt{x - 5}$, $x \\geq 5$',
      rows: [
        { step: 'Write $y = f(x)$', example: '$y = \\sqrt{x - 5}$' },
        { step: 'Swap $x$ and $y$', example: '$x = \\sqrt{y - 5}$' },
        { step: 'Raise both sides to the index and solve for $y$', example: '$x^2 = y - 5$, so $y = x^2 + 5$' },
        { step: 'State the inverse with its domain', stepSub: 'The domain matches the range of the original', example: '$f^{-1}(x) = x^2 + 5$, $x \\geq 0$' },
      ],
    },
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    rootAsMirror: sceneSteps({"expressions":[{"text":"y = x^2 {x >= 0}","color":"#2563EB","width":2.5}],"view":{"cx":2,"cy":2,"ux":0.02,"uy":0.02}}, [{"text":"The right half of the parabola: $g(x) = x^2$ for $x \\geq 0$."},{"text":"The line $y = x$ is the mirror.","expressions":[{"text":"y = x^2 {x >= 0}","color":"#2563EB","width":2.5},{"text":"y = x","color":"#94a3b8","width":1.5,"dashed":true}]},{"text":"Reflected in the mirror, the half parabola becomes $f(x) = \\sqrt{x}$ (amber): the point $(2, 4)$ goes to $(4, 2)$.","expressions":[{"text":"y = x^2 {x >= 0}","color":"#2563EB","width":2.5},{"text":"y = x","color":"#94a3b8","width":1.5,"dashed":true},{"text":"y = sqrt(x)","color":"#B45309","width":2.5}],"annotations":[{"type":"point","x":2,"y":4,"style":"solid","color":"#2563EB","label":"(2, 4)"},{"type":"point","x":4,"y":2,"style":"solid","color":"#B45309","label":"(4, 2)"}]},{"text":"With the whole parabola, the mirror image has two heights over each $x$ (the dashed lower branch), so it is not a function. That is why the restriction $x \\geq 0$ is needed.","expressions":[{"text":"y = x^2","color":"#2563EB","width":2.5},{"text":"y = x","color":"#94a3b8","width":1.5,"dashed":true},{"text":"y = sqrt(x)","color":"#B45309","width":2.5},{"text":"y = -sqrt(x)","color":"#B45309","width":2,"dashed":true}]}], {"width":560,"height":320}),
  }
return {
  props: {
    pageTheorems,
    gsFigures,
    radicalInverseSteps,
    pitfallData,
    radicalStrategyProfile,
    cbrtProfile,
    sqrtProfile,
    sectionsContent,
    introContent,
    obj7Table,
    obj10Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Radical Functions: Graphs, Domain & Transformations | Learn Math Class",
      description: "Learn radical functions: square root and cube root graphs, domain and range, transformations, inverse relationships with power functions, and graphing strategies.",
      keywords: keyWords.join(", "),
      url: "/algebra/roots/functions",
      name: "Radical Functions"
    },
  }
}
   }

// export default function FunctionsPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function FunctionsPage({ pageTheorems,  gsFigures, radicalInverseSteps, pitfallData,radicalStrategyProfile, cbrtProfile, sqrtProfile, seoData, sectionsContent, introContent, obj7Table, obj10Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Squaring turns the side of a square into its area; the square root goes back, from the area to the side.`,
        content: [
          `A square of area $9$ has side $3$, a square of area $16$ has side $4$. Feeding in areas and reading off sides is a rule that turns each allowed number into exactly one number — a function.`,
          ciTable('areaTable'),
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Many rules work the same way: take an expression in x, then take a root of it.`,
        content: [
          ciTable('kinTable'),
          `Each one returns one value per input — the principal root — so each one is a function of $x$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [radical function](!/algebra/definitions#radical_function) is a function whose rule takes a root of an expression containing the variable, $f(x) = \\sqrt[n]{g(x)}$. The simplest one, $f(x) = \\sqrt{x}$, is the parent of the square-root family.`,
        formula: [
          `The parent square root function is:`,
          `@academic[formula_callout:The Square Root Function
$$f(x) = \\sqrt{x}$$]@`,
          `For each non-negative input, it returns the principal square root.`,
        ],
        footer: `So $\\sqrt{x}$, $\\sqrt{x + 4}$, $\\sqrt[3]{x}$ and $\\sqrt{2x - 1}$ are all radical functions.`,
      },
      {
        id: 'kind',
        lead: `The parent square root function has a fixed domain, range and shape — the profile every square-root graph is built from.`,
        content: [
          `Domain: $[0, \\infty)$ — only non-negative inputs allowed, following the [properties of radicals](!/algebra/roots/properties).`,
          `Range: $[0, \\infty)$ — outputs are non-negative by the principal root convention.`,
          `Key points on the graph:`,
          `@academic[formula_callout:The Square Root Function
$$(0, 0), \\quad (1, 1), \\quad (4, 2), \\quad (9, 3), \\quad (16, 4)$$]@`,
          `The graph starts at the origin and rises to the right. It increases throughout its domain but the rate of increase slows — the curve bends downward, concave down.`,
          `The function is one-to-one. It passes the horizontal line test and has an inverse.`,
            `Everything above, in one picture: the graph of $f(x) = \\sqrt{x}$ with its starting point and the four perfect-square points, the strips for where it is defined, its direction and its bend, and the domain, range and one-to-one property beneath.`,
            <DiagramFrameV2
              key={'obj1-profile'}
              id="square-root-profile"
              title="Profile of the square root"
              source="/algebra/roots/functions"
            >
              <FunctionAnalysis data={sqrtProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
            </DiagramFrameV2>,
            `The perfect squares are the easy points to plot because their roots are whole numbers, and their spacing shows the slowing rise: each step of $1$ in height needs a longer run along $x$, from $1$ to $3$ to $5$ to $7$. The [square root visualizer](!/visual-tools/square-root) shows the same spacing as squares on a grid.`,
        ],
      },
      {
        id: 'caveat',
        lead: `An even root needs a non-negative radicand, so a radical function is not always defined everywhere.`,
        content: `$\\sqrt{x}$ has no real value at $x = -4$, while $\\sqrt{x + 4}$ starts exactly there, and $\\sqrt[3]{x}$ is defined for every $x$ — see [the cube root function](!/algebra/roots/functions#3). How to find where any radical function is defined is the subject of [domain of radical functions](!/algebra/roots/functions#6).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the graph of the square root, the cube root function and its graph, general nth root functions, domains, transformations, the inverse relationship with power functions, and a graphing strategy.`,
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
          <div key={'unit-sqrtRuns'} dangerouslySetInnerHTML={{ __html: demoUnits.sqrtRuns }} />,
          `The runs grow 1, 3, 5, …: the odd numbers, since (n + 1)² − n² = 2n + 1.`,
          `@academic[punchline:The square root keeps rising without limit, but each extra unit of height costs a longer stretch of input.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          `The cube root's profile, side by side with what the square root allowed: $f(x) = \\sqrt[3]{x}$ is defined on the whole line, passes through the origin, and takes the perfect-cube points $(-8, -2)$, $(-1, -1)$, $(1, 1)$ and $(8, 2)$.`,
          <DiagramFrameV2
            key={'obj3-profile'}
            id="cube-root-profile"
            title="Profile of the cube root"
            source="/algebra/roots/functions"
          >
            <FunctionAnalysis data={cbrtProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrameV2>,
          `The sign strip is the rule above made visible: everything left of $0$ maps below the axis and everything right of it maps above, so the graph never leaves the lower-left and upper-right quarters of the plane.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-cbrtOdd'} dangerouslySetInnerHTML={{ __html: demoUnits.cbrtOdd }} />,
          `The square root has no such partner points: its graph lives only at x ≥ 0.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-root-inverse-of-power'} id="root-inverse-of-power" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-evenIndex'} dangerouslySetInnerHTML={{ __html: demoUnits.evenIndex }} />,
          `Between 0 and 1 the order flips: there the fourth root is the higher curve.`,
          `@academic[punchline:Whether the index is even or odd decides the domain and the shape; how large it is only decides how flat the curve runs.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-radDomains'} dangerouslySetInnerHTML={{ __html: demoUnits.radDomains }} />,
          `For an even root, solve radicand ≥ 0; for an odd root, there is nothing to solve.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrameV2
            key={'feature-matrix-functions-transformations-matrix'}
            id="functions-transformations-matrix"
            title="Transformations"
            source="/algebra/roots/functions"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrameV2>,
          `@academic[punchline:A number added inside the radical shifts the graph against its sign; a number added outside shifts it with its sign.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-inverse-graph-reflection'} id="inverse-graph-reflection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule2,
          <GraphSteps key={'gs-rootAsMirror'} steps={gsFigures.rootAsMirror} caption={"The square root as the mirror image of half a parabola."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "The square root is half a parabola lying on its side. The other half had to go, so that each $x$ keeps a single value.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-procedure'}
            id="radical-inverse-steps"
            title="The inverse of a radical function, step by step"
            source="/algebra/roots/functions"
            before={"The first function of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={radicalInverseSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-radInverse'} dangerouslySetInnerHTML={{ __html: demoUnits.radInverse }} />,
          `Without the restriction x ≥ 0, x² + 5 would not be one-to-one and could not be the inverse.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'procedure-radical-graphing-stages'}
            id="radical-graphing-strategy-steps"
            title="Graphing a Radical Function in Five Steps"
            source="/algebra/roots/functions"
            related={false}
          >
            <ProcedureV2 data={radicalGraphingStages} variant="stages" />
          </DiagramFrame>,
          `The example, carried one step further. The graph of $f(x) = -\\sqrt{x + 2} + 4$ starts at $(-2, 4)$, passes through $(2, 2)$, and crosses the $x$-axis where $\\sqrt{x + 2} = 4$, that is at $x = 14$. Its domain is $x \\geq -2$ and, since it only falls from its start, its range is $(-\\infty, 4]$.`,
          <DiagramFrameV2
            key={'obj10-profile'}
            id="radical-strategy-profile"
            title="Profile of −√(x + 2) + 4"
            source="/algebra/roots/functions"
          >
            <FunctionAnalysis data={radicalStrategyProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrameV2>,
          `Each step of the strategy shows up in the profile: the parent and its index fix the start point instead of a centre, the radicand fixes the domain strip, and the reflection over the $x$-axis turns the rising, concave-down $\\sqrt{x}$ into a falling, concave-up curve.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrameV2
            key={'feature-matrix-functions-parent-functions-at-glance-matrix'}
            id="functions-parent-functions-at-glance-matrix"
            title="Parent Functions at a Glance"
            source="/algebra/roots/functions"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="radical-function-pitfalls"
            title="Common pitfalls with radical functions"
            source="/algebra/roots/functions"
            after={sectionsContent.obj12.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Radical Functions FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Radical Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/roots/functions" />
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