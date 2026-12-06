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
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import equationVisualizerDiagrams from '@/app/components/algebra/equations/visualizer/equationVisualizerDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import polyEqIneqNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-polynomials-equations-inequalities'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The roots of a polynomial and how to find them. The page covers the link between roots and factors, how many roots a polynomial has, multiplicity, finding roots by factoring, the quadratic formula, the Rational Root Theorem and synthetic division, real versus complex roots, roots on the graph and the sum and product of roots.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="34" x2="72" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M9.6 60.0 L10.4 60.0 L11.2 59.9 L12.0 56.1 L12.8 52.5 L13.6 49.2 L14.4 46.1 L15.2 43.3 L16.0 40.7 L16.8 38.3 L17.6 36.1 L18.4 34.1 L19.2 32.4 L20.0 30.8 L20.8 29.4 L21.6 28.2 L22.4 27.1 L23.2 26.2 L24.0 25.5 L24.8 24.9 L25.6 24.5 L26.4 24.2 L27.2 24.0 L28.0 23.9 L28.8 23.9 L29.6 24.1 L30.4 24.3 L31.2 24.7 L32.0 25.1 L32.8 25.6 L33.6 26.1 L34.4 26.7 L35.2 27.4 L36.0 28.1 L36.8 28.8 L37.6 29.6 L38.4 30.4 L39.2 31.2 L40.0 32.0 L40.8 32.8 L41.6 33.6 L42.4 34.4 L43.2 35.2 L44.0 35.9 L44.8 36.6 L45.6 37.3 L46.4 37.9 L47.2 38.4 L48.0 38.9 L48.8 39.3 L49.6 39.7 L50.4 39.9 L51.2 40.1 L52.0 40.1 L52.8 40.0 L53.6 39.8 L54.4 39.5 L55.2 39.1 L56.0 38.5 L56.8 37.8 L57.6 36.9 L58.4 35.8 L59.2 34.6 L60.0 33.2 L60.8 31.6 L61.6 29.9 L62.4 27.9 L63.2 25.7 L64.0 23.3 L64.8 20.7 L65.6 17.9 L66.4 14.8 L67.2 11.5 L68.0 7.9 L68.8 4.1 L69.6 4.0 L70.4 4.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19.37985665862904" cy="34" r="2.3" fill="#854F0B"/><circle cx="40.0" cy="34" r="2.3" fill="#854F0B"/><circle cx="60.620143341370955" cy="34" r="2.3" fill="#854F0B"/><text x="40" y="70" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">p(r) = 0</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Root-Finding Methods at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"When it applies","type":"text"},{"id":"c2","name":"What it produces","type":"text"},{"id":"c3","name":"Limitation","type":"text"}],"items":[{"id":"r1","name":"Factoring","values":{"c1":"polynomial factors cleanly over the integers","c2":"all roots directly readable from the factors","c3":"not every polynomial factors over the integers"}},{"id":"r2","name":"Quadratic formula","values":{"c1":"degree 2 polynomial (or a quadratic factor)","c2":"both roots exactly (real or complex)","c3":"degree 2 only"}},{"id":"r3","name":"Rational Root Theorem","values":{"c1":"polynomial with integer coefficients, any degree","c2":"finite candidate list ± p ⁄ q to test for rational roots","c3":"misses irrational and complex roots"}},{"id":"r4","name":"Synthetic division","values":{"c1":"testing a candidate root and reducing degree","c2":"remainder (= P(r)) and reduced quotient in one pass","c3":"requires a candidate; chains best with RRT"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Common Mistakes"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Wrong","type":"text"},{"id":"c2","name":"Right","type":"text"}],"items":[{"id":"r1","name":"Root-to-factor sign","values":{"c1":"root r = 3 → factor (x + 3)","c2":"root r = 3 → factor (x − 3)"}},{"id":"r2","name":"Forgetting multiplicity","values":{"c1":"(x − 1)³ has \"three different roots\"","c2":"one distinct root x = 1 with multiplicity 3"}},{"id":"r3","name":"Missing conjugate","values":{"c1":"2 + 3i is a root but 2 − 3i is not listed","c2":"real-coefficient polynomial ⇒ conjugate is also a root"}},{"id":"r4","name":"Quadratic formula sign","values":{"c1":"x² + 6x + 5 → x = (6 ± √…) ⁄ 2","c2":"x = (−6 ± √…) ⁄ 2 (the leading − applies to all of b)"}},{"id":"r5","name":"Abandoning RRT early","values":{"c1":"stopping after a few candidates fail","c2":"every candidate must be tested before concluding none work"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Finding Roots — Quadratic Formula"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Discriminant Δ = b² − 4ac","features":[{"id":"c1","name":"Nature of roots","type":"text"},{"id":"c2","name":"Graph at x-axis","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Δ > 0","values":{"c1":"two distinct real roots","c2":"two x-intercepts","c3":"x² − 5x + 6 (Δ = 1) → x = 2, 3"}},{"id":"r2","name":"Δ = 0","values":{"c1":"one repeated real root","c2":"touches at one point","c3":"x² − 4x + 4 (Δ = 0) → x = 2 (mult. 2)"}},{"id":"r3","name":"Δ < 0","values":{"c1":"two complex conjugate roots","c2":"no x-intercept","c3":"x² + 2x + 5 (Δ = −16) → x = −1 ± 2i"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Multiplicity"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Multiplicity","features":[{"id":"c1","name":"Graph behavior at the root","type":"text"},{"id":"c2","name":"Example factor","type":"text"}],"items":[{"id":"r1","name":"1 (simple root)","values":{"c1":"crosses the x-axis cleanly","c2":"(x − r)"}},{"id":"r2","name":"Even (2, 4, …)","values":{"c1":"touches the x-axis and turns back (no crossing)","c2":"(x − r)², (x − r)⁴"}},{"id":"r3","name":"Odd ≥ 3","values":{"c1":"crosses with visible flattening near the intercept","c2":"(x − r)³, (x − r)⁵"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find all roots of a polynomial", href: "/algebra/polynomials/methods/find-all-roots", desc: "Rational roots first, divide them out, finish with the quadratic formula; count multiplicities.", level: "composite", here: "#13" },
    ] },
    { title: "More polynomial methods", items: [
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
      { skill: "Use synthetic division", href: "/algebra/polynomials/methods/synthetic-division", desc: "Divide by $x - r$ with coefficients only: bring down, multiply by $r$, add, repeat.", level: "composite" },
      { skill: "Graph a polynomial", href: "/algebra/polynomials/methods/graph-polynomials", desc: "End behaviour from the leading term, intercepts, cross or touch at each root, then sketch.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Use the quadratic formula", href: "/algebra/equations/methods/quadratic-formula", desc: "Read off a, b, c and substitute; works for every quadratic, factorable or not.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/polynomials/methods", label: "All polynomial methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/polynomials/roots')

  const keyWords = [
  "roots of a polynomial",
  "polynomial roots",
  "zeros of a polynomial",
  "find polynomial roots",
  "polynomial root multiplicity",
  "quadratic formula roots",
  "rational root theorem",
  "roots and factors",
  "complex roots polynomial",
  "conjugate pairs roots",
  "Vieta's formulas",
  "sum and product of roots",
  "polynomial x-intercepts",
  "how to find polynomial roots",
  "number of roots polynomial"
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

  // obj4 — aggregation: multiplicity and resulting graph behavior at the x-axis
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Multiplicity</th>
      <th style="${tableHeaders.aggregation}">Graph behavior at the root</th>
      <th style="${tableHeaders.aggregation}">Example factor</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 &nbsp;(simple root)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">crosses the x-axis cleanly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − r)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even &nbsp;(2, 4, …)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">touches the x-axis and turns back &nbsp;(no crossing)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − r)<sup>2</sup>, &nbsp;(x − r)<sup>4</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Odd ≥ 3</td>
      <td style="padding: 12px 15px; color: #34495e;">crosses with visible flattening near the intercept</td>
      <td style="padding: 12px 15px; color: #34495e;">(x − r)<sup>3</sup>, &nbsp;(x − r)<sup>5</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj6 — comparison: discriminant Δ predicts the nature of quadratic roots
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Discriminant &nbsp;Δ = b<sup>2</sup> − 4ac</th>
      <th style="${tableHeaders.comparison}">Nature of roots</th>
      <th style="${tableHeaders.comparison}">Graph at x-axis</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Δ &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two distinct real roots</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two x-intercepts</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> − 5x + 6 &nbsp;(Δ = 1) &nbsp;→&nbsp; x = 2, 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Δ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one repeated real root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">touches at one point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> − 4x + 4 &nbsp;(Δ = 0) &nbsp;→&nbsp; x = 2 &nbsp;(mult. 2)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Δ &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">two complex conjugate roots</td>
      <td style="padding: 12px 15px; color: #34495e;">no x-intercept</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>2</sup> + 2x + 5 &nbsp;(Δ = −16) &nbsp;→&nbsp; x = −1 ± 2i</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: common root-specific mistakes
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Wrong</th>
      <th style="${tableHeaders.aggregation}">Right</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Root-to-factor sign</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">root r = 3 &nbsp;→&nbsp; factor (x + 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">root r = 3 &nbsp;→&nbsp; factor (x − 3)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting multiplicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − 1)<sup>3</sup> has &quot;three different roots&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one distinct root x = 1 with multiplicity 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Missing conjugate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 + 3i is a root but 2 − 3i is not listed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real-coefficient polynomial &nbsp;⇒&nbsp; conjugate is also a root</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic formula sign</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> + 6x + 5 &nbsp;→&nbsp; x = (6 ± √…) ⁄ 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = (−6 ± √…) ⁄ 2 &nbsp;(the leading − applies to all of b)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Abandoning RRT early</td>
      <td style="padding: 12px 15px; color: #34495e;">stopping after a few candidates fail</td>
      <td style="padding: 12px 15px; color: #34495e;">every candidate must be tested before concluding none work</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — summary: capstone comparison of the four root-finding methods on this page
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Method</th>
      <th style="${tableHeaders.summary}">When it applies</th>
      <th style="${tableHeaders.summary}">What it produces</th>
      <th style="${tableHeaders.summary}">Limitation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Factoring</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">polynomial factors cleanly over the integers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all roots directly readable from the factors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not every polynomial factors over the integers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degree 2 polynomial &nbsp;(or a quadratic factor)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both roots exactly &nbsp;(real or complex)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degree 2 only</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational Root Theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">polynomial with integer coefficients, any degree</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finite candidate list ± p ⁄ q to test for rational roots</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">misses irrational and complex roots</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Synthetic division</td>
      <td style="padding: 12px 15px; color: #34495e;">testing a candidate root and reducing degree</td>
      <td style="padding: 12px 15px; color: #34495e;">remainder &nbsp;(= P(r)) &nbsp;and reduced quotient in one pass</td>
      <td style="padding: 12px 15px; color: #34495e;">requires a candidate; chains best with RRT</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "What is a Root?") — template A,
    // definition last. Running instance: P(x) = x² − 5x + 6 from the section's
    // example, roots 2 and 3. Old obj1 text is kept in sectionsContent.obj1,
    // unused; its example box, four passages and the rootCheck demo frame with
    // its line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciInputTable = ciTableOpen(['input x', 'P(x) = x² − 5x + 6', 'output is 0?']) +
      ciRow(['0', '0 − 0 + 6 = 6', 'no']) +
      ciRow(['1', '1 − 5 + 6 = 2', 'no'], { shade: true }) +
      ciRow(['2', '4 − 10 + 6 = 0', 'yes'], { color: '#2563EB', cols: [1, 2] }) +
      ciRow(['3', '9 − 15 + 6 = 0', 'yes'], { shade: true, color: '#2563EB', cols: [1, 2] }) +
      ciRow(['4', '16 − 20 + 6 = 2', 'no'], { last: true }) +
      '</tbody></table>'

    const sectionsContent={

     
obj0: {
  title: `Key Terms`,
  content: `
## Core Concepts
 
- [Root (of a Polynomial)](!/algebra/definitions#root_(of_a_polynomial)) — a value $r$ where $P(r) = 0$
- [Multiplicity](!/algebra/definitions#multiplicity) — how many times $(x-r)$ appears as a factor
- [Factoring](!/algebra/definitions#factoring) — root $r$ gives factor $(x-r)$ and vice versa
 
## Root-Finding Tools
 
- [Factor Theorem](!/algebra/definitions#factor_theorem) — $(x-c)$ is a factor iff $P(c) = 0$
- [Rational Root Theorem](!/algebra/definitions#rational_root_theorem) — narrows rational root candidates to $\\pm p/q$
- [Synthetic Division](!/algebra/definitions#synthetic_division) — efficient testing and factor extraction
- [Vieta's Formulas](!/algebra/definitions#vieta's_formulas) — relate root sums and products to coefficients
 
## Existence and Count
 
- [Fundamental Theorem of Algebra](!/algebra/definitions#fundamental_theorem_of_algebra) — exactly $n$ complex roots for degree $n$
- [Degree (of a Polynomial)](!/algebra/definitions#degree_(of_a_polynomial)) — caps the number of real roots at $n$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
    obj1: {
  title: `What is a Root?`,
  content: `A root of a polynomial $P(x)$ is a value $r$ such that $P(r) = 0$. The terms "root," "zero," and "solution" all refer to the same thing — an input that makes the polynomial vanish.

@academic[example:Example
Consider $P(x) = x^2 - 5x + 6$. Testing $x = 2$ gives $P(2) = 4 - 10 + 6 = 0$. Testing $x = 3$ gives $P(3) = 9 - 15 + 6 = 0$. Both values produce zero, so both are roots. Any other input — say $x = 1$ — yields $P(1) = 1 - 5 + 6 = 2 \\neq 0$, confirming that $1$ is not a root.]@

Verification is always available through direct substitution. Claim that $r$ is a root, substitute it into $P(x)$, and check whether the result is zero. This test is definitive — no ambiguity, no approximation. A value either satisfies $P(r) = 0$ or it does not.

Roots answer a precise question: for which values of $x$ does $P(x) = 0$? This question drives equation-solving throughout algebra. Setting a polynomial equal to zero and finding its roots is equivalent to solving the corresponding polynomial equation.

To find the roots of a specific polynomial of degree four or less, use the [polynomial equation solver](!/algebra/calculators/equations/polynomial).`,
  before: ``,
  after: ``,
  link: '',
},
  notation: {
    title: `Polynomial Notation`,
    lead: `Subscripts that name coefficients by their job, the degree mark and its strange zero case, and the exponent that counts roots.`,
    inherited: `$P(x)$ as function notation — [functions](!/functions/basics); the enumeration subscripts $x_1, x_2$ — [quadratic notation](!/algebra/equations/quadratic#notation); $i$ — [complex numbers](!/complex-numbers/basics).`,
    entries: [
      {
        id: 'coefficient-subscripts',
        tex: `$a_n x^n + \\cdots + a_1 x + a_0$`,
        read: `a-n x to the n, down to a-one x, plus a-zero`,
        means: `Each coefficient's subscript names the power it multiplies — $a_3$ rides $x^3$, $a_0$ rides $x^0 = 1$. The pairing is the whole convention: any polynomial of any degree can be discussed with one line of symbols.`,
        cases: `Standard form runs the powers downward, $a_n \\neq 0$ in front — the leading coefficient. A missing term is a **zero** coefficient, not a missing slot: $x^3 + 1$ silently carries $a_2 = 0$ and $a_1 = 0$, which matters the moment long or synthetic division lines terms up by degree.`,
        alsoWritten: `$a, b, c$ for low degrees — the [quadratic's](!/algebra/equations/quadratic#notation) lettering; the subscript machinery takes over when the degree outgrows the alphabet.`,
        confusedWith: `Enumeration. These subscripts index **positions in the polynomial**, not a list of separate unknowns — $a_2$ is one number with a job title, not the second of several answers.`,
      },
      {
        id: 'degree-mark',
        tex: `$\\deg P = n$`,
        read: `The degree of P is n`,
        means: `The degree operator: the highest power carrying a nonzero coefficient. Written $\\deg$ in formal work; spelled out as “degree” in this page's prose — same content.`,
        cases: `A nonzero constant has $\\deg P = 0$. The zero polynomial is the strange case: its degree is left **undefined** — or set to $-\\infty$ in texts that want $\\deg(PQ) = \\deg P + \\deg Q$ to survive every product. Both conventions circulate; neither calls it degree zero.`,
        alsoWritten: `$\\partial P$ in some older algebra texts — long displaced because the symbol now belongs to partial derivatives.`,
        confusedWith: `The number of terms. $x^{100} + 1$ has two terms and degree $100$ — degree reads the top exponent, not the length.`,
      },
      {
        id: 'multiplicity-exponent',
        tex: `$(x - r)^m$`,
        read: `The factor x minus r, to the multiplicity m`,
        means: `On a factor, the exponent is a **root-counter**: it says the root $r$ is hit $m$ times. The concept and its geometry live in **Multiplicity** below — the notation's job is bookkeeping.`,
        cases: `The phrase “counted with multiplicity” activates the convention: only under it does a degree-$n$ polynomial have **exactly** $n$ roots, as in **Number of Roots** below. Without it, $(x-2)^3(x+1)$ reports two roots; with it, four.`,
        alsoWritten: `“Double root”, “triple root” — the spoken forms of $m = 2, 3$.`,
        confusedWith: `An ordinary power to expand. Expanding $(x - 2)^3$ destroys exactly the information the exponent was displaying — factored form is the readable form, and the multiplicity is only visible there.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/polynomials`,
    parentLabel: `Polynomials`,
  },
  

    obj2: {
  title: `Roots and Factors`,
  content: `Roots and factors encode the same information in different forms. The connection between them is one of the most important relationships in algebra.

`,
  contentAfterRule1: `

The polynomial $x^2 - 5x + 6$ factors as $(x - 2)(x - 3)$. The factors immediately reveal the roots: $x = 2$ and $x = 3$. No further calculation is needed. Factored form makes roots visible at a glance.

@academic[pitfall,aside:true,width:35%:Keeping the root's sign in the factor
Turning the root $r = 3$ into the factor $(x + 3)$ copies its sign; that factor is zero at $x = -3$, not at $3$. The factor is $(x - r) = (x - 3)$.
[Read more](!#12)]@

This connection works in reverse too. Discovering a single root opens the door to further factoring. If testing reveals that $r = 2$ is a root of a cubic, dividing by $(x - 2)$ reduces the cubic to a quadratic. The quadratic may then be factored or solved by formula, uncovering the remaining roots. Each root found peels away one factor and lowers the degree by one.`,
  before: ``,
  after: ``,
  link: '',
},
  
 

    obj3: {
  title: `Number of Roots`,
  content: `The degree of a polynomial sets a strict bound on how many roots it can have.

A polynomial of degree $n$ has at most $n$ real roots. A quadratic can have at most two, a cubic at most three, a degree $10$ polynomial at most ten. This upper bound applies to real roots — the roots that appear on the number line.

The Fundamental Theorem of Algebra sharpens this.

`,
  contentAfterRule2: `

A degree $5$ polynomial always has exactly five complex roots — some may be real, some may involve $i$, and some may repeat, but the count is always five.


The gap between "at most $n$ real roots" and "exactly $n$ complex roots" explains what happens when a polynomial appears to have fewer roots than its degree suggests. The polynomial $x^2 + 1$ has degree $2$ but no real roots. Its two roots, $x = i$ and $x = -i$, exist in the complex number system. The polynomial $x^3 - x$ has degree $3$ and three real roots: $0$, $1$, and $-1$. The number of real roots varies; the number of complex roots (counting multiplicity) never does.`,
  before: ``,
  after: ``,
  link: '',
},
   
    obj4: {
  title: `Multiplicity`,
  content: `A root's multiplicity measures how many times it appears as a factor.

In $P(x) = (x - 2)^3(x + 1)$, the root $x = 2$ appears three times — it has multiplicity $3$. The root $x = -1$ appears once — it has multiplicity $1$. The total count, $3 + 1 = 4$, matches the degree of the polynomial.

@academic[pitfall,aside:true,width:35%:Counting a repeated root as different roots
Reading $(x + 4)^2(x - 1)$ as a cubic with three different roots counts $-4$ twice. It has two distinct roots, $-4$ with multiplicity $2$ and $1$ with multiplicity $1$, which still add up to $2 + 1 = 3$.
[Read more](!#12)]@

A root with multiplicity $1$ is called a simple root. A root with multiplicity greater than $1$ is called a repeated root. The polynomial $(x - 5)^2(x + 3)^2$ has two repeated roots, each with multiplicity $2$, and no simple roots.

Multiplicity carries geometric meaning.

`,
  contentAfterRule4: `

The higher the multiplicity, the flatter the curve at that root.

Multiplicity also affects calculus and algebraic analysis. A root of multiplicity $k$ means not only that $P(r) = 0$, but that the first $k - 1$ derivatives also vanish at $r$. This deeper vanishing is what creates the flattening visible in the graph.`,
  before: ``,
  after: ``,
  link: '',
},

    obj5: {
  title: `Finding Roots — Factoring`,
  content: `When a polynomial can be [factored](!/algebra/polynomials/factoring) completely, its roots appear directly.

The polynomial $x^2 - 7x + 10$ factors as $(x - 2)(x - 5)$. Setting each factor equal to zero gives $x = 2$ and $x = 5$. The roots are read straight from the factored form with no additional work.

This approach works whenever factoring is feasible. The polynomial $x^3 - 4x$ factors as $x(x^2 - 4) = x(x - 2)(x + 2)$, revealing three roots: $0$, $2$, and $-2$. The key step — extracting a common factor first — exposed a difference of squares that factored further.

@academic[pitfall,aside:true,width:35%:Dividing by the variable
Dividing $x^3 - 4x = 0$ by $x$ leaves $x^2 = 4$, so only $2$ and $-2$ are found and the root $0$ is lost. Factoring out $x$ keeps all three: $x(x - 2)(x + 2) = 0$ gives $0$, $2$ and $-2$.
[Read more](!#pitfall-dividing-by-the-variable)]@

Once the polynomial is written as a product, the roots come from the zero-product property: a product equals zero exactly when at least one of its factors does. Each factor is set equal to zero on its own, and each one solved gives a root.

Factoring has limits. Not every polynomial factors neatly over the integers, and recognizing the correct technique requires practice. For polynomials that resist factoring, other methods — the quadratic formula, the rational root theorem, or synthetic division — take over. But when factoring works, it is the most direct path from a polynomial to its roots.`,
  before: ``,
  after: ``,
  link: '',
},

    obj6: {
  title: `Finding Roots — Quadratic Formula`,
  content: `For any quadratic polynomial $ax^2 + bx + c$ with $a \\neq 0$, the roots are given by:

@academic[formula_callout:Quadratic Formula
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
/algebra/formulas#quadratic_formula]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Losing the sign of b
Writing $x = \\frac{6 \\pm \\sqrt{16}}{2}$ for $x^2 + 6x + 5$ uses $b$ instead of $-b$ and gives $5$ and $1$, which are not roots. With $-b = -6$: $x = \\frac{-6 \\pm 4}{2}$, so $x = -1$ and $x = -5$.
[Read more](!#12)]@

This formula works universally — it finds roots whether the quadratic factors cleanly or not.

@academic[example:Example
For $x^2 - 5x + 6$, applying the formula with $a = 1$, $b = -5$, $c = 6$ gives $x = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}$, yielding $x = 3$ and $x = 2$.]@

The expression under the square root, $\\Delta = b^2 - 4ac$, is called the discriminant. It determines the nature of the roots without computing them.

`,
  contentAfterRule5: `

The discriminant provides a quick classification. Before solving, computing $\\Delta$ reveals whether to expect two real answers, one repeated answer, or a pair of complex numbers. For $x^2 + 2x + 5$, the discriminant is $4 - 20 = -16 < 0$, so the roots are complex: $x = -1 \\pm 2i$.`,
  before: ``,
  after: ``,
  link: '',
},

    obj7: {
  title: `Finding Roots — Rational Root Theorem`,
  content: `When a polynomial has integer coefficients, the [Rational Root Theorem](!/algebra/polynomials/rules) narrows the search for rational roots to a finite list of candidates.

`,
  contentAfterRule3: `

This constraint produces a manageable set of possibilities.

Consider $2x^3 - 3x^2 - 8x + 12$. The constant term is $12$ with divisors $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$. The leading coefficient is $2$ with divisors $\\pm 1, \\pm 2$. The possible rational roots are all fractions $\\frac{p}{q}$ formed from these: $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$.

@academic[pitfall,aside:true,width:35%:Swapping p and q
Building the candidates as divisors of $2$ over divisors of $12$ puts the leading coefficient on top; that list holds $\\frac{1}{3}$ and $\\frac{2}{3}$ but misses the root $\\frac{3}{2}$. The numerator divides the constant term $12$, the denominator the leading coefficient $2$.
[Read more](!#pitfall-swapping-p-and-q)]@

Testing candidates by substitution identifies actual roots. For the polynomial above, $P(2) = 16 - 12 - 16 + 12 = 0$, confirming $x = 2$ as a root. Once a root is found, dividing out its factor reduces the degree, and the process can repeat on the quotient.

The theorem does not guarantee that rational roots exist — only that if they do, they appear on the list. A polynomial like $x^2 - 2$ has irrational roots ($\\pm\\sqrt{2}$), and no rational candidate will test to zero.

@academic[punchline:The Rational Root Theorem turns an endless search into a short checklist, but it only ever finds rational roots.]@`,
  before: ``,
  after: ``,
  link: '',
},

    obj8: {
  title: `Finding Roots — Synthetic Division`,
  content: `[Synthetic division](!/algebra/polynomials/operations) provides an efficient method for testing root candidates and extracting factors simultaneously.

@academic[example:Example
To test whether $x = 2$ is a root of $P(x) = x^3 - 6x^2 + 11x - 6$, set up synthetic division with $2$ and the coefficients $1, -6, 11, -6$. The process yields a remainder of $0$, confirming that $x = 2$ is a root, and produces the quotient $x^2 - 4x + 3$.

The quotient $x^2 - 4x + 3$ is a quadratic that factors as $(x - 1)(x - 3)$. Combined with the known root $x = 2$, the complete factorization is $(x - 2)(x - 1)(x - 3)$, and all three roots are found: $x = 1$, $x = 2$, and $x = 3$.]@

This strategy applies generally. Start with a polynomial of degree $n$, find one root (perhaps using the Rational Root Theorem), divide it out via synthetic division to obtain a polynomial of degree $n - 1$, and repeat. Each successful division lowers the degree by one. Eventually the quotient reaches degree $2$, where the quadratic formula finishes the job.

Synthetic division is faster than long division for divisors of the form $(x - r)$ and serves double duty — it tests a candidate and factors in a single pass.

@academic[pitfall,aside:true,width:35%:Skipping a zero coefficient
Writing the row for $x^3 - 7x + 6$ as $1, -7, 6$ leaves out the missing $x^2$ term, so testing $2$ gives remainder $-4$ and the root is missed. With the zero, $1, 0, -7, 6$, the remainder is $0$ and the quotient is $x^2 + 2x - 3$.
[Read more](!#pitfall-skipping-a-zero-coefficient)]@

The row of coefficients is the only input synthetic division uses. The powers of $x$ are never written down; each number's position in the row stands for its power, from $x^n$ at the left down to the constant term at the right.`,
  before: ``,
  after: ``,
  link: '',
},

    obj9: {
  title: `Real vs. Complex Roots`,
  content: `The roots of a polynomial fall into two categories: real roots, which lie on the number line, and complex roots, which involve the imaginary unit $i$.

`,
  contentAfterRule6: `

This pairing is not optional — it follows directly from the algebra of conjugates applied to the polynomial's coefficients.

@academic[example:Example
The polynomial $x^2 + 2x + 5$ illustrates this. The discriminant is $4 - 20 = -16 < 0$, so the roots are complex. Applying the quadratic formula gives $x = -1 + 2i$ and $x = -1 - 2i$ — a conjugate pair. The real parts match, and the imaginary parts differ only in sign.]@

For higher-degree polynomials, real and complex roots can mix. The polynomial $x^3 - x^2 + x - 1$ factors as $(x - 1)(x^2 + 1)$, giving one real root $x = 1$ and two complex roots $x = i$ and $x = -i$. The degree is $3$, and there are three roots total — one real, two complex.

The conjugate pair rule means a polynomial with real coefficients and odd degree must have at least one real root. An odd number of roots cannot be filled entirely by pairs.`,
  before: ``,
  after: ``,
  link: '',
},

    obj10: {
  title: `Roots and Graphs`,
  content: `The real roots of a polynomial correspond to the x-intercepts of its [graph](!/algebra/polynomials/graphing) — the points where the curve meets the x-axis.

If $r$ is a real root of $P(x)$, the point $(r, 0)$ lies on the graph. The polynomial $x^2 - 4$ has roots at $x = 2$ and $x = -2$, so the graph crosses the x-axis at $(2, 0)$ and $(-2, 0)$.

Multiplicity determines how the graph behaves at each intercept. At a root with odd multiplicity, the graph crosses the x-axis — it passes from positive to negative or vice versa. At a root with even multiplicity, the graph touches the x-axis and turns back, staying on the same side. The polynomial $(x - 1)^2(x + 2)$ touches at $x = 1$ (multiplicity $2$) and crosses at $x = -2$ (multiplicity $1$).

Complex roots produce no x-intercept. The polynomial $x^2 + 1$ has no real roots and its graph — a parabola opening upward with vertex at $(0, 1)$ — never touches the x-axis. The two complex roots $x = i$ and $x = -i$ exist algebraically but leave no visible mark on the real-valued graph.

Counting x-intercepts and observing crossing versus touching behavior can reveal information about a polynomial's roots and their multiplicities directly from the graph.`,
  before: ``,
  after: ``,
  link: '',
},

    obj11: {
  title: `Sum and Product of Roots`,
  content: `Vieta's formulas express relationships between a polynomial's roots and its coefficients, bypassing the need to find the roots individually.

For a quadratic $x^2 + bx + c$ with roots $r_1$ and $r_2$:

@academic[formula_callout:Sum and Product of Roots
$$r_1 + r_2 = -b \\qquad \\text{and} \\qquad r_1 \\cdot r_2 = c$$]@

@academic[pitfall,aside:true,width:35%:Taking b as the sum of the roots
Reading the sum of the roots of $x^2 + 7x + 10$ as $7$ takes $b$ without its minus sign. The roots are $-2$ and $-5$, so the sum is $-b = -7$; the product is $c = 10$.
[Read more](!#pitfall-taking-b-as-the-sum-of-the-roots)]@

The sum of the roots equals the negative of the coefficient of $x$, and the product equals the constant term. For $x^2 - 5x + 6$, the roots sum to $5$ and multiply to $6$ — confirmed by the actual roots $2$ and $3$.

These relationships extend to higher degrees. For a cubic $x^3 + bx^2 + cx + d$ with roots $r_1, r_2, r_3$:

@academic[formula_callout:Sum and Product of Roots
$$r_1 + r_2 + r_3 = -b$$]@
@academic[formula_callout:Sum and Product of Roots
$$r_1r_2 + r_1r_3 + r_2r_3 = c$$]@
@academic[formula_callout:Sum and Product of Roots
$$r_1 \\cdot r_2 \\cdot r_3 = -d$$]@

The pattern generalizes to any degree $n$. The elementary symmetric polynomials of the roots correspond, with alternating signs, to the coefficients of the polynomial (assuming the leading coefficient is $1$).


Vieta's formulas are useful for checking answers — if claimed roots don't produce the correct sum or product, an error exists. They also solve problems that ask about root relationships without requiring the roots themselves. If a problem asks for $r_1^2 + r_2^2$, computing $(r_1 + r_2)^2 - 2r_1r_2$ uses only the sum and product, both available directly from the coefficients.`,
  before: ``,
  after: ``,
  link: '',
},

    obj12: {
  title: `Common Mistakes`,
  content: `Several errors recur when working with polynomial roots.

Confusing roots with factors is the most basic. The root is the value $r$; the factor is $(x - r)$. If $r = 3$, the factor is $(x - 3)$, not $(x + 3)$. A sign error here reverses the root entirely.

Forgetting multiplicity leads to incorrect root counts. The polynomial $(x - 1)^3$ has degree $3$ but only one distinct root. Claiming it has three different roots misreads the structure. Degree $n$ guarantees $n$ roots counted with multiplicity, not $n$ distinct roots.

Overlooking the conjugate pair rule produces impossible root sets. If a polynomial has real coefficients and $2 + 3i$ is a root, then $2 - 3i$ must also be a root. Listing one without the other contradicts the structure of real-coefficient polynomials.

Sign errors in the quadratic formula are common, particularly with the $-b$ term. For $x^2 + 6x + 5$, the formula gives $x = \\frac{-6 \\pm \\sqrt{36 - 20}}{2}$, not $\\frac{6 \\pm \\sqrt{36 - 20}}{2}$. The leading negative sign applies to all of $b$, not just part of it.

Abandoning the Rational Root Theorem too early is another pitfall. Every candidate on the list must be tested before concluding that no rational roots exist. Missing one candidate can mean missing a root that would have unlocked the entire factorization.`,
  before: ``,
  after: `Two counts catch two of these slips: a polynomial of degree $n$ has $n$ roots counted with multiplicity, so a cubic with only two roots and no repeated factor is missing one, and a synthetic division row for degree $n$ holds $n + 1$ numbers, zeros included. The other two are settled by a small known example: $2x - 3$ shows that the numerator of a rational root divides the constant term, and $(x + 2)(x + 5)$ shows that two negative roots give a positive middle coefficient.`,
  link: '',
},
    obj13:{
      title:`Summary: Root-Finding Methods at a Glance`,
      content:`Across the techniques above, four core methods cover the great majority of root-finding problems. Each has a sweet spot — a class of polynomials it handles best — and a limitation that hands the job to the next method. The table below collects them with the situation each applies to, what it produces, and where it stops.`,
      before:``,
      after:``,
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
  title: "Where Polynomials Meet Zero",
  content: `The roots of a polynomial are the values that make it equal zero. These special inputs reveal the polynomial's structure, connect its algebraic and geometric properties, and stand at the center of solving polynomial equations. Finding roots is one of the most fundamental tasks in algebra.`
}

// FAQ pass 2026-10-31: kept the two notation questions. Cut "Why must complex
// roots come in conjugate pairs?": complex-numbers/complex-conjugate asks the
// same question under its own heading "Conjugate Pairs in Polynomials".
// Added the sensitivity of roots to one coefficient (Wilkinson fact box under
// "Number of Roots"), the root lost by dividing by x (pitfall under factoring)
// and spotting complex roots from Vieta's formulas (fact box under "Sum and
// Product of Roots"). No heading asks them. Keys renumbered.
const faqQuestions = {
  obj1: {
    question: "What is the degree of the zero polynomial?",
    answer: "It is deliberately left undefined. A nonzero constant has degree $0$, but the zero polynomial has no nonzero coefficient to read a degree from. Some texts assign it $-\\infty$ so that the identity $\\deg(PQ) = \\deg P + \\deg Q$ survives every product. Both conventions circulate, and neither calls it degree zero.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does a degree-5 polynomial have five different roots?",
    answer: "Not necessarily. It has exactly five roots only when they are counted with multiplicity, which is a convention rather than a count of distinct values. The polynomial $(x - 2)^3(x + 1)$ reports two distinct roots but four counted with multiplicity, and $(x - 1)^3$ has degree three with a single distinct root.",
    sectionId: "notation"
  },
  obj3: {
    question: "Can a tiny change in one coefficient change a polynomial's roots a lot?",
    answer: "Yes, enormously. Wilkinson's polynomial $(x - 1)(x - 2)\\cdots(x - 20)$ has twenty well-separated real roots, yet lowering its $x^{19}$ coefficient $-210$ by $2^{-23}$, about one ten-millionth, turns ten of them into complex pairs such as $16.73 \\pm 2.81i$. Near $x = 16$ that nudge times $x^{19}$ is about $9 \\times 10^{15}$, hundreds of times the polynomial's own values there, so the roots cannot stay put.",
    sectionId: "3"
  },
  obj4: {
    question: "Why does dividing both sides by $x$ lose a root?",
    answer: "Because $x$ itself may be zero, and dividing by it throws exactly that case away. Dividing $x^3 - 4x = 0$ by $x$ leaves $x^2 = 4$, which gives only $2$ and $-2$. Factoring out $x$ keeps it instead: $x(x - 2)(x + 2) = 0$, and the zero-product property gives all three roots, $0$, $2$ and $-2$. A cubic with only two roots found and no repeated factor is missing one.",
    sectionId: "5"
  },
  obj5: {
    question: "Can you tell a polynomial has complex roots without finding them?",
    answer: "Sometimes, from the coefficients alone. For $x^3 + x + 1$, Vieta's formulas give a root sum of $0$ and pairwise products adding up to $1$, so the squares of the roots add up to $0^2 - 2 \\cdot 1 = -2$. Squares of real numbers never sum to a negative number, so the three roots cannot all be real: one is real and the other two form a complex conjugate pair.",
    sectionId: "11"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Roots of a Polynomial",
    "description": "Master polynomial roots: definition, roots-factors relationship, multiplicity, finding methods (factoring, quadratic formula, rational root theorem, synthetic division), complex roots, and Vieta's formulas.",
    "url": "https://www.learnmathclass.com/algebra/polynomials/roots",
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
      "name": "Polynomial Roots"
    },
    "teaches": [
      "Definition of polynomial roots and zeros",
      "Connection between roots and factors",
      "Root multiplicity and its geometric meaning",
      "Finding roots: factoring, quadratic formula, rational root theorem",
      "Synthetic division for root finding",
      "Real vs complex roots and conjugate pairs",
      "Vieta's formulas for sum and product of roots"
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
        "name": "Polynomials",
        "item": "https://www.learnmathclass.com/algebra/polynomials"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Roots",
        "item": "https://www.learnmathclass.com/algebra/polynomials/roots"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpRootCheck = { kind: 'pieces', svgTitle: 'x^2 - 5x + 6: zero at x = 2 and x = 3, equal to 2 at x = 1', xRange: [-0.5, 5], yRange: [-1, 6],
    pieces: [{ fn: (x) => x * x - 5 * x + 6, from: -0.5, to: 5, ends: [null, null], color: 'f', label: { text: 'P(x) = x² − 5x + 6', x: 4.6, y: 4.16, pos: 'w' } }],
    points: [{ x: 2, y: 0, label: 'P(2) = 0', pos: 'sw' }, { x: 3, y: 0, label: 'P(3) = 0', pos: 'se' }, { x: 1, y: 2, label: 'P(1) = 2: not a root', pos: 'e' }],
    caption: 'A root is an input where the polynomial is exactly 0' };
  const fpQuotientRoots = { kind: 'pieces', svgTitle: 'x^3 - 6x^2 + 11x - 6 divided by x - 2 leaves x^2 - 4x + 3, with roots 1 and 3', xRange: [0, 4], yRange: [-2, 4],
    pieces: [
      { fn: (x) => x * x - 4 * x + 3, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0, 4]] },
      { fn: (x) => x ** 3 - 6 * x * x + 11 * x - 6, from: 0, to: 4, ends: [null, null], color: 'f' },
    ],
    points: [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }],
    notes: [{ x: 0.3, y: 3.6, text: 'P(x) = x³ − 6x² + 11x − 6', pos: 'e', color: 'f' },
      { x: 0.3, y: 3.0, text: 'dashed: quotient x² − 4x + 3 after dividing by x − 2', pos: 'e', color: 'g' }],
    caption: 'Dividing out x − 2 leaves a quotient with the other roots, 1 and 3' };

  const conceptIntroFigures = {
    inputTable: ciInputTable,
  };

  const demoUnits = {
    factors: demoUnitFrame({
      svg: equationVisualizerDiagrams['cubic-three'],
      caption: 'x&#179; &#8722; 3x = x(x &#8722; &#8730;3)(x + &#8730;3): three roots, three crossings',
      text: 'Each linear factor contributes one crossing of the axis: at 0, at &#8730;3 and at &#8722;&#8730;3 the product vanishes because one factor does. Root and factor are the same information: r is a root exactly when (x &#8722; r) divides the polynomial, and the picture shows all three at once. Read the roots off the marbles on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    multiplicity: demoUnitFrame({
      svg: equationVisualizerDiagrams['cubic-one'],
      caption: 'x&#179; = 0: the root 0 appears three times',
      text: 'The three factors are all x, so the single root has multiplicity three and the curve flattens as it passes through the origin; a double root would touch and turn back without crossing. Multiplicity is visible as the shape of the curve at the root. Compare x&#178; = 0 and x&#179; = 0 on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    graph: demoUnitFrame({
      svg: equationVisualizerDiagrams['quad-two'],
      caption: 'x&#178; &#8722; 4 = 0: the real roots are the x-intercepts',
      text: 'The parabola crosses the axis at &#8722;2 and 2, the two real roots; complex roots, which the graph cannot show, would appear as a parabola that never reaches the axis. Every real root is an intercept and every intercept a real root. Move the parabola off the axis and watch the intercepts vanish on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    rootCheck: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRootCheck),
      caption: 'Testing inputs by substitution',
      text: 'The section\'s P(x) = x&#178; &#8722; 5x + 6. Substituting 2 or 3 gives exactly 0, so the graph crosses the axis at both: they are roots. Substituting 1 gives 2, a point above the axis, so 1 is not a root. Every root is an x-intercept, and every x-intercept is a root.',
    }),
    quotient: demoUnitFrame({
      svg: renderFunctionPlotV4(fpQuotientRoots),
      caption: 'The quotient keeps the remaining roots',
      text: 'The section\'s x&#179; &#8722; 6x&#178; + 11x &#8722; 6. Synthetic division by x &#8722; 2 leaves remainder 0, so 2 is a root, and quotient x&#178; &#8722; 4x + 3 (dashed). The dashed parabola crosses the axis exactly at 1 and 3, the cubic\'s other two roots: dividing out a root removes it and leaves the rest untouched.',
    }),
  };

  const rootMethodTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four ways to find roots',
    preface: 'Root-finding methods differ in which polynomials they accept and which roots they can find.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Combine them',
    conclusion: 'The Rational Root Theorem proposes candidates, synthetic division tests them and lowers the degree, and the quadratic formula finishes the last two roots.',
    root: { name: 'Root-finding methods', sub: '4 methods' },
    children: [
      { id: 'fact', name: 'Factoring', items: [ { label: 'When', text: 'it factors cleanly over the integers' }, { label: 'Then', text: 'read the roots off the factors' } ] },
      { id: 'qf', name: 'Quadratic formula', items: [ { label: 'When', text: 'degree 2 only' }, { label: 'Finds', text: 'real or complex roots' } ] },
      { id: 'rrt', name: 'Rational Root Theorem', items: [ { label: 'When', text: 'integer coefficients' }, { label: 'Gives', text: 'candidates $\\pm p/q$' } ], flag: true, warn: 'misses irrational roots' },
      { id: 'syn', name: 'Synthetic division', items: [ { label: 'Does', text: 'tests a candidate and lowers the degree' } ] },
    ],
  };

  // BeforeAfter (obj5): the section's cubic factored in two moves
  const cubicFactoringSteps = {
    header: {
      kicker: 'Finding roots',
      title: 'Factoring $x^3 - 4x$ completely',
      lede: 'Two moves turn the cubic into a product, and each factor names one of its three roots: $0$, $2$ and $-2$.',
    },
    steps: [
      { id: 'expanded', label: 'Expanded', stamp: 'Before', expr: '$x^3 - 4x$',
        move: { label: 'Extract the common factor', note: 'take out $x$' } },
      { id: 'common', label: 'Common factor out', expr: '$x(x^2 - 4)$',
        move: { label: 'Difference of squares', note: '$x^2 - 4 = (x - 2)(x + 2)$' } },
      { id: 'factored', label: 'Fully factored', stamp: 'After', expr: '$x(x - 2)(x + 2)$' },
    ],
  };

  // BeforeAfter (obj9): a cubic whose factors separate the real root from the complex pair
  const realComplexBeforeAfter = {
    header: {
      kicker: 'Real vs. complex roots',
      title: 'One real root, one conjugate pair',
      lede: 'Factored, the cubic shows which of its three roots lie on the number line and which do not.',
    },
    before: {
      form: 'Expanded cubic',
      expr: '$x^3 - x^2 + x - 1$',
      meta: 'Degree 3: three roots in total',
    },
    after: {
      form: 'Linear × quadratic',
      expr: '$(x - 1)(x^2 + 1)$',
      meta: 'Real root $x = 1$; complex roots $x = i$ and $x = -i$',
    },
    operation: {
      name: 'Factor',
      desc: 'into a linear factor and a quadratic with no real roots',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'Each factor sorts the roots: $x - 1$ gives the real root $1$, and $x^2 + 1$ gives the complex pair $i$ and $-i$.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The count: three roots for degree 3. Complex roots come in conjugate pairs, so an odd degree always leaves at least one real root.' },
    ],
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dividing-by-the-variable', name: `Dividing by the variable`, errorAt: 1,
        what: `Every term of the equation contains $x$, so both sides are divided by $x$ to make it simpler. The division throws away the factor $x$, and with it the root $0$.`,
        wrong: [`$$x^3 - 4x = 0$$`, `$$\\implies x^2 - 4 = 0$$`, `$$\\implies x = 2 \\text{ or } x = -2$$`],
        right: [`$$x^3 - 4x = 0$$`, `Factor out $x$ instead of dividing by it.`, `$$x^3 - 4x = x(x^2 - 4)$$
$$= x(x - 2)(x + 2) = 0$$`, `Each factor gives a root: $x = 0$, $x = 2$ and $x = -2$.`],
        why: `Dividing both sides by the same quantity is a familiar move from linear equations, and it hides that the quantity may itself be zero.`,
        check: `Count the roots against the degree. A cubic with only two roots found, and no repeated factor, is missing one. Substituting $x = 0$ gives $0 - 0 = 0$, so $0$ is a root.` },
      { id: 'swapping-p-and-q', name: `Swapping p and q`, errorAt: 0,
        what: `The Rational Root Theorem is applied with the roles of the two coefficients reversed: the divisors of the leading coefficient go on top and the divisors of the constant term go below.`,
        wrong: [`For $2x^3 - 3x^2 - 8x + 12$, the candidates are taken as a divisor of $2$ over a divisor of $12$:
$$\\pm 1, \\pm 2, \\pm \\frac{1}{2}, \\pm \\frac{1}{3},$$
$$\\pm \\frac{2}{3}, \\pm \\frac{1}{4}, \\pm \\frac{1}{6}, \\pm \\frac{1}{12}$$`],
        right: [`$p$ divides the constant term $12$ and $q$ divides the leading coefficient $2$, which gives
$$\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$$`, `The polynomial factors as $(x - 2)(x + 2)(2x - 3)$, so its roots are $2$, $-2$ and $\\frac{3}{2}$. The wrong list misses $\\frac{3}{2}$.`],
        why: `The theorem pairs two letters with two coefficients, and nothing in the letters $p$ and $q$ says which goes with which.`,
        check: `Try the rule on a polynomial whose root is known. $2x - 3$ has the root $\\frac{3}{2}$; its numerator $3$ divides the constant term $-3$, and its denominator $2$ divides the leading coefficient $2$.` },
      { id: 'skipping-a-zero-coefficient', name: `Skipping a zero coefficient`, errorAt: 0,
        what: `The polynomial has a missing power, and its coefficient row is written without a placeholder for it. Every later number then sits under the wrong power.`,
        wrong: [`For $x^3 - 7x + 6$, the row is written as $1, -7, 6$. Testing $2$: bring down $1$; $1 \\cdot 2 = 2$, $-7 + 2 = -5$; $-5 \\cdot 2 = -10$, $6 - 10 = -4$. The remainder is $-4$, so $2$ seems not to be a root.`],
        right: [`The $x^2$ term has coefficient $0$, so the row is $1, 0, -7, 6$. Bring down $1$; $1 \\cdot 2 = 2$, $0 + 2 = 2$; $2 \\cdot 2 = 4$, $-7 + 4 = -3$; $-3 \\cdot 2 = -6$, $6 - 6 = 0$. The remainder is $0$, so $2$ is a root, and the quotient is $x^2 + 2x - 3$.`],
        why: `The polynomial as written shows only three terms, and the row is copied from what is visible.`,
        check: `The row must hold one more number than the degree, four numbers for a cubic. The remainder must also equal $P(r)$: here $P(2) = 8 - 14 + 6 = 0$.` },
      { id: 'taking-b-as-the-sum-of-the-roots', name: `Taking b as the sum of the roots`, errorAt: 0,
        what: `Vieta's formula for the sum is used without its minus sign, so the coefficient of $x$ is read directly as the sum of the roots.`,
        wrong: [`For $x^2 + 7x + 10$, the roots are said to add up to $7$ and multiply to $10$.`],
        right: [`$r_1 + r_2 = -b = -7$ and $r_1 \\cdot r_2 = c = 10$. The roots are $-2$ and $-5$: $-2 + (-5) = -7$ and $(-2)(-5) = 10$.`],
        why: `The product is read straight off the constant term, and the sum is expected to work the same way.`,
        check: `The factored form shows the signs. $x^2 + 7x + 10 = (x + 2)(x + 5)$, so both roots are negative and their sum cannot be positive.` },
    ],
  };

  // Procedure rollout 2026-11-14: The rational root search, step by step (obj7).
  const rationalRootSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$2x^3 - 3x^2 - 8x + 12$',
      rows: [
        { step: 'List the divisors of the constant term', example: '$12$: $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$' },
        { step: 'List the divisors of the leading coefficient', example: '$2$: $\\pm 1, \\pm 2$' },
        { step: 'Form every fraction $\\frac{p}{q}$ from the two lists', example: '$\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$' },
        { step: 'Test the candidates by substitution', example: '$P(2) = 16 - 12 - 16 + 12 = 0$: $x = 2$ is a root' },
      ],
    },
  };

  // Procedure rollout 2026-11-14: Finding all roots with synthetic division (obj8).
  const syntheticRootsSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$P(x) = x^3 - 6x^2 + 11x - 6$',
      rows: [
        { step: 'Pick a root candidate and write the row of coefficients', example: 'test $2$ with $1, -6, 11, -6$' },
        { step: 'Run synthetic division and read the remainder', example: 'remainder $0$: $x = 2$ is a root' },
        { step: 'Read the quotient, one degree lower', example: '$x^2 - 4x + 3$' },
        { step: 'Repeat until the quotient is a quadratic, then solve it', example: '$(x - 1)(x - 3)$: $x = 1$, $x = 3$' },
        { step: 'Collect all the roots', example: '$x = 1$, $x = 2$, $x = 3$' },
      ],
    },
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    rootsAndFactors: scenePicture({"expressions":[{"text":"p = 2","slider":{"min":-4,"max":4,"step":0}},{"text":"q = 3","slider":{"min":-4,"max":4,"step":0}},{"text":"y = (x - p)*(x - q)","color":"#2563EB","width":2.5},{"text":"(p, 0)","color":"#B45309","width":2.5},{"text":"(q, 0)","color":"#B45309","width":2.5}],"view":{"cx":0,"cy":1,"ux":0.02,"uy":0.04}}, {"width":560,"height":320}),
    howManyRoots: scenePicture({"expressions":[{"text":"c = -1","slider":{"min":-4,"max":4,"step":0}},{"text":"y = x^2 + c","color":"#2563EB","width":2.5}],"view":{"cx":0,"cy":1,"ux":0.0125,"uy":0.03}}, {"width":560,"height":320}),
  }
  return {
  props:{
    pageTheorems,
    gsFigures,
    syntheticRootsSteps,
    rationalRootSteps,
    pitfallData,
    rootMethodTree,
    cubicFactoringSteps,
    realComplexBeforeAfter,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj6Table,
    obj12Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Roots of a Polynomial: Find Zeros & Solve Equations | Learn Math Class",
      description: "Master polynomial roots: definition, roots-factors relationship, multiplicity, finding methods (factoring, quadratic formula, rational root theorem, synthetic division), complex roots, and Vieta's formulas.",
      keywords: keyWords.join(", "),
      url: "/algebra/polynomials/roots",
      name: "Roots of a Polynomial"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, FunctionGraph, PlaneVectors }

export default function RootsPage({ pageTheorems, gsFigures, syntheticRootsSteps, rationalRootSteps, pitfallData,rootMethodTree, cubicFactoringSteps, realComplexBeforeAfter, seoData, sectionsContent, introContent, obj4Table, obj6Table, obj12Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A polynomial turns each input into an output — and some inputs give exactly 0.`,
        content: [
          `Take $P(x) = x^2 - 5x + 6$ and feed it the whole numbers from $0$ to $4$, one at a time, watching what comes out.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Two of the five inputs, 2 and 3, make the output vanish; the others do not.`,
        content: [
          ciTable('inputTable'),
          <div key={'unit-rootCheck'} dangerouslySetInnerHTML={{ __html: demoUnits.rootCheck }} />,
          `Substitution can confirm a claimed root but cannot find one on its own.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The inputs that give 0 are where the graph meets the x-axis — and exactly the solutions of the equation P(x) = 0.`,
        content: [
          `Roots answer a precise question: for which values of $x$ does $P(x) = 0$? This question drives equation-solving throughout algebra. Setting a polynomial equal to zero and finding its roots is equivalent to solving the corresponding polynomial equation.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [root](!/algebra/definitions#root) of a polynomial $P(x)$ is a number $r$ with $P(r) = 0$; it is also called a zero of the polynomial, or a solution of $P(x) = 0$.`,
        formula: [
          `A root of a polynomial $P(x)$ is a value $r$ such that $P(r) = 0$. The terms "root," "zero," and "solution" all refer to the same thing — an input that makes the polynomial vanish.`,
          `@academic[example:Example
Consider $P(x) = x^2 - 5x + 6$. Testing $x = 2$ gives $P(2) = 4 - 10 + 6 = 0$. Testing $x = 3$ gives $P(3) = 9 - 15 + 6 = 0$. Both values produce zero, so both are roots. Any other input — say $x = 1$ — yields $P(1) = 1 - 5 + 6 = 2 \\neq 0$, confirming that $1$ is not a root.]@`,
        ],
        footer: `So $2$ and $3$ are the roots of $x^2 - 5x + 6$.`,
      },
      {
        id: 'kind',
        lead: `A root is a single number, and one substitution settles whether a number is a root.`,
        content: [
          `Verification is always available through direct substitution. Claim that $r$ is a root, substitute it into $P(x)$, and check whether the result is zero. This test is definitive — no ambiguity, no approximation. A value either satisfies $P(r) = 0$ or it does not.`,
          `To find the roots of a specific polynomial of degree four or less, use the [polynomial equation solver](!/algebra/calculators/equations/polynomial).`,
        ],
      },
      {
        id: 'caveat',
        lead: `Testing can confirm a root but not find one — and some polynomials have no real roots at all.`,
        content: `$x^2 + 1$ is at least $1$ for every real $x$, so it never reaches $0$. Finding roots needs methods of its own, starting from [roots and factors](!/algebra/polynomials/roots#2); polynomials without real roots are the subject of [real vs. complex roots](!/algebra/polynomials/roots#9).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, roots and factors, the number of roots, multiplicity, four methods for finding roots, real and complex roots, roots and graphs, and the sum and product of roots.`,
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
          sectionsContent.obj0.after,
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
        id:'notation',
        title:sectionsContent.notation.title,
        link:``,
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
            inherited={sectionsContent.notation.inherited}
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={polyEqIneqNotationSheet}
            current={'/algebra/polynomials/roots'}
          />,
                  <div key={'unit-factors'} dangerouslySetInnerHTML={{ __html: demoUnits.factors }} />,
          `The Factor Theorem in the rules page is this correspondence stated as a theorem.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-factor-theorem'} id="factor-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <GraphSliders key={'gs-rootsAndFactors'} picture={gsFigures.rootsAndFactors} caption={"The factors of $y = (x - p)(x - q)$ put the roots at $x = p$ and $x = q$. Move $p$ and $q$ and the crossing points follow; set them equal and the graph only touches the axis."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "Each factor owns one crossing point. Read the factors and you have read the roots.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-at-most-n-roots'} id="at-most-n-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-fundamental-theorem'} id="fundamental-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2,
          <GraphSliders key={'gs-howManyRoots'} picture={gsFigures.howManyRoots} caption={"A quadratic has at most two real roots. Move $c$ in $y = x^2 + c$: below $0$ the graph crosses the axis twice, at $c = 0$ it touches once, and above $0$ it does not reach the axis, because both roots are then complex."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "The roots do not vanish when the graph lifts off the axis. They leave the number line and become a complex pair, so the count stays at two.", /* gs-remark: the closing words after the small graph */
        ]
    },

    // obj4: prose + multiplicity aggregation table
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-power-divides-degree'} id="power-divides-degree" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-multiplicity-criterion'} id="multiplicity-criterion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-factorization-with-multiplicities'} id="factorization-with-multiplicities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-simple-root-derivative'} id="simple-root-derivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-multiplicity-crossing'} id="multiplicity-crossing" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule4,
          <DiagramFrame
            key={'feature-matrix-roots-multiplicity-matrix'}
            id="roots-multiplicity-matrix"
            title="Multiplicity"
            source="/algebra/polynomials/roots"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
                  <div key={'unit-multiplicity'} dangerouslySetInnerHTML={{ __html: demoUnits.multiplicity }} />,
          `Counting roots with multiplicity is what makes the degree bound exact.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-diagram'}
            id="cubic-factoring-steps"
            title="Factoring x³ − 4x completely"
            source="/algebra/polynomials/roots"
            before={"The section's cubic, one move at a time. Watch what each move exposes."}
            after={"Setting each factor equal to zero gives the three roots $0$, $2$ and $-2$. Dividing by $x$ instead of factoring it out would lose the root $0$."}
          >
            <BeforeAfter
              data={cubicFactoringSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },

    // obj6: prose + discriminant comparison table
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-discriminant-roots'} id="discriminant-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule5,
          <DiagramFrame
            key={'feature-matrix-roots-finding-roots-quadratic-formula-matrix'}
            id="roots-finding-roots-quadratic-formula-matrix"
            title="Finding Roots — Quadratic Formula"
            source="/algebra/polynomials/roots"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          `@academic[punchline:The sign of the discriminant tells what kind of roots a quadratic has before either one is computed.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-rational-root-theorem'} id="rational-root-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <DiagramFrame
            key={'obj7-procedure'}
            id="rational-root-search-steps"
            title="The rational root search, step by step"
            source="/algebra/polynomials/roots"
            before={"The polynomial of this section, from the two divisor lists to a root. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={rationalRootSteps} variant="worked" />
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
            key={'obj8-procedure'}
            id="synthetic-division-roots-steps"
            title="Finding all roots with synthetic division"
            source="/algebra/polynomials/roots"
            before={"The example of this section, from one root to all three. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={syntheticRootsSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-quotient'} dangerouslySetInnerHTML={{ __html: demoUnits.quotient }} />,
          `Each successful division lowers the degree by one, until a quadratic finishes the job.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-conjugate-root'} id="conjugate-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule6,
          <DiagramFrame
            key={'obj9-diagram'}
            id="real-complex-before-after"
            title="Factoring x³ − x² + x − 1"
            source="/algebra/polynomials/roots"
            before={"The section's cubic in its two forms. Compare what each panel tells you about the three roots."}
            after={"The quadratic factor $x^2 + 1$ has no real roots, so its two roots form a [conjugate pair](!/complex-numbers/complex-conjugate). The linear factor carries the one real root an odd-degree polynomial must have."}
          >
            <BeforeAfter
              data={realComplexBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
                  <div key={'unit-graph'} dangerouslySetInnerHTML={{ __html: demoUnits.graph }} />,
          `Complex roots are the crossings the graph would need to leave the real line to show.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-vieta'} id="vieta" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },

    // obj12: prose + common-mistakes aggregation table
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-roots-common-mistakes-matrix'}
            id="roots-common-mistakes-matrix"
            title="Common Mistakes"
            source="/algebra/polynomials/roots"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="polynomial-root-pitfalls"
            title="Common pitfalls with polynomial roots"
            source="/algebra/polynomials/roots"
            after={sectionsContent.obj12.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj13: NEW capstone with summary table — root-finding methods comparison
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'feature-matrix-roots-summary-root-finding-methods-matrix'}
            id="roots-summary-root-finding-methods-matrix"
            title="Summary: Root-Finding Methods at a Glance"
            source="/algebra/polynomials/roots"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj13-diagram'}
            id="root-finding-methods-tree"
            title="Root-finding methods"
            source="/algebra/polynomials/roots"
          >
            <TopDownTree data={rootMethodTree} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find all roots of a polynomial](!/algebra/polynomials/methods/find-all-roots) →@`,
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
        title:`Polynomial Roots FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Roots of a Polynomial</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <LessonLinks url="/algebra/polynomials/roots" />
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