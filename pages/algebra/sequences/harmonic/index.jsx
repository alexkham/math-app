import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Harmonic sequences are the reciprocals of arithmetic sequences. The page covers the definition and notation, their properties, why the harmonic series diverges, the harmonic mean, and the inequality between the arithmetic, geometric and harmonic means.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="58" x2="70" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="11.0" y="14.0" width="8.0" height="44.0" rx="1" fill="#E6F1FB" stroke="#27500A" stroke-width="0.8"/><rect x="21.0" y="36.0" width="8.0" height="22.0" rx="1" fill="#E6F1FB" stroke="#27500A" stroke-width="0.8"/><rect x="31.0" y="43.333333333333336" width="8.0" height="14.666666666666666" rx="1" fill="#E6F1FB" stroke="#27500A" stroke-width="0.8"/><rect x="41.0" y="47.0" width="8.0" height="11.0" rx="1" fill="#E6F1FB" stroke="#27500A" stroke-width="0.8"/><rect x="51.0" y="49.2" width="8.0" height="8.8" rx="1" fill="#E6F1FB" stroke="#27500A" stroke-width="0.8"/><rect x="61.0" y="50.666666666666664" width="8.0" height="7.333333333333333" rx="1" fill="#E6F1FB" stroke="#27500A" stroke-width="0.8"/><text x="40" y="72" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">1, 1/2, 1/3, 1/4, &#8230;</text></svg>`,
}


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/harmonic')

 const keyWords = [
  "harmonic sequence",
  "harmonic progression",
  "harmonic series",
  "harmonic series divergence",
  "harmonic numbers",
  "harmonic mean",
  "reciprocals of arithmetic sequence",
  "harmonic sequence formula",
  "harmonic mean formula",
  "AM GM HM inequality",
  "mean inequality",
  "Euler Mascheroni constant",
  "harmonic vs geometric series",
  "harmonic sequence examples",
  "sum of harmonic series",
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


// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A harmonic sequence is a sequence whose terms are the reciprocals of an [arithmetic sequence](!/algebra/sequences/arithmetic). If $b_1, b_2, b_3, \\ldots$ is arithmetic with first term $b_1 > 0$ and common difference $d > 0$, then the harmonic sequence is:

// $$a_n = \\frac{1}{b_n} = \\frac{1}{b_1 + (n-1)d}$$

// The simplest example takes $b_n = n$: the reciprocals $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$ form the harmonic sequence of natural number reciprocals. The sequence $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}, \\ldots$ is also harmonic — it comes from the arithmetic sequence $3, 5, 7, 9, \\ldots$ with $b_1 = 3$ and $d = 2$.

// A harmonic sequence is neither arithmetic nor [geometric](!/algebra/sequences/geometric). The differences between consecutive terms are not constant (they decrease), and the ratios are not constant either (they approach $1$ from below). The defining property is that the reciprocals form an arithmetic progression — the structure lives one layer down.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Properties`,
//     content: `Assuming the underlying arithmetic sequence has positive terms and positive common difference, the harmonic sequence is strictly decreasing: each term is smaller than its predecessor because the denominators grow.

// The terms approach zero as $n \\to \\infty$, since the denominators grow without bound. However, the rate of decrease slows — the gap between $\\frac{1}{n}$ and $\\frac{1}{n+1}$ is $\\frac{1}{n(n+1)}$, which itself shrinks as $n$ increases.

// Unlike arithmetic and geometric sequences, harmonic sequences have no closed-form expression for their partial sums. The sum $\\sum_{k=1}^{n} \\frac{1}{k}$ cannot be written as a simple formula in $n$. This absence is not a gap in technique — it is a fundamental property. The partial sums, known as harmonic numbers $H_n$, grow roughly as $\\ln n$ but involve no elementary closed form.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `The Harmonic Series`,
//     content: `The harmonic series is the infinite sum of reciprocals of the natural numbers:

// $$\\sum_{n=1}^{\\infty} \\frac{1}{n} = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\cdots$$

// This series diverges — its partial sums grow without bound, even though the individual terms shrink to zero.

// The proof by grouping (attributed to Oresme, 14th century) is among the most elegant in mathematics. Group the terms after the first as follows:

// $$1 + \\frac{1}{2} + \\left(\\frac{1}{3} + \\frac{1}{4}\\right) + \\left(\\frac{1}{5} + \\frac{1}{6} + \\frac{1}{7} + \\frac{1}{8}\\right) + \\cdots$$

// The first group contains $1$ term summing to at least $\\frac{1}{2}$. The next group contains $2$ terms, each at least $\\frac{1}{4}$, summing to at least $\\frac{1}{2}$. The next contains $4$ terms, each at least $\\frac{1}{8}$, again summing to at least $\\frac{1}{2}$. Each doubling block contributes at least $\\frac{1}{2}$, and there are infinitely many blocks.

// The harmonic series grows slowly — its partial sums approximate $\\ln n + \\gamma$, where $\\gamma \\approx 0.5772$ is the Euler–Mascheroni constant. To reach a partial sum exceeding $10$, you need over $12{,}000$ terms. But slowly is not the same as bounded: the sum eventually surpasses any finite threshold.

// This stands in contrast to the [geometric series](!/algebra/sequences/geometric#6) $\\sum \\frac{1}{2^n}$, which converges to $1$. Both series have terms approaching zero, but geometric terms shrink fast enough (by a constant factor) to keep the total finite. Harmonic terms shrink too slowly. The lesson: terms approaching zero is necessary for convergence but not sufficient.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Harmonic Mean`,
//     content: `The harmonic mean of $n$ positive numbers $a_1, a_2, \\ldots, a_n$ is:

// $$H = \\frac{n}{\\frac{1}{a_1} + \\frac{1}{a_2} + \\cdots + \\frac{1}{a_n}}$$

// For two numbers, this simplifies to:

// $$H = \\frac{2ab}{a + b}$$

// In a harmonic sequence, every term (except the first and last) is the harmonic mean of its two neighbors. This follows from the fact that the reciprocals form an arithmetic sequence: the reciprocal of each term is the [arithmetic mean](!/algebra/sequences/arithmetic#6) of the reciprocals of its neighbors, and taking reciprocals back gives the harmonic mean relationship.

// Inserting $k$ harmonic means between two values $a$ and $b$ reduces to inserting $k$ arithmetic means between $\\frac{1}{a}$ and $\\frac{1}{b}$, then taking reciprocals of all inserted terms.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `The Mean Inequality`,
//     content: `For any set of positive numbers, the three means satisfy:

// $$H \\leq G \\leq A$$

// The harmonic mean is never greater than the [geometric mean](!/algebra/sequences/geometric#7), which is never greater than the arithmetic mean. Equality throughout holds if and only if all numbers are identical.

// For two positive numbers $a$ and $b$:

// $$\\frac{2ab}{a+b} \\leq \\sqrt{ab} \\leq \\frac{a+b}{2}$$

// This chain links the three types of sequences through their associated means. Each mean captures a different notion of "average": arithmetic for additive processes, geometric for multiplicative processes, and harmonic for rates and reciprocals.

// The AM–GM portion of the inequality ($G \\leq A$) is used extensively throughout algebra, particularly in optimization and in proving [inequalities](!/algebra/inequalities). The full three-way chain places the harmonic mean as the lower bound of the trio.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// }

// /algebra/sequences/harmonic — sectionsContent v2
// 3 callouts: obj1 (1), obj4 (1), obj5 (1). obj2/obj3 untouched.

// Concept introduction (section 1, "Definition") — template C, failure
// first. Running instance: 1, 1/2, 1/3, 1/4, 1/5, which fails both the
// arithmetic and the geometric test until its terms are flipped. Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box, formulas
// link, pitfall aside and three passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTestTable = ciTableOpen(['step', 'difference (arithmetic test)', 'ratio (geometric test)', 'reciprocals']) +
  ciRow(['1 → 1/2', '−1/2', '1/2', '1 → 2']) +
  ciRow(['1/2 → 1/3', '−1/6', '2/3', '2 → 3'], { shade: true }) +
  ciRow(['1/3 → 1/4', '−1/12', '3/4', '3 → 4']) +
  ciRow(['1/4 → 1/5', '−1/20', '4/5', '4 → 5'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `A harmonic sequence is a sequence whose terms are the reciprocals of an [arithmetic sequence](!/algebra/sequences/arithmetic). If $b_1, b_2, b_3, \\ldots$ is arithmetic with first term $b_1 > 0$ and common difference $d > 0$, then the harmonic sequence is:

@academic[formula_callout:General Term (Harmonic Sequence)
$$a_n = \\frac{1}{b_n} = \\frac{1}{b_1 + (n-1)d}$$
/algebra/formulas#general_term_harmonic_sequence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The simplest example takes $b_n = n$: the reciprocals $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$ form the harmonic sequence of natural number reciprocals. The sequence $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}, \\ldots$ is also harmonic — it comes from the arithmetic sequence $3, 5, 7, 9, \\ldots$ with $b_1 = 3$ and $d = 2$.

@academic[pitfall,aside:true,width:35%:Using a common difference of the terms
Treating $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\ldots$ as arithmetic with $d = \\frac{1}{5} - \\frac{1}{3} = -\\frac{2}{15}$ gives $a_{10} = \\frac{1}{3} + 9 \\cdot \\left(-\\frac{2}{15}\\right) = -\\frac{13}{15}$. The difference $d = 2$ belongs to the denominators: $b_{10} = 3 + 9 \\cdot 2 = 21$, so $a_{10} = \\frac{1}{21}$.
[Read more](!#pitfall-using-a-common-difference-of-the-terms)]@

A harmonic sequence is neither arithmetic nor [geometric](!/algebra/sequences/geometric). The differences between consecutive terms are not constant (they decrease), and the ratios are not constant either (they approach $1$ from below). The defining property is that the reciprocals form an arithmetic progression — the structure lives one layer down.`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Harmonic Sequence Notation`,
      lead:`Two letters for one sequence — the terms and the arithmetic layer under them — and one letter doing two different jobs.`,
      inherited:`The subscript as position, the brace form and sigma are set out at [sequence notation](!/algebra/sequences/arithmetic#notation); $\\ln n$ follows [logarithm notation](!/algebra/logarithms/common-natural#notation).`,
      entries:[
        {
          id:'reciprocal-term',
          tex:`$a_n = \\dfrac{1}{b_n}$`,
          read:`a sub n is one over b sub n`,
          means:`Two sequences on one page: $b_n$ is the arithmetic one, with its own $b_1$ and common difference $d$; $a_n$ is the harmonic one built from it. The $d$ belongs to the $b$'s.`,
          cases:`The $a$'s themselves have no common difference: $\\frac{1}{5} - \\frac{1}{3} \\neq \\frac{1}{7} - \\frac{1}{5}$.`,
          confusedWith:`Applying $d$ to the terms directly — for $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\ldots$ it predicts $a_{10} = -\\frac{13}{15}$ instead of $\\frac{1}{21}$.`,
        },
        {
          id:'harmonic-number',
          tex:`$H_n = \\sum_{k=1}^{n} \\dfrac{1}{k}$`,
          read:`H sub n — the n-th harmonic number`,
          means:`A partial sum of the harmonic series. No closed form exists; $H_n \\approx \\ln n + \\gamma$, with $\\gamma \\approx 0.5772$ ([section 3](!#3)).`,
          cases:`The full series $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ diverges, so there is no finite $H_\\infty$ — unlike the geometric $S$.`,
          alsoWritten:`$1 + \\frac{1}{2} + \\cdots + \\frac{1}{n}$.`,
          confusedWith:`The harmonic mean $H$ — same letter, no subscript.`,
        },
        {
          id:'harmonic-mean',
          tex:`$H = \\dfrac{n}{\\frac{1}{a_1} + \\cdots + \\frac{1}{a_n}}$`,
          read:`H, the harmonic mean`,
          means:`The reciprocal of the average of the reciprocals; for two numbers, $H = \\frac{2ab}{a + b}$. Each inner term of a harmonic sequence is the harmonic mean of its neighbours ([section 4](!#4)).`,
          cases:`For positive numbers $H \\leq G \\leq A$ — see the [geometric mean](!/algebra/sequences/geometric#notation).`,
          confusedWith:`$H_n$. A subscript means a sum of reciprocals; no subscript means a mean.`,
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
    title: `Properties`,
    content: `Assuming the underlying arithmetic sequence has positive terms and positive common difference, the harmonic sequence is strictly decreasing: each term is smaller than its predecessor because the denominators grow.

The terms approach zero as $n \\to \\infty$, since the denominators grow without bound. However, the rate of decrease slows — the gap between $\\frac{1}{n}$ and $\\frac{1}{n+1}$ is $\\frac{1}{n(n+1)}$, which itself shrinks as $n$ increases.

@academic[fact,id:harmonic-no-closed-sum:Harmonic sums have no closed formula
Every common sequence seems to have a sum formula. Arithmetic and geometric sums collapse by pairing or by multiplying by $r$. Sums of reciprocals do not collapse this way; $1 + \\frac{1}{2} + \\cdots + \\frac{1}{n}$ is only approximated, by about $\\ln n + 0.577$.
---
builton: Harmonic sequence | /algebra/definitions#harmonic_sequence
summary: No simple formula for $\\sum \\frac{1}{b_1 + (k - 1)d}$.]@

The sum $\\sum_{k=1}^{n} \\frac{1}{k}$ cannot be written as a simple formula in $n$. This absence is not a gap in technique — it is a fundamental property. The partial sums, known as harmonic numbers $H_n$, grow roughly as $\\ln n$ but involve no elementary closed form.


Written as reduced fractions, the first harmonic numbers are $H_1 = 1$, $H_2 = \\frac{3}{2}$, $H_3 = \\frac{11}{6}$, $H_4 = \\frac{25}{12}$, $H_5 = \\frac{137}{60}$ and $H_6 = \\frac{49}{20}$. The numerators and denominators follow no visible pattern, and they grow quickly: already $H_{10} = \\frac{7381}{2520}$. Each value has to be built by adding one more fraction to the one before.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `The Harmonic Series`,
    content: `The harmonic series is the infinite sum of reciprocals of the natural numbers:

@academic[formula_callout:The Harmonic Series
$$\\sum_{n=1}^{\\infty} \\frac{1}{n} = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\cdots$$]@

`,
  contentAfterRule3: `

The proof by grouping (attributed to Oresme, 14th century) is among the most elegant in mathematics. Group the terms after the first as follows:

@academic[formula_callout:The Harmonic Series
$$1 + \\frac{1}{2} + \\left(\\frac{1}{3} + \\frac{1}{4}\\right) + \\left(\\frac{1}{5} + \\frac{1}{6} + \\frac{1}{7} + \\frac{1}{8}\\right) + \\cdots$$]@

The first group contains $1$ term summing to at least $\\frac{1}{2}$. The next group contains $2$ terms, each at least $\\frac{1}{4}$, summing to at least $\\frac{1}{2}$. The next contains $4$ terms, each at least $\\frac{1}{8}$, again summing to at least $\\frac{1}{2}$. Each doubling block contributes at least $\\frac{1}{2}$, and there are infinitely many blocks.`,
    afterProof: `
The harmonic series grows slowly — its partial sums approximate $\\ln n + \\gamma$, where $\\gamma \\approx 0.5772$ is the Euler–Mascheroni constant. To reach a partial sum exceeding $10$, you need over $12{,}000$ terms. But slowly is not the same as bounded: the sum eventually surpasses any finite threshold.

This stands in contrast to the [geometric series](!/algebra/sequences/geometric#6) $\\sum \\frac{1}{2^n}$, which converges to $1$. Both series have terms approaching zero, but geometric terms shrink fast enough (by a constant factor) to keep the total finite. Harmonic terms shrink too slowly.

@academic[fact,id:terms-to-zero-not-enough:Terms going to 0 do not make a series converge
Adding smaller and smaller numbers seems bound to give a finite total. The harmonic series has terms $\\frac{1}{n} \\to 0$, yet its sum is infinite. Terms tending to $0$ is required for convergence, but it is not enough.
---
builton: Series | /algebra/definitions#series
summary: $a_n \\to 0$ does not imply $\\sum a_n$ converges.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Harmonic Mean`,
    content: `The harmonic mean of $n$ positive numbers $a_1, a_2, \\ldots, a_n$ is:

@academic[formula_callout:Harmonic Mean
$$H = \\frac{n}{\\frac{1}{a_1} + \\frac{1}{a_2} + \\cdots + \\frac{1}{a_n}}$$
/algebra/formulas#harmonic_mean]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

For two numbers, this simplifies to:

@academic[formula_callout:Harmonic Mean
$$H = \\frac{2ab}{a + b}$$]@

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Averaging the terms instead of their reciprocals
Taking the term between $\\frac{1}{3}$ and $\\frac{1}{7}$ as their average gives $\\frac{1}{2}\\left(\\frac{1}{3} + \\frac{1}{7}\\right) = \\frac{5}{21}$, and $3, \\frac{21}{5}, 7$ is not arithmetic. Averaging the reciprocals $3$ and $7$ gives $5$, so the term is $\\frac{1}{5}$.
[Read more](!#pitfall-averaging-the-terms-instead-of-their-reciprocals)]@

This follows from the fact that the reciprocals form an arithmetic sequence: the reciprocal of each term is the [arithmetic mean](!/algebra/sequences/arithmetic#6) of the reciprocals of its neighbors, and taking reciprocals back gives the harmonic mean relationship.

Inserting $k$ harmonic means between two values $a$ and $b$ reduces to inserting $k$ arithmetic means between $\\frac{1}{a}$ and $\\frac{1}{b}$, then taking reciprocals of all inserted terms.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `The Mean Inequality`,
    content: `For any set of positive numbers, the three means satisfy:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The harmonic mean is never greater than the [geometric mean](!/algebra/sequences/geometric#7), which is never greater than the arithmetic mean. Equality throughout holds if and only if all numbers are identical.

For two positive numbers $a$ and $b$:


This chain links the three types of sequences through their associated means. Each mean captures a different notion of "average": arithmetic for additive processes, geometric for multiplicative processes, and harmonic for rates and reciprocals.

@academic[pitfall,aside:true,width:35%:Averaging speeds with the arithmetic mean
Averaging $60$ km/h out and $40$ km/h back over the same distance as $\\frac{60 + 40}{2} = 50$ km/h is too high: $120$ km each way takes $2 + 3 = 5$ hours for $240$ km, so $48$ km/h. That is the harmonic mean $\\frac{2 \\cdot 60 \\cdot 40}{60 + 40} = 48$.
[Read more](!#pitfall-averaging-speeds-with-the-arithmetic-mean)]@

Rates are the typical setting for the harmonic mean. When a trip is split into equal distances covered at different speeds, the time for each part is the distance divided by the speed, so the total time adds up reciprocals of the speeds. The average speed of the whole trip is the total distance divided by that total time.

The AM–GM portion of the inequality ($G \\leq A$) is used extensively throughout algebra, particularly in optimization and in proving [inequalities](!/algebra/inequalities). The full three-way chain places the harmonic mean as the lower bound of the trio.`,
    before: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page in three families. Each family has a line linking to the sections it comes from, and each formula a short note on what it means. The buttons above the cards show one family at a time.

The first card holds the general term, the reciprocal of an arithmetic sequence, next to the harmonic series, whose terms shrink to zero while the sum keeps growing. The second gives the harmonic mean, for any number of values and for two. The third places it in the chain of means: harmonic, then geometric, then arithmetic, from smallest to largest.`,
    before: ``,
    after: `The three cards hang together through reciprocals. Taking reciprocals turns the harmonic sequence back into an arithmetic one, and the harmonic mean is the reciprocal of the average of the reciprocals of the values.`,
    link: '',
  },
  obj6: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again with harmonic sequences, the harmonic series and the harmonic mean. Three of them are marked where they happen in the sections above; the fourth is the misreading that the section on the harmonic series answers. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Three of the four slips work with the terms where they should work with their reciprocals. A harmonic sequence is arithmetic only in its denominators, so differences, means and the next term are all found there, and an average speed over equal distances is the harmonic mean of the speeds. The fourth concerns the series: its terms shrink to $0$, yet the grouping argument shows that its partial sums pass every bound.`,
    link: '',
  },
}



const introContent = {
  id: 'intro',
  title: `Reciprocals of Arithmetic Progressions`,
  content: `A harmonic sequence is what you get when you take the reciprocals of an arithmetic sequence. The structure is inherited — the spacing of the original arithmetic progression determines everything — but the behavior is fundamentally different. Harmonic sequences have no closed-form partial sums, and the simplest harmonic series diverges despite its terms shrinking to zero.`,
}

// FAQ pass 2026-10-31: kept the three existing questions. Added H_n never
// an integer (fact box under "Properties"), how slowly the series passes 10
// and the series without the digit 9 (a sentence and a fact box under "The
// Harmonic Series"), and G^2 = AH (the three-means figure card under "The
// Mean Inequality").
const faqQuestions = {
  obj1: {
    question: "How can the harmonic series diverge when its terms shrink to zero?",
    answer: "Because terms shrinking to zero is necessary for convergence but not sufficient. The terms $\\frac{1}{n}$ do approach zero, yet they do so slowly enough that the running total still grows without bound. A geometric series with $|r| < 1$ shrinks fast enough to converge; the harmonic series sits just on the wrong side of that threshold.",
    sectionId: "3"
  },
  obj2: {
    question: "Is there a formula for $1 + \\frac{1}{2} + \\frac{1}{3} + \\cdots + \\frac{1}{n}$?",
    answer: "No elementary one exists, and that is a genuine mathematical fact rather than a gap in technique. Unlike arithmetic and geometric sequences, harmonic partial sums have no closed form in $n$. They are called harmonic numbers, written $H_n$, and they grow roughly like $\\ln n$, but no simple algebraic expression captures them exactly.",
    sectionId: "2"
  },
  obj3: {
    question: "Which of the three means should you use?",
    answer: "It depends on what the quantities do. Arithmetic mean suits additive processes, geometric mean suits multiplicative ones such as growth rates, and harmonic mean suits rates and reciprocals, like averaging speeds over equal distances. They are ordered $H \\leq G \\leq A$ for positive numbers, with all three equal only when every number is identical.",
    sectionId: "5"
  },
  obj4: {
    question: "Is a harmonic number ever a whole number?",
    answer: "Only $H_1 = 1$; for every $n \\geq 2$, $H_n$ is not an integer. Put the terms over their least common denominator: the term $\\frac{1}{2^k}$, where $2^k$ is the largest power of $2$ up to $n$, is the only one that gets an odd numerator, so the total numerator is odd while the denominator is even. The first values $\\frac{3}{2}, \\frac{11}{6}, \\frac{25}{12}, \\frac{137}{60}$ all show it.",
    sectionId: "2"
  },
  obj5: {
    question: "How many terms of the harmonic series does it take to pass 10?",
    answer: "More than $12{,}000$: the partial sums first exceed $10$ at $n = 12{,}367$. Since $H_n$ grows like $\\ln n + \\gamma$, with $\\gamma \\approx 0.5772$, reaching $10$ needs $n$ near $e^{10 - 0.5772}$, which is about $12{,}370$. Each further unit of sum multiplies the number of terms by about $e \\approx 2.7$, yet the total still passes every bound in the end.",
    sectionId: "3"
  },
  obj6: {
    question: "Does the harmonic series converge if every term with a 9 is removed?",
    answer: "Yes. Dropping each term whose denominator contains the digit $9$ leaves a sum of about $22.92$. There are $8 \\cdot 9^{d-1}$ numbers with $d$ digits and no $9$, each giving a term at most $\\frac{1}{10^{d-1}}$, so the $d$-digit block adds at most $8 \\cdot 0.9^{d-1}$. Those bounds form a geometric series with total $80$, which caps the whole sum. Almost every large number contains a $9$, so most terms are gone.",
    sectionId: "3"
  },
  obj7: {
    question: "How is the geometric mean related to the arithmetic and harmonic means?",
    answer: "For two positive numbers it is exactly the geometric mean of the other two: $G^2 = A \\cdot H$. Multiplying $A = \\frac{a + b}{2}$ by $H = \\frac{2ab}{a + b}$ cancels the $a + b$ and leaves $ab = G^2$. At $a = 1$, $b = 4$ the means are $A = 2.5$, $G = 2$ and $H = 1.6$, and $2.5 \\cdot 1.6 = 4 = 2^2$. For three or more numbers the identity fails in general.",
    sectionId: "5"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Harmonic Sequences and Series",
    "description": "Learn harmonic sequences: definition as reciprocals of arithmetic progressions, divergence of the harmonic series, harmonic mean, and the AM-GM-HM inequality.",
    "url": "https://www.learnmathclass.com/algebra/sequences/harmonic",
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
      "name": "Harmonic Sequences"
    },
    "teaches": [
      "Definition of a harmonic sequence as reciprocals of an arithmetic progression",
      "Properties of harmonic sequences and absence of closed-form partial sums",
      "Divergence of the harmonic series and Oresme's grouping proof",
      "Harmonic numbers and their logarithmic growth rate",
      "Harmonic mean for two and for n positive numbers",
      "The mean inequality H less than or equal to G less than or equal to A"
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
        "name": "Harmonic Sequences",
        "item": "https://www.learnmathclass.com/algebra/sequences/harmonic"
      }
    ]
  },
}

  const haH = (n) => { let s = 0; for (let k = 1; k <= Math.round(n); k++) s += 1 / k; return s; };
  const haDots = Array.from({ length: 16 }, (_, i) => ({ fn: haH, from: i + 1, to: i + 1, ends: ['closed', 'closed'], color: 'f' }));
  const haSteps = [0, 1, 2].map((k) => ({ fn: () => 1 + (k + 1) / 2, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[2 ** (k + 1), 2 ** (k + 2)]], label: { text: '≥ ' + (1 + (k + 1) / 2), x: 3 * 2 ** k, y: 1 + (k + 1) / 2, pos: 's' } }));
  const fpHarmonicGrowth = { kind: 'pieces', svgTitle: 'Partial sums of the harmonic series keep climbing: at least 1.5, 2, 2.5, 3 by n = 2, 4, 8, 16', xRange: [0, 17], yRange: [0, 4], xStep: 2, xLetter: 'n',
    pieces: [
      { fn: () => 1, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0, 17]], label: { text: '1/2 + 1/4 + 1/8 + … stops at 1', x: 16.8, y: 1, pos: 'sw' } },
      ...haSteps, ...haDots,
    ],
    notes: [{ x: 0.5, y: 3.7, text: 'blue: Hₙ = 1 + 1/2 + … + 1/n', pos: 'e', color: 'f' }, { x: 0.5, y: 3.35, text: 'amber: each doubling block adds at least 1/2', pos: 'e', color: 'r' }],
    caption: 'The harmonic sums never level off, unlike the geometric sum' };
  const fpMeans = { kind: 'pieces', svgTitle: 'For a = 1 and b = x: H = 2x/(1+x) <= G = sqrt x <= A = (1+x)/2, equal only at x = 1', xRange: [0, 9], yRange: [0, 5], xLetter: 'b',
    pieces: [
      { fn: (x) => (1 + x) / 2, from: 0, to: 9, ends: [null, null], color: 'g', label: { text: 'A = (1 + b)/2', x: 6, y: 3.5, pos: 'nw' } },
      { fn: (x) => Math.sqrt(x), from: 0, to: 9, ends: [null, null], color: 'f', label: { text: 'G = √b', x: 8, y: Math.sqrt(8), pos: 'se' } },
      { fn: (x) => 2 * x / (1 + x), from: 0, to: 9, ends: [null, null], color: 'r', label: { text: 'H = 2b/(1 + b)', x: 8.9, y: 1.8, pos: 'sw' } },
    ],
    points: [{ x: 1, y: 1, label: 'all equal at b = 1', pos: 'se' }, { x: 4, y: 2.5 }, { x: 4, y: 2 }, { x: 4, y: 1.6 }],
    vlines: [{ x: 4 }],
    notes: [{ x: 4.15, y: 0.5, text: 'b = 4: H = 1.6, G = 2, A = 2.5', pos: 'e', color: 'r' }],
    caption: 'With a = 1: H ≤ G ≤ A for every b, with equality only at b = 1' };
  const conceptIntroFigures = {
    testTable: ciTestTable,
  };

  const demoUnits = {
    harmonicGrowth: demoUnitFrame({
      svg: renderFunctionPlotV4(fpHarmonicGrowth),
      caption: 'Oresme&#8217;s blocks on the partial sums',
      text: 'The dots are the partial sums H&#8345; for n = 1 to 16. The amber dashes are the grouping bounds: one block of terms brings the sum to at least 1.5 by n = 2, the next block to at least 2 by n = 4, then at least 2.5 by n = 8. Every doubling of n adds at least another 1/2, so the dots keep climbing past any level. The geometric sum 1/2 + 1/4 + 1/8 + &#8230; never passes the dashed line at 1.',
    }),
    means: demoUnitFrame({
      svg: renderFunctionPlotV4(fpMeans),
      caption: 'Three means of 1 and b',
      text: 'Fix a = 1 and let b vary. The three curves are the arithmetic mean (1 + b)/2, the geometric mean &#8730;b and the harmonic mean 2b/(1 + b). They meet at b = 1, where both numbers are equal. Everywhere else they come in the same order, H below G below A: at b = 4 the dashed line reads 1.6, 2 and 2.5.',
    }),
  };

  const meanOrderLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Three averages, one fixed order',
    preface: 'For any set of positive numbers the three means always line up the same way: the harmonic mean never exceeds the geometric mean, which never exceeds the arithmetic mean.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Equality only when all numbers are equal',
    conclusion: 'The chain becomes equality throughout exactly when all the numbers are identical. The $G \\leq A$ part is used extensively in optimization and in proving [inequalities](!/algebra/inequalities).',
    axis: { top: 'largest', label: 'size of the mean', bottom: 'smallest' },
    levels: [
      { id: 'a', name: '[Arithmetic mean](!/algebra/sequences/arithmetic)', sub: '$\\frac{a+b}{2}$ — additive processes' },
      { id: 'g', name: '[Geometric mean](!/algebra/sequences/geometric#7)', sub: '$\\sqrt{ab}$ — multiplicative processes' },
      { id: 'h', name: 'Harmonic mean', sub: '$\\frac{2ab}{a+b}$ — rates and reciprocals' },
    ],
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-a-common-difference-of-the-terms', name: `Using a common difference of the terms`, errorAt: 1,
        what: `The terms of a harmonic sequence are treated as an arithmetic sequence: a common difference is read off from the first two terms, and the formula $a_n = a_1 + (n-1)d$ is applied to the terms themselves instead of to their reciprocals.`,
        wrong: [`For $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\ldots$,`, `$$d = \\frac{1}{5} - \\frac{1}{3} = -\\frac{2}{15},$$
$$a_{10} = \\frac{1}{3} + 9 \\cdot \\left(-\\frac{2}{15}\\right) = -\\frac{13}{15}$$`],
        right: [`For $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\ldots$,`, `The arithmetic sequence is the denominators $3, 5, 7, \\ldots$, with $b_1 = 3$ and $d = 2$.`, `$$b_{10} = 3 + 9 \\cdot 2 = 21, \\quad a_{10} = \\frac{1}{b_{10}} = \\frac{1}{21}$$`],
        why: `The general-term formula of an arithmetic sequence is the one most practised, and the difference is taken of whatever numbers are written down, not of their reciprocals.`,
        check: `Compute a second difference. $\\frac{1}{7} - \\frac{1}{5} = -\\frac{2}{35}$, which is not $-\\frac{2}{15}$, so the terms are not arithmetic. A negative answer is also impossible here: every term of this sequence is a positive fraction.` },
      { id: 'concluding-convergence-from-shrinking-terms', name: `Concluding convergence from shrinking terms`, errorAt: 0,
        what: `Because the terms $\\frac{1}{n}$ approach zero, the harmonic series is taken to add up to some finite total.`,
        wrong: [`$\\frac{1}{n} \\to 0$, so the later additions become negligible and the partial sums settle at a limit.`],
        right: [`Group the terms as in the grouping proof. The block from $\\frac{1}{2^k + 1}$ to $\\frac{1}{2^{k+1}}$ has $2^k$ terms, each at least $\\frac{1}{2^{k+1}}$, so it adds at least $\\frac{1}{2}$:
$$H_{2^k} \\geq 1 + \\frac{k}{2}$$`, `The partial sums pass every bound, so the series diverges.`],
        why: `For the geometric series, terms that shrink to zero go together with a finite sum, and the condition that the terms approach zero gets mistaken for a test that settles convergence.`,
        check: `Put in a size. With $k = 20$ the bound gives $H_{2^{20}} \\geq 11$, so the first $1{,}048{,}576$ terms already add up to more than $10$, and the next blocks keep adding at least $\\frac{1}{2}$ each.` },
      { id: 'averaging-the-terms-instead-of-their-reciprocals', name: `Averaging the terms instead of their reciprocals`, errorAt: 1,
        what: `The term between two neighbours in a harmonic sequence, or a harmonic mean between two values, is found by averaging the two values directly, as in an arithmetic sequence.`,
        wrong: [`Between $\\frac{1}{3}$ and $\\frac{1}{7}$,`, `$$\\frac{1}{2}\\left(\\frac{1}{3} + \\frac{1}{7}\\right) = \\frac{1}{2} \\cdot \\frac{10}{21} = \\frac{5}{21}$$`],
        right: [`Between $\\frac{1}{3}$ and $\\frac{1}{7}$,`, `Average the reciprocals $3$ and $7$, then take the reciprocal back.`, `$$\\frac{3 + 7}{2} = 5, \\quad \\text{so the term is } \\frac{1}{5}$$`, `The two-number formula gives the same: $H = \\frac{2 \\cdot \\frac{1}{3} \\cdot \\frac{1}{7}}{\\frac{1}{3} + \\frac{1}{7}} = \\frac{\\frac{2}{21}}{\\frac{10}{21}} = \\frac{1}{5}$.`],
        why: `The rule "a term is the average of its neighbours" is true for arithmetic sequences and is carried over without the step down to the reciprocals.`,
        check: `Take reciprocals of the three terms; they must form an arithmetic sequence. $3, 5, 7$ does, with difference $2$. The wrong answer gives $3, \\frac{21}{5}, 7$, with differences $\\frac{6}{5}$ and $\\frac{14}{5}$.` },
      { id: 'averaging-speeds-with-the-arithmetic-mean', name: `Averaging speeds with the arithmetic mean`, errorAt: 1,
        what: `Two speeds held over equal distances are averaged with the arithmetic mean, as if the trip spent equal time at each speed.`,
        wrong: [`$60$ km/h out and $40$ km/h back over the same road,`, `$$\\frac{60 + 40}{2} = 50$$`],
        right: [`$60$ km/h out and $40$ km/h back over the same road,`, `Take the distance as $120$ km each way. The trip out takes $\\frac{120}{60} = 2$ hours and the trip back $\\frac{120}{40} = 3$ hours, so $240$ km take $5$ hours:
$$\\frac{240}{5} = 48 = \\frac{2 \\cdot 60 \\cdot 40}{60 + 40}$$`, `The average speed is the harmonic mean, $48$ km/h, whatever the distance.`],
        why: `The arithmetic mean is the everyday meaning of "average", and it is right when equal times are spent at each speed. With equal distances, more time is spent at the slower speed, which pulls the average down.`,
        check: `Work out the total time from the claimed average. At $50$ km/h, $240$ km would take $4.8$ hours, but the two legs actually take $5$ hours.` },
    ],
  };
  // ScopeCard data (terms-to-zero-scope); every fact is from the section text
  const termsToZeroScope = {
    header: { kicker: 'Harmonic series', title: 'Terms to zero, sum to what?', lede: 'Terms approaching zero is necessary for convergence but not sufficient.' },
    rule: { name: 'Convergence', expr: '$\\displaystyle\\sum a_n$ converges', condition: 'the terms must approach $0$, and must shrink fast enough' },
    inside: { title: 'Converges', items: [
      { id: 'geo', expr: '$\\displaystyle\\sum \\frac{1}{2^n} = 1$', why: 'Geometric terms shrink by a constant factor: fast enough to keep the total finite.' },
    ] },
    outside: { title: 'Diverges', items: [
      { id: 'harm', expr: '$\\displaystyle\\sum_{n=1}^{\\infty} \\frac{1}{n}$', why: 'The terms shrink to zero, but too slowly: each doubling block of terms adds at least $\\frac{1}{2}$, and there are infinitely many blocks.' },
    ] },
    edgeCases: { badge: 'How slowly', items: [
      { id: 'slow', marker: '$\\ln n + \\gamma$', body: 'The partial sums approximate $\\ln n + \\gamma$ with $\\gamma \\approx 0.5772$; passing $10$ takes over $12{,}000$ terms.' },
    ] },
  };


  // Formula Summary 2026-11-05: the page's own formula boxes, unchanged.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'sequence', name: 'Sequence and series', sub: 'The terms, from [the definition](!#1), and their sum, from [the harmonic series](!#3).', pairs: [
        [{ formula: '$\\displaystyle a_n = \\frac{1}{b_n} = \\frac{1}{b_1 + (n-1)d}$', text: 'Each term is the reciprocal of a term of an arithmetic sequence.' },
         { formula: '$\\displaystyle \\sum_{n=1}^{\\infty} \\frac{1}{n} = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\cdots$', text: 'The terms shrink to zero, yet the sum grows without bound.' }],
      ] },
      { id: 'mean', name: 'Harmonic mean', sub: 'The average that suits rates, from [harmonic mean](!#4).', pairs: [
        [{ formula: '$\\displaystyle H = \\frac{n}{\\frac{1}{a_1} + \\frac{1}{a_2} + \\cdots + \\frac{1}{a_n}}$', text: 'The number of values over the sum of their reciprocals.' },
         { formula: '$\\displaystyle H = \\frac{2ab}{a + b}$', text: 'The same mean for two numbers.' }],
      ] },
      { id: 'inequality', name: 'Mean inequality', sub: 'How the three means compare, from [the mean inequality](!#5).', pairs: [
        [{ formula: '$H \\leq G \\leq A$', text: 'The harmonic mean is never larger than the geometric mean, which is never larger than the arithmetic mean.' },
         { formula: '$\\displaystyle \\frac{2ab}{a+b} \\leq \\sqrt{ab} \\leq \\frac{a+b}{2}$', text: 'The same chain written out for two positive numbers.' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Oresme's proof that the harmonic series diverges" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'The series $1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\cdots$ diverges' },
    steps: [
      { math: '$1 + \\frac{1}{2}$', tag: '1 term', why: 'After the first term, the first group holds $1$ term, summing to at least $\\frac{1}{2}$' },
      { math: '$+ \\left(\\frac{1}{3} + \\frac{1}{4}\\right)$', tag: '2 terms', why: 'Each term is at least $\\frac{1}{4}$, so the group sums to at least $\\frac{1}{2}$' },
      { math: '$+ \\left(\\frac{1}{5} + \\frac{1}{6} + \\frac{1}{7} + \\frac{1}{8}\\right)$', tag: '4 terms', why: 'Each term is at least $\\frac{1}{8}$, so again at least $\\frac{1}{2}$' },
      { math: '$+ \\cdots$', tag: 'key step', key: true, why: 'Each doubling block contributes at least $\\frac{1}{2}$, and there are infinitely many blocks' },
    ],
    conclusion: { text: 'The harmonic series diverges', say: 'Its partial sums grow without bound, even though the individual terms shrink to zero.' },
  };

  return {
  props:{
    pageTheorems,
    proofStepsData,
    formulaSummaryData,
      termsToZeroScope,
    pitfallData,
    meanOrderLevels,
     sectionsContent,
     introContent,
     faqQuestions,
     schemas,
     demoUnits,
     conceptIntroFigures,
     seoData: {
       title: "Harmonic Sequences, Series & Harmonic Mean | Learn Math Class",
       description: "Learn harmonic sequences: definition as reciprocals of arithmetic progressions, divergence of the harmonic series, harmonic mean, and the AM-GM-HM inequality.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences/harmonic",
       name: "Harmonic Sequences and Series"
     },
   }
}
   }

const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function HarmonicSequencesPage({ pageTheorems,  proofStepsData, formulaSummaryData,termsToZeroScope,  pitfallData,meanOrderLevels, seoData, sectionsContent, introContent, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The list 1, 1/2, 1/3, 1/4, 1/5, … looks orderly. Is it arithmetic, or geometric?`,
        content: [
          `Those are the two families met so far: a constant step, or a constant ratio. One of them should fit.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Neither test passes: the differences keep shrinking and the ratios creep toward 1.`,
        content: [
          ciTable('testTable'),
          `The first two columns change at every step, so the list is neither arithmetic nor geometric — yet the last column is perfectly regular.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Flip every term and the pattern appears: the reciprocals 1, 2, 3, 4, 5 go up by 1 each time.`,
        content: [
          `A harmonic sequence is neither arithmetic nor [geometric](!/algebra/sequences/geometric). The differences between consecutive terms are not constant (they decrease), and the ratios are not constant either (they approach $1$ from below). The defining property is that the reciprocals form an arithmetic progression — the structure lives one layer down.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **harmonic sequence** is a sequence whose terms are the reciprocals of the terms of an [arithmetic sequence](!/algebra/sequences/arithmetic).`,
        formula: [
          `A harmonic sequence is a sequence whose terms are the reciprocals of an [arithmetic sequence](!/algebra/sequences/arithmetic). If $b_1, b_2, b_3, \\ldots$ is arithmetic with first term $b_1 > 0$ and common difference $d > 0$, then the harmonic sequence is:`,
          `@academic[formula_callout:General Term (Harmonic Sequence)
$$a_n = \\frac{1}{b_n} = \\frac{1}{b_1 + (n-1)d}$$
/algebra/formulas#general_term_harmonic_sequence]@`,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
        ],
        footer: `So $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$ is harmonic: its reciprocals $1, 2, 3, 4, \\ldots$ form an arithmetic sequence with $d = 1$.`,
      },
      {
        id: 'kind',
        lead: `A harmonic sequence is an arithmetic sequence seen through reciprocals.`,
        content: [
          `The simplest example takes $b_n = n$: the reciprocals $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$ form the harmonic sequence of natural number reciprocals. The sequence $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}, \\ldots$ is also harmonic — it comes from the arithmetic sequence $3, 5, 7, 9, \\ldots$ with $b_1 = 3$ and $d = 2$.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The common difference belongs to the denominators, not to the terms themselves.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Using a common difference of the terms
Treating $\\frac{1}{3}, \\frac{1}{5}, \\frac{1}{7}, \\ldots$ as arithmetic with $d = \\frac{1}{5} - \\frac{1}{3} = -\\frac{2}{15}$ gives $a_{10} = \\frac{1}{3} + 9 \\cdot \\left(-\\frac{2}{15}\\right) = -\\frac{13}{15}$. The difference $d = 2$ belongs to the denominators: $b_{10} = 3 + 9 \\cdot 2 = 21$, so $a_{10} = \\frac{1}{21}$.
[Read more](!#pitfall-using-a-common-difference-of-the-terms)]@`,
          `The arithmetic sequence underneath must also never hit $0$, since $\\frac{1}{0}$ is undefined. What happens when the terms are added up is the subject of [the harmonic series](!/algebra/sequences/harmonic#3).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the properties of harmonic sequences, the harmonic series, the harmonic mean, and the inequality between the means.`,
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
            current={'/algebra/sequences/harmonic'}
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
          <Theorem key={'thm-harmonic-series-diverges'} id="harmonic-series-diverges" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <DiagramFrame
            key={'proof-steps-harmonic-series-divergence-proof'}
            id="harmonic-series-divergence-proof"
            title="Oresme's proof that the harmonic series diverges"
            source="/algebra/sequences/harmonic"
            related={false}
            before={"The grouping argument above, one block of terms per line, each with the bound it contributes."}
            after={"Each block has twice as many terms as the one before, each term at least half as large, so every block is worth at least $\\frac{1}{2}$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
          <div key={'unit-harmonicGrowth'} dangerouslySetInnerHTML={{ __html: demoUnits.harmonicGrowth }} />,
          `The climb is slow: Hₙ grows like ln n, so passing 10 takes over 12,000 terms.`,
          <DiagramFrame
            key={'obj3-scope'}
            id="terms-to-zero-scope"
            title="Terms approaching zero: necessary, not sufficient"
            source="/algebra/sequences/harmonic"
            before={`Two series whose terms shrink to zero sit on opposite sides of one line. The card shows what decides which side.`}
            after={`Slowly is not the same as bounded: the harmonic sum eventually surpasses any finite threshold.`}
          >
            <ScopeCard data={termsToZeroScope} variant="boundary" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-harmonic-mean-property'} id="harmonic-mean-property" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          `@academic[punchline:Every harmonic-mean question turns into an arithmetic one: take reciprocals, work there, then take reciprocals back.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-am-gm-hm'} id="am-gm-hm" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <div key={'unit-means'} dangerouslySetInnerHTML={{ __html: demoUnits.means }} />,
          `Here G² = A · H for every b: √b squared is b, and (1 + b)/2 · 2b/(1 + b) = b.`,
          <DiagramFrame
            key={'obj5-diagram'}
            id="mean-inequality-pyramid"
            title="The mean inequality: H ≤ G ≤ A"
            source="/algebra/sequences/harmonic"
          >
            <Hierarchy data={meanOrderLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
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
            id="harmonic-formula-summary"
            title="Harmonic sequence formulas"
            source="/algebra/sequences/harmonic"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-mistakes'}
            id="harmonic-sequence-pitfalls"
            title="Common pitfalls with harmonic sequences"
            source="/algebra/sequences/harmonic"
            after={sectionsContent.obj6.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Harmonic Sequences FAQ`,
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
    //     id:'6',
    //     title:sectionsContent.obj6.title,
    //     link:sectionsContent.obj6.link,
    //     content:[
    //       sectionsContent.obj6.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Harmonic Sequences</h1>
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
