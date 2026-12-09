import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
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
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import powersRootsLogsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-powers-roots-logarithms'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How radicals behave. The page contrasts even and odd index radicals, explains the principal root convention, the identities √(x²) = |x| and ∛(x³) = x, domain and range by index, sign behavior, and the connection to rational exponents.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" font-family="Georgia,serif" font-size="12" fill="#042C53" text-anchor="middle" font-style="italic">&#8730;(x&#178;) = |x|</text><text x="40" y="44" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">&#8731;(x&#179;) = x</text><text x="40" y="64" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">even vs odd index</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Domain and Range by Index"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function form","features":[{"id":"c1","name":"Domain","type":"text"},{"id":"c2","name":"Range","type":"text"}],"items":[{"id":"r1","name":"ⁿ√x (n even)","values":{"c1":"[0, ∞)","c2":"[0, ∞)"}},{"id":"r2","name":"ⁿ√x (n odd)","values":{"c1":"(−∞, ∞)","c2":"(−∞, ∞)"}},{"id":"r3","name":"√(x − 3)","values":{"c1":"[3, ∞)","c2":"[0, ∞)"}},{"id":"r4","name":"∛(x − 3)","values":{"c1":"(−∞, ∞)","c2":"(−∞, ∞)"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Even vs Odd at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Even index (n = 2, 4, 6, …)","type":"text"},{"id":"c2","name":"Odd index (n = 3, 5, 7, …)","type":"text"}],"items":[{"id":"r1","name":"Allowed radicand (real values)","values":{"c1":"a ≥ 0 only","c2":"any real a"}},{"id":"r2","name":"Sign of result","values":{"c1":"always ≥ 0 (principal root)","c2":"matches sign of a"}},{"id":"r3","name":"Domain of f(x) = ⁿ√x","values":{"c1":"[0, ∞)","c2":"(−∞, ∞)"}},{"id":"r4","name":"Range of f(x) = ⁿ√x","values":{"c1":"[0, ∞)","c2":"(−∞, ∞)"}},{"id":"r5","name":"Identity ⁿ√(xⁿ)","values":{"c1":"|x|","c2":"x"}},{"id":"r6","name":"Negative radicand result","values":{"c1":"not real — use [complex numbers](!/complex-numbers)","c2":"real, negative"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Sign Behavior Summary"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Case","features":[{"id":"c1","name":"Result of ⁿ√a","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"a > 0, any n","values":{"c1":"positive","c2":"√16 = 4, ∛27 = 3"}},{"id":"r2","name":"a = 0, any n","values":{"c1":"zero","c2":"√0 = 0, ∛0 = 0"}},{"id":"r3","name":"a < 0, n odd","values":{"c1":"negative (preserves sign)","c2":"∛(−27) = −3"}},{"id":"r4","name":"a < 0, n even","values":{"c1":"not a real number","c2":"√(−9) requires [complex numbers](!/complex-numbers)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Split or combine a root of a product", href: "/algebra/methods#radical-product-rule", desc: "A root of a product, or two roots with the same index multiplied: $\\sqrt{50}$, $\\sqrt{3}\\cdot\\sqrt{12}$, $\\sqrt[3]{16x^4}$.", level: "atomic" },
      { skill: "Split or combine a root of a quotient", href: "/algebra/methods#radical-quotient-rule", desc: "A root of a fraction, or two roots with the same index divided: $\\sqrt{\\frac{9}{16}}$, $\\frac{\\sqrt{50}}{\\sqrt{2}}$.", level: "atomic" },
      { skill: "Simplify a radical", href: "/algebra/methods/simplify-radicals", desc: "Factor out every perfect power from under the root, with numbers and with variables.", level: "composite" },
      { skill: "Add, subtract, multiply and divide radicals", href: "/algebra/methods/radical-operations", desc: "Simplify first, then combine like radicals; multiply and divide roots with the same index.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/roots/properties')
const keyWords = [
  "properties of radicals",
  "even index radicals",
  "odd index radicals",
  "principal root",
  "square root of x squared",
  "sqrt x^2 equals absolute value",
  "radical domain restrictions",
  "negative radicand",
  "cube root negative number",
  "radical sign behavior",
  "even and odd roots",
  "principal root convention",
  "radical properties",
  "nth root properties",
  "radical absolute value"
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

// obj6 — aggregation (reference): domain & range by function form
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Function form</th>
      <th style="${tableHeaders.aggregation}">Domain</th>
      <th style="${tableHeaders.aggregation}">Range</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><sup>n</sup>√x &nbsp; (n even)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><sup>n</sup>√x &nbsp; (n odd)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√(x − 3)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[3, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">∛(x − 3)</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
    </tr>
  </tbody>
</table>
`

// obj7 — aggregation (case table): sign behavior by radicand and index parity
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Case</th>
      <th style="${tableHeaders.aggregation}">Result of <sup>n</sup>√a</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 0, any n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">positive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√16 = 4, &nbsp; ∛27 = 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 0, any n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√0 = 0, &nbsp; ∛0 = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &lt; 0, n odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative (preserves sign)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛(−27) = −3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a &lt; 0, n even</td>
      <td style="padding: 12px 15px; color: #34495e;">not a real number</td>
      <td style="padding: 12px 15px; color: #34495e;">√(−9) requires <a href="/complex-numbers" style="${linkStyle}">complex numbers</a></td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary: capstone even-vs-odd at a glance
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Property</th>
      <th style="${tableHeaders.summary}">Even index (n = 2, 4, 6, …)</th>
      <th style="${tableHeaders.summary}">Odd index (n = 3, 5, 7, …)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Allowed radicand (real values)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ 0 only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any real a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign of result</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always ≥ 0 (principal root)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matches sign of a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain of f(x) = <sup>n</sup>√x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range of f(x) = <sup>n</sup>√x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity <sup>n</sup>√(x<sup>n</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Negative radicand result</td>
      <td style="padding: 12px 15px; color: #34495e;">not real — use <a href="/complex-numbers" style="${linkStyle}">complex numbers</a></td>
      <td style="padding: 12px 15px; color: #34495e;">real, negative</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   obj0: {
//   title: `Key Terms`,
//   content: `
// ## Radical Components
 
// - [Index](!/algebra/definitions#index) — determines whether the radical is even or odd, controlling domain and sign behavior
// - [Radicand](!/algebra/definitions#radicand) — the expression under the radical; must be non-negative for even indices
// - [Principal Root](!/algebra/definitions#principal_root) — the non-negative value returned by even-index radicals, ensuring the radical behaves as a function
 
// ## Related Concepts
 
// - [Radical Function](!/algebra/definitions#radical_function) — domain and range depend directly on index parity
// - [Rational Exponent](!/algebra/definitions#rational_exponent) — equivalent notation where domain restrictions carry over

// ## Formulas Used on This Page

// - [Even Root Identity](!/algebra/formulas#even_root_identity) — $\\sqrt[n]{a^n} = |a|$ ($n$ even)
// - [Odd Root Identity](!/algebra/formulas#odd_root_identity) — $\\sqrt[n]{a^n} = a$ ($n$ odd)
// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },

//   obj1: {
//     title: `Even Index Radicals`,
//     content: `Square roots, fourth roots, sixth roots — any radical with an even index — require non-negative radicands in the real number system.

// $$\\sqrt{16} = 4, \\quad \\sqrt[4]{81} = 3, \\quad \\sqrt[6]{64} = 2$$

// No real number, when raised to an even power, produces a negative result. Positive numbers raised to even powers give positives. Negative numbers raised to even powers also give positives. Zero raised to any positive power gives zero.

// Therefore $\\sqrt{-9}$ has no real value. No real number squares to $-9$.

// $$\\sqrt{-9} \\quad \\text{is not a real number}$$

// Even-index radicals also produce only non-negative outputs. The principal root convention guarantees this: $\\sqrt{25} = 5$, not $-5$. Both 5 and $-5$ square to 25, but the radical symbol returns only the non-negative root.

// This restriction affects the domain of [radical functions](!/algebra/roots/functions) with even index: only non-negative inputs are allowed. It also determines when [complex numbers](!/complex-numbers) become necessary.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Odd Index Radicals`,
//     content: `Cube roots, fifth roots, seventh roots — any radical with an odd index — accept all real numbers as radicands.

// $$\\sqrt[3]{27} = 3, \\quad \\sqrt[3]{-27} = -3, \\quad \\sqrt[5]{-32} = -2$$

// A negative number raised to an odd power remains negative. Therefore every negative number has a real odd root.

// $$(-3)^3 = -27 \\quad \\Longrightarrow \\quad \\sqrt[3]{-27} = -3$$

// Odd-index radicals preserve sign. Positive radicands yield positive roots. Negative radicands yield negative roots. Zero yields zero.

// There is no ambiguity requiring a principal root convention for odd indices. Every real number has exactly one real cube root, one real fifth root, and so on. The radical simply returns that unique value.

// This means [radical functions](!/algebra/roots/functions) with odd index have domain all real numbers. No restrictions, no need for [complex numbers](!/complex-numbers) to handle negative inputs.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Principal Root Convention`,
//     content: `For even-index radicals, multiple real numbers satisfy the defining equation. Both 4 and $-4$ are square roots of 16, since both square to 16.

// The principal root convention resolves this ambiguity: the radical symbol denotes the non-negative root.

// $$\\sqrt{16} = 4$$

// This is not a choice between equally valid answers. It is a definition that makes the radical symbol unambiguous. Without it, $\\sqrt{16}$ would have two values, and expressions like $\\sqrt{16} + 1$ would be meaningless — which value is intended?

// When both roots are needed, explicit notation indicates this:

// $$x^2 = 16 \\quad \\Longrightarrow \\quad x = \\pm\\sqrt{16} = \\pm 4$$

// The $\\pm$ symbol signals that both positive and negative roots apply. This notation appears frequently when [solving radical equations](!/algebra/roots/equations).

// Odd-index radicals need no such convention. Each real number has exactly one real odd root, so no ambiguity exists.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `The Identity for Even Roots`,
//     content: `A critical identity governs even-index radicals of powers:

//          $$\\sqrt{x^2} = |x|$$

// This is not $x$. It is the absolute value of $x$.

// When $x = 5$: $\\sqrt{5^2} = \\sqrt{25} = 5 = |5|$. Correct.

// When $x = -5$: $\\sqrt{(-5)^2} = \\sqrt{25} = 5 = |-5|$. Also correct.

// If the identity were $\\sqrt{x^2} = x$, then $\\sqrt{(-5)^2}$ would equal $-5$. But square roots are non-negative by the principal root convention. The result must be 5, not $-5$.

// The general form:

// $$\\sqrt[n]{x^n} = |x| \\quad \\text{when } n \\text{ is even}$$

// This absolute value appears when [simplifying radicals](!/algebra/roots/simplifying) with variables. Whenever an even root extracts a variable raised to an odd power, absolute value may be required.

// $$\\sqrt{x^6} = |x^3| = |x|^3$$

// When the resulting exponent is even, the absolute value is unnecessary since even powers are already non-negative:

// $$\\sqrt{x^4} = x^2 \\quad \\text{(no absolute value needed)}$$`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `The Identity for Odd Roots`,
//     content: `Odd-index radicals behave more simply:

// $$\\sqrt[n]{x^n} = x \\quad \\text{when } n \\text{ is odd}$$

// No absolute value appears. The odd root returns the original value, preserving sign.

// $$\\sqrt[3]{8} = 2, \\quad \\sqrt[3]{-8} = -2$$

// $$\\sqrt[3]{x^3} = x \\quad \\text{for all real } x$$

// This makes [simplifying radicals](!/algebra/roots/simplifying) with odd index more straightforward. Variables come out without absolute value concerns.

// $$\\sqrt[3]{x^9} = x^3$$

// $$\\sqrt[5]{y^{15}} = y^3$$

// The distinction between even and odd indices is essential when variables are involved. Assuming all variables are positive removes the absolute value issue for even indices — a common simplifying assumption stated explicitly in problems. Without that assumption, absolute values must be tracked.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Domain and Range by Index`,
//     content: `The index determines the domain and range of [radical functions](!/algebra/roots/functions).

// For even index $n$:

// $$f(x) = \\sqrt[n]{x}$$

// Domain: $[0, \\infty)$ — only non-negative inputs allowed.

// Range: $[0, \\infty)$ — only non-negative outputs produced.

// For odd index $n$:

// $$f(x) = \\sqrt[n]{x}$$

// Domain: $(-\\infty, \\infty)$ — all real numbers allowed.

// Range: $(-\\infty, \\infty)$ — all real numbers produced.

// When the radicand is an expression, solve for valid inputs:

// $$f(x) = \\sqrt{x - 3}$$

// The radicand $x - 3$ must be non-negative: $x - 3 \\geq 0$, so $x \\geq 3$.

// Domain: $[3, \\infty)$.

// $$g(x) = \\sqrt[3]{x - 3}$$

// No restriction on the radicand for odd index.

// Domain: $(-\\infty, \\infty)$.

// These domain considerations carry into [operations](!/algebra/roots/operations) and [equations](!/algebra/roots/equations) involving radicals.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Sign Behavior Summary`,
//     content: `The sign of a radical depends on the radicand and the index.

// When $a > 0$:

// $$\\sqrt[n]{a} > 0 \\quad \\text{for all } n$$

// Positive radicands always yield positive roots, regardless of index.

// When $a = 0$:

// $$\\sqrt[n]{0} = 0 \\quad \\text{for all } n$$

// Zero yields zero.

// When $a < 0$ and $n$ is odd:

// $$\\sqrt[n]{a} < 0$$

// Negative radicands yield negative roots for odd indices.

// When $a < 0$ and $n$ is even:

// $$\\sqrt[n]{a} \\quad \\text{is not a real number}$$

// No real even root of a negative number exists. This is where [complex numbers](!/complex-numbers) enter.

// Understanding sign behavior prevents errors in [simplifying](!/algebra/roots/simplifying) and [operations](!/algebra/roots/operations). It also explains why extraneous solutions arise when [solving radical equations](!/algebra/roots/equations) — squaring both sides can introduce negative values where only non-negative values are valid.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Connection to Rational Exponents`,
//     content: `Every property of radicals translates to [rational exponents](!/algebra/roots/rational-exponents).

// $$\\sqrt[n]{a} = a^{1/n}$$

// The domain restrictions are identical. For even $n$, the expression $a^{1/n}$ requires $a \\geq 0$. For odd $n$, any real $a$ is permitted.

// The absolute value identity becomes:

// $$(x^n)^{1/n} = |x| \\quad \\text{when } n \\text{ is even}$$

// $$(x^n)^{1/n} = x \\quad \\text{when } n \\text{ is odd}$$

// The [radical rules](!/algebra/roots/radical-rules) correspond directly to exponent laws:

// $$\\sqrt[n]{ab} = (ab)^{1/n} = a^{1/n} \\cdot b^{1/n} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$$

// Working in exponent notation often simplifies algebraic manipulation, especially when combining expressions with different indices. Converting to a common denominator in the exponents enables operations that would be awkward in radical form.

// The properties established here — domain restrictions, sign behavior, absolute value requirements — apply equally whether the expression is written with a radical or a fractional exponent.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Even vs Odd at a Glance`,
//     content: `The properties covered above all reduce to a single distinction: whether the index is even or odd. The table below collects every parity-driven property in one place — radicand restrictions, sign behavior, domain, range, the radical-of-a-power identity, and what happens when the radicand goes negative. It works as a study card and as a quick check when working through any expression involving radicals.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// Concept introduction (section 3, "Principal Root Convention") — template C,
// failure first. Running instance: √16, with 4 and −4 both squaring to 16.
// Old obj3 text is kept in sectionsContent.obj3, unused; its two formula
// boxes, pitfall aside, seven passages, the principal-root CaseSplit frame
// and the punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTwoTable = ciTableOpen(['expression', 'if √16 could be 4 or −4', 'number of values']) +
  ciRow(['√16 + 1', '5 or −3', '2'], { color: '#a4243b', cols: [2] }) +
  ciRow(['2·√16', '8 or −8', '2'], { shade: true, color: '#a4243b', cols: [2] }) +
  ciRow(['√16 − √16', '0, 8 or −8', '3'], { color: '#a4243b', cols: [2] }) +
  ciRow(['√16 · √16', '16 or −16', '2'], { shade: true, last: true, color: '#a4243b', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## Radical Components

- [Index](!/algebra/definitions#index) — determines whether the radical is even or odd, controlling domain and sign behavior
- [Radicand](!/algebra/definitions#radicand) — the expression under the radical; must be non-negative for even indices
- [Principal Root](!/algebra/definitions#principal_root) — the non-negative value returned by even-index radicals, ensuring the radical behaves as a function

## Related Concepts

- [Radical Function](!/algebra/definitions#radical_function) — domain and range depend directly on index parity
- [Rational Exponent](!/algebra/definitions#rational_exponent) — equivalent notation where domain restrictions carry over

## Formulas Used on This Page

- [Even Root Identity](!/algebra/formulas#even_root_identity) — $\\sqrt[n]{a^n} = |a|$ ($n$ even)
- [Odd Root Identity](!/algebra/formulas#odd_root_identity) — $\\sqrt[n]{a^n} = a$ ($n$ odd)
`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `Even Index Radicals`,
    content: `@academic[fact,id:even-index-nonnegative-radicand:Even-index radicals need nonnegative radicands
The index looks like a detail that should not change which numbers are allowed. A square, fourth power or sixth power of a real number is $\\geq 0$, so a negative radicand has no real even root.
---
builton: Radical | /algebra/definitions#radical
summary: Even index ⟹ radicand $\\geq 0$.]@

@academic[formula_callout:Even Index Radicals
$$\\sqrt{16} = 4, \\quad \\sqrt[4]{81} = 3, \\quad \\sqrt[6]{64} = 2$$]@

No real number, when raised to an even power, produces a negative result. Positive numbers raised to even powers give positives. Negative numbers raised to even powers also give positives. Zero raised to any positive power gives zero.

Therefore $\\sqrt{-9}$ has no real value. No real number squares to $-9$.

@academic[formula_callout:Even Index Radicals
$$\\sqrt{-9} \\quad \\text{is not a real number}$$]@

@academic[pitfall,aside:true,width:35%:Taking the root of a negative as negative
Writing $\\sqrt{-9} = -3$ fails the check: $(-3)^2 = 9$, not $-9$. No real number works, so $\\sqrt{-9}$ is not real; $-3$ is the value of $-\\sqrt{9}$, a different expression.
[Read more](!#pitfall-taking-the-root-of-a-negative-as-negative)]@

Even-index radicals also produce only non-negative outputs. The principal root convention guarantees this: $\\sqrt{25} = 5$, not $-5$. Both 5 and $-5$ square to 25, but the radical symbol returns only the non-negative root.

This restriction affects the domain of [radical functions](!/algebra/roots/functions) with even index: only non-negative inputs are allowed. It also determines when [complex numbers](!/complex-numbers) become necessary.`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Radical Notation`,
    lead: `The three parts of the radical, the bar that is secretly a parenthesis, and the sign that says two things at once.`,
    inherited: `The exponent spelling $a^{1/n}$ and the bridge between the notations — [rational exponents](!/algebra/powers/rational-exponents#notation).`,
    entries: [
      {
        id: 'radical-anatomy',
        tex: `$\\sqrt[n]{a}$`,
        read: `The n-th root of a; root a, for the square root`,
        means: `Three parts: the index $n$ in the crook, the radicand $a$ under the bar, and the hook joining them. The index $2$ is never written — a bare $\\sqrt{a}$ is the square root. The [LaTeX reference](!/latex) puts the index in brackets: @[\\sqrt[n]{a}]@, and the [mathematical keyboard](!/keyboard) inserts the sign with the radicand slot already waiting — square, cube and fourth roots each have their own key.`,
        cases: `Index parity is the whole story on this page — even in **Even Index Radicals** above, odd in **Odd Index Radicals** below; domain, sign, and convention all key off it.`,
        alsoWritten: `$a^{1/n}$ — the exponent spelling, bridged at [rational exponents](!/algebra/powers/rational-exponents#notation). Older British texts call an irrational root a “surd”.`,
        confusedWith: `A both-roots symbol. The glyph returns one number only — the non-negative one for even indices, per **Principal Root Convention** below; the other root needs the sign written explicitly.`,
      },
      {
        id: 'vinculum',
        tex: `$\\sqrt{9 + 16}$`,
        read: `The root of the whole quantity, nine plus sixteen`,
        means: `The overbar — the vinculum — is a grouping symbol: an invisible pair of parentheses. Everything beneath it is rooted as one block, so $\\sqrt{9+16} = \\sqrt{25} = 5$.`,
        cases: `In print the bar's reach is exact; in handwriting an under-extended bar silently shrinks the radicand — the sloppiest common source of radical errors.`,
        alsoWritten: `Descartes fused the hook with the vinculum in **La Géométrie** (1637); before that, radicals grouped with dots or not at all.`,
        confusedWith: `A distributable operation. $\\sqrt{9+16} = 5$ while $\\sqrt{9} + \\sqrt{16} = 7$ — the root does not distribute over sums, and the bar is precisely what marks the difference.`,
      },
      {
        id: 'plus-minus',
        tex: `$\\pm$ · $\\mp$`,
        read: `Plus or minus; minus or plus`,
        means: `Two statements on one line: $x = \\pm 4$ unpacks to $x = 4$ or $x = -4$ — unpack before computing. It appears the moment an even root meets an equation, as in **Principal Root Convention** below. The [mathematical keyboard](!/keyboard) carries both marks.`,
        cases: `$\\mp$ tracks the opposite choice inside the same formula — $\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B$: top sign goes with top sign. The mark's most famous job is the quadratic formula on [quadratic equations](!/algebra/equations/quadratic).`,
        alsoWritten: `The solution-set form $x \\in \\{-4, 4\\}$, when the compression is unwanted.`,
        confusedWith: `Measurement uncertainty. In the sciences $5.0 \\pm 0.1$ names an interval, not two values — same glyph, unrelated job.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/roots`,
    parentLabel: `Roots`,
  },

  obj2: {
    title: `Odd Index Radicals`,
    content: ``,
  contentAfterRule1: `

@academic[formula_callout:Odd Index Radicals
$$\\sqrt[3]{27} = 3, \\quad \\sqrt[3]{-27} = -3, \\quad \\sqrt[5]{-32} = -2$$]@

A negative number raised to an odd power remains negative. Therefore every negative number has a real odd root.

@academic[formula_callout:Odd Index Radicals
$$(-3)^3 = -27 \\quad \\Longrightarrow \\quad \\sqrt[3]{-27} = -3$$]@

@academic[pitfall,aside:true,width:35%:Rejecting odd roots of negatives
Calling $\\sqrt[3]{-64}$ undefined applies the even-index rule to an odd index. Since $(-4)^3 = -64$, the root is real: $\\sqrt[3]{-64} = -4$.
[Read more](!#pitfall-rejecting-odd-roots-of-negatives)]@

Odd-index radicals preserve sign. Positive radicands yield positive roots. Negative radicands yield negative roots. Zero yields zero.

There is no ambiguity requiring a principal root convention for odd indices. Every real number has exactly one real cube root, one real fifth root, and so on. The radical simply returns that unique value.

This means [radical functions](!/algebra/roots/functions) with odd index have domain all real numbers. No restrictions, no need for [complex numbers](!/complex-numbers) to handle negative inputs.


The word real appears twice in the statement that every real number has exactly one real cube root, and the second one carries weight. The graph of $y = x^3$ lives in the real plane, so it can show only the real solutions of an equation such as $x^3 = -8$. Whether other, non-real solutions exist is a question the graph cannot answer. The odd-index radical is defined to return the solution on the real line, which makes $\\sqrt[3]{-8}$ a single negative real number.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Principal Root Convention`,
    content: `For even-index radicals, multiple real numbers satisfy the defining equation. Both 4 and $-4$ are square roots of 16, since both square to 16.

The principal root convention resolves this ambiguity: the radical symbol denotes the non-negative root.

@academic[formula_callout:Principal Root Convention
$$\\sqrt{16} = 4$$]@

This is not a choice between equally valid answers. It is a definition that makes the radical symbol unambiguous. Without it, $\\sqrt{16}$ would have two values, and expressions like $\\sqrt{16} + 1$ would be meaningless — which value is intended?

When both roots are needed, explicit notation indicates this:

@academic[formula_callout:Principal Root Convention
$$x^2 = 16 \\quad \\Longrightarrow \\quad x = \\pm\\sqrt{16} = \\pm 4$$]@

@academic[pitfall,aside:true,width:35%:Giving the radical two values
Writing $\\sqrt{16} = \\pm 4$ mixes the radical with the solutions of $x^2 = 16$. The symbol has one value, $\\sqrt{16} = 4$; the sign $\\pm$ stands in front of it: $x = \\pm\\sqrt{16}$.
[Read more](!#pitfall-giving-the-radical-two-values)]@

The $\\pm$ symbol signals that both positive and negative roots apply. This notation appears frequently when [solving radical equations](!/algebra/roots/equations).

Odd-index radicals need no such convention. Each real number has exactly one real odd root, so no ambiguity exists.

The [root calculator](!/calculators/root-calculator) returns the principal root, following this convention.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `The Identity for Even Roots`,
    content: `A critical identity governs even-index radicals of powers:

@academic[formula_callout:The Identity for Even Roots
         $$\\sqrt{x^2} = |x|$$]@

This is not $x$. It is the absolute value of $x$.

When $x = 5$: $\\sqrt{5^2} = \\sqrt{25} = 5 = |5|$. Correct.

When $x = -5$: $\\sqrt{(-5)^2} = \\sqrt{25} = 5 = |-5|$. Also correct.

If the identity were $\\sqrt{x^2} = x$, then $\\sqrt{(-5)^2}$ would equal $-5$. But square roots are non-negative by the principal root convention. The result must be 5, not $-5$.

The general form:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This absolute value appears when [simplifying radicals](!/algebra/roots/simplifying) with variables. Whenever an even root extracts a variable raised to an odd power, absolute value may be required.

@academic[formula_callout:The Identity for Even Roots
$$\\sqrt{x^6} = |x^3| = |x|^3$$]@

When the resulting exponent is even, the absolute value is unnecessary since even powers are already non-negative:

@academic[formula_callout:The Identity for Even Roots
$$\\sqrt{x^4} = x^2 \\quad \\text{(no absolute value needed)}$$]@


The identity also runs backwards: wherever an absolute value appears, it can be rewritten as the root of a square. The distance between two numbers $a$ and $b$ on the number line is $|a - b|$, and in this form it becomes $\\sqrt{(a - b)^2}$. The radical takes care of the sign by itself, so the same expression is correct whichever of $a$ and $b$ is larger.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `The Identity for Odd Roots`,
    content: `Odd-index radicals behave more simply:


@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

No absolute value appears. The odd root returns the original value, preserving sign.

@academic[formula_callout:The Identity for Odd Roots
$$\\sqrt[3]{8} = 2, \\quad \\sqrt[3]{-8} = -2$$]@

@academic[formula_callout:The Identity for Odd Roots
$$\\sqrt[3]{x^3} = x \\quad \\text{for all real } x$$]@

This makes [simplifying radicals](!/algebra/roots/simplifying) with odd index more straightforward. Variables come out without absolute value concerns.

@academic[formula_callout:The Identity for Odd Roots
$$\\sqrt[3]{x^9} = x^3$$]@

@academic[formula_callout:The Identity for Odd Roots
$$\\sqrt[5]{y^{15}} = y^3$$]@

@academic[pitfall,aside:true,width:35%:Adding absolute values to odd roots
Writing $\\sqrt[3]{x^3} = |x|$ carries the even-root rule over to an odd index. At $x = -2$ it gives $2$, but $\\sqrt[3]{(-2)^3} = \\sqrt[3]{-8} = -2$. For odd $n$, $\\sqrt[n]{x^n} = x$.
[Read more](!#pitfall-adding-absolute-values-to-odd-roots)]@

The distinction between even and odd indices is essential when variables are involved. Assuming all variables are positive removes the absolute value issue for even indices — a common simplifying assumption stated explicitly in problems. Without that assumption, absolute values must be tracked.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Domain and Range by Index`,
    content: `The index determines the domain and range of [radical functions](!/algebra/roots/functions).

For even index $n$:

@academic[formula_callout:Domain and Range by Index
$$f(x) = \\sqrt[n]{x}$$]@

Domain: $[0, \\infty)$ — only non-negative inputs allowed.

Range: $[0, \\infty)$ — only non-negative outputs produced.

For odd index $n$:

@academic[formula_callout:Domain and Range by Index
$$f(x) = \\sqrt[n]{x}$$]@

Domain: $(-\\infty, \\infty)$ — all real numbers allowed.

Range: $(-\\infty, \\infty)$ — all real numbers produced.

When the radicand is an expression, solve for valid inputs:

@academic[formula_callout:Domain and Range by Index
$$f(x) = \\sqrt{x - 3}$$]@

The radicand $x - 3$ must be non-negative: $x - 3 \\geq 0$, so $x \\geq 3$.

Domain: $[3, \\infty)$.

@academic[formula_callout:Domain and Range by Index
$$g(x) = \\sqrt[3]{x - 3}$$]@

No restriction on the radicand for odd index.

Domain: $(-\\infty, \\infty)$.

@academic[pitfall,aside:true,width:35%:Leaving out the endpoint
Solving $x - 3 > 0$ instead of $x - 3 \\geq 0$ drops $x = 3$, where $f(3) = \\sqrt{0} = 0$ is defined. The domain is $[3, \\infty)$, endpoint included.
[Read more](!#pitfall-leaving-out-the-endpoint)]@

These domain considerations carry into [operations](!/algebra/roots/operations) and [equations](!/algebra/roots/equations) involving radicals.

In each case the work starts with the index. An even index turns the radicand into an inequality to solve, while an odd index sets no condition at all, so the domain is every real number.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Sign Behavior Summary`,
    content: `The sign of a radical depends on the radicand and the index.

When $a > 0$:

@academic[formula_callout:Sign Behavior Summary
$$\\sqrt[n]{a} > 0 \\quad \\text{for all } n$$]@

Positive radicands always yield positive roots, regardless of index.

When $a = 0$:

@academic[formula_callout:Sign Behavior Summary
$$\\sqrt[n]{0} = 0 \\quad \\text{for all } n$$]@

Zero yields zero.

When $a < 0$ and $n$ is odd:

@academic[formula_callout:Sign Behavior Summary
$$\\sqrt[n]{a} < 0$$]@

Negative radicands yield negative roots for odd indices.

When $a < 0$ and $n$ is even:

@academic[formula_callout:Sign Behavior Summary
$$\\sqrt[n]{a} \\quad \\text{is not a real number}$$]@

No real even root of a negative number exists. This is where [complex numbers](!/complex-numbers) enter.

Understanding sign behavior prevents errors in [simplifying](!/algebra/roots/simplifying) and [operations](!/algebra/roots/operations). It also explains why extraneous solutions arise when [solving radical equations](!/algebra/roots/equations) — squaring both sides can introduce negative values where only non-negative values are valid.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Connection to Rational Exponents`,
    content: `Every property of radicals translates to [rational exponents](!/algebra/roots/rational-exponents).

@academic[formula_callout:Radical to Exponent Conversion
$$\\sqrt[n]{a} = a^{1/n}$$
/algebra/formulas#radical_to_exponent_conversion]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[fact,id:rational-exponent-same-domain-as-radical:Rational exponents and radicals have the same domain
Exponent notation looks more general than radical notation. $a^{1/n}$ is defined as $\\sqrt[n]{a}$, so it is defined for exactly the same $a$: all reals for odd $n$, $a \\geq 0$ for even $n$.
---
builton: Rational exponent | /algebra/definitions#rational_exponent
summary: $a^{1/n}$ and $\\sqrt[n]{a}$: same domain.]@

The absolute value identity becomes:

@academic[formula_callout:Connection to Rational Exponents
$$(x^n)^{1/n} = |x| \\quad \\text{when } n \\text{ is even}$$]@

@academic[formula_callout:Connection to Rational Exponents
$$(x^n)^{1/n} = x \\quad \\text{when } n \\text{ is odd}$$]@

The [radical rules](!/algebra/roots/radical-rules) correspond directly to exponent laws:

@academic[formula_callout:Connection to Rational Exponents
$$\\sqrt[n]{ab} = (ab)^{1/n} = a^{1/n} \\cdot b^{1/n} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$$]@

Working in exponent notation often simplifies algebraic manipulation, especially when combining expressions with different indices. Converting to a common denominator in the exponents enables operations that would be awkward in radical form.

The properties established here — domain restrictions, sign behavior, absolute value requirements — apply equally whether the expression is written with a radical or a fractional exponent.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Even vs Odd at a Glance`,
    content: `The properties covered above all reduce to a single distinction: whether the index is even or odd. The table below collects every parity-driven property in one place — radicand restrictions, sign behavior, domain, range, the radical-of-a-power identity, and what happens when the radicand goes negative. It works as a study card and as a quick check when working through any expression involving radicals.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Common Pitfalls`,
    content: `Six mistakes account for most wrong answers about even and odd roots. Five are marked where they happen in the sections above; dropping the absolute value is the one the section on the identity for even roots already warns about. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Every slip above comes down to the index. An even root needs a radicand of at least $0$, zero included, and returns a single non-negative value, so $\\sqrt{x^6} = |x|^3$. An odd root accepts any real number and keeps its sign, so it needs no bars. Checking the index first settles most of them, and substituting a negative value or the boundary point settles the rest.`,
    link: '',
  },

}


const introContent = {
  id: "intro",
  title: "Even and Odd",
  content: `The index of a radical determines its behavior. Even-index radicals accept only non-negative radicands and produce only non-negative outputs. Odd-index radicals accept any real number and preserve sign.

This distinction shapes everything — which inputs are valid, which outputs are possible, whether absolute values appear when simplifying, and how radical functions behave. Every property on this page traces back to whether the index is even or odd.`
}



// FAQ pass 2026-10-31: kept the four existing questions. Added why √16 is
// only 4 (pitfall under "Principal Root Convention"), the three cube roots of
// -8 (fact box under "Odd Index Radicals"), the word surd (one line in the
// radical-sign card under "Radical Notation") and a zero radicand (pitfall
// under "Domain and Range by Index"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "Why does $\\sqrt{x^2} = |x|$ while $\\sqrt[3]{x^3} = x$?",
    answer: "Index parity decides it. An even root must return a non-negative value under the principal root convention, so $\\sqrt{(-5)^2} = 5$ rather than $-5$, and the bars are what force that. An odd root carries no such restriction and keeps the sign, so $\\sqrt[3]{(-2)^3} = -2$. In general $\\sqrt[n]{a^n} = |a|$ for even $n$ and $a$ for odd $n$.",
    sectionId: "4"
  },
  obj2: {
    question: "When does an even root need absolute value bars?",
    answer: "Only when the exponent you extract comes out odd. $\\sqrt{x^6} = |x^3| = |x|^3$ needs them, because $x^3$ is negative whenever $x$ is. But $\\sqrt{x^4} = x^2$ needs none, since an even power is already non-negative and the bars would change nothing. Check the parity of the exponent you are left with, not the one you started with.",
    sectionId: "4"
  },
  obj3: {
    question: "Why doesn't a square root show its index?",
    answer: "Because $2$ is the default and is left off by convention, so a bare $\\sqrt{a}$ means the square root. Every other index is written in the crook: $\\sqrt[3]{a}$, $\\sqrt[4]{a}$. In [LaTeX](!/latex) the index goes in square brackets before the radicand, and the [mathematical keyboard](!/keyboard) gives square, cube and fourth roots their own keys.",
    sectionId: "notation"
  },
  obj4: {
    question: "Does $\\pm$ mean the same thing in science as in algebra?",
    answer: "No. In algebra $x = \\pm 4$ is two statements compressed onto one line, unpacking to $x = 4$ or $x = -4$, and you unpack before computing. In the sciences $5.0 \\pm 0.1$ names an interval of uncertainty, a range rather than two values. Same glyph, unrelated job. Its partner $\\mp$ tracks the opposite choice inside one formula.",
    sectionId: "notation"
  },
  obj5: {
    question: "If $16$ has two square roots, why is $\\sqrt{16}$ only $4$?",
    answer: "Because the radical sign names one number, the principal root, which is the non-negative one. Both $4$ and $-4$ square to $16$, but if $\\sqrt{16}$ could be either, an expression like $\\sqrt{16} + 1$ would have two values, $5$ and $-3$. The other root is written $-\\sqrt{16}$, and both together $\\pm\\sqrt{16}$, which is how $x^2 = 16$ gives $x = \\pm 4$.",
    sectionId: "3"
  },
  obj6: {
    question: "Does $-8$ have only one cube root?",
    answer: "Only one real cube root, $-2$. Over the complex numbers it has three: $1 + i\\sqrt{3}$ and $1 - i\\sqrt{3}$ also cube to $-8$, and every nonzero number has exactly three cube roots. The graph of $y = x^3$ can show only the real one, and the odd-index radical is defined to return it, which is why $\\sqrt[3]{-8}$ is the single number $-2$.",
    sectionId: "2"
  },
  obj7: {
    question: "What is a surd?",
    answer: "An irrational root, in the name used by older British texts: $\\sqrt{2}$ and $\\sqrt[3]{5}$ are surds, while $\\sqrt{9}$ is not, since it equals $3$. The word labels the same object as the radical sign $\\sqrt[n]{a}$, which can also be written as the power $a^{1/n}$, so everything on this page about radicals applies to surds unchanged.",
    sectionId: "notation"
  },
  obj8: {
    question: "Can the number under a square root be zero?",
    answer: "Yes. $\\sqrt{0} = 0$, so a radicand of zero is allowed, and the domain of an even root is found with $\\geq$, not $>$. For $f(x) = \\sqrt{x - 3}$, solving $x - 3 \\geq 0$ gives the domain $[3, \\infty)$, endpoint included, since $f(3) = \\sqrt{0} = 0$. The strict sign belongs to a denominator or a logarithm, where zero is excluded.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Properties of Roots",
    "description": "Learn radical properties: even vs odd index behavior, principal root convention, domain restrictions, √(x²) = |x| identity, sign behavior, and connection to rational exponents.",
    "url": "https://www.learnmathclass.com/algebra/roots/properties",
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
      "name": "Radical Properties"
    },
    "teaches": [
      "Even index radical restrictions",
      "Odd index radical behavior",
      "Principal root convention",
      "The identity √(x²) = |x|",
      "Odd root identity ∛(x³) = x",
      "Domain and range by index",
      "Sign behavior of radicals",
      "Connection to rational exponents",
      "Even-vs-odd index property reference at a glance"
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
        "name": "Properties of Roots",
        "item": "https://www.learnmathclass.com/algebra/roots/properties"
      }
    ]
  }
}

  const fpEvenPowers = { kind: 'pieces', svgTitle: 'x^2 and x^4 are never negative, so no real x gives -9', xRange: [-4, 4], yRange: [-12, 18], yStep: 3,
    pieces: [
      { fn: () => -9, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-4, 4]], label: { text: 'y = −9: never reached', x: 1.6, y: -9, pos: 's' } },
      { fn: (x) => x * x, from: -4, to: 4, ends: [null, null], color: 'f', label: { text: 'y = x²', x: 2.8, y: 7.84, pos: 'se' } },
      { fn: (x) => x ** 4, from: -2.05, to: 2.05, ends: [null, null], color: 'g', label: { text: 'y = x⁴', x: -1.9, y: 13, pos: 'w' } },
    ],
    notes: [{ x: -3.9, y: -4, text: 'even powers are never below 0', pos: 'e', color: 'r' }],
    caption: 'No real number squares to −9, so √(−9) is not a real number' };
  const fpOddPower = { kind: 'pieces', svgTitle: 'x^3 takes every real value exactly once: -27 only at x = -3', xRange: [-4, 4], yRange: [-36, 36], yStep: 9,
    pieces: [
      { fn: () => -27, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-4, 4]], label: { text: 'y = −27', x: 2.6, y: -27, pos: 'n' } },
      { fn: () => 27, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-4, 4]], label: { text: 'y = 27', x: -2.6, y: 27, pos: 'n' } },
      { fn: (x) => x ** 3, from: -3.3, to: 3.3, ends: [null, null], color: 'f', label: { text: 'y = x³', x: 2.2, y: 10.648, pos: 'se' } },
    ],
    points: [{ x: -3, y: -27, label: '∛(−27) = −3', pos: 'se' }, { x: 3, y: 27, label: '∛27 = 3', pos: 'nw' }],
    notes: [{ x: -3.9, y: 15, text: 'one crossing per level: one real cube root', pos: 'e', color: 'r' }],
    caption: 'Each level meets y = x³ once, so every real number has one cube root' };
  const fpAbsIdentity = { kind: 'pieces', svgTitle: 'The graph of sqrt(x^2) is the V of |x|, not the line y = x', xRange: [-5, 5], yRange: [-5, 6],
    pieces: [
      { fn: (x) => x, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-5, 0]], label: { text: 'y = x would give −5 here', x: -4.6, y: -4.6, pos: 'e' } },
      { fn: (x) => Math.sqrt(x * x), from: -5, to: 5, ends: [null, null], color: 'f', label: { text: 'y = √(x²) = |x|', x: 2.6, y: 2.6, pos: 'se' } },
    ],
    points: [{ x: -5, y: 5, label: '√((−5)²) = 5', pos: 'ne' }, { x: 5, y: 5, label: '√(5²) = 5', pos: 'nw' }],
    notes: [{ x: -4.8, y: -1.2, text: 'for x < 0, √(x²) = −x', pos: 'e', color: 'r' }],
    caption: '√(x²) = |x|: the root of a square is never negative' };
  const conceptIntroFigures = {
    twoTable: ciTwoTable,
  };

  const demoUnits = {
    evenPowers: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEvenPowers),
      caption: 'Why even roots refuse negatives',
      text: 'The graphs of x&#178; and x&#8308; touch 0 at the origin and stay at or above it everywhere else. A square root of &#8722;9 would be a number whose square is &#8722;9, a point where one of these curves meets the dashed level &#8722;9, and there is none. The same holds for every even power, so every even-index root of a negative number fails to be real.',
    }),
    oddPower: demoUnitFrame({
      svg: renderFunctionPlotV4(fpOddPower),
      caption: 'Every level, one cube root',
      text: 'The curve y = x&#179; rises through every height, from far below the axis to far above it. The dashed level &#8722;27 meets it exactly once, at x = &#8722;3, and the level 27 exactly once, at x = 3. One crossing for every level is why every real number, negative ones included, has exactly one real cube root.',
    }),
    absIdentity: demoUnitFrame({
      svg: renderFunctionPlotV4(fpAbsIdentity),
      caption: 'The graph of &#8730;(x&#178;)',
      text: 'Plotting &#8730;(x&#178;) gives a V, not a line. On the right it agrees with y = x. On the left, squaring removes the sign and the root returns the positive value: x = &#8722;5 gives &#8730;25 = 5, not &#8722;5. The dashed line shows where y = x would have gone. The V is the graph of |x|, which is the identity &#8730;(x&#178;) = |x|.',
    }),
  };

  const principalRootCases = {
    prefaceTitle: 'Why a convention is needed',
    preface: 'For even-index radicals, more than one real number satisfies the defining equation: both $4$ and $-4$ square to $16$. Odd-index radicals never have this problem.',
    conclusionTitle: 'When both roots are needed',
    conclusion: 'Write them explicitly: $x^2 = 16 \\Rightarrow x = \\pm\\sqrt{16} = \\pm 4$.',
    parent: {
      kicker: 'Principal root',
      formula: '$\\sqrt[n]{a}$',
      splitBy: 'whether the index $n$ is even or odd',
    },
    cases: [
      {
        id: 'even', condition: 'even index',
        count: { n: '2', label: 'real roots' },
        headline: 'Convention needed',
        desc: 'the radical symbol denotes the non-negative root',
        example: '$\\sqrt{16} = 4$, not $-4$',
      },
      {
        id: 'odd', condition: 'odd index',
        count: { n: '1', label: 'real root' },
        headline: 'No convention needed',
        desc: 'each real number has exactly one real odd root, so no ambiguity exists',
      },
    ],
  };

  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-root-of-a-negative-as-negative', name: `Taking the root of a negative as negative`, errorAt: 1,
        what: `A square root of a negative number is evaluated by taking the root of the number and keeping the minus sign, as if the sign could pass through the radical.`,
        wrong: [`$$\\sqrt{-9}$$`, `$$= -\\sqrt{9} = -3$$`],
        right: [`$$\\sqrt{-9}$$`, `A square root of $-9$ would be a number whose square is $-9$. Every real number squares to a value of at least $0$, so $\\sqrt{-9}$ is not a real number. The expression $-\\sqrt{9} = -3$ is a different one: there the minus sign stands outside the radical.`],
        why: `For odd roots the sign does pass through, $\\sqrt[3]{-27} = -\\sqrt[3]{27} = -3$, and the same move is carried over to even roots.`,
        check: `Square the answer. $(-3)^2 = 9$, not $-9$.` },
      { id: 'rejecting-odd-roots-of-negatives', name: `Rejecting odd roots of negatives`, errorAt: 0,
        what: `The rule that even roots of negative numbers are not real is applied to every root, so a cube root or a fifth root of a negative number is called undefined.`,
        wrong: [`$$\\sqrt[3]{-64} \\quad \\text{is not a real number}$$`],
        right: [`The index $3$ is odd, and a negative number cubed stays negative.`, `$$(-4)^3 = -64$$`, `$$\\implies \\sqrt[3]{-64} = -4$$`],
        why: `Square roots are met first and most often, and the rule "no roots of negative numbers" is remembered without the word even.`,
        check: `Look at the index before the radicand. If it is odd, look for the number whose cube (or fifth power) is the radicand; $(-4)^3 = -64$ confirms the answer.` },
      { id: 'giving-the-radical-two-values', name: `Giving the radical two values`, errorAt: 0,
        what: `The two solutions of $x^2 = 16$ are carried over to the radical itself, so $\\sqrt{16}$ is written as $\\pm 4$.`,
        wrong: [`$$\\sqrt{16} = \\pm 4$$`, `$$\\implies \\sqrt{16} + 1 = 5 \\text{ or } -3$$`],
        right: [`The radical symbol denotes the non-negative root only.`, `$$\\sqrt{16} = 4, \\qquad \\sqrt{16} + 1 = 5$$`, `Both roots appear only when an equation asks for them, and then the sign is written in front of the radical: $x^2 = 16 \\implies x = \\pm\\sqrt{16} = \\pm 4$.`],
        why: `"a square root of 16" (a number whose square is 16) and "the value of $\\sqrt{16}$" sound almost the same, and the first has two answers.`,
        check: `The radical is a single number, so any expression built from it has a single value. If $\\sqrt{16} + 1$ seems to have two values, the $\\pm$ is in the wrong place.` },
      { id: 'dropping-the-absolute-value', name: `Dropping the absolute value`, errorAt: 1,
        what: `An even root of an even power is simplified by cancelling the root against the power, and the absolute value bars are left off. The section on the identity for even roots warns about this for $\\sqrt{x^2}$; the same slip appears with higher powers.`,
        wrong: [`$$\\sqrt{x^6}$$`, `$$= x^3$$`],
        right: [`$$\\sqrt{x^6}$$`, `The even root returns a non-negative value, and $x^3$ is negative whenever $x$ is.
$$= |x^3| = |x|^3$$`],
        why: `The cancellation looks like the exponent rule $\\left(x^6\\right)^{1/2} = x^{6/2} = x^3$, and the sign condition is not visible in that step.`,
        check: `Substitute a negative value. At $x = -1$, $\\sqrt{(-1)^6} = \\sqrt{1} = 1$, but $(-1)^3 = -1$.` },
      { id: 'adding-absolute-values-to-odd-roots', name: `Adding absolute values to odd roots`, errorAt: 1,
        what: `After $\\sqrt{x^2} = |x|$ has been learned, the absolute value is added to every radical of a power, odd roots included.`,
        wrong: [`$$\\sqrt[3]{x^3}$$`, `$$= |x|$$`],
        right: [`$$\\sqrt[3]{x^3}$$`, `An odd root keeps the sign of its radicand, so no bars are needed.
$$= x \\quad \\text{for all real } x$$`],
        why: `The absolute value rule is remembered as "a root of a power needs bars", without the condition that the index is even.`,
        check: `Substitute a negative value. At $x = -2$, $\\sqrt[3]{(-2)^3} = \\sqrt[3]{-8} = -2$, while $|-2| = 2$.` },
      { id: 'leaving-out-the-endpoint', name: `Leaving out the endpoint`, errorAt: 0,
        what: `The domain of an even root is found by solving an inequality for the radicand, and the strict sign $>$ is used instead of $\\geq$.`,
        wrong: [`$$f(x) = \\sqrt{x - 3}: \\quad x - 3 > 0 \\implies x > 3$$`],
        right: [`The radicand may be zero, since $\\sqrt{0} = 0$.`, `$$x - 3 \\geq 0 \\implies x \\geq 3, \\quad \\text{domain } [3, \\infty)$$`],
        why: `The condition is confused with the one for a denominator or a logarithm, where zero is excluded.`,
        check: `Substitute the boundary value. $f(3) = \\sqrt{3 - 3} = \\sqrt{0} = 0$, a real number, so $x = 3$ belongs to the domain.` },
    ],
  };

return {
  props: {
    pageTheorems,
    pitfallData,
    principalRootCases,
    sectionsContent,
    introContent,
    obj6Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Properties of Radicals: Even & Odd Index, Principal Root | Learn Math Class",
      description: "Learn radical properties: even vs odd index behavior, principal root convention, domain restrictions, √(x²) = |x| identity, sign behavior, and connection to rational exponents.",
      keywords: keyWords.join(", "),
      url: "/algebra/roots/properties",
      name: "Properties of Roots"
    },
  }
}
   }

// export default function PropertiesPage({seoData,sectionsContent , introContent}) {
const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function PropertiesPage({ pageTheorems,  pitfallData,principalRootCases, seoData, sectionsContent, introContent, obj6Table, obj7Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `16 has two square roots, 4 and −4, because both square to 16.`,
        content: [
          `For even-index radicals, multiple real numbers satisfy the defining equation. Both 4 and $-4$ are square roots of 16, since both square to 16.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `If the symbol √16 stood for both, even simple expressions would stop having one value.`,
        content: [
          ciTable('twoTable'),
          `In the last row, $\\sqrt{16} \\cdot \\sqrt{16}$ could even come out as $-16$ — a "square" that is negative.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `The trouble is a symbol with two values: in a formula, every symbol has to name exactly one number.`,
        content: [
          `$3 + 5$ is $8$ and nothing else. For $\\sqrt{\\phantom{x}}$ to be used inside formulas the same way, one of the two roots has to be chosen once and for all — and the natural choice is the non-negative one.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [principal root](!/algebra/definitions#principal_root) of a non-negative number is its non-negative root, and the radical sign always means this one: $\\sqrt{16} = 4$.`,
        formula: [
          `The principal root convention resolves this ambiguity: the radical symbol denotes the non-negative root.`,
          `@academic[formula_callout:Principal Root Convention
$$\\sqrt{16} = 4$$]@`,
          `This is not a choice between equally valid answers. It is a definition that makes the radical symbol unambiguous. Without it, $\\sqrt{16}$ would have two values, and expressions like $\\sqrt{16} + 1$ would be meaningless — which value is intended?`,
        ],
        footer: `So $\\sqrt{16} + 1 = 5$, $2\\sqrt{16} = 8$ and $\\sqrt{16} \\cdot \\sqrt{16} = 16$, each with one value.`,
      },
      {
        id: 'kind',
        lead: `The other root is not lost: it is written −√16, and both together are ±√16.`,
        content: [
          `When both roots are needed, explicit notation indicates this:`,
          `@academic[formula_callout:Principal Root Convention
$$x^2 = 16 \\quad \\Longrightarrow \\quad x = \\pm\\sqrt{16} = \\pm 4$$]@`,
          `The $\\pm$ symbol signals that both positive and negative roots apply. This notation appears frequently when [solving radical equations](!/algebra/roots/equations).`,
          `Odd-index radicals need no such convention. Each real number has exactly one real odd root, so no ambiguity exists.`,
          <DiagramFrame
            key={'obj3-diagram'}
            id="principal-root-index-cases"
            title="The principal root: even or odd index"
            source="/algebra/roots/properties"
          >
            <CaseSplit data={principalRootCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
          `@academic[punchline:The radical sign names one number, the non-negative root; the other root has to be asked for with $\\pm$.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `√16 has one value, but the equation x² = 16 has two solutions — the two are easy to mix up.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Giving the radical two values
Writing $\\sqrt{16} = \\pm 4$ mixes the radical with the solutions of $x^2 = 16$. The symbol has one value, $\\sqrt{16} = 4$; the sign $\\pm$ stands in front of it: $x = \\pm\\sqrt{16}$.
[Read more](!#pitfall-giving-the-radical-two-values)]@`,
          `The [root calculator](!/calculators/root-calculator) returns the principal root, following this convention.`,
          `What the convention does to $\\sqrt{x^2}$ when $x$ is negative is the subject of [the identity for even roots](!/algebra/roots/properties#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the identities for even and odd roots, domain and range by index, sign behaviour, and the connection to rational exponents.`,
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
          <div key={'unit-evenPowers'} dangerouslySetInnerHTML={{ __html: demoUnits.evenPowers }} />,
          `x⁴ hugs the axis more tightly near 0 but has the same floor: nothing below 0.`,
          `@academic[punchline:Every even power is at least $0$, so an even root of a negative number is never a real number.]@`,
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
            sheet={powersRootsLogsNotationSheet}
            current={'/algebra/roots/properties'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-odd-root-unique'} id="odd-root-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <div key={'unit-oddPower'} dangerouslySetInnerHTML={{ __html: demoUnits.oddPower }} />,
          `Compare section 1: a parabola never meets a level below 0, a cubic meets every level once.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <ConceptIntro key={'obj3-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-root-of-power-identity'} id="root-of-power-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <div key={'unit-absIdentity'} dangerouslySetInnerHTML={{ __html: demoUnits.absIdentity }} />,
          `For ∛(x³) there is no fold: the graph is the whole line y = x.`,
          `@academic[punchline:An even root of an even power returns the size of the number, not the number itself: $\\sqrt{x^2} = |x|$.]@`,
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
          <DiagramFrame
            key={'feature-matrix-properties-domain-range-index-matrix'}
            id="properties-domain-range-index-matrix"
            title="Domain and Range by Index"
            source="/algebra/roots/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-properties-sign-behavior-summary-matrix'}
            id="properties-sign-behavior-summary-matrix"
            title="Sign Behavior Summary"
            source="/algebra/roots/properties"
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
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-properties-even-vs-odd-at-matrix'}
            id="properties-even-vs-odd-at-matrix"
            title="Even vs Odd at a Glance"
            source="/algebra/roots/properties"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="root-properties-pitfalls"
            title="Common pitfalls with even and odd roots"
            source="/algebra/roots/properties"
            after={sectionsContent.obj10.after}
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
        title:`Properties of Roots FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Roots</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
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