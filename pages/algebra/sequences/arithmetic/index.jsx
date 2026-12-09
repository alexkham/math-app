// tables-optimized: v4 | 2026-06-03 | 2 tables (obj3 aggregation, obj7 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Arithmetic sequences grow by a constant difference. The page covers the definition and notation, how to identify an arithmetic sequence, the nth term and recursive formulas, the sum of an arithmetic series and the arithmetic mean, with examples and a summary at a glance.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="58" x2="70" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="11.0" y="50.666666666666664" width="8.0" height="7.333333333333333" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="21.0" y="43.333333333333336" width="8.0" height="14.666666666666666" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="31.0" y="36.0" width="8.0" height="22.0" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="41.0" y="28.666666666666668" width="8.0" height="29.333333333333332" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="51.0" y="21.33333333333333" width="8.0" height="36.66666666666667" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="61.0" y="14.0" width="8.0" height="44.0" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="40" y="72" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">+2 each step</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Finding Terms"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Given","features":[{"id":"c1","name":"Find","type":"text"},{"id":"c2","name":"Equation / approach","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"a₁, d","values":{"c1":"aₙ","c2":"aₙ = a₁ + (n − 1)d — substitute directly","c3":"a₁ = 4, d = 6 → a₂₀ = 4 + 19·6 = 118"}},{"id":"r2","name":"a₁, aₙ, n","values":{"c1":"d","c2":"d = (aₙ − a₁) ⁄ (n − 1)","c3":"a₁ = 3, a₈ = 24 → d = 21 ⁄ 7 = 3"}},{"id":"r3","name":"aₙ, d, n","values":{"c1":"a₁","c2":"a₁ = aₙ − (n − 1)d","c3":"a₁₂ = 50, d = 4 → a₁ = 50 − 44 = 6"}},{"id":"r4","name":"a₁, d, a value v","values":{"c1":"n (position of v)","c2":"n = (v − a₁) ⁄ d + 1; if non-integer, v is not in the sequence","c3":"a₁ = 7, d = 5, v = 52 → n = 45⁄5 + 1 = 10"}},{"id":"r5","name":"Two non-consecutive terms","values":{"c1":"a₁ and d","c2":"solve the 2-equation linear system in a₁, d","c3":"a₃ = 11, a₉ = 35 → 6d = 24 → d = 4, a₁ = 3"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the nth term of an arithmetic sequence", href: "/algebra/methods/arithmetic-sequence-nth-term", desc: "Find the common difference, then $a_n = a_1 + (n - 1)d$; also from two given terms.", level: "composite", here: "#3" },
      { skill: "Sum an arithmetic series", href: "/algebra/methods/arithmetic-series-sum", desc: "Count the terms, then $S_n = \\frac{n}{2}(a_1 + a_n)$, or the version with $d$.", level: "composite", here: "#5" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Convert a recursive formula to an explicit one", href: "/algebra/methods/recursive-to-explicit", desc: "Read the step rule, decide arithmetic or geometric, write the closed form, check it.", level: "composite" },
      { skill: "Sum a finite geometric series", href: "/algebra/methods/geometric-series-sum", desc: "Count the terms, then $S_n = a_1\\frac{1 - r^n}{1 - r}$.", level: "composite" },
      { skill: "Find the nth term of a geometric sequence", href: "/algebra/methods/geometric-sequence-nth-term", desc: "Find the common ratio, then $a_n = a_1 r^{\\,n-1}$; also from two given terms.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/arithmetic')
const keyWords = [
  "arithmetic sequence",
  "arithmetic progression",
  "common difference",
  "arithmetic sequence formula",
  "general term arithmetic sequence",
  "arithmetic series",
  "sum of arithmetic sequence",
  "arithmetic series formula",
  "arithmetic mean",
  "recursive formula arithmetic sequence",
  "explicit formula arithmetic sequence",
  "nth term arithmetic sequence",
  "find common difference",
  "arithmetic sequence examples",
  "arithmetic sequence calculator",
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a₁, d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub> = a₁ + (n − 1)d — substitute directly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 4, d = 6 → a<sub>20</sub> = 4 + 19·6 = 118</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a₁, a<sub>n</sub>, n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d = (a<sub>n</sub> − a₁) ⁄ (n − 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 3, a₈ = 24 → d = 21 ⁄ 7 = 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a<sub>n</sub>, d, n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = a<sub>n</sub> − (n − 1)d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁₂ = 50, d = 4 → a₁ = 50 − 44 = 6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a₁, d, a value v</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n (position of v)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = (v − a₁) ⁄ d + 1; if non-integer, v is not in the sequence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 7, d = 5, v = 52 → n = 45⁄5 + 1 = 10</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Two non-consecutive terms</td>
      <td style="padding: 12px 15px; color: #34495e;">a₁ and d</td>
      <td style="padding: 12px 15px; color: #34495e;">solve the 2-equation linear system in a₁, d</td>
      <td style="padding: 12px 15px; color: #34495e;">a₃ = 11, a₉ = 35 → 6d = 24 → d = 4, a₁ = 3</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — summary capstone: every formula and property at a glance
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Common difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d = a<sub>n+1</sub> − a<sub>n</sub> (constant for every n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5, 12, 19, 26 → d = 7</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Explicit (n-th term)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub> = a₁ + (n − 1) · d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 4, d = 6 → a<sub>n</sub> = 4 + 6(n − 1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recursive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = c; a<sub>n</sub> = a<sub>n−1</sub> + d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₁ = 4, a<sub>n</sub> = a<sub>n−1</sub> + 6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Series sum (with a<sub>n</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S<sub>n</sub> = n⁄2 · (a₁ + a<sub>n</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 + 2 + … + 100 = 100⁄2 · 101 = 5050</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Series sum (with d)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">S<sub>n</sub> = n⁄2 · (2a₁ + (n − 1) · d)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">used when a<sub>n</sub> is not known directly</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Arithmetic-mean property</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sub>n</sub> = (a<sub>n−1</sub> + a<sub>n+1</sub>) ⁄ 2 for interior terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every interior term is the mean of its two neighbors</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inserting k means between a, b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d = (b − a) ⁄ (k + 1); inserts a + d, a + 2d, …, a + kd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 means between 5, 25 → d = 5; 5, 10, 15, 20, 25</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Linear-function structure</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sub>n</sub> = d · n + (a₁ − d) — slope d, intercept (a₁ − d); plotted vs n the terms lie on a straight line</td>
      <td style="padding: 12px 15px; color: #34495e;">d &gt; 0 increasing, d &lt; 0 decreasing, d = 0 constant</td>
    </tr>
  </tbody>
</table>
`

//  const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `An arithmetic sequence is a sequence in which consecutive terms differ by a constant $d$, called the **common difference**:

// $$a_{n+1} - a_n = d \\quad \\text{for all } n$$

// Starting from a first term $a_1$, the sequence unfolds as $a_1, a_1 + d, a_1 + 2d, a_1 + 3d, \\ldots$. The general term is:

// $$a_n = a_1 + (n - 1)d$$

// The common difference $d$ can be any real number. When $d > 0$, the sequence increases: $3, 7, 11, 15, \\ldots$ has $d = 4$. When $d < 0$, it decreases: $20, 17, 14, 11, \\ldots$ has $d = -3$. When $d = 0$, every term equals $a_1$ — a constant sequence, which is arithmetic in the trivial sense.

// The explicit formula $a_n = a_1 + (n-1)d$ has the same structure as a linear function $f(x) = mx + b$: the common difference $d$ plays the role of slope, and the sequence's terms lie on a straight line when plotted against their indices.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Identifying Arithmetic Sequences`,
//     content: `To determine whether a given sequence is arithmetic, compute the differences between consecutive terms. If every difference equals the same value, the sequence is arithmetic and that value is $d$.

// The sequence $5, 12, 19, 26, 33$ has differences $7, 7, 7, 7$. All equal, so it is arithmetic with $d = 7$.

// The sequence $1, 4, 9, 16, 25$ has differences $3, 5, 7, 9$. These are not constant, so the sequence is not arithmetic. (It is the sequence of perfect [square numbers](!/algebra/sequences/square-numbers), which grows quadratically rather than linearly.)

// The test applies to any number of terms: compute all consecutive differences and check for uniformity. A single pair of unequal differences is enough to disqualify. Conversely, if only a few terms are given, the test cannot confirm an arithmetic pattern with certainty — the sequence $2, 4, 6$ could continue as $8, 10, \\ldots$ (arithmetic) or as $10, 16, \\ldots$ (something else). The rule generating the sequence, not just a finite sample, is what determines its type.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Finding Terms`,
//     content: `The explicit formula $a_n = a_1 + (n-1)d$ contains four quantities: $a_n$, $a_1$, $n$, and $d$. Given any three, the fourth can be found by solving the equation.

// Finding a specific term: if $a_1 = 4$ and $d = 6$, then $a_{20} = 4 + 19 \\cdot 6 = 118$.

// Finding the common difference: if $a_1 = 3$ and $a_8 = 24$, then $24 = 3 + 7d$, so $d = 3$.

// Finding the first term: if $a_{12} = 50$ and $d = 4$, then $50 = a_1 + 11 \\cdot 4$, so $a_1 = 6$.

// Finding the position of a term: if $a_1 = 7$, $d = 5$, and some term equals $52$, then $52 = 7 + (n-1) \\cdot 5$, so $n - 1 = 9$ and $n = 10$. The value $52$ is the $10$th term. If the equation yields a non-integer $n$, the value does not appear in the sequence.

// When two non-consecutive terms are given — say $a_3 = 11$ and $a_9 = 35$ — write both in terms of $a_1$ and $d$: $a_1 + 2d = 11$ and $a_1 + 8d = 35$. Subtracting gives $6d = 24$, so $d = 4$, and back-substituting gives $a_1 = 3$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Recursive Formula`,
//     content: `The recursive definition of an arithmetic sequence specifies a starting value and a rule for getting from one term to the next:

// $$a_1 = c, \\quad a_n = a_{n-1} + d$$

// Each term is built from the immediately preceding term by adding $d$. This formulation makes the constant-difference structure explicit but requires computing all earlier terms to reach a later one.

// Converting from recursive to explicit: if $a_1 = c$ and $a_n = a_{n-1} + d$, then after applying the rule $n - 1$ times, $a_n = c + (n-1)d$. The explicit formula is a direct consequence of adding $d$ repeatedly.

// Converting from explicit to recursive: given $a_n = a_1 + (n-1)d$, observe that $a_n - a_{n-1} = d$, which gives the recursive rule $a_n = a_{n-1} + d$ with initial value $a_1$.

// Both representations define the same sequence. The explicit form is better for computing isolated terms; the recursive form is better for understanding the building process and connects naturally to the idea of [sequences defined by recurrence](!/algebra/sequences/#2).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Arithmetic Series`,
//     content: `The sum of the first $n$ terms of an arithmetic sequence is called an **arithmetic series**, denoted $S_n$:

// $$S_n = a_1 + a_2 + a_3 + \\cdots + a_n$$

// The closed-form formula is:

// $$S_n = \\frac{n}{2}(a_1 + a_n)$$

// The derivation is straightforward. Write the sum forwards and backwards:

// $$S_n = a_1 + (a_1 + d) + (a_1 + 2d) + \\cdots + a_n$$

// $$S_n = a_n + (a_n - d) + (a_n - 2d) + \\cdots + a_1$$

// Adding these two expressions term by term, every pair sums to $a_1 + a_n$, and there are $n$ such pairs:

// $$2S_n = n(a_1 + a_n)$$

// Dividing by $2$ gives the result. An equivalent form replaces $a_n$ with $a_1 + (n-1)d$:

// $$S_n = \\frac{n}{2}(2a_1 + (n-1)d)$$

// This version is useful when $a_n$ is not known directly.

// The sum of the first $100$ natural numbers, famously attributed to the young Gauss: $a_1 = 1$, $a_{100} = 100$, so $S_{100} = \\frac{100}{2}(1 + 100) = 5050$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Arithmetic Mean`,
//     content: `The arithmetic mean of two numbers $a$ and $b$ is:

// $$M = \\frac{a + b}{2}$$

// In an arithmetic sequence, every term (except the first and last) is the arithmetic mean of its two neighbors:

// $$a_n = \\frac{a_{n-1} + a_{n+1}}{2}$$

// This follows directly from the constant-difference property: since $a_n - a_{n-1} = a_{n+1} - a_n = d$, adding the neighbors gives $a_{n-1} + a_{n+1} = 2a_n$.

// Inserting arithmetic means between two values is the reverse problem: given endpoints $a$ and $b$, place $k$ terms between them so that the resulting $k + 2$ values form an arithmetic sequence. The common difference must be $d = \\frac{b - a}{k + 1}$, and the inserted terms are $a + d, a + 2d, \\ldots, a + kd$.

// For example, inserting $3$ arithmetic means between $5$ and $25$ requires $d = \\frac{25 - 5}{4} = 5$, producing the sequence $5, 10, 15, 20, 25$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Arithmetic Sequences at a Glance`,
//     content: `The page defined the common difference, derived the explicit and recursive formulas, the two equivalent series-sum formulas, the arithmetic-mean property, and the procedure for inserting means between two values. The table below collects each formula with a representative example for quick reference.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// }



// /algebra/sequences/arithmetic — sectionsContent v2
// 6 callouts: obj1 (2), obj4 (1), obj5 (1), obj6 (2). obj2/obj3/obj7 untouched.

// Concept introduction (section 1, "Definition") — template G, exclusion.
// Running instance: six number patterns A–F, four of them arithmetic,
// including the section's 3, 7, 11, 15 and 20, 17, 14, 11. Old obj1 text is
// kept in sectionsContent.obj1, unused; its two formula boxes, formulas link,
// four passages, the arithLine demo frame, its line and the punchline are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSortTable = ciTableOpen(['pattern', 'terms', 'next minus previous', 'same step every time?']) +
  ciRow(['A', '3, 7, 11, 15', '4, 4, 4', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B', '20, 17, 14, 11', '−3, −3, −3', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['C', '1, 4, 9, 16', '3, 5, 7', 'no']) +
  ciRow(['D', '2, 4, 8, 16', '2, 4, 8', 'no'], { shade: true }) +
  ciRow(['E', '5, 5, 5, 5', '0, 0, 0', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['F', '1, 1.5, 2, 2.5', '0.5, 0.5, 0.5', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `An arithmetic sequence is a sequence in which consecutive terms differ by a constant $d$, called the **common difference**:

@academic[formula_callout:Common Difference
$$a_{n+1} - a_n = d$$
/algebra/formulas#common_difference]@

Starting from a first term $a_1$, the sequence unfolds as $a_1, a_1 + d, a_1 + 2d, a_1 + 3d, \\ldots$. The general term is:

@academic[formula_callout:General Term (Arithmetic Sequence)
$$a_n = a_1 + (n - 1)d$$
/algebra/formulas#general_term_arithmetic_sequence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The common difference $d$ can be any real number. When $d > 0$, the sequence increases: $3, 7, 11, 15, \\ldots$ has $d = 4$. When $d < 0$, it decreases: $20, 17, 14, 11, \\ldots$ has $d = -3$. When $d = 0$, every term equals $a_1$ — a constant sequence, which is arithmetic in the trivial sense.

The explicit formula $a_n = a_1 + (n-1)d$ has the same structure as a linear function $f(x) = mx + b$: the common difference $d$ plays the role of slope, and the sequence's terms lie on a straight line when plotted against their indices.`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Sequence Notation`,
    lead: `The subscript that means position, the recurrence written in two index frames, and the two compressions — braces for the whole sequence, sigma for its sum.`,
    entries: [
      {
        id: 'position-subscript',
        tex: `$a_n$`,
        read: `a sub n — the n-th term`,
        means: `The subscript is a **position**: $a_7$ is whatever sits in seventh place. One letter plus a counter names infinitely many values — the counter $n$ ranges, unlike the fixed job-title subscripts of [polynomial coefficients](!/algebra/polynomials/roots#notation) or the two-name enumeration of [quadratic roots](!/algebra/equations/quadratic#notation).`,
        cases: `Where counting starts is a convention: this page and most school texts begin at $a_1$; computer science and many analysis texts begin at $a_0$, which shifts every formula — the general term becomes $a_0 + nd$, not $a_1 + (n-1)d$.`,
        alsoWritten: `$a(n)$ — function notation, honest about what a sequence is (a function on the integers) but rare in print.`,
        confusedWith: `An exponent's job. $a_n$ selects, $a^n$ multiplies — the raised/lowered distinction carries the entire meaning.`,
      },
      {
        id: 'recurrence-frames',
        tex: `$a_{n+1} = a_n + d \\;\\equiv\\; a_n = a_{n-1} + d$`,
        read: `Each term is the previous term plus d — written from either end`,
        means: `One rule, two index frames: stepping forward from $n$, or looking back from $n$. The **Definition** above uses the first; the **Recursive Formula** below uses the second. They differ by nothing but where the window sits.`,
        cases: `A recurrence is incomplete without its anchor: $a_1 = c$ must ride along, or the rule generates no particular sequence at all — every choice of first term satisfies it.`,
        alsoWritten: `$a_{n+1} - a_n = d$ — the difference form, stating the same rule as a property rather than a recipe.`,
        confusedWith: `Two different rules. Shifting every index by one changes no content — but mixing frames mid-computation, reading $a_{n-1}$ in one line as the $a_n$ of the next, silently shifts the whole sequence by a step.`,
      },
      {
        id: 'braces-and-sigma',
        tex: `$\\{a_n\\}$ · $\\sum_{k=1}^{n} a_k$`,
        read: `The sequence a-n; the sum of a-k, for k from one to n`,
        means: `Two compressions. Braces promote the terms to a single object — the whole sequence. Sigma compresses the sum $S_n$ of **Arithmetic Series** below: the index $k$ starts at the lower bound, walks to the upper, and contributes one term per step.`,
        cases: `The summation index is a dummy — $\\sum a_k$ and $\\sum a_j$ are the same number, and $k$ vanishes from the answer, exactly like the [definite integral's](!/calculus/integrals/definite#2) variable of integration.`,
        alsoWritten: `$a_1 + a_2 + \\cdots + a_n$ — the dotted form the body uses; sigma is its exact abbreviation. $(a_n)$ — parentheses instead of braces, common in analysis.`,
        confusedWith: `Set braces. $\\{a_n\\}$ is ordered and repeats freely; a [set](!/set-theory/basics) $\\{2, 4, 6\\}$ is unordered with duplicates erased — same glyphs, incompatible objects, which is why analysis texts prefer $(a_n)$.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/sequences`,
    parentLabel: `Sequences`,
  },
  obj2: {
    title: `Identifying Arithmetic Sequences`,
    content: `To determine whether a given sequence is arithmetic, compute the differences between consecutive terms. If every difference equals the same value, the sequence is arithmetic and that value is $d$.

The sequence $5, 12, 19, 26, 33$ has differences $7, 7, 7, 7$. All equal, so it is arithmetic with $d = 7$.

The sequence $1, 4, 9, 16, 25$ has differences $3, 5, 7, 9$. These are not constant, so the sequence is not arithmetic. (It is the sequence of perfect [square numbers](!/algebra/sequences/square-numbers), which grows quadratically rather than linearly.)

@academic[pitfall,aside:true,width:35%:Subtracting in the wrong order
Taking each term minus the next one: for $20, 17, 14, 11$ that gives $20 - 17 = 3$, so $d = 3$, as if the sequence rose. The difference is later minus earlier, $17 - 20 = -3$, so $d = -3$.
[Read more](!#pitfall-subtracting-in-the-wrong-order)]@

The test applies to any number of terms: compute all consecutive differences and check for uniformity. A single pair of unequal differences is enough to disqualify. Conversely, if only a few terms are given, the test cannot confirm an arithmetic pattern with certainty — the sequence $2, 4, 6$ could continue as $8, 10, \\ldots$ (arithmetic) or as $10, 16, \\ldots$ (something else). The rule generating the sequence, not just a finite sample, is what determines its type.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Finding Terms`,
    content: `The explicit formula $a_n = a_1 + (n-1)d$ contains four quantities: $a_n$, $a_1$, $n$, and $d$. Given any three, the fourth can be found by solving the equation.

Finding a specific term: if $a_1 = 4$ and $d = 6$, then $a_{20} = 4 + 19 \\cdot 6 = 118$.

@academic[pitfall,aside:true,width:35%:Counting n steps instead of n − 1
Writing $a_{20} = 4 + 20 \\cdot 6 = 124$ adds $d$ once too often, since $a_1$ already stands in place $1$. Only $19$ steps lead to place $20$: $a_{20} = 4 + 19 \\cdot 6 = 118$.
[Read more](!#pitfall-counting-n-steps-instead-of-n-1)]@

Finding the common difference: if $a_1 = 3$ and $a_8 = 24$, then $24 = 3 + 7d$, so $d = 3$.

Finding the first term: if $a_{12} = 50$ and $d = 4$, then $50 = a_1 + 11 \\cdot 4$, so $a_1 = 6$.

Finding the position of a term: if $a_1 = 7$, $d = 5$, and some term equals $52$, then $52 = 7 + (n-1) \\cdot 5$, so $n - 1 = 9$ and $n = 10$. The value $52$ is the $10$th term. If the equation yields a non-integer $n$, the value does not appear in the sequence.

@academic[example:Example
When two non-consecutive terms are given — say $a_3 = 11$ and $a_9 = 35$ — write both in terms of $a_1$ and $d$: $a_1 + 2d = 11$ and $a_1 + 8d = 35$. Subtracting gives $6d = 24$, so $d = 4$, and back-substituting gives $a_1 = 3$.]@


The same position test shows which numbers a sequence can hold. In $3, 7, 11, 15, \\ldots$ a value $v$ appears only when $\\frac{v - 3}{4}$ is a whole number, that is, when $v$ leaves remainder $3$ on division by $4$. Every perfect square leaves remainder $0$ or $1$, so this sequence contains no square at all. The sequence $1, 4, 7, 10, \\ldots$, by contrast, already holds $1$, $4$ and $16$ among its first six terms.

To find any term of your own arithmetic sequence, use the [arithmetic sequence calculator](!/algebra/calculators/sequences/arithmetic-sequence).`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Recursive Formula`,
    content: `The recursive definition of an arithmetic sequence specifies a starting value and a rule for getting from one term to the next:

@academic[formula_callout:Recursive Form (Arithmetic Sequence)
$$a_1 = c, \\quad a_n = a_{n-1} + d$$
/algebra/formulas#recursive_form_arithmetic_sequence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Each term is built from the immediately preceding term by adding $d$. This formulation makes the constant-difference structure explicit but requires computing all earlier terms to reach a later one.

Converting from recursive to explicit: if $a_1 = c$ and $a_n = a_{n-1} + d$, then after applying the rule $n - 1$ times, $a_n = c + (n-1)d$. The explicit formula is a direct consequence of adding $d$ repeatedly.

Converting from explicit to recursive: given $a_n = a_1 + (n-1)d$, observe that $a_n - a_{n-1} = d$, which gives the recursive rule $a_n = a_{n-1} + d$ with initial value $a_1$.

Both representations define the same sequence. The explicit form is better for computing isolated terms; the recursive form is better for understanding the building process and connects naturally to the idea of [sequences defined by recurrence](!/algebra/sequences/#2).`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Arithmetic Series`,
    content: `The sum of the first $n$ terms of an arithmetic sequence is called an **arithmetic series**, denoted $S_n$:

@academic[formula_callout:Arithmetic Series
$$S_n = a_1 + a_2 + a_3 + \\cdots + a_n$$]@

The closed-form formula is:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The derivation is straightforward. Write the sum forwards and backwards:

@academic[formula_callout:Arithmetic Series
$$S_n = a_1 + (a_1 + d) + (a_1 + 2d) + \\cdots + a_n$$]@

@academic[formula_callout:Arithmetic Series
$$S_n = a_n + (a_n - d) + (a_n - 2d) + \\cdots + a_1$$]@

Adding these two expressions term by term, every pair sums to $a_1 + a_n$, and there are $n$ such pairs:

@academic[formula_callout:Arithmetic Series
$$2S_n = n(a_1 + a_n)$$]@

Dividing by $2$ gives the result.`,
    afterProof: `An equivalent form replaces $a_n$ with $a_1 + (n-1)d$:

@academic[formula_callout:Arithmetic Series
$$S_n = \\frac{n}{2}(2a_1 + (n-1)d)$$]@

This version is useful when $a_n$ is not known directly.

@academic[example:Example
The sum of the first $100$ natural numbers, famously attributed to the young Gauss: $a_1 = 1$, $a_{100} = 100$, so $S_{100} = \\frac{100}{2}(1 + 100) = 5050$.]@


With $d = 1$ the formula sums any run of consecutive whole numbers. A run of $k$ terms starting at $a$ ends at $a + k - 1$, so its sum is $\\frac{k}{2}(2a + k - 1)$. Read the other way, the formula splits a number into such runs: $15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5$, and $9 = 4 + 5 = 2 + 3 + 4$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Arithmetic Mean`,
    content: `The arithmetic mean of two numbers $a$ and $b$ is:

@academic[formula_callout:Arithmetic Mean
$$M = \\frac{a + b}{2}$$
/algebra/formulas#arithmetic_mean]@

In an arithmetic sequence, every term (except the first and last) is the arithmetic mean of its two neighbors:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This follows directly from the constant-difference property: since $a_n - a_{n-1} = a_{n+1} - a_n = d$, adding the neighbors gives $a_{n-1} + a_{n+1} = 2a_n$.

Inserting arithmetic means between two values is the reverse problem: given endpoints $a$ and $b$, place $k$ terms between them so that the resulting $k + 2$ values form an arithmetic sequence. The common difference must be $d = \\frac{b - a}{k + 1}$, and the inserted terms are $a + d, a + 2d, \\ldots, a + kd$.

@academic[example:Example
For example, inserting $3$ arithmetic means between $5$ and $25$ requires $d = \\frac{25 - 5}{4} = 5$, producing the sequence $5, 10, 15, 20, 25$.]@

@academic[pitfall,aside:true,width:35%:Dividing by the number of means
Dividing $25 - 5$ by $3$ gives $d = \\frac{20}{3}$ and the list $5, \\frac{35}{3}, \\frac{55}{3}, 25$, with only two means. Three means make four steps: $d = \\frac{20}{4} = 5$.
[Read more](!#pitfall-dividing-by-the-number-of-means)]@

In this kind of problem the two endpoints are fixed and only the spacing between them is unknown. Once $d$ is found, the inserted terms follow by repeated addition, and the last step from $a + kd$ must land exactly on $b$, which checks the whole list at once.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Arithmetic Sequences at a Glance`,
    content: `This summary gathers the formulas of the page in eight rows. Each row names a formula or property with a short note on where it comes from and a link to its section, states it, and gives an example or a note on when to use it.

The first three rows describe the sequence: the common difference between neighboring terms, the explicit formula for any term from its position, and the recursive rule that builds each term from the one before. Two forms of the series sum follow, one using the last term and one using the common difference. The last rows give the arithmetic-mean property, the rule for inserting means between two values, and the reading of the sequence as a straight line.`,
    formulaSheetAfter: `Everything here grows out of adding the same step again and again. The explicit formula counts the steps, the series sums pair the terms from both ends, and the straight-line picture shows at once whether the sequence rises, falls or stays constant.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again with arithmetic sequences. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `All three slips miscount or misread the steps between terms. The difference is always a later term minus an earlier one, place $n$ is $n - 1$ steps after place $1$, and $k$ means between two endpoints make $k + 1$ steps. Putting $n = 1$ into a formula, adding $d$ to a term to see whether the next one appears, or counting the values in the finished list catches each slip in a line.`,
    link: '',
  },
}

 const introContent = {
  id: 'intro',
  title: `Constant Difference`,
  content: `An arithmetic sequence adds the same fixed value to each term to produce the next. That fixed value — the common difference — determines everything: whether the sequence rises or falls, how fast it grows, and what its partial sums look like. Arithmetic sequences are the simplest infinite pattern, and their summation formula is one of the oldest results in mathematics.`,
}

// FAQ pass 2026-10-31: kept the three notation questions. Added perfect
// squares in an arithmetic sequence (fact box under "Finding Terms"), sums
// of consecutive integers (fact box under "Arithmetic Series") and why a
// few equal steps prove nothing (one paragraph under "Identifying
// Arithmetic Sequences").
const faqQuestions = {
  obj1: {
    question: "Should a sequence start at $a_1$ or $a_0$?",
    answer: "Both conventions are in use, and the choice changes every formula. This page and most school texts begin at $a_1$, giving the general term $a_1 + (n-1)d$. Computer science and many analysis texts begin at $a_0$, where the same sequence has general term $a_0 + nd$. Neither is wrong, but mixing them shifts your answer by one full step.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is $\\{a_n\\}$ a set?",
    answer: "No, despite the braces. A sequence is ordered and repeats freely, so $\\{1, 1, 2, 1\\}$ is a perfectly good sequence. A set is unordered and erases duplicates, so the same braces there would collapse to $\\{1, 2\\}$. The glyphs collide but the objects are incompatible, which is why analysis texts often write $(a_n)$ instead.",
    sectionId: "notation"
  },
  obj3: {
    question: "Why isn't $a_n = a_{n-1} + d$ enough to define a sequence?",
    answer: "Because a recurrence without an anchor describes infinitely many sequences at once. The rule says each term exceeds the previous one by $d$, but says nothing about where to begin, so every choice of first term satisfies it equally. Pairing it with an initial value such as $a_1 = 3$ is what pins down one particular sequence.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can an arithmetic sequence contain perfect squares?",
    answer: "Yes, many do, and a sequence of whole numbers with $d > 0$ that holds one square holds infinitely many. If $x^2$ is a term, then $(x + d)^2 = x^2 + d(2x + d)$ lies a whole number of steps further on, and the same step repeats forever. Some sequences hold none at all: every term of $3, 7, 11, 15, \\ldots$ leaves remainder $3$ on division by $4$, while every square leaves $0$ or $1$.",
    sectionId: "3"
  },
  obj5: {
    question: "Which numbers can be written as a sum of consecutive positive integers?",
    answer: "Every positive whole number except the powers of $2$, that is $1, 2, 4, 8, 16, \\ldots$. A run of $k \\geq 2$ consecutive positive integers starting at $a$ adds up to $\\frac{k(2a + k - 1)}{2}$, and one of the factors $k$ and $2a + k - 1$ is odd and larger than $1$, which a power of $2$ never has. Other numbers often split in several ways: $15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5$.",
    sectionId: "5"
  },
  obj6: {
    question: "Do the first few terms prove that a sequence is arithmetic?",
    answer: "No. A finite list can only rule the pattern out: one pair of unequal differences disqualifies it, but equal differences so far confirm nothing. The list $2, 4, 6$ could go on as $8, 10, \\ldots$ or as $10, 16, \\ldots$, and $1, 3, 5, 8$ begins with two steps of $2$ before jumping by $3$. Only the rule that generates the sequence settles its type.",
    sectionId: "2"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Arithmetic Sequences and Series",
    "description": "Learn arithmetic sequences: definition, common difference, nth term formula, recursive form, sum of arithmetic series, and arithmetic mean with examples.",
    "url": "https://www.learnmathclass.com/algebra/sequences/arithmetic",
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
      "name": "Arithmetic Sequences"
    },
    "teaches": [
      "Definition of an arithmetic sequence and the common difference",
      "Explicit formula a_n = a_1 + (n-1)d for the general term",
      "Identifying arithmetic sequences by checking constant differences",
      "Finding any unknown quantity from a_n, a_1, n, and d",
      "Recursive formulation and conversion between recursive and explicit forms",
      "Arithmetic series formula and the arithmetic mean property"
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
        "name": "Arithmetic Sequences",
        "item": "https://www.learnmathclass.com/algebra/sequences/arithmetic"
      }
    ]
  },
}

  const arUp = (n) => 4 * n - 1, arDown = (n) => 23 - 3 * n;
  const arDots = (fn, color) => [1, 2, 3, 4, 5].map((n) => ({ fn, from: n, to: n, ends: ['closed', 'closed'], color }));
  const arPx = (n) => n * 388 / 6;
  const arCols = [2, 5, 8, 11, 14].flatMap((v, i) => [
    { from: 0, to: v, color: 'f', dx: arPx(i + 1), label: String(v), labelY: v / 2 - 0.4 },
    { from: v, to: 16, color: 'r', dx: arPx(i + 1), label: String(16 - v), labelY: (v + 16) / 2 - 0.4 }]);
  const fpArithLine = { kind: 'pieces', svgTitle: 'Arithmetic terms lie on straight lines: d = 4 rises, d = -3 falls', xRange: [0, 6], yRange: [-2, 24], yStep: 4, xLetter: 'n',
    pieces: [
      { fn: arUp, from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[1, 5]] },
      { fn: arDown, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[1, 5]] },
      ...arDots(arUp, 'f'), ...arDots(arDown, 'r'),
    ],
    notes: [{ x: 2.3, y: 5.4, text: '3, 7, 11, 15, 19: d = 4, slope 4', pos: 'e', color: 'f' }, { x: 2.3, y: 2.4, text: '20, 17, 14, 11, 8: d = −3, slope −3', pos: 'e', color: 'r' }],
    caption: 'Plotted against n, an arithmetic sequence is a line of slope d' };
  const fpGaussPairs = { kind: 'pieces', svgTitle: 'Columns 2+14, 5+11, 8+8, 11+5, 14+2 all reach 16, so 2S = 5 x 16', xRange: [0, 6], yRange: [0, 20], yStep: 4, xLetter: 'n',
    pieces: [{ fn: () => 16, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.6, 5.4]], label: { text: 'every column: 2 + 14 = 16', x: 3, y: 16, pos: 'n' } }],
    yBars: arCols,
    notes: [{ x: 5.45, y: 9, text: '2S₅ = 5 · 16', pos: 'e', color: 'r' }, { x: 5.45, y: 7, text: 'S₅ = 40', pos: 'e', color: 'r' }],
    caption: 'Forwards (blue) plus backwards (amber): 5 columns of 16 each' };
  const conceptIntroFigures = {
    sortTable: ciSortTable,
  };

  const demoUnits = {
    arithLine: demoUnitFrame({
      svg: renderFunctionPlotV4(fpArithLine),
      caption: 'The common difference is a slope',
      text: 'The section&#8217;s two sequences plotted as points (n, a&#8345;). Each step to the right adds d to the height, so the points sit on a straight line: 3, 7, 11, &#8230; rises 4 per step, and 20, 17, 14, &#8230; falls 3 per step. The common difference is the slope of that line, which is the link between a&#8345; = a&#8321; + (n &#8722; 1)d and f(x) = mx + b.',
    }),
    gaussPairs: demoUnitFrame({
      svg: renderFunctionPlotV4(fpGaussPairs),
      caption: 'Forwards plus backwards',
      text: 'The terms 2, 5, 8, 11, 14 stand as blue columns. The same terms in reverse order, 14, 11, 8, 5, 2, are stacked on top in amber. Each column then reaches 2 + 14 = 16, so the two copies together fill 5 columns of 16: 2S&#8325; = 5 &#183; 16 = 80 and S&#8325; = 40. That is S&#8345; = n(a&#8321; + a&#8345;)/2.',
    }),
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'subtracting-in-the-wrong-order', name: `Subtracting in the wrong order`, errorAt: 1,
        what: `When the consecutive differences are computed, each term is subtracted from the one before it instead of the one after it. The differences still come out equal, but with the wrong sign.`,
        wrong: [`For $20, 17, 14, 11$,`, `$$20 - 17 = 3, \\quad 17 - 14 = 3, \\quad 14 - 11 = 3$$
$$\\implies d = 3$$`],
        right: [`For $20, 17, 14, 11$,`, `The common difference is $d = a_{n+1} - a_n$, later term minus earlier term.`, `$$17 - 20 = -3, \\quad 14 - 17 = -3,$$
$$11 - 14 = -3$$
$$\\implies d = -3$$`],
        why: `The larger number is written first out of habit, and because all the differences agree, the constant-difference test passes and hides the sign error.`,
        check: `Add $d$ to the first term; it must give the second. $20 + 3 = 23$, not $17$, while $20 + (-3) = 17$. A falling sequence always has $d < 0$.` },
      { id: 'counting-n-steps-instead-of-n-1', name: `Counting n steps instead of n − 1`, errorAt: 1,
        what: `In the general term, $d$ is multiplied by the position $n$ instead of by $n - 1$, the number of steps from the first term.`,
        wrong: [`With $a_1 = 4$ and $d = 6$,`, `$$a_{20} = 4 + 20 \\cdot 6 = 124$$`],
        right: [`With $a_1 = 4$ and $d = 6$,`, `From place $1$ to place $20$ there are $19$ steps.`, `$$a_{20} = 4 + (20 - 1) \\cdot 6 = 4 + 114 = 118$$`, `The same slip appears when solving for $d$: from $a_1 = 3$ and $a_8 = 24$, dividing $24 - 3 = 21$ by $8$ gives $d = \\frac{21}{8}$ instead of $\\frac{21}{7} = 3$.`],
        why: `The formula is remembered as "first term plus $n$ times $d$", and the fact that $a_1$ already occupies the first place, before any $d$ is added, gets lost.`,
        check: `Put $n = 1$ into the formula; it must return $a_1$. The wrong version gives $4 + 1 \\cdot 6 = 10$, not $4$, while $4 + 0 \\cdot 6 = 4$.` },
      { id: 'dividing-by-the-number-of-means', name: `Dividing by the number of means`, errorAt: 1,
        what: `When $k$ arithmetic means are inserted between $a$ and $b$, the gap $b - a$ is split into $k$ equal parts instead of $k + 1$.`,
        wrong: [`$3$ means between $5$ and $25$,`, `$$d = \\frac{25 - 5}{3} = \\frac{20}{3}$$`, `Which gives the list $5, \\frac{35}{3}, \\frac{55}{3}, 25$, with only two values between the endpoints.`],
        right: [`$3$ means between $5$ and $25$,`, `$3$ means and $2$ endpoints make $5$ terms, and $5$ terms have $4$ steps between them.`, `$$d = \\frac{25 - 5}{3 + 1} = 5$$`, `The sequence is $5, 10, 15, 20, 25$.`],
        why: `The number of values to insert and the number of steps between neighbouring values are easy to confuse; there is always one more step than there are inserted values.`,
        check: `Count the values strictly between the endpoints in the finished list; there must be exactly $k$. Equivalently, $a + (k + 1)d$ must equal $b$: $5 + 4 \\cdot 5 = 25$.` },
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
      { name: 'Common difference', formula: '$a_{n+1} - a_n = d$, constant for every $n$', example: '$5, 12, 19, 26 \\;\\Rightarrow\\; d = 7$',
        sub: 'Always the later term minus the earlier one; [identifying arithmetic sequences](!#2) checks every consecutive pair.' },
      { name: 'Explicit (n-th term)', formula: '$a_n = a_1 + (n - 1)d$', example: '$a_1 = 4,\\; d = 6 \\;\\Rightarrow\\; a_n = 4 + 6(n - 1)$',
        sub: 'Place $n$ is reached from the first term by $n - 1$ steps of $d$, as [the definition](!#1) shows.' },
      { name: 'Recursive', formula: '$a_1 = c, \\quad a_n = a_{n-1} + d$', example: '$a_1 = 4, \\quad a_n = a_{n-1} + 6$',
        sub: 'A starting value and a rule for the next term; [the recursive formula](!#4) converts it to the explicit form and back.' },
      { name: 'Series sum (with the last term)', formula: '$\\displaystyle S_n = \\frac{n}{2}(a_1 + a_n)$', example: '$\\displaystyle 1 + 2 + \\cdots + 100 = \\frac{100}{2} \\cdot 101 = 5050$',
        sub: 'Writing the sum forwards and backwards pairs the terms into $n$ copies of $a_1 + a_n$, as [arithmetic series](!#5) derives.' },
      { name: 'Series sum (with d)', formula: '$\\displaystyle S_n = \\frac{n}{2}(2a_1 + (n-1)d)$', example: 'used when $a_n$ is not known directly',
        sub: 'The same sum with $a_n$ replaced by $a_1 + (n - 1)d$, from the end of [arithmetic series](!#5).' },
      { name: 'Arithmetic-mean property', formula: '$\\displaystyle a_n = \\frac{a_{n-1} + a_{n+1}}{2}$ for interior terms', example: 'every interior term is the mean of its two neighbors',
        sub: 'Both neighbors lie $d$ away, one on each side, so together they add to $2a_n$; see [arithmetic mean](!#6).' },
      { name: 'Inserting k means between a and b', formula: '$\\displaystyle d = \\frac{b - a}{k + 1}$; inserts $a + d, a + 2d, \\ldots, a + kd$', example: '$3$ means between $5$ and $25$: $d = 5$, giving $5, 10, 15, 20, 25$',
        sub: 'Placing $k$ terms between the endpoints makes $k + 1$ equal steps, as [inserting arithmetic means](!#6) works out.' },
      { name: 'Linear-function structure', formula: '$a_n = d \\cdot n + (a_1 - d)$: slope $d$, intercept $a_1 - d$; plotted against $n$, the terms lie on a straight line', example: '$d > 0$ increasing, $d < 0$ decreasing, $d = 0$ constant',
        sub: 'Multiplying out the explicit formula gives a linear function of $n$, as the end of [the definition](!#1) notes.' },
    ],
  };

  // ProofSteps 2026-11-08: "Pairing the terms of an arithmetic series" (align), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    align: {
      rows: [
        { label: '$S_n$ =', cells: ['$a_1$', '$a_1 + d$', '$\\cdots$', '$a_n$'] },
        { label: '$S_n$ =', cells: ['$a_n$', '$a_n - d$', '$\\cdots$', '$a_1$'] },
      ],
      sum: { label: '$2S_n$ =', cells: ['$a_1 + a_n$', '$a_1 + a_n$', '$\\cdots$', '$a_1 + a_n$'] },
      result: [
        { text: 'Every pair sums to $a_1 + a_n$, and there are $n$ such pairs:' },
        { math: '$2S_n = n(a_1 + a_n)$' },
        { text: '→' },
        { math: '$S_n = \\frac{n}{2}(a_1 + a_n)$' },
      ],
    },
  };

   return {
  props:{
    pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
     sectionsContent,
     introContent,
     obj3Table,
     capstoneTable,
     faqQuestions,
     schemas,
     demoUnits,
     conceptIntroFigures,
     seoData: {
       title: "Arithmetic Sequences: Formula, Series & Mean | Learn Math Class",
       description: "Learn arithmetic sequences: definition, common difference, nth term formula, recursive form, sum of arithmetic series, and arithmetic mean with examples.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences/arithmetic",
       name: "Arithmetic Sequences and Series"
     },
   }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function ArithmeticSequencesPage({ pageTheorems,  proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj3Table, capstoneTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six number patterns. In which of them does every step add the same amount?`,
        content: [
          `A: $3, 7, 11, 15$ $\\quad$ B: $20, 17, 14, 11$ $\\quad$ C: $1, 4, 9, 16$ $\\quad$ D: $2, 4, 8, 16$ $\\quad$ E: $5, 5, 5, 5$ $\\quad$ F: $1, 1.5, 2, 2.5$`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Subtracting each term from the next settles it: A, B, E and F always step by the same amount; C and D do not.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `In C and D the step keeps changing: the squares grow by 3, 5, 7, and the doublings by 2, 4, 8.`,
        content: [
          `What counts is only the pattern of differences. Whether the terms go up (A) or down (B), stay put (E), or are not whole numbers (F) makes no difference.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: next term minus previous term is always the same number.`,
        content: [
          `The common difference $d$ can be any real number. When $d > 0$, the sequence increases: $3, 7, 11, 15, \\ldots$ has $d = 4$. When $d < 0$, it decreases: $20, 17, 14, 11, \\ldots$ has $d = -3$. When $d = 0$, every term equals $a_1$ — a constant sequence, which is arithmetic in the trivial sense.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An **arithmetic sequence** is a sequence in which each term minus the term before it is the same constant $d$, the common difference.`,
        formula: [
          `An arithmetic sequence is a sequence in which consecutive terms differ by a constant $d$, called the **common difference**:`,
          `@academic[formula_callout:Common Difference
$$a_{n+1} - a_n = d$$
/algebra/formulas#common_difference]@`,
          `Starting from a first term $a_1$, the sequence unfolds as $a_1, a_1 + d, a_1 + 2d, a_1 + 3d, \\ldots$. The general term is:`,
          <Theorem key={'thm-arithmetic-general-term'} id="arithmetic-general-term" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
        ],
        footer: `So A ($d = 4$), B ($d = -3$), E ($d = 0$) and F ($d = 0.5$) are arithmetic; C and D are not.`,
      },
      {
        id: 'kind',
        lead: `An arithmetic sequence is a linear function read at the whole-number inputs 1, 2, 3, …`,
        content: [
          `The explicit formula $a_n = a_1 + (n-1)d$ has the same structure as a linear function $f(x) = mx + b$: the common difference $d$ plays the role of slope, and the sequence's terms lie on a straight line when plotted against their indices.`,
          <div key={'unit-arithLine'} dangerouslySetInnerHTML={{ __html: demoUnits.arithLine }} />,
          `A non-arithmetic sequence such as 1, 4, 9, 16 bends away from any line.`,
          `@academic[punchline:An arithmetic sequence is a linear function read at whole-number inputs, with the common difference as its slope.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `A few equal steps at the start are not proof: the pattern can break later.`,
        content: `$1, 3, 5, 8$ begins with steps of $2$ and $2$, then jumps by $3$. How to check a sequence properly is the subject of [identifying arithmetic sequences](!/algebra/sequences/arithmetic#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, identifying arithmetic sequences, finding terms, the recursive formula, arithmetic series, and the arithmetic mean.`,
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
            sheet={sequencesNotationSheet}
            current={'/algebra/sequences/arithmetic'}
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
            key={'feature-matrix-arithmetic-finding-terms-matrix'}
            id="arithmetic-finding-terms-matrix"
            title="Finding Terms"
            source="/algebra/sequences/arithmetic"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:Every term-finding problem comes down to the general term $a_n = a_1 + (n - 1)d$, solved for whatever is missing.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the nth term of an arithmetic sequence](!/algebra/methods/arithmetic-sequence-nth-term) →@`,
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
          <Theorem key={'thm-arithmetic-series-sum'} id="arithmetic-series-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-arithmetic-series-pairing-proof'}
            id="arithmetic-series-pairing-proof"
            title="Pairing the terms of an arithmetic series"
            source="/algebra/sequences/arithmetic"
            related={false}
            before={"The sum written forwards and backwards, lined up term by term. Every column adds to $a_1 + a_n$, which is the whole argument."}
            after={"One row climbs by $d$ exactly as fast as the other falls by $d$, so every column keeps the same total."}
          >
            <ProofSteps data={proofStepsData} variant="align" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          <div key={'unit-gaussPairs'} dangerouslySetInnerHTML={{ __html: demoUnits.gaussPairs }} />,
          `Gauss's 1 + 2 + … + 100 is the same picture with 100 columns of 101.`,
          `@academic[punchline:Any arithmetic sum equals the number of terms times the average of the first and last terms.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to sum an arithmetic series](!/algebra/methods/arithmetic-series-sum) →@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-arithmetic-mean-property'} id="arithmetic-mean-property" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'formula-summary'}
            id="arithmetic-sequence-formula-summary"
            title="Arithmetic sequence formulas"
            source="/algebra/sequences/arithmetic"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj7.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-mistakes'}
            id="arithmetic-sequence-pitfalls"
            title="Common pitfalls with arithmetic sequences"
            source="/algebra/sequences/arithmetic"
            after={sectionsContent.obj8.after}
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
        title:`Arithmetic Sequences FAQ`,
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
    //     id:'8',
    //     title:sectionsContent.obj8.title,
    //     link:sectionsContent.obj8.link,
    //     content:[
    //       sectionsContent.obj8.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Arithmetic Sequences</h1>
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
    {/* <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   /> */}
   <br/>
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}