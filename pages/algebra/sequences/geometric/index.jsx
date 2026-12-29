// tables-optimized: v4 | 2026-06-03 | 3 tables (obj1 aggregation, obj3 aggregation, obj8 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Geometric sequences grow by a constant ratio. The page covers the definition and notation, how to identify a geometric sequence, the nth term and recursive formulas, finite and infinite geometric series with the convergence condition, and the geometric mean.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="58" x2="70" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="11.0" y="56.625" width="8.0" height="1.375" rx="1" fill="#E6F1FB" stroke="#854F0B" stroke-width="0.8"/><rect x="21.0" y="55.25" width="8.0" height="2.75" rx="1" fill="#E6F1FB" stroke="#854F0B" stroke-width="0.8"/><rect x="31.0" y="52.5" width="8.0" height="5.5" rx="1" fill="#E6F1FB" stroke="#854F0B" stroke-width="0.8"/><rect x="41.0" y="47.0" width="8.0" height="11.0" rx="1" fill="#E6F1FB" stroke="#854F0B" stroke-width="0.8"/><rect x="51.0" y="36.0" width="8.0" height="22.0" rx="1" fill="#E6F1FB" stroke="#854F0B" stroke-width="0.8"/><rect x="61.0" y="14.0" width="8.0" height="44.0" rx="1" fill="#E6F1FB" stroke="#854F0B" stroke-width="0.8"/><text x="40" y="72" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">&#215;2 each step</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Finding Terms"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Given","features":[{"id":"c1","name":"Find","type":"text"},{"id":"c2","name":"Equation / approach","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"a₁, r, n","values":{"c1":"aₙ","c2":"aₙ = a₁ · rⁿ⁻¹ — substitute directly","c3":"a₁ = 3, r = 2 → a₁₀ = 3 · 2⁹ = 1536"}},{"id":"r2","name":"a₁, aₙ, n","values":{"c1":"r","c2":"r = (aₙ ⁄ a₁)$^{1 ⁄ (n-1)}$","c3":"a₁ = 5, a₄ = 40 → r³ = 8 → r = 2"}},{"id":"r3","name":"aₙ, r, n","values":{"c1":"a₁","c2":"a₁ = aₙ ⁄ rⁿ⁻¹","c3":"a₆ = 96, r = 2 → a₁ = 96 ⁄ 32 = 3"}},{"id":"r4","name":"a₁, r, a value v","values":{"c1":"n (position of v)","c2":"n = 1 + logᵣ(v ⁄ a₁); use [logarithms](!/algebra/logarithms) if powers aren't clean","c3":"a₁ = 4, r = 3, v = 2916 → 3ⁿ⁻¹ = 729 → n = 7"}},{"id":"r5","name":"Two non-consecutive terms","values":{"c1":"a₁ and r","c2":"divide the two equations to isolate a power of r","c3":"a₂ = 6, a₅ = 162 → r³ = 27 → r = 3, a₁ = 2"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the nth term of a geometric sequence", href: "/algebra/methods/geometric-sequence-nth-term", desc: "Find the common ratio, then $a_n = a_1 r^{\\,n-1}$; also from two given terms.", level: "composite", here: "#3" },
      { skill: "Sum a finite geometric series", href: "/algebra/methods/geometric-series-sum", desc: "Count the terms, then $S_n = a_1\\frac{1 - r^n}{1 - r}$.", level: "composite", here: "#5" },
      { skill: "Sum an infinite geometric series", href: "/algebra/methods/infinite-geometric-series", desc: "Check $|r| < 1$, then $S = \\frac{a_1}{1 - r}$; also turns repeating decimals into fractions.", level: "composite", here: "#6" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Find the nth term of an arithmetic sequence", href: "/algebra/methods/arithmetic-sequence-nth-term", desc: "Find the common difference, then $a_n = a_1 + (n - 1)d$; also from two given terms.", level: "composite" },
      { skill: "Convert a recursive formula to an explicit one", href: "/algebra/methods/recursive-to-explicit", desc: "Read the step rule, decide arithmetic or geometric, write the closed form, check it.", level: "composite" },
      { skill: "Sum an arithmetic series", href: "/algebra/methods/arithmetic-series-sum", desc: "Count the terms, then $S_n = \\frac{n}{2}(a_1 + a_n)$, or the version with $d$.", level: "composite" },
      { skill: "Solve exponential growth and decay problems", href: "/algebra/methods/exponential-growth-decay-problems", desc: "Populations, half-lives, depreciation: build the model, find the rate, solve for the time.", level: "applied" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

// FeatureMatrix 2026-11-15: replaces the table obj1Table (how the sequence and the series behave for each range of r); cells and the link taken from the table.
const fm_ratioRanges = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  verdicts: {
    yes: { label: 'Series converges', mark: '✓', color: '#2563EB', bg: '#dbeafe' },
    no: { label: 'Series diverges', mark: '✕', color: '#475569', bg: '#f1f5f9' },
  },
  corner: 'Range of $r$',
  features: [
    { id: 'c1', name: 'Term behavior', type: 'text' },
    { id: 'c0', name: 'Series', type: 'verdict' },
    { id: 'c2', name: 'Series behavior', type: 'text' },
    { id: 'c3', name: 'Example', type: 'text' },
  ],
  items: [
    { id: 'r1', name: '$r > 1$', values: { c1: 'same-sign terms grow without bound', c0: 'no', c2: 'diverges', c3: '$2, 6, 18, 54, \\ldots$ ($r = 3$)' } },
    { id: 'r2', name: '$0 < r < 1$', values: { c1: 'same-sign terms decay toward $0$', c0: 'yes', c2: 'converges to $\\frac{a_1}{1 - r}$', c3: '$81, 27, 9, 3, 1, \\ldots$ ($r = \\frac{1}{3}$)' } },
    { id: 'r3', name: '$-1 < r < 0$', values: { c1: 'signs alternate, magnitudes decay toward $0$', c0: 'yes', c2: 'converges to $\\frac{a_1}{1 - r}$', c3: '$8, -4, 2, -1, 0.5, \\ldots$ ($r = -\\frac{1}{2}$)' } },
    { id: 'r4', name: '$r < -1$', values: { c1: 'signs alternate, magnitudes grow unbounded', c0: 'no', c2: 'diverges', c3: '$4, -8, 16, -32, \\ldots$ ($r = -2$)' } },
    { id: 'r5', name: '$r = 1$', values: { c1: 'constant: every term equals $a_1$ (also [arithmetic](!/algebra/sequences/arithmetic) with $d = 0$)', c0: 'no', c2: 'diverges: $S_n = n \\cdot a_1$', c3: '$5, 5, 5, 5, \\ldots$' } },
    { id: 'r6', name: '$r = -1$', values: { c1: 'oscillates between $\\pm a_1$ at constant magnitude', c0: 'no', c2: 'diverges: partial sums oscillate, never settle', c3: '$7, -7, 7, -7, \\ldots$' } },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/geometric')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/algebra/sequences/geometric')
const keyWords = [
  "geometric sequence",
  "geometric progression",
  "common ratio",
  "geometric sequence formula",
  "general term geometric sequence",
  "geometric series",
  "sum of geometric series",
  "infinite geometric series",
  "geometric series formula",
  "geometric mean",
  "recursive formula geometric sequence",
  "explicit formula geometric sequence",
  "nth term geometric sequence",
  "convergent geometric series",
  "geometric sequence examples",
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

  // obj1 — aggregation: how the sequence and series behave across the r-regimes
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Range of r</th>
      <th style="${tableHeaders.aggregation}">Term behavior</th>
      <th style="${tableHeaders.aggregation}">Series behavior</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">r &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same-sign terms grow without bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diverges</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2, 6, 18, 54, … (r = 3)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; r &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same-sign terms decay toward 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">converges to a₁ ⁄ (1 − r)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">81, 27, 9, 3, 1, … (r = 1⁄3)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">−1 &lt; r &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signs alternate, magnitudes decay toward 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">converges to a₁ ⁄ (1 − r)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8, −4, 2, −1, 0.5, … (r = −1⁄2)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">r &lt; −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signs alternate, magnitudes grow unbounded</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diverges</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4, −8, 16, −32, … (r = −2)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">r = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant: every term equals a₁ (also <a href="/algebra/sequences/arithmetic" style="${linkStyle}">arithmetic</a> with d = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diverges: S<sub>n</sub> = n · a₁</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5, 5, 5, 5, …</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">r = −1</td>
      <td style="padding: 12px 15px; color: #34495e;">oscillates between ±a₁ at constant magnitude</td>
      <td style="padding: 12px 15px; color: #34495e;">diverges: partial sums oscillate, never settle</td>
      <td style="padding: 12px 15px; color: #34495e;">7, −7, 7, −7, …</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: the standard "find the missing quantity" problem types
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Given</th>
      <th style="${tableHeaders.aggregation}">Find</th>
      <th style="${tableHeaders.aggregation}">Equation / approach</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a₁, r, n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub> = a₁ · r<sup>n−1</sup> — substitute directly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 3, r = 2 → a₁₀ = 3 · 2⁹ = 1536</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a₁, a<sub>n</sub>, n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = (a<sub>n</sub> ⁄ a₁)<sup>1 ⁄ (n−1)</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 5, a₄ = 40 → r³ = 8 → r = 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a<sub>n</sub>, r, n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = a<sub>n</sub> ⁄ r<sup>n−1</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₆ = 96, r = 2 → a₁ = 96 ⁄ 32 = 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a₁, r, a value v</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (position of v)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 1 + log<sub>r</sub>(v ⁄ a₁); use <a href="/algebra/logarithms" style="${linkStyle}">logarithms</a> if powers aren&apos;t clean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 4, r = 3, v = 2916 → 3<sup>n−1</sup> = 729 → n = 7</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Two non-consecutive terms</td>
      <td style="padding: 12px 15px; color: #34495e;">a₁ and r</td>
      <td style="padding: 12px 15px; color: #34495e;">divide the two equations to isolate a power of r</td>
      <td style="padding: 12px 15px; color: #34495e;">a₂ = 6, a₅ = 162 → r³ = 27 → r = 3, a₁ = 2</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: every formula and property at a glance
  const capstoneTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">Formula / property</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Common ratio</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = a<sub>n+1</sub> ⁄ a<sub>n</sub> (constant; r ≠ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5, 15, 45, 135 → r = 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Explicit (n-th term)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub> = a₁ · r<sup>n−1</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 3, r = 2 → a<sub>n</sub> = 3 · 2<sup>n−1</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recursive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = c; a<sub>n</sub> = r · a<sub>n−1</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply each term by r to step forward</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Finite series sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S<sub>n</sub> = a₁ · (1 − r<sup>n</sup>) ⁄ (1 − r) for r ≠ 1; if r = 1 then S<sub>n</sub> = n · a₁</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 + 2 + 4 + … + 2⁹ = 1023</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Infinite series sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S = a₁ ⁄ (1 − r), valid only when |r| &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1⁄2 + 1⁄4 + 1⁄8 + … = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric-mean property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">for positive terms, a<sub>n</sub> = √(a<sub>n−1</sub> · a<sub>n+1</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">interior term = √(neighbor product)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inserting k means between a, b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = (b ⁄ a)<sup>1 ⁄ (k+1)</sup>; inserts a·r, a·r², …, a·r<sup>k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 means between 2 and 162 → r = 3 gives 6, 18, 54</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">AM–GM inequality</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">G ≤ A (equality iff all values are equal); extends to H ≤ G ≤ A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(ab) ≤ (a + b) ⁄ 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Compared with <a href="/algebra/sequences/arithmetic" style="${linkStyle}">arithmetic</a></td>
      <td style="padding: 12px 15px; color: #34495e;">arithmetic = linear (a<sub>n</sub> ∝ n); geometric = exponential (a<sub>n</sub> ∝ r<sup>n</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">3, 6, 9, 12 (arithmetic) vs 3, 6, 12, 24 (geometric)</td>
    </tr>
  </tbody>
</table>
`

//   const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A geometric sequence is a sequence in which consecutive terms have a constant ratio $r$:

// $$\\frac{a_{n+1}}{a_n} = r \\quad \\text{for all } n$$

// Starting from a first term $a_1 \\neq 0$, the sequence unfolds as $a_1, a_1 r, a_1 r^2, a_1 r^3, \\ldots$. The general term is:

// $$a_n = a_1 \\cdot r^{n-1}$$

// The ratio $r$ determines the sequence's character. When $r > 1$, the terms grow without bound: $2, 6, 18, 54, \\ldots$ with $r = 3$. When $0 < r < 1$, the terms decay toward zero: $81, 27, 9, 3, 1, \\ldots$ with $r = \\frac{1}{3}$. When $r < 0$, the terms alternate in sign: $4, -8, 16, -32, \\ldots$ with $r = -2$.

// The case $r = 1$ produces a constant sequence — every term equals $a_1$. The case $r = 0$ is excluded because every term after the first would be zero, and the ratio $\\frac{a_{n+1}}{a_n}$ would be undefined.

// Where an [arithmetic sequence](!/algebra/sequences/arithmetic) is linear — its terms lie on a straight line when plotted against their indices — a geometric sequence is exponential. The general term $a_1 \\cdot r^{n-1}$ is an [exponential function](!/algebra/powers/exponential-functions) of $n$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Identifying Geometric Sequences`,
//     content: `To test whether a sequence is geometric, compute the ratio of consecutive terms. If every ratio equals the same value, the sequence is geometric and that value is $r$.

// The sequence $5, 15, 45, 135$ has ratios $3, 3, 3$. All equal, so it is geometric with $r = 3$.

// The sequence $12, 6, 3, 1.5$ has ratios $0.5, 0.5, 0.5$. Geometric with $r = \\frac{1}{2}$.

// The sequence $1, 2, 4, 7$ has ratios $2, 2, 1.75$. The final ratio differs, so the sequence is not geometric.

// A constant sequence like $5, 5, 5, 5$ is both arithmetic (with $d = 0$) and geometric (with $r = 1$). This is the only type of sequence that belongs to both families.

// As with arithmetic sequences, a finite sample cannot confirm a geometric pattern with certainty. The sequence $2, 4, 8$ could continue as $16, 32, \\ldots$ (geometric with $r = 2$) or as $14, 22, \\ldots$ (not geometric). The defining rule, not the sample, is what settles the classification.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Finding Terms`,
//     content: `The explicit formula $a_n = a_1 \\cdot r^{n-1}$ contains four quantities. Given any three, the fourth can be found.

// Finding a specific term: if $a_1 = 3$ and $r = 2$, then $a_{10} = 3 \\cdot 2^9 = 1536$.

// Finding the common ratio: if $a_1 = 5$ and $a_4 = 40$, then $40 = 5 \\cdot r^3$, so $r^3 = 8$ and $r = 2$.

// Finding the first term: if $a_6 = 96$ and $r = 2$, then $96 = a_1 \\cdot 2^5$, so $a_1 = 3$.

// Finding the position of a term: if $a_1 = 4$, $r = 3$, and some term equals $2916$, then $2916 = 4 \\cdot 3^{n-1}$, so $3^{n-1} = 729 = 3^6$ and $n = 7$. When the arithmetic does not produce a clean [power](!/algebra/powers), solving for $n$ requires [logarithms](!/algebra/logarithms): $n - 1 = \\frac{\\ln(a_n / a_1)}{\\ln r}$.

// When two non-consecutive terms are given — say $a_2 = 6$ and $a_5 = 162$ — write both in terms of $a_1$ and $r$: $a_1 r = 6$ and $a_1 r^4 = 162$. Dividing gives $r^3 = 27$, so $r = 3$, and back-substituting gives $a_1 = 2$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Recursive Formula`,
//     content: `The recursive definition of a geometric sequence specifies a starting value and a multiplicative rule:

// $$a_1 = c, \\quad a_n = r \\cdot a_{n-1}$$

// Each term is produced by multiplying the preceding term by $r$. This makes the constant-ratio structure explicit but requires computing all earlier terms to reach a later one.

// Converting between forms works the same way as for arithmetic sequences. Applying the recursive rule $n - 1$ times gives $a_n = c \\cdot r^{n-1}$, recovering the explicit formula. In the other direction, dividing $a_n = a_1 r^{n-1}$ by $a_{n-1} = a_1 r^{n-2}$ yields $\\frac{a_n}{a_{n-1}} = r$, which gives the recursive rule $a_n = r \\cdot a_{n-1}$.

// Both representations define the same sequence. The explicit form is better for computing isolated terms; the recursive form emphasizes the multiplicative process and connects to models where each step scales the previous state by a fixed factor.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Finite Geometric Series`,
//     content: `The sum of the first $n$ terms of a geometric sequence is:

// $$S_n = a_1 + a_1 r + a_1 r^2 + \\cdots + a_1 r^{n-1}$$

// The closed form is:

// $$S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r} \\quad (r \\neq 1)$$

// The derivation uses a telescoping trick. Multiply $S_n$ by $r$:

// $$rS_n = a_1 r + a_1 r^2 + \\cdots + a_1 r^n$$

// Subtract from the original sum:

// $$S_n - rS_n = a_1 - a_1 r^n$$

// Factor:

// $$S_n(1 - r) = a_1(1 - r^n)$$

// Divide by $1 - r$ to isolate $S_n$. When $r = 1$, every term equals $a_1$ and $S_n = na_1$.

// For example, the sum $1 + 2 + 4 + 8 + \\cdots + 2^9$ has $a_1 = 1$, $r = 2$, and $n = 10$:

// $$S_{10} = 1 \\cdot \\frac{1 - 2^{10}}{1 - 2} = \\frac{1 - 1024}{-1} = 1023$$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Infinite Geometric Series`,
//     content: `When $|r| < 1$, the terms of a geometric sequence shrink toward zero, and the partial sums $S_n$ approach a finite limit as $n \\to \\infty$. Since $r^n \\to 0$, the finite sum formula $S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r}$ simplifies to:

// $$S = \\frac{a_1}{1 - r} \\quad (|r| < 1)$$

// The series $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots$ has $a_1 = \\frac{1}{2}$ and $r = \\frac{1}{2}$, so $S = \\frac{1/2}{1 - 1/2} = 1$. Adding half of the remaining distance at each step eventually fills the full unit.

// Repeating decimals provide another illustration. The decimal $0.333\\ldots = \\frac{3}{10} + \\frac{3}{100} + \\frac{3}{1000} + \\cdots$ is a geometric series with $a_1 = \\frac{3}{10}$ and $r = \\frac{1}{10}$, summing to $\\frac{3/10}{9/10} = \\frac{1}{3}$.

// When $|r| \\geq 1$, the terms do not diminish (or grow in magnitude), and the partial sums grow without bound. The series diverges and no finite sum exists. The boundary case $r = -1$ produces partial sums that oscillate between $a_1$ and $0$ without settling — this too is divergent.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Geometric Mean`,
//     content: `The geometric mean of two positive numbers $a$ and $b$ is:

// $$G = \\sqrt{ab}$$

// In a geometric sequence with positive terms, every term is the geometric mean of its two neighbors:

// $$a_n = \\sqrt{a_{n-1} \\cdot a_{n+1}}$$

// This follows from the constant-ratio property: $a_{n-1} = \\frac{a_n}{r}$ and $a_{n+1} = a_n r$, so $a_{n-1} \\cdot a_{n+1} = a_n^2$.

// Inserting geometric means between two positive values $a$ and $b$ requires placing $k$ terms so that the resulting $k + 2$ values form a geometric sequence. The common ratio must be $r = \\left(\\frac{b}{a}\\right)^{1/(k+1)}$, and the inserted terms are $ar, ar^2, \\ldots, ar^k$.

// The AM–GM inequality states that for any set of positive numbers, the geometric mean never exceeds the [arithmetic mean](!/algebra/sequences/arithmetic#6):

// $$G \\leq A$$

// Equality holds only when all values are identical. This inequality extends to include the [harmonic mean](!/algebra/sequences/harmonic#4): $H \\leq G \\leq A$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj8: {
//     title: `Geometric Sequences at a Glance`,
//     content: `The page defined the common ratio, derived the explicit and recursive formulas, the finite-series telescoping sum, the infinite-series convergence rule, and the geometric-mean property. The table below collects each formula with a representative example for quick reference.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// }

// /algebra/sequences/geometric — sectionsContent v2
// 7 callouts: obj1 (2), obj4 (1), obj5 (1), obj6 (1), obj7 (2). obj2/obj3/obj8 untouched.

// Concept introduction (section 1, "Definition") — template D, comparison.
// Running instance: from 10, adding 10 each step (10, 20, 30, 40, …) against
// doubling each step (10, 20, 40, 80, …). Old obj1 text is kept in
// sectionsContent.obj1, unused; its two formula boxes, formulas link, five
// passages, the ratioCases demo frame, its line and the obj1Table are carried
// in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCompareTable = ciTableOpen(['step n', 'adding 10', 'its differences', 'doubling', 'its ratios']) +
  ciRow(['1', '10', '', '10', '']) +
  ciRow(['2', '20', '10', '20', '2'], { shade: true }) +
  ciRow(['3', '30', '10', '40', '2']) +
  ciRow(['4', '40', '10', '80', '2'], { shade: true }) +
  ciRow(['5', '50', '10', '160', '2']) +
  ciRow(['10', '100', '10', '5120', '2'], { shade: true, last: true, color: '#2563EB', cols: [3, 4] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `A geometric sequence is a sequence in which consecutive terms have a constant ratio $r$:

@academic[formula_callout:Common Ratio
$$\\frac{a_{n+1}}{a_n} = r$$
/algebra/formulas#common_ratio]@

Starting from a first term $a_1 \\neq 0$, the sequence unfolds as $a_1, a_1 r, a_1 r^2, a_1 r^3, \\ldots$. The general term is:

@academic[formula_callout:General Term (Geometric Sequence)
$$a_n = a_1 \\cdot r^{n-1}$$
/algebra/formulas#general_term_geometric_sequence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The ratio $r$ determines the sequence's character. When $r > 1$, the terms grow without bound: $2, 6, 18, 54, \\ldots$ with $r = 3$. When $0 < r < 1$, the terms decay toward zero: $81, 27, 9, 3, 1, \\ldots$ with $r = \\frac{1}{3}$. When $r < 0$, the terms alternate in sign: $4, -8, 16, -32, \\ldots$ with $r = -2$.

The case $r = 1$ produces a constant sequence — every term equals $a_1$. The case $r = 0$ is excluded because every term after the first would be zero, and the ratio $\\frac{a_{n+1}}{a_n}$ would be undefined.

Where an [arithmetic sequence](!/algebra/sequences/arithmetic) is linear — its terms lie on a straight line when plotted against their indices — a geometric sequence is exponential. The general term $a_1 \\cdot r^{n-1}$ is an [exponential function](!/algebra/powers/exponential-functions) of $n$.`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Geometric Sequence Notation`,
      lead:`A letter for the ratio, a subscript that counts the terms summed, a bare letter once the sum runs forever, and a letter for the middle value.`,
      inherited:`The subscript as position, the brace form and sigma are set out at [sequence notation](!/algebra/sequences/arithmetic#notation); the root in the geometric mean follows [radical notation](!/algebra/roots#4).`,
      entries:[
        {
          id:'common-ratio',
          tex:`$r = \\dfrac{a_{n+1}}{a_n}$`,
          read:`r, the common ratio`,
          means:`The constant factor from each term to the next — the multiplying twin of the common difference $d$. It enters the general term as a power: $a_n = a_1 r^{n-1}$, one less than the position.`,
          cases:`$r < 0$ alternates the signs, $0 < |r| < 1$ shrinks the terms. $r = 0$ and $a_1 = 0$ are excluded, so the ratio is always defined.`,
          alsoWritten:`$q$ — the usual letter in many European textbooks.`,
          confusedWith:`The exponent count. $a_{10} = a_1 r^{9}$, not $a_1 r^{10}$ — the first term already holds place $1$.`,
        },
        {
          id:'partial-sum',
          tex:`$S_n$`,
          read:`S sub n — the sum of the first n terms`,
          means:`A partial sum: the subscript counts the terms added, not the exponent of the last one. $1 + 2 + \\cdots + 2^9$ is $S_{10}$ — exponents $0$ to $9$, ten terms.`,
          cases:`The closed form $a_1 \\frac{1 - r^n}{1 - r}$ needs $r \\neq 1$; at $r = 1$ every term is $a_1$ and $S_n = n a_1$.`,
          alsoWritten:`$\\sum_{k=1}^{n} a_1 r^{k-1}$, or $\\sum_{k=0}^{n-1} a_1 r^{k}$ — the same sum with the index starting at $0$.`,
          confusedWith:`The last exponent. Reading $n = 9$ off $2^9$ drops a term and gives $511$ instead of $1023$.`,
          sameGlyphElsewhere:`On the [square numbers](!/algebra/sequences/square-numbers#notation) page $S_n$ is the n-th square $n^2$ — one term, not a sum.`,
        },
        {
          id:'infinite-sum',
          tex:`$S = \\sum_{k=1}^{\\infty} a_1 r^{k-1}$`,
          read:`S, the sum of the infinite series`,
          means:`The limit of the partial sums: $S = \\lim_{n \\to \\infty} S_n = \\frac{a_1}{1 - r}$. No subscript — there is no term count left.`,
          cases:`Exists only for $|r| < 1$. For $|r| \\geq 1$ the symbol names nothing: forcing $\\frac{a_1}{1 - r}$ on $1 + 2 + 4 + \\cdots$ gives $-1$.`,
          alsoWritten:`$S_\\infty$ — common in school texts, the subscript standing for the endless count.`,
          confusedWith:`A large $S_n$. Every finite partial sum of $\\frac{1}{2} + \\frac{1}{4} + \\cdots$ falls short of $S = 1$; $S$ is the value they approach.`,
        },
        {
          id:'geometric-mean',
          tex:`$G = \\sqrt{ab}$`,
          read:`G, the geometric mean of a and b`,
          means:`The middle value that makes $a, G, b$ geometric. In a geometric sequence with positive terms, each term is the geometric mean of its two neighbours ([section 7](!#7)).`,
          cases:`$G \\leq A$, with equality only for equal values; with the [harmonic mean](!/algebra/sequences/harmonic#notation) the chain is $H \\leq G \\leq A$.`,
          alsoWritten:`$\\text{GM}$; for $n$ numbers, $\\sqrt[n]{a_1 a_2 \\cdots a_n}$.`,
          confusedWith:`The arithmetic mean $A = \\frac{a + b}{2}$, the value the AM–GM inequality compares it with.`,
        },
      ],
      symbolsHref:`/math-symbols/algebra`,
      symbolsLabel:`All algebra symbols`,
      parentHref:`/algebra/sequences`,
      parentLabel:`Sequences`,
      before:``,
      after:``,
    },

  obj2: {
    title: `Identifying Geometric Sequences`,
    content: `To test whether a sequence is geometric, compute the ratio of consecutive terms. If every ratio equals the same value, the sequence is geometric and that value is $r$.

The sequence $5, 15, 45, 135$ has ratios $3, 3, 3$. All equal, so it is geometric with $r = 3$.

The sequence $12, 6, 3, 1.5$ has ratios $0.5, 0.5, 0.5$. Geometric with $r = \\frac{1}{2}$.

The sequence $1, 2, 4, 7$ has ratios $2, 2, 1.75$. The final ratio differs, so the sequence is not geometric.

@academic[fact,id:constant-sequence-both:A constant sequence is arithmetic and geometric
Arithmetic and geometric sequences seem to be two separate kinds. A constant nonzero sequence adds $0$ each step and multiplies by $1$ each step. It is the only kind of sequence that is both arithmetic and geometric.
---
builton: Arithmetic sequence | /algebra/definitions#arithmetic_sequence
builton: Geometric sequence | /algebra/definitions#geometric_sequence
summary: Constant: $d = 0$ and $r = 1$.]@

@academic[pitfall,aside:true,width:35%:Dividing in the wrong order
Dividing each term by the next: for $54, 18, 6, 2$ that gives $\\frac{54}{18} = 3$, so $r = 3$, as if the sequence grew. The ratio is later over earlier, $\\frac{18}{54} = \\frac{1}{3}$, so $r = \\frac{1}{3}$.
[Read more](!#pitfall-dividing-in-the-wrong-order)]@

As with arithmetic sequences, a finite sample cannot confirm a geometric pattern with certainty. The sequence $2, 4, 8$ could continue as $16, 32, \\ldots$ (geometric with $r = 2$) or as $14, 22, \\ldots$ (not geometric). The defining rule, not the sample, is what settles the classification.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Finding Terms`,
    content: `The explicit formula $a_n = a_1 \\cdot r^{n-1}$ contains four quantities. Given any three, the fourth can be found.

Finding a specific term: if $a_1 = 3$ and $r = 2$, then $a_{10} = 3 \\cdot 2^9 = 1536$.

@academic[pitfall,aside:true,width:35%:Using the power n instead of n − 1
Writing $a_{10} = 3 \\cdot 2^{10} = 3072$ multiplies by $r$ once too often, since $a_1$ already stands in place $1$. Only $9$ steps lead to place $10$: $a_{10} = 3 \\cdot 2^9 = 1536$.
[Read more](!#pitfall-using-the-power-n-instead-of-n-1)]@

Finding the common ratio: if $a_1 = 5$ and $a_4 = 40$, then $40 = 5 \\cdot r^3$, so $r^3 = 8$ and $r = 2$.

Finding the first term: if $a_6 = 96$ and $r = 2$, then $96 = a_1 \\cdot 2^5$, so $a_1 = 3$.

Finding the position of a term: if $a_1 = 4$, $r = 3$, and some term equals $2916$, then $2916 = 4 \\cdot 3^{n-1}$, so $3^{n-1} = 729 = 3^6$ and $n = 7$. When the arithmetic does not produce a clean [power](!/algebra/powers), solving for $n$ requires [logarithms](!/algebra/logarithms): $n - 1 = \\frac{\\ln(a_n / a_1)}{\\ln r}$.

@academic[example:Example
When two non-consecutive terms are given — say $a_2 = 6$ and $a_5 = 162$ — write both in terms of $a_1$ and $r$: $a_1 r = 6$ and $a_1 r^4 = 162$. Dividing gives $r^3 = 27$, so $r = 3$, and back-substituting gives $a_1 = 2$.]@

To find any term of your own geometric sequence, use the [geometric sequence calculator](!/algebra/calculators/sequences/geometric-sequence).`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Recursive Formula`,
    content: `The recursive definition of a geometric sequence specifies a starting value and a multiplicative rule:

@academic[formula_callout:Recursive Form (Geometric Sequence)
$$a_1 = c, \\quad a_n = r \\cdot a_{n-1}$$
/algebra/formulas#recursive_form_geometric_sequence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Each term is produced by multiplying the preceding term by $r$. This makes the constant-ratio structure explicit but requires computing all earlier terms to reach a later one.

Converting between forms works the same way as for arithmetic sequences. Applying the recursive rule $n - 1$ times gives $a_n = c \\cdot r^{n-1}$, recovering the explicit formula. In the other direction, dividing $a_n = a_1 r^{n-1}$ by $a_{n-1} = a_1 r^{n-2}$ yields $\\frac{a_n}{a_{n-1}} = r$, which gives the recursive rule $a_n = r \\cdot a_{n-1}$.

Both representations define the same sequence. The explicit form is better for computing isolated terms; the recursive form emphasizes the multiplicative process and connects to models where each step scales the previous state by a fixed factor.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Finite Geometric Series`,
    content: `The sum of the first $n$ terms of a geometric sequence is:

@academic[formula_callout:Finite Geometric Series
$$S_n = a_1 + a_1 r + a_1 r^2 + \\cdots + a_1 r^{n-1}$$]@

The closed form is:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The derivation uses a telescoping trick. Multiply $S_n$ by $r$:

@academic[formula_callout:Finite Geometric Series
$$rS_n = a_1 r + a_1 r^2 + \\cdots + a_1 r^n$$]@

Subtract from the original sum:

@academic[formula_callout:Finite Geometric Series
$$S_n - rS_n = a_1 - a_1 r^n$$]@

Factor:

@academic[formula_callout:Finite Geometric Series
$$S_n(1 - r) = a_1(1 - r^n)$$]@

Divide by $1 - r$ to isolate $S_n$. When $r = 1$, every term equals $a_1$ and $S_n = na_1$.`,
    afterProof: `For example, the sum $1 + 2 + 4 + 8 + \\cdots + 2^9$ has $a_1 = 1$, $r = 2$, and $n = 10$:

@academic[formula_callout:Finite Geometric Series
$$S_{10} = 1 \\cdot \\frac{1 - 2^{10}}{1 - 2} = \\frac{1 - 1024}{-1} = 1023$$]@

@academic[pitfall,aside:true,width:35%:Taking n from the last exponent
Reading $n = 9$ off the last term $2^9$ gives $\\frac{1 - 2^9}{1 - 2} = 511$, which leaves out one term. The exponents run from $0$ to $9$, so there are $10$ terms and $S_{10} = 1023$.
[Read more](!#pitfall-taking-n-from-the-last-exponent)]@

The closed form needs three inputs: the first term, the ratio and the number of terms being added. The first two can be read straight off the sum, while the third has to be counted from the exponents of the terms. In this example the result is one less than $2^{10}$, the power of $2$ that would come next, and the same pattern holds for every sum of this kind: $1 + 2 + \\cdots + 2^{m} = 2^{m+1} - 1$.

@academic[punchline:Multiplying a geometric sum by $r$ shifts it one place along, so subtracting the two cancels all but two terms.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Infinite Geometric Series`,
    content: `@fact[repeating-nines-equal-one]@

When $|r| < 1$, the terms of a geometric sequence shrink toward zero, and the partial sums $S_n$ approach a finite limit as $n \\to \\infty$. Since $r^n \\to 0$, the finite sum formula $S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r}$ simplifies to:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@


@academic[example:Example
The series $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots$ has $a_1 = \\frac{1}{2}$ and $r = \\frac{1}{2}$, so $S = \\frac{1/2}{1 - 1/2} = 1$. Adding half of the remaining distance at each step comes as close to the full unit as desired, and the infinite sum is exactly $1$.]@

Repeating decimals provide another illustration.

@academic[example:Example
The decimal $0.333\\ldots = \\frac{3}{10} + \\frac{3}{100} + \\frac{3}{1000} + \\cdots$ is a geometric series with $a_1 = \\frac{3}{10}$ and $r = \\frac{1}{10}$, summing to $\\frac{3/10}{9/10} = \\frac{1}{3}$.]@

@academic[pitfall,aside:true,width:35%:Summing a series that diverges
Applying $\\frac{a_1}{1 - r}$ to $1 + 2 + 4 + 8 + \\cdots$ gives $\\frac{1}{1 - 2} = -1$, a negative total for positive terms. With $r = 2$ the partial sums $1, 3, 7, 15, \\ldots$ grow without bound, so there is no sum.
[Read more](!#pitfall-summing-a-series-that-diverges)]@

The boundary case $r = -1$ produces partial sums that oscillate between $a_1$ and $0$ without settling — this too is divergent.

Both series summed earlier in this section pass the test: $|r| = \\frac{1}{2}$ for the halves and $|r| = \\frac{1}{10}$ for the repeating decimal. For them the partial sums $S_n$ settle on a single value, and $\\frac{a_1}{1 - r}$ is exactly that value. The formula is the limit of the finite sum, so it describes a series only when that limit exists.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Geometric Mean`,
    content: `The geometric mean of two positive numbers $a$ and $b$ is:

@academic[formula_callout:Geometric Mean
$$G = \\sqrt{ab}$$
/algebra/formulas#geometric_mean]@

In a geometric sequence with positive terms, every term is the geometric mean of its two neighbors:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This follows from the constant-ratio property: $a_{n-1} = \\frac{a_n}{r}$ and $a_{n+1} = a_n r$, so $a_{n-1} \\cdot a_{n+1} = a_n^2$.

Inserting geometric means between two positive values $a$ and $b$ requires placing $k$ terms so that the resulting $k + 2$ values form a geometric sequence. The common ratio must be $r = \\left(\\frac{b}{a}\\right)^{1/(k+1)}$, and the inserted terms are $ar, ar^2, \\ldots, ar^k$.

@academic[pitfall,aside:true,width:35%:Taking the root by the number of means
For $3$ means between $2$ and $162$, the cube root $r = \\sqrt[3]{81} \\approx 4.33$ reaches $162$ in three steps and leaves only two means. Three means make four steps: $r = \\sqrt[4]{81} = 3$, giving $6, 18, 54$.
[Read more](!#pitfall-taking-the-root-by-the-number-of-means)]@

In this kind of problem the two endpoints are fixed and only the ratio between neighbouring terms is unknown. Once $r$ is found, the inserted terms follow by repeated multiplication, and the last step from $ar^k$ must land exactly on $b$, which checks the whole list at once.

The AM–GM inequality states that for any set of positive numbers, the geometric mean never exceeds the [arithmetic mean](!/algebra/sequences/arithmetic#6):

@academic[formula_callout:Geometric Mean
$$G \\leq A$$]@

Equality holds only when all values are identical. This inequality extends to include the [harmonic mean](!/algebra/sequences/harmonic#4): $H \\leq G \\leq A$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Geometric Sequences at a Glance`,
    content: `This summary gathers the formulas of the page in nine rows. Each row names a formula or property with a short note on where it comes from and a link to its section, states it, and gives an example or a note on how it is used.

The first three rows describe the sequence: the common ratio, the explicit formula for any term, and the recursive rule that multiplies each term into the next. Two sums follow, one for finitely many terms and one for an infinite series, with the condition for it to exist. The last rows give the geometric-mean property, the rule for inserting means, the inequality between the means, and how geometric growth differs from arithmetic growth.`,
    formulaSheetAfter: `Every row rests on multiplying by the same ratio again and again. That one fact gives the explicit formula, folds a long sum into a short fraction, keeps an infinite sum finite when the ratio is small, and makes geometric growth outrun any arithmetic one.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again with geometric sequences. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Four of the five slips miscount or misread the steps between terms: the ratio is a later term over an earlier one, place $n$ is reached after $n - 1$ multiplications, a sum running from $2^0$ to $2^9$ has $10$ terms, and $k$ means make $k + 1$ steps. The fifth applies the sum formula $\\frac{a_1}{1 - r}$ where it does not hold; it needs $|r| < 1$. Putting $n = 1$ into a formula, or comparing a sum with its first few partial sums, catches each of them.`,
    link: '',
  },
}



 const introContent = {
  id: 'intro',
  title: `Constant Ratio`,
  content: `A geometric sequence multiplies each term by the same fixed factor to produce the next. That factor — the common ratio — controls whether the sequence grows, decays, oscillates, or converges. Geometric sequences appear wherever quantities scale by a constant proportion, and their series formulas include one of the few cases where an infinite sum has a finite closed form.`,
}

// FAQ pass 2026-10-31: kept the three infinite-series questions. Added
// arithmetic and geometric at once (theorem box under "Identifying
// Geometric Sequences"), zero as a term (the r = 0 note under
// "Definition") and Zeno's Achilles (fact box under "Infinite Geometric
// Series").
const faqQuestions = {
  obj1: {
    question: "Why does $0.333\\ldots$ equal exactly $\\frac{1}{3}$?",
    answer: "Because the decimal is an infinite geometric series in disguise. Writing it out gives $\\frac{3}{10} + \\frac{3}{100} + \\frac{3}{1000} + \\cdots$, with first term $\\frac{3}{10}$ and ratio $\\frac{1}{10}$. Since the ratio is under $1$, the series converges to $\\frac{3/10}{9/10} = \\frac{1}{3}$ exactly. It is not an approximation that falls slightly short.",
    sectionId: "6"
  },
  obj2: {
    question: "Why is the condition $|r| < 1$ rather than $r < 1$?",
    answer: "Because what matters is whether the terms shrink in size, not whether the ratio is small. A ratio of $-\\frac{1}{2}$ converges perfectly well, since the magnitudes halve each step even as the signs alternate. A ratio of $-2$ satisfies $r < 1$ yet the terms grow without bound. Absolute value is what captures shrinking.",
    sectionId: "6"
  },
  obj3: {
    question: "What happens to a geometric series when $r = -1$?",
    answer: "It diverges, though not by growing. The terms are $a_1, -a_1, a_1, -a_1, \\ldots$, so the partial sums oscillate between $a_1$ and $0$ forever without approaching any single value. Divergence means the partial sums fail to settle, which covers oscillation as well as unbounded growth. No finite sum exists.",
    sectionId: "6"
  },
  obj4: {
    question: "Can a sequence be both arithmetic and geometric?",
    answer: "Yes, but only a constant one such as $5, 5, 5, 5$, which has $d = 0$ and $r = 1$. Any other choice fails: if $a, a + d, a + 2d$ were also geometric, the middle term would satisfy $(a + d)^2 = a(a + 2d)$, which simplifies to $d^2 = 0$. So a nonzero common difference always breaks the constant ratio.",
    sectionId: "2"
  },
  obj5: {
    question: "Can a geometric sequence contain zero?",
    answer: "No. The first term must be nonzero, and so must the ratio: with $r = 0$ every term after the first would be $0$, and the ratio $\\frac{a_{n+1}}{a_n}$ would have nothing to divide by. With $a_1 \\neq 0$ and $r \\neq 0$, every term $a_1 r^{n-1}$ is a product of nonzero numbers, so zero never appears.",
    sectionId: "1"
  },
  obj6: {
    question: "Does Achilles ever catch the tortoise?",
    answer: "Yes, after a finite distance. In Zeno's paradox Achilles runs ten times as fast as a tortoise that starts $100$ m ahead, so each stage of the chase is a tenth of the one before: $100 + 10 + 1 + \\cdots$. That is a geometric series with $r = \\frac{1}{10}$, and its sum is $\\frac{100}{1 - 1/10} = \\frac{1000}{9} = 111.\\overline{1}$ m. Infinitely many stages, but a finite total.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Geometric Sequences and Series",
    "description": "Learn geometric sequences: definition, common ratio, nth term formula, recursive form, finite and infinite geometric series, and geometric mean with examples.",
    "url": "https://www.learnmathclass.com/algebra/sequences/geometric",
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
      "name": "Geometric Sequences"
    },
    "teaches": [
      "Definition of a geometric sequence and the common ratio",
      "Explicit formula a_n = a_1 times r to the n minus 1 for the general term",
      "Identifying geometric sequences by checking constant ratios",
      "Finding any unknown quantity from a_n, a_1, n, and r",
      "Finite geometric series formula and its derivation by telescoping",
      "Infinite geometric series convergence and the geometric mean property"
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
        "name": "Sequences",
        "item": "https://www.learnmathclass.com/algebra/sequences"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Geometric Sequences",
        "item": "https://www.learnmathclass.com/algebra/sequences/geometric"
      }
    ]
  },
}

  const geGrow = (n) => 2 * 3 ** (n - 1), geDecay = (n) => 81 / 3 ** (n - 1), geAlt = (n) => 4 * (-2) ** (n - 1);
  const geAltZig = (x) => { const i = Math.min(Math.max(Math.floor(x), 1), 3); return geAlt(i) + (geAlt(i + 1) - geAlt(i)) * (x - i); };
  const geDots = (fn, ns, color) => ns.map((n) => ({ fn, from: n, to: n, ends: ['closed', 'closed'], color }));
  const gePx = (n) => n * 388 / 7;
  const geCols = [1, 2, 3, 4, 5, 6].flatMap((n) => {
    const s = 1 - 0.5 ** n;
    return [{ from: 0, to: s, color: 'f', dx: gePx(n) }, { from: s, to: 1, color: 'r', dx: gePx(n), label: n < 4 ? '1/' + 2 ** n : undefined, labelY: (s + 1) / 2 - 0.01 }];
  });
  const fpRatioCases = { kind: 'pieces', svgTitle: 'Geometric sequences: r = 3 grows, r = 1/3 decays, r = -2 alternates in sign with growing size', xRange: [0, 6], yRange: [-40, 90], yStep: 20, xLetter: 'n',
    pieces: [
      { fn: (x) => 2 * 3 ** (x - 1), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[1, 4]] },
      { fn: (x) => 81 / 3 ** (x - 1), from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[1, 5]] },
      { fn: geAltZig, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[1, 4]] },
      ...geDots(geGrow, [1, 2, 3, 4], 'g'), ...geDots(geDecay, [1, 2, 3, 4, 5], 'f'), ...geDots(geAlt, [1, 2, 3, 4], 'r'),
    ],
    notes: [{ x: 0.3, y: -14, text: 'r = 3: 2, 6, 18, 54 grow', pos: 'e', color: 'g' }, { x: 0.3, y: -24, text: 'r = 1/3: 81, 27, 9, 3, 1 decay', pos: 'e', color: 'f' },
      { x: 0.3, y: -34, text: 'r = −2: 4, −8, 16, −32 alternate', pos: 'e', color: 'r' }],
    caption: 'The ratio decides: grow (r > 1), decay (0 < r < 1), alternate (r < 0)' };
  const fpHalvesFill = { kind: 'pieces', svgTitle: 'Partial sums of 1/2 + 1/4 + 1/8 + ... reach 1/2, 3/4, 7/8, ... and close in on 1', xRange: [0, 7], yRange: [0, 1.2], xLetter: 'n',
    pieces: [{ fn: () => 1, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.5, 6.5]], label: { text: 'S = 1', x: 6.6, y: 1, pos: 'n' } }],
    yBars: geCols,
    notes: [{ x: 0.6, y: 1.12, text: 'blue: Sₙ = 1/2 + … + 1/2ⁿ   amber: the gap left, 1/2ⁿ', pos: 'e' }],
    caption: 'Each term covers half the remaining gap, so the sums close in on 1' };
  const conceptIntroFigures = {
    compareTable: ciCompareTable,
  };

  const demoUnits = {
    ratioCases: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRatioCases),
      caption: 'Three ratios, three shapes',
      text: 'The section&#8217;s three sequences plotted against n. With r = 3 the dots 2, 6, 18, 54 climb ever faster. With r = 1/3 the dots 81, 27, 9, 3, 1 fall toward the axis without reaching it. With r = &#8722;2 the dots 4, &#8722;8, 16, &#8722;32 jump from one side of the axis to the other, each farther out than the last. The sign of r controls the side, its size controls growth or decay.',
    }),
    halvesFill: demoUnitFrame({
      svg: renderFunctionPlotV4(fpHalvesFill),
      caption: 'Filling the unit by halves',
      text: 'Column n shows the partial sum S&#8345; of 1/2 + 1/4 + 1/8 + &#8230; in blue and the gap still left below 1 in amber. The gaps are 1/2, 1/4, 1/8, &#8230;: each new term covers exactly half of what remains. The blue part never passes the dashed line at 1, but by n = 6 the gap is 1/64 and too thin to see. The partial sums close in on S = 1.',
    }),
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dividing-in-the-wrong-order', name: `Dividing in the wrong order`, errorAt: 1,
        what: `When the ratios of consecutive terms are computed, each term is divided by the one after it instead of the one before it. The ratios still come out equal, but each is the reciprocal of the true ratio.`,
        wrong: [`For $54, 18, 6, 2$,`, `$$\\frac{54}{18} = 3, \\quad \\frac{18}{6} = 3, \\quad \\frac{6}{2} = 3 \\implies r = 3$$`],
        right: [`For $54, 18, 6, 2$,`, `The common ratio is $r = \\frac{a_{n+1}}{a_n}$, later term over earlier term.`, `$$\\frac{18}{54} = \\frac{1}{3}, \\quad \\frac{6}{18} = \\frac{1}{3}, \\quad \\frac{2}{6} = \\frac{1}{3} \\implies r = \\frac{1}{3}$$`],
        why: `The larger number is written on top out of habit, and because all the ratios agree, the constant-ratio test passes and hides the error.`,
        check: `Multiply the first term by $r$; it must give the second. $54 \\cdot 3 = 162$, not $18$, while $54 \\cdot \\frac{1}{3} = 18$. A sequence of positive terms that shrinks always has $0 < r < 1$.` },
      { id: 'using-the-power-n-instead-of-n-1', name: `Using the power n instead of n − 1`, errorAt: 1,
        what: `In the general term, $r$ is raised to the position $n$ instead of to $n - 1$, the number of steps from the first term.`,
        wrong: [`With $a_1 = 3$ and $r = 2$,`, `$$a_{10} = 3 \\cdot 2^{10} = 3072$$`],
        right: [`With $a_1 = 3$ and $r = 2$,`, `From place $1$ to place $10$ there are $9$ steps.`, `$$a_{10} = 3 \\cdot 2^{10 - 1} = 3 \\cdot 512 = 1536$$`, `The same slip appears when solving for $r$: from $a_1 = 5$ and $a_4 = 40$, writing $40 = 5r^4$ gives $r^4 = 8$ and $r \\approx 1.68$, instead of $r^3 = 8$ and $r = 2$.`],
        why: `The formula is remembered as "first term times $r$ to the $n$", and the fact that $a_1$ already occupies the first place, before any multiplication by $r$, gets lost.`,
        check: `Put $n = 1$ into the formula; it must return $a_1$. The wrong version gives $3 \\cdot 2^1 = 6$, which is the second term, while $3 \\cdot 2^0 = 3$.` },
      { id: 'taking-n-from-the-last-exponent', name: `Taking n from the last exponent`, errorAt: 0,
        what: `In the finite sum formula, $n$ is the number of terms added. It is read off the exponent of the last term instead of being counted.`,
        wrong: [`For $1 + 2 + 4 + \\cdots + 2^9$, taking $n = 9$,
$$S = \\frac{1 - 2^9}{1 - 2} = \\frac{1 - 512}{-1} = 511$$`],
        right: [`The exponents run $0, 1, 2, \\ldots, 9$, which is $10$ terms.`, `$$S_{10} = \\frac{1 - 2^{10}}{1 - 2} = \\frac{1 - 1024}{-1} = 1023$$`],
        why: `The terms are $a_1 r^0, a_1 r^1, \\ldots, a_1 r^{n-1}$, so the exponent of the last term is always one less than the number of terms.`,
        check: `A sum of positive terms is larger than its last term. The wrong answer $511$ is smaller than the last term $2^9 = 512$ alone, so it cannot be right; $1023 = 511 + 512$ is.` },
      { id: 'summing-a-series-that-diverges', name: `Summing a series that diverges`, errorAt: 1,
        what: `The infinite-sum formula $S = \\frac{a_1}{1 - r}$ is applied to a series whose ratio has size $1$ or more.`,
        wrong: [`For $1 + 2 + 4 + 8 + \\cdots$ with $a_1 = 1$ and $r = 2$,`, `$$S = \\frac{1}{1 - 2} = -1$$`],
        right: [`For $1 + 2 + 4 + 8 + \\cdots$ with $a_1 = 1$ and $r = 2$,`, `$|r| = 2 \\geq 1$, so the terms do not shrink. The partial sums are $1, 3, 7, 15, \\ldots$, that is $S_n = 2^n - 1$, and they grow without bound. The series diverges and has no sum.`, `The same happens at $r = -1$: for $1 - 1 + 1 - 1 + \\cdots$ the formula gives $\\frac{1}{1 - (-1)} = \\frac{1}{2}$, but the partial sums alternate $1, 0, 1, 0, \\ldots$ and never settle.`],
        why: `The formula needs only $a_1$ and $r$ and returns a number for every ratio except $r = 1$. The condition $|r| < 1$ is written beside it, not inside it, and is easy to leave behind.`,
        check: `Compare the answer with the first few partial sums. A series of positive terms cannot add up to a negative number, and partial sums that keep increasing cannot be approaching $-1$. Checking $|r| < 1$ first avoids the problem.` },
      { id: 'taking-the-root-by-the-number-of-means', name: `Taking the root by the number of means`, errorAt: 1,
        what: `When $k$ geometric means are inserted between $a$ and $b$, the ratio $\\frac{b}{a}$ is split into $k$ equal factors instead of $k + 1$.`,
        wrong: [`$3$ means between $2$ and $162$,`, `$$r^3 = \\frac{162}{2} = 81$$`, `$$\\implies r = \\sqrt[3]{81} \\approx 4.33$$`, `Which gives the list $2, 8.65, 37.44, 162$ (values rounded), with only two values between the endpoints.`],
        right: [`$3$ means between $2$ and $162$,`, `$3$ means and $2$ endpoints make $5$ terms, and $5$ terms have $4$ steps between them.`, `$$r^4 = \\frac{162}{2} = 81$$`, `$$\\implies r = \\sqrt[4]{81} = 3$$`, `The sequence is $2, 6, 18, 54, 162$.`],
        why: `The number of values to insert and the number of steps between neighbouring values are easy to confuse; there is always one more step than there are inserted values.`,
        check: `Count the values strictly between the endpoints in the finished list; there must be exactly $k$. Equivalently, $a \\cdot r^{k + 1}$ must equal $b$: $2 \\cdot 3^4 = 162$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table capstoneTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Concept', kind: 'name' },
      { key: 'formula', label: 'Formula / property', kind: 'formula' },
      { key: 'example', label: 'Example', kind: 'example' },
    ],
    rows: [
      { name: 'Common ratio', formula: '$\\displaystyle \\frac{a_{n+1}}{a_n} = r$, constant, with $r \\neq 0$', example: '$5, 15, 45, 135 \\;\\Rightarrow\\; r = 3$',
        sub: 'Each term divided by the one before; a ratio of $0$ is ruled out, as [the definition](!#1) explains.' },
      { name: 'Explicit (n-th term)', formula: '$a_n = a_1 \\cdot r^{n-1}$', example: '$a_1 = 3,\\; r = 2 \\;\\Rightarrow\\; a_n = 3 \\cdot 2^{n-1}$',
        sub: 'Place $n$ lies $n - 1$ multiplications from the first term; [finding terms](!#3) solves it for any of its four quantities.' },
      { name: 'Recursive', formula: '$a_1 = c, \\quad a_n = r \\cdot a_{n-1}$', example: 'multiply each term by $r$ to step forward',
        sub: 'Applying the rule $n - 1$ times gives back the explicit formula, as [the recursive formula](!#4) shows.' },
      { name: 'Finite series sum', formula: '$\\displaystyle S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r} \\quad (r \\neq 1)$; if $r = 1$, then $S_n = n \\cdot a_1$', example: '$1 + 2 + 4 + \\cdots + 2^9 = 1023$',
        sub: 'Multiplying the sum by $r$ and subtracting cancels all but two terms, as [finite geometric series](!#5) derives.' },
      { name: 'Infinite series sum', formula: '$\\displaystyle S = \\frac{a_1}{1 - r}$, valid only when $|r| < 1$', example: '$\\displaystyle \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots = 1$',
        sub: 'The limit of the finite sum as $r^n$ shrinks to $0$; for $|r| \\geq 1$, [infinite geometric series](!#6) shows there is no sum.' },
      { name: 'Geometric-mean property', formula: 'for positive terms, $a_n = \\sqrt{a_{n-1} \\cdot a_{n+1}}$', example: 'each interior term is the square root of the product of its two neighbors',
        sub: 'The neighbors are $a_n$ divided by $r$ and $a_n$ times $r$, so their product is $a_n^2$; see [geometric mean](!#7).' },
      { name: 'Inserting k means between a and b', formula: '$\\displaystyle r = \\left(\\frac{b}{a}\\right)^{1/(k+1)}$; inserts $ar, ar^2, \\ldots, ar^k$', example: '$3$ means between $2$ and $162$: $r = 3$ gives $6, 18, 54$',
        sub: 'Placing $k$ terms between the endpoints makes $k + 1$ equal ratio steps, as [inserting geometric means](!#7) works out.' },
      { name: 'AM–GM inequality', formula: '$G \\leq A$, with equality exactly when all values are equal; extends to $H \\leq G \\leq A$', example: '$\\displaystyle \\sqrt{ab} \\leq \\frac{a + b}{2}$',
        sub: 'For positive numbers the geometric mean never exceeds the arithmetic mean, as [the AM–GM inequality](!#7) states.' },
      { name: 'Compared with arithmetic', formula: 'arithmetic is linear, $a_n \\propto n$; geometric is exponential, $a_n \\propto r^n$', example: '$3, 6, 9, 12$ (arithmetic) vs $3, 6, 12, 24$ (geometric)',
        sub: 'An [arithmetic sequence](!/algebra/sequences/arithmetic) adds a fixed step while a geometric one multiplies by a fixed ratio, as [the definition](!#1) explains.' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the finite geometric series sum" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r} \\quad (r \\neq 1)$' },
    steps: [
      { action: 'Write out the sum', math: '$S_n = a_1 + a_1 r + a_1 r^2 + \\cdots + a_1 r^{n-1}$' },
      { action: 'Multiply $S_n$ by $r$', math: '$rS_n = a_1 r + a_1 r^2 + \\cdots + a_1 r^n$', why: 'Multiplying by $r$ shifts the sum one place along.' },
      { action: 'Subtract from the original sum', math: '$S_n - rS_n = a_1 - a_1 r^n$', why: 'All but two terms cancel.' },
      { action: 'Factor', math: '$S_n(1 - r) = a_1(1 - r^n)$' },
      { action: 'Divide by $1 - r$', math: '$\\displaystyle S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r} \\quad (r \\neq 1)$', why: 'When $r = 1$, every term equals $a_1$ and $S_n = na_1$.' },
    ],
  };

   return {
  props:{
    pageTheorems,
    pageFactData,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
     sectionsContent,
     introContent,
     obj1Table,
     obj3Table,
     capstoneTable,
     faqQuestions,
     schemas,
     demoUnits,
     conceptIntroFigures,
     seoData: {
       title: "Geometric Sequences & Series Formula | Learn Math Class",
       description: "Learn geometric sequences: definition, common ratio, nth term formula, recursive form, finite and infinite geometric series, and geometric mean with examples.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences/geometric",
       name: "Geometric Sequences and Series"
     },
   }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

const FACT_COMPONENTS = {}

export default function GeometricSequencesPage({ pageTheorems, pageFactData,  proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj1Table, obj3Table, capstoneTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Two patterns start at 10: one adds 10 at every step, the other doubles at every step.`,
        content: [
          `The first gives $10, 20, 30, 40, \\ldots$, the second $10, 20, 40, 80, \\ldots$. After two steps they agree; after that they part company fast.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `By step 10 the adding pattern has reached 100 and the doubling pattern 5120.`,
        content: [
          ciTable('compareTable'),
        ],
      },
      {
        id: 'diagnosis',
        lead: `The adding pattern keeps a constant difference; the doubling pattern keeps a constant ratio.`,
        content: [
          `Dividing each doubling term by the one before always gives $2$, even though the differences $10, 20, 40, 80$ keep growing. A constant quotient, rather than a constant gap, is what holds the second pattern together.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **geometric sequence** is a sequence in which each term divided by the term before it is the same nonzero constant $r$, the common ratio.`,
        formula: [
          `A geometric sequence is a sequence in which consecutive terms have a constant ratio $r$:`,
          `@academic[formula_callout:Common Ratio
$$\\frac{a_{n+1}}{a_n} = r$$
/algebra/formulas#common_ratio]@`,
          `Starting from a first term $a_1 \\neq 0$, the sequence unfolds as $a_1, a_1 r, a_1 r^2, a_1 r^3, \\ldots$. The general term is:`,
          <Theorem key={'thm-geometric-general-term'} id="geometric-general-term" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
        ],
        footer: `So $10, 20, 40, 80, \\ldots$ is geometric with $r = 2$, while $10, 20, 30, 40, \\ldots$ is arithmetic, not geometric.`,
      },
      {
        id: 'kind',
        lead: `The ratio decides the shape: growth, decay or alternation — always exponential, never a straight line.`,
        content: [
          `The ratio $r$ determines the sequence's character. When $r > 1$, the terms grow without bound: $2, 6, 18, 54, \\ldots$ with $r = 3$. When $0 < r < 1$, the terms decay toward zero: $81, 27, 9, 3, 1, \\ldots$ with $r = \\frac{1}{3}$. When $r < 0$, the terms alternate in sign: $4, -8, 16, -32, \\ldots$ with $r = -2$.`,
          <div key={'unit-ratioCases'} dangerouslySetInnerHTML={{ __html: demoUnits.ratioCases }} />,
          `With −1 < r < 0 the jumps shrink instead: the terms alternate and decay toward 0.`,
          <DiagramFrame
            key={'feature-matrix-geometric-ratio-ranges'}
            id="geometric-ratio-ranges"
            title="How the Ratio Shapes the Sequence and the Series"
            source="/algebra/sequences/geometric"
            related={false}
            layout="top"
          >
            <FeatureMatrix data={fm_ratioRanges} />
          </DiagramFrame>,
          `Where an [arithmetic sequence](!/algebra/sequences/arithmetic) is linear — its terms lie on a straight line when plotted against their indices — a geometric sequence is exponential. The general term $a_1 \\cdot r^{n-1}$ is an [exponential function](!/algebra/powers/exponential-functions) of $n$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Zero cannot appear: a ratio needs a nonzero term to divide by.`,
        content: [
          `The case $r = 1$ produces a constant sequence — every term equals $a_1$. The case $r = 0$ is excluded because every term after the first would be zero, and the ratio $\\frac{a_{n+1}}{a_n}$ would be undefined.`,
          `How to test a list of numbers for a constant ratio is covered in [identifying geometric sequences](!/algebra/sequences/geometric#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers identifying geometric sequences, finding terms, the recursive formula, finite and infinite geometric series, and the geometric mean.`,
      },
    ],
  }

  const genericSections=[
    // {
    //     id:'0',
    //     title:sectionsContent.obj0.title,
    //     link:sectionsContent.obj0.link,
    //     content:[
    //       sectionsContent.obj0.content,
    //     ]
    // },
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
        link:'',
        content:[
          <NotationSection
            key={'notation-notation'}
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
            sheet={sequencesNotationSheet}
            current={'/algebra/sequences/geometric'}
          />,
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
          <DiagramFrame
            key={'feature-matrix-geometric-finding-terms-matrix'}
            id="geometric-finding-terms-matrix"
            title="Finding Terms"
            source="/algebra/sequences/geometric"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the nth term of a geometric sequence](!/algebra/methods/geometric-sequence-nth-term) →@`,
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
          <Theorem key={'thm-geometric-series-sum'} id="geometric-series-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-geometric-series-sum-steps'}
            id="geometric-series-sum-steps"
            title="Deriving the finite geometric series sum"
            source="/algebra/sequences/geometric"
            related={false}
            before={"The telescoping derivation above, one step per screen: use Next and Back to move through it."}
            after={"The subtraction is the whole trick: the shifted copy cancels every term except $a_1$ and $a_1 r^n$."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to sum a finite geometric series](!/algebra/methods/geometric-series-sum) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-infinite-geometric-series'} id="infinite-geometric-series" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
          <div key={'unit-halvesFill'} dangerouslySetInnerHTML={{ __html: demoUnits.halvesFill }} />,
          `With r = 2 the gap would never close: each term would be larger than everything before it.`,
          `@academic[punchline:Infinitely many terms can have a finite sum, and for a geometric series that happens exactly when $|r| < 1$.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to sum an infinite geometric series](!/algebra/methods/infinite-geometric-series) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-geometric-mean-property'} id="geometric-mean-property" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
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
            id="geometric-sequence-formula-summary"
            title="Geometric sequence formulas"
            source="/algebra/sequences/geometric"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="geometric-sequence-pitfalls"
            title="Common pitfalls with geometric sequences"
            source="/algebra/sequences/geometric"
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
        title:`Geometric Sequences FAQ`,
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Geometric Sequences</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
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
    {/* <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   /> */}
   <br/>
   <Sections sections={factSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}