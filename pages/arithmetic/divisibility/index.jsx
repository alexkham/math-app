
// tables-optimized: v4 | 2026-05-25 | 3 tables (obj2 aggregation, obj3 aggregation, obj11 summary capstone)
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
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
// import { renderMultiplesLine } from '../../../app/utils/illustrations/multiplesLine'
import {renderMultiplesLine} from '../../../app/utils/illustrations/arithmetic/divisibility/multiplesLine'
import { renderFactorSet } from '../../../app/utils/illustrations/arithmetic/divisibility/factorSet'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import { renderPrimeFactorization } from '@/app/utils/illustrations/arithmetic/divisibility/primeFactorization'
import divisibilityTilesDiagrams from '@/app/components/divisibility/divisibilityTilesDiagrams'
import eratosthenesSieveDiagrams from '@/app/components/visualizations/arithmetic/eratosthenesSieveDiagrams'
import euclideanVisualizerDiagrams from '@/app/components/arithmetic/visualizers/euclideanVisualizerDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import arithmeticNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/arithmetic'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import NumberLine from '@/app/components/page-components/rules/pictures/NumberLine'
import ModClock from '@/app/components/page-components/rules/pictures/ModClock'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_divisibilityRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"hub":{"center":{"name":"Divisibility","sub":"does $n$ divide $a$?"},"groups":[{"name":"Remainders","items":[{"name":"Modulo","href":"/arithmetic/modulo","why":"computes the remainder: $a \\bmod n = 0$ means $n \\mid a$"},{"name":"Modular arithmetic","href":"/arithmetic/modulo/operations","why":"numbers classified by their remainders"}]},{"name":"Where divisibility is used","items":[{"name":"Fractions","href":"/arithmetic/fractions","why":"lowest terms means dividing out the GCD"},{"name":"Divisibility rules","href":"/arithmetic/divisibility/rules","why":"shortcuts from how $10$ behaves under modular arithmetic"}]}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Divisibility Notation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Phrasing","features":[{"id":"c1","name":"Example (with 3 ∣ 12)","type":"text"},{"id":"c2","name":"What it foregrounds","type":"text"}],"items":[{"id":"r1","name":"\"a divides b\"","values":{"c1":"3 divides 12","c2":"the divisor a — the one doing the dividing"}},{"id":"r2","name":"\"b is divisible by a\"","values":{"c1":"12 is divisible by 3","c2":"the dividend b — the perspective of the number being divided"}},{"id":"r3","name":"\"a is a divisor of b\"","values":{"c1":"3 is a divisor of 12","c2":"a's role as one of b's divisors"}},{"id":"r4","name":"\"a is a factor of b\"","values":{"c1":"3 is a factor of 12","c2":"a as a multiplicative building block of b"}},{"id":"r5","name":"\"b is a multiple of a\"","values":{"c1":"12 is a multiple of 3","c2":"b as a product of a and some integer"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: A Map of the Divisibility Subtree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Topic","features":[{"id":"c1","name":"What you'll find there","type":"text"},{"id":"c2","name":"Page","type":"text"}],"items":[{"id":"r1","name":"Divisibility rules","values":{"c1":"digit-based shortcuts for testing divisibility by 2, 3, 4, 5, 6, 8, 9, 10, and 11 without performing the full division","c2":"[/divisibility/rules](!/arithmetic/divisibility/rules)"}},{"id":"r2","name":"Factors and multiples","values":{"c1":"listing all factors of a number using pair-search up to √n; counting formulas via prime factorization","c2":"[/divisibility/factors](!/arithmetic/divisibility/factors)"}},{"id":"r3","name":"Greatest common divisor (GCD)","values":{"c1":"three methods — listing factors, prime factorization, and the Euclidean algorithm","c2":"[/divisibility/gcd](!/arithmetic/divisibility/gcd)"}},{"id":"r4","name":"Least common multiple (LCM)","values":{"c1":"the smallest shared multiple; the identity a · b = gcd(a, b) · lcm(a, b)","c2":"[/divisibility/lcm](!/arithmetic/divisibility/lcm)"}},{"id":"r5","name":"Modulo (computational counterpart)","values":{"c1":"the remainder operation that computes the answer to every divisibility question — and powers the Euclidean algorithm and divisibility rules","c2":"[/arithmetic/modulo](!/arithmetic/modulo)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Basic Properties"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Reflexivity","values":{"c1":"every nonzero integer divides itself: a ∣ a","c2":"7 ∣ 7, since 7 = 7 · 1"}},{"id":"r2","name":"Universal divisor","values":{"c1":"1 divides everything: 1 ∣ a for any integer a","c2":"1 ∣ 100, since 100 = 1 · 100"}},{"id":"r3","name":"Zero as multiple","values":{"c1":"every nonzero integer divides 0: a ∣ 0","c2":"7 ∣ 0, since 0 = 7 · 0"}},{"id":"r4","name":"Transitivity","values":{"c1":"if a ∣ b and b ∣ c, then a ∣ c","c2":"3 ∣ 12 and 12 ∣ 60 ⇒ 3 ∣ 60"}},{"id":"r5","name":"Distribution","values":{"c1":"if a ∣ b and a ∣ c, then a ∣ (b + c) and a ∣ (b − c)","c2":"4 ∣ 20 and 4 ∣ 12 ⇒ 4 ∣ 32 and 4 ∣ 8"}},{"id":"r6","name":"Scaling","values":{"c1":"if a ∣ b, then a ∣ (b · k) for any integer k","c2":"3 ∣ 12 ⇒ 3 ∣ 36, 3 ∣ 60, 3 ∣ 120, …"}}]};

// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Arithmetic methods", items: [
      { skill: "Find the GCD by prime factorization", href: "/arithmetic/methods/gcd-prime-factorization", desc: "Factor both numbers into primes and keep the shared primes with the smaller exponent: $\\gcd(72, 120) = 2^3 \\cdot 3 = 24$.", level: "composite" },
      { skill: "Find the GCD with the Euclidean algorithm", href: "/arithmetic/methods/gcd-euclidean-algorithm", desc: "Replace the pair $(a, b)$ by $(b, a \\bmod b)$ until the remainder is $0$; the last nonzero remainder is the GCD. No factoring needed.", level: "composite" },
      { skill: "Find the least common multiple", href: "/arithmetic/methods/lcm", desc: "Find the smallest number that two or more numbers divide: take every prime with its larger exponent, or use $\\operatorname{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/arithmetic/divisibility')

 const keyWords = [
  "divisibility",
  "divisibility definition",
  "divisible by",
  "divisor factor",
  "multiple of a number",
  "divisibility notation",
  "a divides b",
  "divisibility properties",
  "remainder zero",
  "divisibility rules",
  "prime numbers",
  "prime factorization",
  "GCD greatest common divisor",
  "LCM least common multiple",
  "factors and multiples"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj2 — aggregation (mapping): the five phrasings of a | b
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Phrasing</th>
      <th style="${tableHeaders.aggregation}">Example (with 3 ∣ 12)</th>
      <th style="${tableHeaders.aggregation}">What it foregrounds</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;a divides b&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 divides 12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the divisor a — the one doing the dividing</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;b is divisible by a&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">12 is divisible by 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the dividend b — the perspective of the number being divided</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;a is a divisor of b&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 is a divisor of 12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a&apos;s role as one of b&apos;s divisors</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">&quot;a is a factor of b&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 is a factor of 12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a as a multiplicative building block of b</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">&quot;b is a multiple of a&quot;</td>
      <td style="padding: 12px 15px; color: #34495e;">12 is a multiple of 3</td>
      <td style="padding: 12px 15px; color: #34495e;">b as a product of a and some integer</td>
    </tr>
  </tbody>
</table>
`

// obj3 — aggregation: basic divisibility properties
const obj3Table = `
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflexivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every nonzero integer divides itself: a ∣ a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7 ∣ 7, since 7 = 7 · 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Universal divisor</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 divides everything: 1 ∣ a for any integer a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ∣ 100, since 100 = 1 · 100</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero as multiple</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every nonzero integer divides 0: a ∣ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7 ∣ 0, since 0 = 7 · 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transitivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if a ∣ b and b ∣ c, then a ∣ c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3 ∣ 12 and 12 ∣ 60 ⇒ 3 ∣ 60</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Distribution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if a ∣ b and a ∣ c, then a ∣ (b + c) and a ∣ (b − c)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4 ∣ 20 and 4 ∣ 12 ⇒ 4 ∣ 32 and 4 ∣ 8</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Scaling</td>
      <td style="padding: 12px 15px; color: #34495e;">if a ∣ b, then a ∣ (b · k) for any integer k</td>
      <td style="padding: 12px 15px; color: #34495e;">3 ∣ 12 ⇒ 3 ∣ 36, 3 ∣ 60, 3 ∣ 120, …</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: subtree navigation map
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Topic</th>
      <th style="${tableHeaders.summary}">What you&apos;ll find there</th>
      <th style="${tableHeaders.summary}">Page</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Divisibility rules</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">digit-based shortcuts for testing divisibility by 2, 3, 4, 5, 6, 8, 9, 10, and 11 without performing the full division</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/divisibility/rules" style="${linkStyle}">/divisibility/rules</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Factors and multiples</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">listing all factors of a number using pair-search up to √n; counting formulas via prime factorization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/divisibility/factors" style="${linkStyle}">/divisibility/factors</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Greatest common divisor (GCD)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three methods — listing factors, prime factorization, and the Euclidean algorithm</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/divisibility/gcd" style="${linkStyle}">/divisibility/gcd</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Least common multiple (LCM)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the smallest shared multiple; the identity a · b = gcd(a, b) · lcm(a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/divisibility/lcm" style="${linkStyle}">/divisibility/lcm</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Modulo &nbsp;(computational counterpart)</td>
      <td style="padding: 12px 15px; color: #34495e;">the remainder operation that computes the answer to every divisibility question — and powers the Euclidean algorithm and divisibility rules</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/arithmetic/modulo" style="${linkStyle}">/arithmetic/modulo</a></td>
    </tr>
  </tbody>
</table>
`


// ─── ILLUSTRATIONS (multiples-line) ──────────────────────────────────────

const obj1SvgExact = renderMultiplesLine({
  kind: 'single-track',
  range: [0, 15],
  step: 3,
  target: 12,
  mode: 'exact',
  info: { lines: [
    { kind: 'formula', text: '3 | 12', role: 'primary' },
    { kind: 'separator' },
    { kind: 'formula', text: '12 = 3 · 4' },
    { kind: 'note', text: 'Four jumps of 3 land' },
    { kind: 'note', text: 'exactly on 12.' },
  ]},
})

const obj1SvgFails = renderMultiplesLine({
  kind: 'single-track',
  range: [0, 15],
  step: 5,
  target: 12,
  mode: 'overshoot',
  info: { lines: [
    { kind: 'formula', text: '5 ∤ 12', role: 'negation' },
    { kind: 'separator' },
    { kind: 'formula', text: '5·2 = 10,  5·3 = 15' },
    { kind: 'note', text: 'No multiple of 5 lands' },
    { kind: 'note', text: 'on 12: 10 < 12 < 15.' },
  ]},
})

const obj3SvgScale = renderMultiplesLine({
  kind: 'single-track',
  range: [0, 63],
  step: 3,
  mode: 'list',
  infinite: true,
  highlights: [12, 36, 60],
  info: { lines: [
    { kind: 'formula', text: '3 | 12, 3 | 36, 3 | 60', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: 'If 3 divides 12, it also' },
    { kind: 'note', text: 'divides every multiple of 12.' },
  ]},
})

const obj4SvgRemainder = renderMultiplesLine({
  kind: 'single-track',
  range: [0, 32],
  step: 7,
  target: 30,
  mode: 'remainder',
  info: { lines: [
    { kind: 'formula', text: '30 = 7·4 + 2' },
    { kind: 'separator' },
    { kind: 'formula', text: '7 ∤ 30', role: 'negation' },
    { kind: 'note', text: 'Four jumps of 7 reach 28,' },
    { kind: 'note', text: 'remainder 2 left over.' },
  ]},
})


// ─── ILLUSTRATIONS (factor-set) ──────────────────────────────────────────

const fsMainObj6 = renderFactorSet({
  kind: 'pairs',
  of: 24,
  info: { lines: [
    { kind: 'formula', text: 'factors of 24 (in pairs)', role: 'primary' },
    { kind: 'separator' },
    { kind: 'note', text: '(1, 24), (2, 12),' },
    { kind: 'note', text: '(3, 8), (4, 6)' },
    { kind: 'note', text: 'search stops at √24', italic: true },
  ]},
})

    // Concept introduction (section 1, "What is Divisibility?") — template G,
    // exclusion. Running instance: six sharing problems (12 among 3, 12 among
    // 5, 20 among 4, 30 among 7, 3 among 12, 0 among 6). Old obj1 text is kept
    // in sectionsContent.obj1, unused; its formula box, pitfall aside, three
    // passages, the two figures and the divisible demo frame with its line are
    // carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciShareTable = ciTableOpen(['cookies', 'children', 'each gets', 'left over', 'even split?']) +
      ciRow(['12', '3', '4', '0', 'yes'], { color: '#2563EB', cols: [4] }) +
      ciRow(['12', '5', '2', '2', 'no'], { shade: true }) +
      ciRow(['20', '4', '5', '0', 'yes'], { color: '#2563EB', cols: [4] }) +
      ciRow(['30', '7', '4', '2', 'no'], { shade: true }) +
      ciRow(['3', '12', '0', '3 — not one each', 'no']) +
      ciRow(['0', '6', '0', '0', 'yes — nothing to share'], { shade: true, last: true, color: '#2563EB', cols: [4] }) +
      '</tbody></table>'

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Divisor (Factor)](!/arithmetic/definitions#divisor) — the integer that divides another exactly
- [Multiple](!/arithmetic/definitions#multiple) — the result of multiplying a number by any integer
- [Prime Number](!/arithmetic/definitions#prime_number) — an integer greater than 1 with no divisors other than 1 and itself
- [Composite Number](!/arithmetic/definitions#composite_number) — an integer with at least one divisor beyond 1 and itself
- [Prime Factorization](!/arithmetic/definitions#prime_factorization) — the unique decomposition into a product of primes
- [Coprime](!/arithmetic/definitions#coprime) — two integers sharing no common factor other than 1
- [Greatest Common Divisor](!/arithmetic/definitions#greatest_common_divisor) — the largest integer dividing both of two given integers
- [Least Common Multiple](!/arithmetic/definitions#least_common_multiple) — the smallest positive integer divisible by both of two given integers

`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},
    obj1: {
  title: `What is Divisibility?`,
  content: `An integer $a$ divides an integer $b$ when $b$ equals $a$ multiplied by some integer $k$, with no remainder:

@academic[formula_callout:What is Divisibility?
$$a \\mid b \\quad \\text{means} \\quad b = a \\cdot k \\;\\text{ for some integer } k$$]@

@academic[pitfall,aside:true,width:35%:Reading the bar as division
Reading $3 \\mid 12$ as $3 \\div 12 = 0.25$ makes a true statement look false. The divisor comes first: $3 \\mid 12$ asks whether $12 \\div 3$ is a whole number, and it is, while $12 \\mid 3$ is false.
[Read more](!#pitfall-reading-the-bar-as-division)]@

The expression $3 \\mid 12$ is true because $12 = 3 \\cdot 4$. The expression $5 \\mid 12$ is false because no integer $k$ satisfies $12 = 5 \\cdot k$ — the closest are $5 \\cdot 2 = 10$ and $5 \\cdot 3 = 15$, neither of which equals $12$.

The expression $4 \\mid 20$ is true because $20 = 4 \\cdot 5$. The expression $7 \\mid 30$ is false because $30 = 7 \\cdot 4 + 2$ — a remainder of $2$ survives.

Divisibility is a yes-or-no question. Either $a$ fits into $b$ a whole number of times, or it does not. There is no "almost divides" or "partially divides."`,
  before: ``,
  after: ``,
  link: '',
},

notation: {
  title: `Divisibility Notation`,
  lead: `One vertical stroke carries the whole subtree: the bar that states, the slash that denies, and the remainder spelling that computes the same fact. Every symbol here is catalogued among the [arithmetic symbols](!/math-symbols/arithmetic) with its [LaTeX](!/latex) code, and the [mathematical keyboard](!/keyboard) types them directly. The table below collects the five spoken phrasings of one statement.`,
  inherited: `$\\gcd(a,b)$ and $\\operatorname{lcm}(a,b)$ are introduced on [their](!/arithmetic/divisibility/gcd) [own](!/arithmetic/divisibility/lcm) pages; the congruence triple-bar $\\equiv$ belongs to [modulo](!/arithmetic/modulo#5).`,
  entries: [
    {
      id: 'divides-bar',
      tex: `$a \\mid b$`,
      read: `a divides b`,
      means: `A statement, not an operation: $a \\mid b$ is true or false — it claims $b = a \\cdot k$ for some integer $k$ and produces no number, unlike $\\div$, which computes. **What is Divisibility?** above sets the definition.`,
      cases: `Five spoken phrasings share the one mark — divides, is divisible by, is a divisor of, is a factor of, is a multiple of — each shifting emphasis, none changing the fact; the table below lines them up for $3 \\mid 12$.`,
      confusedWith: `Division's argument order. In $3 \\mid 12$ the small number leads; in $12 \\div 3$ it trails — the bar and the division sign read their operands in opposite directions, the subtree's most reliable misreading.`,
      sameGlyphElsewhere: `The identical stroke is "such that" inside [set-builder braces](!/set-theory/basics#2) and, doubled, the [absolute value](!/algebra/equations/absolute-value#notation) fence — position decides the job.`,
    },
    {
      id: 'nmid-slash',
      tex: `$5 \\nmid 12$`,
      read: `five does not divide twelve`,
      means: `The slashed bar denies: $5 \\nmid 12$ because no integer $k$ gives $12 = 5k$. One stroke through the mark manufactures the negation — the same [slash-negation family](!/set-theory/basics#2) that builds $\\neq$ and $\\notin$.`,
      cases: `The negation stays a statement — false claims become true denials; proofs by contradiction lean on it, assuming $a \\mid b$ and deriving $a \\nmid b$.`,
      confusedWith: `A fraction slash. The stroke negates the bar, it does not divide anything — $5 \\nmid 12$ has no numeric value, while $5/12$ is a number.`,
    },
    {
      id: 'mod-bridge',
      tex: `$b \\bmod a = 0$`,
      read: `b mod a equals zero`,
      means: `The computational spelling of the same fact: $a \\mid b$ exactly when the remainder vanishes — one statement, two dialects, as **Divisibility and Remainders** below works out. The $\\bmod$ operator itself is owned by the [modulo page](!/arithmetic/modulo#2).`,
      cases: `The bridge runs both ways: theory prefers the bar ($3 \\mid 12$), computation the remainder test (@[12 % 3 == 0]@ in code) — choosing the dialect is choosing the audience.`,
      confusedWith: `The congruence triple-bar. $b \\bmod a = 0$ is an equation about a computed remainder; $b \\equiv 0 \\pmod a$ states the same thing in [congruence dress](!/arithmetic/modulo#5) — interchangeable in content, different in grammar.`,
    },
  ],
  symbolsHref: `/math-symbols/arithmetic`,
  symbolsLabel: `All arithmetic symbols`,
  parentHref: `/arithmetic`,
  parentLabel: `Arithmetic`,
},

obj3: {
  title: `Basic Properties`,
  content: `Several properties follow immediately from the definition and hold for all integers.

Every nonzero integer divides itself: $a \\mid a$, because $a = a \\cdot 1$.

The number $1$ divides everything: $1 \\mid a$ for any $a$, because $a = 1 \\cdot a$.

Every nonzero integer divides $0$: $a \\mid 0$, because $0 = a \\cdot 0$. Zero is a multiple of every number.

Zero divides nothing except itself: $0 \\mid b$ requires $b = 0 \\cdot k = 0$, so the only value $b$ can take is $0$.

Divisibility is transitive. If $a \\mid b$ and $b \\mid c$, then $a \\mid c$. If $3 \\mid 12$ and $12 \\mid 60$, then $3 \\mid 60$.

Divisibility distributes over addition and subtraction. If $a \\mid b$ and $a \\mid c$, then $a \\mid (b + c)$ and $a \\mid (b - c)$. Since $4 \\mid 20$ and $4 \\mid 12$, it follows that $4 \\mid 32$ and $4 \\mid 8$.

Divisibility scales with multiplication. If $a \\mid b$, then $a \\mid (b \\cdot k)$ for any integer $k$. Since $3 \\mid 12$, it follows that $3 \\mid 36$, $3 \\mid 60$, $3 \\mid 120$, and so on.`,
  before: ``,
  after: ``,
  link: '',
},


obj4: {
  title: `Divisibility and Remainders`,
  content: `For any integers $a$ and $n$ with $n > 0$, the division algorithm guarantees:`,
  contentAfterRule1: `
The integer $q$ is the quotient — how many complete copies of $n$ fit into $a$. The integer $r$ is the remainder — what is left after those copies are removed.

Divisibility corresponds to the case $r = 0$. When the remainder vanishes, the division is exact and $n \\mid a$. When $r \\neq 0$, the division is inexact and $n \\nmid a$.`,
  contentAfterRule1AfterRule2: `
The operation that extracts $r$ directly is [modulo](!/arithmetic/modulo). The statement $a \\bmod n = 0$ is the computational form of $n \\mid a$. The statement $a \\bmod n \\neq 0$ is the computational form of $n \\nmid a$. Divisibility poses the question; modulo computes the answer.

To find the remainder of any division quickly, use the [modulo calculator](!/calculators/modulo-calculator).`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `Divisibility Rules`,
  content: `Testing whether one number divides another does not always require performing the full division. For certain common divisors, patterns in the decimal digits of a number provide instant answers.

A number is divisible by $2$ if its last digit is even. By $5$ if its last digit is $0$ or $5$. By $10$ if its last digit is $0$. By $3$ if the sum of its digits is divisible by $3$. By $9$ if the sum of its digits is divisible by $9$.

@academic[pitfall,aside:true,width:35%:Testing 3 by the last digit
Checking only the last digit, as for $2$ and $5$, gets $3$ wrong both ways: $13$ ends in $3$ but $3 \\nmid 13$, and $27$ ends in $7$ yet $27 = 3 \\cdot 9$. The digit sum decides: $1 + 3 = 4$ is not a multiple of $3$, and $2 + 7 = 9$ is.
[Read more](!#pitfall-testing-3-by-the-last-digit)]@

Each rule exploits the structure of base-$10$ place value. The last digit determines divisibility by $2$ and $5$ because $10$ is divisible by both. The digit-sum rule for $9$ works because $10 \\equiv 1 \\pmod{9}$, as explained on the [modular arithmetic](!/arithmetic/modulo/operations) page.

These shortcuts are covered in full — with rules for $2, 3, 4, 5, 6, 8, 9, 10$, and $11$ — on the [divisibility rules](!/arithmetic/divisibility/rules) page.`,
  before: ``,
  after: ``,
  link: '/arithmetic/divisibility/rules',
},


//     obj6: {
//   title: `Factors and Multiples`,
//   content: `Every divisibility relationship names two roles. When $a \\mid b$, the number $a$ is a factor (or divisor) of $b$, and $b$ is a multiple of $a$.

// The factors of a number are finite. The number $24$ has exactly eight factors: $1, 2, 3, 4, 6, 8, 12, 24$. Every positive integer has at least two factors — $1$ and itself — and most have more.

// The multiples of a number are infinite. The multiples of $3$ are $3, 6, 9, 12, 15, \\ldots$ — the list extends without end. Every positive integer generates an infinite sequence of multiples.

// Factors come in pairs. If $a$ is a factor of $n$, then $\\frac{n}{a}$ is also a factor. For $24$: the pair $(3, 8)$ corresponds to $3 \\cdot 8 = 24$, and the pair $(4, 6)$ to $4 \\cdot 6 = 24$. Searching for factors only up to $\\sqrt{n}$ is sufficient — every factor above the square root is already paired with one below it.

// The full treatment, including counting formulas and systematic methods, appears on the [factors and multiples](!/arithmetic/divisibility/factors) page.`,
//   before: ``,
//   after: ``,
//   link: '/arithmetic/divisibility/factors',
// },
obj6: {
  title: `Factors and Multiples`,
  content: `Every divisibility relationship names two roles. When $a \\mid b$, the number $a$ is a factor (or divisor) of $b$, and $b$ is a multiple of $a$.

@academic[pitfall,aside:true,width:35%:Mixing up factors and multiples
Calling $48$ a factor of $24$ swaps the two roles. Since $48 = 24 \\cdot 2$, it is $24$ that divides $48$: $48$ is a multiple of $24$, and $24$ is a factor of $48$.
[Read more](!#pitfall-mixing-up-factors-and-multiples)]@

The factors of a number are finite. The number $24$ has exactly eight factors: $1, 2, 3, 4, 6, 8, 12, 24$. Every integer greater than $1$ has at least two factors — $1$ and itself — and most have more.

The multiples of a number are infinite. The multiples of $3$ are $3, 6, 9, 12, 15, \\ldots$ — the list extends without end. Every positive integer generates an infinite sequence of multiples.

Factors come in pairs. If $a$ is a factor of $n$, then $\\frac{n}{a}$ is also a factor. For $24$: the pair $(3, 8)$ corresponds to $3 \\cdot 8 = 24$, and the pair $(4, 6)$ to $4 \\cdot 6 = 24$. Searching for factors only up to $\\sqrt{n}$ is sufficient — every factor above the square root is already paired with one below it.`,
  afterFigure: `The full treatment, including counting formulas and systematic methods, appears on the [factors and multiples](!/arithmetic/divisibility/factors) page.`,
  before: ``,
  after: ``,
  link: '/arithmetic/divisibility/factors',
},
obj7: {
  title: `Prime Numbers`,
  content: `A prime number is an integer greater than $1$ whose only factors are $1$ and itself. The number $7$ is prime — no integer other than $1$ and $7$ divides it. The number $12$ is not prime — it has factors $2, 3, 4$, and $6$ beyond $1$ and $12$.

Primes are the atoms of multiplication. Every integer greater than $1$ is either prime or can be built by multiplying primes together. The number $12 = 2^2 \\cdot 3$ is assembled from the primes $2$ and $3$. The number $30 = 2 \\cdot 3 \\cdot 5$ from three primes.`,
  contentAfterRule3: `
@academic[pitfall,aside:true,width:35%:Taking odd numbers for primes
Calling $9$, $15$ or $91$ prime because they are odd misses $9 = 3 \\cdot 3$, $15 = 3 \\cdot 5$ and $91 = 7 \\cdot 13$. Being odd only rules out the factor $2$; an odd number still has to be tested against the odd primes.
[Read more](!#pitfall-taking-odd-numbers-for-primes)]@

The first primes are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\ldots$ — an infinite sequence with no largest member. The number $2$ is the only even prime; every other even number is divisible by $2$ and therefore composite.`,
  contentAfterRule3AfterRule4: `
The number $1$ is not prime. It has only one factor (itself), while the definition requires exactly two. Excluding $1$ is not a technicality — it is necessary to preserve the uniqueness of prime factorization.

To test whether a specific number is prime, use the [prime number checker](!/arithmetic/calculators/prime-calculator).

`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Prime Factorization`,
  content: ``,
  contentAfterRule5: `


The number $360$ factors as $2^3 \\cdot 3^2 \\cdot 5$. No other combination of primes produces $360$. The number $84$ factors as $2^2 \\cdot 3 \\cdot 7$. The factorization is a fingerprint — it identifies the number completely.

Uniqueness is the deeper half of the theorem. Existence is easy: any composite factor can be split again until only primes remain, as the factor tree for $360$ further down shows. That two different ways of splitting always end with the same primes needs a proof, and the proof rests on one property of primes: a prime that divides a product $a \\cdot b$ divides $a$ or divides $b$.`,
  contentAfterRule5AfterRule6: `
Prime factorization reveals the divisor structure of a number. The number of factors of $n = p_1^{a_1} \\cdot p_2^{a_2} \\cdots$ is $(a_1 + 1)(a_2 + 1) \\cdots$ — a formula that reads the answer directly from the exponents.

@academic[pitfall,aside:true,width:35%:Multiplying the exponents
Counting the factors of $84 = 2^2 \\cdot 3 \\cdot 7$ as $2 \\cdot 1 \\cdot 1 = 2$ leaves out almost all of them. Adding $1$ to each exponent gives $(2 + 1)(1 + 1)(1 + 1) = 12$, the true count.
[Read more](!#pitfall-multiplying-the-exponents)]@

A factor of $n$ is built by deciding how many copies of each prime to take, from none up to the exponent. For $84 = 2^2 \\cdot 3 \\cdot 7$, a factor takes $0$, $1$ or $2$ twos, $0$ or $1$ three and $0$ or $1$ seven: for example $2^1 \\cdot 3^0 \\cdot 7^1 = 14$. Different choices give different factors, by the uniqueness of the factorization.

Factorization also underpins the computation of [GCD](!/arithmetic/divisibility/gcd) and [LCM](!/arithmetic/divisibility/lcm). The GCD takes the minimum exponent of each shared prime; the LCM takes the maximum. These connections are developed in the prime factorization methods on the [GCD](!/arithmetic/divisibility/gcd#4) and [LCM](!/arithmetic/divisibility/lcm#4) pages.

To find the prime factorization or all factors of a specific number, use the [factoring calculator](!/algebra/calculators/factoring).`,
  before: ``,
  after: ``,
  link: '',
},


obj9: {
  title: `GCD and LCM`,
  content: `Two numbers may share common factors, and the largest of these is their greatest common divisor. The numbers $48$ and $36$ are both divisible by $1, 2, 3, 4, 6$, and $12$. The largest — $12$ — is $\\gcd(48, 36)$.

The least common multiple runs in the opposite direction. It is the smallest positive integer that both numbers divide into.

@academic[example:Example
For $4$ and $6$, the multiples of $4$ are $4, 8, 12, 16, \\ldots$ and the multiples of $6$ are $6, 12, 18, \\ldots$. The smallest number in both lists is $12$, so $\\text{lcm}(4, 6) = 12$.]@

The two quantities are linked by a clean identity:`,
  contentAfterRule7: `
For $4$ and $6$: $4 \\cdot 6 = 24$, and $\\gcd(4,6) \\cdot \\text{lcm}(4,6) = 2 \\cdot 12 = 24$.

@academic[pitfall,aside:true,width:35%:Multiplying to get the LCM
Taking $4 \\cdot 6 = 24$ as $\\text{lcm}(4, 6)$ gives a common multiple, but not the least: $12$ is smaller and both $4$ and $6$ divide it. The product equals the LCM only when the GCD is $1$, as for $4$ and $9$.
[Read more](!#pitfall-multiplying-to-get-the-lcm)]@

Read the other way, the identity gives the LCM from the GCD: $\\text{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$. The product $a \\cdot b$ is always a common multiple of the two numbers, and dividing it by their greatest common divisor brings it down to the least one.

Three methods exist for computing the GCD: listing factors, prime factorization, and the Euclidean algorithm — which uses [modulo](!/arithmetic/modulo) repeatedly to reduce the problem. The full treatment appears on the [GCD](!/arithmetic/divisibility/gcd) and [LCM](!/arithmetic/divisibility/lcm) pages.`,
  before: ``,
  after: ``,
  link: '',
},


obj10: {
  title: `Related Concepts`,
  content: `Divisibility connects outward to several areas that approach the same ideas from different angles.

[Modulo](!/arithmetic/modulo) is the computational counterpart. Where divisibility asks a yes-or-no question — does $n$ divide $a$? — modulo computes the remainder that answers it. The statement $a \\bmod n = 0$ and the statement $n \\mid a$ are two forms of the same fact.

**[Fractions](!/arithmetic/fractions)** arise when division is not exact. The expression $\\frac{a}{b}$ in lowest terms requires dividing both numerator and denominator by their GCD — a divisibility operation. Simplifying fractions is, at its core, factoring out common divisors.

[Modular arithmetic](!/arithmetic/modulo/operations) extends divisibility into a full arithmetic system where numbers are classified by their remainders. The [divisibility rules](!/arithmetic/divisibility/rules) for $3$, $9$, and $11$ are consequences of how $10$ behaves under [modular arithmetic](!/arithmetic/modulo/operations) — shortcuts derived from congruence properties of the base of our number system.`,
  before: ``,
  after: ``,
  link: '',
},
    obj11:{
      title:`Summary: A Map of the Divisibility Subtree`,
      content:`The sections above have surveyed the full territory of divisibility: the definition itself, the terminology variants, the basic properties, the link to remainders and modulo, and the major sub-topics (rules, factors, primes, GCD, LCM). Each sub-topic has its own dedicated page where the details, methods, and worked examples live. The table below collects those pages with a one-line indication of what each covers — use it as a map for what to explore next.`,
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
  
    },
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary gathers the formulas stated across the page in ten rows. Each row names a rule, with a line on what it says and a link to the section that explains it, then states the rule and checks it on small numbers.

It opens with the definition of one integer dividing another and the basic properties: a number with itself, with one and with zero, chains of divisors, sums, differences and multiples. Then come the division with remainder and the remainder test that computes divisibility, the count of factors read from a prime factorization, and the identity linking the greatest common divisor and the least common multiple, with the formula for the multiple that follows from it.`,
      before: ``,
      after: `Divisibility is a yes-or-no question, and these rules answer it without long division wherever they can. The remainder test settles any single case, while the properties carry a known divisor over to sums, multiples and longer chains.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Six mistakes account for many of the wrong answers in divisibility work. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip mistakes one idea for a neighbouring one. $a \\mid b$ asks whether $b$ is a multiple of $a$, not for $a \\div b$; divisibility by $3$ depends on the digit sum, not on the last digit; a factor goes into $n$ while a multiple comes out of it; odd is not the same as prime; each exponent $a_i$ gives $a_i + 1$ choices; and the LCM is the product only when the GCD is $1$. A single division, a size comparison, or a small case such as $8 = 2^3$ catches each slip.`,
      link:'',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "When Division Leaves Nothing Behind",
  content: `Some divisions come out clean — $12 ÷ 3$ gives exactly $4$, with nothing left over. Others do not — $13 ÷ 3$ leaves a remainder of $1$. Divisibility is the study of when and why the first case occurs, and the consequences that follow from it. The concept threads through factoring, primes, common divisors, and the internal structure of the integers themselves.`
}

// FAQ pass: cut ten questions — divisibility meaning, remainder link, basic
// properties, primes, prime factorization and divisibility rules are case A
// (own h2s answer them); divisor/factor/multiple, find-all-factors, GCD and
// LCM definitions are owned by the dedicated factors/gcd/lcm/rules subpages.
// Kept three: the a | b notation (buried in NotationSection), the GCD×LCM
// identity (a cross-topic fact the hub naturally owns) and why-1-is-not-prime
// (buried mid-section, big query).
// FAQ pass 2026-10-31: kept the three. Added 0 | 0 (one line under Basic
// Properties, which no heading asks) and whether factorization is unique in
// every number system (the 441 fact box under Prime Factorization).
const faqQuestions = {
  obj1: {
    question: "What does the notation a | b mean?",
    answer: "The vertical bar a | b is read 'a divides b' and means b = a × k for some integer k. It is a statement (true or false), not an operation, and order matters: 3 | 12 is true but 12 | 3 is false. The negation a ∤ b means 'a does not divide b.' This differs from a ÷ b, which computes a quotient.",
    sectionId: "2"
  },
  obj2: {
    question: "How are GCD and LCM related?",
    answer: "For any two positive integers a and b: a × b = gcd(a, b) × lcm(a, b). For 4 and 6: 4 × 6 = 24, and gcd(4,6) × lcm(4,6) = 2 × 12 = 24. Knowing one allows you to compute the other from the product. See the [GCD page](!/arithmetic/divisibility/gcd) for the ways to compute it.",
    sectionId: "9"
  },
  obj3: {
    question: "Why is 1 not considered prime?",
    answer: "A prime must have exactly two distinct factors: 1 and itself. The number 1 has only one factor (itself). Excluding 1 preserves the uniqueness of prime factorization — otherwise 12 could be written as 2² × 3 or 1 × 2² × 3 or 1² × 2² × 3, and so on without end.",
    sectionId: "7"
  },
  obj4: {
    question: "Does zero divide zero?",
    answer: "Yes, under the definition used here. The statement $0 \\mid 0$ asks for an integer $k$ with $0 = 0 \\cdot k$, and every $k$ works. That does not give $0 \\div 0$ a value: divisibility only claims that some $k$ exists, while division needs a single answer, and here no single one exists. Zero divides no other number, since $0 \\cdot k$ is always $0$. Some textbooks require a nonzero divisor and leave $0 \\mid 0$ out.",
    sectionId: "3"
  },
  obj5: {
    question: "Is prime factorization unique in every number system?",
    answer: "No. Among the numbers $1, 5, 9, 13, 17, \\ldots$, each one more than a multiple of $4$, the product of any two stays in the list, yet $441 = 9 \\cdot 49 = 21 \\cdot 21$, and none of $9$, $21$, $49$ splits further inside it. What breaks is the property the integer proof rests on: $21$ divides $9 \\cdot 49$ but divides neither $9$ nor $49$. Among the integers, a prime that divides a product always divides one of the factors.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Divisibility",
    "description": "Master divisibility: definition, notation, properties, factors and multiples, prime numbers, prime factorization, GCD, LCM. Foundation for number theory and modular arithmetic.",
    "url": "https://www.learnmathclass.com/arithmetic/divisibility",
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
      "name": "Divisibility"
    },
    "teaches": [
      "Definition and notation of divisibility",
      "Divisor, factor, and multiple terminology",
      "Basic divisibility properties",
      "Connection to remainders and modulo",
      "Factors, multiples, and prime numbers",
      "Prime factorization and uniqueness",
      "GCD and LCM computation",
      "Subtree navigation map"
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
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const prStyle = { primary: '#06357A', secondary: '#2563EB', result: '#FDE7C8', resultStroke: '#B45309', fill: '#FDE7C8', stroke: '#B45309', text: '#1E3A5F', textMuted: '#64748B', neutral: '#64748B', border: '#5A7299', negation: '#C0392B' };
  const pfTree360 = { kind: 'tree', n: 360, style: prStyle, info: { lines: [
    { kind: 'formula', text: '360 = 2³ · 3² · 5', role: 'primary' }, { kind: 'separator' },
    { kind: 'note', text: 'exponents 3, 2, 1' }, { kind: 'note', text: 'factors of 360:' }, { kind: 'note', text: '(3+1)(2+1)(1+1) = 24' }] } };
  const conceptIntroFigures = {
    shareTable: ciShareTable,
  };

  const demoUnits = {
    divisible: demoUnitFrame({
      svg: divisibilityTilesDiagrams.divisible,
      caption: '20 tiles in 4 groups of 5: divisible',
      text: 'Twenty tiles fill four complete rows of five with nothing left over, so 5 divides 20 and 20 = 5 &#183; 4 with k = 4: the definition a | b drawn as a full rectangle. A single leftover tile would break the rectangle and the divisibility with it. Change the number or the divisor and watch the rows fill or fail on the',
      href: '/arithmetic/visual-tools/divisibility-tiles',
      linkText: 'divisibility tiles visualizer',
    }),
    remainder: demoUnitFrame({
      svg: divisibilityTilesDiagrams.remainder,
      caption: '23 = 5 &#183; 4 + 3: four full rows and three left over',
      text: 'The four complete rows are the quotient q = 4 and the three tiles that could not start a fifth row are the remainder r = 3, with 0 &#8804; 3 &lt; 5 exactly as the division algorithm requires. The remainder is what stands between a number and the next multiple below it. Slide the number up by one tile at a time and watch the remainder cycle on the',
      href: '/arithmetic/visual-tools/divisibility-tiles',
      linkText: 'divisibility tiles visualizer',
    }),
    primes: demoUnitFrame({
      svg: eratosthenesSieveDiagrams.done,
      caption: 'The sieve finished: only the primes remain unmarked',
      text: 'Every multiple of 2, 3, 5 and 7 has been struck out in turn, and the numbers still standing are exactly those with no divisor other than 1 and themselves. A prime is what the sieve cannot remove. Run the crossing-out one prime at a time on the',
      href: '/arithmetic/visual-tools/eratosthenes-sieve',
      linkText: 'Sieve of Eratosthenes visualizer',
    }),
    gcd: demoUnitFrame({
      svg: euclideanVisualizerDiagrams.classic,
      caption: 'gcd(252, 105) = 21 by repeated division',
      text: 'Each row divides the previous divisor by the previous remainder: 252 = 105 &#183; 2 + 42, then 105 = 42 &#183; 2 + 21, then 42 = 21 &#183; 2 + 0. The last nonzero remainder, 21, is the greatest common divisor, found without factoring either number. Enter any pair and watch the remainders shrink to zero on the',
      href: '/arithmetic/visual-tools/euclidean-algorithm',
      linkText: 'Euclidean algorithm visualizer',
    }),
    tree360: demoUnitFrame({
      svg: renderPrimeFactorization(pfTree360),
      caption: 'Factoring 360 down to primes',
      text: 'The factor tree splits 360 until every branch ends in a prime: 360 = 2 &#183; 180 = 2 &#183; 2 &#183; 90, and so on, leaving the leaves 2, 2, 2, 3, 3, 5. Collected, that is 360 = 2&#179; &#183; 3&#178; &#183; 5. A factor of 360 picks 0 to 3 twos, 0 to 2 threes and 0 or 1 five, so the exponents give the count directly: (3 + 1)(2 + 1)(1 + 1) = 24 factors.',
    }),
  };

  // MistakeFix batch 7, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-bar-as-division', name: `Reading the bar as division`, errorAt: 0,
        what: `The vertical bar in $a \\mid b$ is read like a division sign or a fraction bar, so $3 \\mid 12$ is taken to mean $3$ divided by $12$. The two numbers swap roles, and true statements look false.`,
        wrong: [`$3 \\mid 12$ means $3 \\div 12 = 0.25$, which is not a whole number, so $3 \\mid 12$ is false.`],
        right: [`$3 \\mid 12$ claims $12 = 3 \\cdot k$ for some integer $k$. With $k = 4$ the claim holds, so $3 \\mid 12$ is true. The reversed statement $12 \\mid 3$ would need $3 = 12 \\cdot k$, and no integer $k$ works, so it is false.`],
        why: `In $\\frac{3}{12}$, $3 / 12$ and $3 \\div 12$ the first number is the one being divided; in $3 \\mid 12$ the first number does the dividing. The upright bar also looks like the slash of a fraction.`,
        check: `For $b \\neq 0$, $a \\mid b$ can only hold when $|a| \\leq |b|$. So $12 \\mid 3$ is false at a glance, and $3 \\mid 12$ is settled by $12 \\div 3 = 4$.` },
      { id: 'testing-3-by-the-last-digit', name: `Testing 3 by the last digit`, errorAt: 0,
        what: `The last-digit tests for $2$, $5$ and $10$ are carried over to $3$, and a number is judged by whether its last digit is a multiple of $3$.`,
        wrong: [`$13$ ends in $3$, so $3 \\mid 13$; $27$ ends in $7$, so $3 \\nmid 27$.`],
        right: [`The digit sum decides. $1 + 3 = 4$ is not a multiple of $3$, so $3 \\nmid 13$, and indeed $13 = 3 \\cdot 4 + 1$. $2 + 7 = 9$ is a multiple of $3$, so $3 \\mid 27$, and indeed $27 = 3 \\cdot 9$.`],
        why: `The last-digit rules are learned first and are the simplest, so the same kind of rule is expected for every divisor. They work only for divisors of $10$: every number is a multiple of $10$ plus its last digit, and $3$ does not divide $10$.`,
        check: `Divide once. $13 \\div 3$ is $4$ with remainder $1$, while $27 \\div 3 = 9$ exactly.` },
      { id: 'mixing-up-factors-and-multiples', name: `Mixing up factors and multiples`, errorAt: 0,
        what: `The two words for the two sides of $a \\mid b$ are swapped, so a number larger than $b$ is listed among the factors of $b$, or a smaller one among its multiples.`,
        wrong: [`$24 \\cdot 2 = 48$, so $48$ is listed as a factor of $24$.`],
        right: [`$48 = 24 \\cdot 2$ means $24 \\mid 48$, so $24$ is the factor and $48$ is the multiple. The factors of $24$ are $1, 2, 3, 4, 6, 8, 12, 24$, and $48$ is not among them.`],
        why: `Both words describe the same relationship and come from the same multiplication fact; which side each word belongs to has to be remembered.`,
        check: `Compare sizes. A factor of a positive integer $n$ is at most $n$, and a positive multiple of $n$ is at least $n$.` },
      { id: 'taking-odd-numbers-for-primes', name: `Taking odd numbers for primes`, errorAt: 0,
        what: `Because every even number other than $2$ is composite, odd numbers are assumed to be prime, especially when they do not end in $5$.`,
        wrong: [`$9$, $15$ and $91$ are odd, so they are prime.`],
        right: [`$9 = 3 \\cdot 3$, $15 = 3 \\cdot 5$ and $91 = 7 \\cdot 13$ are all composite. The odd primes below $20$ are $3, 5, 7, 11, 13, 17, 19$, and the odd numbers $9$ and $15$ fall between them.`],
        why: `Being odd removes the factor $2$, the test everyone does first, and the remaining tests are skipped.`,
        check: `Test the primes up to the square root. For $91$, $\\sqrt{91} \\approx 9.5$, so the primes to test are $3$, $5$ and $7$, and $91 = 7 \\cdot 13$ shows it is composite.` },
      { id: 'multiplying-the-exponents', name: `Multiplying the exponents`, errorAt: 0,
        what: `In the factor-count formula the added $1$s are dropped, and the exponents of the prime factorization are multiplied as they stand.`,
        wrong: [`$84 = 2^2 \\cdot 3 \\cdot 7$ has exponents $2, 1, 1$, so it has $2 \\cdot 1 \\cdot 1 = 2$ factors.`],
        right: [`An exponent $a_i$ allows $a_i + 1$ choices, from $0$ to $a_i$ copies of its prime. So $84$ has $(2 + 1)(1 + 1)(1 + 1) = 12$ factors: $1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84$.`],
        why: `The exponent counts the copies of a prime that are present, and the choice of taking none of them, which gives the factors without that prime, is easy to overlook.`,
        check: `Try a prime power. The factors of $8 = 2^3$ are $1, 2, 4, 8$, four of them, which is $3 + 1$ and not $3$. For $360 = 2^3 \\cdot 3^2 \\cdot 5$, multiplying the exponents gives $6$, while the true count is $24$.` },
      { id: 'multiplying-to-get-the-lcm', name: `Multiplying to get the LCM`, errorAt: 0,
        what: `The product of two numbers is taken as their least common multiple.`,
        wrong: [`$\\text{lcm}(4, 6) = 4 \\cdot 6 = 24$.`],
        right: [`The multiples of $4$ are $4, 8, 12, \\ldots$ and the multiples of $6$ are $6, 12, \\ldots$, and the first one they share is $12$. The identity gives the same: $\\text{lcm}(4, 6) = \\frac{4 \\cdot 6}{\\gcd(4, 6)} = \\frac{24}{2} = 12$.`],
        why: `The product is always a common multiple, and for pairs with GCD $1$, such as $4$ and $9$, it is the LCM, $36$. The shortcut works often enough to seem like a rule.`,
        check: `Divide the product by the GCD and test the result. Here $24 \\div 2 = 12$, and $12 \\div 4 = 3$ and $12 \\div 6 = 2$ are both whole, so $12$ is a common multiple smaller than $24$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Rule', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'example', label: 'Example', kind: 'example' },
    ],
    rows: [
      { name: 'Divisibility', formula: '$a \\mid b$ means $b = a \\cdot k$ for some integer $k$', example: '$3 \\mid 12$, since $12 = 3 \\cdot 4$',
        sub: 'A yes-or-no statement, not a division that produces a number, as [what divisibility is](!#1) explains.' },
      { name: 'Itself, one and zero', formula: '$a \\mid a, \\quad 1 \\mid a, \\quad a \\mid 0$', example: '$a = a \\cdot 1, \\; a = 1 \\cdot a, \\; 0 = a \\cdot 0$',
        sub: 'Every nonzero integer divides itself and $0$, and $1$ divides everything; $0$ divides only $0$, as [the basic properties](!#3) note.' },
      { name: 'Transitive', formula: 'if $a \\mid b$ and $b \\mid c$, then $a \\mid c$', example: '$3 \\mid 12$ and $12 \\mid 60$, so $3 \\mid 60$',
        sub: 'A divisor of a divisor divides the number too, one of [the basic properties](!#3).' },
      { name: 'Sums and differences', formula: 'if $a \\mid b$ and $a \\mid c$, then $a \\mid (b + c)$ and $a \\mid (b - c)$', example: '$4 \\mid 20$ and $4 \\mid 12$, so $4 \\mid 32$ and $4 \\mid 8$',
        sub: 'A common divisor of two numbers also divides their sum and their difference, from [the basic properties](!#3).' },
      { name: 'Multiples', formula: 'if $a \\mid b$, then $a \\mid (b \\cdot k)$ for any integer $k$', example: '$3 \\mid 12$, so $3 \\mid 36$ and $3 \\mid 60$',
        sub: 'A divisor of a number divides all of its multiples, the last of [the basic properties](!#3).' },
      { name: 'Division with remainder', formula: '$a = n \\cdot q + r, \\qquad 0 \\leq r < n$', example: '$30 = 7 \\cdot 4 + 2$',
        sub: 'The quotient $q$ and the remainder $r$ for any integers $a$ and $n > 0$; [divisibility and remainders](!#4) reads $n \\mid a$ as the case $r = 0$.' },
      { name: 'Remainder test', formula: '$n \\mid a$ exactly when $a \\bmod n = 0$', example: '$30 \\bmod 7 = 2$, so $7 \\nmid 30$',
        sub: 'The computational form of the same statement: divisibility poses the question and modulo computes the answer, as [divisibility and remainders](!#4) puts it.' },
      { name: 'Number of factors', formula: '$n = p_1^{a_1} \\cdot p_2^{a_2} \\cdots$ has $(a_1 + 1)(a_2 + 1) \\cdots$ factors', example: '$84 = 2^2 \\cdot 3 \\cdot 7$: $(2 + 1)(1 + 1)(1 + 1) = 12$',
        sub: 'Read straight from the exponents of [the prime factorization](!#8), with $1$ added to each exponent.' },
      { name: 'GCD and LCM', formula: '$a \\cdot b = \\gcd(a, b) \\cdot \\text{lcm}(a, b)$', example: '$4 \\cdot 6 = 2 \\cdot 12 = 24$',
        sub: 'The identity that links the two quantities in [GCD and LCM](!#9).' },
      { name: 'LCM from the GCD', formula: '$\\displaystyle \\text{lcm}(a, b) = \\frac{a \\cdot b}{\\gcd(a, b)}$', example: '$\\displaystyle \\text{lcm}(4, 6) = \\frac{24}{2} = 12$',
        sub: 'The same identity read the other way: the product is a common multiple, and dividing by the GCD brings it down to the least one ([GCD and LCM](!#9)).' },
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
    obj3Table,
    summaryTable,
    faqQuestions,
    schemas,
    obj1SvgExact,
obj1SvgFails,
obj3SvgScale,
obj4SvgRemainder,
fsMainObj6,
    seoData: {
      title: "Divisibility: Factors, Primes, GCD & LCM | Learn Math Class",
      description: "Master divisibility: definition, notation, properties, factors and multiples, prime numbers, prime factorization, GCD, LCM. Foundation for number theory and modular arithmetic.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/divisibility",
      name: "Divisibility"
    },
  }
}
   }



const THEOREM_COMPONENTS = { MatrixSteps, ModClock, NumberLine }

export default function DivisibilityPage({ pageTheorems, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj2Table, 
  obj3Table, summaryTable, obj1SvgExact, obj1SvgFails, obj3SvgScale, 
  obj4SvgRemainder, faqQuestions, schemas,fsMainObj6, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six sharing problems, all with whole cookies: which ones split evenly, with nothing left over?`,
        content: [
          `$12$ cookies among $3$ children; $12$ among $5$; $20$ among $4$; $30$ among $7$; $3$ among $12$; and $0$ cookies among $6$ children.`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Handing them out settles it: 12 among 3, 20 among 4 and 0 among 6 come out even; the other three do not.`,
        content: [
          ciTable('shareTable'),
        ],
      },
      {
        id: 'fault',
        lead: `Every failure leaves cookies over that could only be shared by breaking them.`,
        content: [
          `The expression $3 \\mid 12$ is true because $12 = 3 \\cdot 4$. The expression $5 \\mid 12$ is false because no integer $k$ satisfies $12 = 5 \\cdot k$ — the closest are $5 \\cdot 2 = 10$ and $5 \\cdot 3 = 15$, neither of which equals $12$.`,
          `The expression $4 \\mid 20$ is true because $20 = 4 \\cdot 5$. The expression $7 \\mid 30$ is false because $30 = 7 \\cdot 4 + 2$ — a remainder of $2$ survives.`,
        ],
      },
      {
        id: 'rule',
        lead: `A split is even exactly when the number of cookies is the number of children times a whole number.`,
        content: [
          <div key={'obj1-svg-exact'}
          style={{ maxWidth: '800px', margin: '20px auto' }}
               dangerouslySetInnerHTML={{ __html: obj1SvgExact }} />,
          <div key={'obj1-svg-fails'} style={tableWrapStyle}
               dangerouslySetInnerHTML={{ __html: obj1SvgFails }} />,
          <div key={'unit-divisible'} dangerouslySetInnerHTML={{ __html: demoUnits.divisible }} />,
          `Divisibility is a statement about rectangles: b tiles can be arranged in rows of exactly a.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An integer $a$ divides an integer $b$, written $a \\mid b$, when $b = a \\cdot k$ for some integer $k$; then $b$ is a [multiple](!/arithmetic/definitions#multiple) of $a$.`,
        formula: [
          `An integer $a$ divides an integer $b$ when $b$ equals $a$ multiplied by some integer $k$, with no remainder:`,
          `@academic[formula_callout:What is Divisibility?
$$a \\mid b \\quad \\text{means} \\quad b = a \\cdot k \\;\\text{ for some integer } k$$]@`,
        ],
        footer: `So $3 \\mid 12$, $4 \\mid 20$ and $6 \\mid 0$ are true; $5 \\mid 12$, $7 \\mid 30$ and $12 \\mid 3$ are false.`,
      },
      {
        id: 'kind',
        lead: `Divisibility is a yes-or-no relation between two integers — not a number, and not an operation.`,
        content: [
          `Divisibility is a yes-or-no question. Either $a$ fits into $b$ a whole number of times, or it does not. There is no "almost divides" or "partially divides."`,
        ],
      },
      {
        id: 'caveat',
        lead: `The order matters: 3 ∣ 12 is true but 12 ∣ 3 is false — and the bar is not a fraction bar.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Reading the bar as division
Reading $3 \\mid 12$ as $3 \\div 12 = 0.25$ makes a true statement look false. The divisor comes first: $3 \\mid 12$ asks whether $12 \\div 3$ is a whole number, and it is, while $12 \\mid 3$ is false.
[Read more](!#pitfall-reading-the-bar-as-division)]@`,
          `What is left over when the split fails, and how it decides divisibility, is the subject of [divisibility and remainders](!/arithmetic/divisibility#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, basic properties, divisibility and remainders, divisibility rules, factors and multiples, prime numbers, prime factorization, and the GCD and LCM.`,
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
        id:'2',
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
            current={'/arithmetic/divisibility'}
          />,
          <DiagramFrame
            key={'feature-matrix-divisibility-divisibility-notation-matrix'}
            id="divisibility-divisibility-notation-matrix"
            title="Divisibility Notation"
            source="/arithmetic/divisibility"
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
    //       <div key={'obj3-table'} style={tableWrapStyle}
    //            dangerouslySetInnerHTML={{ __html: obj3Table }} />,
    //     ]
    // },
    // {
    //     id:'4',
    //     title:sectionsContent.obj4.title,
    //     link:sectionsContent.obj4.link,
    //     content:[
    //       sectionsContent.obj4.content,
    //     ]
    // },

    {
    id:'3',
    title:sectionsContent.obj3.title,
    link:sectionsContent.obj3.link,
    content:[
      sectionsContent.obj3.content,
      <DiagramFrame
        key={'feature-matrix-divisibility-basic-properties-matrix'}
        id="divisibility-basic-properties-matrix"
        title="Basic Properties"
        source="/arithmetic/divisibility"
        related={false}
      >
        <FeatureMatrix data={fm_obj3Table} />
      </DiagramFrame>,
      <div key={'obj3-svg-scale'} style={tableWrapStyle}
           dangerouslySetInnerHTML={{ __html: obj3SvgScale }} />,
    ]
},


{
    id:'4',
    title:sectionsContent.obj4.title,
    link:sectionsContent.obj4.link,
    content:[
      sectionsContent.obj4.content,
      <Theorem key={'thm-integer-division-with-remainder'} id="integer-division-with-remainder" data={pageTheorems} components={THEOREM_COMPONENTS} />,
      sectionsContent.obj4.contentAfterRule1,
      <Theorem key={'thm-remainder-zero-iff-divides'} id="remainder-zero-iff-divides" data={pageTheorems} components={THEOREM_COMPONENTS} />,
      sectionsContent.obj4.contentAfterRule1AfterRule2,
      <div key={'obj4-svg-remainder'} style={tableWrapStyle}
           dangerouslySetInnerHTML={{ __html: obj4SvgRemainder }} />,
              <div key={'unit-remainder'} dangerouslySetInnerHTML={{ __html: demoUnits.remainder }} />,
          `Modulo arithmetic, treated on its own page, is the study of this leftover on its own.`,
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
    // {
    //     id:'6',
    //     title:sectionsContent.obj6.title,
    //     link:sectionsContent.obj6.link,
    //     content:[
    //       sectionsContent.obj6.content,
    //     ]
    // },


    {
    id:'6',
    title:sectionsContent.obj6.title,
    link:sectionsContent.obj6.link,
    content:[
      sectionsContent.obj6.content,
      <div key={'obj6-svg'} style={{ maxWidth: '800px', margin: '20px auto' }}
           dangerouslySetInnerHTML={{ __html: fsMainObj6 }} />,
      sectionsContent.obj6.afterFigure,
      `@academic[punchline:A number has finitely many factors, paired around its square root, but infinitely many multiples.]@`,
    ]
},
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-prime-or-product-of-primes'} id="prime-or-product-of-primes" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <Theorem key={'thm-infinitely-many-primes'} id="infinitely-many-primes" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3AfterRule4,
                  <div key={'unit-primes'} dangerouslySetInnerHTML={{ __html: demoUnits.primes }} />,
          `Primes are the atoms the next section builds every other integer from.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-fundamental-theorem-of-arithmetic'} id="fundamental-theorem-of-arithmetic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5,
          <Theorem key={'thm-prime-divides-product'} id="prime-divides-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5AfterRule6,
                  <div key={'unit-tree360'} dangerouslySetInnerHTML={{ __html: demoUnits.tree360 }} />,
          `Splitting 360 as 10 · 36 first gives a different tree but the same six prime leaves.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-gcd-times-lcm'} id="gcd-times-lcm" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule7,
                  <div key={'unit-gcd'} dangerouslySetInnerHTML={{ __html: demoUnits.gcd }} />,
          `The GCD and LCM pages develop each method in full, including the one this picture runs.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'concept-map-divisibility-related-concepts'}
            id="divisibility-related-concepts"
            title="Related Concepts"
            source="/arithmetic/divisibility"
            related={false}
          >
            <ConceptMap data={cm_divisibilityRelated} variant="hub" />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-divisibility-summary-map-divisibility-subtree-matrix'}
            id="divisibility-summary-map-divisibility-subtree-matrix"
            title="Summary: A Map of the Divisibility Subtree"
            source="/arithmetic/divisibility"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
            id="divisibility-formula-summary"
            title="Divisibility formulas"
            source="/arithmetic/divisibility"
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
            id="divisibility-pitfalls"
            title="Common pitfalls with divisibility"
            source="/arithmetic/divisibility"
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
        title:`Divisibility FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Divisibility</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
     showSecondaryNav={true}
         secondaryNavMode="children"  // or "siblings"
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