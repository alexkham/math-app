
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The rules for working with radicals: the product rule, the quotient rule, the power rule and the radical of a radical. The page explains when each rule applies and which index it needs, the common errors such as splitting the root of a sum, and how the rules connect to exponent laws.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="64" height="68" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="12" y="12" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="20" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#8730;(ab) = &#8730;a &#183; &#8730;b</text><rect x="12" y="27" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="35" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#8730;(a/b) = &#8730;a / &#8730;b</text><rect x="12" y="42" width="56" height="11" rx="2" fill="#E6F1FB"/><text x="40" y="50" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">(&#8730;a)&#8319; = &#8730;(a&#8319;)</text><rect x="12" y="57" width="56" height="11" rx="2" fill="#FDF0D5"/><text x="40" y="65" font-family="Georgia,serif" font-size="6.3" fill="#042C53" text-anchor="middle" font-style="italic">&#8730;(&#8731;a) = &#8310;&#8730;a</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Common Errors"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Error","features":[{"id":"c1","name":"Wrong","type":"text"},{"id":"c2","name":"Correct approach","type":"text"}],"items":[{"id":"r1","name":"Distributing over a sum","values":{"c1":"√(a + b) = √a + √b","c2":"no shortcut exists; evaluate the sum inside the radical first"}},{"id":"r2","name":"Treating different indices as same","values":{"c1":"√2 · ∛2 = ⁵√4 (or similar)","c2":"convert to [rational exponents](!/algebra/roots/rational-exponents), find a common denominator"}},{"id":"r3","name":"Ignoring domain restrictions","values":{"c1":"√(−3) · √(−3) = √9 = 3","c2":"product rule fails for negative radicands under even roots; use complex numbers"}},{"id":"r4","name":"Dropping absolute values","values":{"c1":"√(x²) = x","c2":"√(x²) = |x| whenever x may be negative"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("When Rules Apply"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Rule","features":[{"id":"c1","name":"Even index — required for real values","type":"text"},{"id":"c2","name":"Odd index — required for real values","type":"text"}],"items":[{"id":"r1","name":"Product","values":{"c1":"both factors a, b ≥ 0","c2":"a, b any real numbers"}},{"id":"r2","name":"Quotient","values":{"c1":"numerator a ≥ 0, denominator b > 0","c2":"a any real; denominator b ≠ 0"}},{"id":"r3","name":"Power","values":{"c1":"base a ≥ 0","c2":"a any real number"}}]};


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
      { skill: "Rationalize a denominator", href: "/algebra/methods/rationalize-denominator", desc: "Remove roots from the bottom of a fraction: multiply by a root, a conjugate, or a missing power.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/roots/radical-rules')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/algebra/roots/radical-rules')
const keyWords = [
  'radical rules',
  'product rule radicals',
  'quotient rule radicals',
  'power rule radicals',
  'nested radicals',
  'radical of a radical',
  'simplifying radicals rules',
  'radical exponent connection',
  'radical domain restrictions',
  'radical common errors',
  'combining radicals',
  'radical index rules',
  'radical properties algebra',
  'rational exponents and radicals'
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

// obj5 — comparison: even vs odd index restrictions, by rule
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Rule</th>
      <th style="${tableHeaders.comparison}">Even index — required for real values</th>
      <th style="${tableHeaders.comparison}">Odd index — required for real values</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both factors a, b ≥ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a, b any real numbers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerator a ≥ 0, denominator b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a any real; denominator b ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; color: #34495e;">base a ≥ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">a any real number</td>
    </tr>
  </tbody>
</table>
`

// obj6 — aggregation (cause-effect): common errors with correct approach
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Error</th>
      <th style="${tableHeaders.aggregation}">Wrong</th>
      <th style="${tableHeaders.aggregation}">Correct approach</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distributing over a sum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(a + b) = √a + √b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no shortcut exists; evaluate the sum inside the radical first</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Treating different indices as same</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√2 · ∛2 = ⁵√4 (or similar)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">convert to <a href="/algebra/roots/rational-exponents" style="${linkStyle}">rational exponents</a>, find a common denominator</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Ignoring domain restrictions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(−3) · √(−3) = √9 = 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product rule fails for negative radicands under even roots; use complex numbers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Dropping absolute values</td>
      <td style="padding: 12px 15px; color: #34495e;">√(x²) = x</td>
      <td style="padding: 12px 15px; color: #34495e;">√(x²) = |x| whenever x may be negative</td>
    </tr>
  </tbody>
</table>
`

// obj8 — summary: capstone reference of the four radical rules
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Rule</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Exponent-law origin</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><sup>n</sup>√(ab) = <sup>n</sup>√a · <sup>n</sup>√b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(ab)<sup>1/n</sup> = a<sup>1/n</sup> · b<sup>1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√12 = √4 · √3 = 2√3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><sup>n</sup>√(a ⁄ b) = <sup>n</sup>√a ⁄ <sup>n</sup>√b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a ⁄ b)<sup>1/n</sup> = a<sup>1/n</sup> ⁄ b<sup>1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(49 ⁄ 16) = 7 ⁄ 4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><sup>n</sup>√(a<sup>m</sup>) = a<sup>m/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a<sup>m</sup>)<sup>1/n</sup> = a<sup>m/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛(8²) = 8<sup>2/3</sup> = 4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Nested</td>
      <td style="padding: 12px 15px; color: #34495e;"><sup>m</sup>√(<sup>n</sup>√a) = <sup>mn</sup>√a</td>
      <td style="padding: 12px 15px; color: #34495e;">(a<sup>1/n</sup>)<sup>1/m</sup> = a<sup>1/(mn)</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">√(√16) = <sup>4</sup>√16 = 2</td>
    </tr>
  </tbody>
</table>
`

//  const sectionsContent = {
//   obj0: {
//   title: `Key Terms`,
//   content: `
// ## The Rules
 
// - [Product Rule (Radicals)](!/algebra/definitions#product_rule_(radicals)) — $\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$, splitting or combining products under a radical
// - [Quotient Rule (Radicals)](!/algebra/definitions#quotient_rule_(radicals)) — $\\sqrt[n]{a/b} = \\sqrt[n]{a} / \\sqrt[n]{b}$, splitting or combining quotients
// - [Power Rule (Radicals)](!/algebra/definitions#power_rule_(radicals)) — $\\sqrt[n]{a^m} = a^{m/n}$, connecting radicals to rational exponents
 
// ## Supporting Concepts
 
// - [Index](!/algebra/definitions#index) — rules require matching indices; even indices impose non-negative radicand restrictions
// - [Radicand](!/algebra/definitions#radicand) — the expression under the radical to which the rules are applied
// - [Rational Exponent](!/algebra/definitions#rational_exponent) — every radical rule derives from an exponent law applied to fractional powers

// ## Formulas Used on This Page

// - [Product Rule (Radicals)](!/algebra/formulas#product_rule_radicals) — $\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$
// - [Quotient Rule (Radicals)](!/algebra/formulas#quotient_rule_radicals) — $\\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$
// - [Power Rule (Radicals)](!/algebra/formulas#power_rule_radicals) — $\\sqrt[n]{a^m} = a^{m/n}$
// - [Nested Radicals](!/algebra/formulas#nested_radicals) — $\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$

// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },

//   obj1: {
//     title: `Product Rule`,
//     content: `The radical of a product equals the product of the radicals, provided both radicals share the same index.

// $$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$$

// This rule works in both directions. A single radical can split:

// $$\\sqrt{12} = \\sqrt{4 \\cdot 3} = \\sqrt{4} \\cdot \\sqrt{3} = 2\\sqrt{3}$$

// Or separate radicals can combine:

// $$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$$

// The rule derives from exponent laws. In [rational exponent](!/algebra/roots/rational-exponents) notation:

// $$(ab)^{1/n} = a^{1/n} \\cdot b^{1/n}$$

// This is the power of a product rule from [powers](!/algebra/powers), applied to fractional exponents.

// For even indices, both $a$ and $b$ must be non-negative when working in real numbers. Attempting to compute $\\sqrt{-2} \\cdot \\sqrt{-8}$ as $\\sqrt{16} = 4$ produces an error. Negative radicands under even roots require complex number treatment.

// The product rule is essential for [simplifying radicals](!/algebra/roots/simplifying) — factoring out perfect powers relies on splitting the radical.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Quotient Rule`,
//     content: `The radical of a quotient equals the quotient of the radicals.

// $$\\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}, \\quad b \\neq 0$$

// A fraction under a radical splits into a radical over a radical:

// $$\\sqrt{\\frac{49}{16}} = \\frac{\\sqrt{49}}{\\sqrt{16}} = \\frac{7}{4}$$

// The reverse direction combines:

// $$\\frac{\\sqrt{50}}{\\sqrt{2}} = \\sqrt{\\frac{50}{2}} = \\sqrt{25} = 5$$

// The rule derives from exponents:

// $$\\left(\\frac{a}{b}\\right)^{1/n} = \\frac{a^{1/n}}{b^{1/n}}$$

// This is the power of a quotient rule from [powers](!/algebra/powers), extended to [rational exponents](!/algebra/roots/rational-exponents).

// The quotient rule is essential for rationalizing denominators in [simplifying radicals](!/algebra/roots/simplifying). When a radical appears in a denominator, this rule helps restructure the expression.

// For even indices, $a \\geq 0$ and $b > 0$ are required. The denominator must also be nonzero regardless of index.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Power Rule`,
//     content: `When a power sits under a radical, the exponent and index interact:

// $$\\sqrt[n]{a^m} = a^{m/n}$$

// The exponent $m$ becomes the numerator; the index $n$ becomes the denominator. This directly connects radicals to [rational exponents](!/algebra/roots/rational-exponents).

// The same result can be computed by taking the root first, then raising to the power:

// $$\\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$$

// Both approaches yield identical results:

// $$\\sqrt[3]{8^2} = 8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4$$

// $$\\sqrt{16^3} = 16^{3/2} = \\left(\\sqrt{16}\\right)^3 = 4^3 = 64$$

// When the exponent and index share a common factor, the radical simplifies:

// $$\\sqrt[6]{a^4} = a^{4/6} = a^{2/3} = \\sqrt[3]{a^2}$$

// The index reduced from 6 to 3 by canceling the common factor 2. This technique appears frequently in [simplifying radicals](!/algebra/roots/simplifying).

// For even indices with variables, absolute values may be needed. The [properties of radicals](!/algebra/roots/properties) page addresses when $\\sqrt{x^2} = |x|$ rather than simply $x$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Radical of a Radical`,
//     content: `When one radical contains another, the indices multiply:

// $$\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$$

// The nested structure collapses into a single radical whose index is the product.

// $$\\sqrt{\\sqrt{16}} = \\sqrt[2 \\cdot 2]{16} = \\sqrt[4]{16} = 2$$

// Verification: $\\sqrt{16} = 4$, and $\\sqrt{4} = 2$. The result matches.

// $$\\sqrt[3]{\\sqrt{64}} = \\sqrt[6]{64} = 2$$

// Verification: $\\sqrt{64} = 8$, and $\\sqrt[3]{8} = 2$. Correct.

// In exponent notation, this rule becomes transparent:

// $$\\left(a^{1/n}\\right)^{1/m} = a^{1/(mn)}$$

// This is the power of a power rule from [powers](!/algebra/powers) — multiply the exponents. Since $\\frac{1}{n} \\cdot \\frac{1}{m} = \\frac{1}{mn}$, the indices multiply.

// Nested radicals sometimes appear in [simplifying](!/algebra/roots/simplifying) problems and when solving certain [radical equations](!/algebra/roots/equations). Recognizing the pattern allows immediate simplification.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//  obj5: {
//     title: `When Rules Apply`,
//     content: `The radical rules have restrictions. Ignoring them leads to errors.

// The indices must match. The product and quotient rules require the same index on all radicals involved:

// $$\\sqrt{a} \\cdot \\sqrt[3]{b} \\neq \\sqrt[?]{ab}$$

// To multiply radicals with different indices, convert to [rational exponents](!/algebra/roots/rational-exponents), find a common denominator, then proceed.

// For even indices, radicands must be non-negative in real numbers. The [properties of radicals](!/algebra/roots/properties) page details how even and odd indices differ. This restriction applies across all the rules: the product rule requires both factors to be non-negative, the quotient rule requires a non-negative numerator and a positive denominator, and the power rule requires a non-negative base whenever the index is even.

// Odd roots, by contrast, accept negative radicands and preserve the sign:

// $$\\sqrt[n]{-a} = -\\sqrt[n]{a} \\quad (n \\text{ odd})$$

// For example, $\\sqrt[3]{-27} = -\\sqrt[3]{27} = -3$. The negative sign passes through the radical freely when the index is odd.

// Violating the even-index restrictions does not merely give a wrong answer — it produces expressions that have no real value. The expression $\\sqrt{-4}$ requires complex numbers to interpret.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Common Errors`,
//     content: `Certain mistakes appear repeatedly when working with radical rules.

// Distributing a radical over addition:

// $$\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$$

// This is false. The radical of a sum is not the sum of radicals. Check with numbers: $\\sqrt{9 + 16} = \\sqrt{25} = 5$, but $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.

// Mishandling different indices:

// $$\\sqrt{2} \\cdot \\sqrt[3]{2} \\neq \\sqrt[5]{4}$$

// Indices do not simply add. Converting to exponents: $2^{1/2} \\cdot 2^{1/3} = 2^{5/6} = \\sqrt[6]{2^5}$. The correct approach requires [rational exponent](!/algebra/roots/rational-exponents) techniques.

// Ignoring domain restrictions:

// $$\\sqrt{-3} \\cdot \\sqrt{-3} \\neq \\sqrt{9} = 3$$

// The left side has no real value. Each factor is non-real. The product rule cannot be applied because the restriction $a, b \\geq 0$ fails. This error is addressed in radicals and complex numbers.

// Dropping absolute values:

// $$\\sqrt{x^2} = |x|, \\quad \\text{not } x$$

// When $x$ might be negative, the absolute value is essential. The [properties of radicals](!/algebra/roots/properties) page explains why.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Applying the Rules`,
//     content: `The radical rules enable systematic simplification. Factoring a radicand and applying the product rule extracts values from under the radical:

// $$\\sqrt{72} = \\sqrt{36 \\cdot 2} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}$$

// Extracting perfect powers, rationalizing denominators, reducing indices, and combining like radicals all follow from the rules on this page. The complete toolkit for these techniques appears in [simplifying radicals](!/algebra/roots/simplifying), and methods for adding, subtracting, and multiplying radical expressions are covered in [operations with radicals](!/algebra/roots/operations). These rules also underpin solving [radical equations](!/algebra/roots/equations), where isolating and eliminating radicals requires systematic application of these identities.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Summary of Radical Rules`,
//     content: `The four rules introduced in the sections above collect into a single reference card. Each row gives a rule, its general formula, the exponent law from which it derives, and a numerical example — useful for review at a glance and as a working reference when applying the rules to specific expressions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }


// Concept introduction (section 1, "Product Rule") — template F, two
// descriptions shown to agree. Running instance: the root of a product
// against the product of roots for 4 · 9, 16 · 25 and 2 · 8. Old obj1 text is
// kept in sectionsContent.obj1, unused; its passages, four formula boxes and
// link, rule box, pitfall and the punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRootsTable = ciTableOpen(['product', 'root of the product', 'product of the roots']) +
  ciRow(['4 · 9', '√36 = 6', '2 · 3 = 6']) +
  ciRow(['16 · 25', '√400 = 20', '4 · 5 = 20'], { shade: true }) +
  ciRow(['2 · 8', '√16 = 4', '√2 · √8 = √2 · 2√2 = 4'], { last: true, color: '#2563EB', cols: [1, 2] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## The Rules

- [Product Rule (Radicals)](!/algebra/definitions#product_rule_(radicals)) — $\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$, splitting or combining products under a radical
- [Quotient Rule (Radicals)](!/algebra/definitions#quotient_rule_(radicals)) — $\\sqrt[n]{a/b} = \\sqrt[n]{a} / \\sqrt[n]{b}$, splitting or combining quotients
- [Power Rule (Radicals)](!/algebra/definitions#power_rule_(radicals)) — $\\sqrt[n]{a^m} = a^{m/n}$, connecting radicals to rational exponents

## Supporting Concepts

- [Index](!/algebra/definitions#index) — rules require matching indices; even indices impose non-negative radicand restrictions
- [Radicand](!/algebra/definitions#radicand) — the expression under the radical to which the rules are applied
- [Rational Exponent](!/algebra/definitions#rational_exponent) — every radical rule derives from an exponent law applied to fractional powers

## Formulas Used on This Page

- [Product Rule (Radicals)](!/algebra/formulas#product_rule_radicals) — $\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$
- [Quotient Rule (Radicals)](!/algebra/formulas#quotient_rule_radicals) — $\\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$
- [Power Rule (Radicals)](!/algebra/formulas#power_rule_radicals) — $\\sqrt[n]{a^m} = a^{m/n}$
- [Nested Radicals](!/algebra/formulas#nested_radicals) — $\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `Product Rule`,
    content: `The radical of a product equals the product of the radicals, provided both radicals share the same index.

@academic[formula_callout:Product Rule (Radicals)
$$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$$
/algebra/formulas#product_rule_radicals]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This rule works in both directions. A single radical can split:

@academic[formula_callout:Product Rule
$$\\sqrt{12} = \\sqrt{4 \\cdot 3} = \\sqrt{4} \\cdot \\sqrt{3} = 2\\sqrt{3}$$]@

Or separate radicals can combine:

@academic[formula_callout:Product Rule
$$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$$]@

The rule derives from exponent laws. In [rational exponent](!/algebra/roots/rational-exponents) notation:

@academic[formula_callout:Product Rule
$$(ab)^{1/n} = a^{1/n} \\cdot b^{1/n}$$]@

This is the power of a product rule from [powers](!/algebra/powers), applied to fractional exponents.

Attempting to compute $\\sqrt{-2} \\cdot \\sqrt{-8}$ as $\\sqrt{16} = 4$ produces an error. Negative radicands under even roots require complex number treatment.

@academic[pitfall,aside:true,width:35%:Distributing a radical over addition
Splitting $\\sqrt{36 + 64}$ like a product gives $\\sqrt{36} + \\sqrt{64} = 14$. The rule covers products only; the sum is added first: $\\sqrt{100} = 10$.
[Read more](!#6)]@

The product rule is essential for [simplifying radicals](!/algebra/roots/simplifying) — factoring out perfect powers relies on splitting the radical.

Splitting works because the radicand is written as a product first. In $\\sqrt{12} = \\sqrt{4 \\cdot 3}$ the factor $4$ is a perfect square, so its root leaves the radical as the whole number $2$, while the factor $3$ stays inside.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Quotient Rule`,
    content: `The radical of a quotient equals the quotient of the radicals.`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The rule requires $b \\neq 0$. A fraction under a radical splits into a radical over a radical:

@academic[formula_callout:Quotient Rule
$$\\sqrt{\\frac{49}{16}} = \\frac{\\sqrt{49}}{\\sqrt{16}} = \\frac{7}{4}$$]@

The reverse direction combines:

@academic[formula_callout:Quotient Rule
$$\\frac{\\sqrt{50}}{\\sqrt{2}} = \\sqrt{\\frac{50}{2}} = \\sqrt{25} = 5$$]@

The rule derives from exponents:

@academic[formula_callout:Quotient Rule
$$\\left(\\frac{a}{b}\\right)^{1/n} = \\frac{a^{1/n}}{b^{1/n}}$$]@

This is the power of a quotient rule from [powers](!/algebra/powers), extended to [rational exponents](!/algebra/roots/rational-exponents).

The quotient rule is essential for rationalizing denominators in [simplifying radicals](!/algebra/roots/simplifying). When a radical appears in a denominator, this rule helps restructure the expression.

`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Power Rule`,
    content: `When a power sits under a radical, the exponent and index interact:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The exponent $m$ becomes the numerator; the index $n$ becomes the denominator. This directly connects radicals to [rational exponents](!/algebra/roots/rational-exponents).

The same result can be computed by taking the root first, then raising to the power:

@academic[formula_callout:Power Rule
$$\\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$$]@

Both approaches yield identical results:

@academic[formula_callout:Power Rule
$$\\sqrt[3]{8^2} = 8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4$$]@

@academic[formula_callout:Power Rule
$$\\sqrt{16^3} = 16^{3/2} = \\left(\\sqrt{16}\\right)^3 = 4^3 = 64$$]@

@academic[pitfall,aside:true,width:35%:Putting the index on top
Writing $\\sqrt[3]{8^2}$ as $8^{3/2}$ swaps the two numbers and gives $\\sqrt{512} \\approx 22.6$. The exponent goes on top and the index below: $8^{2/3} = 4$.
[Read more](!#pitfall-putting-the-index-on-top)]@

Both examples are worked twice, once as a fractional power and once by taking the root first and then raising the result to the power. The two routes meet at the same number, which makes the second route a built-in check on the first.

Taking the root first also keeps the numbers small: $\\sqrt[3]{8} = 2$ and $\\sqrt{16} = 4$ are found before any power is raised, so the work never passes through $64$ or $4096$.

When the exponent and index share a common factor, the radical simplifies:

@academic[formula_callout:Power Rule
$$\\sqrt[6]{a^4} = a^{4/6} = a^{2/3} = \\sqrt[3]{a^2}$$]@

The index reduced from 6 to 3 by canceling the common factor 2. This technique appears frequently in [simplifying radicals](!/algebra/roots/simplifying).

For even indices with variables, absolute values may be needed. The [properties of radicals](!/algebra/roots/properties) page addresses when $\\sqrt{x^2} = |x|$ rather than simply $x$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Radical of a Radical`,
    content: `When one radical contains another, the indices multiply:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The nested structure collapses into a single radical whose index is the product.

@academic[formula_callout:Radical of a Radical
$$\\sqrt{\\sqrt{16}} = \\sqrt[2 \\cdot 2]{16} = \\sqrt[4]{16} = 2$$]@

Verification: $\\sqrt{16} = 4$, and $\\sqrt{4} = 2$. The result matches.

@academic[formula_callout:Radical of a Radical
$$\\sqrt[3]{\\sqrt{64}} = \\sqrt[6]{64} = 2$$]@

Verification: $\\sqrt{64} = 8$, and $\\sqrt[3]{8} = 2$. Correct.


Square roots stacked inside one another give only indices that are powers of $2$. Two square roots make a fourth root, three make an eighth root, and $k$ of them make a root of index $2^k$. A calculator with nothing but a square-root key can therefore take fourth, eighth and sixteenth roots by pressing the key again and again, but no number of presses lands on an index of $3$.

In exponent notation, this rule becomes transparent:

@academic[formula_callout:Radical of a Radical
$$\\left(a^{1/n}\\right)^{1/m} = a^{1/(mn)}$$]@

This is the power of a power rule from [powers](!/algebra/powers) — multiply the exponents. Since $\\frac{1}{n} \\cdot \\frac{1}{m} = \\frac{1}{mn}$, the indices multiply.

@academic[pitfall,aside:true,width:35%:Adding the indices of nested roots
Adding the indices turns $\\sqrt[3]{\\sqrt{64}}$ into $\\sqrt[5]{64} \\approx 2.30$. The indices multiply, $3 \\cdot 2 = 6$, so $\\sqrt[3]{\\sqrt{64}} = \\sqrt[6]{64} = 2$.
[Read more](!#pitfall-adding-the-indices-of-nested-roots)]@

Nested radicals sometimes appear in [simplifying](!/algebra/roots/simplifying) problems and when solving certain [radical equations](!/algebra/roots/equations). Recognizing the pattern allows immediate simplification.

Collapsing a nested radical takes one step: the two indices combine into a single index, and the radicand stays exactly as it was. In $\\sqrt[3]{\\sqrt{64}}$ the number $64$ never changes; only the root taken of it does.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `When Rules Apply`,
    content: `The radical rules have restrictions. Ignoring them leads to errors.

The indices must match. The product and quotient rules require the same index on all radicals involved:

@academic[formula_callout:When Rules Apply
$$\\sqrt{a} \\cdot \\sqrt[3]{b} \\neq \\sqrt[?]{ab}$$]@

To multiply radicals with different indices, convert to [rational exponents](!/algebra/roots/rational-exponents), find a common denominator, then proceed.


For even indices, radicands must be non-negative in real numbers. The [properties of radicals](!/algebra/roots/properties) page details how even and odd indices differ. This restriction applies across all the rules: the product rule requires both factors to be non-negative, the quotient rule requires a non-negative numerator and a positive denominator, and the power rule requires a non-negative base whenever the index is even.

Odd roots, by contrast, accept negative radicands and preserve the sign:

@academic[formula_callout:When Rules Apply
$$\\sqrt[n]{-a} = -\\sqrt[n]{a} \\quad (n \\text{ odd})$$]@

For example, $\\sqrt[3]{-27} = -\\sqrt[3]{27} = -3$. The negative sign passes through the radical freely when the index is odd.

Violating the even-index restrictions does not merely give a wrong answer — it produces expressions that have no real value. The expression $\\sqrt{-4}$ requires complex numbers to interpret.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Common Errors`,
    content: `@fact[roots-form-a-right-triangle]@

Certain mistakes appear repeatedly when working with radical rules.

Distributing a radical over addition:

@academic[formula_callout:Common Errors
$$\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$$]@

This is false. The radical of a sum is not the sum of radicals. Check with numbers: $\\sqrt{9 + 16} = \\sqrt{25} = 5$, but $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.

Mishandling different indices:

@academic[formula_callout:Common Errors
$$\\sqrt{2} \\cdot \\sqrt[3]{2} \\neq \\sqrt[5]{4}$$]@

Indices do not simply add. Converting to exponents: $2^{1/2} \\cdot 2^{1/3} = 2^{5/6} = \\sqrt[6]{2^5}$. The correct approach requires [rational exponent](!/algebra/roots/rational-exponents) techniques.

Ignoring domain restrictions:

@academic[formula_callout:Common Errors
$$\\sqrt{-3} \\cdot \\sqrt{-3} \\neq \\sqrt{9} = 3$$]@

Each factor on the left is non-real, although their product $(i\\sqrt{3})^2 = -3$ is real. The product rule cannot be applied because the restriction $a, b \\geq 0$ fails. This error is addressed in [radicals and complex numbers](!/complex-numbers/imaginary-numbers#2).

Dropping absolute values:

@academic[formula_callout:Common Errors
$$\\sqrt{x^2} = |x|, \\quad \\text{not } x$$]@

When $x$ might be negative, the absolute value is essential. The [properties of radicals](!/algebra/roots/properties) page explains why.`,
    before: ``,
    after: `The first two slips put an index in the wrong place: in $\\sqrt[n]{a^m} = a^{m/n}$ the index is the denominator, and the indices of nested roots multiply. The third stops one step too early, since a square root is simplified only when the number left inside has no square factor other than $1$. Cubing the answer catches the first, working from the inside out catches the second, and a look at the radicand that remains catches the third.`,
    link: '',
  },

  obj7: {
    title: `Applying the Rules`,
    content: `The radical rules enable systematic simplification. Factoring a radicand and applying the product rule extracts values from under the radical:

@academic[formula_callout:Applying the Rules
$$\\sqrt{72} = \\sqrt{36 \\cdot 2} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}$$]@

@academic[pitfall,aside:true,width:35%:Stopping before the largest square
Splitting $\\sqrt{72}$ as $\\sqrt{4 \\cdot 18} = 2\\sqrt{18}$ and stopping leaves a square inside, since $18 = 9 \\cdot 2$. The largest square factor, $36$, gives $6\\sqrt{2}$ in one step.
[Read more](!#pitfall-stopping-before-the-largest-square)]@

Extracting perfect powers, rationalizing denominators, reducing indices, and combining like radicals all follow from the rules on this page. The complete toolkit for these techniques appears in [simplifying radicals](!/algebra/roots/simplifying), and methods for adding, subtracting, and multiplying radical expressions are covered in [operations with radicals](!/algebra/roots/operations). These rules also underpin solving [radical equations](!/algebra/roots/equations), where isolating and eliminating radicals requires systematic application of these identities.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Summary of Radical Rules`,
    content: `This summary sets the four radical rules beside the exponent laws they come from. Each row is one rule: product, quotient, power and nested roots. The left column gives the rule in radical form with a worked number example, a condition where one applies, and a link to the section that explains it; the right column gives the same rule written with fractional exponents and names the exponent law behind it.

Above the rows sits the link between the two columns, a root written as an exponent. Below them a note recalls when the rules hold: the indices must match, and an even root needs a radicand that is not negative.`,
    formulaSheetAfter: `Each radical rule is an exponent law in different notation, so a forgotten rule can be rebuilt by rewriting the roots as fractional powers. The exponent form also reaches cases the radical rules cannot, such as multiplying roots with different indices.`,
    before: ``,
    after: ``,
    link: '',
  },

}


  const introContent = {
  id: "intro",
  title: "Predictable Patterns",
  content: `Radicals follow rules. A product under a radical splits into a product of radicals. A quotient under a radical splits into a quotient of radicals. Nested radicals collapse into a single radical with a combined index.

These patterns are not arbitrary — they derive from the connection between radicals and exponents. Every radical rule corresponds to an exponent law. Understanding why the rules work prevents misapplication and reveals when restrictions apply.`
}


// FAQ pass 2026-10-31: kept the three existing questions; renumbered the
// third key from obj4 to obj3 (obj3 was missing). Added the cube root from a
// square-root key (fact box and paragraph under "Radical of a Radical"),
// adding versus multiplying nested indices (pitfall under the same section)
// and taking a minus sign out of a radical (the odd-index rule under "When
// Rules Apply"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "Can you distribute a radical over addition?",
    answer: "No. $\\sqrt{a + b}$ is not $\\sqrt{a} + \\sqrt{b}$. Check it with numbers: $\\sqrt{9 + 16} = \\sqrt{25} = 5$, while $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$. The product and quotient rules cover multiplication and division only. A sum under a radical stays under it unless the whole radicand factors.",
    sectionId: "6"
  },
  obj2: {
    question: "Why doesn't $\\sqrt{-3} \\cdot \\sqrt{-3}$ equal $3$?",
    answer: "Because the product rule requires non-negative radicands and both of these fail it. Neither factor has a real value, so $\\sqrt{-3} \\cdot \\sqrt{-3} = \\sqrt{9} = 3$ is an illegal move rather than a wrong arithmetic step. This is the classic trap: the rule is not universal, and applying it outside its domain manufactures answers that look reasonable.",
    sectionId: "6"
  },
  obj3: {
    question: "Do the product and quotient rules have the same restrictions?",
    answer: "Almost. Both need matching indices, and with an even index both need non-negative radicands. The quotient rule adds one condition: its denominator must be strictly positive, not merely non-negative, since zero cannot divide. With an odd index the sign restriction disappears entirely and only the nonzero denominator remains.",
    sectionId: "5"
  },
  obj4: {
    question: "Can you find a cube root with only a square root key?",
    answer: "Not in any finite number of presses, but in the limit, yes. Stacked square roots give only indices that are powers of $2$: two presses make a fourth root, three an eighth root, and none lands on $3$. Since $\\frac{1}{3} = \\frac{1}{4} + \\frac{1}{16} + \\frac{1}{64} + \\cdots$, the endless product $\\sqrt[4]{a} \\cdot \\sqrt[16]{a} \\cdot \\sqrt[64]{a} \\cdots$ equals $\\sqrt[3]{a}$ for every $a > 0$.",
    sectionId: "4"
  },
  obj5: {
    question: "Do you add or multiply the indices of a root of a root?",
    answer: "Multiply. $\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$, because in exponent form it is a power of a power, $(a^{1/n})^{1/m} = a^{1/(mn)}$. So $\\sqrt[3]{\\sqrt{64}} = \\sqrt[6]{64} = 2$, which working from the inside confirms: $\\sqrt{64} = 8$ and $\\sqrt[3]{8} = 2$. Adding the indices would give $\\sqrt[5]{64} \\approx 2.30$, not even a whole number.",
    sectionId: "4"
  },
  obj6: {
    question: "Can you pull a minus sign out of a radical?",
    answer: "Only when the index is odd. Then $\\sqrt[n]{-a} = -\\sqrt[n]{a}$, since a negative number raised to an odd power stays negative: $\\sqrt[3]{-27} = -\\sqrt[3]{27} = -3$. With an even index the move fails, because $\\sqrt{-9}$ is not a real number at all, while $-\\sqrt{9} = -3$ is. A minus sign outside an even root makes a different expression, not a rewriting of the one inside.",
    sectionId: "5"
  }
}


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": seoData.name,
//     "description": seoData.description,
//     "url": `https://www.learnmathclass.com${seoData.url}`,
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "High School, College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Radical Rules"
//     },
//     "teaches": [
//       "Product rule for radicals",
//       "Quotient rule for radicals",
//       "Power rule and rational exponent connection",
//       "Nested radical simplification",
//       "Domain restrictions for radical rules",
//       "Common errors when applying radical rules"
//     ],
//     "keywords": keyWords.join(", "),
//     "author": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "publisher": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "datePublished": "2024-01-15",
//     "dateModified": new Date().toISOString()
//   },

//   breadcrumb: {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     "itemListElement": [
//       {
//         "@type": "ListItem",
//         "position": 1,
//         "name": "Home",
//         "item": "https://www.learnmathclass.com"
//       },
//       {
//         "@type": "ListItem",
//         "position": 2,
//         "name": "Algebra",
//         "item": "https://www.learnmathclass.com/algebra"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Roots",
//         "item": "https://www.learnmathclass.com/algebra/roots"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": seoData.name,
//         "item": `https://www.learnmathclass.com${seoData.url}`
//       }
//     ]
//   },

//   faq: {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     "mainEntity": Object.keys(faqQuestions).map(key => ({
//       "@type": "Question",
//       "name": faqQuestions[key].question,
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": faqQuestions[key].answer
//       }
//     }))
//   }
// }


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Radical Rules",
    "description": "Learn radical rules: product rule, quotient rule, power rule, and nested radicals. Understand restrictions, common errors, and connections to exponent laws.",
    "url": "https://www.learnmathclass.com/algebra/roots/radical-rules",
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
      "name": "Radical Rules"
    },
    "teaches": [
      "Product rule for radicals",
      "Quotient rule for radicals",
      "Power rule and rational exponent connection",
      "Nested radical simplification",
      "Domain restrictions for radical rules",
      "Common errors when applying radical rules",
      "Quick reference of radical rules with formulas and exponent-law origins"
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
        "name": "Radical Rules",
        "item": "https://www.learnmathclass.com/algebra/roots/radical-rules"
      }
    ]
  }
}

  const fpRootOfSum = { kind: 'pieces', svgTitle: 'sqrt(9 + x) stays below 3 + sqrt(x) for every x > 0: at x = 16 they are 5 and 7', xRange: [0, 20], yRange: [-1, 9], xStep: 2,
    pieces: [
      { fn: (x) => 3 + Math.sqrt(x), from: 0, to: 20, ends: [null, null], color: 'r', label: { text: 'y = √9 + √x', x: 9, y: 6, pos: 'nw' } },
      { fn: (x) => Math.sqrt(9 + x), from: 0, to: 20, ends: [null, null], color: 'f', label: { text: 'y = √(9 + x)', x: 9, y: Math.sqrt(18), pos: 'se' } },
    ],
    points: [{ x: 16, y: 7, label: '√9 + √16 = 7', pos: 'nw' }, { x: 16, y: 5, label: '√(9 + 16) = 5', pos: 'se' }, { x: 0, y: 3, label: 'equal only at x = 0', pos: 'se' }],
    vlines: [{ x: 16 }],
    notes: [{ x: 0.4, y: 8.4, text: 'the split version overshoots for every x > 0', pos: 'e', color: 'r' }],
    caption: '√(a + b) ≠ √a + √b: at a = 9, b = 16 the two sides are 5 and 7' };
  const conceptIntroFigures = {
    rootsTable: ciRootsTable,
  };

  const demoUnits = {
    rootOfSum: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRootOfSum),
      caption: 'The root of a sum is not the sum of roots',
      text: 'Fix a = 9 and let b = x vary. The lower curve is the true value &#8730;(9 + x); the upper curve is the split version &#8730;9 + &#8730;x = 3 + &#8730;x. They agree only at x = 0. At the section&#8217;s x = 16 the dashed line meets them at 5 and 7, and for every positive x the split version is too large.',
    }),
  };

  const radicalRuleTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four rules for radicals',
    preface: 'Each radical rule is an exponent law in disguise: an $n$-th root is the power $1/n$.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Think in exponents',
    conclusion: 'When a radical rule is in doubt, rewrite the roots as fractional powers and use the exponent laws.',
    root: { name: 'Radical rules', sub: '4 rules' },
    children: [
      { id: 'prod', name: 'Product', symbol: '$\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$', items: [ { label: 'Example', text: '$\\sqrt{12} = 2\\sqrt{3}$' } ] },
      { id: 'quot', name: 'Quotient', symbol: '$\\sqrt[n]{a/b} = \\sqrt[n]{a}/\\sqrt[n]{b}$', items: [ { label: 'Use', text: 'split a root of a fraction' } ] },
      { id: 'pow', name: 'Power', symbol: '$\\sqrt[n]{a^m} = a^{m/n}$', items: [ { label: 'Use', text: 'switch to a fractional exponent' } ] },
      { id: 'nest', name: 'Nested', symbol: '$\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$', items: [ { label: 'Use', text: 'collapse a root of a root' } ] },
    ],
  };

  // PropertySheet (obj5): radical-rule-index
  const radicalRuleIndexProperties = {
    header: {
      kicker: 'radical rules',
      title: 'Which rule holds for which index',
      lede: 'Odd roots take any radicand; even roots ask for signs first.',
    },
    labels: { property: 'Rule' },
    verdicts: {
      exact: { label: 'Always', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
      signs: { label: 'Sign condition', color: '#06357A', bg: '#e8eefc', mark: 'half' },
      none: { label: 'No real value', color: '#475569', bg: '#e2e8f0', mark: 'cross' },
    },
    subjects: [
      { id: 'even', label: 'Even index' },
      { id: 'odd', label: 'Odd index' },
    ],
    groups: [{ properties: [
      { id: 'prod', name: 'Product rule', note: '$\\sqrt[n]{a}\\,\\sqrt[n]{b} = \\sqrt[n]{ab}$', cells: {
        even: { verdict: 'signs', text: 'both factors $\\geq 0$',
          detailsLabel: 'Why', details: 'Used on negative radicands it "proves" $1 = -1$: $\\sqrt{-1} \\cdot \\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt{1} = 1$, yet squaring $\\sqrt{-1}$ gives $-1$.' },
        odd: { verdict: 'exact', text: 'any radicands' },
      } },
      { id: 'quot', name: 'Quotient rule', note: '$\\sqrt[n]{a} / \\sqrt[n]{b} = \\sqrt[n]{a/b}$', cells: {
        even: { verdict: 'signs', text: 'numerator $\\geq 0$, denominator $> 0$' },
        odd: { verdict: 'exact', text: 'any radicands' },
      } },
      { id: 'pow', name: 'Power rule', note: '$(\\sqrt[n]{a})^m = \\sqrt[n]{a^m}$', cells: {
        even: { verdict: 'signs', text: 'base $\\geq 0$' },
        odd: { verdict: 'exact', text: 'any base' },
      } },
      { id: 'neg', name: 'Negative radicand', note: '$\\sqrt[n]{-a}$', cells: {
        even: { verdict: 'none', text: '$\\sqrt{-4}$ needs complex numbers' },
        odd: { verdict: 'exact', text: '$-\\sqrt[n]{a}$, e.g. $\\sqrt[3]{-27} = -3$' },
      } },
    ] }],
    footnote: 'All three rules also need the same index on every radical: $\\sqrt{a} \\cdot \\sqrt[3]{b}$ has no single-radical form until both are written as rational exponents.',
  };

  // MistakeFix batch 5, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'putting-the-index-on-top', name: `Putting the index on top`, errorAt: 1,
        what: `A power under a radical is rewritten as a fractional exponent, and the two numbers change places: the index becomes the numerator and the exponent the denominator.`,
        wrong: [`$$\\sqrt[3]{8^2}$$`, `$$= 8^{3/2} = \\sqrt{8^3} = \\sqrt{512} \\approx 22.6$$`],
        right: [`$$\\sqrt[3]{8^2}$$`, `The exponent of the radicand is the numerator, the index is the denominator.
$$= 8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4$$`],
        why: `The index is written high, in the crook of the radical sign, so it seems to belong on top of the fraction.`,
        check: `A cube root of $8^2 = 64$ must be a number whose cube is $64$. That is $4$, since $4^3 = 64$, while $22.6^3$ is more than $11000$.` },
      { id: 'adding-the-indices-of-nested-roots', name: `Adding the indices of nested roots`, errorAt: 1,
        what: `A radical sits inside another radical, and the two indices are combined by adding them instead of multiplying them.`,
        wrong: [`$$\\sqrt[3]{\\sqrt{64}}$$`, `$$= \\sqrt[3 + 2]{64} = \\sqrt[5]{64} \\approx 2.30$$`],
        right: [`$$\\sqrt[3]{\\sqrt{64}}$$`, `The indices multiply.
$$= \\sqrt[3 \\cdot 2]{64} = \\sqrt[6]{64} = 2$$`],
        why: `Adding exponents, $a^m \\cdot a^n = a^{m+n}$, is the exponent law used most often, and it gets borrowed for a root of a root. In exponent form the step is a power of a power, $\\left(64^{1/2}\\right)^{1/3} = 64^{1/6}$, where the exponents multiply.`,
        check: `Work from the inside out. $\\sqrt{64} = 8$ and $\\sqrt[3]{8} = 2$, while $\\sqrt[5]{64}$ is not even a whole number, since $2^5 = 32$ and $3^5 = 243$.` },
      { id: 'stopping-before-the-largest-square', name: `Stopping before the largest square`, errorAt: 1,
        what: `To simplify a square root, the radicand is split into a perfect square times another factor. When the square chosen is not the largest one, the factor left inside still contains a square, and the work stops too early.`,
        wrong: [`$$\\sqrt{72}$$`, `$$= \\sqrt{4 \\cdot 18} = \\sqrt{4} \\cdot \\sqrt{18} = 2\\sqrt{18}$$`],
        right: [`$$\\sqrt{72}$$`, `Use the largest square factor of $72$, which is $36$.
$$= \\sqrt{36 \\cdot 2} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}$$`, `Starting from $2\\sqrt{18}$ also works if the splitting continues: $2\\sqrt{9 \\cdot 2} = 2 \\cdot 3\\sqrt{2} = 6\\sqrt{2}$.`],
        why: `$4$ is the first square that comes to mind, and once one square has been pulled out the expression already looks simplified.`,
        check: `Look at the number left under the radical. If it has a square factor other than $1$ (such as $4$, $9$ or $16$), the simplification is not finished. Here $18 = 9 \\cdot 2$ fails the test, and $2$ passes it.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: '$\\sqrt[n]{a} = a^{1/n}$',
    generalLabel: 'A root as an exponent',
    sides: [
      { name: 'Radical form', sub: 'the rule written with roots', tone: 'direct' },
      { name: 'Exponent form', sub: 'the exponent law it comes from', tone: 'reversed' },
    ],
    rows: [
      { op: 'Product', cells: [
        { formula: '$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$', effect: 'One root of a product splits into two roots: $\\sqrt{12} = \\sqrt{4} \\cdot \\sqrt{3} = 2\\sqrt{3}$, as in [the product rule](!#1).',
          condition: 'both roots need the same index' },
        { formula: '$(ab)^{1/n} = a^{1/n} \\cdot b^{1/n}$', effect: 'The power of a product rule, with the exponent $1/n$.' },
      ] },
      { op: 'Quotient', cells: [
        { formula: '$\\displaystyle \\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$', effect: 'A root of a fraction is the root of the top over the root of the bottom: $\\sqrt{49/16} = 7/4$, from [the quotient rule](!#2).',
          condition: '$b \\neq 0$' },
        { formula: '$\\displaystyle \\left(\\frac{a}{b}\\right)^{1/n} = \\frac{a^{1/n}}{b^{1/n}}$', effect: 'The power of a quotient rule, with the exponent $1/n$.' },
      ] },
      { op: 'Power', cells: [
        { formula: '$\\sqrt[n]{a^m} = a^{m/n}$', effect: 'The exponent goes on top and the index below: $\\sqrt[3]{8^2} = 8^{2/3} = 4$, as [the power rule](!#3) shows.',
          condition: 'the root may come first: $\\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$' },
        { formula: '$(a^m)^{1/n} = a^{m/n}$', effect: 'The power of a power rule: the exponents $m$ and $1/n$ multiply.' },
      ] },
      { op: 'Nested', cells: [
        { formula: '$\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$', effect: 'A root inside a root becomes one root whose index is the product: $\\sqrt{\\sqrt{16}} = \\sqrt[4]{16} = 2$, from [radical of a radical](!#4).' },
        { formula: '$\\left(a^{1/n}\\right)^{1/m} = a^{1/(mn)}$', effect: 'The power of a power rule again, with the exponents $1/n$ and $1/m$.' },
      ] },
    ],
    note: { label: 'When the rules hold', text: 'The indices must match, and under an even root the radicands must not be negative; [when rules apply](!#5) goes through every restriction.' },
  };

   return {
  props: {
    pageTheorems,
    pageFactData,
    formulaSummaryData,
    pitfallData,
    radicalRuleIndexProperties,
    radicalRuleTree,
    sectionsContent,
    introContent,
    obj5Table,
    obj6Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Radical Rules: Product, Quotient & Power | Learn Math Class",
      description: "Learn radical rules: product rule, quotient rule, power rule, and nested radicals. Understand restrictions, common errors, and connections to exponent laws.",
      keywords: keyWords.join(", "),
      url: "/algebra/roots/radical-rules",
      name: "Radical Rules"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = { PlaneVectors }

export default function RadicalRulesPage({ pageTheorems, pageFactData, formulaSummaryData, pitfallData,radicalRuleIndexProperties, radicalRuleTree, seoData, sectionsContent, introContent, obj5Table, obj6Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `To find √36 you can take the root at once — or split 36 as 4 · 9 and take two easier roots.`,
        content: [
          `Do the two routes always give the same answer?`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The root of a product and the product of the roots agree every time.`,
        content: [
          ciTable('rootsTable'),
          `In the last row neither root is a whole number, yet their product is exactly $4$.`,
        ],
      },
      {
        id: 'agree',
        lead: `A root of a product splits into a product of roots, and the split runs both ways.`,
        content: [
          `This rule works in both directions. A single radical can split:`,
          `@academic[formula_callout:Product Rule
$$\\sqrt{12} = \\sqrt{4 \\cdot 3} = \\sqrt{4} \\cdot \\sqrt{3} = 2\\sqrt{3}$$]@`,
          `Or separate radicals can combine:`,
          `@academic[formula_callout:Product Rule
$$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$$]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **product rule** for radicals: under a shared index, $\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$.`,
        formula: [
          `The radical of a product equals the product of the radicals, provided both radicals share the same index.`,
          <Theorem key={'thm-radical-product-rule'} id="radical-product-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
        ],
        footer: `So $\\sqrt{12} = \\sqrt{4} \\cdot \\sqrt{3} = 2\\sqrt{3}$.`,
      },
      {
        id: 'kind',
        lead: `It is the power-of-a-product rule written with roots, and it is the tool behind simplifying radicals.`,
        content: [
          `The rule derives from exponent laws. In [rational exponent](!/algebra/roots/rational-exponents) notation:`,
          `@academic[formula_callout:Product Rule
$$(ab)^{1/n} = a^{1/n} \\cdot b^{1/n}$$]@`,
          `This is the power of a product rule from [powers](!/algebra/powers), applied to fractional exponents.`,
          `The product rule is essential for [simplifying radicals](!/algebra/roots/simplifying) — factoring out perfect powers relies on splitting the radical.`,
          `Splitting works because the radicand is written as a product first. In $\\sqrt{12} = \\sqrt{4 \\cdot 3}$ the factor $4$ is a perfect square, so its root leaves the radical as the whole number $2$, while the factor $3$ stays inside.`,
          `@academic[punchline:Under a shared index, a root of a product splits into a product of roots, and that split frees perfect powers.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Even roots need non-negative radicands, and the rule covers products — never sums.`,
        content: [
          `For even indices, both $a$ and $b$ must be non-negative when working in real numbers.`,
          `Attempting to compute $\\sqrt{-2} \\cdot \\sqrt{-8}$ as $\\sqrt{16} = 4$ produces an error. Negative radicands under even roots require complex number treatment.`,
          `@academic[pitfall,aside:true,width:35%:Distributing a radical over addition
Splitting $\\sqrt{36 + 64}$ like a product gives $\\sqrt{36} + \\sqrt{64} = 14$. The rule covers products only; the sum is added first: $\\sqrt{100} = 10$.
[Read more](!#6)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the quotient and power rules, the radical of a radical, when the rules apply, common errors, applying the rules and a summary.`,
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
          <Theorem key={'thm-radical-quotient-rule'} id="radical-quotient-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-rational-exponent-two-forms'} id="rational-exponent-two-forms" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          `@academic[punchline:Under a radical the exponent goes on top and the index below, and the root may be taken before or after the power.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-nested-radicals'} id="nested-radicals" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-radical-rules-when-rules-apply-matrix'}
            id="radical-rules-when-rules-apply-matrix"
            title="When Rules Apply"
            source="/algebra/roots/radical-rules"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:The radical rules hold only for matching indices and, under even roots, non-negative radicands; outside those limits they produce false results.]@`,
          `The restrictions above, rule by rule and index by index. The even column is where every condition lives.`,
          <DiagramFrame
            key={'obj5-propsheet'}
            id="radical-rule-index"
            title="Which rule holds for which index"
            source="/algebra/roots/radical-rules"
          >
            <PropertySheet data={radicalRuleIndexProperties} />
          </DiagramFrame>,
          `With an odd index the rules never need a check, because an odd root keeps the sign of its radicand. With an even index the signs come first, and skipping that check is how the [common errors](!#6) below begin.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-rootOfSum'} dangerouslySetInnerHTML={{ __html: demoUnits.rootOfSum }} />,
          `Squaring 3 + √x gives 9 + x + 6√x: the extra 6√x is exactly what the split adds.`,
          <DiagramFrame
            key={'feature-matrix-radical-rules-common-errors-matrix'}
            id="radical-rules-common-errors-matrix"
            title="Common Errors"
            source="/algebra/roots/radical-rules"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj6-mistakes'}
            id="radical-rule-pitfalls"
            title="Common pitfalls with the radical rules"
            source="/algebra/roots/radical-rules"
            after={sectionsContent.obj6.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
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
            id="radical-rule-formula-summary"
            title="Radical rules and exponent laws"
            source="/algebra/roots/radical-rules"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="paired" />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj8-diagram'}
            id="radical-rules-tree"
            title="The four radical rules"
            source="/algebra/roots/radical-rules"
          >
            <TopDownTree data={radicalRuleTree} />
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
        title:`Radical Rules FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Radical Rules</h1>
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
    <KeyTermsCard
        id="0"
        title={sectionsContent.obj0.title}
        content={sectionsContent.obj0.content}
        after={sectionsContent.obj0.after}
        variant="light"
      />
   <br/>
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}