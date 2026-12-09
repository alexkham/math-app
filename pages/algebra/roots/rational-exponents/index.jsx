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
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Fractional exponents as another way to write roots. The page covers unit fraction exponents, general and negative rational exponents, converting between radical and exponent form, domain restrictions, the laws of exponents with rationals, and when each form is easier to use.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" font-family="Georgia,serif" font-size="12" fill="#042C53" text-anchor="middle" font-style="italic">a&#185;&#8260;&#8319; = &#8319;&#8730;a</text><text x="40" y="46" font-family="Georgia,serif" font-size="9" fill="#854F0B" text-anchor="middle" font-style="italic">a&#7504;&#8260;&#8319; = (&#8319;&#8730;a)&#7504;</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">two ways to write roots</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("When to Use Which Form"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Task","features":[{"id":"c1","name":"Preferred form","type":"text"},{"id":"c2","name":"Reason","type":"text"}],"items":[{"id":"r1","name":"Numerical evaluation","values":{"c1":"Radical","c2":"direct, intuitive: √16 reads as &ldquo;the square root of 16&rdquo;"}},{"id":"r2","name":"Expressing final answers","values":{"c1":"Radical","c2":"conventional notation in most contexts; the index is visually prominent"}},{"id":"r3","name":"Algebraic manipulation","values":{"c1":"Exponent","c2":"standard fraction arithmetic on the exponents"}},{"id":"r4","name":"Combining different indices","values":{"c1":"Exponent","c2":"a common denominator unifies them in one step"}},{"id":"r5","name":"[Solving radical equations](!/algebra/roots/equations)","values":{"c1":"Exponent","c2":"the same exponent laws apply; isolating the base is mechanical"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Converting Between Forms"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Radical form","features":[{"id":"c1","name":"Exponent form","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"ⁿ√a","values":{"c1":"a$^{1/n}$","c2":"√x = x$^{1/2}$"}},{"id":"r2","name":"ⁿ√(aᵐ)","values":{"c1":"a$^{m/n}$","c2":"∛(y²) = y$^{2/3}$"}},{"id":"r3","name":"(ⁿ√a)ᵐ","values":{"c1":"a$^{m/n}$","c2":"(∛8)² = 8$^{2/3}$ = 4"}},{"id":"r4","name":"1 ⁄ ⁿ√a","values":{"c1":"a$^{-1/n}$","c2":"1 ⁄ √x = x$^{-1/2}$"}},{"id":"r5","name":"1 ⁄ ⁿ√(aᵐ)","values":{"c1":"a$^{-m/n}$","c2":"1 ⁄ ∛(a²) = a$^{-2/3}$"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Convert between rational exponents and roots", href: "/algebra/methods#rational-exponents", desc: "A fraction in the exponent, or a root that would be easier as a power: $8^{2/3}$, $\\sqrt[5]{x^2}$, $x^{1/2}$.", level: "atomic" },
      { skill: "Simplify expressions with exponents", href: "/algebra/methods/simplify-exponent-expressions", desc: "Combine several exponent rules into one clean answer with positive exponents.", level: "composite" },
      { skill: "Simplify a radical", href: "/algebra/methods/simplify-radicals", desc: "Factor out every perfect power from under the root, with numbers and with variables.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/roots/rational-exponents')
const keyWords = [
  "rational exponents",
  "fractional exponents",
  "a^(1/n) meaning",
  "a^(m/n) definition",
  "convert radical to exponent",
  "exponent form radical",
  "negative rational exponents",
  "fractional powers",
  "exponent rules fractions",
  "simplify rational exponents",
  "radicals as exponents",
  "x^(1/2) equals sqrt x",
  "rational exponent examples",
  "laws of exponents fractions",
  "exponent to radical form"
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

// obj4 — aggregation (mapping): radical ↔ rational-exponent conversion patterns
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Radical form</th>
      <th style="${tableHeaders.aggregation}">Exponent form</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><sup>n</sup>√a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x = x<sup>1/2</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><sup>n</sup>√(a<sup>m</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>m/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛(y²) = y<sup>2/3</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(<sup>n</sup>√a)<sup>m</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>m/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(∛8)² = 8<sup>2/3</sup> = 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 ⁄ <sup>n</sup>√a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ √x = x<sup>−1/2</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 ⁄ <sup>n</sup>√(a<sup>m</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>−m/n</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ ∛(a²) = a<sup>−2/3</sup></td>
    </tr>
  </tbody>
</table>
`

// obj9 — comparison (decision matrix): when to use radical vs exponent form
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Task</th>
      <th style="${tableHeaders.comparison} text-align: center;">Preferred form</th>
      <th style="${tableHeaders.comparison}">Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Numerical evaluation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">Radical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct, intuitive: √16 reads as &ldquo;the square root of 16&rdquo;</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Expressing final answers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">Radical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conventional notation in most contexts; the index is visually prominent</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic manipulation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">Exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard fraction arithmetic on the exponents</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Combining different indices</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">Exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a common denominator unifies them in one step</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/roots/equations" style="${linkStyle}">Solving radical equations</a></td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">Exponent</td>
      <td style="padding: 12px 15px; color: #34495e;">the same exponent laws apply; isolating the base is mechanical</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary: capstone reference of rational-exponent forms
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Pattern</th>
      <th style="${tableHeaders.summary}">Radical equivalent</th>
      <th style="${tableHeaders.summary}">Restriction (real values)</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unit fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><sup>n</sup>√a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ 0 if n even; any real a if n odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>1/3</sup> = 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General m ⁄ n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>m/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><sup>n</sup>√(a<sup>m</sup>) = (<sup>n</sup>√a)<sup>m</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ 0 if n even; any real a if n odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>2/3</sup> = 4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative unit fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ <sup>n</sup>√a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unit-fraction rules apply, plus a ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>−1/3</sup> = 1 ⁄ 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Negative m ⁄ n</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>−m/n</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ <sup>n</sup>√(a<sup>m</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">general m ⁄ n rules apply, plus a ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">8<sup>−2/3</sup> = 1 ⁄ 4</td>
    </tr>
  </tbody>
</table>
`

// ---------- SECTIONS (original prose preserved verbatim; obj10 added) ----------

// const sectionsContent = {
//  obj0: {
//   title: `Key Terms`,
//   content: `
// ## Core Concept
 
// - [Rational Exponent](!/algebra/definitions#rational_exponent) — a fractional power where $a^{m/n} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$
 
// ## Radical Equivalents
 
// - [Root](!/algebra/definitions#root) — $a^{1/n} = \\sqrt[n]{a}$; the denominator of the exponent becomes the index
// - [Radical](!/algebra/definitions#radical) — the notation that rational exponents replace or complement
// - [Index](!/algebra/definitions#index) — becomes the denominator in exponent form
// - [Power Rule (Radicals)](!/algebra/definitions#power_rule_(radicals)) — the bridge identity $\\sqrt[n]{a^m} = a^{m/n}$

// ## Formulas Used on This Page

// - [Radical–Exponent Conversion](!/algebra/formulas#radical_to_exponent_conversion) — $\\sqrt[n]{a} = a^{1/n}$
// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },
 

//   obj1: {
//     title: `Unit Fraction Exponents`,
//     content: `A unit fraction exponent denotes a root.

// $$a^{1/n} = \\sqrt[n]{a}$$

// The denominator becomes the index. The base remains the radicand.

// $$25^{1/2} = \\sqrt{25} = 5$$

// $$8^{1/3} = \\sqrt[3]{8} = 2$$

// $$81^{1/4} = \\sqrt[4]{81} = 3$$

// This definition is forced by the laws of exponents. If exponent laws hold, then:

// $$(a^{1/2})^2 = a^{(1/2) \\cdot 2} = a^1 = a$$

// The only number whose square is $a$ is $\\sqrt{a}$. Therefore $a^{1/2} = \\sqrt{a}$.

// The same reasoning applies for any index: $(a^{1/n})^n = a$, so $a^{1/n}$ must be $\\sqrt[n]{a}$.

// This connection to the [powers](!/algebra/powers) section shows that rational exponents are not new operations but extensions of integer exponents.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `General Rational Exponents`,
//     content: `When the numerator is not 1, both root and power apply.

// $$a^{m/n} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$$

// Either interpretation gives the same result. The root can be taken first, or the power can be applied first.

// $$8^{2/3} = \\sqrt[3]{8^2} = \\sqrt[3]{64} = 4$$

// $$8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$$

// Taking the root first often produces smaller numbers, making mental calculation easier.

// $$27^{4/3} = (\\sqrt[3]{27})^4 = 3^4 = 81$$

// Computing $27^4 = 531441$ first and then taking $\\sqrt[3]{531441}$ reaches the same answer but with harder arithmetic.

// The [radical rules](!/algebra/roots/radical-rules) translate directly: the power rule states $\\sqrt[n]{a^m} = a^{m/n}$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Negative Rational Exponents`,
//     content: `A negative exponent indicates a reciprocal. Combined with a fractional exponent:

// $$a^{-m/n} = \\frac{1}{a^{m/n}}$$

// $$8^{-2/3} = \\frac{1}{8^{2/3}} = \\frac{1}{4}$$

// $$16^{-3/4} = \\frac{1}{16^{3/4}} = \\frac{1}{(\\sqrt[4]{16})^3} = \\frac{1}{2^3} = \\frac{1}{8}$$

// Alternatively, the reciprocal can be taken first:

// $$8^{-2/3} = \\left(\\frac{1}{8}\\right)^{2/3} = \\frac{1}{8^{2/3}} = \\frac{1}{4}$$

// Negative rational exponents combine the rules for negative exponents from [powers](!/algebra/powers) with rational exponent definitions. The base must still satisfy domain restrictions — nonzero for negative exponents, non-negative for even roots.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Converting Between Forms`,
//     content: `Any radical converts to exponent form:

// $$\\sqrt[n]{a^m} = a^{m/n}$$

// $$\\sqrt{x} = x^{1/2}$$

// $$\\sqrt[3]{y^2} = y^{2/3}$$

// $$\\sqrt[5]{z^4} = z^{4/5}$$

// Any rational exponent converts to radical form:

// $$a^{m/n} = \\sqrt[n]{a^m}$$

// $$x^{3/4} = \\sqrt[4]{x^3}$$

// $$y^{-2/5} = \\frac{1}{\\sqrt[5]{y^2}}$$

// Expressions in denominators convert similarly:

// $$\\frac{1}{\\sqrt{x}} = \\frac{1}{x^{1/2}} = x^{-1/2}$$

// $$\\frac{1}{\\sqrt[3]{a^2}} = a^{-2/3}$$

// This flexibility allows choosing the form best suited to the task. Exponent form for algebraic manipulation; radical form for numerical evaluation or clarity.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Domain Restrictions`,
//     content: `Rational exponents inherit the domain restrictions of radicals.

// When the denominator of the exponent is even, the base must be non-negative.

// $$(-4)^{1/2} \\quad \\text{is not real}$$

// No real number squares to $-4$. The expression requires complex numbers.

// When the denominator is odd, any real base is permitted.

// $$(-8)^{1/3} = -2$$

// Negative bases have real odd roots.

// The [properties of radicals](!/algebra/roots/properties) page details these restrictions. They apply equally whether the expression is written as $\\sqrt[n]{a}$ or $a^{1/n}$.

// When exponents are negative, the additional restriction $a \\neq 0$ applies — division by zero is undefined.

// These domain considerations matter when [simplifying](!/algebra/roots/simplifying) and when defining [radical functions](!/algebra/roots/functions).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Laws of Exponents with Rationals`,
//     content: `All exponent laws extend to rational exponents.

// Product rule — same base, add exponents:

// $$a^{m/n} \\cdot a^{p/q} = a^{m/n + p/q}$$

// $$x^{1/2} \\cdot x^{1/3} = x^{3/6 + 2/6} = x^{5/6}$$

// Quotient rule — same base, subtract exponents:

// $$\\frac{a^{m/n}}{a^{p/q}} = a^{m/n - p/q}$$

// $$\\frac{y^{3/4}}{y^{1/2}} = y^{3/4 - 2/4} = y^{1/4}$$

// Power of a power — multiply exponents:

// $$(a^{m/n})^{p/q} = a^{(m/n)(p/q)} = a^{mp/(nq)}$$

// $$(x^{2/3})^{3/4} = x^{6/12} = x^{1/2}$$

// These are the same laws from [powers](!/algebra/powers), now with fractional arithmetic. Finding common denominators is often necessary when adding or subtracting exponents.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Simplifying with Rational Exponents`,
//     content: `Exponent form often simplifies manipulation that would be awkward with radicals.

// $$\\sqrt{x} \\cdot \\sqrt[3]{x} = x^{1/2} \\cdot x^{1/3} = x^{5/6}$$

// In radical form, this requires converting to a common index. In exponent form, it requires only adding fractions.

// $$\\frac{\\sqrt[4]{a^3}}{\\sqrt{a}} = \\frac{a^{3/4}}{a^{1/2}} = a^{3/4 - 2/4} = a^{1/4} = \\sqrt[4]{a}$$

// Factoring with rational exponents:

// $$x^{1/2} + x^{3/2} = x^{1/2}(1 + x)$$

// The smallest exponent factors out, just as with integer exponents.

// Reducing exponents to lowest terms simplifies radicals:

// $$x^{4/6} = x^{2/3}$$

// This corresponds to reducing the index from 6 to 3, a technique from [simplifying radicals](!/algebra/roots/simplifying).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Combining Radicals via Exponents`,
//     content: `When radicals have different indices, direct combination is impossible. Converting to exponents provides a path.

// $$\\sqrt{2} \\cdot \\sqrt[3]{4}$$

// Convert:

// $$= 2^{1/2} \\cdot 4^{1/3} = 2^{1/2} \\cdot (2^2)^{1/3} = 2^{1/2} \\cdot 2^{2/3}$$

// Add exponents:

// $$= 2^{3/6 + 4/6} = 2^{7/6}$$

// Convert back if desired:

// $$= \\sqrt[6]{2^7} = \\sqrt[6]{128}$$

// Division works similarly:

// $$\\frac{\\sqrt[3]{x}}{\\sqrt[4]{x}} = \\frac{x^{1/3}}{x^{1/4}} = x^{4/12 - 3/12} = x^{1/12} = \\sqrt[12]{x}$$

// The exponent approach handles [operations](!/algebra/roots/operations) that radical notation makes cumbersome.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `When to Use Which Form`,
//     content: `Radical form is often clearer for:

// Numerical evaluation — $\\sqrt{16} = 4$ is more intuitive than $16^{1/2} = 4$.

// Expressing final answers — many contexts prefer $\\sqrt{5}$ over $5^{1/2}$.

// Identifying the root being taken — the index is visually prominent.

// Exponent form is often better for:

// Algebraic manipulation — adding, subtracting, and multiplying exponents follows standard fraction rules.

// Combining expressions with different indices — a common denominator unifies them.

// Applying exponent laws — the rules are the same as for integer exponents.

// Solving [radical equations](!/algebra/roots/equations) — some equations simplify faster in exponent form.

// Fluency in both notations and the ability to convert freely between them is the goal. The [radical rules](!/algebra/roots/radical-rules) and exponent laws are two languages for the same mathematics.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Summary of Rational Exponent Forms`,
//     content: `The forms introduced in the sections above collect into a single reference card. Each row gives a form, its general pattern, the radical equivalent, the restriction on the base for the expression to be real-valued, and a numerical example — useful for quick translation in either direction and for reviewing the territory at a glance.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// Concept introduction (section 1, "Unit Fraction Exponents") — template E,
// widening. Running instance: 25^(1/2) = 5, with 4^x at half steps as the
// check. Old obj1 text is kept in sectionsContent.obj1, unused; its six
// formula boxes, formulas link, pitfall aside and six passages are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciHalfTable = ciTableOpen(['exponent x', '0', '1/2', '1', '3/2', '2']) +
  ciRow(['4 to the power x', '1', '2', '4', '8', '16'], { color: '#2563EB', cols: [2, 4] }) +
  ciRow(['step from the previous value', '', '× 2', '× 2', '× 2', '× 2'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## Core Concept

- [Rational Exponent](!/algebra/definitions#rational_exponent) — a fractional power where $a^{m/n} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$

## Radical Equivalents

- [Root](!/algebra/definitions#root) — $a^{1/n} = \\sqrt[n]{a}$; the denominator of the exponent becomes the index
- [Radical](!/algebra/definitions#radical) — the notation that rational exponents replace or complement
- [Index](!/algebra/definitions#index) — becomes the denominator in exponent form
- [Power Rule (Radicals)](!/algebra/definitions#power_rule_(radicals)) — the bridge identity $\\sqrt[n]{a^m} = a^{m/n}$

## Formulas Used on This Page

- [Radical–Exponent Conversion](!/algebra/formulas#radical_to_exponent_conversion) — $\\sqrt[n]{a} = a^{1/n}$
`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `Unit Fraction Exponents`,
    content: `A unit fraction exponent denotes a root.

@academic[formula_callout:Radical–Exponent Conversion
$$\\sqrt[n]{a} = a^{1/n}$$
/algebra/formulas#radical_to_exponent_conversion]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The denominator becomes the index. The base remains the radicand.

@academic[formula_callout:Unit Fraction Exponents
$$25^{1/2} = \\sqrt{25} = 5$$]@

@academic[formula_callout:Unit Fraction Exponents
$$8^{1/3} = \\sqrt[3]{8} = 2$$]@

@academic[formula_callout:Unit Fraction Exponents
$$81^{1/4} = \\sqrt[4]{81} = 3$$]@

This definition is forced by the laws of exponents. If exponent laws hold, then:

@academic[formula_callout:Unit Fraction Exponents
$$(a^{1/2})^2 = a^{(1/2) \\cdot 2} = a^1 = a$$]@

@academic[pitfall,aside:true,width:35%:Multiplying the base by the exponent
Reading $8^{1/3}$ as $8 \\cdot \\frac{1}{3} = \\frac{8}{3}$ treats the exponent as a factor. A denominator in the exponent means a root: $8^{1/3} = \\sqrt[3]{8} = 2$.
[Read more](!#pitfall-multiplying-the-base-by-the-exponent)]@

The only non-negative number whose square is $a$ is $\\sqrt{a}$. Therefore $a^{1/2} = \\sqrt{a}$.

The same reasoning applies for any index: $(a^{1/n})^n = a$, so $a^{1/n}$ must be $\\sqrt[n]{a}$.

This connection to the [powers](!/algebra/powers) section shows that rational exponents are not new operations but extensions of integer exponents.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `General Rational Exponents`,
    content: `When the numerator is not 1, both root and power apply.`,
  contentAfterRule1: `
For $a \\geq 0$, either interpretation gives the same result. The root can be taken first, or the power can be applied first.

@academic[formula_callout:General Rational Exponents
$$8^{2/3} = \\sqrt[3]{8^2} = \\sqrt[3]{64} = 4$$]@

@academic[formula_callout:General Rational Exponents
$$8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$$]@

Taking the root first often produces smaller numbers, making mental calculation easier.

@academic[formula_callout:General Rational Exponents
$$27^{4/3} = (\\sqrt[3]{27})^4 = 3^4 = 81$$]@

@academic[pitfall,aside:true,width:35%:Swapping the index and the power
Reading $8^{2/3}$ as $\\sqrt{8^3} = \\sqrt{512} \\approx 22.6$ makes the numerator the index. The denominator is the index: $8^{2/3} = \\sqrt[3]{8^2} = 4$.
[Read more](!#pitfall-swapping-the-index-and-the-power)]@

Computing $27^4 = 531441$ first and then taking $\\sqrt[3]{531441}$ reaches the same answer but with harder arithmetic.

The [radical rules](!/algebra/roots/radical-rules) translate directly: the power rule states $\\sqrt[n]{a^m} = a^{m/n}$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Negative Rational Exponents`,
    content: `A negative exponent indicates a reciprocal. Combined with a fractional exponent:

@academic[formula_callout:Negative Rational Exponents
$$a^{-m/n} = \\frac{1}{a^{m/n}}$$]@

@academic[formula_callout:Negative Rational Exponents
$$8^{-2/3} = \\frac{1}{8^{2/3}} = \\frac{1}{4}$$]@

@academic[formula_callout:Negative Rational Exponents
$$16^{-3/4} = \\frac{1}{16^{3/4}} = \\frac{1}{(\\sqrt[4]{16})^3} = \\frac{1}{2^3} = \\frac{1}{8}$$]@

Alternatively, the reciprocal can be taken first:

@academic[formula_callout:Negative Rational Exponents
$$8^{-2/3} = \\left(\\frac{1}{8}\\right)^{2/3} = \\frac{1}{8^{2/3}} = \\frac{1}{4}$$]@

@academic[pitfall,aside:true,width:35%:Making the result negative
Reading $8^{-2/3}$ as $-8^{2/3} = -4$ treats the minus sign as a sign of the value. A negative exponent means a reciprocal: $8^{-2/3} = \\frac{1}{4}$, which is positive.
[Read more](!#pitfall-making-the-result-negative)]@

Negative rational exponents combine the rules for negative exponents from [powers](!/algebra/powers) with rational exponent definitions. The base must still satisfy domain restrictions — nonzero for negative exponents, non-negative for even roots.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Converting Between Forms`,
    content: `Any radical converts to exponent form:

@academic[formula_callout:Power Rule (Radicals)
$$\\sqrt[n]{a^m} = a^{m/n}$$
/algebra/formulas#power_rule_radicals]@

@academic[formula_callout:Converting Between Forms
$$\\sqrt{x} = x^{1/2}$$]@

@academic[formula_callout:Converting Between Forms
$$\\sqrt[3]{y^2} = y^{2/3}$$]@

@academic[formula_callout:Converting Between Forms
$$\\sqrt[5]{z^4} = z^{4/5}$$]@

Any rational exponent converts to radical form:

@academic[formula_callout:Converting Between Forms
$$a^{m/n} = \\sqrt[n]{a^m}$$]@

@academic[formula_callout:Converting Between Forms
$$x^{3/4} = \\sqrt[4]{x^3}$$]@

@academic[formula_callout:Converting Between Forms
$$y^{-2/5} = \\frac{1}{\\sqrt[5]{y^2}}$$]@

Expressions in denominators convert similarly:

@academic[formula_callout:Converting Between Forms
$$\\frac{1}{\\sqrt{x}} = \\frac{1}{x^{1/2}} = x^{-1/2}$$]@

@academic[formula_callout:Converting Between Forms
$$\\frac{1}{\\sqrt[3]{a^2}} = a^{-2/3}$$]@


The same conversions describe the international paper sizes. The largest sheet, A0, has an area of $1$ square meter, and its long side is $\\sqrt{2} = 2^{1/2}$ times its short side. Cutting a sheet in half across its long side gives the next size, A1, then A2, A3 and A4. Each cut halves the area, while the ratio of the long side to the short side stays $\\sqrt{2}$.

This flexibility allows choosing the form best suited to the task. Exponent form for algebraic manipulation; radical form for numerical evaluation or clarity.

To evaluate a root numerically in either form, use the [root calculator](!/calculators/root-calculator).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Domain Restrictions`,
    content: `@academic[fact,id:rational-exponent-domain-roots:Rational exponents inherit radical domains
Fractional exponents look like they work for any base. $a^{m/n}$ means $\\sqrt[n]{a^m}$ (lowest terms), so an even $n$ needs a nonnegative radicand, exactly as for the radical.
---
builton: Rational exponent | /algebra/definitions#rational_exponent
summary: Even denominator ⟹ base $\\geq 0$.]@

@academic[formula_callout:Domain Restrictions
$$(-4)^{1/2} \\quad \\text{is not real}$$]@

No real number squares to $-4$. The expression requires complex numbers.

When the denominator is odd, any real base is permitted.

@academic[formula_callout:Domain Restrictions
$$(-8)^{1/3} = -2$$]@

Negative bases have real odd roots.

The [properties of radicals](!/algebra/roots/properties) page details these restrictions. They apply equally whether the expression is written as $\\sqrt[n]{a}$ or $a^{1/n}$.

When exponents are negative, the additional restriction $a \\neq 0$ applies — division by zero is undefined.

These domain considerations matter when [simplifying](!/algebra/roots/simplifying) and when defining [radical functions](!/algebra/roots/functions).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Laws of Exponents with Rationals`,
    content: ``,
  contentAfterRule2: `

Product rule — same base, add exponents:

@academic[formula_callout:Laws of Exponents with Rationals
$$a^{m/n} \\cdot a^{p/q} = a^{m/n + p/q}$$]@

@academic[formula_callout:Laws of Exponents with Rationals
$$x^{1/2} \\cdot x^{1/3} = x^{3/6 + 2/6} = x^{5/6}$$]@

Quotient rule — same base, subtract exponents:

@academic[formula_callout:Laws of Exponents with Rationals
$$\\frac{a^{m/n}}{a^{p/q}} = a^{m/n - p/q}$$]@

@academic[formula_callout:Laws of Exponents with Rationals
$$\\frac{y^{3/4}}{y^{1/2}} = y^{3/4 - 2/4} = y^{1/4}$$]@

Power of a power — multiply exponents:

@academic[formula_callout:Laws of Exponents with Rationals
$$(a^{m/n})^{p/q} = a^{(m/n)(p/q)} = a^{mp/(nq)}$$]@

@academic[formula_callout:Laws of Exponents with Rationals
$$(x^{2/3})^{3/4} = x^{6/12} = x^{1/2}$$]@

@academic[pitfall,aside:true,width:35%:Adding numerators and denominators
Adding the exponents as $\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$ turns $x^{1/2} \\cdot x^{1/3}$ into $x^{2/5}$. The sum is $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$, so the product is $x^{5/6}$.
[Read more](!#pitfall-adding-numerators-and-denominators)]@

These are the same laws from [powers](!/algebra/powers), now with fractional arithmetic. Finding common denominators is often necessary when adding or subtracting exponents.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Simplifying with Rational Exponents`,
    content: `Exponent form often simplifies manipulation that would be awkward with radicals.

@academic[formula_callout:Simplifying with Rational Exponents
$$\\sqrt{x} \\cdot \\sqrt[3]{x} = x^{1/2} \\cdot x^{1/3} = x^{5/6}$$]@

In radical form, this requires converting to a common index. In exponent form, it requires only adding fractions.

@academic[formula_callout:Simplifying with Rational Exponents
$$\\frac{\\sqrt[4]{a^3}}{\\sqrt{a}} = \\frac{a^{3/4}}{a^{1/2}} = a^{3/4 - 2/4} = a^{1/4} = \\sqrt[4]{a}$$]@

Factoring with rational exponents:

@academic[formula_callout:Simplifying with Rational Exponents
$$x^{1/2} + x^{3/2} = x^{1/2}(1 + x)$$]@

@academic[pitfall,aside:true,width:35%:Adding the exponents of a sum
Adding the exponents in $x^{1/2} + x^{3/2}$ gives $x^2$. At $x = 4$ that is $16$, but the sum is $2 + 8 = 10$. The exponent laws are for products; a sum can only be factored: $x^{1/2}(1 + x)$.
[Read more](!#pitfall-adding-the-exponents-of-a-sum)]@

The smallest exponent factors out, just as with integer exponents.

Reducing exponents to lowest terms simplifies radicals:

@academic[formula_callout:Simplifying with Rational Exponents
$$x^{4/6} = x^{2/3}$$]@

This corresponds to reducing the index from 6 to 3, a technique from [simplifying radicals](!/algebra/roots/simplifying).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Combining Radicals via Exponents`,
    content: `When radicals have different indices, direct combination is impossible. Converting to exponents provides a path.

@academic[formula_callout:Combining Radicals via Exponents
$$\\sqrt{2} \\cdot \\sqrt[3]{4}$$]@

Convert:

@academic[formula_callout:Combining Radicals via Exponents
$$= 2^{1/2} \\cdot 4^{1/3} = 2^{1/2} \\cdot (2^2)^{1/3} = 2^{1/2} \\cdot 2^{2/3}$$]@

Add exponents:

@academic[formula_callout:Combining Radicals via Exponents
$$= 2^{3/6 + 4/6} = 2^{7/6}$$]@

Convert back if desired:

@academic[formula_callout:Combining Radicals via Exponents
$$= \\sqrt[6]{2^7} = \\sqrt[6]{128}$$]@

Division works similarly:

@academic[formula_callout:Combining Radicals via Exponents
$$\\frac{\\sqrt[3]{x}}{\\sqrt[4]{x}} = \\frac{x^{1/3}}{x^{1/4}} = x^{4/12 - 3/12} = x^{1/12} = \\sqrt[12]{x}$$]@

The exponent approach handles [operations](!/algebra/roots/operations) that radical notation makes cumbersome.


Twelfth roots have an everyday use in music. A piano splits each octave, a doubling of the frequency, into twelve equal steps, so one step multiplies the frequency by $2^{1/12} = \\sqrt[12]{2} \\approx 1.0595$. A run of $k$ steps multiplies it by $2^{k/12}$, and joining two runs adds their exponents over the common denominator $12$, just as in the products above. A run of seven steps is the interval musicians call a fifth.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `When to Use Which Form`,
    content: `Radical form is often clearer for:

Numerical evaluation — $\\sqrt{16} = 4$ is more intuitive than $16^{1/2} = 4$.

Expressing final answers — many contexts prefer $\\sqrt{5}$ over $5^{1/2}$.

Identifying the root being taken — the index is visually prominent.

Exponent form is often better for:

Algebraic manipulation — adding, subtracting, and multiplying exponents follows standard fraction rules.

Combining expressions with different indices — a common denominator unifies them.

Applying exponent laws — the rules are the same as for integer exponents.

Solving [radical equations](!/algebra/roots/equations) — some equations simplify faster in exponent form.

Fluency in both notations and the ability to convert freely between them is the goal. The [radical rules](!/algebra/roots/radical-rules) and exponent laws are two languages for the same mathematics.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Summary of Rational Exponent Forms`,
    content: `This summary collects the four forms of a rational exponent on one set of cards. Each card names the form and gives the power together with its radical equivalent, a worked example with a base of eight, and a badge with the restriction on the base for the result to be a real number. A short note under each formula says what the form does and links to the section that explains it.

The first two cards cover positive exponents: a unit fraction is a single root, and a general fraction is a root combined with a power, in either order. The last two are their negative versions, which take the reciprocal and so also rule out a base of zero.`,
    formulaSheetAfter: `The denominator of the exponent always picks the root and the numerator the power, while a minus sign only adds a reciprocal. The restrictions follow the same split: an even denominator rules out negative bases, and a negative exponent rules out zero.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again with rational exponents. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `In $a^{m/n}$ the denominator is the index of a root, the numerator is a power, and a minus sign in front of the fraction means a reciprocal. Three of the slips misread one of these parts; the other two misuse the product rule, adding fractions straight across or adding exponents across a sum, where no rule applies. Raising the answer to the power of the denominator, checking its size and sign, or substituting a value such as $x = 4$ or $x = 64$ catches each of them.`,
    link: '',
  },

}



 const introContent = {
  id: "intro",
  title: "Fractions as Powers",
  content: `Radicals and exponents are two notations for the same concept. A square root is a power of one-half. A cube root is a power of one-third. Any radical can be written as a fractional exponent, and any fractional exponent can be written as a radical.

This equivalence is not merely notational convenience. Exponent form often simplifies algebraic manipulation, revealing patterns that radical notation obscures.`
}


// FAQ pass 2026-10-31: kept the three existing questions. Added the twelfth
// root of 2 in piano tuning (fact box and paragraph under "Combining Radicals
// via Exponents") and the A4 paper sizes (fact box and paragraph under
// "Converting Between Forms"); no heading asks them. Exponent-view questions
// are left to algebra/powers/rational-exponents.
const faqQuestions = {
  obj1: {
    question: "Why does $a^{1/n}$ mean the $n$th root?",
    answer: "Because the exponent laws force it. If $(a^m)^n = a^{mn}$ is to keep holding, then $(a^{1/2})^2 = a^{(1/2) \\cdot 2} = a^1 = a$. The only non-negative number whose square is $a$ is $\\sqrt{a}$, so $a^{1/2}$ must be $\\sqrt{a}$. The same argument gives $(a^{1/n})^n = a$, making $a^{1/n}$ the $n$th root.",
    sectionId: "1"
  },
  obj2: {
    question: "Should you take the root or the power first in $a^{m/n}$?",
    answer: "Either order gives the same answer, but taking the root first keeps the numbers small. For $27^{4/3}$ that means $(\\sqrt[3]{27})^4 = 3^4 = 81$. Going the other way requires computing $27^4 = 531441$ and then extracting its cube root: same result, far worse arithmetic. Reach for the root first unless the power is trivial.",
    sectionId: "2"
  },
  obj3: {
    question: "What restricts the base in $a^{-1/2}$?",
    answer: "Two conditions stack, and together they force $a > 0$. The even denominator requires a non-negative base, since no real number squares to a negative. The negative exponent separately requires $a \\neq 0$, because it produces a reciprocal and zero cannot sit in a denominator. Neither restriction alone is enough; combined they rule out zero as well as negatives.",
    sectionId: "5"
  },
  obj4: {
    question: "Why is the twelfth root of $2$ used for piano notes?",
    answer: "Because a piano splits each octave, a doubling of the frequency, into twelve equal steps, so each step multiplies the frequency by $\\sqrt[12]{2} = 2^{1/12} \\approx 1.0595$, and $k$ steps by $2^{k/12}$. Seven steps give $2^{7/12} \\approx 1.4983$, close to the pure fifth $\\frac{3}{2}$ but never equal to it: that would need $2^{19} = 3^{12}$, an even number equal to an odd one.",
    sectionId: "8"
  },
  obj5: {
    question: "Why is A4 paper 210 by 297 millimeters?",
    answer: "Because the A sizes are built from roots of $2$. A0 has an area of $1$ square meter and sides in the ratio $\\sqrt{2}$, which forces sides of $2^{-1/4}$ and $2^{1/4}$ meters. Each halving gives the next size, and four halvings divide each side by $2^2 = 4$, so A4 measures $2^{-9/4}$ by $2^{-7/4}$ meters, that is $\\frac{1}{\\sqrt[4]{512}}$ by $\\frac{1}{\\sqrt[4]{128}}$, about $210$ by $297$ millimeters.",
    sectionId: "4"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Rational Exponents",
    "description": "Learn rational exponents: fractional powers as roots, a^(m/n) meaning, negative rational exponents, converting between forms, and applying exponent laws.",
    "url": "https://www.learnmathclass.com/algebra/roots/rational-exponents",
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
      "name": "Rational Exponents"
    },
    "teaches": [
      "Unit fraction exponents as roots",
      "General rational exponents a^(m/n)",
      "Negative rational exponents",
      "Converting between radical and exponent form",
      "Domain restrictions for rational exponents",
      "Laws of exponents with fractions",
      "Simplifying with rational exponents",
      "Combining radicals via exponents",
      "Overview of rational exponent forms and their radical equivalents"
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
        "name": "Rational Exponents",
        "item": "https://www.learnmathclass.com/algebra/roots/rational-exponents"
      }
    ]
  }
}



  const fpThirdSteps = { kind: 'pieces', svgTitle: '8^x at thirds: 8^(2/3) = 4 and 8^(-2/3) = 1/4 are reciprocals', xRange: [-1, 1], yRange: [-1, 9],
    pieces: [{ fn: (x) => 8 ** x, from: -1, to: 1, ends: [null, null], color: 'f', label: { text: 'y = 8ˣ', x: 0.88, y: 8 ** 0.88, pos: 'w' } }],
    points: [{ x: -1, y: 1 / 8 }, { x: -2 / 3, y: 1 / 4, label: '8^(−2/3) = 1/4', pos: 'n' }, { x: -1 / 3, y: 1 / 2 }, { x: 0, y: 1 },
      { x: 1 / 3, y: 2, label: '8^(1/3) = 2', pos: 'se' }, { x: 2 / 3, y: 4, label: '8^(2/3) = 4', pos: 'nw' }, { x: 1, y: 8, label: '8', pos: 'w' }],
    notes: [{ x: 0.12, y: 0.6, text: 'each +1/3 doubles the value', pos: 'e', color: 'r' },
      { x: 0.06, y: -0.5, text: '±2/3: 4 and 1/4, reciprocals', pos: 'e', color: 'r' }],
    caption: '8^(−2/3) = 1 / 8^(2/3) = 1/4: a negative exponent flips the value' };
  const conceptIntroFigures = {
    halfTable: ciHalfTable,
  };

  const demoUnits = {
    thirdSteps: demoUnitFrame({
      svg: renderFunctionPlotV4(fpThirdSteps),
      caption: 'Exponents in thirds, both signs',
      text: 'The curve y = 8&#739; marked at every third from &#8722;1 to 1. Since 8&#185;&#8725;&#179; = 2, each step of 1/3 to the right doubles the value: 1, 2, 4, 8. Stepping left halves it: 1/2, 1/4, 1/8. So 8&#8315;&#178;&#8725;&#179; = 1/4 sits as far left of 0 as 8&#178;&#8725;&#179; = 4 sits right, with the reciprocal value.',
    }),
  };

  const ratExpDomainCases = {
    prefaceTitle: 'Inherited from radicals',
    preface: 'Rational exponents inherit the domain restrictions of radicals. Whether a negative base is allowed depends on the denominator of the exponent.',
    conclusionTitle: 'One more restriction',
    conclusion: 'When the exponent is negative, $a \\neq 0$ is required as well: division by zero is undefined. The restrictions apply equally to $\\sqrt[n]{a}$ and $a^{1/n}$.',
    parent: {
      kicker: 'Rational exponent',
      formula: '$a^{m/n}$',
      splitBy: 'whether the denominator $n$ is even or odd',
    },
    cases: [
      {
        id: 'even', condition: '$n$ even',
        count: { n: '≥0' },
        headline: 'Base must be non-negative',
        desc: 'no real number squares to a negative number; the expression would require complex numbers',
        example: '$(-4)^{1/2}$ is not real',
      },
      {
        id: 'odd', condition: '$n$ odd',
        count: { n: 'ℝ' },
        headline: 'Any real base',
        desc: 'negative bases have real odd roots',
        example: '$(-8)^{1/3} = -2$',
      },
    ],
  };

  // BeforeAfter (obj8): radicals with different indices combined through exponent form
  const combineRadicalsSteps = {
    header: {
      kicker: 'Rational exponents',
      title: 'Combining radicals with different indices',
      lede: 'Direct combination is impossible when the indices differ. Converting to exponents provides a path.',
    },
    steps: [
      { id: 'radicals', label: 'Different indices', stamp: 'Before', expr: '$\\sqrt{2} \\cdot \\sqrt[3]{4}$',
        move: { label: 'Convert', note: 'to exponents over one base: $4^{1/3} = (2^2)^{1/3} = 2^{2/3}$' } },
      { id: 'onebase', label: 'Exponent form, one base', expr: '$2^{1/2} \\cdot 2^{2/3}$',
        move: { label: 'Add exponents', note: '3/6 + 4/6 = 7/6' } },
      { id: 'power', label: 'Single power', expr: '$2^{7/6}$',
        move: { label: 'Convert back', note: 'the denominator 6 becomes the index' } },
      { id: 'radical', label: 'Single radical', stamp: 'After', expr: '$\\sqrt[6]{128}$',
        detailsLabel: 'Division',
        detailsTitle: 'Division works the same way',
        details: '$$\\frac{\\sqrt[3]{x}}{\\sqrt[4]{x}} = \\frac{x^{1/3}}{x^{1/4}} = x^{4/12 - 3/12} = x^{1/12} = \\sqrt[12]{x}$$' },
    ],
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-the-base-by-the-exponent', name: `Multiplying the base by the exponent`, errorAt: 1,
        what: `A unit fraction exponent is read as an ordinary factor, so the base is multiplied by the fraction instead of having a root taken.`,
        wrong: [`$$8^{1/3}$$`, `$$= 8 \\cdot \\frac{1}{3} = \\frac{8}{3}$$`],
        right: [`$$8^{1/3}$$`, `The denominator $3$ is the index of a root.
$$= \\sqrt[3]{8} = 2$$`],
        why: `An exponent written as a fraction looks like a number to multiply by, and the meaning "denominator = index" has not yet replaced that first reading.`,
        check: `Raise the answer to the power of the denominator; it must give back the base. $\\left(\\frac{8}{3}\\right)^3 = \\frac{512}{27}$, which is not $8$, while $2^3 = 8$.` },
      { id: 'swapping-the-index-and-the-power', name: `Swapping the index and the power`, errorAt: 1,
        what: `In $a^{m/n}$ the numerator and the denominator trade roles, so the numerator is taken as the index of the root and the denominator as the power.`,
        wrong: [`$$8^{2/3}$$`, `$$= \\sqrt{8^3} = \\sqrt{512} \\approx 22.6$$`],
        right: [`$$8^{2/3}$$`, `The denominator $3$ is the index and the numerator $2$ is the power.
$$= \\sqrt[3]{8^2} = \\sqrt[3]{64} = 4$$`, `Or, root first, $(\\sqrt[3]{8})^2 = 2^2 = 4$.`],
        why: `The fraction is read from the top down, and the first number seen is taken for the root.`,
        check: `Estimate the size. The base $8$ is greater than $1$ and the exponent $\\frac{2}{3}$ lies between $0$ and $1$, so the result must lie between $1$ and $8$. The value $22.6$ is too large; $4$ fits.` },
      { id: 'making-the-result-negative', name: `Making the result negative`, errorAt: 1,
        what: `The minus sign in the exponent is read as a minus sign on the result.`,
        wrong: [`$$8^{-2/3}$$`, `$$= -8^{2/3} = -4$$`],
        right: [`$$8^{-2/3}$$`, `A negative exponent means a reciprocal.
$$= \\frac{1}{8^{2/3}} = \\frac{1}{4}$$`],
        why: `Everywhere else in arithmetic a minus sign makes a number negative, and that meaning is carried over to the exponent.`,
        check: `A positive base raised to any power gives a positive result, so a negative answer from a positive base is always wrong. Also $8^{2/3} \\cdot 8^{-2/3} = 8^0 = 1$: indeed $4 \\cdot \\frac{1}{4} = 1$, while $4 \\cdot (-4) = -16$.` },
      { id: 'adding-numerators-and-denominators', name: `Adding numerators and denominators`, errorAt: 1,
        what: `The product rule is applied correctly, but the two exponent fractions are added by adding their numerators and their denominators separately.`,
        wrong: [`$$x^{1/2} \\cdot x^{1/3}$$`, `$$= x^{\\frac{1 + 1}{2 + 3}} = x^{2/5}$$`],
        right: [`$$x^{1/2} \\cdot x^{1/3}$$`, `Bring the fractions to a common denominator first.`, `$$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6},$$
$$x^{1/2} \\cdot x^{1/3} = x^{5/6}$$`],
        why: `The attention is on the exponent law, and the fraction sum is done in the quickest-looking way.`,
        check: `Try a value that is a perfect sixth power, such as $x = 64$. Then $64^{1/2} \\cdot 64^{1/3} = 8 \\cdot 4 = 32$, and $64^{5/6} = 2^5 = 32$, while $64^{2/5} = 2^{12/5} \\approx 5.28$.` },
      { id: 'adding-the-exponents-of-a-sum', name: `Adding the exponents of a sum`, errorAt: 1,
        what: `The rule "same base, add the exponents" is used on a sum of two powers, where it does not apply.`,
        wrong: [`$$x^{1/2} + x^{3/2}$$`, `$$= x^{1/2 + 3/2} = x^2$$`],
        right: [`$$x^{1/2} + x^{3/2}$$`, `$x^{1/2}$ and $x^{3/2}$ are unlike terms and cannot be combined into one power. The sum can be factored by taking out the smallest exponent.
$$= x^{1/2}(1 + x)$$`],
        why: `The product rule is used so often that it gets applied whenever two powers of the same base stand next to each other, whatever the sign between them.`,
        check: `Substitute $x = 4$. The sum is $4^{1/2} + 4^{3/2} = 2 + 8 = 10$, and $4^{1/2}(1 + 4) = 2 \\cdot 5 = 10$, but $4^2 = 16$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Unit fraction', formula: '$a^{1/n} = \\sqrt[n]{a}$', example: '$8^{1/3} = \\sqrt[3]{8} = 2$',
        restriction: '$a \\geq 0$ if $n$ is even; any real $a$ if $n$ is odd',
        text: 'The denominator becomes the index of the root, as [unit fraction exponents](!#1) shows. An even root of a negative number is not real, which [domain restrictions](!#5) explains.' },
      { name: 'General m/n', formula: '$a^{m/n} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$', example: '$8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$',
        restriction: '$a \\geq 0$ if $n$ is even; any real $a$ if $n$ is odd',
        text: 'The denominator is the root and the numerator the power, taken in either order; [general rational exponents](!#2) shows that taking the root first keeps the numbers small.' },
      { name: 'Negative unit fraction', formula: '$\\displaystyle a^{-1/n} = \\frac{1}{\\sqrt[n]{a}}$', example: '$\\displaystyle 8^{-1/3} = \\frac{1}{\\sqrt[3]{8}} = \\frac{1}{2}$',
        restriction: 'as for $a^{1/n}$, plus $a \\neq 0$',
        text: 'The minus sign takes the reciprocal of the root, so the base cannot be zero, as [negative rational exponents](!#3) explains.' },
      { name: 'Negative m/n', formula: '$\\displaystyle a^{-m/n} = \\frac{1}{\\sqrt[n]{a^m}}$', example: '$\\displaystyle 8^{-2/3} = \\frac{1}{8^{2/3}} = \\frac{1}{4}$',
        restriction: 'as for $a^{m/n}$, plus $a \\neq 0$',
        text: 'The reciprocal of the general form; the same section, [negative rational exponents](!#3), shows the reciprocal can also be taken first.' },
    ],
  };

return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    ratExpDomainCases,
    combineRadicalsSteps,
    sectionsContent,
    introContent,
    obj4Table,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Rational Exponents: Fractional Powers & Radicals | Learn Math Class",
      description: "Learn rational exponents: fractional powers as roots, a^(m/n) meaning, negative rational exponents, converting between forms, and applying exponent laws.",
      keywords: keyWords.join(", "),
      url: "/algebra/roots/rational-exponents",
      name: "Rational Exponents"
    },
  }
}
   }

// export default function RationalExponentsPage({seoData,sectionsContent , introContent}) {


const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function RationalExponentsPage({ pageTheorems,  formulaSummaryData, pitfallData,ratExpDomainCases, combineRadicalsSteps, seoData, sectionsContent, introContent, obj4Table, obj9Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A whole-number exponent counts factors: 5² = 5 · 5 = 25 and 2³ = 2 · 2 · 2 = 8.`,
        content: [
          `The exponent says how many copies of the base are multiplied. The laws of exponents — add the exponents when multiplying powers, multiply them when raising a power to a power — all come from that counting.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `For 25^(1/2) the counting makes no sense: 25 cannot be multiplied by itself half a time.`,
        content: [
          `A fraction is not a number of copies. Yet $25^{1/2}$ has a natural place — halfway between $25^0 = 1$ and $25^1 = 25$ on the exponent scale — so it needs a meaning that does not rely on counting.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [rational exponent](!/algebra/definitions#rational_exponent) with denominator $n$ means an $n$-th root: $a^{1/n} = \\sqrt[n]{a}$.`,
        formula: [
          `A unit fraction exponent denotes a root.`,
          `@academic[formula_callout:Radical–Exponent Conversion
$$\\sqrt[n]{a} = a^{1/n}$$
/algebra/formulas#radical_to_exponent_conversion]@`,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
          `The denominator becomes the index. The base remains the radicand.`,
          `@academic[formula_callout:Unit Fraction Exponents
$$25^{1/2} = \\sqrt{25} = 5$$]@`,
          `@academic[formula_callout:Unit Fraction Exponents
$$8^{1/3} = \\sqrt[3]{8} = 2$$]@`,
          `@academic[formula_callout:Unit Fraction Exponents
$$81^{1/4} = \\sqrt[4]{81} = 3$$]@`,
        ],
        footer: `So $25^{1/2} = \\sqrt{25} = 5$: the number that, multiplied by itself, gives $25$.`,
      },
      {
        id: 'kind',
        lead: `The meaning is not arbitrary: it is the only one that keeps the laws of exponents true.`,
        content: [
          `This definition is forced by the laws of exponents. If exponent laws hold, then:`,
          `@academic[formula_callout:Unit Fraction Exponents
$$(a^{1/2})^2 = a^{(1/2) \\cdot 2} = a^1 = a$$]@`,
          `The only non-negative number whose square is $a$ is $\\sqrt{a}$. Therefore $a^{1/2} = \\sqrt{a}$.`,
          `The same reasoning applies for any index: $(a^{1/n})^n = a$, so $a^{1/n}$ must be $\\sqrt[n]{a}$.`,
          `On the exponent scale, every half step multiplies by the same factor. Two half steps make one whole step, so that factor squared is the base — for base $4$ it is $2 = 4^{1/2}$.`,
          ciTable('halfTable'),
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost: when the fraction is a whole number, the new rule gives the old answer.`,
        content: [
          `$8^{3/1}$ is $8^3 = 512$, and $a^{n/n} = a^1 = a$. Every law that held for whole-number exponents still holds.`,
          `This connection to the [powers](!/algebra/powers) section shows that rational exponents are not new operations but extensions of integer exponents.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What is new: a denominator in the exponent means a root, not a factor — and even roots of negative bases are not real.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Multiplying the base by the exponent
Reading $8^{1/3}$ as $8 \\cdot \\frac{1}{3} = \\frac{8}{3}$ treats the exponent as a factor. A denominator in the exponent means a root: $8^{1/3} = \\sqrt[3]{8} = 2$.
[Read more](!#pitfall-multiplying-the-base-by-the-exponent)]@`,
          `$(-8)^{1/2}$ would be $\\sqrt{-8}$, which is not a real number. Which bases are allowed is set out in [domain restrictions](!/algebra/roots/rational-exponents#5).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers general and negative rational exponents, converting between forms, domain restrictions, the laws of exponents with rationals, simplifying, combining radicals, and when to use which form.`,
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
          <Theorem key={'thm-rational-exponent-two-forms'} id="rational-exponent-two-forms" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          `@academic[punchline:In a rational exponent the denominator is the root and the numerator is the power: $a^{m/n}$ does both.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-thirdSteps'} dangerouslySetInnerHTML={{ __html: demoUnits.thirdSteps }} />,
          `An exponent and its negative always give reciprocals: aᵗ · a⁻ᵗ = a⁰ = 1.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-rational-exponents-converting-between-forms-matrix'}
            id="rational-exponents-converting-between-forms-matrix"
            title="Converting Between Forms"
            source="/algebra/roots/rational-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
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
            id="rational-exponent-domain-cases"
            title="Rational exponents: which bases are allowed"
            source="/algebra/roots/rational-exponents"
          >
            <CaseSplit data={ratExpDomainCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-laws-hold-for-real-exponents'} id="laws-hold-for-real-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          `@academic[punchline:Written as powers of one base, radicals simplify by ordinary fraction arithmetic on the exponents.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-diagram'}
            id="combine-radicals-steps"
            title="Combining √2 and ∛4"
            source="/algebra/roots/rational-exponents"
            before={"The section's product, one move at a time. Every move happens in exponent form; radical notation comes back only at the end."}
            after={"The common denominator $6$ of the exponents becomes the index of the result. The same detour handles quotients, and it is the arithmetic behind the twelve equal steps of a piano octave."}
          >
            <BeforeAfter
              data={combineRadicalsSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-rational-exponents-when-use-which-matrix'}
            id="rational-exponents-when-use-which-matrix"
            title="When to Use Which Form"
            source="/algebra/roots/rational-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'formula-summary'}
            id="root-rational-exponent-formula-summary"
            title="Rational exponent forms"
            source="/algebra/roots/rational-exponents"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj10.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-mistakes'}
            id="rational-exponent-pitfalls"
            title="Common pitfalls with rational exponents"
            source="/algebra/roots/rational-exponents"
            after={sectionsContent.obj11.after}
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
        title:`Rational Exponents FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rational Exponents</h1>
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