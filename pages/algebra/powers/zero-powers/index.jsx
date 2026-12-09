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
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import powersTableDiagrams from '@/app/components/visualizations/algebra/powers/powersTableDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Zero in exponents: why a⁰ = 1 for nonzero a, why 0 to a negative power is undefined, and the question of 0⁰. The page gives three arguments for a⁰ = 1, then shows how discrete mathematics and analysis treat 0⁰ differently and how zero gets excluded where needed.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">a&#8304; = 1</text><text x="40" y="44" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">0&#8304; = ?</text><text x="40" y="64" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">zero as base and exponent</text></svg>`,
}

const sw_zeroZeroGrounds = {
  center: { name: '$0^0 = 1$', sub: 'the standard convention, and why' },
  quadrants: [
    { title: 'Empty product', items: [
      '$a^0$ is the product of zero copies of $a$, and this product equals $1$ regardless of $a$.',
      'From this perspective, $0^0 = 1$ is no more controversial than $5^0 = 1$.' ] },
    { title: 'Binomial theorem', items: [
      { text: 'The expansion includes terms where $x = 0$ or $y = 0$.', note: '$(x + y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k y^{n-k}$' },
      'At $x = 0$ and $k = 0$, the term $\\binom{n}{0} \\cdot 0^0 \\cdot y^n$ must equal $y^n$.' ] },
    { title: 'Power series', items: [
      { text: 'The exponential series at $x = 0$ begins with the term $\\frac{0^0}{0!}$.', note: '$e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$' },
      'The known value $e^0 = 1$ requires this term to equal $1$.' ] },
    { title: 'Counting functions', items: [
      '$0^0$ counts the functions from the empty set to the empty set.',
      'There is exactly one such function, the empty function.' ] }
  ]
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("0^0 in Analysis"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Context","features":[{"id":"c1","name":"Value of 0⁰","type":"text"},{"id":"c2","name":"Why this choice","type":"text"},{"id":"c3","name":"Where it shows up","type":"text"}],"items":[{"id":"r1","name":"Discrete mathematics (algebra, combinatorics, number theory)","values":{"c1":"1 (by convention)","c2":"empty product gives the multiplicative identity; required for foundational formulas to hold","c3":"binomial theorem, power series eˣ = Σ xⁿ/n! at x = 0, count of functions ∅ → ∅"}},{"id":"r2","name":"Analysis (calculus, real analysis)","values":{"c1":"indeterminate","c2":"value depends on the path of approach; no single limit exists","c3":"xˣ → 1 vs 0ˣ → 0 as x → 0⁺; catalog with 0/0, ∞ − ∞, 1$^{∞}$"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Handle a zero exponent", href: "/algebra/methods#zero-exponent", desc: "Anything nonzero raised to the power $0$: $7^0$, $(3x)^0$, $x^0$ with $x \\neq 0$.", level: "atomic" },
      { skill: "Divide powers with the same base", href: "/algebra/methods#quotient-of-powers", desc: "A power of a base divided by another power of the same base: $\\frac{x^7}{x^2}$, $\\frac{5^3}{5^5}$.", level: "atomic" },
      { skill: "Simplify expressions with exponents", href: "/algebra/methods/simplify-exponent-expressions", desc: "Combine several exponent rules into one clean answer with positive exponents.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

// PropertySheet (cards) 2026-11-15: replaces the table obj3Table (three arguments that a^0 = 1: argument, setup, conclusion); one card per row, wording from the table.
const zeroExponentArguments = {
  header: {
    kicker: 'zero exponent',
    title: 'Three arguments, one conclusion',
    lede: 'Each argument starts somewhere different and ends at the same value.',
  },
  verdicts: {
    one: { label: 'Gives 1', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
  },
  groups: [{ properties: [
    { id: 'quotient', name: '[Quotient rule](!/algebra/powers/exponent-rules)', verdict: 'one', statement: '$\\frac{a^n}{a^n} = a^{n-n} = a^0$', note: 'and $\\frac{a^n}{a^n} = 1$. Conclusion: $a^0 = 1$' },
    { id: 'pattern', name: 'Descending pattern', verdict: 'one', statement: '$3^3 = 27,\\ \\ 3^2 = 9,\\ \\ 3^1 = 3$', note: 'Each step divides by $3$; next: $3 \\div 3 = 1$. Conclusion: $3^0 = 1$' },
    { id: 'empty', name: 'Empty product', verdict: 'one', statement: '$a^n$ is the product of $n$ copies of $a$', note: '$n = 0$ gives the empty product, which equals the multiplicative identity. Conclusion: $a^0 = 1$' },
  ] }],
}

// FeatureMatrix 2026-11-15: replaces the table obj7Table (where zero is excluded as a base: stage, does zero work, reason); rows, links and reasons taken from the table.
const fm_zeroBaseStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  verdicts: {
    yes: { label: 'Yes', mark: '✓', color: '#2563EB', bg: '#dbeafe' },
    part: { label: 'Partly', mark: '◐', color: '#B45309', bg: '#fef3c7' },
    no: { label: 'No', mark: '✕', color: '#475569', bg: '#f1f5f9' },
  },
  corner: 'Stage',
  features: [
    { id: 'c1', name: 'Does zero work as base?', type: 'verdict' },
    { id: 'c2', name: 'Reason', type: 'text' },
  ],
  items: [
    { id: 'r1', name: '[Natural exponents](!/algebra/powers/natural-exponents)', sub: '$n \\geq 1$', values: {
      c1: 'yes', c2: 'gives $0$: $0^n = 0$; no rule is violated' } },
    { id: 'r2', name: '[Negative exponents](!/algebra/powers/negative-exponents)', values: {
      c1: 'no', c2: '$0^{-n} = \\frac{1}{0^n}$ requires division by zero' } },
    { id: 'r3', name: '[Rational exponents](!/algebra/powers/rational-exponents)', sub: '$m/n$', values: {
      c1: 'part', c2: 'works for positive $m/n$ only; fails for negative (same division-by-zero issue in fractional setting)' } },
    { id: 'r4', name: '[Irrational exponents](!/algebra/powers/irrational-exponents)', values: {
      c1: 'no', c2: 'continuous extension defining $a^x$ for all real $x$ requires $a > 0$' } },
    { id: 'r5', name: '[Exponential functions](!/algebra/powers/exponential-functions)', sub: '$f(x) = a^x$', values: {
      c1: 'no', c2: 'requires $a > 0$ globally; zero cannot anchor a smooth, complete exponential curve' } },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/powers/zero-powers')
const keyWords = [
  "zero exponent",
  "zero power",
  "a^0 = 1",
  "why anything to the zero is 1",
  "0^0 indeterminate",
  "zero to the zero power",
  "0^n = 0",
  "zero base exponent",
  "0^-1 undefined",
  "empty product",
  "zero exponent rule",
  "why is x^0 equal to 1",
  "0^0 convention",
  "zero raised to power",
  "indeterminate form 0^0"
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

  // obj3 — aggregation: three independent proofs that a^0 = 1
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Argument</th>
      <th style="${tableHeaders.aggregation}">Setup</th>
      <th style="${tableHeaders.aggregation}">Conclusion</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/exponent-rules" style="${linkStyle}">Quotient rule</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a&#x207F; / a&#x207F; = a&#x207F;&#x207B;&#x207F; = a⁰, &nbsp;and a&#x207F; / a&#x207F; = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a⁰ = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Descending pattern</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3³ = 27, &nbsp;3² = 9, &nbsp;3¹ = 3 &nbsp;(each step ÷ 3); &nbsp;next: 3 ÷ 3 = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3⁰ = 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Empty product</td>
      <td style="padding: 12px 15px; color: #34495e;">a&#x207F; is the product of n copies of a; &nbsp;n = 0 gives the empty product, which equals the multiplicative identity</td>
      <td style="padding: 12px 15px; color: #34495e;">a⁰ = 1</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — comparison: the two conventions for 0^0 (placed at end of obj6, synthesizing obj5 + obj6)
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Context</th>
      <th style="${tableHeaders.comparison}">Value of 0⁰</th>
      <th style="${tableHeaders.comparison}">Why this choice</th>
      <th style="${tableHeaders.comparison}">Where it shows up</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete mathematics &nbsp;(algebra, combinatorics, number theory)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 &nbsp;(by convention)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">empty product gives the multiplicative identity; required for foundational formulas to hold</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">binomial theorem, &nbsp;power series eˣ = Σ xⁿ/n! at x = 0, &nbsp;count of functions ∅ → ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Analysis &nbsp;(calculus, real analysis)</td>
      <td style="padding: 12px 15px; color: #34495e;">indeterminate</td>
      <td style="padding: 12px 15px; color: #34495e;">value depends on the path of approach; no single limit exists</td>
      <td style="padding: 12px 15px; color: #34495e;">xˣ → 1 vs 0ˣ → 0 as x → 0⁺; &nbsp;catalog with 0/0, ∞ − ∞, 1<sup>∞</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: progression showing where zero gets excluded as a base across exponent types
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Stage</th>
      <th style="${tableHeaders.aggregation}">Does zero work as base?</th>
      <th style="${tableHeaders.aggregation}">Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/natural-exponents" style="${linkStyle}">Natural exponents</a> &nbsp;(n ≥ 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — gives 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0&#x207F; = 0; no rule is violated</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/negative-exponents" style="${linkStyle}">Negative exponents</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0⁻&#x207F; = 1 / 0&#x207F; requires division by zero</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/rational-exponents" style="${linkStyle}">Rational exponents</a> &nbsp;(m/n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">partly — positive m/n only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">works for positive m/n; fails for negative (same division-by-zero issue in fractional setting)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/irrational-exponents" style="${linkStyle}">Irrational exponents</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">continuous extension defining aˣ for all real x requires a &gt; 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/powers/exponential-functions" style="${linkStyle}">Exponential functions</a> &nbsp;f(x) = aˣ</td>
      <td style="padding: 12px 15px; color: #34495e;">no</td>
      <td style="padding: 12px 15px; color: #34495e;">requires a &gt; 0 globally; zero cannot anchor a smooth, complete exponential curve</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary: capstone collecting the four scenarios for zero in an exponential expression
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Scenario</th>
      <th style="${tableHeaders.summary}">Expression</th>
      <th style="${tableHeaders.summary}">Value or status</th>
      <th style="${tableHeaders.summary}">Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero base, positive exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0&#x207F; &nbsp;(n &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any product with a zero factor is zero</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero base, negative exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0⁻&#x207F;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">undefined</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduces to 1 / 0&#x207F; = 1 / 0 — division by zero</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Nonzero base, zero exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a⁰ &nbsp;(a ≠ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">forced by the quotient rule and the empty-product convention</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Both zero — discrete math</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0⁰</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 &nbsp;(by convention)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">required by the binomial theorem, power series, and combinatorial counts</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Both zero — analysis</td>
      <td style="padding: 12px 15px; color: #34495e;">0⁰</td>
      <td style="padding: 12px 15px; color: #34495e;">indeterminate</td>
      <td style="padding: 12px 15px; color: #34495e;">limit depends on the path of approach (xˣ → 1 vs 0ˣ → 0)</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 3, "Zero as an Exponent") — template A,
    // definition last. Running instance: descending powers of 3. Old obj3 text
    // is kept in sectionsContent.obj3, unused; its rule box, two pitfall
    // asides, seven passages, the three-proofs table and the zero demo frame
    // with its line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciCountTable = ciTableOpen(['power', 'written out', 'factors of 3']) +
      ciRow(['3³', '3 · 3 · 3', '3']) +
      ciRow(['3²', '3 · 3', '2'], { shade: true }) +
      ciRow(['3¹', '3', '1']) +
      ciRow(['3⁰', '?', '0'], { shade: true, last: true, color: '#a4243b', cols: [1] }) +
      '</tbody></table>'
    const ciStairsTable = ciTableOpen(['power', 'value', 'step to the next']) +
      ciRow(['3³', '27', '÷ 3']) +
      ciRow(['3²', '9', '÷ 3'], { shade: true }) +
      ciRow(['3¹', '3', '÷ 3']) +
      ciRow(['3⁰', '1', ''], { shade: true, last: true, color: '#2563EB', cols: [1] }) +
      '</tbody></table>'

    const sectionsContent={
obj0: {
  title: `Key Terms`,
  content: `
## Concepts on This Page
 
- [Zero Exponent](!/algebra/definitions#zero_exponent) — $a^0 = 1$ for $a \\neq 0$, forced by the quotient rule
- [Quotient Rule (Exponents)](!/algebra/definitions#quotient_rule_(exponents)) — $a^n / a^n = a^0$ requires $a^0 = 1$
- [Negative Exponent](!/algebra/definitions#negative_exponent) — the next extension below zero`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Zero as a Base — Positive Exponents`,
  content: `@academic[fact,id:zero-to-positive-power:Zero to a positive power is zero
Since $a^0 = 1$ for every other base, zero might seem special in every power. $0^n$ is a product of $n$ zeros, and a product with a factor $0$ is $0$.
---
builton: Power | /algebra/definitions#power
summary: $0^n = 0$ for $n > 0$.]@

No amount of repetition changes the outcome:

@academic[formula_callout:Zero as a Base — Positive Exponents
$$0^1 = 0 \\qquad 0^2 = 0 \\qquad 0^3 = 0 \\qquad 0^{100} = 0$$]@

Each multiplication introduces another factor of $0$, and a single zero factor is enough to force the entire product to $0$. This holds whether the exponent is a [natural number](!/algebra/powers/natural-exponents), a positive [rational](!/algebra/powers/rational-exponents), or a positive irrational.

The pattern is absolute: $0^n = 0$ for every $n > 0$. Among all real bases, only zero and $1$ produce the same output regardless of the positive exponent applied to them.`,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `Zero as a Base — Negative Exponents`,
  content: `[Negative exponents](!/algebra/powers/negative-exponents) take reciprocals: $a^{-n} = \\frac{1}{a^n}$. Applying this to a base of zero gives:

@academic[formula_callout:Zero as a Base — Negative Exponents
$$0^{-n} = \\frac{1}{0^n} = \\frac{1}{0}$$]@

Division by zero is undefined. The expression $0^{-1}$, $0^{-2}$, $0^{-100}$ — none of them produce a real number.

@academic[pitfall,aside:true,width:35%:Treating a negative power of zero as zero
Carrying $0^n = 0$ over to a negative exponent gives $0^{-2} = 0$. But $0^{-2} = \\frac{1}{0^2} = \\frac{1}{0}$, so $0^{-2}$ is undefined and has no value at all.
[Read more](!#pitfall-treating-a-negative-power-of-zero-as-zero)]@

The behavior of nearby bases hints at why. As the base $a$ approaches $0$ from above, $a^{-2} = \\frac{1}{a^2}$ grows without bound. The values $0.1^{-2} = 100$, $0.01^{-2} = 10{,}000$, $0.001^{-2} = 1{,}000{,}000$ — each step closer to zero sends the result further toward infinity.

At $a = 0$ the growth is not just large — it is undefined. There is no finite number that $\\frac{1}{0^n}$ can equal. This is the first point in the exponent framework where zero as a base ceases to function, and it is the reason the [negative exponents](!/algebra/powers/negative-exponents) page requires $a \\neq 0$.`,
  before: ``,
  after: ``,
  link: '',
},

obj3: {
  title: `Zero as an Exponent — Why $a^0 = 1$`,
  content: `

The number $5^0 = 1$. The number $(-3)^0 = 1$. The number $(0.0001)^0 = 1$. The base is irrelevant — the answer is always $1$.

@academic[pitfall,aside:true,width:35%:Reading a zero exponent as zero
Reading $5^0$ as "five times zero" gives $5^0 = 0$, and reading it as "five left alone" gives $5^0 = 5$. The exponent counts factors of $5$, and zero factors leave $1$: $5^0 = 1$.
[Read more](!#pitfall-reading-a-zero-exponent-as-zero)]@

The quotient rule provides the algebraic proof. Dividing equal powers gives $\\frac{a^n}{a^n} = a^{n-n} = a^0$. But $\\frac{a^n}{a^n} = 1$ for any nonzero $a$. So $a^0 = 1$.

A numerical pattern reaches the same conclusion from a different direction. List the descending powers of $3$: $3^3 = 27$, $3^2 = 9$, $3^1 = 3$. Each step divides by $3$. The next step in the sequence is $3 \\div 3 = 1$, so $3^0 = 1$. The same descent works for any base.

A third argument frames it in terms of the empty product. The expression $a^n$ is the product of $n$ copies of $a$. When $n = 0$, there are no copies — an empty product. By convention, the product of no factors is the multiplicative identity, $1$, just as the sum of no terms is the additive identity, $0$.

Three distinct arguments, one conclusion. The value $a^0 = 1$ is not arbitrary — it is the only value consistent with the [laws of exponents](!/algebra/powers/exponent-rules/).

@academic[pitfall,aside:true,width:35%:Applying the zero exponent beyond its base
Applying the exponent to the whole term gives $-3^0 = 1$ and $5x^0 = 1$. The exponent sits on $3$ and on $x$ only, so $-3^0 = -1$ and $5x^0 = 5$ for $x \\neq 0$.
[Read more](!#pitfall-applying-the-zero-exponent-beyond-its-base)]@

In $(-3)^0$ the parentheses make the whole of $-3$ the base, so the exponent clearly applies to all of it. Written expressions do not always mark the base so plainly. A power can stand next to a coefficient, as in $5x^0$, or behind a minus sign, as in $-3^0$, and evaluating such a term starts with seeing which symbol the exponent is attached to.`,
  before: ``,
  after: ``,
  link: '',
},

obj4: {
  title: `Where Both Directions Collide — $0^0$`,
  content: `The expression $0^0$ sits at the intersection of two patterns that contradict each other.

From the base side: $0^n = 0$ for every positive $n$. As $n$ decreases toward zero, each value is $0$. Following this pattern to $n = 0$ suggests $0^0 = 0$.

From the exponent side: $a^0 = 1$ for every nonzero $a$. As $a$ decreases toward zero, each value is $1$. Following this pattern to $a = 0$ suggests $0^0 = 1$.


Both patterns are valid within their own domains. Neither generalizes cleanly to the point where base and exponent are simultaneously zero. The result depends on which direction you approach from — and that dependence is precisely what makes $0^0$ problematic.

The resolution is not a single universal answer. Different branches of mathematics handle $0^0$ differently, each for good reasons rooted in what that branch needs the expression to do.`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `$0^0$ in Discrete Mathematics`,
  content: `In combinatorics, algebra, and number theory, $0^0 = 1$ is standard convention — not a tentative choice but a practical necessity baked into foundational formulas.

The empty product argument applies directly. The expression $a^0$ represents the product of zero copies of $a$, and this product equals $1$ regardless of $a$ — including $a = 0$. From this perspective, $0^0 = 1$ is no more controversial than $5^0 = 1$.

The binomial theorem requires it. The expansion $(x + y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k y^{n-k}$ includes terms where $x = 0$ or $y = 0$. At $x = 0$ and $k = 0$, the term $\\binom{n}{0} \\cdot 0^0 \\cdot y^n$ must equal $y^n$ for the formula to hold. That forces $0^0 = 1$.

Power series demand it as well. The exponential series $e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ evaluated at $x = 0$ begins with the term $\\frac{0^0}{0!}$. The known value $e^0 = 1$ requires this term to equal $1$, which requires $0^0 = 1$.

In combinatorics, $0^0$ counts the number of functions from the empty set to the empty set — and there is exactly one such function (the empty function). The count is $1$.`,
  before: ``,
  after: ``,
  link: '',
},
    // obj6:{
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },

    obj6: {
  title: `$0^0$ in Analysis`,
  content: `Calculus treats $0^0$ differently. In analysis, it is classified as an indeterminate form — an expression whose value cannot be determined from its components alone.

The function $f(x) = x^x$ approaches $1$ as $x \\to 0^+$. Evaluated along this path, $0^0$ appears to equal $1$.

But the function $g(x) = 0^x$ equals $0$ for every positive $x$ and approaches $0$ as $x \\to 0^+$. Along this path, $0^0$ appears to equal $0$.


Other paths yield still other values. The expression $f(x, y) = x^y$ can be guided toward $0^0$ along curves that produce any non-negative limit. The destination depends on the route — the hallmark of an indeterminate form.

This places $0^0$ alongside $\\frac{0}{0}$, $\\infty - \\infty$, and $1^\\infty$ in the catalog of [indeterminate forms](!/calculus/limits/evaluating#notation) that resist a universal value. In this context, assigning $0^0 = 1$ would mask genuinely different limiting behaviors, so analysis leaves it undefined and evaluates each occurrence through limits on a case-by-case basis.`,
  before: ``,
  after: ``,
  link: '',
},
    // obj7:{
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },

    obj7: {
  title: `How Zero Gets Excluded — The Full Picture`,
  content: `The progression through exponent types tells a clear story about zero as a base: it works at first, then gradually fails as the framework expands.

At the [natural exponent](!/algebra/powers/natural-exponents) stage, zero participates without difficulty. $0^n = 0$ for any $n \\geq 1$, and no rule is violated.

At the [negative exponent](!/algebra/powers/negative-exponents) stage, zero breaks. The reciprocal $0^{-n} = \\frac{1}{0^n}$ demands division by zero. From this point on, the laws require $a \\neq 0$.

At the [rational exponent](!/algebra/powers/rational-exponents) stage, $0^{m/n}$ still works for positive $m/n$ but fails for negative values — the same division-by-zero problem in a fractional setting.

At the [irrational exponent](!/algebra/powers/irrational-exponents) stage, the continuous extension that defines $a^x$ for all real $x$ requires $a > 0$. Zero is excluded entirely — it cannot anchor a smooth, complete exponential curve.

The endpoint: [exponential functions](!/algebra/powers/exponential-functions) $f(x) = a^x$ are defined only for positive bases. Zero served as a base for the simplest case and was progressively stripped of eligibility as the demands of the framework grew.`,
  before: ``,
  after: ``,
  link: '',
},
    obj8:{
      title:`Frequently Asked Questions`,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:`Summary of Zero in Exponentiation`,
      content:`This summary collects the five cases of zero in a power on one card. Each row names the case, gives the expression and states its value or status, with a line under the name on the reason behind it and a link to the section that explains it.

The first two rows put zero in the base: a positive exponent gives zero, and a negative exponent leads to a division by zero, so the result is undefined. The third puts zero in the exponent of any other base and gives one. The last two rows put zero in both places, which discrete mathematics sets to one by convention and analysis treats as indeterminate.`,
      formulaSheetAfter: `Zero behaves well in one role at a time. As a base it survives positive exponents, as an exponent it gives one, and when it fills both places the answer depends on the field, so a value for zero to the power zero should always come with its context.`,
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
    obj16: {
      title: `Common Pitfalls`,
      content: `Four mistakes account for most wrong answers with zero in an exponent. The first three are marked where they happen in the sections above; the fourth belongs to the analysis section. Here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Two of the slips let zero swallow the whole expression: $5^0$ read as $0$ (or as $5$), and $0^{-2}$ read as $0$ when it is a division by zero. The other two misjudge how far a rule reaches: a zero exponent applies only to the symbol it is attached to, and the pattern $0^0$ in a limit settles nothing until the expression is simplified. Writing the power out, as a quotient such as $\\frac{5^2}{5^2}$ or a reciprocal such as $\\frac{1}{0^2}$, shows the right value in the first two cases; a test value settles the other two.`,
      link: '',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "When Zero Enters the Picture",
  content: `Zero plays a role unlike any other number in exponentiation. Place it in the base and the result either collapses or self-destructs. Place it in the exponent and a surprising constant emerges. Let both collide — zero as the base and zero as the exponent simultaneously — and mathematics itself splits into competing answers depending on which branch you ask.`
}


// const faqQuestions = {
//   obj1: {
//     question: "What is 0 raised to a positive power?",
//     answer: "Zero raised to any positive power equals zero: 0¹ = 0, 0² = 0, 0¹⁰⁰ = 0. Each multiplication introduces another factor of 0, and any product containing zero equals zero."
//   },
//   obj2: {
//     question: "What is 0 raised to a negative power?",
//     answer: "Zero raised to any negative power is undefined. By the negative exponent rule, 0⁻ⁿ = 1/0ⁿ = 1/0, which is division by zero. Expressions like 0⁻¹, 0⁻², 0⁻¹⁰⁰ have no value."
//   },
//   obj3: {
//     question: "Why is anything to the power of 0 equal to 1?",
//     answer: "Three arguments prove a⁰ = 1: (1) The quotient rule: aⁿ/aⁿ = a⁰, and aⁿ/aⁿ = 1. (2) Pattern: 3³=27, 3²=9, 3¹=3 — each divides by 3, so 3⁰=1. (3) Empty product: zero copies of a multiplied together equals the multiplicative identity, 1."
//   },
//   obj4: {
//     question: "What is 0^0 (zero to the zero power)?",
//     answer: "0^0 has no single universal answer. From 0ⁿ = 0, it suggests 0. From a⁰ = 1, it suggests 1. The value depends on context: discrete math uses 0^0 = 1 by convention; calculus treats it as an indeterminate form requiring limits."
//   },
//   obj5: {
//     question: "Why do mathematicians say 0^0 = 1 in combinatorics?",
//     answer: "Formulas require it. The binomial theorem, power series like eˣ = Σxⁿ/n!, and counting functions from empty set to empty set all need 0^0 = 1 to work correctly. The empty product argument also gives 1."
//   },
//   obj6: {
//     question: "Why is 0^0 indeterminate in calculus?",
//     answer: "Different paths to (0,0) give different limits. The function x^x → 1 as x → 0⁺, but 0^x → 0 as x → 0⁺. Since the limit depends on the path taken, 0^0 is classified as an indeterminate form alongside 0/0 and ∞-∞."
//   },
//   obj7: {
//     question: "Is 0^0 equal to 0 or 1?",
//     answer: "It depends on context. In discrete mathematics, algebra, and combinatorics, 0^0 = 1 by convention to make formulas work. In analysis and calculus, 0^0 is left undefined (indeterminate) because limits can give any non-negative value."
//   },
//   obj8: {
//     question: "Can zero be used as a base for exponential functions?",
//     answer: "No. Exponential functions f(x) = aˣ require a > 0. Zero fails as a base because: 0⁻ⁿ is undefined (division by zero), 0⁰ is problematic, and zero cannot anchor a smooth continuous curve across all real exponents."
//   },
//   obj9: {
//     question: "What is the empty product and why does it equal 1?",
//     answer: "The empty product is the result of multiplying zero factors together. By convention, it equals 1 — the multiplicative identity — just as the empty sum (adding zero terms) equals 0, the additive identity. This makes a⁰ = 1."
//   },
//   obj10: {
//     question: "Why does 0^(-2) equal undefined instead of 0?",
//     answer: "Negative exponents mean reciprocals: 0⁻² = 1/0² = 1/0. Division by zero is undefined. As bases approach 0, the values explode: 0.1⁻² = 100, 0.01⁻² = 10,000. At exactly 0, there is no finite answer."
//   }
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is 0 raised to a positive power?",
//     answer: "Zero raised to any positive power equals zero: 0¹ = 0, 0² = 0, 0¹⁰⁰ = 0. Each multiplication introduces another factor of 0, and any product containing zero equals zero.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is 0 raised to a negative power?",
//     answer: "Zero raised to any negative power is undefined. By the negative exponent rule, 0⁻ⁿ = 1/0ⁿ = 1/0, which is division by zero. Expressions like 0⁻¹, 0⁻², 0⁻¹⁰⁰ have no value.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "Why is anything to the power of 0 equal to 1?",
//     answer: "Three arguments prove a⁰ = 1: (1) The quotient rule: aⁿ/aⁿ = a⁰, and aⁿ/aⁿ = 1. (2) Pattern: 3³=27, 3²=9, 3¹=3 — each divides by 3, so 3⁰=1. (3) Empty product: zero copies of a multiplied together equals the multiplicative identity, 1.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is 0^0 (zero to the zero power)?",
//     answer: "0^0 has no single universal answer. From 0ⁿ = 0, it suggests 0. From a⁰ = 1, it suggests 1. The value depends on context: discrete math uses 0^0 = 1 by convention; calculus treats it as an indeterminate form requiring limits.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "Why do mathematicians say 0^0 = 1 in combinatorics?",
//     answer: "Formulas require it. The binomial theorem, power series like eˣ = Σxⁿ/n!, and counting functions from empty set to empty set all need 0^0 = 1 to work correctly. The empty product argument also gives 1.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "Why is 0^0 indeterminate in calculus?",
//     answer: "Different paths to (0,0) give different limits. The function x^x → 1 as x → 0⁺, but 0^x → 0 as x → 0⁺. Since the limit depends on the path taken, 0^0 is classified as an indeterminate form alongside 0/0 and ∞−∞.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "Is 0^0 equal to 0 or 1?",
//     answer: "It depends on context. In discrete mathematics, algebra, and combinatorics, 0^0 = 1 by convention to make formulas work. In analysis and calculus, 0^0 is left undefined (indeterminate) because limits can give any non-negative value.",
//     sectionId: "4"
//   },
//   obj8: {
//     question: "Can zero be used as a base for exponential functions?",
//     answer: "No. Exponential functions f(x) = aˣ require a > 0. Zero fails as a base because: 0⁻ⁿ is undefined (division by zero), 0⁰ is problematic, and zero cannot anchor a smooth continuous curve across all real exponents.",
//     sectionId: "7"
//   },
//   obj9: {
//     question: "What is the empty product and why does it equal 1?",
//     answer: "The empty product is the result of multiplying zero factors together. By convention, it equals 1 — the multiplicative identity — just as the empty sum (adding zero terms) equals 0, the additive identity. This makes a⁰ = 1.",
//     sectionId: "3"
//   },
//   obj10: {
//     question: "Why does 0^(-2) equal undefined instead of 0?",
//     answer: "Negative exponents mean reciprocals: 0⁻² = 1/0² = 1/0. Division by zero is undefined. As bases approach 0, the values explode: 0.1⁻² = 100, 0.01⁻² = 10,000. At exactly 0, there is no finite answer.",
//     sectionId: "2"
//   }
// }

// FAQ pass: this page has the most explicit heading set in the section —
// one h2 literally reads "Zero as an Exponent — Why $a^0 = 1$" — so eight of
// the ten originals restated their own heading, and two ("What is $0^0$" and
// "Is $0^0$ 0 or 1?") were the same question twice. Kept the empty product,
// which no heading names, and added the reconciliation question the page
// sets up across three sections but never asks.
// FAQ pass 2026-10-31: kept all four. Added the coefficient and minus-sign
// pitfall ($5x^0$, $-3^0$), the $(e^{-1/x})^x$ limit pitfall, the $x^x$ dip
// fact box (analysis) and the IEEE 754 pow/powr fact box (0^0 section). No
// heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Why do different fields give different answers for $0^0$?",
    answer: "Because they need different things from it. Combinatorics and algebra set $0^0 = 1$ so the binomial theorem and power series work — at $x = 0$ the leading term of $e^x = \\sum \\frac{x^n}{n!}$ is $\\frac{0^0}{0!}$, and $e^0 = 1$ forces it. Analysis leaves it undefined because the limit depends on the path taken. Neither field is wrong; they answer different questions.",
    sectionId: "4"
  },
  obj2: {
    question: "What is the empty product, and why does it equal 1?",
    answer: "It is the result of multiplying no factors at all, and it equals $1$ because $1$ is the multiplicative identity — the value that leaves any product unchanged when included. The empty sum equals $0$ for the same reason. This is the cleanest argument for $a^0 = 1$: it is the product of zero copies of $a$, whatever $a$ happens to be.",
    sectionId: "3"
  },
  obj3: {
    question: "Why is $0^{-n}$ undefined rather than zero?",
    answer: "Because a negative exponent means a reciprocal, and zero has none. $0^{-2}$ is $\\frac{1}{0^2}$, which is $\\frac{1}{0}$. The behavior nearby shows why no value would serve: $0.1^{-2} = 100$, $0.01^{-2} = 10000$, and the values grow without bound as the base shrinks. There is nothing finite for $0^{-2}$ to be.",
    sectionId: "2"
  },
  obj4: {
    question: "How many functions are there from the empty set to the empty set?",
    answer: "Exactly one — the empty function, which assigns nothing to nothing. This matters because the number of functions from a set of size $n$ to a set of size $m$ is $m^n$, so the empty-to-empty case counts $0^0$. Since the answer is one, combinatorics takes $0^0 = 1$: the convention falls out of the counting rather than being imposed on it.",
    sectionId: "5"
  },
  obj5: {
    question: "Does $5x^0$ equal 1?",
    answer: "No, it equals $5$ for any $x \\neq 0$. The exponent belongs only to the symbol it is attached to, so $5x^0 = 5 \\cdot x^0 = 5 \\cdot 1 = 5$. The same reading gives $-3^0 = -(3^0) = -1$. Only parentheses widen the base: $(5x)^0 = 1$ for $x \\neq 0$, and $(-3)^0 = 1$. With $x = 2$, $5x^0 = 5$ while $(5x)^0 = 10^0 = 1$.",
    sectionId: "3"
  },
  obj6: {
    question: "Does a limit of the form $0^0$ always equal 1?",
    answer: "No. When the base and the exponent both approach $0$, how fast each gets there decides the limit. For every $x > 0$, $\\left(e^{-1/x}\\right)^x = e^{-1}$ exactly, so its limit as $x \\to 0^+$ is $e^{-1} \\approx 0.368$, even though the base and the exponent both head to $0$. By contrast $x^x \\to 1$ and $0^x \\to 0$. The convention $0^0 = 1$ belongs to algebra and counting, not to limits.",
    sectionId: "pitfalls"
  },
  obj7: {
    question: "Does $x^x$ approach 1 steadily as $x$ goes to 0?",
    answer: "No, it dips first. Going from $x = 1$ down toward $0$, $x^x$ falls to a minimum of about $0.692$ at $x = \\frac{1}{e} \\approx 0.368$, where the derivative $x^x(\\ln x + 1)$ is zero, and only then rises back toward $1$. The minimum value is $e^{-1/e}$. So $x^x$ does approach $1$ near $0$, but from below and after a detour.",
    sectionId: "6"
  },
  obj8: {
    question: "What do computers return for $0^0$?",
    answer: "It depends on which power function is called. The floating-point standard IEEE 754 defines two: **pow** returns $0^0 = 1$, matching the algebra convention, while **powr** is built from $e^{y \\ln x}$ and reports $0^0$ as an invalid operation, because $0 \\cdot \\ln 0$ has no value. So both answers mathematics gives for $0^0$ sit side by side in the same standard.",
    sectionId: "4"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Zero Powers",
    "description": "Understand zero in exponents: why a⁰ = 1, why 0⁻ⁿ is undefined, and the 0^0 controversy. Learn how discrete math and calculus treat zero to the zero power differently.",
    "url": "https://www.learnmathclass.com/algebra/powers/zero-powers",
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
      "name": "Zero Exponent and Zero Base"
    },
    "teaches": [
      "Zero raised to positive powers equals zero",
      "Zero raised to negative powers is undefined",
      "Why any nonzero number to the zero power equals 1",
      "The 0^0 indeterminate form controversy",
      "0^0 = 1 convention in discrete mathematics",
      "0^0 as indeterminate in calculus",
      "Why zero is excluded from exponential functions"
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
        "name": "Zero Powers",
        "item": "https://www.learnmathclass.com/algebra/powers/zero-powers"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpZeroNeg = { kind: 'pieces', svgTitle: 'a^-2 = 1/a^2 grows without bound as a approaches 0', xRange: [-3, 3], yRange: [-1, 12], xLetter: 'a',
    pieces: [
      { fn: (x) => 1 / (x * x), from: -3, to: -0.28, ends: [null, null], color: 'f' },
      { fn: (x) => 1 / (x * x), from: 0.28, to: 3, ends: [null, null], color: 'f' },
    ],
    points: [{ x: 0.5, y: 4, label: '0.5⁻² = 4', pos: 'e' }, { x: 1, y: 1, label: '1⁻² = 1', pos: 'e' }],
    notes: [{ x: 0.6, y: 10.5, text: 'a → 0: 1/a² grows without bound', pos: 'e', color: 'r' }, { x: -2.9, y: 6, text: '0⁻² = 1/0: undefined', pos: 'e', color: 'r' }],
    caption: 'Negative powers of a shrinking base blow up: 0⁻ⁿ has no value' };
  const fpZeroZero = { kind: 'pieces', svgTitle: 'The patterns 0^t = 0 and t^0 = 1 disagree at t = 0', xRange: [-2, 2], yRange: [-1, 2], xLetter: 't',
    pieces: [
      { fn: () => 0, from: 0, to: 2, ends: ['open', null], color: 'f', label: { text: '0ᵗ = 0 (t > 0)', x: 1.2, y: 0, pos: 'n' } },
      { fn: () => 1, from: -2, to: 0, ends: [null, 'open'], color: 'g', label: { text: 't⁰ = 1 (t ≠ 0)', x: -1, y: 1, pos: 'n' } },
      { fn: () => 1, from: 0, to: 2, ends: ['open', null], color: 'g' },
    ],
    notes: [{ x: -1.9, y: 1.7, text: 'at t = 0 the patterns disagree: 0⁰ = 0 or 1?', pos: 'e', color: 'r' }],
    caption: '0⁰ sits where 0ᵗ = 0 and t⁰ = 1 meet: no single value fits both' };

  const conceptIntroFigures = {
    countTable: ciCountTable,
    stairsTable: ciStairsTable,
  };

  const demoUnits = {
    zero: demoUnitFrame({
      svg: powersTableDiagrams['b5-cap'],
      caption: 'Powers of 5: the table starts at 5&#8304; = 1',
      text: 'Reading the table upward, each row is the one below it divided by 5: 125, 25, 5, and then 1, which is why 5&#8304; must be 1 and not 0. The zero row is forced by the pattern, exactly as the quotient-rule argument says. Try any base and watch the top row read 1 on the',
      href: '/algebra/visual-tools/powers-table',
      linkText: 'powers table',
    }),
    zeroNeg: demoUnitFrame({
      svg: renderFunctionPlotV4(fpZeroNeg),
      caption: 'Why 0 cannot take a negative power',
      text: 'The graph of a&#8315;&#178; = 1/a&#178;. At a = 1 it is 1, at a = 0.5 it is already 4, and as a closes in on 0 the curve shoots upward without limit, on both sides. At a = 0 itself the formula asks for 1/0, so there is no point on the graph there: 0 raised to any negative power is undefined.',
    }),
    zeroZero: demoUnitFrame({
      svg: renderFunctionPlotV4(fpZeroZero),
      caption: 'Two patterns that meet at 0⁰',
      text: 'Two lines over the same axis. Holding the base at 0 and shrinking a positive exponent t gives 0&#7511; = 0 every time; holding the exponent at 0 and shrinking the base t gives t&#8304; = 1 every time. Both patterns head for 0&#8304; at t = 0, one at height 0 and one at height 1 (the open circles), so neither can settle its value by itself.',
    }),
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-a-negative-power-of-zero-as-zero', name: `Treating a negative power of zero as zero`, errorAt: 1,
        what: `Zero raised to a positive power is zero, and the same answer is given when the exponent is negative.`,
        wrong: [`$$0^{-2}$$`, `$$= 0$$
(because zero to any power is zero)`],
        right: [`$$0^{-2}$$`, `A negative exponent takes the reciprocal first.
$$= \\frac{1}{0^2} = \\frac{1}{0}$$`, `Division by zero is undefined, so $0^{-2}$ has no value.`],
        why: `The rule $0^n = 0$ is remembered as "zero to any power is zero", and its condition $n > 0$ is lost.`,
        check: `Rewrite the negative power as a reciprocal before evaluating it. If the denominator becomes $0$, the expression is undefined. Nearby bases point the same way: $0.1^{-2} = 100$ and $0.01^{-2} = 10{,}000$ grow as the base shrinks, instead of approaching $0$.` },
      { id: 'reading-a-zero-exponent-as-zero', name: `Reading a zero exponent as zero`, errorAt: 0,
        what: `The exponent $0$ is treated as a multiplier, or as a sign that the base is left unchanged.`,
        wrong: [`$$5^0 = 5 \\cdot 0 = 0 \\qquad \\text{or} \\qquad 5^0 = 5$$`],
        right: [`By the quotient rule,
$$5^0 = 5^{2-2} = \\frac{5^2}{5^2} = \\frac{25}{25} = 1$$`, `So $5^0 = 1$, and for example $7^0 + 3^0 = 1 + 1 = 2$.`],
        why: `Multiplying by $0$ gives $0$, and an exponent of $0$ looks as if it should do the same. The exponent counts factors of the base; zero factors give the empty product, $1$.`,
        check: `Continue the descending pattern. $5^2 = 25$ and $5^1 = 5$; dividing by $5$ once more gives $5^0 = 1$.` },
      { id: 'applying-the-zero-exponent-beyond-its-base', name: `Applying the zero exponent beyond its base`, errorAt: 0,
        what: `The rule "anything to the zero is $1$" is applied to a whole term, including a coefficient or a minus sign that stand outside the base.`,
        wrong: [`$$-3^0 = 1 \\qquad 5x^0 = 1$$`],
        right: [`The exponent belongs only to the symbol it is attached to, and powers are evaluated before negation and multiplication.`, `$$-3^0 = -(3^0) = -1$$
$$5x^0 = 5 \\cdot x^0 = 5 \\cdot 1 = 5 \\quad (x \\neq 0)$$`, `With parentheses the result changes: $(-3)^0 = 1$ and $(5x)^0 = 1$ for $x \\neq 0$.`],
        why: `The result $1$ is so simple that the whole term gets replaced by it, without first reading off which part is the base.`,
        check: `Substitute a value. With $x = 2$, $5x^0 = 5 \\cdot 2^0 = 5 \\cdot 1 = 5$, while $(5x)^0 = 10^0 = 1$. The two are different expressions.` },
      { id: 'treating-an-indeterminate-limit-as-1', name: `Treating an indeterminate limit as 1`, errorAt: 1,
        what: `In calculus, a limit in which the base and the exponent both approach $0$ is evaluated by substituting and using the discrete convention $0^0 = 1$.`,
        wrong: [`$$\\lim_{x \\to 0^+} \\left(e^{-1/x}\\right)^x$$`, `$$= 0^0 = 1$$`],
        right: [`$$\\lim_{x \\to 0^+} \\left(e^{-1/x}\\right)^x$$`, `For every $x > 0$ the expression simplifies before any limit is taken.`, `$$\\left(e^{-1/x}\\right)^x = e^{-\\frac{1}{x} \\cdot x} = e^{-1}$$`, `The expression is constant, so the limit is $e^{-1} \\approx 0.368$.`],
        why: `$0^0 = 1$ is the standard value in algebra and combinatorics, and it is carried over into limits. In a limit the base and the exponent only approach $0$, and how fast each one gets there decides the result.`,
        check: `Evaluate the expression at a small $x$. At $x = 0.1$, $\\left(e^{-10}\\right)^{0.1} = e^{-1} \\approx 0.368$, far from $1$. By contrast, $x^x$ at $x = 0.01$ is about $0.955$, which does approach $1$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Scenario', kind: 'name' },
      { key: 'formula', label: 'Expression', kind: 'formula' },
      { key: 'value', label: 'Value or status' },
    ],
    rows: [
      { name: 'Zero base, positive exponent', formula: '$0^n, \\quad n > 0$', value: '$0$',
        sub: 'Any product with a zero factor is zero, as [zero as a base with positive exponents](!#1) shows.' },
      { name: 'Zero base, negative exponent', formula: '$\\displaystyle 0^{-n} = \\frac{1}{0^n} = \\frac{1}{0}$', value: 'undefined',
        sub: 'The reciprocal ends in a division by zero, which [zero as a base with negative exponents](!#2) explains.' },
      { name: 'Nonzero base, zero exponent', formula: '$a^0, \\quad a \\neq 0$', value: '$1$',
        sub: 'Forced by the quotient rule and by the empty-product convention, both worked through in [zero as an exponent](!#3).' },
      { name: 'Both zero, discrete mathematics', formula: '$0^0$', value: '$1$ by convention',
        sub: 'Required by the binomial theorem, power series and counting, as [zero to the power zero in discrete mathematics](!#5) shows.' },
      { name: 'Both zero, analysis', formula: '$0^0$', value: 'indeterminate',
        sub: 'The limit depends on the path: $x^x \\to 1$ but $0^x \\to 0$ as $x \\to 0^+$, as [zero to the power zero in analysis](!#6) explains.' },
    ],
  };

return {
  props:{
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj6Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Zero Powers: Why a⁰ = 1 and the 0^0 Debate | Learn Math Class",
      description: "Understand zero in exponents: why a⁰ = 1, why 0⁻ⁿ is undefined, and the 0^0 controversy. Learn how discrete math and calculus treat zero to the zero power differently.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/zero-powers",
      name: "Zero Powers"
    },
  }
}
   }

// export default function ZeroPowersPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function ZeroPowersPage({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj3Table, obj6Table, obj7Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `An exponent counts factors, so a zero exponent seems to count nothing.`,
        content: [
          `$3^3$ is three factors of $3$, $3^2$ is two, $3^1$ is one. Then $3^0$ asks for no factors at all — and it is not obvious what number that should be. Zero? Three? Something else?`,
          ciTable('countTable'),
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Walking down the powers of 3 one step at a time answers it.`,
        content: [
          `Each step down removes one factor of $3$, which means dividing by $3$. Keep going one more step than usual.`,
          ciTable('stairsTable'),
          `A numerical pattern reaches the same conclusion from a different direction. List the descending powers of $3$: $3^3 = 27$, $3^2 = 9$, $3^1 = 3$. Each step divides by $3$. The next step in the sequence is $3 \\div 3 = 1$, so $3^0 = 1$. The same descent works for any base.`,
          <div key={'unit-zero'} dangerouslySetInnerHTML={{ __html: demoUnits.zero }} />,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing in that answer was chosen: three separate arguments all force the value 1.`,
        content: [
          `The quotient rule provides the algebraic proof. Dividing equal powers gives $\\frac{a^n}{a^n} = a^{n-n} = a^0$. But $\\frac{a^n}{a^n} = 1$ for any nonzero $a$. So $a^0 = 1$.`,
          `A third argument frames it in terms of the empty product. The expression $a^n$ is the product of $n$ copies of $a$. When $n = 0$, there are no copies — an empty product. By convention, the product of no factors is the multiplicative identity, $1$, just as the sum of no terms is the additive identity, $0$.`,
          <DiagramFrame
            key={'property-sheet-zero-exponent-arguments'}
            id="zero-exponent-three-arguments"
            title="Three Arguments for the Zero Exponent"
            source="/algebra/powers/zero-powers"
            related={false}
            layout="top"
          >
            <PropertySheet data={zeroExponentArguments} variant="cards" />
          </DiagramFrame>,
          `Three distinct arguments, one conclusion. The value $a^0 = 1$ is not arbitrary — it is the only value consistent with the [laws of exponents](!/algebra/powers/exponent-rules/).`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [zero exponent](!/algebra/definitions#zero_exponent): for any nonzero number $a$, the power $a^0$ is defined to be $1$.`,
        formula: ``,
        footer: `So $3^0 = 1$ — the bottom row of the staircase.`,
      },
      {
        id: 'kind',
        lead: `a⁰ is simply the number 1, whatever the base.`,
        content: [
          `The number $5^0 = 1$. The number $(-3)^0 = 1$. The number $(0.0001)^0 = 1$. The base is irrelevant — the answer is always $1$.`,
          `@academic[pitfall,aside:true,width:35%:Reading a zero exponent as zero
Reading $5^0$ as "five times zero" gives $5^0 = 0$, and reading it as "five left alone" gives $5^0 = 5$. The exponent counts factors of $5$, and zero factors leave $1$: $5^0 = 1$.
[Read more](!#pitfall-reading-a-zero-exponent-as-zero)]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rule holds for every nonzero base; two places need care.`,
        content: [
          `What generalizes: every argument above works for any base except $0$. What was particular: a positive base like $3$. The first place to be careful is the base $0$ itself, where the staircase would divide by zero.`,
          `Only the base 0 breaks this argument, which is why 0&#8304; needs the separate discussion below.`,
          `The second is deciding what the base actually is.`,
          `@academic[pitfall,aside:true,width:35%:Applying the zero exponent beyond its base
Applying the exponent to the whole term gives $-3^0 = 1$ and $5x^0 = 1$. The exponent sits on $3$ and on $x$ only, so $-3^0 = -1$ and $5x^0 = 5$ for $x \\neq 0$.
[Read more](!#pitfall-applying-the-zero-exponent-beyond-its-base)]@`,
          `In $(-3)^0$ the parentheses make the whole of $-3$ the base, so the exponent clearly applies to all of it. Written expressions do not always mark the base so plainly. A power can stand next to a coefficient, as in $5x^0$, or behind a minus sign, as in $-3^0$, and evaluating such a term starts with seeing which symbol the exponent is attached to.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page takes up $0^0$, where the two patterns collide, and how discrete mathematics and analysis each treat it, then how zero gets excluded as a base as the exponent types widen.`,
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
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-zeroNeg'} dangerouslySetInnerHTML={{ __html: demoUnits.zeroNeg }} />,
          `From here on, every exponent law that involves negative powers carries the condition a ≠ 0.`,
        ]
    },

    // obj3: prose + three-proofs aggregation table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <ConceptIntro key={'obj3-intro'} data={conceptIntro} />,
          <Theorem key={'thm-zero-exponent'} id="zero-exponent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-zeroZero'} dangerouslySetInnerHTML={{ __html: demoUnits.zeroZero }} />,
          `Which value 0⁰ takes therefore depends on the field, as the next two sections show.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          `@academic[punchline:In algebra and counting, $0^0 = 1$ is not a free choice: the binomial theorem, power series and function counts all need it.]@`,
          <DiagramFrame
            key={'four-sides-zero-to-the-zero-discrete-grounds'}
            id="zero-to-the-zero-discrete-grounds"
            title="0⁰ in Discrete Mathematics"
            source="/algebra/powers/zero-powers"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_zeroZeroGrounds} />
          </DiagramFrame>,
        ]
    },

    // obj6: prose + 0^0 conventions comparison table (synthesizes obj5 + obj6)
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-zero-powers-0-0-analysis-matrix'}
            id="zero-powers-0-0-analysis-matrix"
            title="0^0 in Analysis"
            source="/algebra/powers/zero-powers"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          `@academic[punchline:In a limit, $0^0$ has no value of its own: how fast base and exponent reach zero decides it.]@`,
        ]
    },

    // obj7: prose + exclusion-progression aggregation table
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-zero-base-stages'}
            id="zero-as-base-by-stage"
            title="Where Zero Stops Working as a Base"
            source="/algebra/powers/zero-powers"
            related={false}
          >
            <FeatureMatrix data={fm_zeroBaseStages} />
          </DiagramFrame>,
        ]
    },

    // obj9: NEW capstone with summary table — placed BEFORE the FAQ section
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'formula-summary'}
            id="zero-power-formula-summary"
            title="Zero in exponentiation"
            source="/algebra/powers/zero-powers"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj9.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="zero-power-pitfalls"
            title="Common pitfalls with zero in an exponent"
            source="/algebra/powers/zero-powers"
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

    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          <FAQSection key={'faq'} theme='leftBorder' faqQuestions={faqQuestions} width='90%'/>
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Zero Powers</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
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
   {/* <div style={{width:'100%'}}> */}
   {/* <FAQSection  faqQuestions={faqQuestions} width='1000px'/> */}
   {/* </div> */}
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}