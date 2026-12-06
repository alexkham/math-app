// tables-optimized: v4 | 2026-05-25 | 3 tables (obj2 aggregation, obj8 aggregation, obj12 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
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
import { renderFactorSet } from '../../../../app/utils/illustrations/arithmetic/divisibility/factorSet'
import { renderEuclideanChain } from '../../../../app/utils/illustrations/arithmetic/divisibility/euclideanChain'
import { renderPrimeFactorization } from '../../../../app/utils/illustrations/arithmetic/divisibility/primeFactorization'
import { renderRectangleTile } from '../../../../app/utils/illustrations/arithmetic/divisibility/rectangleTile'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'

import euclideanVisualizerDiagrams from '@/app/components/arithmetic/visualizers/euclideanVisualizerDiagrams'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import arithmeticNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/arithmetic'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import NumberLine from '@/app/components/page-components/rules/pictures/NumberLine'
import ModClock from '@/app/components/page-components/rules/pictures/ModClock'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Three Methods for GCD"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"Best for","type":"text"},{"id":"c2","name":"How it works","type":"text"},{"id":"c3","name":"Worked example","type":"text"}],"items":[{"id":"r1","name":"Listing factors","values":{"c1":"small inputs; transparent for teaching","c2":"list all factors of each number, intersect the lists, take the largest","c3":"gcd(24, 36): factors of 24 = {1,2,3,4,6,8,12,24}, factors of 36 = {1,2,3,4,6,9,12,18,36} → common = {1,2,3,4,6,12} → 12"}},{"id":"r2","name":"Prime factorization","values":{"c1":"factorizations are easy to obtain or already known","c2":"factor both numbers; for each prime, take the minimum exponent appearing in either factorization","c3":"gcd(48, 180): 48 = 2⁴ · 3, 180 = 2² · 3² · 5 → 2² · 3 = 12"}},{"id":"r3","name":"Euclidean algorithm","values":{"c1":"large numbers; factorization difficult; most efficient overall","c2":"repeatedly replace (a, b) with (b, a mod b) — using the [modulo](!/arithmetic/modulo) operation — until b = 0; the final nonzero a is the gcd","c3":"gcd(252, 105): 252 = 105·2 + 42, 105 = 42·2 + 21, 42 = 21·2 + 0 → 21"}}]};
import Procedure from '@/app/components/infographics/ProcedureV2/ProcedureV2'

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Properties of Coprime Numbers"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Euclid's lemma","values":{"c1":"if gcd(a, b) = 1 and a ∣ (b · c), then a ∣ c","c2":"gcd(7, 15) = 1 and 7 ∣ (15 · 21 = 315), so 7 ∣ 21 ✓"}},{"id":"r2","name":"Coprimality with a product","values":{"c1":"if gcd(a, b) = 1 and gcd(a, c) = 1, then gcd(a, b · c) = 1","c2":"gcd(5, 4) = 1 and gcd(5, 9) = 1, so gcd(5, 36) = 1 ✓"}},{"id":"r3","name":"Coprimality under powers","values":{"c1":"if gcd(a, b) = 1, then gcd(aⁿ, bⁿ) = 1 for every n ≥ 1","c2":"gcd(8, 15) = 1, so gcd(64, 225) = 1 ✓"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Basic Properties"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Reflexivity & identities","values":{"c1":"gcd(a, a) = a; gcd(a, 1) = 1; gcd(a, 0) = a","c2":"gcd(7, 7) = 7; gcd(15, 1) = 1; gcd(15, 0) = 15"}},{"id":"r2","name":"Commutativity","values":{"c1":"gcd(a, b) = gcd(b, a)","c2":"gcd(12, 18) = gcd(18, 12) = 6"}},{"id":"r3","name":"Upper bound","values":{"c1":"gcd(a, b) ≤ min(a, b)","c2":"gcd(12, 18) = 6 ≤ min(12, 18) = 12"}},{"id":"r4","name":"Universal divisibility","values":{"c1":"every common divisor of a and b also divides gcd(a, b)","c2":"common divisors of 12 and 18 are 1, 2, 3, 6 — and every one divides gcd = 6"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the GCD by prime factorization", href: "/arithmetic/methods/gcd-prime-factorization", desc: "Factor both numbers into primes and keep the shared primes with the smaller exponent: $\\gcd(72, 120) = 2^3 \\cdot 3 = 24$.", level: "composite", here: "#4" },
      { skill: "Find the GCD with the Euclidean algorithm", href: "/arithmetic/methods/gcd-euclidean-algorithm", desc: "Replace the pair $(a, b)$ by $(b, a \\bmod b)$ until the remainder is $0$; the last nonzero remainder is the GCD. No factoring needed.", level: "composite", here: "#6" },
    ] },
    { title: "More arithmetic methods", items: [
      { skill: "Simplify fractions", href: "/arithmetic/methods/simplify-fractions", desc: "Reduce a fraction to lowest terms: divide the numerator and the denominator by their GCD, as in $\\frac{84}{126} = \\frac{2}{3}$.", level: "composite" },
      { skill: "Find the least common multiple", href: "/arithmetic/methods/lcm", desc: "Find the smallest number that two or more numbers divide: take every prime with its larger exponent, or use $\\operatorname{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/arithmetic/divisibility/gcd')
const keyWords = [
  "greatest common divisor",
  "GCD",
  "HCF highest common factor",
  "GCF greatest common factor",
  "find GCD",
  "Euclidean algorithm",
  "coprime numbers",
  "relatively prime",
  "GCD by prime factorization",
  "GCD of two numbers",
  "common divisor",
  "simplify fractions GCD",
  "gcd calculator",
  "how to find GCD",
  "GCD properties"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj2 — aggregation: basic GCD properties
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflexivity &amp; identities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(a, a) = a; &nbsp; gcd(a, 1) = 1; &nbsp; gcd(a, 0) = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(7, 7) = 7; &nbsp; gcd(15, 1) = 1; &nbsp; gcd(15, 0) = 15</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Commutativity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(a, b) = gcd(b, a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(12, 18) = gcd(18, 12) = 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Upper bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(a, b) ≤ min(a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(12, 18) = 6 ≤ min(12, 18) = 12</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Universal divisibility</td>
      <td style="padding: 12px 15px; color: #34495e;">every common divisor of a and b also divides gcd(a, b)</td>
      <td style="padding: 12px 15px; color: #34495e;">common divisors of 12 and 18 are 1, 2, 3, 6 — and every one divides gcd = 6</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: coprime number properties (covers obj7 + obj8)
const obj8Table = `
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Euclid&apos;s lemma</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if gcd(a, b) = 1 and a ∣ (b · c), then a ∣ c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(7, 15) = 1 and 7 ∣ (15 · 21 = 315), so 7 ∣ 21 ✓</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coprimality with a product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if gcd(a, b) = 1 and gcd(a, c) = 1, then gcd(a, b · c) = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(5, 4) = 1 and gcd(5, 9) = 1, so gcd(5, 36) = 1 ✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Coprimality under powers</td>
      <td style="padding: 12px 15px; color: #34495e;">if gcd(a, b) = 1, then gcd(a<sup>n</sup>, b<sup>n</sup>) = 1 for every n ≥ 1</td>
      <td style="padding: 12px 15px; color: #34495e;">gcd(8, 15) = 1, so gcd(64, 225) = 1 ✓</td>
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Listing factors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small inputs; transparent for teaching</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">list all factors of each number, intersect the lists, take the largest</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(24, 36): factors of 24 = {1,2,3,4,6,8,12,24}, factors of 36 = {1,2,3,4,6,9,12,18,36} → common = {1,2,3,4,6,12} → 12</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Prime factorization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factorizations are easy to obtain or already known</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor both numbers; for each prime, take the <i>minimum</i> exponent appearing in either factorization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(48, 180): &nbsp;48 = 2⁴ · 3, &nbsp;180 = 2² · 3² · 5 &nbsp;→ &nbsp;2² · 3 = 12</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Euclidean algorithm</td>
      <td style="padding: 12px 15px; color: #34495e;">large numbers; factorization difficult; most efficient overall</td>
      <td style="padding: 12px 15px; color: #34495e;">repeatedly replace (a, b) with (b, a mod b) — using the <a href="/arithmetic/modulo" style="${linkStyle}">modulo</a> operation — until b = 0; the final nonzero a is the gcd</td>
      <td style="padding: 12px 15px; color: #34495e;">gcd(252, 105): &nbsp;252 = 105·2 + 42, &nbsp;105 = 42·2 + 21, &nbsp;42 = 21·2 + 0 &nbsp;→ &nbsp;21</td>
    </tr>
  </tbody>
</table>
`


// ─── ILLUSTRATIONS (factor-set) ──────────────────────────────────────────

const fsGcdObj1 = renderFactorSet({
  kind: 'two-set',
  setA: 12,
  setB: 18,
  info: { lines: [
    { kind: 'formula', text: 'common factors of 12 and 18', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: '{1, 2, 3, 6}' },
    { kind: 'formula', text: 'gcd(12, 18) = 6', role: 'result' },
  ]},
})

const fsGcdObj3 = renderFactorSet({
  kind: 'two-set',
  setA: 24,
  setB: 36,
  info: { lines: [
    { kind: 'formula', text: 'common factors of 24 and 36', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: '{1, 2, 3, 4, 6, 12}' },
    { kind: 'formula', text: 'gcd(24, 36) = 12', role: 'result' },
  ]},
})


// ─── ILLUSTRATIONS (euclidean-chain) ─────────────────────────────────────

const ecGcdObj5 = renderEuclideanChain({
  kind: 'chain',
  a: 252,
  b: 105,
  info: { lines: [
    { kind: 'formula', text: 'gcd(252, 105) = 21', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: 'Replace (a, b) with (b, a mod b)' },
    { kind: 'note', text: 'until the remainder reaches 0.' },
    { kind: 'note', text: 'The last nonzero remainder', italic: true },
    { kind: 'note', text: 'is the GCD — here, 21.', italic: true },
  ]},
})

const ecGcdObj6a = renderEuclideanChain({
  kind: 'chain',
  a: 462,
  b: 198,
  info: { lines: [
    { kind: 'formula', text: 'gcd(462, 198) = 66', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: 'Each step replaces the larger' },
    { kind: 'note', text: 'number by the remainder.' },
    { kind: 'note', text: 'Terminates in two steps —', italic: true },
    { kind: 'note', text: '66 divides 198 exactly.', italic: true },
  ]},
})

const ecGcdObj6b = renderEuclideanChain({
  kind: 'chain',
  a: 1071,
  b: 462,
  info: { lines: [
    { kind: 'formula', text: 'gcd(1071, 462) = 21', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: 'Three steps, larger inputs.' },
    { kind: 'note', text: 'Same termination condition:', italic: true },
    { kind: 'note', text: 'remainder reaches 0.', italic: true },
  ]},
})



const pfGcdObj4 = renderPrimeFactorization({
  kind: 'paired-stacks',
  a: 48,
  b: 180,
  highlight: 'min',
  info: { lines: [
    { kind: 'formula', text: 'gcd(48, 180) = 12', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: '48 = 2⁴ · 3' },
    { kind: 'note', text: '180 = 2² · 3² · 5' },
    { kind: 'note', text: 'Amber: shared portion at the' },
    { kind: 'note', text: 'smaller exponent per prime.' },
    { kind: 'note', text: 'Dashed: excess + unshared.', italic: true },
    { kind: 'note', text: '2² · 3 = 4 · 3 = 12' },
  ]},
})



const rtGcdObj10Ratio = renderRectangleTile({
  kind: 'tiled-rectangle',
  width: 48,
  height: 80,
  reading: 'ratio',
  info: { lines: [
    { kind: 'formula', text: 'aspect ratio 48 : 80', role: 'secondary' },
    { kind: 'separator' },
    { kind: 'note', text: 'divide both by gcd(48, 80) = 16' },
    { kind: 'note', text: '48 / 16 = 3' },
    { kind: 'note', text: '80 / 16 = 5' },
    { kind: 'separator' },
    { kind: 'formula', text: '48 : 80 = 3 : 5', role: 'result' },
    { kind: 'note', text: '3 and 5 are coprime — lowest terms', italic: true },
  ]},
})

const rtGcdObj10Tiles = renderRectangleTile({
  kind: 'tiled-rectangle',
  width: 48,
  height: 80,
  reading: 'tiles',
  info: { lines: [
    { kind: 'formula', text: 'largest square tile', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: 'side = gcd(48, 80) = 16' },
    { kind: 'note', text: '48 / 16 = 3 tiles across' },
    { kind: 'note', text: '80 / 16 = 5 tiles down' },
    { kind: 'separator' },
    { kind: 'formula', text: '3 × 5 = 15 tiles', role: 'result' },
    { kind: 'note', text: 'no gaps, no overlaps', italic: true },
  ]},
})

    // Concept introduction (section 1, "What is GCD?") — template A,
    // definition last. Running instance: ribbons of 12 cm and 18 cm cut into
    // equal pieces, longest piece 6 cm = gcd(12, 18). Old obj1 text is kept in
    // sectionsContent.obj1, unused; its pitfall aside, five passages and the
    // fsGcdObj1 factor-set figure are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciRibbonTable = ciTableOpen(['piece length (cm)', 'pieces from 12 cm', 'pieces from 18 cm', 'works for both?']) +
      ciRow(['1', '12', '18', 'yes']) +
      ciRow(['2', '6', '9', 'yes'], { shade: true }) +
      ciRow(['3', '4', '6', 'yes']) +
      ciRow(['4', '3', '4.5 — leftover', 'no'], { shade: true }) +
      ciRow(['6', '2', '3', 'yes — the longest'], { color: '#2563EB', cols: [3] }) +
      ciRow(['9', '1.33… — leftover', '2', 'no'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={


    obj0: {
  title: `Key Terms`,
  content: `
- [Greatest Common Divisor](!/arithmetic/definitions#greatest_common_divisor) — the central concept on this page
- [Coprime](!/arithmetic/definitions#coprime) — two integers whose GCD is 1; covered in detail here
- [Prime Factorization](!/arithmetic/definitions#prime_factorization) — one of three methods for computing the GCD
- [Least Common Multiple](!/arithmetic/definitions#least_common_multiple) — linked to the GCD by a clean identity`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},

//     obj1: {
//   title: `What is GCD?`,
//   content: `The greatest common divisor of two positive integers $a$ and $b$, written $\\gcd(a, b)$, is the largest positive integer that divides both.

// The [common factors](!/arithmetic/divisibility/factors) of $12$ and $18$ are $\\{1, 2, 3, 6\\}$. The largest is $6$, so $\\gcd(12, 18) = 6$.

// The common factors of $20$ and $35$ are $\\{1, 5\\}$. The largest is $5$, so $\\gcd(20, 35) = 5$.

// The GCD always exists for any pair of positive integers, and it is always at least $1$ — because $1$ divides everything. It can never exceed the smaller of the two numbers, since no factor of $a$ can be larger than $a$ itself.

// The same concept goes by several names. GCD (greatest common divisor) is standard in most mathematical texts. HCF (highest common factor) is common in British usage. GCF (greatest common factor) appears in some textbooks. All three refer to the same quantity.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

obj1: {
  title: `What is GCD?`,
  content: `The greatest common divisor of two positive integers $a$ and $b$, written $\\gcd(a, b)$, is the largest positive integer that divides both.

The [common factors](!/arithmetic/divisibility/factors) of $12$ and $18$ are $\\{1, 2, 3, 6\\}$. The largest is $6$, so $\\gcd(12, 18) = 6$.`,
  afterFigure: `@academic[pitfall,aside:true,width:35%:Confusing the GCD with the LCM
Giving $36$ as $\\gcd(12, 18)$ answers a different question: $36$ is the least common multiple, a number that $12$ and $18$ both divide. The GCD divides both numbers, so it is $6$.
[Read more](!#pitfall-confusing-the-gcd-with-the-lcm)]@

The common factors of $20$ and $35$ are $\\{1, 5\\}$. The largest is $5$, so $\\gcd(20, 35) = 5$.

The GCD always exists for any pair of positive integers, and it is always at least $1$ — because $1$ divides everything. It can never exceed the smaller of the two numbers, since no factor of $a$ can be larger than $a$ itself.

The same concept goes by several names. GCD (greatest common divisor) is standard in most mathematical texts. HCF (highest common factor) is common in British usage. GCF (greatest common factor) appears in some textbooks. All three refer to the same quantity.`,
  before: ``,
  after: ``,
  link: '',
},

notation: {
  title: `GCD Notation`,
  lead: `A function spelling, an acronym zoo, and an equation that doubles as a definition — the marks behind every greatest-common-divisor statement on this page and its siblings.`,
  inherited: `The divides bar $a \\mid b$ inside every argument is owned by [divisibility notation](!/arithmetic/divisibility#2); $\\operatorname{lcm}(a, b)$, the mirror twin, by the [LCM page](!/arithmetic/divisibility/lcm).`,
  entries: [
    {
      id: 'gcd-function',
      tex: `$\\gcd(a, b)$`,
      read: `the g-c-d of a and b`,
      means: `Function spelling for a number-theoretic quantity: lowercase upright $\\gcd$, arguments in parentheses — the same grammar as [function notation](!/functions/basics#5), applied to a count. **What is GCD?** above defines the value.`,
      cases: `More arguments, same mark — $\\gcd(a, b, c)$, evaluated pairwise in any order, as **GCD of More Than Two Numbers** below shows; the twin $\\operatorname{lcm}(a, b)$ is tied to it by $\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b$.`,
      alsoWritten: `$(a, b)$ — number theory's bare-parentheses shorthand, $\\gcd(12, 18)$ compressed to $(12, 18)$; compact but triple-booked, since the same glyphs write points, open intervals, and ordered pairs.`,
      confusedWith: `A product of letters. $\\gcd$ is typeset upright as one operator name — italic $GCD(a, b)$ in math mode reads as $G \\cdot C \\cdot D$, the same multi-letter misreading the [trig abbreviations](!/trigonometry/right-triangle#notation) fight.`,
    },
    {
      id: 'acronym-zoo',
      tex: `$\\text{GCD · HCF · GCF}$`,
      read: `greatest common divisor; highest common factor; greatest common factor`,
      means: `One quantity, three acronyms: GCD standard in mathematical texts, HCF in British and Indian curricula, GCF in American school textbooks — **What is GCD?** above lists all three. The choice signals the audience, never the value.`,
      cases: `Translation is the skill — an HCF exam problem and a $\\gcd$ formula are the same mathematics; calculators settle it with a @[gcd(]@ key almost universally.`,
      confusedWith: `Different quantities. Meeting HCF after GCD suggests a new concept — but "highest"/"greatest" and "factor"/"divisor" are synonym pairs, not distinctions.`,
    },
    {
      id: 'coprime-equation',
      tex: `$\\gcd(a, b) = 1$`,
      read: `a and b are coprime`,
      means: `An equation doing definition duty: coprimality has no dedicated mark on this site — the statement $\\gcd(a, b) = 1$ is the notation, read directly as "coprime" or "relatively prime", per **Coprime (Relatively Prime) Numbers** below.`,
      cases: `The idiom powers lowest-terms tests — $\\frac{3}{5}$ is reduced because $\\gcd(3, 5) = 1$, the [equivalent fractions](!/arithmetic/fractions/equivalent) criterion; some number-theory texts abbreviate to $a \\perp b$, the [perpendicularity glyph](!/linear-algebra/orthogonality/inner-product#notation) borrowed sideways.`,
      confusedWith: `Primality. Coprime is a relationship between two numbers, prime a property of one — $8$ and $15$ are coprime though neither is prime; the pair-ness lives in the notation's two arguments.`,
    },
  ],
  symbolsHref: `/math-symbols/arithmetic`,
  symbolsLabel: `All arithmetic symbols`,
  parentHref: `/arithmetic/divisibility`,
  parentLabel: `Divisibility`,
},

obj2: {
  title: `Basic Properties`,
  content: `Several properties follow directly from the definition and hold for all positive integers.

$\\gcd(a, a) = a$. The largest number dividing $a$ and $a$ is $a$ itself.

$\\gcd(a, 1) = 1$. The only positive divisor of $1$ is $1$, so the only common divisor is $1$.

$\\gcd(a, 0) = a$. Every positive integer divides $0$, so the common divisors of $a$ and $0$ are exactly the divisors of $a$. The largest is $a$.

$\\gcd(a, b) = \\gcd(b, a)$. Order is irrelevant — the common factors of $a$ and $b$ are the same as those of $b$ and $a$.

$\\gcd(a, b) \\leq \\min(a, b)$. No common divisor can exceed the smaller number.

One further property connects the GCD to all other common divisors: every common divisor of $a$ and $b$ also divides $\\gcd(a, b)$. The GCD is not just the largest common divisor — it is a multiple of every common divisor.`,
  before: ``,
  after: ``,
  link: '',
},


obj3: {
  title: `Method 1: Listing Factors`,
  content: `The most direct approach finds all factors of each number, identifies the overlap, and selects the largest.

@academic[example:Example
For $\\gcd(24, 36)$:

Factors of $24$: $\\{1, 2, 3, 4, 6, 8, 12, 24\\}$.

Factors of $36$: $\\{1, 2, 3, 4, 6, 9, 12, 18, 36\\}$.

Common factors: $\\{1, 2, 3, 4, 6, 12\\}$.

The largest is $12$, so $\\gcd(24, 36) = 12$.]@`,
  afterFigure: `The method is transparent and reliable for small numbers. For large numbers it becomes impractical — finding all factors of a number like $1{,}764$ requires systematic testing up to $\\sqrt{1764} = 42$, and doing this for two numbers is tedious. The methods that follow avoid listing factors entirely.`,
  before: ``,
  after: ``,
  link: '',
},



obj4: {
  title: `Method 2: Prime Factorization`,
  content: `The prime factorization of each number reveals exactly which primes they share and in what quantities.

`,
  contentAfterRule1: `

For $\\gcd(48, 180)$:

$48 = 2^4 \\cdot 3^1$

$180 = 2^2 \\cdot 3^2 \\cdot 5^1$

The primes appearing in both factorizations are $2$ and $3$. The prime $5$ appears only in $180$ and contributes nothing to the GCD.

Take the smaller exponent for each shared prime: $\\min(4, 2) = 2$ for the prime $2$, and $\\min(1, 2) = 1$ for the prime $3$.

@academic[formula_callout:Method 2: Prime Factorization
$$\\gcd(48, 180) = 2^2 \\cdot 3^1 = 4 \\cdot 3 = 12$$]@`,
  afterFigure: `@academic[pitfall,aside:true,width:35%:Taking the larger exponent
Taking the larger exponent of each shared prime in $40 = 2^3 \\cdot 5$ and $60 = 2^2 \\cdot 3 \\cdot 5$ gives $2^3 \\cdot 5 = 40$, which does not divide $60$. The smaller exponents give $\\gcd(40, 60) = 2^2 \\cdot 5 = 20$.
[Read more](!#pitfall-taking-the-larger-exponent)]@

Each shared prime comes with two exponents, one from each factorization, and the GCD can use only one of them. In the figure, the amber blocks of each stack mark the copies of a prime that both numbers contain, and the dashed blocks mark the copies that only one of them has.

This method is efficient when the factorizations are easy to find. For numbers whose prime factors are not immediately apparent, the Euclidean algorithm is faster.`,
  before: ``,
  after: ``,
  link: '',
},




obj5: {
  title: `Method 3: Euclidean Algorithm`,
  content: `
The Euclidean algorithm computes the GCD without factoring either number. It relies on a single property: $\\gcd(a, b) = \\gcd(b, \\; a \\bmod b)$. Replacing the larger number with the remainder of their division preserves the GCD while shrinking the problem.`,
  contentAfterRule2: `
@academic[example:Example
For $\\gcd(252, 105)$:

$252 = 105 \\cdot 2 + 42$, so $\\gcd(252, 105) = \\gcd(105, 42)$.

$105 = 42 \\cdot 2 + 21$, so $\\gcd(105, 42) = \\gcd(42, 21)$.

$42 = 21 \\cdot 2 + 0$, so $\\gcd(42, 21) = 21$.

The last nonzero remainder is $21$, which is $\\gcd(252, 105)$.]@`,
  afterFigure: `@academic[pitfall,aside:true,width:35%:Keeping the larger number
Dividing $252$ by the remainder $42$ gives $252 = 42 \\cdot 6 + 0$ and the answer $42$, which does not divide $105$. The remainder divides $105$: $105 = 42 \\cdot 2 + 21$, so the GCD is $21$.
[Read more](!#pitfall-keeping-the-larger-number)]@

The algorithm works because any common divisor of $a$ and $b$ is also a common divisor of $b$ and $a \\bmod b$. The [modulo](!/arithmetic/modulo) operation peels away multiples of $b$ from $a$, leaving a smaller number with the same common divisor structure. This is the most efficient of the three methods, particularly for large numbers where factorization is difficult.`,
  before: ``,
  after: ``,
  link: '',
},




obj6: {
  title: `Euclidean Algorithm Step by Step`,
  content: `The procedure is mechanical. Start with two positive integers $a$ and $b$, with $a \\geq b$.

Compute $r = a \\bmod b$. Replace $a$ with $b$ and $b$ with $r$. Repeat until $b = 0$. The value of $a$ at that point is the GCD.

@academic[example:Example
For $\\gcd(462, 198)$:

$462 = 198 \\cdot 2 + 66 \\quad \\to \\quad a = 198, \\; b = 66$

$198 = 66 \\cdot 3 + 0 \\quad \\to \\quad b = 0$

$\\gcd(462, 198) = 66$.]@`,
  afterFigure: `@academic[example:Example
For $\\gcd(1{,}071, 462)$:

$1071 = 462 \\cdot 2 + 147 \\quad \\to \\quad a = 462, \\; b = 147$

$462 = 147 \\cdot 3 + 21 \\quad \\to \\quad a = 147, \\; b = 21$

$147 = 21 \\cdot 7 + 0 \\quad \\to \\quad b = 0$

$\\gcd(1071, 462) = 21$.]@`,
  afterFigure2: `The algorithm always terminates because the remainder $r$ satisfies $0 \\leq r < b$, so $b$ strictly decreases at each step. A sequence of positive integers that strictly decreases must eventually reach zero.`,
  before: ``,
  after: `

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Try calculating Greatest Common Divisor with our GCF Calculator](!/arithmetic/calculators/gcf-calculator) →@`,
  link: '',
},

    obj7: {
  title: `Coprime (Relatively Prime) Numbers`,
  content: `Two numbers are coprime — also called relatively prime — when their GCD is $1$. They share no common factor except the trivial one.

The numbers $8$ and $15$ are coprime: the factors of $8$ are $\\{1, 2, 4, 8\\}$, the factors of $15$ are $\\{1, 3, 5, 15\\}$, and the only overlap is $1$.

The numbers $9$ and $12$ are not coprime: $\\gcd(9, 12) = 3$.

The numbers $7$ and $20$ are coprime: $7$ is prime and does not divide $20$.

Two structural facts generate coprime pairs reliably.

`,
  contentAfterRule3: `

And a prime $p$ is coprime with every number it does not divide.`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Properties of Coprime Numbers`,
  content: `Coprimality enables conclusions that fail for numbers with shared factors.


If $\\gcd(a, b) = 1$ and $a \\mid (b \\cdot c)$, then $a \\mid c$. When $a$ and $b$ share no common factor, the factor $a$ hiding inside the product $b \\cdot c$ must come entirely from $c$. Without coprimality, this inference breaks — $6 \\mid (4 \\cdot 3)$ does not imply $6 \\mid 3$.

If $\\gcd(a, b) = 1$ and $\\gcd(a, c) = 1$, then $\\gcd(a, b \\cdot c) = 1$. Coprimality with individual factors extends to their product.

If $\\gcd(a, b) = 1$, then $\\gcd(a^2, b^2) = 1$. Squaring both numbers introduces no new shared primes.

These properties are essential in the theory of [divisibility](!/arithmetic/divisibility). The rule that divisibility by $6$ can be tested by checking $2$ and $3$ separately works precisely because $\\gcd(2, 3) = 1$. Coprimality is what makes the [combined divisibility rules](!/arithmetic/divisibility/rules) valid.`,
  before: ``,
  after: ``,
  link: '',
},

obj9: {
  title: `GCD of More Than Two Numbers`,
  content: `The GCD extends to any number of inputs by applying it pairwise. The key identity is:

@academic[formula_callout:GCD of More Than Two Numbers
$$\\gcd(a, b, c) = \\gcd(\\gcd(a, b), \\; c)$$]@

Compute the GCD of the first two numbers, then take the GCD of that result with the third number. The process chains to any length.

@academic[example:Example
For $\\gcd(24, 36, 60)$:

$\\gcd(24, 36) = 12$.

$\\gcd(12, 60) = 12$.

So $\\gcd(24, 36, 60) = 12$.]@

@academic[example:Example
For $\\gcd(18, 30, 42)$:

$\\gcd(18, 30) = 6$.

$\\gcd(6, 42) = 6$.

So $\\gcd(18, 30, 42) = 6$.]@

`,
  before: ``,
  after: ``,
  link: '',
},


// obj10: {
//   title: `Applications of GCD`,
//   content: `The most immediate application is simplifying **fractions**. The fraction $\\frac{24}{36}$ reduces to $\\frac{2}{3}$ by dividing numerator and denominator by $\\gcd(24, 36) = 12$. A fraction is in lowest terms when the GCD of its numerator and denominator is $1$.

// Ratios simplify the same way. A rectangle with dimensions $48 \\times 80$ has an aspect ratio of $48:80$. Dividing both by $\\gcd(48, 80) = 16$ gives $3:5$.

// Tiling problems use the GCD geometrically. The largest square tile that fits perfectly into a $48 \\times 80$ rectangle has side length $\\gcd(48, 80) = 16$. The rectangle can be covered by $3 \\times 5 = 15$ such tiles with no gaps or overlaps.

// The GCD also connects to the [LCM](!/arithmetic/divisibility/lcm) through a clean identity: $a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$. Knowing the GCD gives the LCM for free, and vice versa.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

obj10: {
  title: `Applications of GCD`,
  content: `The most immediate application is simplifying **fractions**. The fraction $\\frac{24}{36}$ reduces to $\\frac{2}{3}$ by dividing numerator and denominator by $\\gcd(24, 36) = 12$. A fraction is in lowest terms when the GCD of its numerator and denominator is $1$.

@academic[pitfall,aside:true,width:35%:Stopping at a smaller common factor
Dividing $\\frac{18}{24}$ by the common factor $2$ and stopping gives $\\frac{9}{12}$, which is not in lowest terms: $9$ and $12$ still share $3$. Dividing by $\\gcd(18, 24) = 6$ gives $\\frac{3}{4}$ at once.
[Read more](!#pitfall-stopping-at-a-smaller-common-factor)]@

Any common factor of the numerator and denominator can be cancelled, and every cancellation gives a fraction of the same value. What differs is how far a single cancellation goes: the larger the common factor, the smaller the numbers that remain.

Ratios simplify the same way. A rectangle with dimensions $48 \\times 80$ has an aspect ratio of $48:80$. Dividing both by $\\gcd(48, 80) = 16$ gives $3:5$, as the figure below shows.`,
  afterFigure: `Tiling problems use the GCD geometrically.

@academic[example:Example
The largest square tile that fits perfectly into a $48 \\times 80$ rectangle has side length $\\gcd(48, 80) = 16$. The rectangle is then covered by $3 \\times 5 = 15$ such tiles with no gaps or overlaps, as shown below.]@`,
  afterFigure2: `The GCD also connects to the [LCM](!/arithmetic/divisibility/lcm) through a clean identity: $a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$. Knowing the GCD gives the LCM for free, and vice versa.`,
  before: ``,
  after: ``,
  link: '',
},

obj11: {
  title: `Worked Examples`,
  content: `Find $\\gcd(56, 84)$ by listing factors. Factors of $56$: $\\{1, 2, 4, 7, 8, 14, 28, 56\\}$. Factors of $84$: $\\{1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84\\}$. Common: $\\{1, 2, 4, 7, 14, 28\\}$. GCD $= 28$.

Find $\\gcd(120, 84)$ by prime factorization. $120 = 2^3 \\cdot 3 \\cdot 5$ and $84 = 2^2 \\cdot 3 \\cdot 7$. Shared primes: $2^{\\min(3,2)} \\cdot 3^{\\min(1,1)} = 2^2 \\cdot 3 = 12$.

Find $\\gcd(782, 253)$ by the Euclidean algorithm. $782 = 253 \\cdot 3 + 23$. Then $253 = 23 \\cdot 11 + 0$. GCD $= 23$.

Are $35$ and $54$ coprime? $\\gcd(35, 54)$: $54 = 35 \\cdot 1 + 19$, $35 = 19 \\cdot 1 + 16$, $19 = 16 \\cdot 1 + 3$, $16 = 3 \\cdot 5 + 1$, $3 = 1 \\cdot 3 + 0$. GCD $= 1$. Yes, coprime.

Simplify $\\frac{84}{126}$. $\\gcd(84, 126)$: $126 = 84 \\cdot 1 + 42$, $84 = 42 \\cdot 2 + 0$. GCD $= 42$. The fraction reduces to $\\frac{2}{3}$.`,
  before: ``,
  after: ``,
  link: '',
},
    obj12:{
      title:`Summary: Three Methods for GCD`,
      content:`Three routes lead to the same destination, each preferable in different situations. Listing factors is transparent for small numbers but quickly impractical; prime factorization is efficient when factor structures are accessible; the Euclidean algorithm avoids factoring entirely and stays fast even for very large numbers. The table below collects all three side by side — the kind of inputs each handles best, the mechanics in one line, and a worked example.`,
      before:``,
      after:``,
      link:'',
  
    },
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary collects the rules for the greatest common divisor that the page states, one card each. Every card gives the name of the rule and its formula, a line on why it holds with a link to its section and, where the page works one through, an example; a badge marks the cards that need coprime numbers.

The first five cards are the basic properties for positive integers: a number with itself, with one and with zero, the order of the two inputs, and the bound by the smaller number. Then come the step behind the Euclidean algorithm, the rule for consecutive integers, three consequences of being coprime, and the rule that extends the GCD to three or more numbers.`,
      before: ``,
      after: `The Euclidean step does the computing and the other rules do the checking: a GCD larger than the smaller input, or a common divisor above one for consecutive integers, points to a slip. The coprime cards say when a factor may be cancelled safely.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Five mistakes account for many of the wrong answers in GCD work. Four are marked where they happen in the sections above; the confusion of coprime with prime is the one the notation and coprime sections already point out. Here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip loses the condition that the GCD divides both numbers. It is never larger than the smaller number, it takes the smaller exponent of each shared prime, the Euclidean algorithm carries the divisor and the remainder forward, coprime means a GCD of $1$ whether or not the numbers are prime, and a fraction is in lowest terms only when its new numerator and denominator have GCD $1$. Dividing both numbers by the answer catches each slip.`,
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
  title: "The Largest Shared Divisor",
  content: `When two numbers share [common factors](!/arithmetic/divisibility/factors), the greatest among them captures the deepest structural connection between the pair. The greatest common divisor — GCD — measures how much two numbers overlap in their factor structure, and it appears everywhere from simplifying **fractions** to determining whether two quantities are fundamentally incompatible.`
}

// FAQ pass: cut eight questions — the GCD definition, all three methods, the
// Euclidean algorithm, coprime definition, GCD-of-many and method-comparison
// are case A (own h2s and the Three Methods summary answer them); the GCD×LCM
// relation is owned by the /arithmetic/divisibility hub FAQ. Kept four
// buried-content questions, all extended.
// FAQ pass 2026-10-31: kept the four. Added the slowest Euclidean pairs (the
// Fibonacci fact box under Method 3), the 3-and-5 coin amounts (fact box under
// Properties of Coprime Numbers) and coprime without being prime (the figure
// card and pitfall; no heading asks it).
const faqQuestions = {
  obj1: {
    question: "What is the difference between GCD, HCF, and GCF?",
    answer: "They are the same concept under different names. GCD (greatest common divisor) is the standard term in mathematics; HCF (highest common factor) is the usual British and Indian schoolbook name; GCF (greatest common factor) appears in American textbooks. All three label the same number — the largest integer dividing both inputs. Compute it with the [GCF calculator](!/arithmetic/calculators/gcf-calculator).",
    sectionId: "notation"
  },
  obj2: {
    question: "Why are coprime numbers important?",
    answer: "Coprimality unlocks key divisibility reasoning. If gcd(a, b) = 1 and a divides b×c, then a must divide c. This is why divisibility by 6 can be tested by checking 2 and 3 separately — gcd(2, 3) = 1 — and why a fraction is fully simplified exactly when its numerator and denominator are coprime. Any two consecutive integers are coprime, a fact many proofs exploit.",
    sectionId: "8"
  },
  obj3: {
    question: "How is GCD used to simplify fractions?",
    answer: "Divide both numerator and denominator by their GCD. For 84/126: gcd(84, 126) = 42, so 84/126 = (84÷42)/(126÷42) = 2/3. Dividing by the GCD reaches lowest terms in one step, where cancelling small common factors one at a time may take several rounds. A fraction is fully reduced exactly when gcd(numerator, denominator) = 1.",
    sectionId: "10"
  },
  obj4: {
    question: "What is gcd(a, 0)?",
    answer: "gcd(a, 0) = a for any positive integer a. Every positive integer divides 0, so the common divisors of a and 0 are exactly the divisors of a, and the largest is a itself. This identity is what ends the Euclidean algorithm: when the remainder finally reaches zero, the other number is the answer.",
    sectionId: "2"
  },
  obj5: {
    question: "Which numbers make the Euclidean algorithm take the most steps?",
    answer: "Consecutive Fibonacci numbers. On $89$ and $55$ every division but the last has quotient $1$, so the remainders walk down the Fibonacci numbers $34, 21, 13, \\ldots, 1$ and the algorithm needs $9$ divisions, more than any pair whose smaller number is below $55$. Lamé proved in 1844 that these are the slowest pairs of their size, which caps the count at five divisions per digit of the smaller number.",
    sectionId: "5"
  },
  obj6: {
    question: "What is the largest amount coins of 3 and 5 cannot pay?",
    answer: "$7$. Coins worth $3$ and $5$ pay $8 = 3 + 5$, $9 = 3 + 3 + 3$ and $10 = 5 + 5$, and adding coins of $3$ to these reaches every larger amount; the only amounts missed are $1$, $2$, $4$ and $7$. This works because $\\gcd(3, 5) = 1$: for coprime values $a$ and $b$ the largest missed amount is $ab - a - b$, here $15 - 3 - 5 = 7$. Coins of $4$ and $6$ share the factor $2$, so they never pay an odd amount.",
    sectionId: "8"
  },
  obj7: {
    question: "Can two numbers be coprime if neither is prime?",
    answer: "Yes. Coprime describes a pair, not either number on its own: two numbers are coprime when their GCD is $1$. Neither $8 = 2^3$ nor $15 = 3 \\cdot 5$ is prime, yet they have no prime factor in common, so $\\gcd(8, 15) = 1$. Nor is one prime in the pair enough: $7$ and $14$ share the factor $7$. The test is always the GCD, never the primality of either number.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Greatest Common Divisor (GCD)",
    "description": "Learn to find the GCD using three methods: listing factors, prime factorization, and the Euclidean algorithm. Understand coprime numbers and applications like simplifying fractions.",
    "url": "https://www.learnmathclass.com/arithmetic/divisibility/gcd",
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
      "name": "Greatest Common Divisor"
    },
    "teaches": [
      "Definition of GCD (HCF, GCF)",
      "Finding GCD by listing factors",
      "Finding GCD by prime factorization",
      "The Euclidean algorithm",
      "Coprime and relatively prime numbers",
      "GCD of multiple numbers",
      "Applications: simplifying fractions and ratios",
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
        "name": "Greatest Common Divisor (GCD)",
        "item": "https://www.learnmathclass.com/arithmetic/divisibility/gcd"
      }
    ]
  }
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const prStyle = { primary: '#06357A', secondary: '#2563EB', result: '#FDE7C8', resultStroke: '#B45309', fill: '#FDE7C8', stroke: '#B45309', text: '#1E3A5F', textMuted: '#64748B', neutral: '#64748B', border: '#5A7299', negation: '#C0392B' };
  const fsCoprime = { kind: 'two-set', setA: 8, setB: 15, style: prStyle, info: { lines: [
    { kind: 'formula', text: 'factors of 8 and 15', role: 'primary' }, { kind: 'separator' },
    { kind: 'note', text: 'only 1 is shared' }, { kind: 'formula', text: 'gcd(8, 15) = 1', role: 'result' }, { kind: 'note', text: 'coprime, yet neither' }, { kind: 'note', text: 'number is prime' }] } };
  const conceptIntroFigures = {
    ribbonTable: ciRibbonTable,
  };

  const demoUnits = {
    euclid: demoUnitFrame({
      svg: euclideanVisualizerDiagrams.classic,
      caption: 'gcd(252, 105) = 21 in three divisions',
      text: 'Each line replaces the pair (a, b) by (b, a mod b): the remainder 42 becomes the new divisor, then 21, and when the remainder reaches 0 the divisor standing there, 21, is the answer. Three divisions did the work that factoring 252 and 105 would have taken much longer to do. Watch the pairs shrink for any two numbers on the',
      href: '/arithmetic/visual-tools/euclidean-algorithm',
      linkText: 'Euclidean algorithm visualizer',
    }),
    coprime: demoUnitFrame({
      svg: renderFactorSet(fsCoprime),
      caption: 'Coprime without being prime',
      text: 'The factors of 8 are 1, 2, 4, 8; the factors of 15 are 1, 3, 5, 15. The only chip the two rows share is 1, so gcd(8, 15) = 1 and the numbers are coprime. Neither 8 nor 15 is prime: coprimality is about the pair having no common factor, not about either number on its own.',
    }),
  };

  const gcdMethodTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Three ways to find a GCD',
    preface: 'All three methods give the same greatest common divisor. They differ in how well they scale to large numbers.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Large numbers want Euclid',
    conclusion: 'Listing and factorization are fine for small inputs; the Euclidean algorithm stays fast however large the numbers get.',
    root: { name: 'Greatest common divisor', sub: '3 methods' },
    children: [
      { id: 'list', name: 'Listing factors', items: [ { label: 'How', text: 'list both sets of factors and intersect' }, { label: 'Best for', text: 'small inputs' } ] },
      { id: 'pf', name: 'Prime factorization', items: [ { label: 'How', text: 'take each shared prime to its minimum exponent' } ] },
      { id: 'euclid', name: 'Euclidean algorithm', items: [ { label: 'How', text: '$(a, b) \\to (b,\\ a \\bmod b)$ until the remainder is $0$' }, { label: 'Best for', text: 'large numbers' } ] },
    ],
  };

  // MistakeFix batch 7, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'confusing-the-gcd-with-the-lcm', name: `Confusing the GCD with the LCM`, errorAt: 0,
        what: `The greatest common divisor is answered with a common multiple, usually the least common multiple or the product of the two numbers. Both names contain "common", and both are found from the same two numbers.`,
        wrong: [`$12$ and $18$ both go into $36$, so $\\gcd(12, 18) = 36$.`],
        right: [`The GCD must divide both numbers. The factors of $12$ are $\\{1, 2, 3, 4, 6, 12\\}$ and the factors of $18$ are $\\{1, 2, 3, 6, 9, 18\\}$. The common factors are $\\{1, 2, 3, 6\\}$, so $\\gcd(12, 18) = 6$. The number $36$ is $\\text{lcm}(12, 18)$.`],
        why: `"greatest" suggests a large answer, and "common" is read as a number both lead to rather than a number that goes into both.`,
        check: `The GCD can never exceed the smaller number, so $\\gcd(12, 18) \\leq 12$. Both divisions must also come out whole: $12 \\div 6 = 2$ and $18 \\div 6 = 3$.` },
      { id: 'taking-the-larger-exponent', name: `Taking the larger exponent`, errorAt: 1,
        what: `In the prime factorization method, each shared prime is raised to the larger of its two exponents. That is the rule for the least common multiple, not for the GCD.`,
        wrong: [`$40 = 2^3 \\cdot 5$ and $60 = 2^2 \\cdot 3 \\cdot 5$.`, `The larger exponents give $2^3 \\cdot 5 = 40$.`],
        right: [`$40 = 2^3 \\cdot 5$ and $60 = 2^2 \\cdot 3 \\cdot 5$.`, `Take the smaller exponent of each shared prime, $\\min(3, 2) = 2$ for the prime $2$ and $\\min(1, 1) = 1$ for the prime $5$. The prime $3$ is not shared. So $\\gcd(40, 60) = 2^2 \\cdot 5 = 20$, and indeed $40 = 20 \\cdot 2$ and $60 = 20 \\cdot 3$.`],
        why: `The GCD and the LCM are read from the same two factorizations and differ only in minimum against maximum, and the word "greatest" pulls toward the larger exponent.`,
        check: `Divide both numbers by the result. $60 \\div 40 = 1.5$ is not whole, so $40$ is not a common divisor at all.` },
      { id: 'keeping-the-larger-number', name: `Keeping the larger number`, errorAt: 1,
        what: `After the first division of the Euclidean algorithm, the next division keeps the original larger number and divides it by the remainder, instead of dividing the previous divisor.`,
        wrong: [`For $\\gcd(252, 105)$, $252 = 105 \\cdot 2 + 42$,`, `Then $252 = 42 \\cdot 6 + 0$, so the GCD is $42$.`],
        right: [`For $\\gcd(252, 105)$, $252 = 105 \\cdot 2 + 42$,`, `The pair moves along, $(252, 105) \\to (105, 42) \\to (42, 21)$. The steps are $105 = 42 \\cdot 2 + 21$ and $42 = 21 \\cdot 2 + 0$, so $\\gcd(252, 105) = 21$.`],
        why: `The larger number feels like the number being worked on, while the rule $(a, b) \\to (b, \\; a \\bmod b)$ drops it after the first step.`,
        check: `The result must divide both original numbers. $105 \\div 42 = 2.5$, so $42$ fails; $252 \\div 21 = 12$ and $105 \\div 21 = 5$.` },
      { id: 'taking-coprime-to-mean-prime', name: `Taking coprime to mean prime`, errorAt: 0,
        what: `"Relatively prime" is read as a property of each number on its own, so a pair is called coprime only when both numbers are prime.`,
        wrong: [`Neither $8$ nor $15$ is prime, so $8$ and $15$ are not coprime.`],
        right: [`The factors of $8$ are $\\{1, 2, 4, 8\\}$ and the factors of $15$ are $\\{1, 3, 5, 15\\}$. The only common factor is $1$, so $\\gcd(8, 15) = 1$ and the two numbers are coprime.`],
        why: `The word "prime" inside "relatively prime" suggests that the numbers themselves must be prime.`,
        check: `Compute the GCD. Two numbers are coprime exactly when their GCD is $1$, whether or not either of them is prime.` },
      { id: 'stopping-at-a-smaller-common-factor', name: `Stopping at a smaller common factor`, errorAt: 0,
        what: `A fraction is divided by a common factor that is not the greatest one, and the result is taken to be in lowest terms.`,
        wrong: [`$18$ and $24$ are both even, so $\\frac{18}{24} = \\frac{9}{12}$, and the fraction is simplified.`],
        right: [`$9$ and $12$ still share the factor $3$, so $\\frac{9}{12} = \\frac{3}{4}$. In one step, $\\gcd(18, 24) = 6$ and $\\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$.`],
        why: `The first common factor that is spotted, often $2$, is cancelled, the result looks simpler, and the check that nothing else is shared is skipped.`,
        check: `Find the GCD of the new numerator and denominator. $\\gcd(9, 12) = 3$ means the fraction is not finished; $\\gcd(3, 4) = 1$ means it is.` },
    ],
  };

  // Procedure pilot 2026-11-05: the Euclidean algorithm of obj6 as a loop, traced on the page's own gcd(1071, 462).
  const euclidProcedure = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    loop: {
      label: 'Algorithm',
      repeat: 'until $b = 0$',
      steps: [
        { text: 'Start with two positive integers $a$ and $b$, with $a \\geq b$' },
        { text: 'Compute $r = a \\bmod b$', repeat: true },
        { text: 'Replace $a$ with $b$ and $b$ with $r$', repeat: true },
        { text: 'Repeat until $b = 0$', repeat: true, test: true },
        { text: 'The value of $a$ at that point is the GCD', output: true },
      ],
    },
    // step-by-step run for ProcedureV2 (2026-11-12)
    run: {
      label: '$\\gcd(1071, 462)$',
      vars: [
        { key: 'a', label: '$a$' },
        { key: 'b', label: '$b$' },
        { key: 'r', label: '$r$' },
      ],
      start: { a: '$1071$', b: '$462$' },
      startNote: 'Take $a = 1071$ and $b = 462$. The larger number is $a$.',
      passes: [
        {
          steps: [
            { set: { r: '$147$' }, note: '$1071 = 462 \\cdot 2 + 147$, so the remainder is $r = 147$.' },
            { set: { a: '$462$', b: '$147$' }, note: 'The old $b$ moves into $a$, and the remainder moves into $b$.' },
            { note: '$b = 147$ is not $0$, so go back to step 2.' },
          ],
          row: ['$1071 = 462 \\cdot 2 + 147$', '$462$', '$147$'],
        },
        {
          steps: [
            { set: { r: '$21$' }, note: '$462 = 147 \\cdot 3 + 21$, so the remainder is $r = 21$.' },
            { set: { a: '$147$', b: '$21$' }, note: 'The old $b$ moves into $a$, and the remainder moves into $b$.' },
            { note: '$b = 21$ is not $0$, so go back to step 2.' },
          ],
          row: ['$462 = 147 \\cdot 3 + 21$', '$147$', '$21$'],
        },
        {
          steps: [
            { set: { r: '$0$' }, note: '$147 = 21 \\cdot 7 + 0$, so the remainder is $r = 0$.' },
            { set: { a: '$21$', b: '$0$' }, note: 'The old $b$ moves into $a$, and the remainder moves into $b$.' },
            { note: '$b = 0$, so the loop ends here.' },
          ],
          row: ['$147 = 21 \\cdot 7 + 0$', '$21$', '$0$'],
        },
      ],
      tableLabel: 'Passes finished so far',
      columns: ['$a = b \\cdot q + r$', 'new $a$', 'new $b$'],
      eqCol: 0,
      zeroCol: 2,
      result: '$\\gcd(1071, 462) = 21$',
      resultNote: '$b$ is $0$ and $a = 21$, so $\\gcd(1071, 462) = 21$.',
    },
    trace: {
      label: '$\\gcd(1071, 462)$',
      columns: ['$a = b \\cdot q + r$', 'new $a$', 'new $b$'],
      eqCol: 0, zeroCol: 2,
      rows: [
        ['$1071 = 462 \\cdot 2 + 147$', '$462$', '$147$'],
        ['$462 = 147 \\cdot 3 + 21$', '$147$', '$21$'],
        ['$147 = 21 \\cdot 7 + 0$', '$21$', '$0$'],
      ],
      result: '$\\gcd(1071, 462) = 21$',
    },
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Same number', formula: '$\\gcd(a, a) = a$',
        text: 'The largest number that divides $a$ and $a$ is $a$ itself, from [the basic properties](!#2).' },
      { name: 'With one', formula: '$\\gcd(a, 1) = 1$',
        text: 'The only positive divisor of $1$ is $1$, so it is the only common divisor, as [the basic properties](!#2) note.' },
      { name: 'With zero', formula: '$\\gcd(a, 0) = a$',
        text: 'Every positive integer divides $0$, so the common divisors are just the divisors of $a$ ([basic properties](!#2)).' },
      { name: 'Order', formula: '$\\gcd(a, b) = \\gcd(b, a)$',
        text: 'The common factors are the same in either order, one of [the basic properties](!#2).' },
      { name: 'Upper bound', formula: '$\\gcd(a, b) \\leq \\min(a, b)$',
        text: 'No common divisor can be larger than the smaller number, the last of [the basic properties](!#2).' },
      { name: 'Euclidean step', formula: '$\\gcd(a, b) = \\gcd(b, \\; a \\bmod b)$', example: '$\\gcd(252, 105) = \\gcd(105, 42)$',
        text: 'Replacing the larger number by the remainder keeps the GCD and shrinks the numbers; [the Euclidean algorithm](!#5) repeats it until the remainder is $0$.' },
      { name: 'Consecutive integers', formula: '$\\gcd(n, n + 1) = 1$',
        text: 'Any common divisor of $n$ and $n + 1$ divides their difference, which is $1$, as [coprime numbers](!#7) shows.' },
      { name: 'Coprime factor', formula: 'if $a \\mid (b \\cdot c)$, then $a \\mid c$', restriction: '$\\gcd(a, b) = 1$',
        text: 'The factor $a$ inside the product must come from $c$; without coprimality it fails, since $6 \\mid (4 \\cdot 3)$ but $6 \\nmid 3$ ([properties of coprime numbers](!#8)).' },
      { name: 'Coprime product', formula: '$\\gcd(a, b \\cdot c) = 1$', restriction: '$\\gcd(a, b) = 1$ and $\\gcd(a, c) = 1$',
        text: 'Being coprime with each factor carries over to the product, from [properties of coprime numbers](!#8).' },
      { name: 'Coprime squares', formula: '$\\gcd(a^2, b^2) = 1$', restriction: '$\\gcd(a, b) = 1$',
        text: 'Squaring both numbers brings in no new shared primes, as [properties of coprime numbers](!#8) notes.' },
      { name: 'More than two numbers', formula: '$\\gcd(a, b, c) = \\gcd(\\gcd(a, b), \\; c)$', example: '$\\gcd(24, 36, 60) = \\gcd(12, 60) = 12$',
        text: 'Take the GCD of the first two, then of that result with the next number, in any order; see [GCD of more than two numbers](!#9).' },
    ],
  };

  const gcdFactorizationSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\gcd(48, 180)$',
      rows: [
        { step: 'Write the prime factorization of each number', example: '$48 = 2^4 \\cdot 3^1$ and $180 = 2^2 \\cdot 3^2 \\cdot 5^1$' },
        { step: 'Keep the primes that appear in both', example: '$2$ and $3$' },
        { step: 'Take the smaller exponent of each shared prime', example: '$\\min(4, 2) = 2$ and $\\min(1, 2) = 1$' },
        { step: 'Multiply', example: '$2^2 \\cdot 3^1 = 4 \\cdot 3 = 12$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    gcdFactorizationSteps,
    formulaSummaryData,
    pitfallData,
    euclidProcedure,
    gcdMethodTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    fsGcdObj1,
fsGcdObj3,
ecGcdObj5,
ecGcdObj6a,
ecGcdObj6b,
pfGcdObj4,
rtGcdObj10Ratio,
rtGcdObj10Tiles,
    seoData: {
      title: "GCD: Greatest Common Divisor & Euclidean Algorithm | Learn Math Class",
      description: "Learn to find the GCD using three methods: listing factors, prime factorization, and the Euclidean algorithm. Understand coprime numbers and applications like simplifying fractions.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/divisibility/gcd",
      name: "Greatest Common Divisor (GCD)"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps, ModClock, NumberLine }

export default function GCDPage({ pageTheorems, gcdFactorizationSteps, formulaSummaryData, pitfallData,euclidProcedure,gcdMethodTree, seoData, sectionsContent, introContent, 
  obj2Table, obj8Table, summaryTable,
   faqQuestions, schemas,
  fsGcdObj1,
fsGcdObj3,ecGcdObj5,
ecGcdObj6a,
ecGcdObj6b,pfGcdObj4,
rtGcdObj10Ratio,
rtGcdObj10Tiles, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Two ribbons, 12 cm and 18 cm long, are to be cut into pieces of one equal length with nothing left over. How long can the pieces be?`,
        content: [
          `A piece length works only if it fits a whole number of times into both ribbons. Long pieces are better — fewer cuts — so the question is which length is the longest that works.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Trying lengths one by one: 1, 2, 3 and 6 cm work for both ribbons; 4 and 9 cm leave a leftover.`,
        content: [
          ciTable('ribbonTable'),
          `Lengths from $7$ to $11$ cm leave a leftover in the $12$ cm ribbon, and a $12$ cm piece does not fit into $18$ cm a whole number of times, so $6$ cm is the longest length that works.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The lengths that work are exactly the numbers that divide both 12 and 18 — and the answer is the largest of them.`,
        content: [
          `The [common factors](!/arithmetic/divisibility/factors) of $12$ and $18$ are $\\{1, 2, 3, 6\\}$. The largest is $6$, so $\\gcd(12, 18) = 6$.`,
          <div key={'obj1-svg'} style={{ maxWidth: '800px', margin: '20px auto' }}
               dangerouslySetInnerHTML={{ __html: fsGcdObj1 }} />,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [greatest common divisor](!/arithmetic/definitions#greatest_common_divisor) of two positive integers is the largest positive integer that divides both of them.`,
        formula: [
          `The greatest common divisor of two positive integers $a$ and $b$, written $\\gcd(a, b)$, is the largest positive integer that divides both.`,
        ],
        footer: `So $\\gcd(12, 18) = 6$: the ribbons are cut into $6$ cm pieces, two from one and three from the other.`,
      },
      {
        id: 'kind',
        lead: `The GCD is one number attached to a pair of numbers, and every pair has one.`,
        content: [
          `The common factors of $20$ and $35$ are $\\{1, 5\\}$. The largest is $5$, so $\\gcd(20, 35) = 5$.`,
          `The GCD always exists for any pair of positive integers, and it is always at least $1$ — because $1$ divides everything. It can never exceed the smaller of the two numbers, since no factor of $a$ can be larger than $a$ itself.`,
          `The same concept goes by several names. GCD (greatest common divisor) is standard in most mathematical texts. HCF (highest common factor) is common in British usage. GCF (greatest common factor) appears in some textbooks. All three refer to the same quantity.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The greatest common divisor is not the least common multiple — one divides the numbers, the other is divided by them.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Confusing the GCD with the LCM
Giving $36$ as $\\gcd(12, 18)$ answers a different question: $36$ is the least common multiple, a number that $12$ and $18$ both divide. The GCD divides both numbers, so it is $6$.
[Read more](!#pitfall-confusing-the-gcd-with-the-lcm)]@`,
          `For large numbers, listing every divisor is slow; the [Euclidean algorithm](!/arithmetic/divisibility/gcd#5) finds the GCD in a few steps.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, basic properties, three methods — listing factors, prime factorization, the Euclidean algorithm — coprime numbers, the GCD of more than two numbers, and applications.`,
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
            current={'/arithmetic/divisibility/gcd'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-gcd-special-values'} id="gcd-special-values" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-gcd-basic-properties-matrix'}
            id="gcd-basic-properties-matrix"
            title="Basic Properties"
            source="/arithmetic/divisibility/gcd"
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


    {
    id:'3',
    title:sectionsContent.obj3.title,
    link:sectionsContent.obj3.link,
    content:[
      sectionsContent.obj3.content,
      <div key={'obj3-svg'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: fsGcdObj3 }} />,
      sectionsContent.obj3.afterFigure,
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
      <Theorem key={'thm-gcd-by-exponents'} id="gcd-by-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
      sectionsContent.obj4.contentAfterRule1,
      <div key={'obj4-svg'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: pfGcdObj4 }} />,
      sectionsContent.obj4.afterFigure,
      <DiagramFrame key={'obj4-procedure'} id="gcd-prime-factorization-steps" title="The method on one pair"
        source="/arithmetic/divisibility/gcd" related={false}
        before={"The pair of this section, one step at a time. Press Next to carry out each step."}>
        <Procedure data={gcdFactorizationSteps} variant="worked" />
      </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the GCD by prime factorization](!/arithmetic/methods/gcd-prime-factorization) →@`,
    ]
},
    // {
    //     id:'5',
    //     title:sectionsContent.obj5.title,
    //     link:sectionsContent.obj5.link,
    //     content:[
    //       sectionsContent.obj5.content,
    //     ]
    // },
    // {
    //     id:'6',
    //     title:sectionsContent.obj6.title,
    //     link:sectionsContent.obj6.link,
    //     content:[
    //       sectionsContent.obj6.content,
    //       sectionsContent.obj6.after,
    //     ]
    // },



    {
    id:'5',
    title:sectionsContent.obj5.title,
    link:sectionsContent.obj5.link,
    content:[
      sectionsContent.obj5.content,
      <Theorem key={'thm-gcd-euclid-step'} id="gcd-euclid-step" data={pageTheorems} components={THEOREM_COMPONENTS} />,
      sectionsContent.obj5.contentAfterRule2,
      <div key={'obj5-svg'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: ecGcdObj5 }} />,
      sectionsContent.obj5.afterFigure,
              <div key={'unit-euclid'} dangerouslySetInnerHTML={{ __html: demoUnits.euclid }} />,
          `The next section writes the same steps out as a procedure to follow by hand.`,
          `@academic[punchline:Replacing a pair by the smaller number and the remainder never changes the GCD, so division alone finds it, with no factoring.]@`,
        ]
},

{
    id:'6',
    title:sectionsContent.obj6.title,
    link:sectionsContent.obj6.link,
    content:[
      sectionsContent.obj6.content,
      <div key={'obj6-svg-a'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: ecGcdObj6a }} />,
      sectionsContent.obj6.afterFigure,
      <div key={'obj6-svg-b'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: ecGcdObj6b }} />,
      sectionsContent.obj6.afterFigure2,
      <DiagramFrame
        key={'obj6-procedure'}
        id="euclidean-algorithm-loop"
        title="The Euclidean algorithm as a loop"
        source="/arithmetic/divisibility/gcd"
        before={"The same procedure with its loop marked. Press Next to carry out one step at a time and watch $b$ fall to $0$."}
      >
        <Procedure data={euclidProcedure} variant="loop" />
      </DiagramFrame>,
      sectionsContent.obj6.after,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the GCD with the Euclidean algorithm](!/arithmetic/methods/gcd-euclidean-algorithm) →@`,
    ]
},
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-consecutive-integers-coprime'} id="consecutive-integers-coprime" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
                  <div key={'unit-coprime'} dangerouslySetInnerHTML={{ __html: demoUnits.coprime }} />,
          `Compare 9 and 12, whose rows share 1 and 3: gcd = 3, not coprime.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-gcd-properties-coprime-numbers-matrix'}
            id="gcd-properties-coprime-numbers-matrix"
            title="Properties of Coprime Numbers"
            source="/arithmetic/divisibility/gcd"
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
          <Theorem key={'thm-gcd-associative-commutative'} id="gcd-associative-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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


    {
    id:'10',
    title:sectionsContent.obj10.title,
    link:sectionsContent.obj10.link,
    content:[
      sectionsContent.obj10.content,
      <div key={'obj10-svg-ratio'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: rtGcdObj10Ratio }} />,
      sectionsContent.obj10.afterFigure,
      <div key={'obj10-svg-tiles'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: rtGcdObj10Tiles }} />,
      sectionsContent.obj10.afterFigure2,
      `@academic[punchline:Reducing fractions, simplifying ratios and tiling rectangles ask one question: the largest number that divides both quantities.]@`,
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
            key={'feature-matrix-gcd-summary-three-methods-gcd-matrix'}
            id="gcd-summary-three-methods-gcd-matrix"
            title="Summary: Three Methods for GCD"
            source="/arithmetic/divisibility/gcd"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj12-diagram'}
            id="gcd-methods-tree"
            title="Three methods for the GCD"
            source="/arithmetic/divisibility/gcd"
          >
            <TopDownTree data={gcdMethodTree} />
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
            id="gcd-formula-summary"
            title="GCD rules"
            source="/arithmetic/divisibility/gcd"
            related={false}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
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
            id="gcd-pitfalls"
            title="Common pitfalls with the GCD"
            source="/arithmetic/divisibility/gcd"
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
        title:`GCD FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Greatest Common Divisor (GCD)</h1>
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