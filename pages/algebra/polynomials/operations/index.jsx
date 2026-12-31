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
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import polynomialMultiplicationDiagrams from '@/app/components/algebra/visualizers/polynomials/polynomialMultiplicationDiagrams'
import renderFunctionPlot from '@/app/utils/illustrations/functions/graphs/functionPlot'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The arithmetic of polynomials: adding, subtracting, multiplying and dividing. The page covers multiplication with FOIL and the special products, polynomial long division and synthetic division, and how the degree changes under each operation.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="20" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">(x + 2)(x &#8722; 3)</text><line x1="40" y1="25" x2="40" y2="32" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="37,32 43,32 40,36" fill="#185FA5"/><text x="40" y="46" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">x&#178; &#8722; x &#8722; 6</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">+, &#8722;, &#215;, long division</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: The Four Operations at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Core technique","type":"text"},{"id":"c2","name":"Effect on degree","type":"text"},{"id":"c3","name":"Watch out for","type":"text"}],"items":[{"id":"r1","name":"Addition","values":{"c1":"combine like terms","c2":"at most max(deg P, deg Q); less if leading terms cancel","c3":"aligning terms by matching exponent"}},{"id":"r2","name":"Subtraction","values":{"c1":"distribute the negative across every term, then combine","c2":"same as addition","c3":"negating ONLY the first term — the classic error"}},{"id":"r3","name":"Multiplication","values":{"c1":"every term × every term, then combine like terms (FOIL for binomial × binomial)","c2":"exactly deg P + deg Q","c3":"missing one of m × n products in big multiplications"}},{"id":"r4","name":"Division","values":{"c1":"long division (general) or synthetic division (linear divisors only)","c2":"deg quotient = deg P − deg Q; remainder has degree < deg Q","c3":"missing-power placeholders; remainder may be nonzero"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Synthetic Division"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"Divisor allowed","type":"text"},{"id":"c2","name":"Process","type":"text"},{"id":"c3","name":"Side benefit","type":"text"}],"items":[{"id":"r1","name":"Polynomial long division","values":{"c1":"any polynomial divisor","c2":"divide leading term, multiply, subtract; repeat until remainder degree < divisor degree","c3":"universal — works on every division problem"}},{"id":"r2","name":"Synthetic division","values":{"c1":"linear divisors of the form (x − c) only","c2":"bring down, multiply by c, add — using only coefficients","c3":"remainder equals P(c); doubles as evaluation and root testing"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Do polynomial long division", href: "/algebra/polynomials/methods/polynomial-long-division", desc: "Divide leading terms, multiply back, subtract, bring down; repeat until the degree drops.", level: "composite", here: "#6" },
      { skill: "Use synthetic division", href: "/algebra/polynomials/methods/synthetic-division", desc: "Divide by $x - r$ with coefficients only: bring down, multiply by $r$, add, repeat.", level: "composite", here: "#7" },
    ] },
    { title: "More polynomial methods", items: [
      { skill: "Add or subtract polynomials", href: "/algebra/polynomials/methods#add-subtract-polynomials", desc: "Two polynomials joined by $+$ or $-$: $(3x^2 - 2x + 5) + (x^2 + 4x - 1)$, $(3x^2 - 2x + 5) - (x^2 + 4x - 1)$.", level: "atomic" },
      { skill: "Multiply polynomials", href: "/algebra/polynomials/methods#multiply-polynomials", desc: "Two polynomials multiplied: $(x + 2)(x^2 - 3x + 1)$, $(2x - 1)(x + 4)$.", level: "atomic" },
      { skill: "Expand a special product", href: "/algebra/polynomials/methods#special-products", desc: "A binomial squared, or a sum times the matching difference: $(2x + 3)^2$, $(x - 5)^2$, $(3x + 2)(3x - 2)$.", level: "atomic" },
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
      { skill: "Use the remainder and factor theorems", href: "/algebra/polynomials/methods/remainder-theorem", desc: "The remainder of $f(x) \\div (x - r)$ is $f(r)$; remainder 0 means $(x - r)$ is a factor.", level: "composite" },
      { skill: "Find all roots of a polynomial", href: "/algebra/polynomials/methods/find-all-roots", desc: "Rational roots first, divide them out, finish with the quadratic formula; count multiplicities.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a polynomial equation", href: "/algebra/equations/methods/polynomial-equations", desc: "Factor out what you can, find a rational root, divide it out, repeat until quadratic.", level: "composite" },
    ] },
    { title: "Limit methods", items: [
      { skill: "Evaluate a limit by factoring", href: "/calculus/limits/methods/factoring-limits", desc: "A $\\frac{0}{0}$ form with polynomials: factor, cancel the vanishing factor, substitute.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/polynomials/methods", label: "All polynomial methods" },
};

// FormulaSheet (card) 2026-11-15: replaces the table obj4Table (special products: pattern, expansion); the five rows come from the table.
const specialProductsCard = {
  columns: [
    { key: 'name', label: 'Pattern', kind: 'name' },
    { key: 'formula', label: 'Expansion', kind: 'formula' },
  ],
  rows: [
    { name: 'Square of a sum', formula: '$(a + b)^2 = a^2 + 2ab + b^2$' },
    { name: 'Square of a difference', formula: '$(a - b)^2 = a^2 - 2ab + b^2$' },
    { name: 'Conjugate binomials (difference of squares)', formula: '$(a + b)(a - b) = a^2 - b^2$' },
    { name: 'Sum of cubes', formula: '$(a + b)(a^2 - ab + b^2) = a^3 + b^3$' },
    { name: 'Difference of cubes', formula: '$(a - b)(a^2 + ab + b^2) = a^3 - b^3$' },
  ],
}

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/polynomials/operations')
const keyWords = [
  "polynomial operations",
  "add polynomials",
  "subtract polynomials",
  "multiply polynomials",
  "divide polynomials",
  "polynomial long division",
  "synthetic division",
  "FOIL method",
  "combine like terms",
  "special products polynomials",
  "polynomial arithmetic",
  "degree of polynomial product",
  "polynomial quotient remainder",
  "how to multiply polynomials",
  "how to divide polynomials"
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

  // obj4 — aggregation: special product formulas (reference card)
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Pattern</th>
      <th style="${tableHeaders.aggregation}">Expansion</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square of a sum &nbsp;(a + b)<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> + 2ab + b<sup>2</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Square of a difference &nbsp;(a − b)<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> − 2ab + b<sup>2</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate binomials &nbsp;(a + b)(a − b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> − b<sup>2</sup> &nbsp;(difference of squares)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of cubes &nbsp;(a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>3</sup> + b<sup>3</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Difference of cubes &nbsp;(a − b)(a<sup>2</sup> + ab + b<sup>2</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>3</sup> − b<sup>3</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj7 — comparison: long division vs synthetic division
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Method</th>
      <th style="${tableHeaders.comparison}">Divisor allowed</th>
      <th style="${tableHeaders.comparison}">Process</th>
      <th style="${tableHeaders.comparison}">Side benefit</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial long division</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any polynomial divisor</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide leading term, multiply, subtract; repeat until remainder degree &lt; divisor degree</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">universal — works on every division problem</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Synthetic division</td>
      <td style="padding: 12px 15px; color: #34495e;">linear divisors of the form (x − c) only</td>
      <td style="padding: 12px 15px; color: #34495e;">bring down, multiply by c, add — using only coefficients</td>
      <td style="padding: 12px 15px; color: #34495e;">remainder equals P(c); doubles as evaluation and root testing</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — summary: capstone of the four operations on polynomials
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Core technique</th>
      <th style="${tableHeaders.summary}">Effect on degree</th>
      <th style="${tableHeaders.summary}">Watch out for</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combine like terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">at most max(deg P, deg Q); less if leading terms cancel</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aligning terms by matching exponent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute the negative across every term, then combine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negating ONLY the first term — the classic error</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every term × every term, then combine like terms &nbsp;(FOIL for binomial × binomial)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly deg P + deg Q</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">missing one of m × n products in big multiplications</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Division</td>
      <td style="padding: 12px 15px; color: #34495e;">long division (general) or synthetic division (linear divisors only)</td>
      <td style="padding: 12px 15px; color: #34495e;">deg quotient = deg P − deg Q; remainder has degree &lt; deg Q</td>
      <td style="padding: 12px 15px; color: #34495e;">missing-power placeholders; remainder may be nonzero</td>
    </tr>
  </tbody>
</table>
`

//     const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// ## Addition and Subtraction
 
// - [Like Terms](!/algebra/definitions#like_terms) — terms sharing the same variable and exponent; the basis of addition and subtraction
// - [Term (of a Polynomial)](!/algebra/definitions#term_(of_a_polynomial)) — each unit has a coefficient and a degree
 
// ## Multiplication
 
// - [Degree (of a Polynomial)](!/algebra/definitions#degree_(of_a_polynomial)) — degree of a product equals the sum of the input degrees
// - [Binomial](!/algebra/definitions#binomial) — multiplying two binomials is the most common multiplication task
 
// ## Division
 
// - [Polynomial Long Division](!/algebra/definitions#polynomial_long_division) — systematic division producing quotient and remainder
// - [Synthetic Division](!/algebra/definitions#synthetic_division) — shortcut for dividing by $(x - c)$ using only coefficients
// - [Remainder Theorem](!/algebra/definitions#remainder_theorem) — remainder equals $P(c)$

// ## Formulas Used on This Page

// - [Square of a Sum](!/algebra/formulas#square_of_a_sum) — $(a + b)^2 = a^2 + 2ab + b^2$
// - [Square of a Difference](!/algebra/formulas#square_of_a_difference) — $(a - b)^2 = a^2 - 2ab + b^2$
// - [Cube of a Sum](!/algebra/formulas#cube_of_a_sum) — $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$
// - [Cube of a Difference](!/algebra/formulas#cube_of_a_difference) — $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$
// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },
 

//     obj1: {
//   title: `Adding Polynomials`,
//   content: `Adding two polynomials reduces to a single principle: combine like terms. Two terms are like terms when they share the same variable raised to the same exponent — $3x^2$ and $5x^2$ are like terms, while $3x^2$ and $5x^3$ are not.

// Given $(2x^2 + 3x - 1) + (x^2 - 5x + 4)$, group the terms by degree: the $x^2$ terms are $2x^2$ and $x^2$, the $x$ terms are $3x$ and $-5x$, and the constants are $-1$ and $4$. Adding each group gives $3x^2 - 2x + 3$.

// The process works identically for any number of terms and any degree. Align terms by matching exponents, add their coefficients, and write the result. Terms with no counterpart in the other polynomial pass through unchanged — adding $x^3 + 2x$ and $3x^2 - x + 5$ produces $x^3 + 3x^2 + x + 5$, where $x^3$ and $3x^2$ each carried over directly.

// The sum of two polynomials is always a polynomial. Its degree is at most the larger of the two input degrees — and in rare cases it can be less, if the leading terms cancel. Adding $2x^3 + x - 1$ and $-2x^3 + 4x + 7$ eliminates the cubic terms entirely, leaving $5x + 6$, a polynomial of degree $1$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj2: {
//   title: `Subtracting Polynomials`,
//   content: `Subtraction follows the same logic as addition, with one extra step: distribute the negative sign across every term of the polynomial being subtracted before combining like terms.

// For $(2x^2 + 3x - 1) - (x^2 - 5x + 4)$, first negate the second polynomial: $-x^2 + 5x - 4$. Then add: $(2x^2 + 3x - 1) + (-x^2 + 5x - 4) = x^2 + 8x - 5$. Every term inside the parentheses changes sign — including terms that were already negative. The $-5x$ becomes $+5x$ and the $+4$ becomes $-4$.

// This is where most errors occur. Negating only the first term of the subtracted polynomial while leaving the rest untouched is the single most common mistake in polynomial subtraction. The expression $(5x^2 + 2x - 3) - (x^2 - 4x + 1)$ is sometimes incorrectly computed as $4x^2 - 2x - 2$ when only $x^2$ gets negated. The correct result is $4x^2 + 6x - 4$.

// Like addition, subtraction always produces a polynomial. The degree of the result is at most the larger of the two input degrees, with the same possibility of cancellation reducing it further.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
  
  

//     obj3: {
//   title: `Multiplying Polynomials`,
//   content: `Multiplication requires every term of one polynomial to be multiplied by every term of the other. For each pair, multiply the coefficients and add the exponents on matching variables, then combine like terms in the resulting expression.

// For $(x + 2)(x^2 - 3x + 1)$, distribute each term of the binomial across the trinomial. The term $x$ produces $x \\cdot x^2 = x^3$, $x \\cdot (-3x) = -3x^2$, and $x \\cdot 1 = x$. The term $2$ produces $2 \\cdot x^2 = 2x^2$, $2 \\cdot (-3x) = -6x$, and $2 \\cdot 1 = 2$. Collecting everything: $x^3 - 3x^2 + x + 2x^2 - 6x + 2$. Combining like terms gives $x^3 - x^2 - 5x + 2$.

// The degree of a product equals the sum of the degrees of the factors — always, without exception. A degree-$2$ polynomial times a degree-$3$ polynomial produces a degree-$5$ polynomial. This follows from the fact that the highest-degree terms in each factor multiply to produce the highest-degree term in the product, and no other pair of terms can reach that degree.

// The number of terms before combining can grow quickly. Multiplying an $m$-term polynomial by an $n$-term polynomial generates $m \\times n$ individual products. A binomial times a trinomial produces $6$ terms before simplification; two four-term polynomials produce $16$. Careful bookkeeping — and a systematic approach to distributing — prevents missed terms.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
    

//     obj4: {
//   title: `Special Products`,
//   content: `Certain multiplication patterns appear so frequently that recognizing them on sight saves significant work. Each is a direct consequence of distribution, but memorizing the results avoids repeating the same steps every time.

// Squaring a binomial produces a trinomial. The sum $(a + b)^2$ expands to $a^2 + 2ab + b^2$, and the difference $(a - b)^2$ expands to $a^2 - 2ab + b^2$. The middle term is always twice the product of the two original terms — a detail that connects directly to identifying perfect square trinomials when [factoring](!/algebra/polynomials/factoring).

// Multiplying conjugate binomials — a sum and a difference of the same two terms — eliminates the middle term entirely. The product $(a + b)(a - b)$ equals $a^2 - b^2$, a clean difference of squares. No linear term survives because the outer and inner products cancel.

// The cubic identities extend the same logic one degree further:

// $$(a + b)(a^2 - ab + b^2) = a^3 + b^3$$

// $$(a - b)(a^2 + ab + b^2) = a^3 - b^3$$

// Each pairs a linear factor with a quadratic factor to produce a two-term cubic. These patterns are the multiplication side of the sum and difference of cubes formulas used in factoring — the same identities read in the opposite direction.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
   
//  obj5: {
//   title: `FOIL Method`,
//   content: `FOIL is a mnemonic for multiplying two binomials: First, Outer, Inner, Last. It names the four products that arise when each term of one binomial is distributed across the other.

// For $(2x + 3)(x - 4)$, the four steps produce: First $2x \cdot x = 2x^2$, Outer $2x \cdot (-4) = -8x$, Inner $3 \cdot x = 3x$, Last $3 \cdot (-4) = -12$. Combining the middle terms gives $2x^2 - 5x - 12$.

// FOIL is nothing more than a structured way to ensure all four products are accounted for — it is a special case of the general distribution used in multiplying any two polynomials. Its value lies in speed and reliability for the specific case of two binomials, where exactly four products always arise.

// The method does not extend beyond binomials. Attempting to apply FOIL to a binomial times a trinomial, or to two trinomials, misses terms. A binomial times a trinomial requires six products, not four. For anything beyond two binomials, the full term-by-term distribution described in the previous section is the correct approach.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

  
//     obj6: {
//   title: `Polynomial Long Division`,
//   content: `Dividing one polynomial by another follows a process that mirrors numerical long division. The idea is to find a quotient and a remainder that satisfy:

// $$\\text{dividend} = (\\text{divisor} \\times \\text{quotient}) + \\text{remainder}$$

// To divide $x^3 - 2x^2 + 5x - 3$ by $x - 1$, begin by dividing the leading term of the dividend by the leading term of the divisor: $x^3 \\div x = x^2$. Multiply $x^2$ by the entire divisor: $x^2(x - 1) = x^3 - x^2$. Subtract this from the dividend to get $-x^2 + 5x - 3$. Repeat: $-x^2 \\div x = -x$, multiply $-x(x - 1) = -x^2 + x$, subtract to get $4x - 3$. One more pass: $4x \\div x = 4$, multiply $4(x - 1) = 4x - 4$, subtract to get $1$. The quotient is $x^2 - x + 4$ with remainder $1$.

// The process terminates when the degree of what remains is less than the degree of the divisor. If the remainder is zero, the divisor divides the dividend evenly — meaning the divisor is a [factor](!/algebra/polynomials/factoring) of the dividend.

// Missing powers in the dividend require placeholder terms. Dividing $x^3 + 4$ by $x + 1$ requires writing the dividend as $x^3 + 0x^2 + 0x + 4$ to keep terms aligned through each subtraction step.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
   

//     obj7: {
//   title: `Synthetic Division`,
//   content: `When the divisor is a linear binomial of the form $(x - c)$, synthetic division offers a streamlined alternative to long division. It uses only the coefficients of the dividend and the value $c$, reducing the process to a compact sequence of multiplications and additions.

// To divide $x^3 - 2x^2 + 5x - 3$ by $(x - 1)$, write the coefficients $1, -2, 5, -3$ in a row and place $c = 1$ to the left. Bring down the first coefficient: $1$. Multiply by $c$: $1 \cdot 1 = 1$. Add to the next coefficient: $-2 + 1 = -1$. Multiply by $c$: $-1 \cdot 1 = -1$. Add: $5 + (-1) = 4$. Multiply: $4 \cdot 1 = 4$. Add: $-3 + 4 = 1$. The bottom row reads $1, -1, 4, 1$ — giving a quotient of $x^2 - x + 4$ with remainder $1$, matching the long division result exactly.

// The connection to polynomial evaluation is immediate. The remainder produced by synthetic division equals $P(c)$, the value of the dividend evaluated at $x = c$. This is the Remainder Theorem in action, and it means synthetic division doubles as a fast way to compute $P(c)$ without substituting into every term. If $P(c) = 0$, then $(x - c)$ divides the polynomial evenly and $c$ is a [root](!/algebra/polynomials/roots).

// The limitation is strict: synthetic division works only for divisors of the form $(x - c)$. Dividing by $x^2 + 1$, by $2x - 3$, or by any polynomial of degree two or higher requires the full long division procedure.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
   
//     obj8: {
//   title: `Degree and Operations`,
//   content: `Each arithmetic operation affects the degree of the result in a specific, predictable way. These rules serve as both a guide during computation and a check after it.

// For addition and subtraction, the degree of the result is at most the maximum of the two input degrees. If $P(x)$ has degree $4$ and $Q(x)$ has degree $3$, then $P(x) + Q(x)$ has degree at most $4$. The "at most" matters — when the leading terms cancel, the degree drops. Adding $2x^3 + x$ and $-2x^3 + 5x^2$ produces $5x^2 + x$, a degree-$2$ result from two degree-$3$ inputs.

// For multiplication, the degree of the product equals the sum of the degrees of the factors, with no exceptions. A degree-$2$ polynomial times a degree-$3$ polynomial always produces a degree-$5$ polynomial. Leading coefficients multiply but never cancel, since neither is zero.

// For division, the degree of the quotient equals the degree of the dividend minus the degree of the divisor. Dividing a degree-$5$ polynomial by a degree-$2$ polynomial produces a degree-$3$ quotient. The remainder, if nonzero, has degree strictly less than the divisor.

// These relationships provide a quick sanity check. If multiplying two quadratics yields a degree-$3$ result, something went wrong. If dividing a cubic by a linear polynomial produces a cubic quotient, a step was missed.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
 
    
//     obj9:{
//       title:`Summary: The Four Operations at a Glance`,
//       content:`The four operations on polynomials — addition, subtraction, multiplication, and division — each follow a distinct procedure and affect the degree of the result in a predictable way. The table below collects every operation with its core technique, its degree effect, and the typical pitfall to watch for.`,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj13:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },
//     obj14:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },


//     obj15:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     }
  
//   }

// Concept introduction (section 1, "Adding Polynomials") — template C,
// failure first. Running instance: 3x² + 5x² merged correctly, 3x² + 5x³
// merged wrongly, both checked at x = 2. Old obj1 text is kept in
// sectionsContent.obj1, unused; its four passages, example and theorem box
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciMergeTable = ciTableOpen(['sum', 'merged into one term', 'sum at x = 2', 'merged term at x = 2']) +
  ciRow(['3x² + 5x²', '8x²', '12 + 20 = 32', '8 · 4 = 32']) +
  ciRow(['3x² + 5x³', '8x⁵', '12 + 40 = 52', '8 · 32 = 256'], { shade: true, last: true, color: '#a4243b', cols: [1, 3] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## Addition and Subtraction

- [Like Terms](!/algebra/definitions#like_terms) — terms sharing the same variable and exponent; the basis of addition and subtraction
- [Term (of a Polynomial)](!/algebra/definitions#term_(of_a_polynomial)) — each unit has a coefficient and a degree

## Multiplication

- [Degree (of a Polynomial)](!/algebra/definitions#degree_(of_a_polynomial)) — degree of a product equals the sum of the input degrees
- [Binomial](!/algebra/definitions#binomial) — multiplying two binomials is the most common multiplication task

## Division

- [Polynomial Long Division](!/algebra/definitions#polynomial_long_division) — systematic division producing quotient and remainder
- [Synthetic Division](!/algebra/definitions#synthetic_division) — shortcut for dividing by $(x - c)$ using only coefficients
- [Remainder Theorem](!/algebra/definitions#remainder_theorem) — remainder equals $P(c)$

## Formulas Used on This Page

- [Square of a Sum](!/algebra/formulas#square_of_a_sum) — $(a + b)^2 = a^2 + 2ab + b^2$
- [Square of a Difference](!/algebra/formulas#square_of_a_difference) — $(a - b)^2 = a^2 - 2ab + b^2$
- [Cube of a Sum](!/algebra/formulas#cube_of_a_sum) — $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$
- [Cube of a Difference](!/algebra/formulas#cube_of_a_difference) — $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$
`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `Adding Polynomials`,
    content: `Adding two polynomials reduces to a single principle: combine like terms. Two terms are like terms when they share the same variable raised to the same exponent — $3x^2$ and $5x^2$ are like terms, while $3x^2$ and $5x^3$ are not.

@academic[example:Example
Given $(2x^2 + 3x - 1) + (x^2 - 5x + 4)$, group the terms by degree: the $x^2$ terms are $2x^2$ and $x^2$, the $x$ terms are $3x$ and $-5x$, and the constants are $-1$ and $4$. Adding each group gives $3x^2 - 2x + 3$.]@

The process works identically for any number of terms and any degree. Align terms by matching exponents, add their coefficients, and write the result. Terms with no counterpart in the other polynomial pass through unchanged — adding $x^3 + 2x$ and $3x^2 - x + 5$ produces $x^3 + 3x^2 + x + 5$, where $x^3$ and $3x^2$ each carried over directly.

Adding $2x^3 + x - 1$ and $-2x^3 + 4x + 7$ eliminates the cubic terms entirely, leaving $5x + 6$, a polynomial of degree $1$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Subtracting Polynomials`,
    content: `Subtraction follows the same logic as addition, with one extra step: distribute the negative sign across every term of the polynomial being subtracted before combining like terms.

@academic[example:Example
For $(2x^2 + 3x - 1) - (x^2 - 5x + 4)$, first negate the second polynomial: $-x^2 + 5x - 4$. Then add: $(2x^2 + 3x - 1) + (-x^2 + 5x - 4) = x^2 + 8x - 5$. Every term inside the parentheses changes sign — including terms that were already negative. The $-5x$ becomes $+5x$ and the $+4$ becomes $-4$.]@

This is where most errors occur. Negating only the first term of the subtracted polynomial while leaving the rest untouched is the single most common mistake in polynomial subtraction. The expression $(5x^2 + 2x - 3) - (x^2 - 4x + 1)$ is sometimes incorrectly computed as $4x^2 - 2x - 2$ when only $x^2$ gets negated. The correct result is $4x^2 + 6x - 4$.

Like addition, subtraction always produces a polynomial. The degree of the result is at most the larger of the two input degrees, with the same possibility of cancellation reducing it further.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Multiplying Polynomials`,
    content: `Multiplication requires every term of one polynomial to be multiplied by every term of the other. For each pair, multiply the coefficients and add the exponents on matching variables, then combine like terms in the resulting expression.

@academic[example:Example
For $(x + 2)(x^2 - 3x + 1)$, distribute each term of the binomial across the trinomial. The term $x$ produces $x \\cdot x^2 = x^3$, $x \\cdot (-3x) = -3x^2$, and $x \\cdot 1 = x$. The term $2$ produces $2 \\cdot x^2 = 2x^2$, $2 \\cdot (-3x) = -6x$, and $2 \\cdot 1 = 2$. Collecting everything: $x^3 - 3x^2 + x + 2x^2 - 6x + 2$. Combining like terms gives $x^3 - x^2 - 5x + 2$.]@

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Multiplying the exponents
Multiplying the exponents as well as the coefficients turns $2x^2 \\cdot 3x^3$ into $6x^6$; at $x = 2$ that is $384$, but the product is $8 \\cdot 24 = 192$. Exponents add: $2x^2 \\cdot 3x^3 = 6x^5$.
[Read more](!#pitfall-multiplying-the-exponents)]@

A degree-$2$ polynomial times a degree-$3$ polynomial produces a degree-$5$ polynomial. This follows from the fact that the highest-degree terms in each factor multiply to produce the highest-degree term in the product, and no other pair of terms can reach that degree.

The number of terms before combining can grow quickly. Multiplying an $m$-term polynomial by an $n$-term polynomial generates $m \\times n$ individual products. A binomial times a trinomial produces $6$ terms before simplification; two four-term polynomials produce $16$. Careful bookkeeping — and a systematic approach to distributing — prevents missed terms.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Special Products`,
    content: `Certain multiplication patterns appear so frequently that recognizing them on sight saves significant work. Each is a direct consequence of distribution, but memorizing the results avoids repeating the same steps every time.

Squaring a binomial produces a trinomial:

@academic[formula_callout:Square of a Sum
$$(a + b)^2 = a^2 + 2ab + b^2$$
/algebra/formulas#square_of_a_sum]@

@academic[formula_callout:Square of a Difference
$$(a - b)^2 = a^2 - 2ab + b^2$$
/algebra/formulas#square_of_a_difference]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the middle term
Squaring each term on its own gives $(x + 3)^2 = x^2 + 9$; at $x = 1$ that is $10$, but $(1 + 3)^2 = 16$. The square keeps its middle term: $(x + 3)^2 = x^2 + 6x + 9$.
[Read more](!#pitfall-dropping-the-middle-term)]@

Squaring a binomial means multiplying it by itself: $(a + b)^2 = (a + b)(a + b)$. Distributing produces four products, $a^2$, $ab$, $ba$ and $b^2$, and the two middle ones are equal, so they combine into a single term. For the minus case, the [square of a difference visual proof](!/algebra/visual-tools/identities/square-of-difference) shows the same pieces as areas.

The middle term is always twice the product of the two original terms — a detail that connects directly to identifying perfect square trinomials when [factoring](!/algebra/polynomials/factoring).

Cubing a binomial follows the same pattern with four terms in the expansion:

@academic[formula_callout:Cube of a Sum
$$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$
/algebra/formulas#cube_of_a_sum]@

@academic[formula_callout:Cube of a Difference
$$(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$$
/algebra/formulas#cube_of_a_difference]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The coefficients $1, 3, 3, 1$ are the fourth row of Pascal&apos;s triangle — a pattern that generalizes through the binomial theorem covered in [identities](!/algebra/identities).

`,
  contentAfterRule2: `

No linear term survives because the outer and inner products cancel.

The cubic identities extend the same logic one degree further:

@academic[formula_callout:Special Products
$$(a + b)(a^2 - ab + b^2) = a^3 + b^3$$]@

@academic[formula_callout:Special Products
$$(a - b)(a^2 + ab + b^2) = a^3 - b^3$$]@

Each pairs a linear factor with a quadratic factor to produce a two-term cubic. These patterns are the multiplication side of the sum and difference of cubes formulas used in factoring — the same identities read in the opposite direction.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `FOIL Method`,
    content: `FOIL is a mnemonic for multiplying two binomials: First, Outer, Inner, Last. It names the four products that arise when each term of one binomial is distributed across the other.

@academic[example:Example
For $(2x + 3)(x - 4)$, the four steps produce: First $2x \\cdot x = 2x^2$, Outer $2x \\cdot (-4) = -8x$, Inner $3 \\cdot x = 3x$, Last $3 \\cdot (-4) = -12$. Combining the middle terms gives $2x^2 - 5x - 12$.]@


FOIL is nothing more than a structured way to ensure all four products are accounted for — it is a special case of the general distribution used in multiplying any two polynomials. Its value lies in speed and reliability for the specific case of two binomials, where exactly four products always arise.

The method does not extend beyond binomials. Attempting to apply FOIL to a binomial times a trinomial, or to two trinomials, misses terms. A binomial times a trinomial requires six products, not four. Squaring a trinomial gives nine, drawn as areas in the [square of a trinomial visual proof](!/algebra/visual-tools/identities/square-of-trinomial). For anything beyond two binomials, the full term-by-term distribution described in the previous section is the correct approach.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Polynomial Long Division`,
    content: `Dividing one polynomial by another follows a process that mirrors numerical long division. The idea is to find a quotient and a remainder that satisfy:

@academic[formula_callout:Polynomial Long Division
$$\\text{dividend} = (\\text{divisor} \\times \\text{quotient}) + \\text{remainder}$$]@

@academic[example:Example
To divide $x^3 - 2x^2 + 5x - 3$ by $x - 1$, begin by dividing the leading term of the dividend by the leading term of the divisor: $x^3 \\div x = x^2$. Multiply $x^2$ by the entire divisor: $x^2(x - 1) = x^3 - x^2$. Subtract this from the dividend to get $-x^2 + 5x - 3$. Repeat: $-x^2 \\div x = -x$, multiply $-x(x - 1) = -x^2 + x$, subtract to get $4x - 3$. One more pass: $4x \\div x = 4$, multiply $4(x - 1) = 4x - 4$, subtract to get $1$. The quotient is $x^2 - x + 4$ with remainder $1$.]@

The process terminates when the degree of what remains is less than the degree of the divisor.

@academic[fact,id:zero-remainder-means-factor:A zero remainder means a factor
Division usually leaves something over. When the remainder is $0$, the division shows more than a quotient: $a(x) = q(x)b(x)$, so the divisor $b(x)$ is a factor of $a(x)$.
---
builton: Polynomial long division | /algebra/definitions#polynomial_long_division
builton: Factoring | /algebra/definitions#factoring
summary: Remainder $0$ means the divisor is a factor of the dividend.]@

Missing powers in the dividend require placeholder terms. Dividing $x^3 + 4$ by $x + 1$ requires writing the dividend as $x^3 + 0x^2 + 0x + 4$ to keep terms aligned through each subtraction step.

To divide your own polynomials by long or synthetic division with each step shown, use the [polynomial calculator](!/algebra/calculators/polynomial).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Synthetic Division`,
    content: `When the divisor is a linear binomial of the form $(x - c)$, synthetic division offers a streamlined alternative to long division. It uses only the coefficients of the dividend and the value $c$, reducing the process to a compact sequence of multiplications and additions.


@academic[example:Example
To divide $x^3 - 2x^2 + 5x - 3$ by $(x - 1)$, write the coefficients $1, -2, 5, -3$ in a row and place $c = 1$ to the left. Bring down the first coefficient: $1$. Multiply by $c$: $1 \\cdot 1 = 1$. Add to the next coefficient: $-2 + 1 = -1$. Multiply by $c$: $-1 \\cdot 1 = -1$. Add: $5 + (-1) = 4$. Multiply: $4 \\cdot 1 = 4$. Add: $-3 + 4 = 1$. The bottom row reads $1, -1, 4, 1$ — giving a quotient of $x^2 - x + 4$ with remainder $1$, matching the long division result exactly.]@

The connection to polynomial evaluation is immediate.

`,
  contentAfterRule3: `

@academic[pitfall,aside:true,width:35%:Using the wrong sign for c
Dividing $x^3 - 2x^2 + 5x - 3$ by $x + 1$ with $c = 1$ actually divides by $x - 1$ and returns remainder $1 = P(1)$. Since $x + 1 = x - (-1)$, use $c = -1$: quotient $x^2 - 3x + 8$, remainder $-11$.
[Read more](!#pitfall-using-the-wrong-sign-for-c)]@

This is the Remainder Theorem in action, and it means synthetic division doubles as a fast way to compute $P(c)$ without substituting into every term. If $P(c) = 0$, then $(x - c)$ divides the polynomial evenly and $c$ is a [root](!/algebra/polynomials/roots).

The limitation is strict: synthetic division works only for divisors of the form $(x - c)$. Dividing by $x^2 + 1$, or by any polynomial of degree two or higher, requires the full long division procedure. A divisor like $2x - 3$ is usually handled by long division too, though synthetic division with $c = \\frac{3}{2}$ also works once its quotient is divided by $2$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Degree and Operations`,
    content: `Each arithmetic operation affects the degree of the result in a specific, predictable way. These rules serve as both a guide during computation and a check after it.

For addition and subtraction, the degree of the result is at most the maximum of the two input degrees. If $P(x)$ has degree $4$ and $Q(x)$ has degree $3$, then $P(x) + Q(x)$ has degree at most $4$. The "at most" matters — when the leading terms cancel, the degree drops. Adding $2x^3 + x$ and $-2x^3 + 5x^2$ produces $5x^2 + x$, a degree-$2$ result from two degree-$3$ inputs.

For multiplication, the degree of the product equals the sum of the degrees of the factors, with no exceptions. A degree-$2$ polynomial times a degree-$3$ polynomial always produces a degree-$5$ polynomial. Leading coefficients multiply but never cancel, since neither is zero.

For division, the degree of the quotient equals the degree of the dividend minus the degree of the divisor. Dividing a degree-$5$ polynomial by a degree-$2$ polynomial produces a degree-$3$ quotient. The remainder, if nonzero, has degree strictly less than the divisor.

These relationships provide a quick sanity check. If multiplying two quadratics yields a degree-$3$ result, something went wrong. If dividing a cubic by a linear polynomial produces a cubic quotient, a step was missed.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Summary: The Four Operations at a Glance`,
    content: `The four operations on polynomials — addition, subtraction, multiplication, and division — each follow a distinct procedure and affect the degree of the result in a predictable way. The table below collects every operation with its core technique, its degree effect, and the typical pitfall to watch for.`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page by family, with the plus form of each pair on the left and the minus form on the right. Every family carries a line on where its formulas come from, linked to the section, and every formula a short note on what to watch for. The buttons above the cards show one family at a time.

The squares and cubes of a binomial expand into fixed patterns of terms. The third family runs the other way, multiplying out to a plain sum or difference of two cubes. The last card is the relation that long division of polynomials produces: divisor times quotient, plus the remainder, gives back the dividend.`,
    before: ``,
    after: `Knowing these patterns by sight saves a full expansion every time they appear, and read backwards they become factoring formulas. The division relation doubles as a check: multiplying the quotient by the divisor and adding the remainder must give back the original polynomial.`,
    link: '',
  },
  obj16: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for most wrong answers in polynomial arithmetic. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Three of the four checks are the same move: substitute a small value such as $x = 1$ or $x = 2$ into the original expression and into the result, and compare. Two expressions that are equal as polynomials agree at every value, so a single mismatch proves the working wrong. For division, the Remainder Theorem gives the same kind of test: the remainder must equal the dividend evaluated where the divisor is zero.`,
    link: '',
  },

  obj10: { title: ``, content: ``, before: ``, after: ``, link: '' },
  obj11: { title: ``, content: ``, before: ``, after: ``, link: '' },
  obj12: { title: ``, content: ``, before: ``, after: ``, link: '' },
  obj13: { title: ``, content: ``, before: ``, after: ``, link: '' },
  obj14: { title: ``, content: ``, before: ``, after: ``, link: '' },
  obj15: { title: ``, content: ``, before: ``, after: ``, link: '' }

}



  const introContent = {
  id: "intro",
  title: "The Arithmetic of Polynomials",
  content: `Numbers have addition, subtraction, multiplication, and division — and so do polynomials. The same four operations that govern ordinary arithmetic extend naturally to polynomial expressions, each with its own set of rules governing how terms interact, how degrees change, and what form the result takes.

Some of these operations are simple: adding polynomials amounts to collecting like terms. Others demand more care — polynomial long division mirrors its numerical counterpart but requires tracking multiple terms across multiple steps. Together, these operations provide the machinery behind [factoring](!/algebra/polynomials/factoring), solving [polynomial equations](!/algebra/polynomials/roots), and simplifying complex algebraic expressions.`
}

// FAQ pass 2026-10-31: kept the three questions. Added FOIL on longer
// factors (one paragraph under "FOIL Method"), the three-product shortcut
// (fact box under FOIL) and the fewest multiplications to evaluate a
// polynomial (fact box under synthetic division). No heading asks them.
const faqQuestions = {
  obj1: {
    question: "Why isn't $(5x^2 + 2x - 3) - (x^2 - 4x + 1)$ equal to $4x^2 - 2x - 2$?",
    answer: "Because the minus sign has to reach every term in the second bracket, not just the first. Negating fully gives $-x^2 + 4x - 1$, so the sum is $4x^2 + 6x - 4$. Terms that were already negative flip too: the $-4x$ becomes $+4x$. Negating only the leading term is the single most common error in polynomial subtraction.",
    sectionId: "2"
  },
  obj2: {
    question: "Can adding two cubics produce a quadratic?",
    answer: "Yes, when the leading terms cancel. Adding $2x^3 + x$ to $-2x^3 + 5x^2$ gives $5x^2 + x$, a degree-two result from two degree-three inputs. That is why the rule for sums says the degree is at most the larger input degree. Multiplication never behaves this way: degrees add exactly, since neither leading coefficient is zero.",
    sectionId: "8"
  },
  obj3: {
    question: "How do you handle missing terms in polynomial long division?",
    answer: "Write them in with zero coefficients so the columns line up. Dividing $x^3 + 4$ by $x + 1$ means treating the dividend as $x^3 + 0x^2 + 0x + 4$. A missing power is a zero coefficient rather than an absent slot, and leaving the gap open causes terms to misalign during the subtraction steps and corrupts the quotient.",
    sectionId: "6"
  },
  obj4: {
    question: "Does FOIL work for a binomial times a trinomial?",
    answer: "No, FOIL only names the four products of two binomials. A binomial times a trinomial needs six products, so FOIL misses two of them. For $(x + 2)(x^2 - 3x + 1)$, distribute each term of the binomial across all three terms of the trinomial, then combine like terms to get $x^3 - x^2 - 5x + 2$. In general an $m$-term polynomial times an $n$-term one gives $m \\times n$ products.",
    sectionId: "5"
  },
  obj5: {
    question: "Can two binomials be multiplied with fewer than four multiplications?",
    answer: "Yes, three are enough. In $(ax + b)(cx + d)$ the middle coefficient $ad + bc$ equals $(a + b)(c + d) - ac - bd$, and $ac$ and $bd$ are needed anyway for the first and last terms. For $(2x + 3)(x - 4)$ that is $(2 + 3)(1 - 4) - 2 - (-12) = -5$, the middle coefficient of $2x^2 - 5x - 12$. Applied over and over, this trick (Karatsuba, 1960) multiplies huge numbers faster than school long multiplication.",
    sectionId: "5"
  },
  obj6: {
    question: "How many multiplications does it take to evaluate a polynomial?",
    answer: "Only $n$ for a polynomial of degree $n$, using synthetic division. Each step is one multiplication by $c$ and one addition, and by the Remainder Theorem the last number is $P(c)$: for $x^3 - 2x^2 + 5x - 3$ at $c = 1$, three of each give $1$. V. Pan proved in 1966 that, for coefficients not known in advance, no method can use fewer multiplications. The same scheme is often called Horner's method.",
    sectionId: "7"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Operations on Polynomials",
    "description": "Learn polynomial operations: adding, subtracting, multiplying, dividing polynomials. Master FOIL, special products, polynomial long division, synthetic division, and degree rules.",
    "url": "https://www.learnmathclass.com/algebra/polynomials/operations",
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
      "name": "Polynomial Operations"
    },
    "teaches": [
      "Adding polynomials by combining like terms",
      "Subtracting polynomials with sign distribution",
      "Multiplying polynomials term by term",
      "Special products and FOIL method",
      "Polynomial long division",
      "Synthetic division for linear divisors",
      "How operations affect polynomial degree"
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
        "name": "Operations",
        "item": "https://www.learnmathclass.com/algebra/polynomials/operations"
      }
    ]
  },
}


 

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpCancelDegree = {
    kind: 'sum', svgTitle: '(2x^3 + x) + (-2x^3 + 5x^2) = 5x^2 + x: the cubic terms cancel', f: (x) => 2 * x ** 3 + x, g: (x) => -2 * x ** 3 + 5 * x * x, x0: 1,
    xRange: [-1.5, 2], yRange: [-10, 22], yStep: 4,
    fLabel: { text: '2x³ + x', x: 1.55 }, gLabel: { text: '−2x³ + 5x²', x: -1.45 }, sumLabel: { text: 'sum: 5x² + x', x: 1.75, y: 21 },
    caption: 'Two cubics add up to a quadratic: the x³ terms cancel',
  };
  const fpRemainder = { kind: 'pieces', svgTitle: 'x^3 - 2x^2 + 5x - 3 = (x - 1)(x^2 - x + 4) + 1', xRange: [-1, 3], yRange: [-8, 14],
    pieces: [
      { fn: (x) => (x - 1) * (x * x - x + 4), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-1, 3]] },
      { fn: (x) => x ** 3 - 2 * x * x + 5 * x - 3, from: -1, to: 3, ends: [null, null], color: 'f', label: { text: 'P(x)', x: 2.3, y: 10.2, pos: 'w' } },
    ],
    points: [{ x: 1, y: 1, label: 'P(1) = 1: the remainder', pos: 'nw' }],
    notes: [{ x: -0.9, y: 12, text: 'x³ − 2x² + 5x − 3 = (x − 1)(x² − x + 4) + 1', pos: 'e' },
      { x: 1.3, y: -4, text: 'dashed: (x − 1)(x² − x + 4)', pos: 'e', color: 'g' }],
    caption: 'Dividend = divisor × quotient + remainder: the gap is 1 everywhere' };

  const conceptIntroFigures = {
    mergeTable: ciMergeTable,
  };

  const demoUnits = {
    multiply: demoUnitFrame({
      svg: polynomialMultiplicationDiagrams['ps-3x2'],
      caption: '(x&#178; &#8722; 3x + 2)(2x + 5): six cells, four buckets',
      text: 'Three terms times two terms fill a 3 &#215; 2 grid of six products, and the like-term buckets sort them by degree: 2x&#179;, then 5x&#178; &#8722; 6x&#178;, then &#8722;15x + 4x, then 10. Multiplying coefficients and adding exponents happens once per cell; combining like terms happens once per bucket. Fill a grid of any size on the',
      href: '/algebra/visual-tools/polynomial-multiplication',
      linkText: 'polynomial multiplication visualizer',
    }),
    special: demoUnitFrame({
      svg: polynomialMultiplicationDiagrams['ps-cubes'],
      caption: '(x + 1)(x&#178; &#8722; x + 1): the middle buckets cancel',
      text: 'The six cells deliver x&#179;, &#8722;x&#178; + x&#178;, x &#8722; x and 1, and the two middle buckets sum to zero, leaving x&#179; + 1: the sum-of-cubes pattern is a grid whose cross terms cancel. Every special product is a grid with a memorable cancellation. Watch the buckets empty on the',
      href: '/algebra/visual-tools/polynomial-multiplication',
      linkText: 'polynomial multiplication visualizer',
    }),
    foil: demoUnitFrame({
      svg: polynomialMultiplicationDiagrams['ps-foil'],
      caption: 'First, Outer, Inner, Last: the four cells of (x + 2)(x + 3)',
      text: 'The mnemonic names the four cells of a 2 &#215; 2 grid in a fixed order: First is the top-left x&#178;, Outer and Inner are the two x-cells that combine to 5x, Last is the constant 6. FOIL is the grid method for binomials, and it does not extend to longer factors, while the grid does. Compare FOIL with a 3 &#215; 2 grid on the',
      href: '/algebra/visual-tools/polynomial-multiplication',
      linkText: 'polynomial multiplication visualizer',
    }),
    remainder: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRemainder),
      caption: 'The remainder on the graph',
      text: 'The section\'s division of x&#179; &#8722; 2x&#178; + 5x &#8722; 3 by x &#8722; 1 gives quotient x&#178; &#8722; x + 4 and remainder 1. The dashed curve is divisor times quotient, (x &#8722; 1)(x&#178; &#8722; x + 4); the solid curve is the dividend. They differ by exactly 1 at every x, and at x = 1, where the divisor is zero, the dividend\'s value P(1) = 1 is the remainder itself.',
    }),
    cancel: demoUnitFrame({
      svg: renderFunctionPlot(fpCancelDegree),
      caption: 'When leading terms cancel',
      text: 'The section\'s 2x&#179; + x and &#8722;2x&#179; + 5x&#178; are both cubics, but their sum is 5x&#178; + x, a parabola: the leading terms 2x&#179; and &#8722;2x&#179; cancel. At x = 1 the bars show the sum point by point, 3 + 3 = 6. This is why the degree of a sum is only at most the larger degree.',
    }),
  };

  const polyOpTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four operations on polynomials',
    preface: 'Each operation has its own rule, and each tells you something about the degree of the result.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Degree is the bookkeeping',
    conclusion: 'Sums keep the degree at most the larger one, products add the degrees, and division leaves a remainder of lower degree than the divisor.',
    root: { name: 'Polynomial operations', sub: '4 operations' },
    children: [
      { id: 'add', name: 'Add', items: [ { label: 'Rule', text: 'combine like terms' }, { label: 'Degree', text: 'at most the larger degree' } ] },
      { id: 'sub', name: 'Subtract', items: [ { label: 'Rule', text: 'distribute the negative over every term' } ] },
      { id: 'mul', name: 'Multiply', items: [ { label: 'Rule', text: 'every term times every term' }, { label: 'Degree', text: 'the sum of the degrees' } ] },
      { id: 'div', name: 'Divide', items: [ { label: 'Rule', text: 'long or synthetic division' }, { label: 'Remainder', text: 'degree below the divisor' } ] },
    ],
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'negating-only-the-first-term', name: `Negating only the first term`, errorAt: 1,
        what: `In a subtraction, the minus sign in front of the parentheses is applied to the first term of the subtracted polynomial only, and the remaining terms are copied with their original signs.`,
        wrong: [`$$(2x^2 + 3x - 1) - (x^2 - 5x + 4)$$`, `$$= 2x^2 + 3x - 1 - x^2 - 5x + 4$$
$$= x^2 - 2x + 3$$`],
        right: [`$$(2x^2 + 3x - 1) - (x^2 - 5x + 4)$$`, `Every term of the second polynomial changes sign, so it becomes $-x^2 + 5x - 4$.`, `$$(2x^2 + 3x - 1) + (-x^2 + 5x - 4)$$
$$= x^2 + 8x - 5$$`],
        why: `Removing parentheses after a plus sign changes nothing, and the same habit is carried over to a minus sign, which then seems to belong only to the term written next to it.`,
        check: `Substitute a value. At $x = 1$ the original is $(2 + 3 - 1) - (1 - 5 + 4) = 4 - 0 = 4$. The wrong result gives $1 - 2 + 3 = 2$; the right one gives $1 + 8 - 5 = 4$.` },
      { id: 'multiplying-the-exponents', name: `Multiplying the exponents`, errorAt: 1,
        what: `When two terms are multiplied, the exponents of the variable are multiplied too, in the same way as the coefficients.`,
        wrong: [`$$2x^2 \\cdot 3x^3$$`, `$$= 6x^6$$`],
        right: [`$$2x^2 \\cdot 3x^3$$`, `The coefficients multiply and the exponents add, because $x^2 \\cdot x^3$ is $(x \\cdot x)(x \\cdot x \\cdot x)$, five factors of $x$.
$$= (2 \\cdot 3)x^{2 + 3} = 6x^5$$`],
        why: `The coefficients really are multiplied, and the exponents sit right beside them, so the same operation gets applied to both.`,
        check: `Substitute $x = 2$. The product is $2 \\cdot 2^2 \\cdot 3 \\cdot 2^3 = 8 \\cdot 24 = 192$, which matches $6 \\cdot 2^5 = 192$ but not $6 \\cdot 2^6 = 384$. The degree rule gives the same signal: terms of degree $2$ and $3$ multiply to a term of degree $5$.` },
      { id: 'dropping-the-middle-term', name: `Dropping the middle term`, errorAt: 1,
        what: `A binomial is squared by squaring each of its two terms, as if the exponent could be handed out over the sum.`,
        wrong: [`$$(x + 3)^2$$`, `$$= x^2 + 3^2 = x^2 + 9$$`],
        right: [`$$(x + 3)^2$$`, `Write the square as a product and distribute.
$$= (x + 3)(x + 3) = x^2 + 3x + 3x + 9$$
$$= x^2 + 6x + 9$$`],
        why: `An exponent does distribute over a product, $(ab)^2 = a^2b^2$, and the same move is carried over to a sum, where it does not hold.`,
        check: `Substitute $x = 1$. The original gives $(1 + 3)^2 = 16$; the wrong form gives $1 + 9 = 10$, the right one $1 + 6 + 9 = 16$. Counting products works too: a binomial times a binomial makes four products, and $x^2 + 9$ accounts for only two of them.` },
      { id: 'using-the-wrong-sign-for-c', name: `Using the wrong sign for c`, errorAt: 0,
        what: `Synthetic division needs the divisor in the form $x - c$. For a divisor such as $x + 1$, the number $1$ is read off directly and used as $c$.`,
        wrong: [`Dividing $x^3 - 2x^2 + 5x - 3$ by $x + 1$ with $c = 1$ gives the bottom row $1, -1, 4, 1$, that is, quotient $x^2 - x + 4$ and remainder $1$. This is the division by $x - 1$ from the section above.`],
        right: [`$x + 1 = x - (-1)$, so $c = -1$. Bring down $1$; then $1 \\cdot (-1) = -1$ and $-2 + (-1) = -3$; then $-3 \\cdot (-1) = 3$ and $5 + 3 = 8$; then $8 \\cdot (-1) = -8$ and $-3 + (-8) = -11$. The bottom row $1, -3, 8, -11$ gives quotient $x^2 - 3x + 8$ and remainder $-11$.`],
        why: `The divisor shows $+1$, and the number placed to the left of the row is copied from it without first rewriting the divisor as $x - c$.`,
        check: `By the Remainder Theorem, the remainder must equal the dividend evaluated where the divisor is zero. Here $P(-1) = -1 - 2 - 5 - 3 = -11$. Multiplying back also works: $(x + 1)(x^2 - 3x + 8) - 11 = x^3 - 2x^2 + 5x - 3$.` },
    ],
  };

  // Formula Summary 2026-11-05: the page's own formula boxes, unchanged.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'squares', name: 'Squares', sub: 'A binomial times itself, from [special products](!#4).', pairs: [
        [{ formula: '$(a + b)^2 = a^2 + 2ab + b^2$', text: 'The middle term is twice the product of the two terms.' },
         { formula: '$(a - b)^2 = a^2 - 2ab + b^2$', text: 'The same, with a minus sign on the middle term only.' }],
      ] },
      { id: 'cubes', name: 'Cubes', sub: 'A binomial raised to the third power, also in [special products](!#4).', pairs: [
        [{ formula: '$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$', text: 'Four terms with coefficients $1, 3, 3, 1$.' },
         { formula: '$(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$', text: 'The signs alternate, starting with plus.' }],
      ] },
      { id: 'sumcubes', name: 'Sum and difference of cubes', sub: 'Products that collapse to two cubes, the reverse of the cube factorings in [special products](!#4).', pairs: [
        [{ formula: '$(a + b)(a^2 - ab + b^2) = a^3 + b^3$', text: 'Every middle term cancels, leaving a sum of cubes.' },
         { formula: '$(a - b)(a^2 + ab + b^2) = a^3 - b^3$', text: 'The same cancellation, leaving a difference of cubes.' }],
      ] },
      { id: 'division', name: 'Division', sub: 'The relation [polynomial long division](!#6) is built to satisfy.', pairs: [
        [{ formula: '$\\text{dividend} = (\\text{divisor} \\times \\text{quotient}) + \\text{remainder}$', text: 'The division stops when the remainder has a lower degree than the divisor.' }, ''],
      ] },
    ],
  };

  // Procedure rollout 2026-11-14: FOIL, one product at a time (obj5).
  const foilSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(2x + 3)(x - 4)$',
      rows: [
        { step: 'First: multiply the first terms', example: '$2x \\cdot x = 2x^2$' },
        { step: 'Outer: multiply the outer terms', example: '$2x \\cdot (-4) = -8x$' },
        { step: 'Inner: multiply the inner terms', example: '$3 \\cdot x = 3x$' },
        { step: 'Last: multiply the last terms', example: '$3 \\cdot (-4) = -12$' },
        { step: 'Combine the middle terms', example: '$2x^2 - 5x - 12$' },
      ],
    },
  };

  const longDivisionSteps = {
    loop: {
      label: 'Long division',
      repeat: 'until the degree drops below the divisor',
      steps: [
        { text: 'Write the dividend and the divisor' },
        { text: 'Divide the leading term of what remains by the leading term of the divisor', repeat: true },
        { text: 'Multiply the result by the entire divisor', repeat: true },
        { text: 'Subtract', repeat: true },
        { text: 'Stop when the degree of what remains is less than the degree of the divisor', repeat: true, test: true },
        { text: 'Read off the quotient and the remainder', output: true },
      ],
    },
    run: {
      label: '$(x^3 - 2x^2 + 5x - 3) \\div (x - 1)$',
      vars: [
        { key: 'q', label: 'quotient' },
        { key: 'r', label: 'remains' },
      ],
      start: { r: '$x^3 - 2x^2 + 5x - 3$' },
      startNote: 'The dividend is $x^3 - 2x^2 + 5x - 3$ and the divisor is $x - 1$.',
      passes: [
        {
          steps: [
            { set: { q: '$x^2$' }, note: '$x^3 \\div x = x^2$.' },
            { note: '$x^2(x - 1) = x^3 - x^2$.' },
            { set: { r: '$-x^2 + 5x - 3$' }, note: 'Subtracting leaves $-x^2 + 5x - 3$.' },
            { note: 'Degree $2$ is not less than degree $1$, so repeat.' },
          ],
          row: ['$x^2$','$x^3 - x^2$', '$-x^2 + 5x - 3$'],
        },
        {
          steps: [
            { set: { q: '$x^2 - x$' }, note: '$-x^2 \\div x = -x$.' },
            { note: '$-x(x - 1) = -x^2 + x$.' },
            { set: { r: '$4x - 3$' }, note: 'Subtracting leaves $4x - 3$.' },
            { note: 'Degree $1$ is not less than degree $1$, so repeat.' },
          ],
          row: ['$-x$','$-x^2 + x$', '$4x - 3$'],
        },
        {
          steps: [
            { set: { q: '$x^2 - x + 4$' }, note: '$4x \\div x = 4$.' },
            { note: '$4(x - 1) = 4x - 4$.' },
            { set: { r: '$1$' }, note: 'Subtracting leaves $1$.' },
            { note: 'Degree $0$ is less than degree $1$, so stop.' },
          ],
          row: ['$4$','$4x - 4$', '$1$'],
        },
      ],
      tableLabel: 'One row per pass',
      columns: ['Quotient term', 'Multiply', 'Remains'],
      result: 'Quotient $x^2 - x + 4$, remainder $1$',
      resultNote: 'The quotient is $x^2 - x + 4$ with remainder $1$.',
    },
  };

  return {
  props:{
    pageTheorems,
    longDivisionSteps,
    foilSteps,
    formulaSummaryData,
    pitfallData,
    polyOpTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Polynomial Operations: Add, Subtract, Multiply, Divide | Learn Math Class",
      description: "Learn polynomial operations: adding, subtracting, multiplying, dividing polynomials. Master FOIL, special products, polynomial long division, synthetic division, and degree rules.",
      keywords: keyWords.join(", "),
      url: "/algebra/polynomials/operations",
      name: "Operations on Polynomials"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps }

export default function OperationsPage({ pageTheorems, longDivisionSteps, foilSteps, formulaSummaryData, pitfallData,polyOpTree, seoData, sectionsContent, introContent, obj4Table, obj7Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Adding polynomials looks like adding numbers: add everything up into one term.`,
        content: [
          `Test that on two sums by putting $x = 2$ into both the sum and the merged term.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `3x² + 5x² really is 8x², but 3x² + 5x³ is not 8x⁵.`,
        content: [
          ciTable('mergeTable'),
          `Only terms with the same power of $x$ can be merged; $3x^2$ and $5x^3$ have to stay separate.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Combine like terms; every other term passes through unchanged.`,
        content: [
          `The process works identically for any number of terms and any degree. Align terms by matching exponents, add their coefficients, and write the result. Terms with no counterpart in the other polynomial pass through unchanged — adding $x^3 + 2x$ and $3x^2 - x + 5$ produces $x^3 + 3x^2 + x + 5$, where $x^3$ and $3x^2$ each carried over directly.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **sum of two polynomials** is found by adding the coefficients of [like terms](!/algebra/definitions#like_terms), terms with the same variable raised to the same exponent.`,
        formula: [
          `Adding two polynomials reduces to a single principle: combine like terms. Two terms are like terms when they share the same variable raised to the same exponent — $3x^2$ and $5x^2$ are like terms, while $3x^2$ and $5x^3$ are not.`,
        ],
        footer: `So $(2x^2 + 3x - 1) + (x^2 - 5x + 4) = 3x^2 - 2x + 3$.`,
      },
      {
        id: 'kind',
        lead: `Grouping the terms by degree makes any sum routine.`,
        content: [
          `@academic[example:Example
Given $(2x^2 + 3x - 1) + (x^2 - 5x + 4)$, group the terms by degree: the $x^2$ terms are $2x^2$ and $x^2$, the $x$ terms are $3x$ and $-5x$, and the constants are $-1$ and $4$. Adding each group gives $3x^2 - 2x + 3$.]@`,
          <Theorem key={'thm-degree-of-sum'} id="degree-of-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ],
      },
      {
        id: 'caveat',
        lead: `The degree can drop when the leading terms cancel.`,
        content: [
          `Adding $2x^3 + x - 1$ and $-2x^3 + 4x + 7$ eliminates the cubic terms entirely, leaving $5x + 6$, a polynomial of degree $1$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers subtraction, multiplication, special products, the FOIL method, long and synthetic division, how degree behaves under the operations, a summary and common pitfalls.`,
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
          <Theorem key={'thm-multiplication-laws'} id="multiplication-laws" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-product-coefficients'} id="product-coefficients" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-leading-coefficient-of-product'} id="leading-coefficient-of-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
                  <div key={'unit-multiply'} dangerouslySetInnerHTML={{ __html: demoUnits.multiply }} />,
          `Long division, treated next, runs this grid backwards one cell at a time.`,
          `@academic[punchline:Multiplying polynomials is every term times every term: degrees add, and $m$ terms by $n$ terms give $mn$ products.]@`,
        ]
    },

    // obj4: prose + special-products aggregation table
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-difference-of-squares'} id="difference-of-squares" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <DiagramFrame
            key={'formula-sheet-special-products'}
            id="special-products-formulas"
            title="Special Products"
            source="/algebra/polynomials/operations"
            related={false}
          >
            <FormulaSheet data={specialProductsCard} variant="card" />
          </DiagramFrame>,
          `The sum of cubes is the least obvious of the five, because four of the six products never show up in the answer. The grid below shows where they go.`,
                  <div key={'unit-special'} dangerouslySetInnerHTML={{ __html: demoUnits.special }} />,
          `Recognising the pattern saves filling the grid, but the grid is why the pattern holds.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-procedure'}
            id="foil-steps"
            title="FOIL, one product at a time"
            source="/algebra/polynomials/operations"
            before={"The four products in order, then the middle terms combined. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={foilSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-foil'} dangerouslySetInnerHTML={{ __html: demoUnits.foil }} />,
          `For anything larger than two binomials, return to the grid.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-division-with-remainder'} id="division-with-remainder" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-remainder'} dangerouslySetInnerHTML={{ __html: demoUnits.remainder }} />,
          `The remainder theorem is this picture: dividing by x − c leaves P(c).`,
          <DiagramFrame key={'obj6-procedure'} id="polynomial-long-division-steps" title="Long division, pass by pass"
            source="/algebra/polynomials/operations" related={false}
            before={"The example of this section, one pass at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={longDivisionSteps} variant="loop" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to do polynomial long division](!/algebra/polynomials/methods/polynomial-long-division) →@`,
        ]
    },

    // obj7: prose + long-vs-synthetic comparison table
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-remainder-theorem'} id="remainder-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <DiagramFrame
            key={'feature-matrix-operations-synthetic-division-matrix'}
            id="operations-synthetic-division-matrix"
            title="Synthetic Division"
            source="/algebra/polynomials/operations"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Synthetic division is long division by $x - c$ reduced to its coefficients, and its final number is always $P(c)$.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use synthetic division](!/algebra/polynomials/methods/synthetic-division) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-degree-of-power'} id="degree-of-power" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-divisor-degree'} id="divisor-degree" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-cancel'} dangerouslySetInnerHTML={{ __html: demoUnits.cancel }} />,
          `Products never lose degree this way: the leading terms multiply and cannot cancel.`,
        ]
    },

    // obj9: NEW capstone with summary table — four operations at a glance
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-operations-summary-four-operations-at-matrix'}
            id="operations-summary-four-operations-at-matrix"
            title="Summary: The Four Operations at a Glance"
            source="/algebra/polynomials/operations"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj9-diagram'}
            id="polynomial-operations-tree"
            title="The four polynomial operations"
            source="/algebra/polynomials/operations"
          >
            <TopDownTree data={polyOpTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="polynomial-operation-formula-summary"
            title="Special products and division"
            source="/algebra/polynomials/operations"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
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
            id="polynomial-operation-pitfalls"
            title="Common pitfalls in polynomial operations"
            source="/algebra/polynomials/operations"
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
        title:`Polynomial Operations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Polynomials</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <LessonLinks url="/algebra/polynomials/operations" />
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