import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import polynomialMultiplicationDiagrams from '@/app/components/algebra/visualizers/polynomials/polynomialMultiplicationDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Polynomials from definition to graph. The page explains what is and is not a polynomial, the vocabulary of terms, coefficients and degree, classification by degree, standard form and evaluation, then surveys operations, factoring, roots and zeros, graphing and the key theorems.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="24" font-family="Georgia,serif" font-size="12" fill="#042C53" text-anchor="middle" font-style="italic">3x&#179; &#8722; 2x + 5</text><path d="M16 30 Q20 36 28 34" fill="none" stroke="#854F0B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="14" y="44" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="start" font-style="italic">degree 3</text><text x="60" y="44" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle" font-style="italic">terms</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">standard form</text></svg>`,
}

const tx_polynomialDegrees = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', sketchCurve: '#06357A', sketchDot: '#B45309' },
  options: { stepMinWidth: 100 },
  scale: {
    axisLabel: 'degree',
    initial: 2,
    steps: [
      { key: '0', name: 'Constant', form: '$c$', short: 'horizontal line', sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, pieces: [{ f: () => 0.8, from: -2, to: 2 }] },
        text: 'The graph is a horizontal line, and the polynomial has no roots unless it equals zero.', examples: '$5, \\quad -3, \\quad \\frac{1}{2}$' },
      { key: '1', name: 'Linear', form: '$ax + b$', short: 'straight line', sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => 0.6 * x + 0.2, from: -2, to: 2 }] },
        text: 'The general form is $ax + b$ with $a \\neq 0$. The graph is a straight line with slope $a$, crossing the x-axis exactly once.', examples: '$2x + 3, \\quad -x + 1, \\quad 7x$' },
      { key: '2', name: 'Quadratic', form: '$ax^2 + bx + c$', short: 'parabola', sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => 0.6 * x * x - 1, from: -2, to: 2 }] },
        text: 'The general form is $ax^2 + bx + c$ with $a \\neq 0$. The graph is a parabola, opening upward when $a > 0$ and downward when $a < 0$.', examples: '$x^2 - 4, \\quad 3x^2 + 2x - 1, \\quad -x^2 + 5$' },
      { key: '3', name: 'Cubic', form: '$ax^3 + \\cdots + d$', short: 'S-shaped', sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => 0.35 * (x * x * x - 2.5 * x), from: -2, to: 2 }] },
        text: 'The general form is $ax^3 + bx^2 + cx + d$ with $a \\neq 0$. The graph has an S-shaped curve with at most two turning points.', examples: '$x^3 - 1, \\quad 2x^3 - x^2 + 4, \\quad -x^3 + 2x$' },
      { key: '4', name: 'Quartic', form: 'degree $4$', sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => 0.3 * (x * x * x * x - 4 * x * x) + 0.5, from: -2, to: 2 }] },
        text: 'A quartic polynomial has degree $4$.' },
      { key: '5', name: 'Quintic', form: 'degree $5$', sketch: { x0: -2, x1: 2, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => 0.12 * x * (x * x - 1) * (x * x - 3.2), from: -2, to: 2 }] },
        text: 'A quintic polynomial has degree $5$.' },
      { key: '$n$', name: 'Degree $n$', open: true, muted: true, form: 'named by degree',
        text: 'Beyond degree five, standard names become rare — we simply refer to "a degree $6$ polynomial" or "a degree $10$ polynomial."' }
    ]
  }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: The Polynomial Family by Degree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Degree","features":[{"id":"c1","name":"Name","type":"text"},{"id":"c2","name":"General form (aₙ ≠ 0)","type":"text"},{"id":"c3","name":"Graph shape","type":"text"},{"id":"c4","name":"Max roots / turning points","type":"text"}],"items":[{"id":"r1","name":"0","values":{"c1":"Constant","c2":"a","c3":"horizontal line","c4":"0 / 0"}},{"id":"r2","name":"1","values":{"c1":"Linear","c2":"ax + b","c3":"straight line","c4":"1 / 0"}},{"id":"r3","name":"2","values":{"c1":"Quadratic","c2":"ax² + bx + c","c3":"parabola","c4":"2 / 1"}},{"id":"r4","name":"3","values":{"c1":"Cubic","c2":"ax³ + bx² + cx + d","c3":"S-shaped curve","c4":"3 / 2"}},{"id":"r5","name":"4","values":{"c1":"Quartic","c2":"ax⁴ + ⋯ + e","c3":"W- or M-shape","c4":"4 / 3"}},{"id":"r6","name":"5","values":{"c1":"Quintic","c2":"ax⁵ + ⋯ + f","c3":"opposite ends head in opposite directions","c4":"5 / 4"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Key Theorems"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Theorem","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"What it does for you","type":"text"}],"items":[{"id":"r1","name":"Remainder Theorem","values":{"c1":"dividing P(x) by (x − a) leaves remainder P(a)","c2":"compute remainders with a single evaluation, no long division"}},{"id":"r2","name":"Factor Theorem","values":{"c1":"(x − a) is a factor of P(x) ⟺ P(a) = 0","c2":"turn root-finding into factor-finding (and vice versa)"}},{"id":"r3","name":"Rational Root Theorem","values":{"c1":"any rational root p ⁄ q (in lowest terms) of a polynomial with integer coefficients satisfies p | a₀, q | aₙ","c2":"reduce the search for rational roots to a finite list of candidates"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Vocabulary"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Vocabulary","features":[{"id":"c1","name":"Definition","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Term","values":{"c1":"a coefficient times a power of the variable","c2":"in 4x³ − 2x + 7: the terms are 4x³, −2x, 7"}},{"id":"r2","name":"Coefficient","values":{"c1":"numerical factor of a term","c2":"in 4x³ − 2x + 7: 4, −2 (7 is the constant term)"}},{"id":"r3","name":"Leading term","values":{"c1":"term with the highest exponent","c2":"in 4x³ − 2x + 7: 4x³"}},{"id":"r4","name":"Leading coefficient","values":{"c1":"coefficient of the leading term","c2":"in 4x³ − 2x + 7: 4"}},{"id":"r5","name":"Constant term","values":{"c1":"term with no variable; equals P(0)","c2":"in 4x³ − 2x + 7: 7"}},{"id":"r6","name":"Monomial","values":{"c1":"polynomial with exactly one term","c2":"5x²"}},{"id":"r7","name":"Binomial","values":{"c1":"polynomial with exactly two terms","c2":"x + 3"}},{"id":"r8","name":"Trinomial","values":{"c1":"polynomial with exactly three terms","c2":"x² − 4x + 4"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Polynomial methods", items: [
      { skill: "Factor out the greatest common factor", href: "/algebra/polynomials/methods/factor-gcf", desc: "Pull the largest common number and the lowest common powers out of every term.", level: "composite" },
      { skill: "Factor by grouping", href: "/algebra/polynomials/methods/factor-by-grouping", desc: "Four terms: pair them, factor each pair, then factor out the common bracket.", level: "composite" },
      { skill: "Factor a trinomial", href: "/algebra/polynomials/methods/factor-trinomials", desc: "Find two numbers by product and sum; the ac method when the leading coefficient is not 1.", level: "composite" },
      { skill: "Factor a difference of squares", href: "/algebra/polynomials/methods/difference-of-squares", desc: "Spot $a^2 - b^2$ and write $(a - b)(a + b)$; repeat while squares remain.", level: "composite" },
      { skill: "Factor a sum or difference of cubes", href: "/algebra/polynomials/methods/sum-difference-of-cubes", desc: "Spot $a^3 \\pm b^3$ and use the matching formula; the quadratic factor never factors further.", level: "composite" },
      { skill: "Choose the right factoring method", href: "/algebra/polynomials/methods/which-factoring-method", desc: "A decision tree: GCF first, then count the terms and look for the pattern.", level: "strategy" },
      { skill: "Graph a polynomial", href: "/algebra/polynomials/methods/graph-polynomials", desc: "End behaviour from the leading term, intercepts, cross or touch at each root, then sketch.", level: "composite" },
      { skill: "Do polynomial long division", href: "/algebra/polynomials/methods/polynomial-long-division", desc: "Divide leading terms, multiply back, subtract, bring down; repeat until the degree drops.", level: "composite" },
      { skill: "Use synthetic division", href: "/algebra/polynomials/methods/synthetic-division", desc: "Divide by $x - r$ with coefficients only: bring down, multiply by $r$, add, repeat.", level: "composite" },
      { skill: "Find all roots of a polynomial", href: "/algebra/polynomials/methods/find-all-roots", desc: "Rational roots first, divide them out, finish with the quadratic formula; count multiplicities.", level: "composite" },
      { skill: "Use the remainder and factor theorems", href: "/algebra/polynomials/methods/remainder-theorem", desc: "The remainder of $f(x) \\div (x - r)$ is $f(r)$; remainder 0 means $(x - r)$ is a factor.", level: "composite" },
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/polynomials/methods", label: "All polynomial methods" },
};

// PropertySheet (cards) 2026-11-15: replaces the table obj1Table (non-examples: expression, disqualifying feature, violated requirement); one card per row, wording from the table.
const notPolynomialCards = {
  header: {
    kicker: 'polynomials',
    title: 'Four expressions that are not polynomials',
    lede: 'Each one breaks the rule that every exponent on $x$ is a non-negative integer.',
  },
  verdicts: {
    no: { label: 'Not a polynomial', color: '#B45309', bg: '#fef3c7', mark: 'cross' },
  },
  groups: [{ properties: [
    { id: 'neg', name: 'Negative exponent', verdict: 'no', statement: '$x^{-2} + 3$', note: 'Violated requirement: exponents must be $\\geq 0$' },
    { id: 'frac', name: 'Fractional exponent', verdict: 'no', statement: '$\\sqrt{x} + 1$', note: '$\\sqrt{x} = x^{1/2}$. Violated requirement: exponents must be integers' },
    { id: 'den', name: 'Variable in denominator', verdict: 'no', statement: '$\\frac{1}{x} + 4$', note: '$\\frac{1}{x} = x^{-1}$. Violated requirement: exponents must be $\\geq 0$' },
    { id: 'exp', name: 'Variable in the exponent', verdict: 'no', statement: '$2^x$', note: 'Violated requirement: the variable must be the base, not the exponent' },
  ] }],
}

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/polynomials')
const keyWords = [
  "polynomials",
  "polynomial definition",
  "polynomial degree",
  "polynomial terms",
  "polynomial standard form",
  "leading coefficient",
  "constant term polynomial",
  "monomial binomial trinomial",
  "evaluate polynomial",
  "polynomial vocabulary",
  "linear quadratic cubic polynomial",
  "polynomial classification",
  "polynomial expression",
  "what is a polynomial",
  "polynomial algebra"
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

  // obj1 — aggregation: non-examples of polynomials with their disqualifying feature
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Expression</th>
      <th style="${tableHeaders.aggregation}">Disqualifying feature</th>
      <th style="${tableHeaders.aggregation}">Violated requirement</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x<sup>−2</sup> + 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponents must be ≥ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">√x + 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fractional exponent &nbsp;(x<sup>1/2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponents must be integers</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 ⁄ x + 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">variable in denominator &nbsp;(≡ x<sup>−1</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponents must be ≥ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">2<sup>x</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">variable in the exponent</td>
      <td style="padding: 12px 15px; color: #34495e;">variable must be the base, not the exponent</td>
    </tr>
  </tbody>
</table>
`

  // obj2 — aggregation: vocabulary glossary keyed to the running example 4x³ − 2x + 7
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Vocabulary</th>
      <th style="${tableHeaders.aggregation}">Definition</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a coefficient times a power of the variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in 4x<sup>3</sup> − 2x + 7: &nbsp;the terms are 4x<sup>3</sup>, −2x, 7</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerical factor of a term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in 4x<sup>3</sup> − 2x + 7: &nbsp;4, −2 (7 is the constant term)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leading term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">term with the highest exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in 4x<sup>3</sup> − 2x + 7: &nbsp;4x<sup>3</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leading coefficient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coefficient of the leading term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in 4x<sup>3</sup> − 2x + 7: &nbsp;4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">term with no variable; equals P(0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in 4x<sup>3</sup> − 2x + 7: &nbsp;7</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">polynomial with exactly one term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5x<sup>2</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Binomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">polynomial with exactly two terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x + 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Trinomial</td>
      <td style="padding: 12px 15px; color: #34495e;">polynomial with exactly three terms</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>2</sup> − 4x + 4</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — aggregation: the three key theorems with their statement and use
  const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Theorem</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">What it does for you</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Remainder Theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dividing P(x) by (x − a) leaves remainder P(a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compute remainders with a single evaluation, no long division</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Factor Theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x − a) is a factor of P(x) &nbsp;⟺&nbsp; P(a) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">turn root-finding into factor-finding (and vice versa)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Rational Root Theorem</td>
      <td style="padding: 12px 15px; color: #34495e;">any rational root p ⁄ q (in lowest terms) of a polynomial with integer coefficients satisfies &nbsp;p | a<sub>0</sub>, &nbsp;q | a<sub>n</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">reduce the search for rational roots to a finite list of candidates</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — summary: capstone degree taxonomy collecting name, form, graph shape, and root/turning-point limits
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary} text-align: center;">Degree</th>
      <th style="${tableHeaders.summary}">Name</th>
      <th style="${tableHeaders.summary}">General form &nbsp;(a<sub>n</sub> ≠ 0)</th>
      <th style="${tableHeaders.summary}">Graph shape</th>
      <th style="${tableHeaders.summary}">Max roots / turning points</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0 / 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Linear</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax + b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">straight line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 / 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Quadratic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax<sup>2</sup> + bx + c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parabola</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 / 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Cubic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax<sup>3</sup> + bx<sup>2</sup> + cx + d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S-shaped curve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 / 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Quartic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax<sup>4</sup> + ⋯ + e</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">W- or M-shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4 / 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">Quintic</td>
      <td style="padding: 12px 15px; color: #34495e;">ax<sup>5</sup> + ⋯ + f</td>
      <td style="padding: 12px 15px; color: #34495e;">opposite ends head in opposite directions</td>
      <td style="padding: 12px 15px; color: #34495e;">5 / 4</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "What is a Polynomial?") — template G,
// exclusion. Running instance: eight expressions A–H, four of them
// polynomials, the other four the section's own failures. Old obj1 text is
// kept in sectionsContent.obj1, unused; its formula box, theorem box, five
// passages, the obj1Table and the punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSortTable = ciTableOpen(['expression', 'powers of x it uses', 'polynomial?']) +
  ciRow(['A', '4, 2, 1, 0', 'yes'], { color: '#2563EB', cols: [2] }) +
  ciRow(['B', '2, 0', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['C', '0 — the number 5 is 5x⁰', 'yes'], { color: '#2563EB', cols: [2] }) +
  ciRow(['D', '−2', 'no'], { shade: true }) +
  ciRow(['E', '1/2 — √x is x to the 1/2', 'no']) +
  ciRow(['F', '−1 — 1/x is x to the −1', 'no'], { shade: true }) +
  ciRow(['G', 'x sits in the exponent', 'no']) +
  ciRow(['H', '3, 1 — the coefficient 1/2 is fine', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
   
obj0: {
  title: `Key Terms`,
  content: `
## Core Vocabulary
 
- [Polynomial](!/algebra/definitions#polynomial) — an expression built from variables, coefficients, and non-negative integer exponents
- [Term (of a Polynomial)](!/algebra/definitions#term_(of_a_polynomial)) — a single unit: coefficient times a power of the variable
- [Leading Coefficient](!/algebra/definitions#leading_coefficient) — the coefficient of the highest-degree term
- [Constant Term](!/algebra/definitions#constant_term) — the term with no variable, equal to $P(0)$
- [Degree (of a Polynomial)](!/algebra/definitions#degree_(of_a_polynomial)) — the highest exponent on the variable
 
## Classification by Terms
 
- [Monomial](!/algebra/definitions#monomial) — one term
- [Binomial](!/algebra/definitions#binomial) — two terms
- [Trinomial](!/algebra/definitions#trinomial) — three terms
 
## Structure and Behavior
 
- [Root (of a Polynomial)](!/algebra/definitions#root_(of_a_polynomial)) — a value $r$ where $P(r) = 0$
- [Factoring](!/algebra/definitions#factoring) — writing a polynomial as a product of lower-degree factors
- [End Behavior](!/algebra/definitions#end_behavior) — direction of the graph as $x \\to \\pm\\infty$
- [Turning Point](!/algebra/definitions#turning_point) — where the graph reverses direction; at most $n-1$
 
## Key Theorems
 
- [Remainder Theorem](!/algebra/definitions#remainder_theorem) — remainder of dividing by $(x-c)$ equals $P(c)$
- [Factor Theorem](!/algebra/definitions#factor_theorem) — $(x-c)$ is a factor iff $P(c) = 0$
- [Rational Root Theorem](!/algebra/definitions#rational_root_theorem) — restricts rational root candidates to $\\pm p/q$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
 

  obj1: {
    title: `What is a Polynomial?`,
    content: `A polynomial in the variable $x$ is an expression of the form:

@academic[formula_callout:What is a Polynomial?
$$a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_2x^2 + a_1x + a_0$$]@

The components are straightforward. The variable $x$ represents an unknown quantity. The coefficients $a_0, a_1, \\ldots, a_n$ are fixed numbers — typically real numbers, though complex coefficients appear in advanced contexts. The exponents on $x$ must be non-negative integers: $0, 1, 2, 3$, and so on.

The expression $3x^4 - 2x^2 + 5x - 7$ is a polynomial. So is $x^2 + 1$. So is the constant $5$, which can be written as $5x^0$. The simplest polynomial is just a number; the most complex have no upper limit on degree or number of terms.

Certain expressions fail to qualify. The expression $x^{-2} + 3$ contains a negative exponent and is not a polynomial. The expression $\\sqrt{x} + 1$ involves a fractional exponent ($x^{1/2}$) and is not a polynomial. The expression $\\frac{1}{x} + 4$ places the variable in a denominator, equivalent to $x^{-1}$, and is not a polynomial. The expression $2^x$ has the variable in the exponent rather than the base and is not a polynomial. Each of these violates the requirement that exponents be non-negative integers.

Division, however, can break the pattern: $\\frac{x^2 + 1}{x}$ is not a polynomial.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Vocabulary`,
    content: `Working with polynomials requires precise language. Each piece has a name, and these names appear constantly in algebra.

A term is a single unit within a polynomial — a coefficient multiplied by a power of the variable. In $4x^3 - 2x + 7$, the terms are $4x^3$, $-2x$, and $7$. Each term stands alone; the polynomial is their sum.

The coefficient of a term is its numerical factor. In $4x^3$, the coefficient is $4$. In $-2x$, the coefficient is $-2$. A term like $x^2$ has coefficient $1$, even when unwritten. A term like $-x$ has coefficient $-1$.

The leading term is the term with the highest exponent. In $4x^3 - 2x + 7$, the leading term is $4x^3$. The leading coefficient is the coefficient of the leading term — here, $4$. These determine the polynomial's dominant behavior for large values of $x$.

The constant term is the term with no variable — the term where $x^0 = 1$ contributes only the coefficient. In $4x^3 - 2x + 7$, the constant term is $7$. Some polynomials, like $x^2 - 3x$, have no constant term, or equivalently, a constant term of zero.

Polynomials are also classified by number of terms. A monomial has one term: $5x^2$. A binomial has two terms: $x + 3$. A trinomial has three terms: $x^2 - 4x + 4$. Beyond three, no special names exist — we simply say "polynomial with four terms" or describe it by degree.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Degree`,
    content: `The degree of a polynomial measures its highest power and determines much of its behavior.

The degree of a single term is the exponent on its variable. The term $5x^3$ has degree $3$. The term $-2x$ has degree $1$, since $x = x^1$. A constant term like $7$ has degree $0$, since $7 = 7x^0$.

The degree of a polynomial is the highest degree among all its terms. In $4x^3 - 2x + 7$, the degrees of the individual terms are $3$, $1$, and $0$. The highest is $3$, so the polynomial has degree $3$. In $x^5 - x^2 + x$, the degree is $5$. In $2x - 9$, the degree is $1$.

A nonzero constant like $5$ is a polynomial of degree $0$. It has one term, $5x^0$, with exponent zero. Constants are the simplest polynomials — they assign the same value regardless of $x$.

The zero polynomial presents a special case. The expression $0$ has no nonzero terms, so no "highest degree" exists. Conventions vary: some texts leave the degree undefined, others assign $-\\infty$. This technicality rarely affects practical work, but it explains why some theorems explicitly exclude the zero polynomial.`,
    afterCases: `Degree predicts behavior. It limits the number of [roots](!/algebra/polynomials/roots) a polynomial can have, bounds the number of turning points in its [graph](!/algebra/polynomials/graphing), and determines how the polynomial grows as $x$ becomes large. A degree $5$ polynomial behaves fundamentally differently from a degree $2$ polynomial, regardless of their specific coefficients.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Classification by Degree`,
    content: `Polynomials receive names based on their degree. These names appear throughout mathematics and provide immediate information about a polynomial's structure.

A constant polynomial has degree $0$. Examples include $5$, $-3$, and $\\frac{1}{2}$. The [graph](!/algebra/polynomials/graphing) is a horizontal line, and the polynomial has no [roots](!/algebra/polynomials/roots) unless it equals zero.

A linear polynomial has degree $1$. The general form is $ax + b$ with $a \\neq 0$. Examples include $2x + 3$, $-x + 1$, and $7x$. The graph is a straight line with slope $a$, crossing the x-axis exactly once.

A quadratic polynomial has degree $2$. The general form is $ax^2 + bx + c$ with $a \\neq 0$. Examples include $x^2 - 4$, $3x^2 + 2x - 1$, and $-x^2 + 5$. The graph is a parabola, opening upward when $a > 0$ and downward when $a < 0$.

A cubic polynomial has degree $3$. The general form is $ax^3 + bx^2 + cx + d$ with $a \\neq 0$. Examples include $x^3 - 1$, $2x^3 - x^2 + 4$, and $-x^3 + 2x$. The graph has an S-shaped curve with at most two turning points.

A quartic polynomial has degree $4$, and a quintic has degree $5$. Beyond degree five, standard names become rare — we simply refer to "a degree $6$ polynomial" or "a degree $10$ polynomial." The pattern of naming by Latin or Greek roots exists but sees little use in practice.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Standard Form`,
    content: `A polynomial is in standard form when its terms are arranged in descending order of degree, from highest to lowest.

The polynomial $2x^2 - x + 3$ is in standard form. The degrees decrease from left to right: $2$, then $1$, then $0$. The polynomial $3 + 2x^2 - x$ contains the same terms but is not in standard form. Rewriting it as $2x^2 - x + 3$ puts it in standard form.

@academic[pitfall,aside:true,width:35%:Taking the first term as the leading term
Reading the leading coefficient of $3 + 2x^2 - x$ from its first term gives $3$. The leading term is the one of highest degree, $2x^2$, so the leading coefficient is $2$.
[Read more](!#pitfall-taking-the-first-term-as-the-leading-term)]@

Standard form offers several advantages. The leading term appears first, making the degree immediately visible. The leading coefficient is the first number you see, simplifying analysis of end behavior. Comparing two polynomials becomes easier when both follow the same ordering convention.

When a term is missing, standard form reveals the gap. The polynomial $x^3 + 5x - 2$ skips degree $2$ — there is no $x^2$ term. In standard form, this absence is clear. Some contexts require writing missing terms explicitly with zero coefficients: $x^3 + 0x^2 + 5x - 2$. This expanded form proves useful in [long division and synthetic division](!/algebra/polynomials/operations), where alignment by degree matters.

Converting to standard form is mechanical. Identify the degree of each term, then reorder from highest to lowest.

@academic[example:Example
For $7 - 3x^2 + x^4 + x$, the terms have degrees $0$, $2$, $4$, and $1$. Sorted descending: $x^4 - 3x^2 + x + 7$. The polynomial is now in standard form.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Evaluating Polynomials`,
    content: `Evaluating a polynomial means substituting a specific value for the variable and computing the result.

For a polynomial $P(x)$, the notation $P(a)$ represents the value obtained by replacing every $x$ with $a$. If $P(x) = 2x^2 - 3x + 1$, then $P(4)$ means substituting $4$ for $x$:

@academic[formula_callout:Evaluating Polynomials
$$P(4) = 2(4)^2 - 3(4) + 1 = 2(16) - 12 + 1 = 32 - 12 + 1 = 21$$]@

The polynomial evaluates to $21$ when $x = 4$.

Negative values require careful attention to signs. For the same polynomial, $P(-2)$ gives:

@academic[formula_callout:Evaluating Polynomials
$$P(-2) = 2(-2)^2 - 3(-2) + 1 = 2(4) + 6 + 1 = 8 + 6 + 1 = 15$$]@

The squared term produces a positive result, and subtracting a negative becomes addition.


Evaluation connects algebra to geometry. Each input-output pair $(a, P(a))$ defines a point on the polynomial's [graph](!/algebra/polynomials/graphing). Evaluating $P(x)$ at many values traces out the curve. The point $(4, 21)$ lies on the graph of $P(x) = 2x^2 - 3x + 1$, as does $(-2, 15)$.

Evaluation also detects [roots](!/algebra/polynomials/roots). If $P(a) = 0$, then $a$ is a root of the polynomial. Testing whether a value is a root requires only evaluation — substitute and check whether the result is zero.`,
    before: ``,
    after: ``,
    link: '',
  },

 

  obj7: {
  title: `Operations on Polynomials`,
  content: `Polynomials combine through four arithmetic operations: addition, subtraction, multiplication, and division. Each operation follows rules that emerge naturally from the algebra of terms.

Adding polynomials means collecting like terms — terms that share the same power of $x$. The sum of $3x^2 + 2x - 1$ and $x^2 - 5x + 4$ groups the $x^2$ terms, the $x$ terms, and the constants:

@academic[formula_callout:Operations on Polynomials
$$(3x^2 + 2x - 1) + (x^2 - 5x + 4) = 4x^2 - 3x + 3$$]@

Subtraction works the same way, with signs distributed across the second polynomial. Multiplying polynomials requires the distributive property — each term of one polynomial multiplies every term of the other, and the results are combined. For two binomials:

@academic[formula_callout:Operations on Polynomials
$$(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$$]@

@academic[pitfall,aside:true,width:35%:Squaring a binomial term by term
Writing $(x + 3)^2$ as $x^2 + 9$ drops the middle terms. Multiplying out $(x + 3)(x + 3)$ gives $x^2 + 3x + 3x + 9 = x^2 + 6x + 9$.
[Read more](!#pitfall-squaring-a-binomial-term-by-term)]@

In the product above, the two binomials give four partial products before anything is combined: $x \\cdot x$, $x \\cdot (-3)$, $2 \\cdot x$ and $2 \\cdot (-3)$. The two middle products, $-3x$ and $2x$, are like terms and merge into $-x$. The same count holds for any product of two binomials, including a binomial multiplied by itself, and a binomial times a trinomial gives six partial products.

Division introduces more complexity. Unlike the other three operations, dividing one polynomial by another does not always yield a polynomial. When it does not divide evenly, the result includes a quotient and a remainder, much like integer division. Techniques such as long division and synthetic division handle this process systematically.

To add, subtract, multiply or divide specific polynomials step by step, use the [polynomial calculator](!/algebra/calculators/polynomial).`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Polynomial Operations](!/algebra/polynomials/operations) →@`,
  link: '/algebra/polynomials/operations',
},


 

  obj8: {
  title: `Factoring Polynomials`,
  content: `Factoring reverses multiplication. Where multiplication combines factors into a product, factoring breaks a polynomial apart into simpler pieces whose product equals the original.

The polynomial $x^2 - 5x + 6$ factors as $(x - 2)(x - 3)$. Multiplying the factors back confirms the result. Factoring transforms a single expression into a product of lower-degree polynomials, revealing structure that the expanded form hides.

Why factor at all? Because products are easier to analyze than sums. A polynomial in factored form exposes its [roots](!/algebra/polynomials/roots) directly — each factor $(x - r)$ identifies a root at $x = r$. Factored form also simplifies solving equations, canceling rational expressions, and understanding a polynomial's [graph](!/algebra/polynomials/graphing).

@academic[pitfall,aside:true,width:35%:Factoring a sum of squares
Factoring $x^2 + 9$ as $(x + 3)(x - 3)$ uses the difference-of-squares pattern on a sum. Multiplying back gives $x^2 - 9$. Since $x^2 + 9 \\geq 9$ for every real $x$, it has no real linear factors.
[Read more](!#pitfall-factoring-a-sum-of-squares)]@

Several techniques exist. Extracting a greatest common factor applies to nearly every polynomial. Grouping handles four-term expressions by pairing terms strategically. Special patterns — the difference of squares, perfect square trinomials, and sum or difference of cubes — allow instant recognition and factoring. Trinomials of the form $ax^2 + bx + c$ require methods tailored to finding two binomial factors.

Not every polynomial factors neatly over the integers. The expression $x^2 + 1$ has no real factors. Determining when a polynomial is irreducible — when no further factoring is possible — is itself an important skill.

@academic[punchline:Factoring turns a sum into a product, and in a product every linear factor names a root.]@`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Factoring Techniques](!/algebra/polynomials/factoring) →@`,
  link: '/algebra/polynomials/factoring',
},

 
  obj9: {
  title: `Roots and Zeros`,
  content: `A [root](!/algebra/polynomials/roots) of a polynomial $P(x)$ is a value $r$ such that $P(r) = 0$. The terms "root" and "zero" are interchangeable — both refer to inputs that make the polynomial vanish.

The polynomial $P(x) = x^2 - 4$ has two roots: $x = 2$ and $x = -2$. Substituting either value produces zero. These roots correspond to the points where the polynomial's [graph](!/algebra/polynomials/graphing) crosses the x-axis.

Roots and [factors](!/algebra/polynomials/factoring) are two faces of the same relationship. If $r$ is a root of $P(x)$, then $(x - r)$ is a factor of $P(x)$. Conversely, if $(x - r)$ divides $P(x)$ evenly, then $r$ is a root. The polynomial $x^2 - 4$ factors as $(x - 2)(x + 2)$, and the roots $2$ and $-2$ appear directly in the factors.

A polynomial of degree $n$ has at most $n$ roots. A quadratic has at most two, a cubic at most three, and so on. Some roots may be repeated — the polynomial $(x - 1)^3$ has root $x = 1$ with multiplicity three. Multiplicity affects how the graph behaves at that root, whether it crosses the x-axis or merely touches it.

Not all roots are real numbers. The polynomial $x^2 + 1$ has no real roots, but it has two complex roots: $x = i$ and $x = -i$.

`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Finding Roots](!/algebra/polynomials/roots) →@`,
  link: '/algebra/polynomials/roots',
},

  

  obj10: {
  title: `Graphing Polynomials`,
  content: `The graph of a polynomial $P(x)$ is the set of all points $(x, P(x))$ plotted in the coordinate plane. Every polynomial produces a smooth, continuous curve — no breaks, no sharp corners, no jumps.

The shape of the curve depends on the polynomial's degree. Linear polynomials produce straight lines. Quadratics produce parabolas. Higher-degree polynomials develop additional bends called turning points.

`,
  contentAfterRule2: `

End behavior describes what happens as $x$ moves toward $\\infty$ or $-\\infty$. The leading term controls this — for large values of $x$, all other terms become negligible. A polynomial with a positive leading coefficient and even degree rises on both ends. An odd-degree polynomial with a positive leading coefficient falls to the left and rises to the right. The leading coefficient and degree together determine all four possible end behavior patterns.

The x-intercepts of the graph are precisely the [roots](!/algebra/polynomials/roots) of the polynomial. A root with odd multiplicity corresponds to a crossing — the graph passes through the x-axis. A root with even multiplicity corresponds to a touch — the graph meets the axis and turns back. The y-intercept is simply the constant term, the value $P(0)$.

Combining end behavior, intercepts, turning points, and a few evaluated points produces an accurate sketch without plotting every value.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Graphing Polynomials](!/algebra/polynomials/graphing) →@`,
  link: '/algebra/polynomials/graphing',
},
 

  obj11: {
  title: `Key Theorems`,
  content: `Several foundational theorems govern polynomial behavior. These results connect evaluation, division, [factoring](!/algebra/polynomials/factoring), and [roots](!/algebra/polynomials/roots) into a unified framework.

The Remainder Theorem states that when a polynomial $P(x)$ is divided by $(x - a)$, the remainder equals $P(a)$. No long division is needed — a single evaluation determines the remainder. If $P(x) = x^3 - 2x + 4$, the remainder upon dividing by $(x - 3)$ is $P(3) = 27 - 6 + 4 = 25$.

@academic[pitfall,aside:true,width:35%:Evaluating at the wrong sign
Dividing $x^3 - 2x + 4$ by $(x + 3)$ and using $P(3) = 25$ copies the sign from the divisor. Since $x + 3 = x - (-3)$, the remainder is $P(-3) = -27 + 6 + 4 = -17$.
[Read more](!#pitfall-evaluating-at-the-wrong-sign)]@

The Factor Theorem follows immediately. Since the remainder of dividing $P(x)$ by $(x - a)$ is $P(a)$, the remainder is zero exactly when $P(a) = 0$. In other words, $(x - a)$ is a factor of $P(x)$ if and only if $a$ is a root. This bridges the gap between division and root-finding.

The Rational Root Theorem narrows the search for roots when a polynomial has integer coefficients. If $\\frac{p}{q}$ is a rational root of $a_nx^n + \\cdots + a_0$ (in lowest terms), then $p$ divides the constant term $a_0$ and $q$ divides the leading coefficient $a_n$. This produces a finite list of candidates to test, transforming root-finding from guesswork into systematic elimination.

Together, these theorems provide a strategy: use the Rational Root Theorem to generate candidates, the Remainder Theorem to test them efficiently, and the Factor Theorem to extract confirmed factors.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Polynomial Theorems](!/algebra/polynomials/rules) →@`,
  link: '/algebra/polynomials/rules',
},
  obj12: {
    title: `Summary: The Polynomial Family by Degree`,
    content: `The properties of a polynomial are largely determined by its degree alone — name, general form, graph shape, and the maximum number of roots and turning points all follow from this single number. The table below collects the family in one view, from constants up through quintics. For any polynomial of degree $n$, the maximum number of roots is $n$ and the maximum number of turning points is $n - 1$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj13: {
    title: ``,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },

  obj14: {
    title: ``,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },

  obj15: {
    title: ``,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },

  obj16: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for many wrong answers in basic polynomial work. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip skips a step that the definitions require. The leading term is the term of highest degree, wherever it is written; the square of a sum is a product of two sums and has a middle term; $x^2 + 9$ has no real linear factors; and the Remainder Theorem evaluates at the value that makes the divisor zero. Writing the polynomial in standard form, substituting $x = 1$, multiplying the factors back, or solving $x + 3 = 0$ catches each of them.`,
    link: '',
  },

}

  const introContent = {
  id: "intro",
  title: "Expressions Built from Powers",
  content: `A polynomial is an algebraic expression constructed from variables, coefficients, and non-negative integer exponents, combined through addition, subtraction, and multiplication. These expressions appear throughout mathematics — from simple linear equations to complex models in physics and engineering. Understanding polynomials means understanding the building blocks of algebra itself.`
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Polynomials",
    "description": "Master polynomials: definition, degree, terms, standard form, evaluation, operations, factoring, roots, graphing, and key theorems including Remainder and Factor Theorems.",
    "url": "https://www.learnmathclass.com/algebra/polynomials",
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
      "name": "Polynomials"
    },
    "teaches": [
      "Definition of polynomials and non-examples",
      "Vocabulary: terms, coefficients, leading term, constant term",
      "Degree and classification by degree",
      "Standard form and evaluation",
      "Operations: addition, subtraction, multiplication, division",
      "Factoring and roots",
      "Graphing polynomials and key theorems"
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
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpDegreeFamily = { kind: 'pieces', svgTitle: 'Polynomials of degree 1 to 3: line, parabola, S-curve', xRange: [-3, 3], yRange: [-4, 6],
    pieces: [
      { fn: (x) => x + 1, from: -3, to: 3, ends: [null, null], color: 'f' },
      { fn: (x) => x * x - 2, from: -3, to: 3, ends: [null, null], color: 'g' },
      { fn: (x) => x ** 3 - 3 * x, from: -3, to: 3, ends: [null, null], color: 'r' },
    ],
    notes: [{ x: -1.9, y: 5.6, text: 'degree 1: x + 1', pos: 'e', color: 'f' }, { x: -1.9, y: 5.0, text: 'degree 2: x² − 2', pos: 'e', color: 'g' },
      { x: -1.9, y: 4.4, text: 'degree 3: x³ − 3x', pos: 'e', color: 'r' }],
    caption: 'Turning points 0, 1, 2: at most n − 1 for degree n' };
  const fpEvaluate = { kind: 'pieces', svgTitle: 'P(x) = 2x^2 - 3x + 1 with P(4) = 21 and P(-2) = 15', xRange: [-3, 5], yRange: [-2, 24], yStep: 4,
    pieces: [{ fn: (x) => 2 * x * x - 3 * x + 1, from: -3, to: 5, ends: [null, null], color: 'f', label: { text: 'P(x) = 2x² − 3x + 1', x: -0.5, y: 8, pos: 'e' } }],
    points: [{ x: 4, y: 21, label: 'P(4) = 21', pos: 'w' }, { x: -2, y: 15, label: 'P(−2) = 15', pos: 'e' }],
    caption: 'Each evaluation is a point on the graph: (4, 21) and (−2, 15)' };

  const conceptIntroFigures = {
    sortTable: ciSortTable,
  };

  const demoUnits = {
    multiply: demoUnitFrame({
      svg: polynomialMultiplicationDiagrams['ps-foil'],
      caption: '(x + 2)(x + 3) = x&#178; + 5x + 6 on the grid',
      text: 'Every term of one factor multiplies every term of the other, one cell per pair, and the like-term buckets underneath collect the cells by degree: one x&#178;, two x-terms that add to 5x, one constant 6. Addition and subtraction combine like terms directly; multiplication first creates them. Multiply longer polynomials cell by cell on the',
      href: '/algebra/visual-tools/polynomial-multiplication',
      linkText: 'polynomial multiplication visualizer',
    }),
    degrees: demoUnitFrame({
      svg: renderFunctionPlotV4(fpDegreeFamily),
      caption: 'One curve per degree',
      text: 'A linear, a quadratic and a cubic polynomial drawn together. The line never turns, the parabola turns once and the cubic turns twice: a polynomial of degree n can have at most n &#8722; 1 turning points. A degree-0 polynomial, a constant, would be a flat line with no turns at all.',
    }),
    evaluate: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEvaluate),
      caption: 'Evaluation as a point on the graph',
      text: 'The section\'s P(x) = 2x&#178; &#8722; 3x + 1. Substituting x = 4 gives 21 and substituting x = &#8722;2 gives 15; on the graph these are the points (4, 21) and (&#8722;2, 15). Every evaluation of a polynomial is one point of its curve.',
    }),
  };

  // BeforeAfter (obj8): the section's own factoring example, expanded vs factored form
  const factoringBeforeAfter = {
    header: {
      kicker: 'Polynomials',
      title: 'Factoring turns a sum into a product',
      lede: 'The same polynomial in two forms. The factored form shows what the expanded form hides.',
    },
    before: {
      form: 'Expanded form',
      expr: '$x^2 - 5x + 6$',
      meta: 'One sum: the structure is hidden',
    },
    after: {
      form: 'Factored form',
      expr: '$(x - 2)(x - 3)$',
      meta: 'Each factor $(x - r)$ names a root at $x = r$',
    },
    operation: {
      name: 'Factor',
      desc: 'Multiplying back gives $x^2 - 5x + 6$',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'A single sum became a product of lower-degree polynomials.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The polynomial itself: multiplying the factors back confirms the result.' },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Overview-only
  // questions: the fraction coefficient in expression H and the closure
  // theorem (both under "What is a Polynomial?"), the nonzero constant under
  // Degree, the first-term pitfall under Standard Form, and the two-values
  // fact box under Evaluating Polynomials.
  const faqQuestions = {
    obj1: {
      question: "Can a polynomial have a fraction as a coefficient?",
      answer: "Yes. Only the exponents are restricted: each power of $x$ must be a whole number $0, 1, 2, \\ldots$. The coefficients are free, so $\\frac{1}{2}x^3 - x$ is a polynomial. What disqualifies an expression is a fraction or negative number in the exponent: $\\sqrt{x} + 1$ uses $x^{1/2}$ and $\\frac{1}{x} + 4$ uses $x^{-1}$, so neither is a polynomial; nor is $2^x$, where $x$ itself is the exponent.",
      sectionId: "1"
    },
    obj2: {
      question: "Is the quotient of two polynomials always a polynomial?",
      answer: "No. Adding, subtracting and multiplying polynomials always give a polynomial, but dividing can leave the family: $\\frac{x^2 + 1}{x} = x + \\frac{1}{x}$, and $\\frac{1}{x}$ is $x^{-1}$. A product never has this problem, even when it is not written as a sum: $x(x + 1)$ expands to $x^2 + x$, so it is a polynomial. When a division does not come out even, the result is a quotient and a remainder, as in integer division.",
      sectionId: "1"
    },
    obj3: {
      question: "Is a constant like $5$ a polynomial?",
      answer: "Yes. A nonzero constant is a polynomial of degree $0$: it has one term, $5 = 5x^0$, and the exponent $0$ is a whole number. It is the simplest member of the family. Its graph is a horizontal line, and it has no roots, since its value is never zero. The constant $0$ is the one exception to the degree rule: it has no nonzero term, so it has no highest degree.",
      sectionId: "3"
    },
    obj4: {
      question: "Is the leading term always the first term of a polynomial?",
      answer: "Only when the polynomial is in standard form. The leading term is the term of highest degree, wherever it is written. In $3 + 2x^2 - x$ the first term is $3$, but the degrees are $0$, $2$ and $1$, so the leading term is $2x^2$, the leading coefficient is $2$ and the degree is $2$. Rewriting it in standard form, $2x^2 - x + 3$, puts the leading term first.",
      sectionId: "5"
    },
    obj5: {
      question: "Can you find every coefficient of a polynomial from just two of its values?",
      answer: "Yes, if all the coefficients are non-negative integers. First $P(1)$ gives their sum $S$, so no coefficient is larger than $S$. Then $P(S + 1)$, written in base $S + 1$, lists the coefficients as its digits. For $2x^2 + 3x + 1$, $P(1) = 6$ and $P(7) = 120$, and $120 = 2 \\cdot 49 + 3 \\cdot 7 + 1$ is $231$ in base $7$: the coefficients $2$, $3$, $1$.",
      sectionId: "6"
    }
  }

  // MistakeFix batch 5, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-first-term-as-the-leading-term', name: `Taking the first term as the leading term`, errorAt: 0,
        what: `A polynomial is written with its terms out of order, and the first term written is taken as the leading term, so the leading coefficient and the degree are read from the wrong term.`,
        wrong: [`In $3 + 2x^2 - x$, the first term is $3$, so the leading coefficient is taken as $3$ and the degree as $0$.`],
        right: [`The degrees of the terms are $0$, $2$ and $1$. The highest is $2$, so the leading term is $2x^2$, the leading coefficient is $2$ and the degree is $2$. In standard form the polynomial is $2x^2 - x + 3$.`],
        why: `Most polynomials are met in standard form, where the leading term does come first, and the habit of reading the first term carries over to polynomials that are not.`,
        check: `Rewrite the polynomial in standard form before naming its leading term, or list the degree of every term and pick the largest.` },
      { id: 'squaring-a-binomial-term-by-term', name: `Squaring a binomial term by term`, errorAt: 1,
        what: `A binomial is squared by squaring each of its two terms, as if the exponent could be distributed over the sum.`,
        wrong: [`$$(x + 3)^2$$`, `$$= x^2 + 3^2 = x^2 + 9$$`],
        right: [`$$(x + 3)^2$$`, `Write the square as a product and multiply every term by every term.
$$= (x + 3)(x + 3)$$
$$= x^2 + 3x + 3x + 9 = x^2 + 6x + 9$$`],
        why: `Powers do distribute over products, $(3x)^2 = 9x^2$, and the same move is applied to a sum, where it fails.`,
        check: `Substitute a simple value. At $x = 1$, $(1 + 3)^2 = 16$, while $1^2 + 9 = 10$ and $1^2 + 6 + 9 = 16$.` },
      { id: 'factoring-a-sum-of-squares', name: `Factoring a sum of squares`, errorAt: 0,
        what: `The difference-of-squares pattern $a^2 - b^2 = (a + b)(a - b)$ is applied to a sum $a^2 + b^2$.`,
        wrong: [`$$x^2 + 9 = (x + 3)(x - 3)$$`],
        right: [`Multiplying back shows the factors give a difference, not a sum.`, `$$(x + 3)(x - 3) = x^2 - 3x + 3x - 9$$
$$= x^2 - 9$$`, `Since $x^2 \\geq 0$, the value of $x^2 + 9$ is at least $9$ for every real $x$, so it has no real roots and, by the Factor Theorem, no real linear factors. Over the real numbers, $x^2 + 9$ is irreducible.`],
        why: `The two expressions $x^2 - 9$ and $x^2 + 9$ differ only in one sign, and the pattern for the first is learned so well that it is applied to both.`,
        check: `Multiply the proposed factors back out and compare the result with the original, sign by sign.` },
      { id: 'evaluating-at-the-wrong-sign', name: `Evaluating at the wrong sign`, errorAt: 0,
        what: `The Remainder Theorem is applied to a divisor of the form $(x + a)$, and the polynomial is evaluated at $a$ instead of $-a$.`,
        wrong: [`Dividing $P(x) = x^3 - 2x + 4$ by $(x + 3)$, the remainder is taken as $P(3) = 27 - 6 + 4 = 25$.`],
        right: [`Write the divisor in the form $(x - a)$: $x + 3 = x - (-3)$, so $a = -3$.`, `$$P(-3) = (-3)^3 - 2(-3) + 4$$
$$= -27 + 6 + 4 = -17$$`, `The remainder is $-17$.`],
        why: `The theorem is stated for $(x - a)$, and the number visible in $(x + 3)$ is $3$, so the minus sign in the statement is lost.`,
        check: `The value to substitute is the one that makes the divisor zero. $x + 3 = 0$ at $x = -3$, not at $x = 3$. Synthetic division with $-3$ on the coefficients $1, 0, -2, 4$ also ends in $-17$.` },
    ],
  };

  // SpecialCases 2026-11-09: "Degree of a constant" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: 'The degree is the highest degree among all the terms: $4x^3 - 2x + 7$ has degree $3$.' },
    cases: [
      { when: 'nonzero constant', tag: 'degree 0', rule: 'degree $0$', examples: '$5 = 5x^0$, $7 = 7x^0$',
        why: 'It has one term, $5x^0$, with exponent zero.',
        more: 'Constants are the simplest polynomials: they assign the same value regardless of $x$.' },
      { when: 'zero polynomial', tag: 'no degree', tone: 'stop', rule: 'undefined, or $-\\infty$', examples: 'the expression $0$',
        why: 'It has no nonzero terms, so no highest degree exists.',
        more: 'Conventions vary: some texts leave the degree undefined, others assign $-\\infty$. This is why some theorems explicitly exclude the zero polynomial.' },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    endBehavior: scenePicture({"expressions":[{"text":"a = 1","slider":{"min":-2,"max":2,"step":0}},{"text":"y = a*x^3 + x^2 - 2x","color":"#2563EB","width":2.5}],"view":{"cx":0,"cy":0,"ux":0.0125,"uy":0.04}}, {"width":560,"height":320}),
  }
  return {
  props:{
    pageTheorems,
    gsFigures,
    specialCasesData,
    pitfallData,
    faqQuestions,
    demoUnits,
    conceptIntroFigures,
    factoringBeforeAfter,
    sectionsContent,
    introContent,
    obj1Table,
    obj2Table,
    obj11Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Polynomials: Definition, Degree & Operations | Learn Math Class",
      description: "Master polynomials: definition, degree, terms, standard form, evaluation, operations, factoring, roots, graphing, and key theorems including Remainder and Factor Theorems.",
      keywords: keyWords.join(", "),
      url: "/algebra/polynomials",
      name: "Polynomials"
    },
  }
}
   }



const THEOREM_COMPONENTS = { MatrixSteps, FunctionGraph }

export default function PolynomialsPage({ pageTheorems, gsFigures, specialCasesData, pitfallData,faqQuestions, seoData,sectionsContent, introContent, obj1Table, obj2Table, obj11Table, summaryTable, schemas, demoUnits, factoringBeforeAfter, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Eight expressions built from x and numbers. Which of them belong to one family?`,
        content: [
          `A: $3x^4 - 2x^2 + 5x - 7$ $\\quad$ B: $x^2 + 1$ $\\quad$ C: $5$ $\\quad$ D: $x^{-2} + 3$`,
          `E: $\\sqrt{x} + 1$ $\\quad$ F: $\\frac{1}{x} + 4$ $\\quad$ G: $2^x$ $\\quad$ H: $\\frac{1}{2}x^3 - x$`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Writing down the powers of x each one uses settles it: A, B, C and H belong; D, E, F and G do not.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `Every failure has the same flaw: a power of x that is not a whole number 0, 1, 2, … — or x in the exponent instead of the base.`,
        content: [
          `Certain expressions fail to qualify. The expression $x^{-2} + 3$ contains a negative exponent and is not a polynomial. The expression $\\sqrt{x} + 1$ involves a fractional exponent ($x^{1/2}$) and is not a polynomial. The expression $\\frac{1}{x} + 4$ places the variable in a denominator, equivalent to $x^{-1}$, and is not a polynomial. The expression $2^x$ has the variable in the exponent rather than the base and is not a polynomial. Each of these violates the requirement that exponents be non-negative integers.`,
          <DiagramFrame
            key={'property-sheet-not-polynomials'}
            id="expressions-that-are-not-polynomials"
            title="Expressions That Are Not Polynomials"
            source="/algebra/polynomials"
            related={false}
          >
            <PropertySheet data={notPolynomialCards} variant="cards" />
          </DiagramFrame>,
          `The coefficients are free: the $\\frac{1}{2}$ in H is allowed, because only the exponents are restricted.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [polynomial](!/algebra/definitions#polynomial) is a sum of terms $a x^k$, where each coefficient $a$ is a fixed number and each exponent $k$ is a non-negative integer.`,
        formula: [
          `A polynomial in the variable $x$ is an expression of the form:`,
          `@academic[formula_callout:What is a Polynomial?
$$a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_2x^2 + a_1x + a_0$$]@`,
          `The components are straightforward. The variable $x$ represents an unknown quantity. The coefficients $a_0, a_1, \\ldots, a_n$ are fixed numbers — typically real numbers, though complex coefficients appear in advanced contexts. The exponents on $x$ must be non-negative integers: $0, 1, 2, 3$, and so on.`,
        ],
        footer: `So A, B, C and H are polynomials; D, E, F and G are not.`,
      },
      {
        id: 'kind',
        lead: `Polynomials form a family that adding, subtracting and multiplying never leave.`,
        content: [
          `The expression $3x^4 - 2x^2 + 5x - 7$ is a polynomial. So is $x^2 + 1$. So is the constant $5$, which can be written as $5x^0$. The simplest polynomial is just a number; the most complex have no upper limit on degree or number of terms.`,
          <Theorem key={'thm-closure'} id="closure" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `Division, however, can break the pattern: $\\frac{x^2 + 1}{x}$ is not a polynomial.`,
          `@academic[punchline:A polynomial uses only whole-number powers of the variable; a negative, fractional or variable exponent puts an expression outside the family.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Judge an expression by what it simplifies to, not by how it looks.`,
        content: `$x(x + 1)$ is not written as a sum of terms, yet it is a polynomial: expanding gives $x^2 + x$. The names for the parts of a polynomial — terms, coefficients, leading term — are set out next, in [vocabulary](!/algebra/polynomials#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers vocabulary, degree and classification, standard form, evaluating, operations, factoring, roots and zeros, graphing, and the key theorems.`,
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

    // obj1: prose + non-examples aggregation table
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },

    // obj2: prose + vocabulary glossary aggregation table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-polynomials-vocabulary-matrix'}
            id="polynomials-vocabulary-matrix"
            title="Vocabulary"
            source="/algebra/polynomials"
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
          <DiagramFrame
            key={'special-cases-polynomial-degree-edge-cases'}
            id="polynomial-degree-edge-cases"
            title="Degree of a constant"
            source="/algebra/polynomials"
            related={false}
            before={"One row for each kind of constant polynomial. Click a row for the reason behind it."}
            after={"The rule fails only for $0$, the one polynomial with no nonzero term to take a degree from."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj3.afterCases,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-degrees'} dangerouslySetInnerHTML={{ __html: demoUnits.degrees }} />,
          `Higher degrees allow more bends, which is why degree is the first thing to read off a polynomial.`,
          <DiagramFrame
            key={'taxonomy-polynomials-classification-by-degree'}
            id="polynomials-classification-by-degree"
            title="Classification by Degree"
            source="/algebra/polynomials"
            related={false}
          >
            <Taxonomy data={tx_polynomialDegrees} variant="scale" />
          </DiagramFrame>,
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
          <Theorem key={'thm-evaluation-respects-operations'} id="evaluation-respects-operations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-evaluate'} dangerouslySetInnerHTML={{ __html: demoUnits.evaluate }} />,
          `Evaluating at many inputs and joining the points is the most basic way to sketch the graph.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-multiply'} dangerouslySetInnerHTML={{ __html: demoUnits.multiply }} />,
          `Division reverses this grid, and the operations page treats all four in turn.`,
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
            id="factoring-before-after"
            title="Factoring x² − 5x + 6"
            source="/algebra/polynomials"
            before={"The section's example in its two forms. Compare what each panel lets you read off."}
            after={"In factored form each factor $(x - r)$ marks a root at $x = r$, so the roots of $x^2 - 5x + 6$ are $x = 2$ and $x = 3$. The [roots page](!/algebra/polynomials/roots) works this reading for every degree."}
          >
            <BeforeAfter
              data={factoringBeforeAfter}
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
          <Theorem key={'thm-fundamental-theorem'} id="fundamental-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-turning-points-bound'} id="turning-points-bound" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj10.contentAfterRule2,
          <GraphSliders key={'gs-endBehavior'} picture={gsFigures.endBehavior} caption={"Move the leading coefficient $a$ in $y = ax^3 + x^2 - 2x$. For $a > 0$ the graph falls on the left and rises on the right; for $a \u003c 0$ the ends swap. At $a = 0$ the degree drops to $2$ and both ends rise."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "The middle of the graph changes in its own way, but the two ends obey the leading term alone. One sign decides both of them.", /* gs-remark: the closing words after the small graph */
        ]
    },

    // obj11: prose + 3-theorems aggregation table
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-polynomials-key-theorems-matrix'}
            id="polynomials-key-theorems-matrix"
            title="Key Theorems"
            source="/algebra/polynomials"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrame>,
        ]
    },

    // obj12: NEW capstone with summary table — degree taxonomy of the polynomial family
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-polynomials-summary-polynomial-family-degree-matrix'}
            id="polynomials-summary-polynomial-family-degree-matrix"
            title="Summary: The Polynomial Family by Degree"
            source="/algebra/polynomials"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
            id="polynomial-pitfalls"
            title="Common pitfalls with polynomials"
            source="/algebra/polynomials"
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
        title:`Polynomials FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Polynomials</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
   secondaryNavMode="children"
   secondaryNavTitle="More in this Section" 
   
   />
   <LessonLinks url="/algebra/polynomials" />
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