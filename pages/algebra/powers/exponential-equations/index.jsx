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
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve equations with the variable in the exponent. The page covers the forms of exponential equations and how to prepare them, then the methods: matching bases, using exponent laws, using logarithms and substitution for quadratic forms, with rational and negative exponents and checking the solutions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">2&#739; = 32</text><line x1="40" y1="27" x2="40" y2="34" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="37,34 43,34 40,38" fill="#185FA5"/><text x="40" y="48" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">2&#739; = 2&#8309;</text><text x="40" y="62" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">x = 5</text><text x="40" y="75" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">match the bases</text></svg>`,
}

const tx_exponentialForms = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  facets: [
    { criterion: 'One exponential term', types: [
      { id: 'constant', name: 'Equal to a constant', example: '$2^x = 16$', condition: 'The simplest case. If the constant is a power of the same base, [matching bases](!/algebra/powers/exponential-equations#5) resolves it immediately.' },
      { id: 'coefficient', name: 'With a coefficient', example: '$3 \\cdot 2^x = 24$', condition: 'Isolate the exponential first: divide both sides by $3$ to get $2^x = 8$.' },
      { id: 'linear', name: 'Linear expression in the exponent', example: '$2^{3x+1} = 32$', condition: 'One more algebraic step after the bases are matched: $3x + 1 = 5$, so $x = \\frac{4}{3}$.' },
      { id: 'additive', name: 'With an additive constant', example: '$2^x + 5 = 13$', condition: 'Move the constant before anything else: subtract $5$ to isolate $2^x = 8$.' }
    ] },
    { criterion: 'An exponential on each side', types: [
      { id: 'convertible', name: 'Convertible bases', example: '$4^x = 8$', condition: 'Rewrite to a common base using the [power of a power rule](!/algebra/powers/exponent-rules/).' },
      { id: 'different', name: 'Different bases', example: '$2^x = 3^{x-1}$', condition: 'Cannot be solved by matching bases. These require [logarithms](!/algebra/powers/exponential-equations#7).' }
    ] },
    { criterion: 'Several exponential terms', types: [
      { id: 'sum', name: 'Sum of same-base terms', example: '$2^x + 2^{x+1} = 12$', condition: 'Factor via the [product rule](!/algebra/powers/exponent-rules/) before the exponential can be isolated.' },
      { id: 'quadratic', name: 'Quadratic in disguise', example: '$4^x - 3 \\cdot 2^x + 2 = 0$', condition: 'A [polynomial](!/algebra/polynomials) equation under the exponential notation, solved by [substitution](!/algebra/powers/exponential-equations#8).' }
    ] }
  ]
};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Forms and Methods"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Form","features":[{"id":"c1","name":"Recommended method","type":"text"},{"id":"c2","name":"Example","type":"text"},{"id":"c3","name":"Solution","type":"text"}],"items":[{"id":"r1","name":"Single exponential = constant","values":{"c1":"matching bases","c2":"2ˣ = 16 → 2ˣ = 2⁴","c3":"x = 4"}},{"id":"r2","name":"Coefficient · exponential = constant","values":{"c1":"divide out coefficient, then match bases","c2":"3 · 2ˣ = 24 → 2ˣ = 2³","c3":"x = 3"}},{"id":"r3","name":"Linear expression in the exponent","values":{"c1":"match bases, then solve the linear exponent equation","c2":"2³ˣ⁺¹ = 32 → 3x + 1 = 5","c3":"x = 4 ⁄ 3"}},{"id":"r4","name":"Additive constant + exponential","values":{"c1":"subtract the constant first, then match bases","c2":"2ˣ + 5 = 13 → 2ˣ = 8","c3":"x = 3"}},{"id":"r5","name":"Convertible bases on both sides","values":{"c1":"rewrite both as powers of a common base, then match","c2":"4ˣ = 8 → 2²ˣ = 2³","c3":"x = 3 ⁄ 2"}},{"id":"r6","name":"Genuinely different bases","values":{"c1":"logarithms (no common base)","c2":"2ˣ = 3ˣ⁻¹","c3":"x ≈ 2.710"}},{"id":"r7","name":"Sum of same-base terms","values":{"c1":"factor via product rule, then match bases","c2":"2ˣ⁺¹ + 2ˣ = 12 → 3 · 2ˣ = 12","c3":"x = 2"}},{"id":"r8","name":"Quadratic structure in disguise","values":{"c1":"substitute t = aˣ; solve the resulting quadratic; reject t ≤ 0","c2":"4ˣ − 3 · 2ˣ + 2 = 0 → t² − 3t + 2 = 0","c3":"x = 0, x = 1"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Equations with Rational and Negative Exponents"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation","features":[{"id":"c1","name":"Technique","type":"text"},{"id":"c2","name":"Calculation","type":"text"},{"id":"c3","name":"Solution","type":"text"}],"items":[{"id":"r1","name":"x$^{2/3}$ = 4","values":{"c1":"raise both sides to 3 ⁄ 2","c2":"x = 4$^{3/2}$ = (√4)³ = 2³","c3":"x = ±8"}},{"id":"r2","name":"x⁻² = 9","values":{"c1":"rewrite as 1 ⁄ x² = 9, then take square root","c2":"x² = 1 ⁄ 9","c3":"x = ± 1 ⁄ 3"}},{"id":"r3","name":"x$^{3/4}$ = 27","values":{"c1":"raise both sides to 4 ⁄ 3","c2":"x = 27$^{4/3}$ = (∛27)⁴ = 3⁴","c3":"x = 81"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Method: Substitution (Quadratic in Disguise)"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation","features":[{"id":"c1","name":"Substitution","type":"text"},{"id":"c2","name":"Quadratic in t (factored)","type":"text"},{"id":"c3","name":"Roots of t","type":"text"},{"id":"c4","name":"Valid x","type":"text"}],"items":[{"id":"r1","name":"4ˣ − 3 · 2ˣ + 2 = 0","values":{"c1":"t = 2ˣ","c2":"(t − 1)(t − 2) = 0","c3":"t = 1, t = 2 (both > 0, kept)","c4":"x = 0, x = 1"}},{"id":"r2","name":"9ˣ + 2 · 3ˣ − 15 = 0","values":{"c1":"t = 3ˣ","c2":"(t + 5)(t − 3) = 0","c3":"t = 3 (kept); t = −5 rejected (t > 0 required)","c4":"x = 1"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Method: Using Logarithms"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation","features":[{"id":"c1","name":"Take log of both sides","type":"text"},{"id":"c2","name":"Algebraic isolation","type":"text"},{"id":"c3","name":"Decimal value","type":"text"}],"items":[{"id":"r1","name":"2ˣ = 5","values":{"c1":"x · log(2) = log(5)","c2":"x = log(5) ⁄ log(2)","c3":"x ≈ 2.322"}},{"id":"r2","name":"3ˣ⁺¹ = 7","values":{"c1":"(x + 1) · log(3) = log(7)","c2":"x = log(7) ⁄ log(3) − 1","c3":"x ≈ 0.771"}},{"id":"r3","name":"2ˣ = 3ˣ⁻¹","values":{"c1":"x · log(2) = (x − 1) · log(3)","c2":"x = log(3) ⁄ (log(3) − log(2))","c3":"x ≈ 2.710"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Solving Methods Overview"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"What it does","type":"text"},{"id":"c2","name":"When to use","type":"text"}],"items":[{"id":"r1","name":"Matching bases","values":{"c1":"rewrite both sides as powers of the same base, then equate exponents","c2":"bases are equal or convertible to a common base"}},{"id":"r2","name":"Using exponent laws","values":{"c1":"apply product/quotient rules to factor or combine same-base terms; then isolate a single exponential","c2":"multiple exponential terms with the same base"}},{"id":"r3","name":"Logarithms","values":{"c1":"take log of both sides; identity log(aˣ) = x · log(a) brings the exponent down to a multiplier","c2":"bases cannot be matched (universal fallback)"}},{"id":"r4","name":"Substitution","values":{"c1":"let t = aˣ; the equation becomes a polynomial (typically a quadratic) in t","c2":"equation contains both a²ˣ and aˣ"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve an exponential equation by matching bases", href: "/algebra/methods/exponential-equations-same-base", desc: "Write both sides as powers of one base, then set the exponents equal.", level: "composite", here: "#5" },
      { skill: "Solve an exponential equation with logarithms", href: "/algebra/methods/exponential-equations-logarithms", desc: "Isolate the power, take a log of both sides, bring the exponent down, solve.", level: "composite", here: "#7" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Solve exponential growth and decay problems", href: "/algebra/methods/exponential-growth-decay-problems", desc: "Populations, half-lives, depreciation: build the model, find the rate, solve for the time.", level: "applied" },
      { skill: "Solve an exponential inequality", href: "/algebra/methods/exponential-inequalities", desc: "Match bases and compare exponents; flip the sign when the base is between 0 and 1.", level: "composite" },
      { skill: "Simplify expressions with exponents", href: "/algebra/methods/simplify-exponent-expressions", desc: "Combine several exponent rules into one clean answer with positive exponents.", level: "composite" },
      { skill: "Solve a logarithmic equation", href: "/algebra/methods/logarithmic-equations", desc: "Condense to one log, convert to exponential form or equate arguments, then check the domain.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a linear equation", href: "/algebra/equations/methods/linear-equations", desc: "Simplify each side, collect the unknown on one side, then isolate it.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/powers/exponential-equations')

 const keyWords = [
  "exponential equations",
  "solve exponential equation",
  "matching bases",
  "variable in exponent",
  "2^x = 8",
  "exponential equation examples",
  "solve for x in exponent",
  "exponential equation methods",
  "substitution exponential equation",
  "quadratic in exponential form",
  "rational exponent equations",
  "negative exponent equations",
  "extraneous solutions exponential",
  "exponential vs polynomial equation",
  "how to solve exponential equations"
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

  // obj4 — aggregation: overview of the four solving methods
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Method</th>
      <th style="${tableHeaders.aggregation}">What it does</th>
      <th style="${tableHeaders.aggregation}">When to use</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matching bases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rewrite both sides as powers of the same base, then equate exponents</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bases are equal or convertible to a common base</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Using exponent laws</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply product/quotient rules to factor or combine same-base terms; then isolate a single exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiple exponential terms with the same base</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Logarithms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">take log of both sides; identity log(a&#x02E3;) = x · log(a) brings the exponent down to a multiplier</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bases cannot be matched (universal fallback)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Substitution</td>
      <td style="padding: 12px 15px; color: #34495e;">let t = a<sup>x</sup>; the equation becomes a polynomial (typically a quadratic) in t</td>
      <td style="padding: 12px 15px; color: #34495e;">equation contains both a<sup>2x</sup> and a<sup>x</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation: worked examples of the logarithm method
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Equation</th>
      <th style="${tableHeaders.aggregation}">Take log of both sides</th>
      <th style="${tableHeaders.aggregation}">Algebraic isolation</th>
      <th style="${tableHeaders.aggregation}">Decimal value</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">2<sup>x</sup> = 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x · log(2) = log(5)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = log(5) ⁄ log(2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≈ 2.322</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3<sup>x+1</sup> = 7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + 1) · log(3) = log(7)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = log(7) ⁄ log(3) − 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≈ 0.771</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">2<sup>x</sup> = 3<sup>x−1</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">x · log(2) = (x − 1) · log(3)</td>
      <td style="padding: 12px 15px; color: #34495e;">x = log(3) ⁄ (log(3) − log(2))</td>
      <td style="padding: 12px 15px; color: #34495e;">x ≈ 2.710</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: worked examples of the substitution method (with extraneous-root rejection in row 2)
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Equation</th>
      <th style="${tableHeaders.aggregation}">Substitution</th>
      <th style="${tableHeaders.aggregation}">Quadratic in t &nbsp;(factored)</th>
      <th style="${tableHeaders.aggregation}">Roots of t</th>
      <th style="${tableHeaders.aggregation}">Valid x</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">4<sup>x</sup> − 3 · 2<sup>x</sup> + 2 = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">t = 2<sup>x</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(t − 1)(t − 2) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">t = 1, &nbsp;t = 2 &nbsp;(both &gt; 0, kept)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 0, &nbsp;x = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">9<sup>x</sup> + 2 · 3<sup>x</sup> − 15 = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">t = 3<sup>x</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">(t + 5)(t − 3) = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">t = 3 &nbsp;(kept); &nbsp;t = −5 &nbsp;<span style="color: #e74c3c;">rejected</span> &nbsp;(t &gt; 0 required)</td>
      <td style="padding: 12px 15px; color: #34495e;">x = 1</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: worked examples of rational/negative-exponent equations (variable in base)
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Equation</th>
      <th style="${tableHeaders.aggregation}">Technique</th>
      <th style="${tableHeaders.aggregation}">Calculation</th>
      <th style="${tableHeaders.aggregation}">Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x<sup>2/3</sup> = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">raise both sides to 3 ⁄ 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 4<sup>3/2</sup> = (√4)<sup>3</sup> = 2<sup>3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = ±8</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x<sup>−2</sup> = 9</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rewrite as 1 ⁄ x<sup>2</sup> = 9, then take square root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> = 1 ⁄ 9</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = ± 1 ⁄ 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">x<sup>3/4</sup> = 27</td>
      <td style="padding: 12px 15px; color: #34495e;">raise both sides to 4 ⁄ 3</td>
      <td style="padding: 12px 15px; color: #34495e;">x = 27<sup>4/3</sup> = (∛27)<sup>4</sup> = 3<sup>4</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">x = 81</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary: capstone recipe card mapping each form of exponential equation to its preferred method
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Recommended method</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single exponential = constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matching bases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x</sup> = 16 &nbsp;→&nbsp; 2<sup>x</sup> = 2<sup>4</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient · exponential = constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide out coefficient, then match bases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 · 2<sup>x</sup> = 24 &nbsp;→&nbsp; 2<sup>x</sup> = 2<sup>3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear expression in the exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">match bases, then solve the linear exponent equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>3x+1</sup> = 32 &nbsp;→&nbsp; 3x + 1 = 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 4 ⁄ 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Additive constant + exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subtract the constant first, then match bases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x</sup> + 5 = 13 &nbsp;→&nbsp; 2<sup>x</sup> = 8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Convertible bases on both sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rewrite both as powers of a common base, then match</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4<sup>x</sup> = 8 &nbsp;→&nbsp; 2<sup>2x</sup> = 2<sup>3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 3 ⁄ 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Genuinely different bases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logarithms (no common base)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x</sup> = 3<sup>x−1</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≈ 2.710</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of same-base terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor via product rule, then match bases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>x+1</sup> + 2<sup>x</sup> = 12 &nbsp;→&nbsp; 3 · 2<sup>x</sup> = 12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Quadratic structure in disguise</td>
      <td style="padding: 12px 15px; color: #34495e;">substitute t = a<sup>x</sup>; solve the resulting quadratic; reject t ≤ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">4<sup>x</sup> − 3 · 2<sup>x</sup> + 2 = 0 &nbsp;→&nbsp; t<sup>2</sup> − 3t + 2 = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">x = 0, &nbsp;x = 1</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "What is an Exponential Equation") —
// template D, comparison. Running instance: x³ = 8 (x = 2) against 2ˣ = 8
// (x = 3). Old obj1 text is kept in sectionsContent.obj1, unused; its fact
// aside and three paragraphs are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCompareTable = ciTableOpen(['', 'x³ = 8', '2ˣ = 8']) +
  ciRow(['where x stands', 'in the base', 'in the exponent'], { color: '#2563EB', cols: [1, 2] }) +
  ciRow(['question asked', 'which number, cubed, gives 8?', 'how many 2s multiply to 8?'], { shade: true }) +
  ciRow(['trying values', '1 → 1, 2 → 8', '1 → 2, 2 → 4, 3 → 8']) +
  ciRow(['answer', 'x = 2', 'x = 3'], { shade: true }) +
  ciRow(['tool that solves it', 'a cube root', 'matching bases, or logarithms'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
  title: `Key Terms`,
  content: `
## Equation Concepts
 
- [Exponential Equation](!/algebra/definitions#exponential_equation) — an equation where the variable appears in the exponent
- [Power](!/algebra/definitions#power) — the expression being solved
 
## Solving Tools
 
- [Product Rule (Exponents)](!/algebra/definitions#product_rule_(exponents)) — rewriting expressions with matching bases
- [Logarithm](!/algebra/definitions#logarithm) — extracts the exponent when bases cannot be matched`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

  obj1: {
    title: `What is an Exponential Equation`,
    content: `An exponential equation is any equation in which the variable appears in an exponent. The equation $2^x = 16$ is exponential — the unknown $x$ controls how many times the base is applied. The equation $3^{2x-1} = 27$ is exponential. The equation $5 \\cdot 4^x = 320$ is exponential.

What makes these equations distinct from polynomial equations is the position of the variable. In $x^3 = 8$, the variable is the base and the exponent is a fixed number — this is a polynomial equation, solved by taking a [root](!/algebra/powers/rational-exponents). In $2^x = 8$, the base is fixed and the exponent is the variable — this is an exponential equation, and roots alone will not solve it.


The distinction matters because the techniques are entirely different. Polynomial equations are solved by [factoring](!/algebra/polynomials/factoring), applying the quadratic formula, or extracting roots. Exponential equations require rewriting expressions using the [laws of exponents](!/algebra/powers/exponent-rules/), matching bases, or — when those approaches fail — **logarithms**.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Forms of Exponential Equations`,
    content: `Exponential equations appear in several recognizable forms, and identifying the form determines which solving method applies.

A single exponential equal to a constant — $2^x = 16$ — is the simplest case. If the constant is a power of the same base, matching bases resolves it immediately.

A coefficient multiplying the exponential term — $3 \\cdot 2^x = 24$ — requires isolating the exponential first. Divide both sides by $3$ to get $2^x = 8$, then proceed.

A linear expression in the exponent — $2^{3x+1} = 32$ — adds one algebraic step after the bases are matched: $3x + 1 = 5$, so $x = \\frac{4}{3}$.

An additive constant alongside the exponential — $2^x + 5 = 13$ — must be moved before anything else. Subtract $5$ to isolate $2^x = 8$.

Both sides exponential with convertible bases — $4^x = 8$ — calls for rewriting to a common base using the [power of a power rule](!/algebra/powers/exponent-rules/).

Both sides exponential with genuinely different bases — $2^x = 3^{x-1}$ — cannot be solved by matching bases. These require **logarithms**.

A sum of same-base terms — $2^x + 2^{x+1} = 12$ — needs factoring via the [product rule](!/algebra/powers/exponent-rules/) before the exponential can be isolated.

A quadratic structure in disguise — $4^x - 3 \\cdot 2^x + 2 = 0$ — hides a [polynomial](!/algebra/polynomials) equation under the exponential notation, solved by substitution.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Preparing the Equation`,
    content: `Before applying any method, the equation must be arranged so that the exponential structure is exposed.

The first priority is isolating the exponential term. Move additive constants to the opposite side: $5 \\cdot 3^x + 7 = 252$ becomes $5 \\cdot 3^x = 245$. Divide out multiplicative coefficients: $3^x = 49$.

@academic[pitfall,aside:true,width:35%:Merging the coefficient into the base
Writing $5 \\cdot 3^x = 245$ as $15^x = 245$ gives $x \\approx 2.03$, and $5 \\cdot 3^{2.03} \\approx 46.5$, not $245$. The exponent belongs to $3$ alone: $3^x = 49$, so $x \\approx 3.54$.
[Read more](!#pitfall-merging-the-coefficient-into-the-base)]@

In $5 \\cdot 3^x + 7$, three operations are stacked: $3$ is raised to the power $x$, the result is multiplied by $5$, and $7$ is added. Isolating the exponential undoes them from the outside in, so the addition is undone first and the multiplication second.

The second priority is recognizing common bases. The numbers $2, 4, 8, 16, 32, 64$ are all [powers](!/algebra/powers) of $2$. The numbers $3, 9, 27, 81$ are powers of $3$. The numbers $5, 25, 125$ are powers of $5$. Spotting these relationships determines whether matching bases is feasible.

The third priority is rewriting bases before solving. The equation $8^x = 4^{x+3}$ looks like it has different bases, but $8 = 2^3$ and $4 = 2^2$. Applying the [power of a power rule](!/algebra/powers/exponent-rules/) gives $2^{3x} = 2^{2(x+3)}$, and the equation is ready for base matching.

The fourth priority is spotting the quadratic pattern. If the equation contains both $a^{2x}$ and $a^x$ — recognizable because $a^{2x} = (a^x)^2$ by the [power of a power rule](!/algebra/powers/exponent-rules/) — substitution will convert it into a [polynomial](!/algebra/polynomials) equation.

Preparation is not a separate step from solving — it is the step that makes solving possible.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Solving Methods Overview`,
    content: `Four methods cover virtually all exponential equations encountered in algebra.

Matching bases rewrites both sides as [powers](!/algebra/powers) of the same base, then equates the exponents. It works when the bases are equal or convertible to a common base through the [laws of exponents](!/algebra/powers/exponent-rules/).

Using exponent laws restructures the equation by factoring, applying the [product rule](!/algebra/powers/exponent-rules/), or combining terms. It works when the equation contains multiple exponential terms with the same base that need to be consolidated before the exponential can be isolated.

Using **logarithms** takes the log of both sides and brings the exponent down using the identity $\\log(a^x) = x \\cdot \\log(a)$. It works for any exponential equation, but is essential when the bases on both sides are genuinely different and no common base exists.

Substitution replaces $a^x$ with a temporary variable $t$, converting the exponential equation into a [polynomial](!/algebra/polynomials) — typically a quadratic. It works when the equation involves both $a^{2x}$ and $a^x$, creating a squared-and-linear pattern that [factors](!/algebra/polynomials/factoring) cleanly.

Each method has its natural domain. Matching bases is fastest when it applies. Exponent laws handle multi-term equations. **Logarithms** are the universal fallback. Substitution targets disguised polynomials.

To solve your own exponential equation with each step shown, use the [exponential equation solver](!/algebra/calculators/equations/exponential).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Method: Matching Bases`,
    content: `The simplest exponential equations yield to a single principle: if two powers of the same base are equal and the base is positive and not equal to $1$, then their exponents must be equal.`,
  contentAfterRule1: `
This works because [exponential functions](!/algebra/powers/exponential-functions) with base $a > 0$, $a \\neq 1$ are one-to-one — different exponents always produce different outputs.

@academic[example:Example
For $2^x = 8$, recognize that $8 = 2^3$. The equation becomes $2^x = 2^3$, so $x = 3$.]@


The method extends to cases where the connection between bases is less obvious.

@academic[example:Example
The equation $4^x = 8$ involves different bases, but both are [powers of 2](!/algebra/powers/natural-exponents): $4 = 2^2$ and $8 = 2^3$. Rewriting gives $(2^2)^x = 2^3$, which by the [power of a power rule](!/algebra/powers/exponent-rules/) becomes $2^{2x} = 2^3$. Matching exponents: $2x = 3$, so $x = \\frac{3}{2}$.]@

@academic[example:Example
The equation $9^{x+1} = 27$ works the same way. Both bases are powers of $3$: $9 = 3^2$ and $27 = 3^3$. Rewriting: $(3^2)^{x+1} = 3^3$, giving $3^{2(x+1)} = 3^3$. So $2(x+1) = 3$, and $x = \\frac{1}{2}$.]@

@academic[pitfall,aside:true,width:35%:Matching exponents of different bases
Writing $4^x = 8$ as $4^x = 2^3$ and setting $x = 3$ compares exponents of two different bases, and $4^3 = 64$, not $8$. With one base, $2^{2x} = 2^3$, so $x = \\frac{3}{2}$.
[Read more](!#pitfall-matching-exponents-of-different-bases)]@

The key skill is recognizing when two numbers share a common base. Familiarity with small powers — $2, 4, 8, 16, 32$; $3, 9, 27, 81$; $5, 25, 125$ — makes this recognition faster.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Method: Using Exponent Laws`,
    content: `Some exponential equations require algebraic manipulation before the bases can be matched. The [laws of exponents](!/algebra/powers/exponent-rules/) provide the tools for restructuring these expressions.

@academic[example:Example
Consider $2^{x+1} + 2^x = 12$. The term $2^{x+1}$ can be rewritten using the [product rule](!/algebra/powers/exponent-rules/): $2^{x+1} = 2^x \\cdot 2^1 = 2 \\cdot 2^x$. The equation becomes $2 \\cdot 2^x + 2^x = 12$.

Now $2^x$ is a common factor: $2^x(2 + 1) = 12$, which simplifies to $3 \\cdot 2^x = 12$, so $2^x = 4 = 2^2$, giving $x = 2$.]@

@academic[example:Example
Consider $3^{x+2} - 3^x = 72$. Rewrite $3^{x+2} = 3^x \\cdot 3^2 = 9 \\cdot 3^x$. The equation becomes $9 \\cdot 3^x - 3^x = 72$, then $3^x(9 - 1) = 72$, so $8 \\cdot 3^x = 72$ and $3^x = 9 = 3^2$. Thus $x = 2$.]@

@academic[pitfall,aside:true,width:35%:Adding exponents across a sum
Combining $2^{x+1} + 2^x = 12$ into $2^{2x+1} = 12$ gives $x \\approx 1.29$, and then $2^{x+1} + 2^x \\approx 7.35$, not $12$. Factoring instead gives $3 \\cdot 2^x = 12$, so $x = 2$.
[Read more](!#pitfall-adding-exponents-across-a-sum)]@

The general strategy is to express every exponential term as a product involving a single exponential expression — the same technique used to [factor polynomials](!/algebra/polynomials/factoring) by pulling out a common term. Factor out that common piece, reduce the equation to a single exponential term equal to a constant, and finish with base matching or **logarithms**.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Method: Using Logarithms`,
    content: `When the bases on both sides of an equation cannot be matched — because no common base exists — **logarithms** provide the way forward.

The core identity is $\\log(a^x) = x \\cdot \\log(a)$. Taking the **logarithm** of both sides brings the exponent down from its position as a [power](!/algebra/powers) to the position of a multiplier, where it can be isolated algebraically.

@academic[example:Example
For $2^x = 5$, no integer or simple [rational power](!/algebra/powers/rational-exponents) of $2$ equals $5$. Take the **logarithm** of both sides: $x \\cdot \\log(2) = \\log(5)$. Divide: $x = \\frac{\\log(5)}{\\log(2)} \\approx 2.322$.]@

@academic[example:Example
For $3^{x+1} = 7$, take **logarithms**: $(x+1) \\cdot \\log(3) = \\log(7)$. Then $x + 1 = \\frac{\\log(7)}{\\log(3)}$ and $x = \\frac{\\log(7)}{\\log(3)} - 1 \\approx 0.771$.]@

@academic[example:Example
For $2^x = 3^{x-1}$, both sides are exponential with different bases. Take **logarithms**: $x \\cdot \\log(2) = (x - 1) \\cdot \\log(3)$. Distribute: $x \\cdot \\log(2) = x \\cdot \\log(3) - \\log(3)$. Collect $x$: $x(\\log(2) - \\log(3)) = -\\log(3)$. Solve: $x = \\frac{\\log(3)}{\\log(3) - \\log(2)} \\approx 2.710$.]@

@academic[pitfall,aside:true,width:35%:Turning a quotient of logs into one log
Rewriting $x = \\frac{\\log(5)}{\\log(2)}$ as $\\log\\left(\\frac{5}{2}\\right)$ gives, in base $10$, $x \\approx 0.398$, and $2^{0.398} \\approx 1.32$, not $5$. The quotient stays a quotient: $x \\approx 2.322$.
[Read more](!#pitfall-turning-a-quotient-of-logs-into-one-log)]@

Each example ends with the exponent written as one logarithm divided by another, or as that fraction shifted by a constant. The fraction is the exact answer; the decimal comes from evaluating the two logarithms and then dividing.

**Logarithms** work universally — they solve any exponential equation, including those where matching bases also works. The other methods are shortcuts; **logarithms** are the general tool.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Method: Substitution (Quadratic in Disguise)`,
    content: `Some exponential equations disguise a familiar structure. The equation $4^x - 3 \\cdot 2^x + 2 = 0$ looks intimidating, but a substitution reveals a quadratic hiding underneath.

Since $4^x = (2^2)^x = (2^x)^2$ by the [power of a power rule](!/algebra/powers/exponent-rules/), let $t = 2^x$. The equation becomes:

@academic[formula_callout:Method: Substitution (Quadratic in Disguise)
$$t^2 - 3t + 2 = 0$$]@

This [factors](!/algebra/polynomials/factoring) as $(t - 1)(t - 2) = 0$, giving $t = 1$ or $t = 2$.

Substituting back: $2^x = 1$ gives $x = 0$ (since [any positive base raised to zero equals 1](!/algebra/powers/zero-powers)), and $2^x = 2$ gives $x = 1$. Both solutions are valid.

The substitution works whenever the equation involves two exponential terms where one exponent is double the other — $a^{2x}$ and $a^x$, or $a^{4x}$ and $a^{2x}$. The doubled exponent creates a perfect square under substitution, converting the exponential equation into a polynomial one.

More complex examples follow the same pattern.

@academic[example:Example
The equation $9^x + 2 \\cdot 3^x - 15 = 0$ becomes $t^2 + 2t - 15 = 0$ with $t = 3^x$, factoring as $(t + 5)(t - 3) = 0$. Since $3^x > 0$ for all real $x$ (the [exponential function](!/algebra/powers/exponential-functions) is always positive), the solution $t = -5$ is rejected, leaving $3^x = 3$ and $x = 1$.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Equations with Rational and Negative Exponents`,
    content: `Not every equation with exponents has the variable in the exponent. Some place the variable in the base while the exponent is a fixed [rational](!/algebra/powers/rational-exponents) or [negative](!/algebra/powers/negative-exponents) number. These are solved by inverting the exponent.

The equation $x^{2/3} = 4$ asks: what value of $x$, when raised to the power $\\frac{2}{3}$, gives $4$? To isolate $x$, raise both sides to the reciprocal power $\\frac{3}{2}$. Because the numerator $2$ is even, $x^{2/3} = (\\sqrt[3]{x})^2$, so $x$ and $-x$ give the same value and both signs are kept:

@academic[formula_callout:Equations with Rational and Negative Exponents
$$x = \\pm 4^{3/2} = \\pm(\\sqrt{4})^3 = \\pm 8$$]@

@academic[example:Example
The equation $x^{-2} = 9$ translates to $\\frac{1}{x^2} = 9$ using the [negative exponent definition](!/algebra/powers/negative-exponents), so $x^2 = \\frac{1}{9}$, giving $x = \\pm\\frac{1}{3}$.]@

@academic[example:Example
The equation $x^{3/4} = 27$ is solved by raising both sides to the power $\\frac{4}{3}$: $x = 27^{4/3} = (\\sqrt[3]{27})^4 = 3^4 = 81$.]@

@academic[pitfall,aside:true,width:35%:Losing the negative root
Raising $x^{-2} = 9$ to the power $-\\frac{1}{2}$ gives only $x = 9^{-1/2} = \\frac{1}{3}$. But $\\left(-\\frac{1}{3}\\right)^{-2} = 9$ as well, so $x = \\pm\\frac{1}{3}$.
[Read more](!#pitfall-losing-the-negative-root)]@

The reciprocal exponent works because $(a^{m/n})^{n/m} = a^1 = a$ by the [power of a power rule](!/algebra/powers/exponent-rules/). The exponent and its reciprocal undo each other, leaving the base isolated.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Checking Solutions`,
    content: `Exponential equations demand verification, because the solving process can introduce values that fail in the original equation.

Domain validity is the first check. The base of an [exponential function](!/algebra/powers/exponential-functions) must be positive when the exponent is [irrational](!/algebra/powers/irrational-exponents), and nonzero when the exponent is [negative](!/algebra/powers/negative-exponents). Any solution that violates these conditions is extraneous and must be discarded.

The substitution method introduces the most common source of false solutions. When $t = a^x$ is used, only positive values of $t$ are valid — because $a^x > 0$ for any positive base $a$ and any real $x$. A quadratic in $t$ may produce a negative root, but that root has no corresponding real value of $x$.

Squaring both sides of an equation — sometimes necessary when [rational exponents](!/algebra/powers/rational-exponents) are involved — can also generate extraneous solutions. The equation $x^{1/2} = -3$ has no real solution, since a square root is non-negative. But squaring gives $x = 9$, which does not satisfy the original equation.

Substituting each candidate back into the original equation is the reliable final step. If the left side equals the right side, the solution stands. If not, it is discarded — regardless of how cleanly the algebra produced it.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Summary of Forms and Methods`,
    content: `The page's eight recognizable forms and four solving methods combine into a single recipe card. The table below collects them — for each shape of exponential equation, the recommended method, a representative worked example, and the resulting solution. This is the page in one glance.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers to exponential equations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Every check above is the same move: substitute the answer into the original equation. Four of the slips turn the equation into a different one, by merging a coefficient into the base, comparing exponents of unequal bases, adding exponents across a sum or merging a quotient of logarithms, and the wrong answer then fails the original. The fifth loses an answer instead of producing a wrong one, so the negative value has to be substituted too.`,
    link: '',
  },

}



  const introContent = {
  id: "intro",
  title: "Solving for the Exponent",
  content: `In a [polynomial](!/algebra/polynomials) equation like $x^2 = 9$, the unknown is the base and the exponent is fixed. In an exponential equation, the roles reverse — the base is known and the unknown sits in the exponent. The equation $2^x = 8$ asks not "what number squared gives $9$?" but "how many factors of $2$ multiply to make $8$?" That shift demands a different set of solving techniques, all grounded in the [laws of exponents](!/algebra/powers/exponent-rules/).`
}

// FAQ pass 2026-10-31: kept all four questions. Added the three solutions of
// 2^x = x^2 (fact box under "What is an Exponential Equation"), the single
// solution of 3^x + 4^x = 5^x (fact box under "Method: Matching Bases") and
// merging 5 * 3^x into 15^x (coefficient pitfall).
const faqQuestions = {
  obj1: {
    question: "Which solving method should you try first?",
    answer: "Matching bases, whenever both sides can be rewritten as powers of one number, because it is by far the fastest route. If several exponential terms share a base, use the exponent laws to factor them into a single term first. If the equation contains both $a^{2x}$ and $a^x$, substitute $t = a^x$. Logarithms are the universal fallback when no common base exists.",
    sectionId: "4"
  },
  obj2: {
    question: "Is $x^{2/3} = 4$ an exponential equation?",
    answer: "No, despite appearing on this page. An equation is exponential when the variable sits in the exponent, as in $2^x = 8$. Here the variable is the base and the exponent is a fixed [rational](!/algebra/powers/rational-exponents) number, which makes it a power equation. It is solved by raising both sides to the reciprocal exponent, not by matching bases or taking logarithms.",
    sectionId: "9"
  },
  obj3: {
    question: "Why do some exponential equations have no solution?",
    answer: "Because $a^x$ is always strictly positive when the base $a$ is positive. The equation $2^x = -4$ therefore has no real solution, and neither does $2^x = 0$, since the curve approaches the axis without ever reaching it. Once an exponential term is isolated and set equal to a number that is zero or negative, you can stop.",
    sectionId: "10"
  },
  obj4: {
    question: "Why can correct algebra produce answers that do not work?",
    answer: "Two steps manufacture false roots. Squaring is one: $x^{1/2} = -3$ has no solution because a square root is never negative, yet squaring both sides yields $x = 9$. Substituting $t = a^x$ is the other, since a quadratic in $t$ can return a negative root even though $a^x$ is always positive. Test every candidate in the original equation.",
    sectionId: "10"
  },
  obj5: {
    question: "How many solutions does $2^x = x^2$ have?",
    answer: "Three real ones: $x = 2$, $x = 4$, and $x \\approx -0.767$. The first two are easy to check, since $2^4 = 16 = 4^2$. The third lies on the negative side, where $x^2$ falls toward $0$ while $2^x$ rises from $0$, so the curves cross exactly once there. With $x$ in both the exponent and the base, neither matching bases nor logarithms can isolate that third value; it is found numerically.",
    sectionId: "1"
  },
  obj6: {
    question: "Does $3^x + 4^x = 5^x$ have any solution besides $x = 2$?",
    answer: "No. $x = 2$ works because $9 + 16 = 25$, the $3$-$4$-$5$ right triangle. Dividing both sides by $5^x$ gives $\\left(\\frac{3}{5}\\right)^x + \\left(\\frac{4}{5}\\right)^x = 1$. Both bases on the left are below $1$, so the sum is strictly decreasing and meets the level $1$ only once. That makes $x = 2$ the only real solution.",
    sectionId: "5"
  },
  obj7: {
    question: "Can you combine $5 \\cdot 3^x$ into $15^x$?",
    answer: "No. The exponent belongs to the $3$ alone, so $5 \\cdot 3^x$ means $5 \\cdot (3^x)$, while $15^x = 5^x \\cdot 3^x$. At $x = 2$ the first is $45$ and the second $225$. Solving $5 \\cdot 3^x = 245$ the merged way gives $x \\approx 2.03$, which fails the check; dividing out the $5$ first gives $3^x = 49$ and $x \\approx 3.54$.",
    sectionId: "3"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Exponential Equations",
    "description": "Learn to solve exponential equations: matching bases, using exponent laws, substitution for quadratic forms, rational and negative exponent cases, and checking for extraneous solutions.",
    "url": "https://www.learnmathclass.com/algebra/powers/exponential-equations",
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
      "name": "Exponential Equations"
    },
    "teaches": [
      "What makes an equation exponential",
      "Matching bases method",
      "Using laws of exponents to simplify",
      "Equations with rational and negative exponents",
      "Substitution to reveal quadratic structure",
      "Identifying and rejecting extraneous solutions",
      "Domain validity checks"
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
        "name": "Exponential Equations",
        "item": "https://www.learnmathclass.com/algebra/powers/exponential-equations"
      }
    ]
  }
}



  const fpMatchBases = { kind: 'pieces', svgTitle: '2^x = 8 has exactly one solution, x = 3', xRange: [-2, 4.5], yRange: [-2, 14], yStep: 2,
    pieces: [
      { fn: (x) => 2 ** x, from: -2, to: 3.8, ends: [null, null], color: 'f', label: { text: 'y = 2ˣ', x: 3.6, y: 2 ** 3.6, pos: 'w' } },
      { fn: () => 8, from: -2, to: 4.5, ends: [null, null], color: 'g', label: { text: 'y = 8 = 2³', x: -0.8, y: 8, pos: 'n' } },
    ],
    points: [{ x: 3, y: 8, label: 'x = 3', pos: 'se' }],
    notes: [{ x: -1.9, y: 12.4, text: '2ˣ only rises, so it meets each level once', pos: 'e', color: 'r' }],
    caption: '2ˣ = 2³ forces x = 3: equal powers of one base have equal exponents' };

  const fpCiTwoEquations = { kind: 'pieces', svgTitle: 'y = x cubed meets y = 8 at x = 2; y = 2 to the x meets y = 8 at x = 3', xRange: [-0.5, 4], yRange: [-1, 10], xStep: 1, yStep: 2,
    pieces: [
      { fn: () => 8, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-0.5, 4]], label: { text: 'y = 8', x: 3.7, y: 8, pos: 'n' } },
      { fn: (x) => x ** 3, from: -0.5, to: 2.15, ends: [null, null], color: 'g', label: { text: 'y = x³', x: 1.75, y: 5.36, pos: 'w' } },
      { fn: (x) => 2 ** x, from: -0.5, to: 3.3, ends: [null, null], color: 'f', label: { text: 'y = 2ˣ', x: 2.5, y: 5.66, pos: 'se' } },
    ],
    points: [{ x: 2, y: 8, label: 'x = 2', pos: 'nw' }, { x: 3, y: 8, label: 'x = 3', pos: 'n' }],
    caption: 'Same level 8, different unknown: x³ reaches it at 2, 2ˣ at 3' };
  const conceptIntroFigures = {
    compareTable: ciCompareTable,
    twoGraphs: renderFunctionPlotV4(fpCiTwoEquations),
  };

  const demoUnits = {
    matchBases: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMatchBases),
      caption: 'Why matching bases works',
      text: 'The section\'s 2&#739; = 8. Writing 8 as 2&#179; makes both sides powers of 2. The graph of y = 2&#739; only ever rises, so it meets the level y = 8 exactly once, at x = 3: no other exponent can give the same power of 2. That one-to-one behaviour is what licenses equating the exponents.',
    }),
  };

  const expEquationTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four ways in',
    preface: 'Exponential equations put the unknown in the exponent. The structure of the equation decides which method gets it out.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Try matching bases first',
    conclusion: 'Matching bases is the fastest when it works; logarithms always work and are the universal fallback.',
    root: { name: 'Solving exponential equations', sub: '4 methods' },
    children: [
      { id: 'match', name: 'Matching bases', items: [
        { label: 'When', text: 'bases equal or convertible' }, { label: 'Then', text: 'equate the exponents; fastest' } ] },
      { id: 'laws', name: 'Exponent laws', items: [
        { label: 'When', text: 'several terms with the same base' }, { label: 'Then', text: 'factor or combine' } ] },
      { id: 'logs', name: 'Logarithms', items: [
        { label: 'How', text: '$\\log(a^x) = x \\log a$' }, { label: 'Role', text: 'the universal fallback' } ] },
      { id: 'subst', name: 'Substitution', items: [
        { label: 'When', text: '$a^{2x}$ and $a^x$ together' }, { label: 'Then', text: '$t = a^x$ gives a quadratic' } ] },
    ],
  };

  // BeforeAfter (obj3): the section's third priority, rewriting both sides over a common base
  const commonBaseBeforeAfter = {
    header: {
      kicker: 'Exponential equations',
      title: 'Rewriting over a common base',
      lede: 'The equation looks like it has different bases, but both are powers of $2$.',
    },
    before: {
      form: 'Different bases',
      expr: '$8^x = 4^{x+3}$',
      meta: 'The exponents cannot be compared yet',
    },
    after: {
      form: 'Common base',
      expr: '$2^{3x} = 2^{2(x+3)}$',
      meta: 'Ready for base matching',
    },
    operation: {
      name: 'Rewrite the bases',
      desc: '$8 = 2^3$ and $4 = 2^2$, then the power of a power rule',
      detailsLabel: 'Bases to spot',
      detailsTitle: 'Powers worth recognizing',
      details: [
        '$2, 4, 8, 16, 32, 64$ are all powers of $2$.',
        '$3, 9, 27, 81$ are powers of $3$.',
        '$5, 25, 125$ are powers of $5$.',
      ],
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'Only how the bases are written: $8^x = (2^3)^x = 2^{3x}$ and $4^{x+3} = (2^2)^{x+3} = 2^{2(x+3)}$.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The value of each side, so the equation and its solutions are unchanged.' },
    ],
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'merging-the-coefficient-into-the-base', name: `Merging the coefficient into the base`, errorAt: 1,
        what: `A coefficient stands in front of the exponential, and it is multiplied into the base as if the two numbers formed one power. The exponent then acts on the product instead of on the base alone.`,
        wrong: [`$$5 \\cdot 3^x = 245$$`, `$$\\implies 15^x = 245$$`, `$$\\implies x = \\frac{\\log(245)}{\\log(15)} \\approx 2.03$$`],
        right: [`$$5 \\cdot 3^x = 245$$`, `The exponent belongs to $3$ only, so the coefficient is divided out first.`, `$$\\implies 3^x = 49$$`, `$$\\implies x = \\frac{\\log(49)}{\\log(3)} \\approx 3.54$$`],
        why: `The $5$ and the $3$ stand side by side, and $5 \\cdot 3 = 15$ looks like a natural simplification. But $5 \\cdot 3^x$ means $5 \\cdot (3^x)$, while $15^x = (5 \\cdot 3)^x = 5^x \\cdot 3^x$ is a different expression.`,
        check: `Compare the two forms at a simple value. At $x = 2$, $5 \\cdot 3^2 = 45$ but $15^2 = 225$. Substituting the wrong answer back also fails: $5 \\cdot 3^{2.03} \\approx 46.5$, far from $245$.` },
      { id: 'matching-exponents-of-different-bases', name: `Matching exponents of different bases`, errorAt: 2,
        what: `One side is rewritten as a power, but of a different base from the other side, and the exponents are equated anyway.`,
        wrong: [`$$4^x = 8$$`, `$$\\implies 4^x = 2^3$$`, `$$\\implies x = 3$$`],
        right: [`$$4^x = 8$$`, `$$\\implies 4^x = 2^3$$`, `Both sides must use the same base before the exponents are compared.`, `$$(2^2)^x = 2^3$$`, `$$\\implies 2^{2x} = 2^3$$`, `$$\\implies 2x = 3$$`, `$$\\implies x = \\frac{3}{2}$$`],
        why: `The rule $a^x = a^y \\implies x = y$ is remembered as "equal powers, equal exponents", and the condition that both powers share the base $a$ is dropped.`,
        check: `Substitute the answer. $4^3 = 64$, not $8$, while $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$.` },
      { id: 'adding-exponents-across-a-sum', name: `Adding exponents across a sum`, errorAt: 1,
        what: `Two exponential terms with the same base are added, and their exponents are added as if the terms were multiplied.`,
        wrong: [`$$2^{x+1} + 2^x = 12$$`, `$$\\implies 2^{2x+1} = 12$$`, `$$\\implies 2x + 1 = \\frac{\\log(12)}{\\log(2)} \\approx 3.585$$`, `$$\\implies x \\approx 1.29$$`],
        right: [`$$2^{x+1} + 2^x = 12$$`, `Split $2^{x+1} = 2 \\cdot 2^x$ and factor out $2^x$.`, `$$2 \\cdot 2^x + 2^x = 12$$`, `$$\\implies 3 \\cdot 2^x = 12$$`, `$$\\implies 2^x = 4$$`, `$$\\implies x = 2$$`],
        why: `The [product rule](!/algebra/powers/exponent-rules/) $a^m \\cdot a^n = a^{m+n}$ is used so often that it gets applied to sums too. A sum of powers has no rule of this kind.`,
        check: `Substitute. $x = 2$ gives $2^3 + 2^2 = 8 + 4 = 12$. The wrong value $x \\approx 1.29$ gives $2^{x+1} + 2^x \\approx 4.90 + 2.45 = 7.35$.` },
      { id: 'turning-a-quotient-of-logs-into-one-log', name: `Turning a quotient of logs into one log`, errorAt: 2,
        what: `After taking logarithms, the exponent is isolated as one logarithm divided by another, and that fraction is then collapsed into the logarithm of a fraction.`,
        wrong: [`$$2^x = 5$$`, `$$\\implies x = \\frac{\\log(5)}{\\log(2)}$$`, `$$= \\log\\left(\\frac{5}{2}\\right) \\approx 0.398 \\quad (\\text{base } 10)$$`],
        right: [`$$2^x = 5$$`, `$$\\implies x = \\frac{\\log(5)}{\\log(2)}$$`, `The fraction is evaluated as it stands.
$$\\approx \\frac{0.699}{0.301} \\approx 2.322$$`],
        why: `The [quotient rule](!/algebra/logarithms/rules) for logarithms looks similar, but it says $\\log(5) - \\log(2) = \\log\\left(\\frac{5}{2}\\right)$. It turns a difference of logs into one log; it says nothing about a quotient of logs.`,
        check: `Raise the base to the answer. $2^{0.398} \\approx 1.32$, not $5$, while $2^{2.322} \\approx 5.00$.` },
      { id: 'losing-the-negative-root', name: `Losing the negative root`, errorAt: 1,
        what: `The variable is in the base and the exponent is a fixed even power, here $-2$. Raising both sides to the reciprocal power returns only the positive value of $x$.`,
        wrong: [`$$x^{-2} = 9$$`, `$$\\implies x = 9^{-1/2} = \\frac{1}{3}$$`],
        right: [`$$x^{-2} = 9$$`, `Rewrite with the negative exponent definition and take both square roots.`, `$$\\implies \\frac{1}{x^2} = 9$$`, `$$\\implies x^2 = \\frac{1}{9}$$`, `$$\\implies x = \\pm\\frac{1}{3}$$`],
        why: `The reciprocal exponent undoes the power exactly only when the base is positive. An even power erases the sign of $x$, so $x$ and $-x$ give the same result, and $9^{-1/2}$ returns just the positive one.`,
        check: `Substitute the negative value. $\\left(-\\frac{1}{3}\\right)^{-2} = \\frac{1}{\\left(-\\frac{1}{3}\\right)^2} = \\frac{1}{1/9} = 9$, so $x = -\\frac{1}{3}$ is a solution too.` },
    ],
  };

  // Procedure rollout 2026-11-14: Matching bases, step by step (obj5).
  const matchingBasesSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$4^x = 8$',
      rows: [
        { step: 'Write both sides as powers of one base', stepSub: '$4 = 2^2$ and $8 = 2^3$', example: '$(2^2)^x = 2^3$' },
        { step: 'Simplify with the power of a power rule', example: '$2^{2x} = 2^3$' },
        { step: 'Set the exponents equal', example: '$2x = 3$' },
        { step: 'Solve for $x$', example: '$x = \\frac{3}{2}$' },
      ],
    },
  };

  // Procedure rollout 2026-11-14: The substitution method, step by step (obj8).
  const substitutionSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$4^x - 3 \\cdot 2^x + 2 = 0$',
      rows: [
        { step: 'Spot the doubled exponent and substitute', stepSub: '$4^x = (2^x)^2$, so let $t = 2^x$', example: '$t^2 - 3t + 2 = 0$' },
        { step: 'Solve the quadratic in $t$', example: '$(t - 1)(t - 2) = 0$: $t = 1$ or $t = 2$' },
        { step: 'Reject any value of $t$ that is not positive', example: 'both are positive' },
        { step: 'Substitute back and solve for $x$', example: '$2^x = 1$ gives $x = 0$; $2^x = 2$ gives $x = 1$' },
      ],
    },
  };

  const exponentLawSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$2^{x+1} + 2^x = 12$',
      rows: [
        { step: 'Write every term as a product with one exponential expression', stepSub: '$2^{x+1} = 2 \\cdot 2^x$ by the product rule', example: '$2 \\cdot 2^x + 2^x = 12$' },
        { step: 'Factor out the common piece', example: '$2^x(2 + 1) = 12$' },
        { step: 'Reduce to a single exponential term equal to a constant', example: '$2^x = 4$' },
        { step: 'Finish by matching bases', example: '$2^x = 2^2$, so $x = 2$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    exponentLawSteps,
    substitutionSteps,
    matchingBasesSteps,
    pitfallData,
    expEquationTree,
    commonBaseBeforeAfter,
    sectionsContent,
    introContent,
    obj4Table,
    obj7Table,
    obj8Table,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Exponential Equations: Solve for the Exponent | Learn Math Class",
      description: "Learn to solve exponential equations: matching bases, using exponent laws, substitution for quadratic forms, rational and negative exponent cases, and checking for extraneous solutions.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/exponential-equations",
      name: "Exponential Equations"
    },
  }
}
   }

// export default function ExponentialEquationsPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function ExponentialEquationsPage({ pageTheorems,  exponentLawSteps, substitutionSteps, matchingBasesSteps, pitfallData,expEquationTree, commonBaseBeforeAfter, seoData, sectionsContent, introContent, obj4Table, obj7Table, obj8Table, obj9Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Two equations look almost the same: x³ = 8 and 2ˣ = 8.`,
        content: [
          `Both use the numbers $2$, $3$ and $8$, and both ask for $x$. The only difference is where $x$ stands — in the base, or up in the exponent.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `Side by side they ask different questions and have different answers.`,
        content: [
          ciTable('compareTable'),
        ],
        visual: ciSvg('twoGraphs'),
      },
      {
        id: 'diagnosis',
        lead: `Where the unknown sits decides the question being asked — and which tools can answer it.`,
        content: [
          `What makes these equations distinct from polynomial equations is the position of the variable. In $x^3 = 8$, the variable is the base and the exponent is a fixed number — this is a polynomial equation, solved by taking a [root](!/algebra/powers/rational-exponents). In $2^x = 8$, the base is fixed and the exponent is the variable — this is an exponential equation, and roots alone will not solve it.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [exponential equation](!/algebra/definitions#exponential_equation) is an equation in which the variable appears in an exponent.`,
        formula: [
          `An exponential equation is any equation in which the variable appears in an exponent. The equation $2^x = 16$ is exponential — the unknown $x$ controls how many times the base is applied. The equation $3^{2x-1} = 27$ is exponential. The equation $5 \\cdot 4^x = 320$ is exponential.`,
        ],
        footer: `So $2^x = 8$ is an exponential equation; $x^3 = 8$ is a polynomial equation.`,
      },
      {
        id: 'kind',
        lead: `Exponential equations form a family of their own, with their own solving methods.`,
        content: [
          `The distinction matters because the techniques are entirely different. Polynomial equations are solved by [factoring](!/algebra/polynomials/factoring), applying the quadratic formula, or extracting roots. Exponential equations require rewriting expressions using the [laws of exponents](!/algebra/powers/exponent-rules/), matching bases, or — when those approaches fail — **logarithms**.`,
        ],
      },
      {
        id: 'caveat',
        lead: `When x stands in both places at once, neither family's methods apply cleanly.`,
        content: [
          `The shapes that the standard methods do handle are listed in [forms of exponential equations](!/algebra/powers/exponential-equations#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the forms of exponential equations, preparing them, the solving methods — matching bases, exponent laws, logarithms, substitution — rational and negative exponents, and checking solutions.`,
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
          <DiagramFrame
            key={'taxonomy-exponential-equation-forms'}
            id="exponential-equation-forms"
            title="Forms of Exponential Equations"
            source="/algebra/powers/exponential-equations"
            related={false}
          >
            <Taxonomy data={tx_exponentialForms} variant="facets" />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'obj3-diagram'}
            id="common-base-before-after"
            title="Rewriting 8ˣ = 4ˣ⁺³ over base 2"
            source="/algebra/powers/exponential-equations"
            before={"The third priority of this section on its own example. Compare what the two forms let you do with the exponents."}
            after={"With one base on both sides, the exponents can be set equal. That step is the [matching bases](!#5) method."}
          >
            <BeforeAfter
              data={commonBaseBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },

    // obj4: prose + methods-overview aggregation table
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-exponential-equations-solving-methods-overview-matrix'}
            id="exponential-equations-solving-methods-overview-matrix"
            title="Solving Methods Overview"
            source="/algebra/powers/exponential-equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj4-diagram'}
            id="exponential-equation-methods-tree"
            title="Methods for exponential equations"
            source="/algebra/powers/exponential-equations"
          >
            <TopDownTree data={expEquationTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-exponential-one-to-one'} id="exponential-one-to-one" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'obj5-procedure'}
            id="matching-bases-steps"
            title="Matching bases, step by step"
            source="/algebra/powers/exponential-equations"
            before={"The second example of this section, where the bases differ at first. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={matchingBasesSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-matchBases'} dangerouslySetInnerHTML={{ __html: demoUnits.matchBases }} />,
          `With base 1 every exponent gives 1, which is why the method needs a ≠ 1.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve an exponential equation by matching bases](!/algebra/methods/exponential-equations-same-base) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame key={'obj6-procedure'} id="exponent-laws-equation-steps" title="The strategy on one equation"
            source="/algebra/powers/exponential-equations" related={false}
            before={"The first example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={exponentLawSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },

    // obj7: prose + logarithm worked-examples aggregation table
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-exponential-equations-method-using-logarithms-matrix'}
            id="exponential-equations-method-using-logarithms-matrix"
            title="Method: Using Logarithms"
            source="/algebra/powers/exponential-equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve an exponential equation with logarithms](!/algebra/methods/exponential-equations-logarithms) →@`,
        ]
    },

    // obj8: prose + substitution worked-examples aggregation table (with extraneous-root rejection)
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-procedure'}
            id="substitution-method-steps"
            title="The substitution method, step by step"
            source="/algebra/powers/exponential-equations"
            before={"The first equation of this section, turned into a quadratic and back. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={substitutionSteps} variant="worked" />
          </DiagramFrame>,
          <DiagramFrame
            key={'feature-matrix-exponential-equations-method-substitution-quadratic-matrix'}
            id="exponential-equations-method-substitution-quadratic-matrix"
            title="Method: Substitution (Quadratic in Disguise)"
            source="/algebra/powers/exponential-equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:When one exponent is double another, the equation is a quadratic in $a^x$, and only its positive roots survive.]@`,
        ]
    },

    // obj9: prose + rational/negative-exponent worked-examples aggregation table
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-exponential-equations-equations-rational-negative-matrix'}
            id="exponential-equations-equations-rational-negative-matrix"
            title="Equations with Rational and Negative Exponents"
            source="/algebra/powers/exponential-equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@academic[punchline:When the variable is the base, the reciprocal exponent undoes the power, and an even power calls for both signs.]@`,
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

    // obj11: NEW capstone with summary table — form-to-method recipe card
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-exponential-equations-summary-forms-methods-matrix'}
            id="exponential-equations-summary-forms-methods-matrix"
            title="Summary of Forms and Methods"
            source="/algebra/powers/exponential-equations"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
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
            id="exponential-equation-pitfalls"
            title="Common pitfalls in exponential equations"
            source="/algebra/powers/exponential-equations"
            after={sectionsContent.obj12.after}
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
        title:`Exponential Equations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Exponential Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/powers/exponential-equations" />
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