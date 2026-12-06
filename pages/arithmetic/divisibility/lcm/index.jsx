
// tables-optimized: v4 | 2026-05-25 | 3 tables (obj2 aggregation, obj8 aggregation, obj12 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css';
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
// import { renderMultiplesLine } from '../../../../app/utils/illustrations/multiplesLine'
import {renderMultiplesLine} from '../../../../app/utils/illustrations/arithmetic/divisibility/multiplesLine'
import { renderPrimeFactorization } from '../../../../app/utils/illustrations/arithmetic/divisibility/primeFactorization'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'

import divisibilityTableDiagrams from '@/app/components/divisibility/divisibilityTableDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import arithmeticNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/arithmetic'

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Basic Properties"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Reflexivity & identity with 1","values":{"c1":"lcm(a, a) = a and lcm(a, 1) = a","c2":"lcm(7, 7) = 7; lcm(15, 1) = 15"}},{"id":"r2","name":"Commutativity","values":{"c1":"lcm(a, b) = lcm(b, a)","c2":"lcm(4, 6) = lcm(6, 4) = 12"}},{"id":"r3","name":"Lower bound","values":{"c1":"lcm(a, b) ≥ max(a, b)","c2":"lcm(4, 6) = 12 ≥ 6"}},{"id":"r4","name":"Upper bound","values":{"c1":"lcm(a, b) ≤ a · b, with equality when gcd(a, b) = 1","c2":"lcm(4, 6) = 12 ≤ 24; lcm(7, 9) = 63 = 7 · 9"}},{"id":"r5","name":"Minimality","values":{"c1":"every common multiple of a and b is also a multiple of lcm(a, b)","c2":"common multiples of 4 and 6 are 12, 24, 36, … — all multiples of 12"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import NumberLine from '@/app/components/page-components/rules/pictures/NumberLine'
import ModClock from '@/app/components/page-components/rules/pictures/ModClock'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Three Methods for LCM"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"Best for","type":"text"},{"id":"c2","name":"How it works","type":"text"},{"id":"c3","name":"Worked example","type":"text"}],"items":[{"id":"r1","name":"Listing multiples","values":{"c1":"small inputs; quick intuition; classroom explanation","c2":"write out the multiples of each number; the first number that appears in both lists is the LCM","c3":"lcm(6, 8): 6, 12, 18, 24, … and 8, 16, 24, … → first match is 24"}},{"id":"r2","name":"Prime factorization","values":{"c1":"factorizations are easy to obtain or already known","c2":"factor both numbers; for each prime, take the maximum exponent that appears in either factorization","c3":"lcm(12, 18): 12 = 2² · 3, 18 = 2 · 3² → 2² · 3² = 36"}},{"id":"r3","name":"GCD formula","values":{"c1":"larger numbers; [GCD](!/arithmetic/divisibility/gcd) already known or easily computed via the Euclidean algorithm","c2":"apply lcm(a, b) = (a · b) / gcd(a, b); for safety, divide before multiplying: (a / gcd) · b","c3":"lcm(12, 18): gcd(12, 18) = 6 → (12 · 18) / 6 = 36"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("When One Divides the Other"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Case","features":[{"id":"c1","name":"Condition","type":"text"},{"id":"c2","name":"lcm(a, b) equals…","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Minimal — one divides the other","values":{"c1":"a ∣ b","c2":"the larger: lcm(a, b) = b","c3":"lcm(5, 30) = 30"}},{"id":"r2","name":"Intermediate — share some factors","values":{"c1":"1 < gcd(a, b) < min(a, b)","c2":"(a · b) / gcd(a, b), strictly between max(a, b) and a · b","c3":"lcm(12, 18) = 36 (gcd = 6, product = 216)"}},{"id":"r3","name":"Maximal — coprime","values":{"c1":"gcd(a, b) = 1","c2":"the full product: lcm(a, b) = a · b","c3":"lcm(7, 9) = 63 = 7 · 9"}}]};






// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the least common multiple", href: "/arithmetic/methods/lcm", desc: "Find the smallest number that two or more numbers divide: take every prime with its larger exponent, or use $\\operatorname{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$.", level: "composite", here: "#12" },
    ] },
    { title: "More arithmetic methods", items: [
      { skill: "Find the GCD by prime factorization", href: "/arithmetic/methods/gcd-prime-factorization", desc: "Factor both numbers into primes and keep the shared primes with the smaller exponent: $\\gcd(72, 120) = 2^3 \\cdot 3 = 24$.", level: "composite" },
      { skill: "Add and subtract fractions", href: "/arithmetic/methods/add-subtract-fractions", desc: "Rewrite the fractions over the least common denominator, add or subtract the numerators, keep the denominator, and simplify.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/arithmetic/divisibility/lcm')

  const keyWords = [
  "least common multiple",
  "LCM",
  "find LCM",
  "LCM of two numbers",
  "common multiple",
  "LCM by prime factorization",
  "LCM using GCD",
  "LCM formula",
  "lowest common multiple",
  "LCM calculator",
  "common denominator",
  "LCM and GCD relationship",
  "how to find LCM",
  "LCM of three numbers",
  "LCM applications"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj2 — aggregation: basic LCM properties
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflexivity &amp; identity with 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(a, a) = a &nbsp;and&nbsp; lcm(a, 1) = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(7, 7) = 7; &nbsp;lcm(15, 1) = 15</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(a, b) = lcm(b, a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(4, 6) = lcm(6, 4) = 12</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lower bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(a, b) ≥ max(a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(4, 6) = 12 ≥ 6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(a, b) ≤ a · b, with equality when gcd(a, b) = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(4, 6) = 12 ≤ 24; &nbsp;lcm(7, 9) = 63 = 7 · 9</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Minimality</td>
      <td style="padding: 12px 15px; color: #34495e;">every common multiple of a and b is also a multiple of lcm(a, b)</td>
      <td style="padding: 12px 15px; color: #34495e;">common multiples of 4 and 6 are 12, 24, 36, … — all multiples of 12</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: bounds spectrum (covers obj7 + obj8)
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Case</th>
      <th style="${tableHeaders.aggregation}">Condition</th>
      <th style="${tableHeaders.aggregation}">lcm(a, b) equals…</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Minimal — one divides the other</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ∣ b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the larger: lcm(a, b) = b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(5, 30) = 30</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intermediate — share some factors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 &lt; gcd(a, b) &lt; min(a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a · b) / gcd(a, b), strictly between max(a, b) and a · b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(12, 18) = 36 &nbsp;(gcd = 6, product = 216)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Maximal — coprime</td>
      <td style="padding: 12px 15px; color: #34495e;">gcd(a, b) = 1</td>
      <td style="padding: 12px 15px; color: #34495e;">the full product: lcm(a, b) = a · b</td>
      <td style="padding: 12px 15px; color: #34495e;">lcm(7, 9) = 63 = 7 · 9</td>
    </tr>
  </tbody>
</table>
`

// obj12 — summary capstone: master three-methods reference
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Method</th>
      <th style="${tableHeaders.summary}">Best for</th>
      <th style="${tableHeaders.summary}">How it works</th>
      <th style="${tableHeaders.summary}">Worked example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Listing multiples</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small inputs; quick intuition; classroom explanation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">write out the multiples of each number; the first number that appears in both lists is the LCM</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(6, 8): &nbsp;6, 12, 18, 24, … &nbsp;and&nbsp; 8, 16, 24, … &nbsp;→ first match is 24</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Prime factorization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factorizations are easy to obtain or already known</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor both numbers; for each prime, take the <i>maximum</i> exponent that appears in either factorization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">lcm(12, 18): &nbsp;12 = 2² · 3, &nbsp;18 = 2 · 3² &nbsp;→ &nbsp;2² · 3² = 36</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">GCD formula</td>
      <td style="padding: 12px 15px; color: #34495e;">larger numbers; <a href="/arithmetic/divisibility/gcd" style="${linkStyle}">GCD</a> already known or easily computed via the Euclidean algorithm</td>
      <td style="padding: 12px 15px; color: #34495e;">apply lcm(a, b) = (a · b) / gcd(a, b); for safety, divide before multiplying: (a / gcd) · b</td>
      <td style="padding: 12px 15px; color: #34495e;">lcm(12, 18): &nbsp;gcd(12, 18) = 6 &nbsp;→ &nbsp;(12 · 18) / 6 = 36</td>
    </tr>
  </tbody>
</table>
`


// ─── ILLUSTRATIONS (multiples-line) ──────────────────────────────────────

const obj1SvgCommon = renderMultiplesLine({
  kind: 'two-track',
  range: [0, 24],
  trackA: { step: 4 },
  trackB: { step: 6 },
  highlight: 'lcm',
  info: { lines: [
    { kind: 'formula', text: 'lcm(4, 6) = 12' },
    { kind: 'separator' },
    { kind: 'list', label: 'multiples of 4:', items: '4, 8, 12, 16, 20, 24, …', role: 'primary' },
    { kind: 'list', label: 'multiples of 6:', items: '6, 12, 18, 24, …', role: 'secondary' },
    { kind: 'list', label: 'common multiples:', items: '12, 24, 36, …', role: 'result' },
    { kind: 'note', text: 'smallest = 12', italic: true },
  ]},
})

const obj3SvgListing = renderMultiplesLine({
  kind: 'two-track',
  range: [0, 32],
  trackA: { step: 6 },
  trackB: { step: 8 },
  highlight: 'lcm',
  info: { lines: [
    { kind: 'formula', text: 'lcm(6, 8) = 24' },
    { kind: 'separator' },
    { kind: 'list', label: 'multiples of 6:', items: '6, 12, 18, 24, 30, …', role: 'primary' },
    { kind: 'list', label: 'multiples of 8:', items: '8, 16, 24, 32, …', role: 'secondary' },
    { kind: 'note', text: 'first coincidence at 24', italic: true },
  ]},
})

const obj10SvgBuses = renderMultiplesLine({
  kind: 'two-track',
  range: [0, 42],
  trackA: { step: 12, label: 'Bus A' },
  trackB: { step: 18, label: 'Bus B' },
  highlight: 'lcm',
  info: { lines: [
    { kind: 'formula', text: 'lcm(12, 18) = 36' },
    { kind: 'separator' },
    { kind: 'note', text: 'Bus A every 12 min,' },
    { kind: 'note', text: 'Bus B every 18 min.' },
    { kind: 'note', text: 'Both arrive together' },
    { kind: 'note', text: 'every 36 minutes.', italic: true },
  ]},
})



const pfLcmObj4 = renderPrimeFactorization({
  kind: 'paired-stacks',
  a: 12,
  b: 18,
  highlight: 'max',
  info: { lines: [
    { kind: 'formula', text: 'lcm(12, 18) = 36', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: '12 = 2² · 3' },
    { kind: 'note', text: '18 = 2 · 3²' },
    { kind: 'note', text: 'Amber: full coverage at the' },
    { kind: 'note', text: 'larger exponent per prime.' },
    { kind: 'note', text: 'Every prime appears at its', italic: true },
    { kind: 'note', text: 'max — nothing is missing.', italic: true },
    { kind: 'note', text: '2² · 3² = 4 · 9 = 36' },
  ]},
})

    // Concept introduction (section 1, "What is LCM?") — template I, naming.
    // Running instance: 4 and 6, lcm 12, met in three everyday settings. Old
    // obj1 text is kept in sectionsContent.obj1, unused; its two paragraphs,
    // the multiples-line figure obj1SvgCommon and the afterFigure paragraphs
    // are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciPlacesTable = ciTableOpen(['situation', 'the question', 'answer']) +
      ciRow(['buses every 4 and every 6 minutes, both leaving now', 'when do they leave together again?', 'in 12 minutes'], { color: '#2563EB', cols: [2] }) +
      ciRow(['sausages in packs of 4, rolls in packs of 6', 'fewest of each with none left over?', '12 of each'], { shade: true, color: '#2563EB', cols: [2] }) +
      ciRow(['adding 1/4 + 1/6', 'smallest denominator both fit into?', '12, giving 3/12 + 2/12'], { last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={

   
  obj0: {
  title: `Key Terms`,
  content: `
- [Least Common Multiple](!/arithmetic/definitions#least_common_multiple) — the central concept on this page
- [Multiple](!/arithmetic/definitions#multiple) — the LCM is the smallest shared member of two multiple sequences
- [Greatest Common Divisor](!/arithmetic/definitions#greatest_common_divisor) — linked to the LCM by the identity $a \\cdot b = \\gcd(a,b) \\cdot \\text{lcm}(a,b)$
- [Common Denominator](!/arithmetic/definitions#common_denominator) — the LCM of two denominators gives the least common denominator`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},


//     obj1: {
//   title: `What is LCM?`,
//   content: `The least common multiple of two positive integers $a$ and $b$, written $\\text{lcm}(a, b)$, is the smallest positive integer divisible by both.

// The [multiples](!/arithmetic/divisibility/factors) of $4$ are $4, 8, 12, 16, 20, 24, \\ldots$ The multiples of $6$ are $6, 12, 18, 24, 30, \\ldots$ The numbers appearing in both lists — the common multiples — are $12, 24, 36, \\ldots$ The smallest is $12$, so $\\text{lcm}(4, 6) = 12$.

// The LCM always exists and is always at least as large as the larger input: $\\text{lcm}(a, b) \\geq \\max(a, b)$. The result must be a multiple of both numbers, so it cannot be smaller than either one.

// At the other extreme, $\\text{lcm}(a, b) \\leq a \\cdot b$. The product $a \\cdot b$ is always a common multiple — the LCM may equal it or may be smaller, but never exceeds it.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
obj1: {
  title: `What is LCM?`,
  content: `The least common multiple of two positive integers $a$ and $b$, written $\\text{lcm}(a, b)$, is the smallest positive integer divisible by both.

The [multiples](!/arithmetic/divisibility/factors) of $4$ are $4, 8, 12, 16, 20, 24, \\ldots$ The multiples of $6$ are $6, 12, 18, 24, 30, \\ldots$ The numbers appearing in both lists — the common multiples — are $12, 24, 36, \\ldots$ The smallest is $12$, so $\\text{lcm}(4, 6) = 12$.`,
  afterFigure: `The LCM always exists and is always at least as large as the larger input: $\\text{lcm}(a, b) \\geq \\max(a, b)$. The result must be a multiple of both numbers, so it cannot be smaller than either one.

At the other extreme, $\\text{lcm}(a, b) \\leq a \\cdot b$. The product $a \\cdot b$ is always a common multiple — the LCM may equal it or may be smaller, but never exceeds it.`,
  before: ``,
  after: ``,
  link: '',
},

notation: {
  title: `LCM Notation`,
  lead: `The mirror twin of the GCD marks: the same function grammar pointed the other way, a square-bracket shorthand completing number theory's pair, and an acronym that changes name when it moves into fraction work.`,
  inherited: `$\\gcd(a, b)$ and its spellings are owned by [GCD notation](!/arithmetic/divisibility/gcd#notation); the divides bar inside every definition by [divisibility notation](!/arithmetic/divisibility#2).`,
  entries: [
    {
      id: 'lcm-function',
      tex: `$\\operatorname{lcm}(a, b)$`,
      read: `the l-c-m of a and b`,
      means: `The mirror twin: lowercase upright operator, arguments in parentheses — smallest common multiple where $\\gcd$ takes largest common divisor, as **What is LCM?** above defines. The pair is chained by $\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b$ — **The GCD-LCM Relationship** below.`,
      cases: `More arguments extend associatively — $\\operatorname{lcm}(a, b, c)$, per **LCM of More Than Two Numbers** below; print keeps the operator upright, like $\\gcd$ and the [trig names](!/trigonometry/right-triangle#notation).`,
      confusedWith: `The GCD bounds, flipped. $\\operatorname{lcm}(a,b) \\geq \\max(a,b)$ while $\\gcd(a,b) \\leq \\min(a,b)$ — swapping the two inequalities is the standard slip when both operators share a problem.`,
    },
    {
      id: 'bracket-shorthand',
      tex: `$[a, b]$`,
      read: `bracket a, b — the lcm in number-theory shorthand`,
      means: `Number theory's compact spelling: where $\\gcd$ compresses to bare parentheses $(a, b)$, $\\operatorname{lcm}$ compresses to square brackets — $[4, 6] = 12$ in that dialect. The [GCD page](!/arithmetic/divisibility/gcd#notation) records its half of the pair.`,
      cases: `Strictly a research-literature convention — school texts and this site keep the full names; meeting $[a, b] = ab/(a, b)$ in a paper is the identity $\\operatorname{lcm} = ab/\\gcd$ in costume.`,
      confusedWith: `A closed interval. $[4, 6]$ is every real from four to six in [interval notation](!/functions/domain#2) and the single integer $12$ in number-theory shorthand — same glyphs, incompatible readings, resolved only by context.`,
    },
    {
      id: 'lcm-vs-lcd',
      tex: `$\\text{LCM vs LCD}$`,
      read: `least common multiple; least common denominator`,
      means: `One computation, two names by job: the LCD of a set of fractions is the LCM of their denominators — the acronym changes when the inputs are denominators; the arithmetic does not.`,
      cases: `The LCD name lives where fractions are combined — the common-denominator step of [adding fractions](!/arithmetic/fractions/adding-subtracting) is an LCM computation wearing its application name.`,
      confusedWith: `A separate technique. LCD and LCM are often learned as unrelated procedures — computing "the LCD of $\\frac{1}{4}$ and $\\frac{1}{6}$" and "the LCM of $4$ and $6$" is the same twelve.`,
    },
  ],
  symbolsHref: `/math-symbols/arithmetic`,
  symbolsLabel: `All arithmetic symbols`,
  parentHref: `/arithmetic/divisibility`,
  parentLabel: `Divisibility`,
},

obj2: {
  title: `Basic Properties`,
  content: `Several properties mirror those of the [GCD](!/arithmetic/divisibility/gcd), with directions reversed.

$\\text{lcm}(a, a) = a$. The smallest multiple of $a$ that is also a multiple of $a$ is just $a$ itself.

$\\text{lcm}(a, 1) = a$. Every positive integer is a multiple of $1$, so $a$ already qualifies.

$\\text{lcm}(a, b) = \\text{lcm}(b, a)$. Order is irrelevant — the common multiples of $a$ and $b$ are the same as those of $b$ and $a$.

$\\text{lcm}(a, b) \\leq a \\cdot b$, with equality when $a$ and $b$ are coprime. The product provides an upper bound; shared factors bring the LCM below it.

Both $a$ and $b$ divide $\\text{lcm}(a, b)$ by definition. And the LCM divides every other common multiple — it is the smallest, and all others are its multiples.`,
  before: ``,
  after: ``,
  link: '',
},


// obj3: {
//   title: `Method 1: Listing Multiples`,
//   content: `The most direct approach lists multiples of each number and identifies the first overlap.

// For $\\text{lcm}(6, 8)$:

// Multiples of $6$: $6, 12, 18, 24, 30, 36, \\ldots$

// Multiples of $8$: $8, 16, 24, 32, 40, \\ldots$

// The first number appearing in both lists is $24$, so $\\text{lcm}(6, 8) = 24$.

// The method is intuitive and works well for small inputs. It becomes tedious when the LCM is much larger than the inputs — for $\\text{lcm}(7, 13) = 91$, listing multiples of $7$ up to $91$ requires thirteen entries. The methods that follow avoid this exhaustive search.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


obj3: {
  title: `Method 1: Listing Multiples`,
  content: `The most direct approach lists multiples of each number and identifies the first overlap.

@academic[example:Example
For $\\text{lcm}(6, 8)$:

Multiples of $6$: $6, 12, 18, 24, 30, 36, \\ldots$

Multiples of $8$: $8, 16, 24, 32, 40, \\ldots$

The first number appearing in both lists is $24$, so $\\text{lcm}(6, 8) = 24$.]@`,
  afterFigure: `The method is intuitive and works well for small inputs. It becomes tedious when the LCM is much larger than the inputs — for $\\text{lcm}(7, 13) = 91$, listing multiples of $7$ up to $91$ requires thirteen entries. The methods that follow avoid this exhaustive search.`,
  before: ``,
  after: ``,
  link: '',
},

// obj4: {
//   title: `Method 2: Prime Factorization`,
//   content: `The prime factorization approach mirrors the GCD method, but takes the maximum exponent for each prime instead of the minimum.

// For $\\text{lcm}(12, 18)$:

// $12 = 2^2 \\cdot 3^1$

// $18 = 2^1 \\cdot 3^2$

// Every prime appearing in either factorization must appear in the LCM — otherwise the LCM would not be divisible by both. Take the larger exponent for each: $\\max(2, 1) = 2$ for the prime $2$, and $\\max(1, 2) = 2$ for the prime $3$.

// $$\\text{lcm}(12, 18) = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$$

// The contrast with the [GCD](!/arithmetic/divisibility/gcd) is symmetric. The GCD takes the minimum exponent — the overlap. The LCM takes the maximum — the full coverage needed to accommodate both numbers.`,
//   before: ``,
//   after: ``,
//   link: '',
// },



obj4: {
  title: `Method 2: Prime Factorization`,
  content: `The prime factorization approach mirrors the GCD method, but takes the maximum exponent for each prime instead of the minimum.

For $\\text{lcm}(12, 18)$:

$12 = 2^2 \\cdot 3^1$

$18 = 2^1 \\cdot 3^2$

@academic[pitfall,aside:true,width:35%:Taking the smaller exponents
Choosing the smaller exponent of each prime, as for the GCD, gives $2^1 \\cdot 3^1 = 6$, which divides $12$ and $18$ but is a multiple of neither. The larger exponents give $2^2 \\cdot 3^2 = 36$.
[Read more](!#pitfall-taking-the-smaller-exponents)]@

Every prime appearing in either factorization must appear in the LCM — otherwise the LCM would not be divisible by both. Take the larger exponent for each: $\\max(2, 1) = 2$ for the prime $2$, and $\\max(1, 2) = 2$ for the prime $3$.

@academic[formula_callout:Method 2: Prime Factorization
$$\\text{lcm}(12, 18) = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$$]@`,
  afterFigure: `The contrast with the [GCD](!/arithmetic/divisibility/gcd) is symmetric. The GCD takes the minimum exponent — the overlap. The LCM takes the maximum — the full coverage needed to accommodate both numbers.`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `Method 3: Using GCD`,
  content: `When the [GCD](!/arithmetic/divisibility/gcd) is known or easy to compute — particularly through the Euclidean algorithm — the LCM follows from a single formula:

@academic[formula_callout:Method 3: Using GCD
$$\\text{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$$]@


For $\\text{lcm}(12, 18)$: $\\gcd(12, 18) = 6$, so $\\text{lcm} = \\frac{12 \\cdot 18}{6} = \\frac{216}{6} = 36$.

For $\\text{lcm}(35, 15)$: $\\gcd(35, 15) = 5$, so $\\text{lcm} = \\frac{35 \\cdot 15}{5} = \\frac{525}{5} = 105$.

This is often the fastest route. The Euclidean algorithm finds the GCD efficiently even for large numbers, and a single division then delivers the LCM. No factorization or multiple-listing is needed.

A practical note: to avoid integer overflow in computation, divide before multiplying — compute $\\frac{a}{\\gcd(a,b)} \\cdot b$ rather than $\\frac{a \\cdot b}{\\gcd(a,b)}$.`,
  before: ``,
  after: `

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Find the least common multiple with our LCM Calculator](!/arithmetic/calculators/lcm-calculator) →@`,
  link: '',
},

obj6: {
  title: `The GCD–LCM Relationship`,
  content: `For any positive integers $a$ and $b$:`,
  contentAfterRule1: `
The identity holds because the [GCD](!/arithmetic/divisibility/gcd) and LCM partition the prime structure of $a \\cdot b$ without overlap or omission.

Consider a prime $p$ appearing with exponent $\\alpha$ in $a$ and $\\beta$ in $b$. Its exponent in $a \\cdot b$ is $\\alpha + \\beta$. Its exponent in the GCD is $\\min(\\alpha, \\beta)$, and in the LCM is $\\max(\\alpha, \\beta)$. Since $\\min(\\alpha, \\beta) + \\max(\\alpha, \\beta) = \\alpha + \\beta$, the exponents in $\\gcd \\cdot \\text{lcm}$ match those in $a \\cdot b$.

This holds for every prime simultaneously, so the products are equal.`,
  afterProof: `The relationship is useful in both directions. Knowing the GCD gives the LCM, and knowing the LCM gives the GCD — each determines the other when $a$ and $b$ are fixed.

@academic[punchline:For each prime the GCD keeps the smaller exponent and the LCM the larger, so together they rebuild $a \\cdot b$ exactly.]@`,
  before: ``,
  after: ``,
  link: '',
},

    
  
    obj7: {
  title: `When $a$ and $b$ Are Coprime`,
  content: `If $\\gcd(a, b) = 1$, the GCD–LCM formula simplifies to:`,
  contentAfterRule2: `
@academic[pitfall,aside:true,width:35%:Multiplying numbers that share a factor
Using the product for $12$ and $18$ gives $12 \\cdot 18 = 216$, a common multiple but not the least, since $\\gcd(12, 18) = 6$. Dividing by the GCD gives $\\text{lcm}(12, 18) = \\frac{216}{6} = 36$.
[Read more](!#pitfall-multiplying-numbers-that-share-a-factor)]@

With no shared prime factors, nothing overlaps. Every prime in $a$ is absent from $b$, and every prime in $b$ is absent from $a$. The LCM must include all of them at full strength, which is exactly what the product provides.

$\\text{lcm}(7, 9) = 63$. The numbers share no common factor ($\\gcd = 1$), so the LCM equals their product.

$\\text{lcm}(8, 15) = 120$. Again coprime, so $8 \\times 15 = 120$.

This also works in reverse: if $\\text{lcm}(a, b) = a \\cdot b$, then $a$ and $b$ must be [coprime](!/arithmetic/divisibility/gcd). Any shared factor would pull the LCM below the product.`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `When One Divides the Other`,
  content: `If $a \\mid b$, then $\\text{lcm}(a, b) = b$.

The larger number is already a multiple of the smaller. No number bigger than $b$ is needed — $b$ itself is divisible by both $a$ and $b$.

$\\text{lcm}(4, 12) = 12$, because $4 \\mid 12$.

$\\text{lcm}(5, 30) = 30$, because $5 \\mid 30$.

$\\text{lcm}(a, a) = a$, because every number divides itself.

This is the minimal case — the LCM equals the larger input. At the other extreme (coprime numbers), the LCM equals the full product. Every other case falls between these bounds: $\\max(a, b) \\leq \\text{lcm}(a, b) \\leq a \\cdot b$.`,
  before: ``,
  after: ``,
  link: '',
},

obj9: {
  title: `LCM of More Than Two Numbers`,
  content: `Like the [GCD](!/arithmetic/divisibility/gcd), the LCM extends to more than two numbers by applying it pairwise:

@academic[formula_callout:LCM of More Than Two Numbers
$$\\text{lcm}(a, b, c) = \\text{lcm}(\\text{lcm}(a, b), \\; c)$$]@

@academic[example:Example
For $\\text{lcm}(4, 6, 9)$:

$\\text{lcm}(4, 6) = 12$.

$\\text{lcm}(12, 9)$: factoring gives $12 = 2^2 \\cdot 3$ and $9 = 3^2$. Maximum exponents: $2^2 \\cdot 3^2 = 36$.

So $\\text{lcm}(4, 6, 9) = 36$.]@

@academic[pitfall,aside:true,width:35%:Dividing the product of three by their GCD
Stretching the two-number formula to $\\frac{4 \\cdot 6 \\cdot 9}{\\gcd(4, 6, 9)} = \\frac{216}{1} = 216$ gives a common multiple six times too large. Pairing the numbers step by step gives $\\text{lcm}(4, 6, 9) = 36$.
[Read more](!#pitfall-dividing-the-product-of-three-by-their-gcd)]@

Alternatively, factor all three numbers at once and take the maximum exponent for each prime across all factorizations. Here $4 = 2^2$, $6 = 2 \\cdot 3$, $9 = 3^2$. The primes present are $2$ and $3$, with maximums $2^2$ and $3^2$. The result is $36$ — the same answer by a more direct route.

`,
  before: ``,
  after: ``,
  link: '',
},

// obj10: {
//   title: `Applications of LCM`,
//   content: `Adding **fractions** with different denominators requires a common denominator, and the LCM of the denominators is the smallest one that works. To add $\\frac{1}{4} + \\frac{1}{6}$: $\\text{lcm}(4, 6) = 12$, so $\\frac{1}{4} = \\frac{3}{12}$ and $\\frac{1}{6} = \\frac{2}{12}$, giving $\\frac{5}{12}$.

// Scheduling problems are natural LCM applications. If Bus A arrives every $12$ minutes and Bus B every $18$ minutes, and both just arrived simultaneously, they next coincide in $\\text{lcm}(12, 18) = 36$ minutes.

// Cycle synchronization follows the same pattern. Two gears with $12$ and $18$ teeth respectively realign after $36$ teeth have passed the contact point. Two blinking lights with periods of $4$ and $6$ seconds flash together every $12$ seconds.

// In each case, the question is the same: when does the first simultaneous recurrence occur? The answer is always the LCM of the individual periods.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


obj10: {
  title: `Applications of LCM`,
  content: `Adding **fractions** with different denominators requires a common denominator, and the LCM of the denominators is the smallest one that works.

@academic[example:Example
To add $\\frac{1}{4} + \\frac{1}{6}$: $\\text{lcm}(4, 6) = 12$, so $\\frac{1}{4} = \\frac{3}{12}$ and $\\frac{1}{6} = \\frac{2}{12}$, giving $\\frac{5}{12}$.]@

Scheduling problems are natural LCM applications. If Bus A arrives every $12$ minutes and Bus B every $18$ minutes, and both just arrived simultaneously, they next coincide in $\\text{lcm}(12, 18) = 36$ minutes.`,
  afterFigure: `
Cycle synchronization follows the same pattern. Two gears with $12$ and $18$ teeth respectively realign after $36$ teeth have passed the contact point. Two blinking lights with periods of $4$ and $6$ seconds flash together every $12$ seconds.

Nature runs such cycles too. Periodical cicadas spend most of their lives underground and then come out all at once as a brood, every $13$ years in some broods and every $17$ years in others. Where a $13$-year brood and a $17$-year brood live side by side, the two emerge in the same year only at common multiples of their periods.

In each case, the question is the same: when does the first simultaneous recurrence occur? The answer is always the LCM of the individual periods.`,
  before: ``,
  after: ``,
  link: '',
},

obj11: {
  title: `Worked Examples`,
  content: `Find $\\text{lcm}(8, 14)$ by listing multiples. Multiples of $8$: $8, 16, 24, 32, 40, 48, 56$. Multiples of $14$: $14, 28, 42, 56$. First common multiple: $56$. So $\\text{lcm}(8, 14) = 56$.

Find $\\text{lcm}(24, 90)$ by prime factorization. $24 = 2^3 \\cdot 3$ and $90 = 2 \\cdot 3^2 \\cdot 5$. Maximum exponents: $2^3 \\cdot 3^2 \\cdot 5 = 8 \\cdot 9 \\cdot 5 = 360$.

Find $\\text{lcm}(35, 15)$ using the [GCD](!/arithmetic/divisibility/gcd). $\\gcd(35, 15) = 5$. So $\\text{lcm} = \\frac{35 \\cdot 15}{5} = 105$.

Find the common denominator for $\\frac{5}{12} + \\frac{7}{18}$. $\\text{lcm}(12, 18) = 36$. Convert: $\\frac{5}{12} = \\frac{15}{36}$ and $\\frac{7}{18} = \\frac{14}{36}$. Sum: $\\frac{29}{36}$.

Verify: $\\gcd(8, 14) \\cdot \\text{lcm}(8, 14) = 2 \\cdot 56 = 112 = 8 \\cdot 14$. The identity holds.

Find $\\text{lcm}(6, 10, 15)$. $\\text{lcm}(6, 10) = 30$. $\\text{lcm}(30, 15) = 30$ (since $15 \\mid 30$). So $\\text{lcm}(6, 10, 15) = 30$.`,
  before: ``,
  after: ``,
  link: '',
},
    obj12:{
      title:`Summary: Three Methods for LCM`,
      content:`Three distinct routes lead to the LCM, each preferable in different situations. Listing multiples is intuitive but slow as numbers grow; prime factorization is systematic when factor structures are accessible; the GCD formula is fastest when the Euclidean algorithm is at hand. The table below collects all three side by side — with the kind of inputs each handles best, the mechanics in one line, and a worked example.`,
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
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary lists the rules for the least common multiple that the page states, in nine rows. Each row gives the name of the rule with a line on why it holds and a link to its section, the formula, and what the formula gives.

The first rows bound the LCM between the larger number and the product, give the cases of a number with itself or with one and the order of the inputs, and state that the LCM divides every common multiple. The formula through the greatest common divisor and the identity behind it follow, then the two extreme cases, coprime numbers and one number dividing the other, and the rule for three or more numbers.`,
      before: ``,
      after: `The bounds give a quick check on any answer: an LCM below the larger number or above the product is wrong. For a computation, the formula through the GCD is usually the shortest path, with the Euclidean algorithm supplying the GCD.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Three mistakes account for many of the wrong LCM answers. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `All three slips miss what the LCM must be: the smallest common multiple. It takes the larger exponent of each prime, it equals the product only when the GCD is $1$, and for three numbers it is found a pair at a time, since $\\frac{abc}{\\gcd(a, b, c)}$ does not give it. Checking that the answer is at least the larger number, and testing a smaller candidate such as the product divided by the GCD, catches each slip.`,
      link:'',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "The Smallest Shared Multiple",
  content: `While the [GCD](!/arithmetic/divisibility/gcd) finds the largest number that divides two given integers, the LCM works in the opposite direction — it finds the smallest number that both integers divide into. Where the GCD looks downward into shared factor structure, the LCM looks upward to the first point where two multiplication sequences meet.`
}


// FAQ pass: cut eight case-A questions — the definition, all three methods,
// the GCD–LCM relationship, the coprime and one-divides-the-other special
// cases and LCM-of-many all have h2s answering them (the relationship FAQ
// also lives on the /arithmetic/divisibility hub). Kept the two application
// questions (buried under the generic Applications h2) and reframed the
// bounds question to the confusion people actually have.
// FAQ pass 2026-10-31: kept the three. Added the three-number product
// formula (pitfall under LCM of More Than Two Numbers), the 13- and 17-year
// cicadas (fact box under Applications) and dividing before multiplying in
// code (one sentence under Method 3).
const faqQuestions = {
  obj1: {
    question: "How is LCM used for adding fractions?",
    answer: "The LCM of the denominators is the least common denominator (LCD). For 1/4 + 1/6: lcm(4, 6) = 12, so convert to 3/12 + 2/12 = 5/12. Any common denominator works — 24 would too — but the LCD keeps the numbers as small as possible and the final fraction closer to lowest terms.",
    sectionId: "10"
  },
  obj2: {
    question: "How is LCM used in scheduling problems?",
    answer: "The LCM tells you when repeating events line up. If one bus comes every 12 minutes and another every 18, they arrive together every lcm(12, 18) = 36 minutes. The same reasoning schedules blinking lights, gear rotations, and recurring meetings: any cycle lengths coincide at the LCM of their periods. Try any pair in the [LCM calculator](!/arithmetic/calculators/lcm-calculator).",
    sectionId: "10"
  },
  obj3: {
    question: "Is the LCM always bigger than both numbers?",
    answer: "The LCM is never smaller than either number, but it need not exceed both: max(a, b) ≤ lcm(a, b) ≤ a × b. When one number divides the other, the LCM simply equals the larger one — lcm(4, 12) = 12. The other extreme occurs for coprime numbers, where the LCM is the full product: lcm(7, 9) = 63.",
    sectionId: "2"
  },
  obj4: {
    question: "Does the GCD–LCM formula work for three numbers?",
    answer: "No. For two numbers $\\text{lcm}(a, b) = \\frac{ab}{\\gcd(a, b)}$, but dividing the product of three numbers by the GCD of all three overshoots. For $4$, $6$ and $9$ it gives $\\frac{216}{1} = 216$, while $\\text{lcm}(4, 6, 9) = 36$: $4$ and $6$ share a $2$ and $6$ and $9$ share a $3$, yet no factor is common to all three, so the division removes nothing. Pair the numbers instead: $\\text{lcm}(\\text{lcm}(4, 6), 9) = \\text{lcm}(12, 9) = 36$.",
    sectionId: "9"
  },
  obj5: {
    question: "How often do 13-year and 17-year cicadas emerge together?",
    answer: "Every $221$ years. A brood that emerges every $13$ years and one that emerges every $17$ years come out in the same year only at common multiples of their periods, and since $13$ and $17$ are coprime, the least of these is the full product $13 \\cdot 17 = 221$. Broods XIII and XIX did exactly that in Illinois in 2024, for the first time since 1803.",
    sectionId: "10"
  },
  obj6: {
    question: "Why divide before multiplying when computing the LCM in code?",
    answer: "To keep the intermediate number small. The product $a \\cdot b$ can exceed the largest value a fixed-size integer type holds even when the LCM itself fits, and the overflow corrupts the result. Computing $\\frac{a}{\\gcd(a, b)} \\cdot b$ divides first; since $\\gcd(a, b)$ divides $a$ exactly, nothing is lost, the answer is the same, and no step produces a number larger than the LCM.",
    sectionId: "5"
  }
}



const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Least Common Multiple (LCM)",
    "description": "Learn to find the LCM using three methods: listing multiples, prime factorization, and the GCD formula. Understand the GCD-LCM relationship and applications like adding fractions.",
    "url": "https://www.learnmathclass.com/arithmetic/divisibility/lcm",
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
      "name": "Least Common Multiple"
    },
    "teaches": [
      "Definition of LCM",
      "Finding LCM by listing multiples",
      "Finding LCM by prime factorization",
      "Finding LCM using GCD formula",
      "The GCD-LCM relationship",
      "LCM of coprime numbers and divisibility cases",
      "Applications: fractions and scheduling",
      "Master three-methods reference"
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
        "name": "Arithmetic",
        "item": "https://www.learnmathclass.com/arithmetic"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Divisibility",
        "item": "https://www.learnmathclass.com/arithmetic/divisibility"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Least Common Multiple (LCM)",
        "item": "https://www.learnmathclass.com/arithmetic/divisibility/lcm"
      }
    ]
  }
}






  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const prStyle = { primary: '#06357A', secondary: '#2563EB', result: '#FDE7C8', resultStroke: '#B45309', fill: '#FDE7C8', stroke: '#B45309', text: '#1E3A5F', textMuted: '#64748B', neutral: '#64748B', border: '#5A7299', negation: '#C0392B' };
  const mlCoprime79 = { kind: 'two-track', range: [0, 63], trackA: { step: 7 }, trackB: { step: 9 }, highlight: 'lcm', style: prStyle, info: { lines: [
    { kind: 'formula', text: 'lcm(7, 9) = 63' }, { kind: 'separator' },
    { kind: 'list', label: 'multiples of 7:', items: '7, 14, 21, … 56, 63', role: 'primary' },
    { kind: 'list', label: 'multiples of 9:', items: '9, 18, 27, … 54, 63', role: 'secondary' },
    { kind: 'note', text: 'no meeting before 7 · 9', italic: true }] } };
  const conceptIntroFigures = {
    placesTable: ciPlacesTable,
  };

  const demoUnits = {
    multiples: demoUnitFrame({
      svg: divisibilityTableDiagrams.d6,
      caption: 'The &#247;6 column: 6, 12, 18, 24, &#8230;',
      text: 'The highlighted column marks every number divisible by 6, which is the list of multiples of 6 the method starts from; the &#247;8 column beside it marks 8, 16, 24, and the first row marked in both columns is 24, the least common multiple. Listing multiples is reading two columns until they agree. Compare any two divisor columns on the',
      href: '/arithmetic/visual-tools/divisibility-table',
      linkText: 'interactive divisibility table',
    }),
    coprime79: demoUnitFrame({
      svg: renderMultiplesLine(mlCoprime79),
      caption: 'Coprime numbers meet only at their product',
      text: 'The multiples of 7 and the multiples of 9 run side by side from 0 to 63. Because 7 and 9 share no factor except 1, no multiple of 7 below 63 is also a multiple of 9: the two tracks first line up at 63 = 7 &#183; 9. For coprime numbers the LCM is the full product.',
    }),
  };

  const lcmMethodTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Three ways to find an LCM',
    preface: 'All three methods give the same least common multiple. The last one reuses the GCD.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Borrow the GCD',
    conclusion: 'Once the GCD is known, the LCM follows in one step: $\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)$.',
    root: { name: 'Least common multiple', sub: '3 methods' },
    children: [
      { id: 'list', name: 'Listing multiples', items: [ { label: 'How', text: 'list multiples until the first common one' } ] },
      { id: 'pf', name: 'Prime factorization', items: [ { label: 'How', text: 'take each prime to its maximum exponent' } ] },
      { id: 'gcd', name: '[GCD formula](!/arithmetic/divisibility/gcd)', symbol: '$\\dfrac{ab}{\\gcd(a,b)}$', items: [ { label: 'How', text: 'divide the product by the GCD' } ] },
    ],
  };

  // MistakeFix batch 7, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-the-smaller-exponents', name: `Taking the smaller exponents`, errorAt: 1,
        what: `The prime factorization methods for the GCD and the LCM use the same factorizations and differ in one choice. That choice is swapped: for each prime the smaller exponent is taken, as for the GCD, instead of the larger one.`,
        wrong: [`$12 = 2^2 \\cdot 3$ and $18 = 2 \\cdot 3^2$.`, `The smaller exponents are $1$ for the prime $2$ and $1$ for the prime $3$, so $\\text{lcm}(12, 18) = 2^1 \\cdot 3^1 = 6$.`],
        right: [`$12 = 2^2 \\cdot 3$ and $18 = 2 \\cdot 3^2$.`, `The larger exponents are $\\max(2, 1) = 2$ and $\\max(1, 2) = 2$, so $\\text{lcm}(12, 18) = 2^2 \\cdot 3^2 = 36$. The wrong answer $6$ is in fact $\\gcd(12, 18)$.`],
        why: `The two methods are usually learned together, and min and max are easy to swap when nothing else in the working changes.`,
        check: `The LCM is never smaller than the larger number. Since $6 < 18$, it cannot be $\\text{lcm}(12, 18)$, while $36 \\div 12 = 3$ and $36 \\div 18 = 2$ are both whole.` },
      { id: 'multiplying-numbers-that-share-a-factor', name: `Multiplying numbers that share a factor`, errorAt: 0,
        what: `The coprime shortcut $\\text{lcm}(a, b) = a \\cdot b$ is used for every pair, including pairs that have a common factor.`,
        wrong: [`$\\text{lcm}(12, 18) = 12 \\cdot 18 = 216$.`],
        right: [`$\\gcd(12, 18) = 6$, so $\\text{lcm}(12, 18) = \\frac{12 \\cdot 18}{6} = \\frac{216}{6} = 36$. The product equals the LCM only when the GCD is $1$, as for $7$ and $9$, where $\\text{lcm}(7, 9) = 63$.`],
        why: `The product is always a common multiple, so it passes the check that both numbers divide it, and for coprime pairs it is the right answer. The shortcut works often enough to seem like a rule.`,
        check: `Find the GCD first. If it is larger than $1$, the LCM is below the product. Here $216 \\div 6 = 36$, and $36$ is already divisible by both $12$ and $18$.` },
      { id: 'dividing-the-product-of-three-by-their-gcd', name: `Dividing the product of three by their GCD`, errorAt: 0,
        what: `The formula $\\text{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$ is stretched to three numbers by dividing their product by the GCD of all three.`,
        wrong: [`$\\text{lcm}(4, 6, 9) = \\frac{4 \\cdot 6 \\cdot 9}{\\gcd(4, 6, 9)} = \\frac{216}{1} = 216$.`],
        right: [`Pair the numbers. $\\text{lcm}(4, 6) = 12$, and then $\\text{lcm}(12, 9) = 36$. So $\\text{lcm}(4, 6, 9) = 36$, the same result as the maximum exponents $2^2 \\cdot 3^2$.`],
        why: `The identity $a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$ looks as if it should extend to more numbers, but it does not. Here $4$ and $6$ share the factor $2$, and $6$ and $9$ share the factor $3$, yet no factor greater than $1$ is shared by all three, so dividing by $\\gcd(4, 6, 9) = 1$ removes nothing.`,
        check: `Test a smaller candidate. $216 \\div 6 = 36$, and $36$ is divisible by $4$, $6$ and $9$, so $216$ is not the least. For $6$, $10$ and $15$ the wrong formula gives $900$, while $\\text{lcm}(6, 10, 15) = 30$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Rule', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'says', label: 'What it gives' },
    ],
    rows: [
      { name: 'Bounds', formula: '$\\max(a, b) \\leq \\text{lcm}(a, b) \\leq a \\cdot b$', says: 'the range the LCM always falls in',
        sub: 'A multiple of both numbers is at least the larger one, and the product is always a common multiple, as [what LCM is](!#1) explains.' },
      { name: 'Same number and one', formula: '$\\text{lcm}(a, a) = a, \\quad \\text{lcm}(a, 1) = a$', says: 'the LCM when nothing new has to be covered',
        sub: 'In both cases $a$ already qualifies as the smallest common multiple, from [the basic properties](!#2).' },
      { name: 'Order', formula: '$\\text{lcm}(a, b) = \\text{lcm}(b, a)$', says: 'the same answer in either order',
        sub: 'The common multiples of $a$ and $b$ are those of $b$ and $a$, one of [the basic properties](!#2).' },
      { name: 'Common multiples', formula: '$a \\mid \\text{lcm}(a, b)$ and $b \\mid \\text{lcm}(a, b)$', says: 'every other common multiple is a multiple of the LCM',
        sub: 'Both numbers divide the LCM by definition, and the LCM divides every other common multiple ([basic properties](!#2)).' },
      { name: 'Using the GCD', formula: '$\\displaystyle \\text{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$', says: 'the LCM in a single division once the GCD is known',
        sub: 'Often the fastest route; [using the GCD](!#5) divides before multiplying, $\\frac{a}{\\gcd(a,b)} \\cdot b$, to keep the numbers small.' },
      { name: 'GCD–LCM relationship', formula: '$a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$', says: 'either quantity from the other',
        sub: 'For each prime the GCD keeps the smaller exponent and the LCM the larger, as [the GCD–LCM relationship](!#6) proves.' },
      { name: 'Coprime numbers', formula: '$\\text{lcm}(a, b) = a \\cdot b$ when $\\gcd(a, b) = 1$', says: 'the full product, since no prime is shared',
        sub: 'It also works the other way: an LCM equal to the product means the numbers are coprime, as [the coprime case](!#7) shows.' },
      { name: 'One divides the other', formula: 'if $a \\mid b$, then $\\text{lcm}(a, b) = b$', says: 'the larger number itself',
        sub: 'The smallest possible LCM, from [when one divides the other](!#8).' },
      { name: 'More than two numbers', formula: '$\\text{lcm}(a, b, c) = \\text{lcm}(\\text{lcm}(a, b), \\; c)$', says: 'the LCM of any list, pair by pair',
        sub: 'The order of pairing does not matter; see [LCM of more than two numbers](!#9).' },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the GCD–LCM relationship" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$' },
    steps: [
      { math: 'in $a \\cdot b$: $\\alpha + \\beta$', tag: 'product', why: 'A prime $p$ appears with exponent $\\alpha$ in $a$ and $\\beta$ in $b$' },
      { math: 'in the GCD: $\\min(\\alpha, \\beta)$', tag: 'GCD', why: 'The GCD takes the smaller exponent' },
      { math: 'in the LCM: $\\max(\\alpha, \\beta)$', tag: 'LCM', why: 'The LCM takes the larger exponent' },
      { math: '$\\min(\\alpha, \\beta) + \\max(\\alpha, \\beta) = \\alpha + \\beta$', tag: 'key step', key: true, why: 'So the exponents in $\\gcd \\cdot \\text{lcm}$ match those in $a \\cdot b$' },
    ],
    conclusion: { text: '$a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$', say: 'This holds for every prime simultaneously, so the products are equal.' },
  };

  // Procedure rollout 2026-11-14: The LCM from prime factorizations (obj4).
  const lcmPrimeSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\text{lcm}(12, 18)$',
      rows: [
        { step: 'Write the prime factorization of each number', example: '$12 = 2^2 \\cdot 3^1$ and $18 = 2^1 \\cdot 3^2$' },
        { step: 'For each prime, take the larger exponent', example: '$\\max(2, 1) = 2$ for $2$; $\\max(1, 2) = 2$ for $3$' },
        { step: 'Multiply the primes with those exponents', example: '$2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    lcmPrimeSteps,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    lcmMethodTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    obj1SvgCommon,
obj3SvgListing,
obj10SvgBuses,
pfLcmObj4,
    seoData: {
      title: "LCM: Least Common Multiple & GCD Formula | Learn Math Class",
      description: "Learn to find the LCM using three methods: listing multiples, prime factorization, and the GCD formula. Understand the GCD-LCM relationship and applications like adding fractions.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/divisibility/lcm",
      name: "Least Common Multiple (LCM)"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps, ModClock, NumberLine }

export default function LCMPage({ pageTheorems, lcmPrimeSteps, proofStepsData, formulaSummaryData, pitfallData,lcmMethodTree, seoData, sectionsContent,
   introContent, obj2Table, obj8Table, summaryTable,
   faqQuestions, schemas,
  obj1SvgCommon,
obj3SvgListing,
obj10SvgBuses,pfLcmObj4, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template I (naming).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `You already solve this whenever two repeating things have to line up.`,
        content: [
          `Two buses leave a stop together, one returning every 4 minutes and the other every 6. Counting forward in 4s and in 6s, you look for the first time the two counts meet.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The same question turns up with timetables, with packs in a shop and with fractions.`,
        content: [
          `Each situation asks for the first number reached by counting in 4s and also by counting in 6s.`,
          ciTable('placesTable'),
        ],
      },
      {
        id: 'shared',
        lead: `What they share: the smallest number that both 4 and 6 divide into evenly.`,
        content: [
          `The [multiples](!/arithmetic/divisibility/factors) of $4$ are $4, 8, 12, 16, 20, 24, \\ldots$ The multiples of $6$ are $6, 12, 18, 24, 30, \\ldots$ The numbers appearing in both lists — the common multiples — are $12, 24, 36, \\ldots$ The smallest is $12$, so $\\text{lcm}(4, 6) = 12$.`,
          <div key={'obj1-svg'} style={{ maxWidth: '800px', margin: '20px auto' }} dangerouslySetInnerHTML={{ __html: obj1SvgCommon }} />,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [least common multiple](!/arithmetic/definitions#least_common_multiple) of two positive integers $a$ and $b$, written $\\text{lcm}(a, b)$, is the smallest positive integer divisible by both.`,
        formula: [
          `The least common multiple of two positive integers $a$ and $b$, written $\\text{lcm}(a, b)$, is the smallest positive integer divisible by both.`,
        ],
        footer: `So $\\text{lcm}(4, 6) = 12$ — the bus meeting time, the pack count and the common denominator all at once.`,
      },
      {
        id: 'kind',
        lead: `The LCM is a single whole number, trapped between the larger input and the product.`,
        content: [
          sectionsContent.obj1.afterFigure,
        ],
      },
      {
        id: 'caveat',
        lead: `What the name buys: one answer, and one set of methods, for every one of those situations.`,
        content: `Once the timetable, the shopping and the fractions are seen as the same question, a single way of finding the LCM settles all of them. Listing multiples works for small numbers; for larger ones the page shows faster routes through [prime factorization](!/arithmetic/divisibility/lcm#4) and through the greatest common divisor.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the basic properties, three methods for finding the LCM, and its relationship with the GCD.`,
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
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },


//     {
//     id:'1',
//     title:sectionsContent.obj1.title,
//     link:sectionsContent.obj1.link,
//     content:[
//       sectionsContent.obj1.content,
//       <p key={'obj1-preface'}
//          style={{ maxWidth: '800px', margin: '16px auto 0', fontStyle: 'italic', color: '#666', fontSize: '14px' }}>
//         The two number lines below illustrate this — multiples of 4 on one track, multiples of 6 on the other, with their first meeting point highlighted.
//       </p>,
//       <div key={'obj1-svg'}
//            style={{ maxWidth: '800px', margin: '20px auto' }}
//            dangerouslySetInnerHTML={{ __html: obj1SvgCommon }} />,
//       <p key={'obj1-summary'}
//          style={{ maxWidth: '800px', margin: '0 auto 16px', fontSize: '14px', color: '#555' }}>
//         12 is the smallest value present on both tracks. Every subsequent coincidence — 24, 36, and so on — is itself a multiple of 12.
//       </p>,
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
            sheet={arithmeticNotationSheet}
            current={'/arithmetic/divisibility/lcm'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-lcm-basic-properties-matrix'}
            id="lcm-basic-properties-matrix"
            title="Basic Properties"
            source="/arithmetic/divisibility/lcm"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ]
    },
    // {
    //     id:'3',
    //     title:sectionsContent.obj3.title,
    //     link:sectionsContent.obj3.link,
    //     content:[
    //       sectionsContent.obj3.content,
    //     ]
    // },

//     {
//     id:'3',
//     title:sectionsContent.obj3.title,
//     link:sectionsContent.obj3.link,
//     content:[
//       sectionsContent.obj3.content,
//       <p key={'obj3-preface'}
//          style={{ maxWidth: '800px', margin: '16px auto 0', fontStyle: 'italic', color: '#666', fontSize: '14px' }}>
//         The figure below renders this listing on two tracks — every multiple of 6 marked on top, every multiple of 8 below.
//       </p>,
//       <div key={'obj3-svg'}
//            style={{ maxWidth: '800px', margin: '20px auto' }}
//            dangerouslySetInnerHTML={{ __html: obj3SvgListing }} />,
//       <p key={'obj3-summary'}
//          style={{ maxWidth: '800px', margin: '0 auto 16px', fontSize: '14px', color: '#555' }}>
//         The first shared value is 24 — the LCM. Visualizing the two sequences side by side makes the first coincidence easy to spot.
//       </p>,
//     ]
// },


{
    id:'3',
    title:sectionsContent.obj3.title,
    link:sectionsContent.obj3.link,
    content:[
      sectionsContent.obj3.content,
      <div key={'obj3-svg'}
           style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: obj3SvgListing }} />,
      sectionsContent.obj3.afterFigure,
              <div key={'unit-multiples'} dangerouslySetInnerHTML={{ __html: demoUnits.multiples }} />,
          `The method is transparent but slow; the next two replace the search with structure.`,
        ]
},
    // {
    //     id:'4',
    //     title:sectionsContent.obj4.title,
    //     link:sectionsContent.obj4.link,
    //     content:[
    //       sectionsContent.obj4.content,
    //     ]
    // },

    {
    id:'4',
    title:sectionsContent.obj4.title,
    link:sectionsContent.obj4.link,
    content:[
      sectionsContent.obj4.content,
      <DiagramFrame
        key={'obj4-procedure'}
        id="lcm-prime-factorization-steps"
        title="The LCM from prime factorizations"
        source="/arithmetic/divisibility/lcm"
        before={"The example of this section, one step at a time. Press Next to carry out each step."}
      >
        <ProcedureV2 data={lcmPrimeSteps} variant="worked" />
      </DiagramFrame>,
      <div key={'obj4-svg'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: pfLcmObj4 }} />,
      sectionsContent.obj4.afterFigure,
    ]
},
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          sectionsContent.obj5.after,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-gcd-times-lcm'} id="gcd-times-lcm" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-gcd-lcm-relationship-proof'}
            id="gcd-lcm-relationship-proof"
            title="Proving the GCD–LCM relationship"
            source="/arithmetic/divisibility/lcm"
            related={false}
            before={"The exponent argument above for a single prime $p$, as a chain of four facts."}
            after={"The proof works one prime at a time, and the gold line is all it needs: the smaller and the larger of two exponents add up to their sum."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-lcm-of-coprime'} id="lcm-of-coprime" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
                  <div key={'unit-coprime79'} dangerouslySetInnerHTML={{ __html: demoUnits.coprime79 }} />,
          `Shared factors make the tracks meet earlier: 6 and 9 already meet at 18, below 6 · 9 = 54.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-lcm-when-one-divides-other-matrix'}
            id="lcm-when-one-divides-other-matrix"
            title="When One Divides the Other"
            source="/arithmetic/divisibility/lcm"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-lcm-associative-commutative'} id="lcm-associative-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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


//     {
//     id:'10',
//     title:sectionsContent.obj10.title,
//     link:sectionsContent.obj10.link,
//     content:[
//       sectionsContent.obj10.content,
//       <p key={'obj10-preface'}
//          style={{ maxWidth: '800px', margin: '16px auto 0', fontStyle: 'italic', color: '#666', fontSize: '14px' }}>
//         The figure below shows the bus example. Bus A's arrivals are marked on the top track, Bus B's on the bottom.
//       </p>,
//       <div key={'obj10-svg'}
//            style={{ maxWidth: '800px', margin: '20px auto' }}
//            dangerouslySetInnerHTML={{ __html: obj10SvgBuses }} />,
//       <p key={'obj10-summary'}
//          style={{ maxWidth: '800px', margin: '0 auto 16px', fontSize: '14px', color: '#555' }}>
//         The first coincidence falls at 36 minutes — the LCM of the two periods. Every subsequent simultaneous arrival is another multiple of 36.
//       </p>,
//     ]
// },


{
    id:'10',
    title:sectionsContent.obj10.title,
    link:sectionsContent.obj10.link,
    content:[
      sectionsContent.obj10.content,
      <div key={'obj10-svg'}
           style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: obj10SvgBuses }} />,
      sectionsContent.obj10.afterFigure,
    ]
},
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-lcm-summary-three-methods-lcm-matrix'}
            id="lcm-summary-three-methods-lcm-matrix"
            title="Summary: Three Methods for LCM"
            source="/arithmetic/divisibility/lcm"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj12-diagram'}
            id="lcm-methods-tree"
            title="Three methods for the LCM"
            source="/arithmetic/divisibility/lcm"
          >
            <TopDownTree data={lcmMethodTree} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the least common multiple](!/arithmetic/methods/lcm) →@`,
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
            id="lcm-formula-summary"
            title="LCM rules"
            source="/arithmetic/divisibility/lcm"
            related={false}
            after={sectionsContent.formulaSummary.after}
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
            id="lcm-pitfalls"
            title="Common pitfalls with the LCM"
            source="/arithmetic/divisibility/lcm"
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
        title:`LCM FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Least Common Multiple (LCM)</h1>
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