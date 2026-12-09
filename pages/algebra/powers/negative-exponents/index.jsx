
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
import { tableHeaders } from '@/app/styles/theme'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import powersRootsLogsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-powers-roots-logarithms'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Negative and zero exponents, and why a⁻ⁿ = 1/aⁿ and a⁰ = 1. The page extends the pattern of powers below zero, defines negative exponents and their notation, handles double negatives and reciprocals, checks that the laws still hold, and works through simplifying examples.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" font-family="Georgia,serif" font-size="12" fill="#042C53" text-anchor="middle" font-style="italic">2&#8315;&#179; = 1/2&#179;</text><text x="40" y="46" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">= 1/8</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">flip to the denominator</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Verifying the Laws Still Hold"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Law","features":[{"id":"c1","name":"Expression","type":"text"},{"id":"c2","name":"Step-by-step","type":"text"},{"id":"c3","name":"Result (rule gives)","type":"text"}],"items":[{"id":"r1","name":"Product (both negative)","values":{"c1":"a⁻² · a⁻³","c2":"(1 ⁄ a²) · (1 ⁄ a³) = 1 ⁄ a⁵","c3":"a⁻⁵ ✓"}},{"id":"r2","name":"Product (mixed signs)","values":{"c1":"a³ · a⁻⁵","c2":"a³ · (1 ⁄ a⁵) = a³ ⁄ a⁵ = 1 ⁄ a²","c3":"a⁻² ✓"}},{"id":"r3","name":"Power of a power","values":{"c1":"(a⁻²)³","c2":"(1 ⁄ a²)³ = 1 ⁄ a⁶","c3":"a⁻⁶ ✓"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("Motivation: Extending the Pattern"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Case","features":[{"id":"c1","name":"Left side simplifies to","type":"text"},{"id":"c2","name":"Quotient rule gives","type":"text"},{"id":"c3","name":"Forces","type":"text"}],"items":[{"id":"r1","name":"m = n (aⁿ/aⁿ)","values":{"c1":"1","c2":"a$^{n - n}$ = a⁰","c3":"a⁰ = 1"}},{"id":"r2","name":"m < n (example a²/a⁵)","values":{"c1":"1 ⁄ a³","c2":"a$^{2 - 5}$ = a⁻³","c3":"a⁻³ = 1 ⁄ a³"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Rewrite a negative exponent", href: "/algebra/methods#negative-exponents", desc: "A negative exponent anywhere: $x^{-3}$, $\\frac{1}{2^{-4}}$, $\\left(\\frac{2}{3}\\right)^{-2}$.", level: "atomic" },
      { skill: "Divide powers with the same base", href: "/algebra/methods#quotient-of-powers", desc: "A power of a base divided by another power of the same base: $\\frac{x^7}{x^2}$, $\\frac{5^3}{5^5}$.", level: "atomic" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/powers/negative-exponents')
const keyWords = [
  "negative exponents",
  "negative exponent rule",
  "a^-n = 1/a^n",
  "zero exponent",
  "a^0 = 1",
  "reciprocal exponent",
  "negative power",
  "simplify negative exponents",
  "exponent rules negative",
  "what is a negative exponent",
  "negative exponent examples",
  "how to solve negative exponents",
  "exponent quotient rule",
  "multiplicative inverse exponent",
  "laws of exponents negative"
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

  // obj1 — aggregation: two extension cases forcing the definitions of a^0 and a^(-n)
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Case</th>
      <th style="${tableHeaders.aggregation}">Left side simplifies to</th>
      <th style="${tableHeaders.aggregation}">Quotient rule gives</th>
      <th style="${tableHeaders.aggregation}">Forces</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">m = n &nbsp;(a<sup>n</sup>/a<sup>n</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>n − n</sup> = a<sup>0</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>0</sup> = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">m &lt; n &nbsp;(example a<sup>2</sup>/a<sup>5</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ a<sup>3</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>2 − 5</sup> = a<sup>−3</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>−3</sup> = 1 ⁄ a<sup>3</sup></td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: three law verifications with negative exponents
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Law</th>
      <th style="${tableHeaders.aggregation}">Expression</th>
      <th style="${tableHeaders.aggregation}">Step-by-step</th>
      <th style="${tableHeaders.aggregation}">Result &nbsp;(rule gives)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product &nbsp;(both negative)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−2</sup> · a<sup>−3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1 ⁄ a<sup>2</sup>) · (1 ⁄ a<sup>3</sup>) = 1 ⁄ a<sup>5</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−5</sup> &nbsp;✓</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product &nbsp;(mixed signs)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>3</sup> · a<sup>−5</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>3</sup> · (1 ⁄ a<sup>5</sup>) = a<sup>3</sup> ⁄ a<sup>5</sup> = 1 ⁄ a<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−2</sup> &nbsp;✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Power of a power</td>
      <td style="padding: 12px 15px; color: #34495e;">(a<sup>−2</sup>)<sup>3</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">(1 ⁄ a<sup>2</sup>)<sup>3</sup> = 1 ⁄ a<sup>6</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>−6</sup> &nbsp;✓</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — summary: capstone collecting every rule in the negative-exponent family
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Pattern</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>0</sup> = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7<sup>0</sup> = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires a ≠ 0; &nbsp;see <a href="/algebra/powers/zero-powers" style="${linkStyle}">zero powers</a> for 0<sup>0</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative exponent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−n</sup> = 1 ⁄ a<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>−3</sup> = 1 ⁄ 8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplicative inverse &nbsp;(n = 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>−1</sup> = 1 ⁄ a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5<sup>−1</sup> = 1 ⁄ 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard notation for the reciprocal of a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative exponent on a fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a ⁄ b)<sup>−n</sup> = (b ⁄ a)<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2 ⁄ 5)<sup>−3</sup> = 125 ⁄ 8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flip the fraction first, then apply the positive exponent</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative exponent in denominator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ a<sup>−n</sup> = a<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ x<sup>−2</sup> = x<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">moves the term across the bar to the numerator</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Cross-bar &nbsp;(both signs flip)</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>−m</sup> ⁄ b<sup>−n</sup> = b<sup>n</sup> ⁄ a<sup>m</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>−2</sup> ⁄ b<sup>−3</sup> = b<sup>3</sup> ⁄ a<sup>2</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">each negative exponent crosses the bar and becomes positive</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 3, "Definition of Negative Exponents") —
    // template B, definition first. Running instance: 2^-3 = 1/8. Section 1
    // (the motivating pattern) is left as is. Old obj3 text is kept in
    // sectionsContent.obj3, unused; its formula box, pitfall and fact asides,
    // five passages and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciPowersTable = ciTableOpen(['power of 2', 'by the definition', 'value']) +
      ciRow(['2⁻¹', '1 / 2¹', '0.5']) +
      ciRow(['2⁻²', '1 / 2²', '0.25'], { shade: true }) +
      ciRow(['2⁻³', '1 / 2³', '0.125'], { color: '#2563EB', cols: [2] }) +
      ciRow(['2⁻⁴', '1 / 2⁴', '0.0625'], { shade: true, last: true }) +
      '</tbody></table>'
    const ciLawsTable = ciTableOpen(['product', 'by the definition', 'by adding exponents', 'agree?']) +
      ciRow(['2³ · 2⁻³', '8 · 1/8 = 1', '2⁰ = 1', 'yes']) +
      ciRow(['2⁵ · 2⁻³', '32 · 1/8 = 4', '2² = 4', 'yes'], { shade: true }) +
      ciRow(['2⁻² · 2⁻³', '1/4 · 1/8 = 1/32', '2⁻⁵ = 1/32', 'yes'], { last: true }) +
      '</tbody></table>'

    const sectionsContent={
obj0: {
  title: `Key Terms`,
  content: `
## Concepts on This Page
 
- [Negative Exponent](!/algebra/definitions#negative_exponent) — $a^{-n} = 1/a^n$ for $a \\neq 0$
- [Zero Exponent](!/algebra/definitions#zero_exponent) — $a^0 = 1$, the boundary between positive and negative exponents
- [Quotient Rule (Exponents)](!/algebra/definitions#quotient_rule_(exponents)) — forces the definition when $m < n$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
 

    obj1: {
  title: `Motivation: Extending the Pattern`,
  content: `The quotient rule for [natural exponents](!/algebra/powers/natural-exponents) states that $\\frac{a^m}{a^n} = a^{m-n}$ when $m > n$. But the left side of that equation makes sense even when $m = n$ or $m < n$ — the fraction $\\frac{a^3}{a^3}$ and the fraction $\\frac{a^2}{a^5}$ are both perfectly well-defined as long as $a \\neq 0$.

When $m = n$, the left side gives $\\frac{a^n}{a^n} = 1$, while the right side gives $a^{n-n} = a^0$. If the rule is to hold, then $a^0$ must equal $1$.

When $m < n$, the left side produces a fraction. The expression $\\frac{a^2}{a^5} = \\frac{1}{a^3}$ by cancellation, while the right side gives $a^{2-5} = a^{-3}$. If the rule is to hold, then $a^{-3}$ must equal $\\frac{1}{a^3}$.

Neither definition is a choice. Both are forced by the requirement that the quotient rule — already established for natural exponents — continues to work when the exponent crosses zero into negative territory.`,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `The Zero Exponent`,
  content: `For any nonzero $a$:`,
  contentAfterRule1: `
The quotient rule provides one proof: $a^0 = a^{n-n} = \\frac{a^n}{a^n} = 1$. But the same conclusion emerges from a purely numerical pattern. The powers of $3$ descend by a factor of $3$ at each step: $3^3 = 27$, $3^2 = 9$, $3^1 = 3$. Continuing the pattern — dividing by $3$ each time — gives $3^0 = 1$. The same sequence works for any nonzero base: $5^0 = 1$, $(-7)^0 = 1$, $(0.01)^0 = 1$.

The restriction $a \\neq 0$ is essential. The expression $0^0$ sits at the intersection of two conflicting patterns. Following $a^0 = 1$ suggests $0^0 = 1$. Following $0^n = 0$ suggests $0^0 = 0$. Since both patterns have equal claim and produce different answers, $0^0$ is left undefined — or, in certain contexts, assigned a value by convention depending on the application, most commonly $1$ in combinatorics and series.

@academic[pitfall,aside:true,width:35%:Reading a zero exponent as zero
Reading $7^0$ as $7 \\cdot 0$ gives $7^0 = 0$. One step down the pattern from $7^1 = 7$ is $7 \\div 7$, so $7^0 = 1$.
[Read more](!#pitfall-reading-a-zero-exponent-as-zero)]@

Outside the single case $0^0$, the zero exponent gives the same value for every base, whether positive, negative or fractional. That value does not grow or shrink with the base, which sets the zero exponent apart from every other power: $a^1$, $a^2$ and $a^{-1}$ all change when $a$ changes, while $a^0$ stays fixed.`,
  before: ``,
  after: ``,
  link: '',
},

obj3: {
  title: `Definition of Negative Exponents`,
  content: `For any nonzero $a$ and any natural number $n$:

@academic[formula_callout:Definition of Negative Exponents
$$a^{-n} = \\frac{1}{a^n}$$]@

A negative exponent produces the reciprocal of the corresponding positive power. The expression $2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$. The expression $5^{-1} = \\frac{1}{5}$. The expression $10^{-4} = \\frac{1}{10000} = 0.0001$.

@academic[pitfall,aside:true,width:35%:Making the result negative
Reading the minus in $2^{-3}$ as a sign gives $-8$ or $-\\frac{1}{8}$. The minus asks only for a reciprocal: $2^{-3} = \\frac{1}{8}$, a positive number.
[Read more](!#pitfall-making-the-result-negative)]@

This definition is not arbitrary — it is the only one compatible with the product rule. The product $a^3 \\cdot a^{-3}$ must equal $a^{3+(-3)} = a^0 = 1$. For that to hold, $a^{-3}$ must be the value that multiplies with $a^3$ to give $1$ — which is $\\frac{1}{a^3}$.


Negative powers of $10$ are the place values of decimals: $0.375 = 3 \\cdot 10^{-1} + 7 \\cdot 10^{-2} + 5 \\cdot 10^{-3}$. Computers store numbers the same way in base $2$, whose places are $2^{-1} = 0.5$, $2^{-2} = 0.25$, $2^{-3} = 0.125$ and so on, each half of the one before. The number $0.375$ fits this system exactly, as $2^{-2} + 2^{-3}$.

When the base is itself a fraction, the reciprocal interpretation applies in full. The expression $\\left(\\frac{1}{3}\\right)^{-2}$ means the reciprocal of $\\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$, which is $9$. Equivalently, $\\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9$. A negative exponent on a fraction flips it before raising to the positive power.`,
  before: ``,
  after: ``,
  link: '',
},
  notation: {
    title: `Negative Exponent Notation`,
    lead: `What the minus in the exponent does and does not touch, the one place the $-1$ superscript is real arithmetic, and where these exponents live outside algebra.`,
    inherited: `The base symbol $a^n$, its binding and its towers — [natural exponents](!/algebra/powers/natural-exponents#notation).`,
    entries: [
      {
        id: 'minus-in-exponent',
        tex: `$a^{-n}$`,
        read: `a to the minus n`,
        means: `The minus is an instruction — flip to the reciprocal — not a sign. The mechanics are in the **Definition** above; the mark itself promises $\\frac{1}{a^n}$ and nothing about being negative.`,
        cases: `On a fraction it inverts before raising; across a fraction bar it changes sign — both worked through in **Double Negatives and Reciprocals** below.`,
        alsoWritten: `$\\frac{1}{a^n}$ — same object; the exponent form wins inside products, where the [laws of exponents](!/algebra/powers/exponent-rules) can act on it.`,
        confusedWith: `A negative result. $2^{-3} = \\frac{1}{8}$, not $-8$ — for a positive base the output is always positive; the exponent's sign never reaches the answer's sign.`,
      },
      {
        id: 'reciprocal-superscript',
        tex: `$a^{-1}$`,
        read: `a inverse; a to the minus one`,
        means: `The multiplicative inverse $\\frac{1}{a}$ — and the **only** habitat where the $-1$ superscript is genuine arithmetic, an actual exponent obeying the laws.`,
        cases: `Everywhere else the same mark is a label, not a power: $f^{-1}$ names the [inverse function](!/functions/inverse), $\\sin^{-1}$ the [arcsine](!/trigonometry/inverse-functions), $A^{-1}$ the [matrix inverse](!/linear-algebra/matrix/inverse). None of those mean “one over”.`,
        alsoWritten: `$1/a$, and $a^{-1}$ interchangeably — on numbers the two readings agree, which is exactly what fails for functions and matrices.`,
        confusedWith: `Reading $f^{-1}(x)$ as $\\frac{1}{f(x)}$ by analogy with this entry. The analogy is the trap — the number habit does not transfer.`,
      },
      {
        id: 'in-the-wild',
        tex: `$10^{-n}$ · $\\mathrm{m\\,s^{-2}}$`,
        read: `Ten to the minus n; metres per second squared`,
        means: `The two conventions that carry negative exponents outside algebra: powers of ten for small magnitudes — $10^{-4} = 0.0001$, as in the **Definition** above — and unit notation, where $\\mathrm{s^{-2}}$ replaces “per second squared”.`,
        cases: `Scientific notation writes every small number as $a \\times 10^{-n}$ with $1 \\leq a < 10$. SI unit style prefers negative exponents over slashes — $\\mathrm{m\\,s^{-1}}$, not $\\mathrm{m/s}$ — because slashes stack ambiguously.`,
        alsoWritten: `@[2.5e-4]@ — calculator and programming E-notation for $2.5 \\times 10^{-4}$.`,
        confusedWith: `The count of zeros. $10^{-4}$ has three zeros after the decimal point, not four — the exponent counts decimal **places**, and the leading digit occupies one.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/powers`,
    parentLabel: `Powers`,
  },

obj4: {
  title: `Double Negatives and Reciprocals`,
  content: `The reciprocal interpretation extends cleanly to fractions and nested negatives.

A negative exponent on a fraction inverts it:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The expression $\\left(\\frac{2}{5}\\right)^{-3} = \\left(\\frac{5}{2}\\right)^3 = \\frac{125}{8}$. The negative exponent flips the fraction, and the positive exponent that remains is applied normally.

The case $n = 1$ gives the simplest form of the reciprocal: $a^{-1} = \\frac{1}{a}$. This notation appears throughout algebra and beyond — $a^{-1}$ is the standard way to write the multiplicative inverse of $a$.

`,
  contentAfterRule2: `

Similarly, $\\frac{a^{-2}}{b^{-3}} = \\frac{b^3}{a^2}$ — each negative exponent crosses the fraction bar and becomes positive.

@academic[pitfall,aside:true,width:35%:Dropping the minus without moving the factor
Clearing $\\frac{a^{-2}}{b^{-3}}$ by deleting the minus signs gives $\\frac{a^2}{b^3}$. Each factor crosses the bar as its sign flips: $\\frac{a^{-2}}{b^{-3}} = \\frac{b^3}{a^2}$.
[Read more](!#pitfall-dropping-the-minus-without-moving-the-factor)]@

Moving a factor across the bar is allowed because it is the same as taking a reciprocal: dividing by $b^{-3}$ is multiplying by $b^3$, and multiplying by $a^{-2}$ is dividing by $a^2$. Each factor with a negative exponent is moved on its own, while factors with positive exponents stay where they are.`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `Verifying the Laws Still Hold`,
  content: `The definition $a^{-n} = \\frac{1}{a^n}$ was chosen to preserve the laws of exponents. Verification confirms that each rule carries through without exception.

The product rule: $a^{-2} \\cdot a^{-3}$ should equal $a^{-2+(-3)} = a^{-5}$. Computing directly: $\\frac{1}{a^2} \\cdot \\frac{1}{a^3} = \\frac{1}{a^5} = a^{-5}$. The rule holds.

Mixed signs: $a^3 \\cdot a^{-5}$ should equal $a^{3+(-5)} = a^{-2}$. Computing directly: $a^3 \\cdot \\frac{1}{a^5} = \\frac{a^3}{a^5} = \\frac{1}{a^2} = a^{-2}$. The rule holds.

Power of a power: $(a^{-2})^3$ should equal $a^{(-2)(3)} = a^{-6}$. Computing directly: $(a^{-2})^3 = a^{-2} \\cdot a^{-2} \\cdot a^{-2} = \\frac{1}{a^2} \\cdot \\frac{1}{a^2} \\cdot \\frac{1}{a^2} = \\frac{1}{a^6} = a^{-6}$. The rule holds.

This is the central point. Negative exponents were not defined by intuition or analogy — they were defined as the unique values that make the algebraic machinery work.

`,
  before: ``,
  after: ``,
  link: '',
},

obj6: {
  title: `Worked Examples`,
  content: `Simplify $4^{-2}$. Applying the definition: $4^{-2} = \\frac{1}{4^2} = \\frac{1}{16}$.

Simplify $\\frac{x^3}{x^7}$. The quotient rule gives $x^{3-7} = x^{-4} = \\frac{1}{x^4}$. Both forms — $x^{-4}$ and $\\frac{1}{x^4}$ — are correct; context determines which is preferred.

Simplify $(2a^{-3})^2$. Distribute the exponent: $2^2 \\cdot (a^{-3})^2 = 4a^{-6} = \\frac{4}{a^6}$.

Simplify $\\frac{a^{-2}b^3}{a^4b^{-1}}$. Handle each variable separately. For $a$: $a^{-2-4} = a^{-6}$. For $b$: $b^{3-(-1)} = b^{3+1} = b^4$. The result is $a^{-6}b^4 = \\frac{b^4}{a^6}$.

Simplify $\\left(\\frac{x^{-1}}{y^2}\\right)^{-3}$. The negative exponent flips the fraction: $\\left(\\frac{y^2}{x^{-1}}\\right)^3 = \\left(\\frac{y^2 \\cdot x}{1}\\right)^3 = (xy^2)^3 = x^3y^6$.

@academic[pitfall,aside:true,width:35%:Moving the coefficient with the power
Rewriting $4a^{-6}$ as $\\frac{1}{4a^6}$ sends the $4$ below the bar too. The exponent $-6$ belongs to $a$ alone, so $4a^{-6} = \\frac{4}{a^6}$.
[Read more](!#pitfall-moving-the-coefficient-with-the-power)]@

In each case, the laws reduce the expression step by step. Negative exponents are not obstacles — they are instructions to take reciprocals, and they simplify by the same rules that govern every other exponent.

To check a negative power with your own numbers, use the [exponent calculator](!/calculators/exponent-calculator).`,
  before: ``,
  after: ``,
  link: '',
},
    obj7:{
      title:`Summary of Negative-Exponent Rules`,
      content:`This summary collects the rules of the page on one set of cards. Each card gives the name of the pattern, its formula and a worked example, with a line on how to read or apply it and a link to the section that explains it. The two cards that define a power carry a badge with the condition on the base.

The first card is the boundary at zero, with a pointer to the page on the zero to the zero case. The second defines a negative exponent as a reciprocal, and the third is its simplest case, the reciprocal of a single number. The last three are the moves that follow: flipping a fraction, lifting a power out of a denominator, and moving factors across the fraction bar.`,
      formulaSheetAfter: `Every card is the same idea: a negative exponent asks for a reciprocal. When an expression looks crowded, move each factor with a negative exponent to the other side of the fraction bar first, then simplify with the usual laws of exponents.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj8:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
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
  
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes account for most wrong answers with zero and negative exponents. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `All four slips misread what a zero or negative exponent asks for. A zero exponent gives $1$, and a negative exponent sends its factor to the other side of the fraction bar without changing any sign, moving only the factor it is attached to. Two checks catch every case: the product rule, which forces $a^0 = 1$ and $a^{-n} \\cdot a^n = 1$, and substituting small numbers, which must give the same value before and after the rewrite.`,
      link:'',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "What Happens Below Zero",
  content: `The [natural exponent](!/algebra/powers/natural-exponents) definition — multiply the base by itself $n$ times — has no way to handle $a^0$ or $a^{-3}$. There is no such thing as multiplying a number by itself zero times or negative three times. Yet the [laws of exponents](!/algebra/powers/exponent-rules/) demand that these expressions have values, and they leave no room for choice about what those values must be.`
}


// FAQ pass: the definition, simplifying, the fraction case, the laws still
// holding and the worked example each name their own h2. Zero-exponent and
// $0^0$ questions defer to /algebra/powers/zero-powers, which owns both, as
// does "why can't 0 have a negative exponent". Kept the sign confusion —
// no heading addresses it — and added the notation section's traps, led by
// the $-1$ superscript that means something different everywhere else.
// FAQ pass 2026-10-31: kept all four. Added the 0.1 + 0.2 fact box
// (Definition) and the coefficient-moving pitfall (Worked Examples); no
// heading asks either, and both stay clear of the zero-exponent and
// fraction-case topics the note above assigns elsewhere.
const faqQuestions = {
  obj1: {
    question: "Does a negative exponent make the answer negative?",
    answer: "No — the exponent's sign never reaches the answer's sign. $2^{-3} = \\frac{1}{8}$, a positive number; the minus is an instruction to take the reciprocal, not a statement about sign. Sign comes from the base: $(-2)^3 = -8$. The two are independent, so $(-2)^{-3} = \\frac{1}{(-2)^3} = -\\frac{1}{8}$.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does $f^{-1}$ mean $\\frac{1}{f}$?",
    answer: "No, and this is the trap the number case sets. On a number, $a^{-1}$ genuinely is $\\frac{1}{a}$ — a real exponent obeying the exponent laws. Everywhere else the $-1$ superscript is a label, not a power: $f^{-1}$ names the [inverse function](!/functions/inverse), $\\sin^{-1}$ the [arcsine](!/trigonometry/inverse-functions), $A^{-1}$ the [matrix inverse](!/linear-algebra/matrix/inverse). None mean one over.",
    sectionId: "notation"
  },
  obj3: {
    question: "How many zeros does $10^{-4}$ have after the decimal point?",
    answer: "Three, not four. $10^{-4} = 0.0001$ — the exponent counts decimal places, and the leading digit occupies the fourth one. Miscounting here is the standard slip when converting scientific notation by hand. The rule holds generally: $10^{-n}$ puts the $1$ in the $n$-th decimal position, leaving $n - 1$ zeros before it.",
    sectionId: "notation"
  },
  obj4: {
    question: "Why do scientists write $\\mathrm{m\\,s^{-1}}$ instead of $\\mathrm{m/s}$?",
    answer: "Because slashes stack ambiguously. In $\\mathrm{m/s/s}$ it is unclear whether the second division applies to the metres or to the first quotient, while $\\mathrm{m\\,s^{-2}}$ has exactly one reading. SI style therefore prefers negative exponents for compound units. The exponent does the same job it does in algebra: $\\mathrm{s^{-1}}$ is one over seconds.",
    sectionId: "notation"
  },
  obj5: {
    question: "Why does $0.1 + 0.2$ not equal $0.3$ on a computer?",
    answer: "Because a computer stores the fractional part of a number as a sum of negative powers of $2$, such as $2^{-1} = 0.5$ and $2^{-2} = 0.25$. A finite sum of these is a fraction over a power of $2$, which can never cancel the factor $5$ in $\\frac{1}{10}$. So $0.1$ and $0.2$ are both stored rounded, and JavaScript or Python report their sum as $0.30000000000000004$. A number like $0.375 = 2^{-2} + 2^{-3}$ is stored exactly.",
    sectionId: "3"
  },
  obj6: {
    question: "Is $4a^{-6}$ the same as $\\frac{1}{4a^6}$?",
    answer: "No. Without brackets an exponent belongs only to the symbol directly before it, so the $-6$ applies to $a$ alone and only $a$ moves below the bar: $4a^{-6} = \\frac{4}{a^6}$. Substituting $a = 1$ shows the difference, $4$ against $\\frac{1}{4}$. The form $\\frac{1}{4a^6}$ is $\\frac{1}{4}a^{-6}$, and with brackets $(4a)^{-6} = \\frac{1}{4^6 a^6}$, a different expression again.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Negative Exponents",
    "description": "Learn negative exponents and zero exponents: definitions, rules, and examples. Understand why a^(-n) = 1/a^n and a^0 = 1 through the quotient rule and pattern extension.",
    "url": "https://www.learnmathclass.com/algebra/powers/negative-exponents",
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
      "name": "Negative Exponents"
    },
    "teaches": [
      "Definition of negative exponents as reciprocals",
      "Why a^0 = 1 for any nonzero a",
      "The quotient rule extension to negative exponents",
      "Simplifying expressions with negative exponents",
      "Negative exponents on fractions",
      "Verification that exponent laws hold for integers",
      "The special case 0^0"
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
        "name": "Negative Exponents",
        "item": "https://www.learnmathclass.com/algebra/powers/negative-exponents"
      }
    ]
  }
}


  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-a-zero-exponent-as-zero', name: `Reading a zero exponent as zero`, errorAt: 1,
        what: `An expression with exponent $0$ is evaluated as if the exponent were a factor, so the base is multiplied by zero instead of being raised to the zero power.`,
        wrong: [`$$7^0$$`, `$$= 7 \\cdot 0 = 0$$`],
        right: [`$$7^0$$`, `The powers of $7$ drop by a factor of $7$ at each step, $7^2 = 49$ and $7^1 = 7$, so the next step is
$$= \\frac{7^1}{7} = 1$$`, `The quotient rule gives the same value: $\\frac{7^1}{7^1} = 7^{1-1} = 7^0$, and the left side is $1$.`],
        why: `"zero of something is nothing" is a strong habit from multiplication, and $7^0$ and $7 \\cdot 0$ look alike, with the base followed by a zero.`,
        check: `Use the product rule. $7^0 \\cdot 7^2$ must equal $7^{0+2} = 49$. With $7^0 = 1$ the product is $1 \\cdot 49 = 49$; with $7^0 = 0$ it would be $0$.` },
      { id: 'making-the-result-negative', name: `Making the result negative`, errorAt: 0,
        what: `The minus in the exponent is read as the sign of the answer, so a negative exponent is expected to produce a negative number.`,
        wrong: [`$$2^{-3} = -2^3 = -8 \\quad \\text{or} \\quad 2^{-3} = -\\frac{1}{8}$$`],
        right: [`The negative exponent takes the reciprocal of the positive power.`, `$$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$$`, `For a positive base the result is always positive. The sign of the result comes from the base: $(-2)^{-3} = \\frac{1}{(-2)^3} = -\\frac{1}{8}$.`],
        why: `Everywhere else a minus sign in front of a number makes it negative, and that habit carries over to the exponent.`,
        check: `Multiply by the matching positive power. $2^3 \\cdot 2^{-3}$ must equal $2^0 = 1$. With $\\frac{1}{8}$ the product is $8 \\cdot \\frac{1}{8} = 1$; with $-8$ it is $-64$, and with $-\\frac{1}{8}$ it is $-1$.` },
      { id: 'dropping-the-minus-without-moving-the-factor', name: `Dropping the minus without moving the factor`, errorAt: 1,
        what: `In a fraction with negative exponents, the minus signs are removed but each factor stays on its own side of the bar.`,
        wrong: [`$$\\frac{a^{-2}}{b^{-3}}$$`, `$$= \\frac{a^2}{b^3}$$`],
        right: [`$$\\frac{a^{-2}}{b^{-3}}$$`, `$a^{-2} = \\frac{1}{a^2}$ moves $a$ below the bar, and $\\frac{1}{b^{-3}} = b^3$ moves $b$ above it.
$$= \\frac{b^3}{a^2}$$`],
        why: `The rule is remembered as "make the exponents positive", and the half of it that moves the factor across the bar is lost.`,
        check: `Substitute small numbers. With $a = 2$ and $b = 3$, the original is $\\frac{2^{-2}}{3^{-3}} = \\frac{1/4}{1/27} = \\frac{27}{4}$. The right answer gives $\\frac{3^3}{2^2} = \\frac{27}{4}$; the wrong one gives $\\frac{4}{27}$.` },
      { id: 'moving-the-coefficient-with-the-power', name: `Moving the coefficient with the power`, errorAt: 1,
        what: `A term such as $4a^{-6}$ is rewritten with a positive exponent, and the whole term, coefficient included, is moved below the bar.`,
        wrong: [`$$(2a^{-3})^2 = 4a^{-6}$$`, `$$= \\frac{1}{4a^6}$$`],
        right: [`$$(2a^{-3})^2 = 4a^{-6}$$`, `The exponent $-6$ applies to $a$ only, so only $a$ moves.
$$= 4 \\cdot \\frac{1}{a^6} = \\frac{4}{a^6}$$`],
        why: `$4a^{-6}$ is read as one block that moves as a whole. Without brackets, an exponent belongs only to the symbol directly before it.`,
        check: `Substitute $a = 1$. The original $(2 \\cdot 1^{-3})^2 = 4$. The right answer gives $\\frac{4}{1^6} = 4$; the wrong one gives $\\frac{1}{4}$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Zero exponent', formula: '$a^0 = 1$', example: '$7^0 = 1$', restriction: '$a \\neq 0$',
        text: 'The boundary case, forced by the quotient rule when the exponents are equal, as [the zero exponent](!#2) shows; the case $0^0$ is treated on [zero powers](!/algebra/powers/zero-powers).' },
      { name: 'Negative exponent', formula: '$\\displaystyle a^{-n} = \\frac{1}{a^n}$', example: '$\\displaystyle 2^{-3} = \\frac{1}{8}$', restriction: '$a \\neq 0$',
        text: 'A negative exponent means the reciprocal of the positive power, from [the definition of negative exponents](!#3).' },
      { name: 'Multiplicative inverse', formula: '$\\displaystyle a^{-1} = \\frac{1}{a}$', example: '$\\displaystyle 5^{-1} = \\frac{1}{5}$',
        text: 'The case $n = 1$: $a^{-1}$ is the standard way to write the reciprocal of $a$, as [double negatives and reciprocals](!#4) explains.' },
      { name: 'Negative exponent on a fraction', formula: '$\\displaystyle \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$', example: '$\\displaystyle \\left(\\frac{2}{5}\\right)^{-3} = \\frac{125}{8}$',
        text: 'Flip the fraction first, then apply the positive exponent, as worked through in [double negatives and reciprocals](!#4).' },
      { name: 'Negative exponent in the denominator', formula: '$\\displaystyle \\frac{1}{a^{-n}} = a^n$', example: '$\\displaystyle \\frac{1}{x^{-2}} = x^2$',
        text: 'The term moves across the fraction bar to the numerator, since the reciprocal of a reciprocal is the original ([double negatives and reciprocals](!#4)).' },
      { name: 'Cross-bar (both signs flip)', formula: '$\\displaystyle \\frac{a^{-m}}{b^{-n}} = \\frac{b^n}{a^m}$', example: '$\\displaystyle \\frac{a^{-2}}{b^{-3}} = \\frac{b^3}{a^2}$',
        text: 'Each negative exponent crosses the bar and becomes positive, as [double negatives and reciprocals](!#4) shows.' },
    ],
  };

return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    conceptIntroFigures: {
      powersTable: ciPowersTable,
      lawsTable: ciLawsTable,
    },
    sectionsContent,
    introContent,
    obj1Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Negative Exponents: Rules, Definition & Examples | Learn Math Class",
      description: "Learn negative exponents and zero exponents: why a^(-n) = 1/a^n and a^0 = 1. Step-by-step examples for simplifying expressions with negative powers.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/negative-exponents",
      name: "Negative Exponents"
    },
  }
}
   }

// export default function NegativeExponentsPage({seoData,sectionsContent , introContent}) {

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function NegativeExponentsPage({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj1Table, obj5Table, summaryTable, faqQuestions, schemas, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template B (definition first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `"Multiply 2 by itself −3 times" means nothing — yet expressions like 2⁻³ turn up constantly.`,
        content: [
          `Counting copies works for $2^3 = 2 \\cdot 2 \\cdot 2$, but there is no way to write down minus three copies of anything. Scientific notation, decimals and the exponent rules all produce negative exponents anyway, so they need a meaning — like a thermometer scale that has to keep going below zero.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [negative exponent](!/algebra/definitions#negative_exponent) gives the reciprocal of the matching positive power: for nonzero $a$ and natural $n$, $a^{-n}$ is $\\dfrac{1}{a^n}$.`,
        formula: [
          `For any nonzero $a$ and any natural number $n$:`,
          `@academic[formula_callout:Definition of Negative Exponents
$$a^{-n} = \\frac{1}{a^n}$$]@`,
        ],
        footer: `So $2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$.`,
      },
      {
        id: 'kind',
        lead: `A negative power is an ordinary positive number — a fraction, not a negative.`,
        content: [
          `A negative exponent produces the reciprocal of the corresponding positive power. The expression $2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$. The expression $5^{-1} = \\frac{1}{5}$. The expression $10^{-4} = \\frac{1}{10000} = 0.0001$.`,
          `@academic[pitfall,aside:true,width:35%:Making the result negative
Reading the minus in $2^{-3}$ as a sign gives $-8$ or $-\\frac{1}{8}$. The minus asks only for a reciprocal: $2^{-3} = \\frac{1}{8}$, a positive number.
[Read more](!#pitfall-making-the-result-negative)]@`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each step down in the exponent halves the value, from 2⁻¹ = 0.5 to 2⁻⁴ = 0.0625.`,
        content: [
          ciTable('powersTable'),
          `Negative powers of $10$ are the place values of decimals: $0.375 = 3 \\cdot 10^{-1} + 7 \\cdot 10^{-2} + 5 \\cdot 10^{-3}$. Computers store numbers the same way in base $2$, whose places are $2^{-1} = 0.5$, $2^{-2} = 0.25$, $2^{-3} = 0.125$ and so on, each half of the one before. The number $0.375$ fits this system exactly, as $2^{-2} + 2^{-3}$.`,
        ],
      },
      {
        id: 'verify',
        lead: `The definition promised to keep the exponent rules working — and products of powers still add their exponents.`,
        content: [
          `This definition is not arbitrary — it is the only one compatible with the product rule. The product $a^3 \\cdot a^{-3}$ must equal $a^{3+(-3)} = a^0 = 1$. For that to hold, $a^{-3}$ must be the value that multiplies with $a^3$ to give $1$ — which is $\\frac{1}{a^3}$.`,
          ciTable('lawsTable'),
          `@academic[punchline:A negative exponent stands for a reciprocal, and the product rule leaves no other choice.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Scope: the base must not be zero, and with a fractional base the reciprocal flips the fraction.`,
        content: [
          `$0^{-1}$ would be $\\frac{1}{0}$, which does not exist, so the definition needs $a \\neq 0$.`,
          `When the base is itself a fraction, the reciprocal interpretation applies in full. The expression $\\left(\\frac{1}{3}\\right)^{-2}$ means the reciprocal of $\\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$, which is $9$. Equivalently, $\\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9$. A negative exponent on a fraction flips it before raising to the positive power.`,
          `Two minus signs at once — a negative exponent in a denominator, or a negative power of a negative number — are sorted out in [double negatives and reciprocals](!/algebra/powers/negative-exponents#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, double negatives and reciprocals, a check that every exponent law still holds, and worked examples.`,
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

    // obj1: prose + extension-cases aggregation table
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
          <DiagramFrame
            key={'feature-matrix-negative-exponents-motivation-extending-pattern-matrix'}
            id="negative-exponents-motivation-extending-pattern-matrix"
            title="Motivation: Extending the Pattern"
            source="/algebra/powers/negative-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-zero-exponent'} id="zero-exponent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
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
            current={'/algebra/powers/negative-exponents'}
          />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-negative-exponent-flip'} id="negative-exponent-flip" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3,
          <Theorem key={'thm-negative-exponent-in-denominator'} id="negative-exponent-in-denominator" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
        ]
    },

    // obj5: prose + law-verifications aggregation table
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-laws-hold-for-integer-exponents'} id="laws-hold-for-integer-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-negative-exponents-verifying-laws-still-matrix'}
            id="negative-exponents-verifying-laws-still-matrix"
            title="Verifying the Laws Still Hold"
            source="/algebra/powers/negative-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },

    // obj7: NEW capstone with summary table
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'formula-summary'}
            id="negative-exponent-formula-summary"
            title="Negative exponent rules"
            source="/algebra/powers/negative-exponents"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj7.formulaSheetAfter}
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
            id="negative-exponent-pitfalls"
            title="Common pitfalls with zero and negative exponents"
            source="/algebra/powers/negative-exponents"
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
        title:`Negative Exponents FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Negative Exponents</h1>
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