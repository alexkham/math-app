


// tables-optimized: v4 | 2026-06-03 | 2 tables (obj4 aggregation, obj6 summary capstone)
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The Fibonacci sequence, where each term is the sum of the two before it. The page covers the recursive definition and notation, the golden ratio as the limit of successive ratios, Binet's closed-form formula, identities such as Cassini's, Lucas numbers and a summary at a glance.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="14" width="8" height="8" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><rect x="38" y="14" width="8" height="8" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><rect x="30" y="22" width="16" height="16" rx="0" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><rect x="46" y="14" width="24" height="24" rx="0" fill="#E9F3DD" stroke="#27500A" stroke-width="0.9"/><path d="M38 22 A8 8 0 0 1 46 14" fill="none" stroke="#854F0B" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="56" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">1, 1, 2, 3, 5, 8</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">ratio &#8594; &#966; &#8776; 1.618</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Identities and Properties"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Identity","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Cassini's identity","values":{"c1":"Fₙ₋₁ · Fₙ₊₁ − Fₙ² = (−1)ⁿ","c2":"n = 6: 5·13 − 64 = 1"}},{"id":"r2","name":"Sum of first n terms","values":{"c1":"Σₖ₌₁ⁿ Fₖ = Fₙ₊₂ − 1","c2":"F₁+…+F₅ = 1+1+2+3+5 = 12 = F₇ − 1"}},{"id":"r3","name":"Sum of squares","values":{"c1":"Σₖ₌₁ⁿ Fₖ² = Fₙ · Fₙ₊₁","c2":"F₁²+…+F₅² = 1+1+4+9+25 = 40 = 5·8"}},{"id":"r4","name":"Divisibility ([GCD](!/arithmetic/divisibility/gcd))","values":{"c1":"gcd(Fₘ, Fₙ) = F$_{gcd(m, n)}$","c2":"gcd(F₆, F₉) = gcd(8, 34) = 2 = F₃"}},{"id":"r5","name":"Zeckendorf's theorem","values":{"c1":"every positive integer is uniquely a sum of non-consecutive Fibonacci numbers","c2":"30 = 21 + 8 + 1 = F₈ + F₆ + F₁"}}]};


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/fibonacci')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/algebra/sequences/fibonacci')

  const keyWords = [
  "fibonacci sequence",
  "fibonacci numbers",
  "fibonacci recurrence",
  "golden ratio",
  "phi golden ratio",
  "binet formula",
  "fibonacci closed form",
  "lucas numbers",
  "lucas sequence",
  "cassini identity",
  "zeckendorf theorem",
  "fibonacci identities",
  "fibonacci sum formula",
  "fibonacci ratio limit",
  "fibonacci sequence examples",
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

  // obj4 — aggregation: the five named identities in one reference card
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Identity</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cassini&apos;s identity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F<sub>n−1</sub> · F<sub>n+1</sub> − F<sub>n</sub>² = (−1)<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n = 6: 5·13 − 64 = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of first n terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=1</sub><sup>n</sup> F<sub>k</sub> = F<sub>n+2</sub> − 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F₁+…+F₅ = 1+1+2+3+5 = 12 = F₇ − 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of squares</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=1</sub><sup>n</sup> F<sub>k</sub>² = F<sub>n</sub> · F<sub>n+1</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F₁²+…+F₅² = 1+1+4+9+25 = 40 = 5·8</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Divisibility (<a href="/arithmetic/divisibility/gcd" style="${linkStyle}">GCD</a>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(F<sub>m</sub>, F<sub>n</sub>) = F<sub>gcd(m, n)</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gcd(F₆, F₉) = gcd(8, 34) = 2 = F₃</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Zeckendorf&apos;s theorem</td>
      <td style="padding: 12px 15px; color: #34495e;">every positive integer is uniquely a sum of non-consecutive Fibonacci numbers</td>
      <td style="padding: 12px 15px; color: #34495e;">30 = 21 + 8 + 1 = F₈ + F₆ + F₁</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — summary capstone: structural facts (recurrence, roots, Binet, growth, Lucas bridge)
  const capstoneTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example / note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Recurrence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F<sub>n</sub> = F<sub>n−1</sub> + F<sub>n−2</sub> for n ≥ 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F₃ = 1 + 1 = 2; F₄ = 1 + 2 = 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Initial values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F₁ = 1, F₂ = 1 (alternative convention starts F₀ = 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Characteristic equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x² = x + 1 — roots φ and ψ govern every closed form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">φ + ψ = 1, φ · ψ = −1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Golden ratio φ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">φ = (1 + √5) ⁄ 2 ≈ 1.6180; limit of F<sub>n+1</sub> ⁄ F<sub>n</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F₆⁄F₅ = 1.6; F₁₀⁄F₉ ≈ 1.6176</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate root ψ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ψ = (1 − √5) ⁄ 2 ≈ −0.6180; |ψ| &lt; 1 so ψ<sup>n</sup> → 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explains why ratios converge to φ, not ψ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Binet&apos;s formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F<sub>n</sub> = (φ<sup>n</sup> − ψ<sup>n</sup>) ⁄ √5 — always an integer despite irrational inputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">F<sub>n</sub> ≈ φ<sup>n</sup> ⁄ √5 for large n</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Growth rate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exponential at rate φ — roughly 61.8% growth per step</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">faster than every <a href="/algebra/sequences/arithmetic" style="${linkStyle}">arithmetic</a>, slower than 2<sup>n</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lucas sequence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same recurrence, L₁ = 1, L₂ = 3; Binet form L<sub>n</sub> = φ<sup>n</sup> + ψ<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, 3, 4, 7, 11, 18, 29, 47, 76, …</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Fibonacci–Lucas bridge</td>
      <td style="padding: 12px 15px; color: #34495e;">L<sub>n</sub> = F<sub>n−1</sub> + F<sub>n+1</sub></td>
      <td style="padding: 12px 15px; color: #34495e;">L₅ = F₄ + F₆ = 3 + 8 = 11</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "Definition") — template H, open
// question. Running instance: Fibonacci's rabbit puzzle of 1202, pairs per
// month 1, 1, 2, 3, 5, 8. Old obj1 text is kept in sectionsContent.obj1,
// unused; its two formula boxes, formulas link, pitfall aside and seven
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRabbitTable = ciTableOpen(['month', 'adult pairs', 'young pairs', 'total pairs']) +
  ciRow(['1', '0', '1', '1']) +
  ciRow(['2', '1', '0', '1'], { shade: true }) +
  ciRow(['3', '1', '1', '2']) +
  ciRow(['4', '2', '1', '3'], { shade: true }) +
  ciRow(['5', '3', '2', '5']) +
  ciRow(['6', '5', '3', '8'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `The Fibonacci sequence is defined by a two-term recurrence with two initial values:

@academic[formula_callout:Fibonacci Recurrence
$$F_1 = 1, \\quad F_2 = 1, \\quad F_n = F_{n-1} + F_{n-2} \\quad (n \\geq 3)$$
/algebra/formulas#fibonacci_recurrence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The first terms are:

@academic[formula_callout:Definition
$$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, \\ldots$$]@

Each term after the second is the sum of its two immediate predecessors: $2 = 1 + 1$, $3 = 1 + 2$, $5 = 2 + 3$, $8 = 3 + 5$, and so on. Growth accelerates because each new term absorbs the size of both parents.

An alternative convention starts with $F_0 = 0$: the sequence becomes $0, 1, 1, 2, 3, 5, 8, \\ldots$. The same recurrence applies and every $F_n$ keeps its value — only the list gains a $0$ in front, so each term sits one place later in the list. Both conventions appear in the literature, and the choice is a matter of context. This page uses $F_1 = 1$.

@academic[pitfall,aside:true,width:35%:Reading the list position as the index
Taking the 10th entry of $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, \\ldots$ as $F_{10}$ gives $F_{10} = 34$. That list starts at $F_0$, so its 10th entry is $F_9 = 34$, and $F_{10} = 55$.
[Read more](!#pitfall-reading-the-list-position-as-the-index)]@

The two lists differ only by the extra $0$ in front, and that difference matters as soon as a term is called by its number. Binet's formula and the identities in the sections below are all stated in terms of the index $n$ of $F_n$, with $F_1 = F_2 = 1$.

The Fibonacci sequence is neither [arithmetic](!/algebra/sequences/arithmetic) (the differences $0, 1, 1, 2, 3, 5, \\ldots$ are not constant) nor [geometric](!/algebra/sequences/geometric) (the ratios $1, 2, 1.5, 1.\\overline{6}, 1.6, \\ldots$ are not constant either, though they converge).

To compute any Fibonacci number or list a range of terms, use the [Fibonacci sequence calculator](!/algebra/calculators/sequences/fibonacci-sequence).`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Fibonacci Notation`,
      lead:`A capital letter kept for one sequence, two Greek letters for the roots behind it, and a second capital for its twin.`,
      inherited:`The subscript as position, the brace form and sigma are set out at [sequence notation](!/algebra/sequences/arithmetic#notation); $\\gcd$ in the identities is read as in [GCD notation](!/arithmetic/divisibility/gcd#notation).`,
      entries:[
        {
          id:'fibonacci-term',
          tex:`$F_n$`,
          read:`F sub n — the n-th Fibonacci number`,
          means:`Capital $F$ is reserved for this one sequence, the way $a_n$ serves any sequence. This page counts from $F_1 = F_2 = 1$, and every identity below uses that index.`,
          cases:`The other convention starts at $F_0 = 0$. Values do not change — $F_{10} = 55$ either way — but the list gains a leading $0$, so its 10th entry is $F_9$.`,
          alsoWritten:`$F(n)$, $\\text{fib}(n)$ — function and code forms.`,
          confusedWith:`List position. In a list that starts at $F_0$, the k-th entry is $F_{k-1}$ — read the index, not the place in line.`,
        },
        {
          id:'phi-psi',
          tex:`$\\phi, \\; \\psi$`,
          read:`phi and psi — the golden ratio and its conjugate`,
          means:`The two roots of $x^2 = x + 1$: $\\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$ and $\\psi = \\frac{1 - \\sqrt{5}}{2} \\approx -0.618$. [Binet's formula](!#3) writes $F_n$ from their powers.`,
          cases:`$\\psi$ is negative — dropping its sign turns Binet's formula into non-integers. The pair satisfies $\\phi + \\psi = 1$ and $\\phi\\psi = -1$.`,
          alsoWritten:`$\\varphi$ — the curly form of phi, same number. $\\bar{\\phi}$ or $\\phi'$ for the second root in some books.`,
          confusedWith:`The smaller golden number $\\frac{1}{\\phi} = \\phi - 1 \\approx 0.618$, which some texts also call the golden ratio. Note $\\psi = -\\frac{1}{\\phi}$: same digits, opposite sign.`,
        },
        {
          id:'lucas-term',
          tex:`$L_n$`,
          read:`L sub n — the n-th Lucas number`,
          means:`The same recurrence $L_n = L_{n-1} + L_{n-2}$ with a different start, $L_1 = 1$ and $L_2 = 3$: $1, 3, 4, 7, 11, \\ldots$ ([Lucas Numbers](!#5)). In Binet form the minus becomes a plus: $L_n = \\phi^n + \\psi^n$.`,
          cases:`Tied to the Fibonacci numbers by $L_n = F_{n-1} + F_{n+1}$: $L_5 = F_4 + F_6 = 11$.`,
          confusedWith:`$F_n$ itself — the two letters share every step of the rule and differ only in the second starting value.`,
        },
      ],
      symbolsHref:`/math-symbols/algebra`,
      symbolsLabel:`All algebra symbols`,
      parentHref:`/algebra/sequences`,
      parentLabel:`Sequences`,
      before:``,
      after:``,
    },

  obj2: {
    title: `The Golden Ratio`,
    content: `@fact[fibonacci-ratios-approach-phi]@

The ratio of consecutive Fibonacci numbers $\\frac{F_{n+1}}{F_n}$ settles toward a fixed value as $n$ grows:

@academic[formula_callout:The Golden Ratio
$$\\frac{F_2}{F_1} = 1, \\quad \\frac{F_3}{F_2} = 2, \\quad \\frac{F_4}{F_3} = 1.5, \\quad \\frac{F_5}{F_4} = 1.\\overline{6}, \\quad \\frac{F_6}{F_5} = 1.6, \\quad \\ldots$$]@

The limit is the **golden ratio**:

@academic[formula_callout:Golden Ratio
$$\\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.6180339887\\ldots$$
/algebra/formulas#golden_ratio]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The number $\\phi$ satisfies the equation $\\phi^2 = \\phi + 1$, or equivalently $\\phi^2 - \\phi - 1 = 0$. This quadratic has a second [root](!/algebra/roots) $\\psi = \\frac{1 - \\sqrt{5}}{2} \\approx -0.618$, which also satisfies $\\psi^2 = \\psi + 1$.

@academic[pitfall,aside:true,width:35%:Dividing the earlier term by the later one
Taking $\\frac{F_n}{F_{n+1}}$ instead gives $\\frac{55}{89} \\approx 0.618$, which is $\\frac{1}{\\phi} = \\phi - 1$, not $\\phi$. The ratio is later over earlier: $\\frac{89}{55} \\approx 1.618$.
[Read more](!#pitfall-dividing-the-earlier-term-by-the-later-one)]@

The two roots are related: $\\phi + \\psi = 1$ and $\\phi \\cdot \\psi = -1$. Since $|\\psi| < 1$, powers of $\\psi$ shrink toward zero, which is why the ratio $\\frac{F_{n+1}}{F_n}$ converges to $\\phi$ and not to $\\psi$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Binet's Formula`,
    content: `Despite its recursive definition, the Fibonacci sequence has an explicit closed-form expression:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

where $\\phi = \\frac{1 + \\sqrt{5}}{2}$ and $\\psi = \\frac{1 - \\sqrt{5}}{2}$.

The derivation starts by assuming a solution of the form $F_n = x^n$ and substituting into the recurrence $F_n = F_{n-1} + F_{n-2}$. This gives $x^n = x^{n-1} + x^{n-2}$, which simplifies to the characteristic [equation](!/algebra/equations/quadratic) $x^2 = x + 1$. The two roots are $\\phi$ and $\\psi$. Since the recurrence is linear, any linear combination $F_n = A\\phi^n + B\\psi^n$ is also a solution, and the constants $A$ and $B$ are determined by the initial conditions $F_1 = 1$, $F_2 = 1$.

@academic[pitfall,aside:true,width:35%:Dropping the sign of the second root
Using $\\psi \\approx +0.618$ gives $\\psi^3 \\approx 0.236$ and, with $\\phi^3 \\approx 4.236$, $F_3 = \\frac{4.236 - 0.236}{\\sqrt{5}} \\approx 1.789$, not a whole number. With $\\psi \\approx -0.618$, $\\psi^3 \\approx -0.236$ and $F_3 = \\frac{4.236 + 0.236}{\\sqrt{5}} = 2$.
[Read more](!#pitfall-dropping-the-sign-of-the-second-root)]@

The formula involves irrational numbers — $\\sqrt{5}$ appears explicitly, and both $\\phi$ and $\\psi$ are irrational — yet it always produces an integer. The irrational parts of $\\phi^n$ and $\\psi^n$ cancel exactly upon subtraction.

Since $|\\psi| < 1$, the term $\\psi^n$ vanishes for large $n$, and $F_n \\approx \\frac{\\phi^n}{\\sqrt{5}}$. This means the Fibonacci sequence grows exponentially at rate $\\phi$ — roughly $61.8\\%$ growth per step.`,
    before: ``,
    after: ``,
    link: '',
  },
obj4: {
    title: `Identities and Properties`,
    content: `The Fibonacci sequence satisfies a network of algebraic identities. Several of the most fundamental are collected here.

**Cassini's identity** relates three consecutive Fibonacci numbers:`,
  contentAfterRule2: `
The product of the neighbors minus the square of the middle term alternates between $+1$ and $-1$. For $n = 6$: $F_5 \\cdot F_7 - F_6^2 = 5 \\cdot 13 - 8^2 = 65 - 64 = 1$.

Read as areas, the identity compares a rectangle with sides $F_{n-1}$ and $F_{n+1}$ against a square with side $F_n$. Their areas always differ by exactly one unit square: for $n = 6$ the rectangle is larger, and for $n = 5$ the square is, since $3 \\cdot 8 - 5^2 = 24 - 25 = -1$. As $n$ grows, both shapes grow without bound, while the difference stays a single square.

**Sum of the first n Fibonacci numbers:**`,
  contentAfterRule2AfterRule3: `
The running total always lands one short of a Fibonacci number two positions ahead.

**Sum of squares:**


The sum of the first $n$ squared Fibonacci numbers equals the product of $F_n$ and $F_{n+1}$.

**Divisibility:** $\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$. The greatest common divisor of two Fibonacci numbers is itself a Fibonacci number, indexed by the GCD of the original indices. This connects the multiplicative structure of the Fibonacci sequence to the [GCD](!/arithmetic/divisibility/gcd) of ordinary integers.`,
  contentAfterRule2AfterRule3AfterRule4: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Taking the GCD of the positions as the answer
Reading $\\gcd(F_{12}, F_{18})$ as $\\gcd(12, 18) = 6$ stops halfway: $6$ does not even divide $F_{18} = 2584$. The GCD of the positions is an index, so the answer is $F_6 = 8$, and indeed $\\gcd(144, 2584) = 8$.
[Read more](!#pitfall-taking-the-gcd-of-the-positions-as-the-answer)]@

The identity works on two levels at once. On the left, the GCD is taken of two Fibonacci numbers, which are values in the sequence; on the right, it is taken of their positions $m$ and $n$, and the result is used as a position again. For example, $\\gcd(F_6, F_9) = \\gcd(8, 34) = 2 = F_3$.

`,
  contentAfterRule2AfterRule3AfterRule4AfterRule5: `

For example, $30 = 21 + 8 + 1 = F_8 + F_6 + F_1$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Lucas Numbers`,
    content: `The Lucas sequence uses the same recurrence as Fibonacci but starts from different initial values:

@academic[formula_callout:Lucas Recurrence
$$L_1 = 1, \\quad L_2 = 3, \\quad L_n = L_{n-1} + L_{n-2} \\quad (n \\geq 3)$$
/algebra/formulas#lucas_recurrence]@

The first terms are $1, 3, 4, 7, 11, 18, 29, 47, 76, 123, \\ldots$. The growth rate is identical to Fibonacci — the ratio of consecutive Lucas numbers also converges to $\\phi$ — but the specific values differ.

The two sequences are tightly linked. The relationship $L_n = F_{n-1} + F_{n+1}$ expresses each Lucas number as the sum of the Fibonacci neighbors flanking it. For $n = 5$: $L_5 = F_4 + F_6 = 3 + 8 = 11$.`,
  contentAfterRule6: `
The Binet analogue for Lucas numbers is:


@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@


Where Fibonacci's formula subtracts powers of the two roots and divides by $\\sqrt{5}$, Lucas's formula adds them directly. The complementary structure — one sequence from the difference, the other from the sum — is a consequence of both sequences satisfying the same characteristic equation.

The same holds for any pair of starting values: a sequence that follows the rule $a_n = a_{n-1} + a_{n-2}$ is always $A\\phi^n + B\\psi^n$, with $A$ and $B$ fixed by its first two terms. Fibonacci has $A = \\frac{1}{\\sqrt{5}}$ and $B = -\\frac{1}{\\sqrt{5}}$; Lucas has $A = B = 1$.

@academic[punchline:Whatever the starting values, the Fibonacci rule builds the sequence from $\\phi^n$ and $\\psi^n$; only the mix changes.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Fibonacci at a Glance`,
    content: `This summary gathers the main facts of the page in nine rows. Each row names a fact with a short note on where it comes from and a link to its section, states it, and adds an example or a note.

The first two rows define the sequence by its rule and its two starting values. The next three come from the quadratic behind the rule: the equation itself, the golden ratio, and the second root whose powers fade away. Binet's formula and the growth rate follow from those two roots. The last two rows bring in the Lucas numbers, which follow the same rule from other starting values, and the simple link between the two sequences.`,
    formulaSheetAfter: `The rule of adding the two previous terms fixes everything else here. Its quadratic supplies the two roots, the roots give Binet's formula and the growth rate, and changing only the starting values turns the Fibonacci numbers into the Lucas numbers.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again with the Fibonacci sequence. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip uses the right pieces in the wrong place: the index is shifted by one, the ratio is turned upside down, the second root of $x^2 = x + 1$ loses its minus sign, and the GCD of the positions is taken for the GCD of the numbers. The checks share one move: test the claim against a value that is already known, such as $F_3 = 2$, $\\phi \\approx 1.618$, or the list $1, 1, 2, 3, 5, 8, \\ldots$`,
    link: '',
  },
}


 const introContent = {
  id: 'intro',
  title: `Each Term from the Two Before It`,
  content: `The Fibonacci sequence is the most famous example of a recursively defined sequence: each term is the sum of the two terms that precede it. From the simplest possible starting values — $1$ and $1$ — this rule produces a sequence whose growth rate, divisibility structure, and algebraic identities have been studied for centuries. Despite its purely recursive origin, the Fibonacci sequence has an explicit closed-form expression involving the golden ratio.`,
}

// FAQ pass 2026-10-31: kept the three identity questions. Added 1.618 versus
// 0.618 (pitfall under "The Golden Ratio" and the phi entry in the notation
// panel), the chessboard that gains a square (fact box under "Identities and
// Properties"), other starting values (closing paragraph of "Lucas Numbers")
// and the Lucas prime check (fact box under "Lucas Numbers").
const faqQuestions = {
  obj1: {
    question: "Can every whole number be written as a sum of Fibonacci numbers?",
    answer: "Yes, and in exactly one way if you forbid consecutive ones. That is Zeckendorf's theorem: every positive integer has a unique representation as a sum of non-consecutive Fibonacci numbers. For instance $30 = 21 + 8 + 1$, which is $F_8 + F_6 + F_1$. Allowing consecutive terms would destroy the uniqueness.",
    sectionId: "4"
  },
  obj2: {
    question: "Is the greatest common divisor of two Fibonacci numbers also a Fibonacci number?",
    answer: "Always, and its index is the GCD of the original indices: $\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$. So the GCD of $F_{12}$ and $F_{18}$ is $F_6$, because $\\gcd(12, 18) = 6$. The identity ties the divisibility structure of the sequence directly to ordinary integer arithmetic on the positions.",
    sectionId: "4"
  },
  obj3: {
    question: "What is Cassini's identity?",
    answer: "It says that multiplying a Fibonacci number's two neighbours and subtracting the square of the number itself always gives $\\pm 1$: $F_{n-1}F_{n+1} - F_n^2 = (-1)^n$. Taking $n = 6$ gives $5 \\cdot 13 - 8^2 = 65 - 64 = 1$. The result alternates in sign with $n$ and never drifts further from zero.",
    sectionId: "4"
  },
  obj4: {
    question: "Is the golden ratio 1.618 or 0.618?",
    answer: "The golden ratio is $\\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$, the limit of $\\frac{F_{n+1}}{F_n}$, later term over earlier. The number $0.618$ is its reciprocal: dividing $\\phi^2 = \\phi + 1$ by $\\phi$ gives $\\frac{1}{\\phi} = \\phi - 1$, which some texts also call the golden ratio and which is what $\\frac{F_n}{F_{n+1}}$ approaches. The second root $\\psi \\approx -0.618$ has the same digits with the opposite sign.",
    sectionId: "2"
  },
  obj5: {
    question: "How can cutting up an $8 \\times 8$ square give an area of $65$?",
    answer: "It cannot; the pieces only seem to fit. An $8 \\times 8$ board of area $64$, cut into two triangles and two trapezoids, appears to refill a $5 \\times 13$ rectangle of area $65$. The cut edges have slopes $\\frac{3}{8}$ and $\\frac{2}{5}$, which differ by only $\\frac{1}{40}$, so a thin gap of area $1$ hides along the diagonal. The sides $5, 8, 13$ are consecutive Fibonacci numbers, and the gap is Cassini's identity: $5 \\cdot 13 - 8^2 = 1$.",
    sectionId: "4"
  },
  obj6: {
    question: "Do other starting numbers also lead to the golden ratio?",
    answer: "Yes. Any sequence that follows the rule $a_n = a_{n-1} + a_{n-2}$ has the form $A\\phi^n + B\\psi^n$, with $A$ and $B$ fixed by its first two terms. Since $|\\psi| < 1$, the $\\psi^n$ part dies away, so the ratio of consecutive terms tends to $\\phi$ whenever $A \\neq 0$, which holds for every whole-number start except $0, 0$. The Lucas numbers $1, 3, 4, 7, 11, \\ldots$ are one example.",
    sectionId: "5"
  },
  obj7: {
    question: "Can Lucas numbers tell whether a number is prime?",
    answer: "Only in one direction. For every prime $p$, $L_p$ is one more than a multiple of $p$, as in $L_7 = 29 = 4 \\cdot 7 + 1$, so any $n$ for which $L_n - 1$ is not divisible by $n$ is certainly composite. Passing the check proves nothing, though: some composite numbers pass it too, the first being $705$.",
    sectionId: "5"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Fibonacci Sequence and Golden Ratio",
    "description": "Learn the Fibonacci sequence: recursive definition, golden ratio limit, Binet's closed-form formula, Cassini's identity, Zeckendorf's theorem, and Lucas numbers.",
    "url": "https://www.learnmathclass.com/algebra/sequences/fibonacci",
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
      "name": "Fibonacci Sequence"
    },
    "teaches": [
      "Recursive definition of the Fibonacci sequence and its initial values",
      "Convergence of the ratio of consecutive Fibonacci numbers to the golden ratio",
      "Binet's closed-form formula and its derivation from the characteristic equation",
      "Cassini's identity and other algebraic identities for Fibonacci numbers",
      "Sum formulas, divisibility properties, and Zeckendorf's representation theorem",
      "Lucas numbers and their relationship to the Fibonacci sequence"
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
        "name": "Fibonacci Sequence",
        "item": "https://www.learnmathclass.com/algebra/sequences/fibonacci"
      }
    ]
  },
}

  const fibF = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
  const fibRatio = (n) => fibF[n] / fibF[n - 1];
  const fibZig = (x) => { const i = Math.min(Math.max(Math.floor(x), 1), 9); return fibRatio(i) + (fibRatio(i + 1) - fibRatio(i)) * (x - i); };
  const fibPhi = (1 + Math.sqrt(5)) / 2;
  const fibDots = (fn, ns, color) => ns.map((n) => ({ fn, from: n, to: n, ends: ['closed', 'closed'], color }));
  const fpFibRatios = { kind: 'pieces', svgTitle: 'Ratios of consecutive Fibonacci numbers 1, 2, 1.5, 1.667, 1.6, ... close in on phi from alternating sides', xRange: [0, 11], yRange: [0, 2.5], xLetter: 'n',
    pieces: [
      { fn: () => fibPhi, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[0, 11]], label: { text: 'φ ≈ 1.618', x: 10.9, y: fibPhi, pos: 'nw' } },
      { fn: fibZig, from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[1, 10]] },
      ...fibDots(fibRatio, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 'f'),
    ],
    notes: [{ x: 1.15, y: 2.05, text: '2/1', pos: 'e', color: 'f' }, { x: 1.1, y: 0.85, text: '1/1', pos: 'e', color: 'f' }, { x: 3.1, y: 1.4, text: '3/2', pos: 'e', color: 'f' },
      { x: 4.1, y: 1.8, text: '5/3', pos: 'e', color: 'f' }, { x: 5.1, y: 1.45, text: '8/5', pos: 'e', color: 'f' },
      { x: 0.4, y: 0.3, text: 'Fₙ₊₁ / Fₙ alternates above and below φ, closing in', pos: 'e', color: 'r' }],
    caption: 'The ratios of consecutive Fibonacci numbers converge to φ' };
  const fpBinet = { kind: 'pieces', svgTitle: 'Fibonacci numbers sit on the curve phi^n / sqrt 5: F10 = 55 and phi^10/sqrt5 = 55.004', xRange: [0, 11], yRange: [-5, 95], yStep: 10, xLetter: 'n',
    pieces: [
      { fn: (x) => fibPhi ** x / Math.sqrt(5), from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[0, 11]], label: { text: 'y = φⁿ / √5', x: 9.6, y: fibPhi ** 9.6 / Math.sqrt(5), pos: 'w' } },
      ...fibDots((n) => fibF[n - 1], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 'f'),
    ],
    points: [{ x: 10, y: 55, label: 'F₁₀ = 55', pos: 'se' }],
    notes: [{ x: 0.4, y: 85, text: 'φ¹⁰/√5 ≈ 55.004: round it to get F₁₀', pos: 'e', color: 'r' }, { x: 0.4, y: 75, text: 'the ψⁿ/√5 part is always under 1/2', pos: 'e' }],
    caption: 'Fₙ is φⁿ/√5 rounded to the nearest whole number' };
  const conceptIntroFigures = {
    rabbitTable: ciRabbitTable,
  };

  const demoUnits = {
    fibRatios: demoUnitFrame({
      svg: renderFunctionPlotV4(fpFibRatios),
      caption: 'Ratios settling on the golden ratio',
      text: 'Each dot is the ratio F&#8345;&#8330;&#8321;/F&#8345;: 1/1, 2/1, 3/2, 5/3, 8/5, and so on. The ratios jump above and below the dashed level &#966; &#8776; 1.618, and each jump is smaller than the last. By n = 6 the dots sit on the line to the eye; 89/55 = 1.61818&#8230; already agrees with &#966; to three decimal places.',
    }),
    binet: demoUnitFrame({
      svg: renderFunctionPlotV4(fpBinet),
      caption: 'Binet&#8217;s formula without the small term',
      text: 'The dots are F&#8321; to F&#8321;&#8321;; the dashed curve is &#966;&#8319;/&#8730;5 alone, with the &#968;&#8319; term dropped. The dots sit on the curve: at n = 10 the curve gives 55.004 and F&#8321;&#8320; = 55. The dropped part &#968;&#8319;/&#8730;5 is smaller than 1/2 for every n, so rounding &#966;&#8319;/&#8730;5 to the nearest whole number gives F&#8345; exactly.',
    }),
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj7 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-list-position-as-the-index', name: `Reading the list position as the index`, errorAt: 0,
        what: `When the sequence is written from $F_0 = 0$, the terms are counted from $1$ as they stand in the list, and the $k$-th entry is taken to be $F_k$. Every index then comes out one too high.`,
        wrong: [`In $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \\ldots$ the 10th entry is $34$, so $F_{10} = 34$.`],
        right: [`The first entry of that list is $F_0$, so the $k$-th entry is $F_{k-1}$, and the 10th entry is $F_9 = 34$. The value $F_{10}$ is the next one, $21 + 34 = 55$. It is the same in both conventions, since $F_0 = 0$ only adds a term in front of $F_1 = F_2 = 1$.`],
        why: `In the list $1, 1, 2, 3, \\ldots$ that starts at $F_1$, entry number and index agree, and the habit of counting entries is carried over to a list that starts at $F_0$.`,
        check: `Test a small index. $F_3$ must be $2$ in either convention, and Binet's formula with $n = 10$ gives $\\frac{\\phi^{10} - \\psi^{10}}{\\sqrt{5}} = 55$.` },
      { id: 'dividing-the-earlier-term-by-the-later-one', name: `Dividing the earlier term by the later one`, errorAt: 0,
        what: `The ratio of consecutive terms is taken the other way up, smaller over larger, and the number it approaches is taken for the golden ratio.`,
        wrong: [`$$\\frac{F_{10}}{F_{11}} = \\frac{55}{89} \\approx 0.618, \\quad \\text{so } \\phi \\approx 0.618$$`],
        right: [`The ratio is $\\frac{F_{n+1}}{F_n}$, later over earlier.`, `$$\\frac{F_{11}}{F_{10}} = \\frac{89}{55} \\approx 1.618, \\quad \\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$$`, `The reversed ratio approaches $\\frac{1}{\\phi}$, and dividing $\\phi^2 = \\phi + 1$ by $\\phi$ shows that $\\frac{1}{\\phi} = \\phi - 1 \\approx 0.618$.`],
        why: `$0.618$ and $1.618$ share their decimal digits, and both are quoted in connection with the golden ratio. The number $0.618$ also matches the size of $\\psi$, though $\\psi \\approx -0.618$ is negative.`,
        check: `The sequence grows, so a later term divided by an earlier one is greater than $1$. The golden ratio must also satisfy $\\phi^2 = \\phi + 1$: $1.618^2 \\approx 2.618$, while $0.618^2 \\approx 0.382$, not $1.618$.` },
      { id: 'dropping-the-sign-of-the-second-root', name: `Dropping the sign of the second root`, errorAt: 0,
        what: `In Binet's formula the second root is taken as $0.618$, positive, so $\\psi^n$ gets the wrong sign whenever $n$ is odd.`,
        wrong: [`With $\\psi = \\frac{\\sqrt{5} - 1}{2}$, the cube is $\\psi^3 = \\sqrt{5} - 2 \\approx 0.236$, and with $\\phi^3 = 2 + \\sqrt{5}$,
$$F_3 = \\frac{(2 + \\sqrt{5}) - (\\sqrt{5} - 2)}{\\sqrt{5}} = \\frac{4}{\\sqrt{5}} \\approx 1.789$$`],
        right: [`$\\psi = \\frac{1 - \\sqrt{5}}{2} \\approx -0.618$, so $\\psi^3 = 2 - \\sqrt{5} \\approx -0.236$ and
$$F_3 = \\frac{(2 + \\sqrt{5}) - (2 - \\sqrt{5})}{\\sqrt{5}} = \\frac{2\\sqrt{5}}{\\sqrt{5}} = 2$$`],
        why: `$0.618$ is the familiar companion of $\\phi$ (it is $\\frac{1}{\\phi}$), and the minus sign of $\\psi$ is lost when the two are confused. For even $n$ the sign makes no difference, so the slip shows only at odd $n$.`,
        check: `Binet's formula must give a whole number. $\\frac{4}{\\sqrt{5}} \\approx 1.789$ is not one, while $F_3 = 2$ matches the list $1, 1, 2, \\ldots$.` },
      { id: 'taking-the-gcd-of-the-positions-as-the-answer', name: `Taking the GCD of the positions as the answer`, errorAt: 1,
        what: `In $\\gcd(F_m, F_n) = F_{\\gcd(m,n)}$, the GCD of the indices is computed and given as the answer, without looking up the Fibonacci number at that position.`,
        wrong: [`$$\\gcd(F_{12}, F_{18})$$`, `$$= \\gcd(12, 18) = 6$$`],
        right: [`$$\\gcd(F_{12}, F_{18})$$`, `$\\gcd(12, 18) = 6$ is a position, so $\\gcd(F_{12}, F_{18}) = F_6 = 8$. Directly: $F_{12} = 144 = 8 \\cdot 18$ and $F_{18} = 2584 = 8 \\cdot 323$, and $18$ and $323 = 17 \\cdot 19$ share no factor, so $\\gcd(144, 2584) = 8$.`],
        why: `The right-hand side contains a GCD of ordinary integers, and once it is worked out, the outer $F$ is overlooked. The identity mixes values and positions in one line.`,
        check: `The answer must divide both numbers and must itself be a Fibonacci number. $6$ does not divide $2584$, and $6$ does not appear in $1, 1, 2, 3, 5, 8, \\ldots$.` },
    ],
  };
  // TheoremCard data (binet-formula-apply); every fact is from the section text
  const binetApply = {
    header: { kicker: 'Fibonacci sequence', title: 'Binet’s Formula', lede: 'An explicit formula for a recursively defined sequence.' },
    theorem: {
      statement: '$F_n = \\dfrac{\\phi^n - \\psi^n}{\\sqrt{5}}$ with $\\phi = \\dfrac{1 + \\sqrt{5}}{2}$ and $\\psi = \\dfrac{1 - \\sqrt{5}}{2}$.',
      steps: [
        { label: 'Guess a power', text: 'Assume $F_n = x^n$ in $F_n = F_{n-1} + F_{n-2}$: $x^n = x^{n-1} + x^{n-2}$.' },
        { label: 'Characteristic equation', text: '$x^2 = x + 1$, with roots $\\phi$ and $\\psi$.' },
        { label: 'Combine', hit: true, text: 'The recurrence is linear, so $F_n = A\\phi^n + B\\psi^n$; $F_1 = F_2 = 1$ fix $A$ and $B$.' },
        { label: 'Read the growth', text: '$|\\psi| < 1$, so $\\psi^n$ vanishes for large $n$ and $F_n \\approx \\phi^n / \\sqrt{5}$: about $61.8\\%$ growth per step.' },
      ],
      misuse: { label: 'Dropping the sign of the second root',
        text: 'Using $\\psi \\approx +0.618$ gives $F_3 \\approx \\dfrac{4.236 - 0.236}{\\sqrt{5}} \\approx 1.789$, not a whole number. With $\\psi \\approx -0.618$, $F_3 = \\dfrac{4.236 + 0.236}{\\sqrt{5}} = 2$.' },
    },
  };


  // Formula Summary 2026-11-06: replaces the summary table capstoneTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Concept', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'example', label: 'Example / note', kind: 'example' },
    ],
    rows: [
      { name: 'Recurrence', formula: '$F_n = F_{n-1} + F_{n-2} \\quad (n \\geq 3)$', example: '$F_3 = 1 + 1 = 2$; $\\; F_4 = 1 + 2 = 3$',
        sub: 'Each term after the second is the sum of the two before it, from [the definition](!#1).' },
      { name: 'Initial values', formula: '$F_1 = 1, \\quad F_2 = 1$ (an alternative convention starts at $F_0 = 0$)', example: '$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \\ldots$',
        sub: 'Starting at $F_0 = 0$ puts a $0$ in front of the list but leaves every $F_n$ unchanged; [the definition](!#1) compares the two.' },
      { name: 'Characteristic equation', formula: '$x^2 = x + 1$; its roots $\\phi$ and $\\psi$ govern every closed form', example: '$\\phi + \\psi = 1$, $\\; \\phi \\cdot \\psi = -1$',
        sub: "Trying $F_n = x^n$ in the recurrence leads to this quadratic, as the derivation in [Binet's formula](!#3) shows." },
      { name: 'Golden ratio', formula: '$\\displaystyle \\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.6180$, the limit of $\\displaystyle \\frac{F_{n+1}}{F_n}$', example: '$\\displaystyle \\frac{F_6}{F_5} = 1.6, \\quad \\frac{F_{10}}{F_9} \\approx 1.6176$',
        sub: 'Ratios of consecutive terms settle on this number, as [the golden ratio](!#2) shows.' },
      { name: 'Conjugate root', formula: '$\\displaystyle \\psi = \\frac{1 - \\sqrt{5}}{2} \\approx -0.6180$; $|\\psi| < 1$, so $\\psi^n \\to 0$', example: 'explains why the ratios converge to $\\phi$, not to $\\psi$',
        sub: 'The second root of the same quadratic, introduced in [the golden ratio](!#2); its powers shrink toward zero.' },
      { name: "Binet's formula", formula: '$\\displaystyle F_n = \\frac{\\phi^n - \\psi^n}{\\sqrt{5}}$, always an integer despite irrational inputs', example: '$\\displaystyle F_n \\approx \\frac{\\phi^n}{\\sqrt{5}}$ for large $n$',
        sub: "The irrational parts of the two powers cancel exactly; [Binet's formula](!#3) builds it from the two roots." },
      { name: 'Growth rate', formula: 'exponential at rate $\\phi$, roughly $61.8\\%$ growth per step', example: 'faster than every arithmetic sequence, slower than $2^n$',
        sub: "Once $\\psi^n$ has faded, each term is about $\\phi$ times the one before ([Binet's formula](!#3)), so the terms outgrow every [arithmetic sequence](!/algebra/sequences/arithmetic)." },
      { name: 'Lucas sequence', formula: 'same recurrence, $L_1 = 1, \\; L_2 = 3$; Binet form $L_n = \\phi^n + \\psi^n$', example: '$1, 3, 4, 7, 11, 18, 29, 47, 76, \\ldots$',
        sub: 'The same rule from different starting values; [Lucas numbers](!#5) adds the powers of the two roots where Fibonacci subtracts them.' },
      { name: 'Fibonacci–Lucas bridge', formula: '$L_n = F_{n-1} + F_{n+1}$', example: '$L_5 = F_4 + F_6 = 3 + 8 = 11$',
        sub: 'Each Lucas number is the sum of the two Fibonacci numbers on either side of its position, from [Lucas numbers](!#5).' },
    ],
  };

   return {
  props:{
    pageFactData,
    pageTheorems,
    formulaSummaryData,
      binetApply,
    pitfallData,
     sectionsContent,
     introContent,
     obj4Table,
     capstoneTable,
     faqQuestions,
     schemas,
     demoUnits,
     conceptIntroFigures,
     seoData: {
       title: "Fibonacci Sequence: Golden Ratio & Binet | Learn Math Class",
       description: "Learn the Fibonacci sequence: recursive definition, golden ratio limit, Binet's closed-form formula, Cassini's identity, Zeckendorf's theorem, and Lucas numbers.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences/fibonacci",
       name: "Fibonacci Sequence and Golden Ratio"
     },
   }
}
   }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function FibonacciSequencePage({ pageFactData, pageTheorems,  formulaSummaryData,binetApply,  pitfallData,seoData, sectionsContent, introContent, obj4Table, capstoneTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `A pair of young rabbits grows up in a month and from then on produces one new pair every month. How many pairs are there month by month?`,
        content: [
          `This puzzle appears in Leonardo of Pisa's book of 1202, the Liber Abaci, and Leonardo is better known today as Fibonacci. No rabbit ever dies in the puzzle; every new pair follows the same rule.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Counting month by month gives 1, 1, 2, 3, 5, 8 pairs.`,
        content: [
          ciTable('rabbitTable'),
          `Every adult pair of one month is still there the next, and every pair that was already adult a month earlier has just added a young pair.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Each month's total is the sum of the two totals before it.`,
        content: [
          `The pairs alive last month are all still alive, and the pairs alive two months ago are now old enough to have one new pair each: $8 = 5 + 3$.`,
          `Each term after the second is the sum of its two immediate predecessors: $2 = 1 + 1$, $3 = 1 + 2$, $5 = 2 + 3$, $8 = 3 + 5$, and so on. Growth accelerates because each new term absorbs the size of both parents.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **Fibonacci sequence** starts with $1, 1$ and continues by adding the two previous terms: $F_n = F_{n-1} + F_{n-2}$.`,
        formula: [
          `The Fibonacci sequence is defined by a two-term recurrence with two initial values:`,
          `@academic[formula_callout:Fibonacci Recurrence
$$F_1 = 1, \\quad F_2 = 1, \\quad F_n = F_{n-1} + F_{n-2} \\quad (n \\geq 3)$$
/algebra/formulas#fibonacci_recurrence]@`,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
          `The first terms are:`,
          `@academic[formula_callout:Definition
$$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, \\ldots$$]@`,
        ],
        footer: `So the rabbit counts $1, 1, 2, 3, 5, 8$ are $F_1$ to $F_6$.`,
      },
      {
        id: 'kind',
        lead: `The Fibonacci sequence is defined recursively, and it is neither arithmetic nor geometric.`,
        content: [
          `The Fibonacci sequence is neither [arithmetic](!/algebra/sequences/arithmetic) (the differences $0, 1, 1, 2, 3, 5, \\ldots$ are not constant) nor [geometric](!/algebra/sequences/geometric) (the ratios $1, 2, 1.5, 1.\\overline{6}, 1.6, \\ldots$ are not constant either, though they converge).`,
          `To compute any Fibonacci number or list a range of terms, use the [Fibonacci sequence calculator](!/algebra/calculators/sequences/fibonacci-sequence).`,
        ],
      },
      {
        id: 'caveat',
        lead: `Two starting conventions are in use, and they shift every index by one.`,
        content: [
          `An alternative convention starts with $F_0 = 0$: the sequence becomes $0, 1, 1, 2, 3, 5, 8, \\ldots$. The same recurrence applies and every $F_n$ keeps its value — only the list gains a $0$ in front, so each term sits one place later in the list. Both conventions appear in the literature, and the choice is a matter of context. This page uses $F_1 = 1$.`,
          `@academic[pitfall,aside:true,width:35%:Reading the list position as the index
Taking the 10th entry of $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, \\ldots$ as $F_{10}$ gives $F_{10} = 34$. That list starts at $F_0$, so its 10th entry is $F_9 = 34$, and $F_{10} = 55$.
[Read more](!#pitfall-reading-the-list-position-as-the-index)]@`,
          `The two lists differ only by the extra $0$ in front, and that difference matters as soon as a term is called by its number. Binet's formula and the identities in the sections below are all stated in terms of the index $n$ of $F_n$, with $F_1 = F_2 = 1$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the golden ratio, Binet's formula, identities and properties, and the Lucas numbers.`,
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
        link:'',
        content:[
          <NotationSection
            key={'notation-notation'}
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
            sheet={sequencesNotationSheet}
            current={'/algebra/sequences/fibonacci'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-fibRatios'} dangerouslySetInnerHTML={{ __html: demoUnits.fibRatios }} />,
          `The alternation comes from ψ: its powers flip sign while shrinking toward 0.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-binet-formula'} id="binet-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <div key={'unit-binet'} dangerouslySetInnerHTML={{ __html: demoUnits.binet }} />,
          `Growth per step is the factor φ ≈ 1.618, the same φ the ratios converge to.`,
          <DiagramFrame
            key={'obj3-theorem'}
            id="binet-formula-apply"
            title="Binet’s formula, derived and used"
            source="/algebra/sequences/fibonacci"
            before={`The steps from the recurrence to the closed form, and the one sign that must not be dropped.`}
            after={`Two irrational numbers, subtracted and divided by $\\sqrt{5}$, give a whole number every time.`}
          >
            <TheoremCard data={binetApply} variant="apply" theme={theoremTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-cassini-identity'} id="cassini-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <Theorem key={'thm-fibonacci-sums'} id="fibonacci-sums" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2AfterRule3,
          <Theorem key={'thm-fibonacci-gcd'} id="fibonacci-gcd" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2AfterRule3AfterRule4,
          <Theorem key={'thm-zeckendorf-theorem'} id="zeckendorf-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2AfterRule3AfterRule4AfterRule5,
          <DiagramFrame
            key={'feature-matrix-fibonacci-identities-properties-matrix'}
            id="fibonacci-identities-properties-matrix"
            title="Identities and Properties"
            source="/algebra/sequences/fibonacci"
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
          <Theorem key={'thm-lucas-fibonacci'} id="lucas-fibonacci" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule6,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'formula-summary'}
            id="fibonacci-formula-summary"
            title="Fibonacci formulas"
            source="/algebra/sequences/fibonacci"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj6.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-mistakes'}
            id="fibonacci-pitfalls"
            title="Common pitfalls with the Fibonacci sequence"
            source="/algebra/sequences/fibonacci"
            after={sectionsContent.obj7.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Fibonacci Sequence FAQ`,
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
    //     id:'7',
    //     title:sectionsContent.obj7.title,
    //     link:sectionsContent.obj7.link,
    //     content:[
    //       sectionsContent.obj7.content,
    //     ]
    // },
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Fibonacci Sequence</h1>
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
    {/* <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   /> */}
   <br/>
   <Sections sections={factSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}