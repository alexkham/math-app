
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
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import powersTableDiagrams from '@/app/components/visualizations/algebra/powers/powersTableDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import powersRootsLogsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-powers-roots-logarithms'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Where exponents begin: aⁿ as repeated multiplication. The page covers the definition and notation, how the sign behaves with negative bases, and the five laws for natural exponents (product, quotient, power of a power, of a product and of a quotient), with worked examples.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="14" fill="#042C53" text-anchor="middle" font-style="italic">2&#8308;</text><text x="40" y="42" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">2 &#183; 2 &#183; 2 &#183; 2 = 16</text><text x="40" y="64" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">repeated multiplication</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Worked Examples"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Expression","features":[{"id":"c1","name":"Approach (laws used)","type":"text"},{"id":"c2","name":"Result","type":"text"}],"items":[{"id":"r1","name":"3² · 3⁵","values":{"c1":"product: 3²⁺⁵","c2":"3⁷ = 2187"}},{"id":"r2","name":"x⁸ ⁄ x³","values":{"c1":"quotient: x$^{8 - 3}$","c2":"x⁵"}},{"id":"r3","name":"(2x³)⁴","values":{"c1":"power of a product + power of a power: 2⁴ · (x³)⁴","c2":"16 x¹²"}},{"id":"r4","name":"(a²b)³ ⁄ (a⁴b²)","values":{"c1":"power of a product to numerator, then quotient per variable","c2":"a² b"}},{"id":"r5","name":"(3x² ⁄ y)³ · y⁴","values":{"c1":"power of a quotient, then quotient with y⁴","c2":"27 x⁶ y"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Sign Behavior"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Base sign","features":[{"id":"c1","name":"Exponent parity","type":"text"},{"id":"c2","name":"Sign of aⁿ","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"a > 0","values":{"c1":"even n","c2":"+","c3":"3⁴ = 81"}},{"id":"r2","name":"a > 0","values":{"c1":"odd n","c2":"+","c3":"3⁵ = 243"}},{"id":"r3","name":"a < 0","values":{"c1":"even n","c2":"+","c3":"(−2)⁴ = 16"}},{"id":"r4","name":"a < 0","values":{"c1":"odd n","c2":"−","c3":"(−2)⁵ = −32"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Multiply powers with the same base", href: "/algebra/methods#product-of-powers", desc: "Two powers of the **same** base multiplied: $x^3\\cdot x^5$, $2^4\\cdot 2$, $a^{1/2}a^{3/2}$.", level: "atomic" },
      { skill: "Divide powers with the same base", href: "/algebra/methods#quotient-of-powers", desc: "A power of a base divided by another power of the same base: $\\frac{x^7}{x^2}$, $\\frac{5^3}{5^5}$.", level: "atomic" },
      { skill: "Raise a power to a power", href: "/algebra/methods#power-of-power", desc: "A bracket with a power on it: $(x^3)^4$, $(2x)^5$, $\\left(\\frac{a}{b}\\right)^3$.", level: "atomic" },
      { skill: "Simplify expressions with exponents", href: "/algebra/methods/simplify-exponent-expressions", desc: "Combine several exponent rules into one clean answer with positive exponents.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/powers/natural-exponents')
const keyWords = [
  "natural exponents",
  "positive integer exponents",
  "exponent definition",
  "product rule exponents",
  "quotient rule exponents",
  "power of a power rule",
  "power of a product",
  "power of a quotient",
  "exponent laws",
  "multiply exponents same base",
  "divide exponents same base",
  "negative base exponent",
  "even odd exponent sign",
  "simplify exponents",
  "exponent rules algebra"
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

  // obj2 — aggregation (decision card): sign of a^n by base sign and exponent parity
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Base sign</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Exponent parity</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign of a<sup>n</sup></th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">even n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3<sup>4</sup> = 81</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">odd n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3<sup>5</sup> = 243</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">even n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">+</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−2)<sup>4</sup> = 16</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">odd n</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">−</td>
      <td style="padding: 12px 15px; color: #34495e;">(−2)<sup>5</sup> = −32</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: worked-example combinations using multiple laws
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Expression</th>
      <th style="${tableHeaders.aggregation}">Approach &nbsp;(laws used)</th>
      <th style="${tableHeaders.aggregation}">Result</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">3<sup>2</sup> · 3<sup>5</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product: 3<sup>2+5</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3<sup>7</sup> = 2187</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x<sup>8</sup> ⁄ x<sup>3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quotient: x<sup>8 − 3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>5</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(2x<sup>3</sup>)<sup>4</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power of a product + power of a power: 2<sup>4</sup> · (x<sup>3</sup>)<sup>4</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">16 x<sup>12</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(a<sup>2</sup>b)<sup>3</sup> ⁄ (a<sup>4</sup>b<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power of a product to numerator, then quotient per variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> b</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(3x<sup>2</sup> ⁄ y)<sup>3</sup> · y<sup>4</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">power of a quotient, then quotient with y<sup>4</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">27 x<sup>6</sup> y</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary: capstone collecting the five laws derived on the page
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Law</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">What it counts</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#product_rule_(exponents)" style="${linkStyle}">Product</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>3</sup> · 2<sup>4</sup> = 2<sup>7</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">total factors when joining two strings of the same base</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#quotient_rule_(exponents)" style="${linkStyle}">Quotient</a> &nbsp;(m &gt; n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>m</sup> ⁄ a<sup>n</sup> = a<sup>m−n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>5</sup> ⁄ 2<sup>3</sup> = 2<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factors left after canceling common ones</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#power_of_a_power" style="${linkStyle}">Power of a power</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a<sup>m</sup>)<sup>n</sup> = a<sup>m · n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2<sup>3</sup>)<sup>2</sup> = 2<sup>6</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">groups of groups — m factors taken n times</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#power_of_a_product" style="${linkStyle}">Power of a product</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(ab)<sup>n</sup> = a<sup>n</sup> · b<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2·3)<sup>4</sup> = 2<sup>4</sup> · 3<sup>4</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each factor in the product accumulates the exponent independently</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#power_of_a_quotient" style="${linkStyle}">Power of a quotient</a> &nbsp;(b ≠ 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">(a ⁄ b)<sup>n</sup> = a<sup>n</sup> ⁄ b<sup>n</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">(2 ⁄ 3)<sup>4</sup> = 2<sup>4</sup> ⁄ 3<sup>4</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">numerator and denominator each accumulate the exponent independently</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "Definition") — template I, naming.
    // Running instance: 2³ = 8, met with 5³ and 10⁴ in three everyday counts.
    // Old obj1 text is kept in sectionsContent.obj1, unused; its formula box,
    // fact aside, corollary box, five passages and the definition demo frame
    // with its line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciPlacesTable = ciTableOpen(['situation', 'worked out', 'result', 'written as a power']) +
      ciRow(['a cell splits in two every hour; cells after 3 hours', '2 · 2 · 2', '8', '2³'], { color: '#2563EB', cols: [3] }) +
      ciRow(['volume of a cube with 5 cm sides', '5 · 5 · 5', '125 cm³', '5³'], { shade: true, color: '#2563EB', cols: [3] }) +
      ciRow(['number of 4-digit PIN codes', '10 · 10 · 10 · 10', '10,000', '10⁴'], { last: true, color: '#2563EB', cols: [3] }) +
      '</tbody></table>'

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
## Core Concepts
 
- [Natural Exponent](!/algebra/definitions#natural_exponent) — positive integer exponent counting repeated multiplications
- [Power](!/algebra/definitions#power) — the expression $a^n$
- [Base (of a Power)](!/algebra/definitions#base_(of_a_power)) — the number being multiplied
- [Exponent](!/algebra/definitions#exponent) — the count of factors
 
## Laws Derived Here
 
- [Product Rule (Exponents)](!/algebra/definitions#product_rule_(exponents)) — $a^m \\cdot a^n = a^{m+n}$
- [Quotient Rule (Exponents)](!/algebra/definitions#quotient_rule_(exponents)) — $a^m / a^n = a^{m-n}$
- [Power of a Power](!/algebra/definitions#power_of_a_power) — $(a^m)^n = a^{mn}$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Definition`,
  content: `For a natural number $n \\geq 1$, the expression $a^n$ means the product of $n$ copies of $a$:

@academic[formula_callout:Definition
$$a^n = \\underbrace{a \\cdot a \\cdot a \\cdots a}_{n \\text{ times}}$$]@

The base $a$ can be any real number — positive, negative, or zero. The exponent $n$ counts the repetitions.

Concrete examples anchor the definition. $2^4 = 2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$. $5^3 = 5 \\cdot 5 \\cdot 5 = 125$. $(-3)^2 = (-3)(-3) = 9$. $(-3)^3 = (-3)(-3)(-3) = -27$.


The last digit of a power depends only on the last digit of the base, because only the last digits of two factors decide the last digit of their product. Running through the exponents $1, 2, 3, \\ldots$, the last digits of the powers of $2$ go $2, 4, 8, 6, 2, 4, 8, 6, \\ldots$, those of $3$ go $3, 9, 7, 1, 3, 9, 7, 1, \\ldots$, and those of $9$ alternate between $9$ and $1$. Powers of $5$ end in $5$ every time, and powers of $6$ end in $6$.

A note on convention: whether the natural numbers include $0$ varies by source. In this section, natural exponents start at $n = 1$. The case $a^0$ arises naturally from the quotient rule and is addressed on the [zero powers](!/algebra/powers/zero-powers) page; the [negative exponents](!/algebra/powers/negative-exponents) page continues the extension below $n = 0$.`,
  before: ``,
  after: ``,
  link: '',
},
  notation: {
    title: `Exponent Notation`,
    lead: `The two-slot symbol, what the superscript binds to, and which way a stack of exponents reads.`,
    entries: [
      {
        id: 'power-anatomy',
        tex: `$a^n$`,
        read: `a to the n; a squared, a cubed for n = 2, 3`,
        means: `Two slots: base below, count above — the raised position **is** the operator, as the **Definition** above spells out. The exponent $1$ is never written: $a^1 = a$.`,
        cases: `$n = 2$ reads “squared”, $n = 3$ “cubed” — geometry's area and volume speaking; from $n = 4$ it is plain “to the fourth”.`,
        alsoWritten: `@[a^n]@ with a caret in plain text and on calculators, @[a**n]@ in most programming languages — ASCII stand-ins for the superscript.`,
        confusedWith: `Multiplication. $2^3 = 8$, not $6$ — the exponent counts factors; it never multiplies the base.`,
      },
      {
        id: 'superscript-binding',
        tex: `$-2^4 \\neq (-2)^4$`,
        read: `Minus, two-to-the-fourth — versus minus-two, to the fourth`,
        means: `The superscript binds tighter than the minus sign: $-2^4 = -(2^4) = -16$. Parentheses are the only way to pull the sign into the base; the resulting even/odd sign analysis is in **Sign Behavior** below.`,
        cases: `The same binding beats multiplication: $ab^n$ is $a \\cdot (b^n)$, never $(ab)^n$.`,
        alsoWritten: `$-(2^4)$, parenthesised explicitly, where the audience might stumble.`,
        confusedWith: `Software precedence. The written convention is universal, but spreadsheets break it — Excel evaluates @[-2^2]@ as $4$, minus first. Checking algebra against a spreadsheet is a real source of sign errors.`,
      },
      {
        id: 'tower',
        tex: `$a^{b^c}$`,
        read: `a to the b-to-the-c — read from the top down`,
        means: `Stacked exponents nest from the top: $2^{3^2} = 2^9 = 512$, not $8^2 = 64$.`,
        cases: `The bottom-up reading already has its own notation — $(a^m)^n$ collapses to $a^{mn}$ by **Power of a Power** below — which is exactly why the bare tower is reserved for the top-down reading: the other one never needs it.`,
        alsoWritten: `$a^{(b^c)}$ with explicit parentheses, when the convention cannot be assumed.`,
        confusedWith: `Left-to-right evaluation — the order every other arithmetic chain follows. The tower is the standing exception.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/powers`,
    parentLabel: `Powers`,
  },
    // obj2:{
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },

    obj2: {
  title: `Sign Behavior`,
  content: `The sign of $a^n$ depends on the sign of the base and on whether the exponent is even or odd.

@academic[fact,id:positive-base-positive-power:A positive base gives a positive power
Large exponents can make numbers tiny, so a power might seem able to drop below zero. A product of positive numbers is positive, and $a^n$ is a product of $n$ positive factors.
---
builton: Power | /algebra/definitions#power
summary: $a > 0$ ⟹ $a^n > 0$.]@

$3^2 = 9$, $3^5 = 243$, $3^{100}$ is positive — no power of a positive number can be negative.

A negative base alternates. When $n$ is even, the negative signs pair off and cancel: $(-2)^4 = (-2)(-2)(-2)(-2) = 16$. When $n$ is odd, one negative sign remains unpaired: $(-2)^5 = (-2)(-2)(-2)(-2)(-2) = -32$. The rule is clean — even exponent yields positive, odd exponent yields negative.

Parentheses determine what counts as the base. The expression $(-3)^2$ squares the entire quantity $-3$, giving $(-3)(-3) = 9$. The expression $-3^2$ squares $3$ first and then negates: $-(3^2) = -9$. These are not the same number. The exponent binds to the nearest base, so without parentheses, only $3$ is raised to the power and the negative sign operates on the result.`,
  before: ``,
  after: ``,
  link: '',
},
  
    // obj3:{
  
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },

    obj3: {
  title: `The Product Rule`,
  content: `Multiplying two powers of the same base amounts to counting the total number of factors. The expression $2^3 \\cdot 2^4$ writes out as $(2 \\cdot 2 \\cdot 2)(2 \\cdot 2 \\cdot 2 \\cdot 2)$, which is $7$ copies of $2$ multiplied together: $2^7$.

The pattern generalizes to any base:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Multiplying the exponents
Treating $2^3 \\cdot 2^4$ as $2^{3 \\cdot 4} = 2^{12} = 4096$ multiplies the counts instead of adding them. There are seven factors of $2$ in all: $2^7 = 128$.
[Read more](!#pitfall-multiplying-the-exponents)]@

Three factors of $a$ followed by four more gives seven total — the exponents add. This holds for any natural numbers $m$ and $n$ and any base $a$.

The bases must match for the rule to apply. The product $2^3 \\cdot 3^4$ cannot be simplified by adding exponents, because the bases are different. No law of exponents combines $2^3 \\cdot 3^4$ into a single power — the expression stays as it is unless rewritten another way.`,
  before: ``,
  after: ``,
  link: '',
},
    // obj4:{
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },

    obj4: {
  title: `The Quotient Rule`,
  content: `Dividing two powers of the same base cancels common factors. The expression $\\frac{2^5}{2^3}$ writes out as $\\frac{2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2}{2 \\cdot 2 \\cdot 2}$. Three copies of $2$ cancel between numerator and denominator, leaving $2 \\cdot 2 = 2^2$.

The general rule subtracts exponents:`,
  contentAfterRule2: `
@academic[pitfall,aside:true,width:35%:Dividing the exponents
Simplifying $\\frac{2^6}{2^2}$ to $2^{6 \\div 2} = 2^3 = 8$ divides the counts. Two of the six factors cancel, leaving four: $2^4 = 16$.
[Read more](!#pitfall-dividing-the-exponents)]@

Five factors in the numerator minus three in the denominator leaves two — the exponent of the result is the difference.

For natural exponents, the rule requires $m > n$ to keep the result within the natural number framework. When $m = n$, the expression becomes $\\frac{a^n}{a^n} = 1$, which would correspond to $a^0$. That case lies outside the scope of natural exponents and is the first signal that the definition needs extending — a thread picked up on the [negative exponents](!/algebra/powers/negative-exponents) page.`,
  before: ``,
  after: ``,
  link: '',
},
    // obj5:{
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },
  obj5: {
  title: `Power of a Power`,
  content: `Raising a power to another power multiplies the exponents. The expression $(2^3)^2$ means $2^3 \\cdot 2^3$, which by the product rule equals $2^{3+3} = 2^6$.

The general rule follows the same logic:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Adding the exponents
Writing $(y^5)^2$ as $y^{5+2} = y^7$ uses the product rule where it does not apply. Two copies of $y^5$ hold $5 \\cdot 2$ factors: $(y^5)^2 = y^{10}$.
[Read more](!#pitfall-adding-the-exponents)]@

The outer exponent $n$ creates $n$ copies of $a^m$. The product rule then adds $m$ to itself $n$ times, producing $m \\cdot n$.

This rule applies regardless of the values of $m$ and $n$ — as long as both are natural numbers, the result is straightforward multiplication of exponents. The expression $(x^4)^3 = x^{12}$, and $(5^2)^5 = 5^{10}$.

Care is needed with notation. The expression $a^{m^n}$ is not the same as $(a^m)^n$. Stacked exponents evaluate from the top down: $a^{m^n} = a^{(m^n)}$, not $a^{mn}$. For instance, $2^{3^2} = 2^9 = 512$, while $(2^3)^2 = 2^6 = 64$.`,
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
  title: `Power of a Product`,
  content: `An exponent applied to a product distributes to each factor individually. The expression $(2 \\cdot 3)^4$ can be expanded as $(2 \\cdot 3)(2 \\cdot 3)(2 \\cdot 3)(2 \\cdot 3)$. Rearranging the factors groups all the $2$s and all the $3$s together: $(2 \\cdot 2 \\cdot 2 \\cdot 2)(3 \\cdot 3 \\cdot 3 \\cdot 3) = 2^4 \\cdot 3^4$.

The general rule:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Each factor in the product acquires the exponent independently. This extends to any number of factors: $(abc)^n = a^n b^n c^n$.

@academic[pitfall,aside:true,width:35%:Distributing the exponent over a sum
Applying the rule to $(2 + 3)^2$ gives $2^2 + 3^2 = 13$. The rule covers products only; a sum is added first: $(2 + 3)^2 = 5^2 = 25$.
[Read more](!#pitfall-distributing-the-exponent-over-a-sum)]@

The rule works because multiplication is commutative and associative — the order in which factors are grouped does not affect the product. Rewriting $(ab)(ab)(ab)$ as $(a \\cdot a \\cdot a)(b \\cdot b \\cdot b)$ is valid precisely because factors can be rearranged freely.


Read from right to left, the rule also combines powers: $a^n \\cdot b^n = (ab)^n$. With the bases $2$ and $5$ this always produces a power of ten, since $2^n \\cdot 5^n = (2 \\cdot 5)^n = 10^n$. For $n = 10$ the product $2^{10} \\cdot 5^{10} = 1024 \\cdot 9765625$ is exactly $10^{10}$, a $1$ followed by ten zeros, even though neither factor looks anything like a round number.`,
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
  title: `Power of a Quotient`,
  content: `An exponent applied to a quotient distributes to numerator and denominator separately. The expression $\\left(\\frac{2}{3}\\right)^4$ expands as $\\frac{2}{3} \\cdot \\frac{2}{3} \\cdot \\frac{2}{3} \\cdot \\frac{2}{3} = \\frac{2^4}{3^4} = \\frac{16}{81}$.

The general rule:`,
  contentAfterRule5: `
The logic mirrors the power of a product rule. Multiplying $n$ copies of $\\frac{a}{b}$ means multiplying $n$ copies of $a$ in the numerator and $n$ copies of $b$ in the denominator. The restriction $b \\neq 0$ is inherited from the requirement that the original fraction be defined.

Combined with the other rules, the power of a quotient enables simplification of complex fractional expressions. The expression $\\left(\\frac{x^2}{y^3}\\right)^4 = \\frac{x^8}{y^{12}}$, applying both the power of a quotient and the power of a power rule in a single step.`,
  before: ``,
  after: ``,
  link: '',
},
    // obj8:{
    //   title:``,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
    // },

    obj8: {
  title: `Worked Examples`,
  content: `The laws work together in practice. Simplifying expressions typically requires recognizing which rule applies at each step and applying them in sequence.

Simplify $3^2 \\cdot 3^5$. The bases match, so the product rule gives $3^{2+5} = 3^7 = 2187$.

Simplify $\\frac{x^8}{x^3}$. The quotient rule gives $x^{8-3} = x^5$.

Simplify $(2x^3)^4$. The power of a product distributes: $2^4 \\cdot (x^3)^4 = 16x^{12}$.

Simplify $\\frac{(a^2b)^3}{a^4b^2}$. Start with the numerator: $(a^2b)^3 = a^6b^3$. Then apply the quotient rule to each variable: $\\frac{a^6b^3}{a^4b^2} = a^{6-4}b^{3-2} = a^2b$.

Simplify $\\left(\\frac{3x^2}{y}\\right)^3 \\cdot y^4$. The power of a quotient gives $\\frac{3^3 x^6}{y^3} \\cdot y^4 = \\frac{27x^6 \\cdot y^4}{y^3} = 27x^6y$.

@academic[pitfall,aside:true,width:35%:Leaving the coefficient unraised
Writing $(2x^3)^4$ as $2x^{12}$ raises only the variable part. The $2$ is a factor of the product too: $2^4 x^{12} = 16x^{12}$.
[Read more](!#pitfall-leaving-the-coefficient-unraised)]@

Each step applies one law. When multiple laws are needed, working from the innermost grouping outward — simplifying parentheses first, then combining like bases — produces the cleanest path to the result.

To check results like these with your own numbers, use the [exponent calculator](!/calculators/exponent-calculator).`,
  before: ``,
  after: ``,
  link: '',
},
    obj9:{
      title:`Summary of the Five Laws`,
      content:`This summary collects the five laws of exponents derived on the page, in the order the page builds them. Each row gives the name of the law with a worked example and a link to its section, the law itself, and what it counts, since every one of them comes from counting and regrouping factors.

The first two laws join or cancel strings of the same base, and the quotient law here assumes the top exponent is the larger one. The third takes groups of groups, and the last two send the exponent to each part of a product or a quotient. Every later extension, to [zero](!/algebra/powers/zero-powers), [negative](!/algebra/powers/negative-exponents), [rational](!/algebra/powers/rational-exponents) and [irrational](!/algebra/powers/irrational-exponents) exponents, is defined to keep exactly these laws.`,
      formulaSheetAfter: `Each law is a shortcut for writing the factors out and counting them again. When a law is in doubt, expanding a small case with actual numbers settles it, and the same counting shows why the quotient law, as stated here, needs the larger exponent on top.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj16: {
      title: `Common Pitfalls`,
      content: `Five mistakes account for most wrong answers when the laws of exponents are applied. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Each slip uses the wrong law, or a law where it does not hold: a product adds exponents, a quotient subtracts them, a power of a power multiplies them, an exponent does not pass through a sum, and it does reach every factor of a product, the number included. Every check above is the same move: put in small numbers such as $1$ or $2$ and evaluate both sides.`,
      link: '',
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
  
    }
  
  }


  const introContent = {
  id: "intro",
  title: "Where Exponents Begin",
  content: `Before powers can be extended to negative, fractional, or irrational exponents, they must first be grounded in the simplest case: a positive whole number telling you how many times to multiply a base by itself. This is where the notation $a^n$ acquires its first meaning, where the [laws of exponents](!/algebra/powers/exponent-rules/) are first derived from concrete arithmetic, and where the patterns emerge that every later extension is built to preserve.`
}

// FAQ pass 2026-10-31: kept all four. Added why the quotient rule needs
// m > n here (one paragraph under the quotient rule) and the two fact boxes:
// the fifth power keeping the last digit (Definition) and the digit count of
// 2^n and 5^n (Power of a Product). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "What is the difference between $(-3)^2$ and $-3^2$?",
    answer: "Parentheses decide what the base is. $(-3)^2 = (-3)(-3) = 9$, because the whole quantity is squared. But $-3^2 = -(3^2) = -9$, because the superscript binds tighter than the minus sign, so only the $3$ is squared and the sign is applied afterwards. The same binding beats multiplication: $ab^n$ means $a \\cdot (b^n)$, never $(ab)^n$.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why does a spreadsheet evaluate @[-2^2]@ as 4?",
    answer: "Because spreadsheets break the written convention. In mathematics the superscript binds tighter than the minus, so $-2^2 = -4$; Excel applies the minus first and returns $4$. The written rule is universal, but software is not, which makes checking algebra against a spreadsheet a real source of sign errors. Write @[-(2^2)]@ when it matters.",
    sectionId: "notation"
  },
  obj3: {
    question: "What is the difference between $(a^m)^n$ and $a^{m^n}$?",
    answer: "Where the grouping sits. $(a^m)^n = a^{mn}$, so you multiply the exponents and $(2^3)^2 = 2^6 = 64$. A bare tower nests from the top instead: $2^{3^2} = 2^9 = 512$. The tower is reserved for that top-down reading precisely because the bottom-up one already collapses to $a^{mn}$ and never needs it.",
    sectionId: "5"
  },
  obj4: {
    question: "Does $2^3$ mean 2 times 3?",
    answer: "No. $2^3 = 8$, not $6$. The exponent counts factors rather than multiplying the base, so $2^3$ is $2 \\cdot 2 \\cdot 2$. The raised position is itself the operator, which is why no symbol appears between the base and the exponent. In plain text the same thing is written @[2^3]@ or @[2**3]@.",
    sectionId: "notation"
  },
  obj5: {
    question: "Why does the quotient rule require $m > n$ for natural exponents?",
    answer: "Because the answer has to stay a natural power. With $m > n$, cancelling leaves $m - n \\geq 1$ factors, as in $\\frac{2^5}{2^3} = 2^2$. With $m = n$ everything cancels to $1$, which would have to be written $a^0$, and with $m < n$ a fraction is left over. Neither has a natural exponent, the first sign that the definition needs extending to [zero powers](!/algebra/powers/zero-powers) and [negative exponents](!/algebra/powers/negative-exponents).",
    sectionId: "4"
  },
  obj6: {
    question: "Why does $n^5$ always end in the same digit as $n$?",
    answer: "Because the last digits of powers repeat in short cycles. The last digit of a power depends only on the last digit of the base, and as the exponent runs $1, 2, 3, \\ldots$ those digits cycle with length $1$, $2$ or $4$: powers of $2$ end $2, 4, 8, 6$, powers of $9$ alternate $9, 1$, powers of $5$ always end in $5$. Every cycle length divides $4$, so $n^5 = n^{1+4}$ lands back on the last digit of $n^1$, as in $7^5 = 16807$.",
    sectionId: "1"
  },
  obj7: {
    question: "How many digits do $2^n$ and $5^n$ have together?",
    answer: "Exactly $n + 1$, for every $n \\geq 1$. For $n = 10$, $2^{10} = 1024$ has four digits and $5^{10} = 9765625$ has seven, eleven in all. The reason is that $2^n \\cdot 5^n = (2 \\cdot 5)^n = 10^n$, the power of a product rule read backwards. If the two factors have $a$ and $b$ digits, their product lies strictly between $10^{a+b-2}$ and $10^{a+b}$, which forces $n = a + b - 1$.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Natural Exponents",
    "description": "Master natural exponents: definition of aⁿ, product rule, quotient rule, power of a power, power of products and quotients. Sign behavior with negative bases and worked examples.",
    "url": "https://www.learnmathclass.com/algebra/powers/natural-exponents",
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
      "name": "Natural Exponents"
    },
    "teaches": [
      "Definition of aⁿ as repeated multiplication",
      "Sign behavior with negative bases",
      "Product rule: aᵐ · aⁿ = aᵐ⁺ⁿ",
      "Quotient rule: aᵐ / aⁿ = aᵐ⁻ⁿ",
      "Power of a power: (aᵐ)ⁿ = aᵐⁿ",
      "Power of products and quotients",
      "Simplifying expressions with exponents"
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
        "name": "Natural Exponents",
        "item": "https://www.learnmathclass.com/algebra/powers/natural-exponents"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    placesTable: ciPlacesTable,
  };

  const demoUnits = {
    definition: demoUnitFrame({
      svg: powersTableDiagrams['b2-default'],
      caption: 'a&#8319; as a table: exponent, expanded product, value',
      text: 'The middle column writes each power as its repeated product, 2 &#215; 2 &#215; 2 &#215; 2 for 2&#8308;, and the right column evaluates it, 16: the exponent is nothing more than the count of factors in the middle column. Every law on this page is a statement about how those factor lists combine. Read the three columns for any base on the',
      href: '/algebra/visual-tools/powers-table',
      linkText: 'powers table',
    }),
    tenPowers: demoUnitFrame({
      svg: powersTableDiagrams['b10'],
      caption: 'Powers of 10: exponents count zeros',
      text: 'With base 10 every power is a 1 followed by as many zeros as the exponent: 10&#179; = 1,000 and 10&#8308; = 10,000. Multiplying them, 1,000 &#215; 10,000 = 10,000,000, which has 3 + 4 = 7 zeros and is the row for 10&#8311;. Adding exponents is just adding up the zeros, which is the product rule. See any base laid out on the',
      href: '/algebra/visual-tools/powers-table',
      linkText: 'powers table',
    }),
  };

  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-the-exponents', name: `Multiplying the exponents`, errorAt: 1,
        what: `Two powers of the same base are multiplied, and the exponents are multiplied as well, as if the operation between the powers passed on to the exponents.`,
        wrong: [`$$2^3 \\cdot 2^4$$`, `$$= 2^{3 \\cdot 4} = 2^{12} = 4096$$`],
        right: [`$$2^3 \\cdot 2^4$$`, `Write out the factors and count them.
$$= (2 \\cdot 2 \\cdot 2)(2 \\cdot 2 \\cdot 2 \\cdot 2) = 2^{3+4} = 2^7 = 128$$`],
        why: `The powers are being multiplied, so multiplying the exponents feels like the matching move. Multiplying exponents belongs to a different law, the power of a power $(a^m)^n$.`,
        check: `Evaluate both sides with small numbers. $2^3 \\cdot 2^4 = 8 \\cdot 16 = 128$, which is $2^7$, not $2^{12} = 4096$.` },
      { id: 'dividing-the-exponents', name: `Dividing the exponents`, errorAt: 1,
        what: `Two powers of the same base are divided, and the exponents are divided too.`,
        wrong: [`$$\\frac{2^6}{2^2}$$`, `$$= 2^{6 \\div 2} = 2^3 = 8$$`],
        right: [`$$\\frac{2^6}{2^2}$$`, `Two factors in the denominator cancel two of the six in the numerator.
$$= \\frac{2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2}{2 \\cdot 2} = 2^{6-2} = 2^4 = 16$$`],
        why: `The same pattern as with the product rule. The operation between the powers, here division, is copied onto the exponents.`,
        check: `$2^6 = 64$ and $2^2 = 4$, so the quotient is $\\frac{64}{4} = 16 = 2^4$, not $8$.` },
      { id: 'adding-the-exponents', name: `Adding the exponents`, errorAt: 1,
        what: `A power is raised to another power, and the two exponents are added, as in the product rule.`,
        wrong: [`$$(y^5)^2$$`, `$$= y^{5+2} = y^7$$`],
        right: [`$$(y^5)^2$$`, `The outer exponent counts copies of $y^5$.
$$= y^5 \\cdot y^5 = y^{5+5} = y^{10} = y^{5 \\cdot 2}$$`],
        why: `The product rule and the power of a power both involve two exponents, and with the two rules learned side by side, their operations get swapped.`,
        check: `Put $y = 2$. Then $(2^5)^2 = 32^2 = 1024 = 2^{10}$, while $2^7 = 128$.` },
      { id: 'distributing-the-exponent-over-a-sum', name: `Distributing the exponent over a sum`, errorAt: 1,
        what: `The power of a product rule, $(ab)^n = a^n b^n$, is applied to a sum inside the parentheses.`,
        wrong: [`$$(2 + 3)^2$$`, `$$= 2^2 + 3^2 = 4 + 9 = 13$$`],
        right: [`$$(2 + 3)^2$$`, `The sum is worked out first.
$$= 5^2 = 25$$`, `With letters, $(a + b)^2 = (a + b)(a + b) = a^2 + 2ab + b^2$. The wrong version loses the middle term $2ab$, here $2 \\cdot 2 \\cdot 3 = 12$, and $13 + 12 = 25$.`],
        why: `In $(ab)^n = a^n b^n$ the exponent seems to pass through the parentheses onto each letter, and the same move is tried on a sum. The rule holds for products only because factors can be regrouped freely; the terms of a sum cannot.`,
        check: `Substitute $a = b = 1$. Then $(1 + 1)^2 = 4$, but $1^2 + 1^2 = 2$.` },
      { id: 'leaving-the-coefficient-unraised', name: `Leaving the coefficient unraised`, errorAt: 1,
        what: `A product with a number in front, such as $2x^3$, is raised to a power, and only the variable part receives the exponent.`,
        wrong: [`$$(2x^3)^4$$`, `$$= 2x^{12}$$`],
        right: [`$$(2x^3)^4$$`, `Every factor of the product is raised, the number included.
$$= 2^4 \\cdot (x^3)^4 = 16x^{12}$$`],
        why: `The eye follows the variable and its exponent, and the number in front reads like a label rather than a factor of the product inside the parentheses.`,
        check: `Put $x = 1$. Then $(2 \\cdot 1^3)^4 = 2^4 = 16$, while $2 \\cdot 1^{12} = 2$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Law', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'counts', label: 'What it counts' },
    ],
    rows: [
      { name: 'Product', formula: '$a^m \\cdot a^n = a^{m+n}$', counts: 'the total factors when two strings of the same base are joined',
        sub: 'For example $2^3 \\cdot 2^4 = 2^7$; [the product rule](!#3) derives it by counting factors.' },
      { name: 'Quotient', formula: '$\\displaystyle \\frac{a^m}{a^n} = a^{m-n} \\qquad (m > n,\\; a \\neq 0)$', counts: 'the factors left after the common ones cancel',
        sub: 'For example $\\frac{2^5}{2^3} = 2^2$; [the quotient rule](!#4) cancels the shared factors.' },
      { name: 'Power of a power', formula: '$(a^m)^n = a^{m \\cdot n}$', counts: 'groups of groups: $m$ factors taken $n$ times',
        sub: 'For example $(2^3)^2 = 2^6$, as [power of a power](!#5) shows.' },
      { name: 'Power of a product', formula: '$(ab)^n = a^n \\cdot b^n$', counts: 'each factor of the product collects the exponent on its own',
        sub: 'For example $(2 \\cdot 3)^4 = 2^4 \\cdot 3^4$, from [power of a product](!#6).' },
      { name: 'Power of a quotient', formula: '$\\displaystyle \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n} \\qquad (b \\neq 0)$', counts: 'the numerator and the denominator each collect the exponent on their own',
        sub: 'For example $\\left(\\frac{2}{3}\\right)^4 = \\frac{2^4}{3^4}$, from [power of a quotient](!#7).' },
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
    obj2Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Natural Exponents: Definition & Exponent Rules | Learn Math Class",
      description: "Master natural exponents: definition of aⁿ, product rule, quotient rule, power of a power, power of products and quotients. Sign behavior with negative bases and worked examples.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/natural-exponents",
      name: "Natural Exponents"
    },
  }
}
   }

// export default function NaturalExponentsPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function NaturalExponentsPage({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj2Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template I (naming).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `You already multiply a number by itself over and over whenever something doubles, triples or repeats.`,
        content: [
          `A cell splits in two, then each half splits again, then again: after three hours there are $2 \\cdot 2 \\cdot 2 = 8$ cells. Nobody thinks of that as three separate multiplications — it is one repeated step.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The same pattern turns up in growth, in geometry and in counting.`,
        content: [
          `Each situation multiplies one number by itself a fixed number of times.`,
          ciTable('placesTable'),
        ],
      },
      {
        id: 'shared',
        lead: `What they share: one repeated factor, and a count of how many times it appears.`,
        content: [
          `Writing out $10 \\cdot 10 \\cdot 10 \\cdot 10$ quickly gets long; all that matters is which number repeats and how often. Those two numbers are exactly what a power records.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `For a natural number $n$, the [power](!/algebra/definitions#power) $a^n$ is the product of $n$ copies of $a$; $a$ is the base and $n$ the [exponent](!/algebra/definitions#exponent).`,
        formula: [
          `For a natural number $n \\geq 1$, the expression $a^n$ means the product of $n$ copies of $a$:`,
          `@academic[formula_callout:Definition
$$a^n = \\underbrace{a \\cdot a \\cdot a \\cdots a}_{n \\text{ times}}$$]@`,
        ],
        footer: `So the cells after three hours are $2^3 = 8$, the cube's volume is $5^3 = 125$, and the PIN codes number $10^4$.`,
      },
      {
        id: 'kind',
        lead: `A power is a single number, written compactly — and the base can be any real number.`,
        content: [
          `The base $a$ can be any real number — positive, negative, or zero. The exponent $n$ counts the repetitions.`,
          `Concrete examples anchor the definition. $2^4 = 2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$. $5^3 = 5 \\cdot 5 \\cdot 5 = 125$. $(-3)^2 = (-3)(-3) = 9$. $(-3)^3 = (-3)(-3)(-3) = -27$.`,
          <div key={'unit-definition'} dangerouslySetInnerHTML={{ __html: demoUnits.definition }} />,
          `The last digit of a power depends only on the last digit of the base, because only the last digits of two factors decide the last digit of their product. Running through the exponents $1, 2, 3, \\ldots$, the last digits of the powers of $2$ go $2, 4, 8, 6, 2, 4, 8, 6, \\ldots$, those of $3$ go $3, 9, 7, 1, 3, 9, 7, 1, \\ldots$, and those of $9$ alternate between $9$ and $1$. Powers of $5$ end in $5$ every time, and powers of $6$ end in $6$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What the name buys: rules that work on the count instead of on long products.`,
        content: [
          `The five laws below are bookkeeping for these lists of factors.`,
          `@academic[fact,id:first-power-is-base:The first power is the base itself
An exponent always seems to change the number. $a^n$ is a product of $n$ factors $a$. With $n = 1$ there is a single factor and nothing to multiply, so $a^1 = a$.
---
builton: Exponent | /algebra/definitions#exponent
summary: $a^1 = a$.]@`,
          `A note on convention: whether the natural numbers include $0$ varies by source. In this section, natural exponents start at $n = 1$. The case $a^0$ arises naturally from the quotient rule and is addressed on the [zero powers](!/algebra/powers/zero-powers) page; the [negative exponents](!/algebra/powers/negative-exponents) page continues the extension below $n = 0$.`,
          `The first thing the notation makes easy to see is the sign: a negative base gives alternating signs, as the section on [sign behavior](!/algebra/powers/natural-exponents#2) shows.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, sign behavior, and the product, quotient, power-of-a-power and power-of-a-product rules.`,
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
        id:'notation',
        title:sectionsContent.notation.title,
        link:``,
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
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
            current={'/algebra/powers/natural-exponents'}
          />,
        ]
    },

    // obj2: prose + sign-behavior decision aggregation table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-natural-exponents-sign-behavior-matrix'}
            id="natural-exponents-sign-behavior-matrix"
            title="Sign Behavior"
            source="/algebra/powers/natural-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-product-rule-exponents'} id="product-rule-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <div key={'unit-tenPowers'} dangerouslySetInnerHTML={{ __html: demoUnits.tenPowers }} />,
          `Any base works the same way: its factors are counted, not multiplied out.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-quotient-rule-exponents'} id="quotient-rule-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-power-of-a-power'} id="power-of-a-power" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-power-of-a-product'} id="power-of-a-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule4,
          `@academic[punchline:An exponent passes through a product to each factor, because factors can be regrouped; it never passes through a sum.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-power-of-a-quotient'} id="power-of-a-quotient" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule5,
        ]
    },

    // obj8: prose + worked-example combinations aggregation table
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-natural-exponents-worked-examples-matrix'}
            id="natural-exponents-worked-examples-matrix"
            title="Worked Examples"
            source="/algebra/powers/natural-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },

    // obj9: NEW capstone with summary table — the five laws collected
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'formula-summary'}
            id="natural-exponent-formula-summary"
            title="The five laws of exponents"
            source="/algebra/powers/natural-exponents"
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
            id="exponent-law-pitfalls"
            title="Common pitfalls with the laws of exponents"
            source="/algebra/powers/natural-exponents"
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
        title:`Natural Exponents FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Natural Exponents</h1>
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
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}