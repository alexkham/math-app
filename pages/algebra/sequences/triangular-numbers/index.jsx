import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import binomialCoefficientDiagrams from '@/app/components/algebra/visualizers/binomial/binomialCoefficientDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Triangular numbers count dots arranged in triangles: 1, 3, 6, 10 and so on. The page covers the definition and notation, the recursive form, the derivation of the closed form n(n + 1)/2, the properties of the sequence and its connections to square numbers.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="10.0" cy="48.0" r="1.6" fill="#185FA5"/><circle cx="22.25" cy="43.5" r="1.6" fill="#854F0B"/><circle cx="20.0" cy="48.0" r="1.6" fill="#854F0B"/><circle cx="24.5" cy="48.0" r="1.6" fill="#854F0B"/><circle cx="38.5" cy="39.0" r="1.6" fill="#27500A"/><circle cx="36.25" cy="43.5" r="1.6" fill="#27500A"/><circle cx="40.75" cy="43.5" r="1.6" fill="#27500A"/><circle cx="34.0" cy="48.0" r="1.6" fill="#27500A"/><circle cx="38.5" cy="48.0" r="1.6" fill="#27500A"/><circle cx="43.0" cy="48.0" r="1.6" fill="#27500A"/><circle cx="58.75" cy="34.5" r="1.6" fill="#0C447C"/><circle cx="56.5" cy="39.0" r="1.6" fill="#0C447C"/><circle cx="61.0" cy="39.0" r="1.6" fill="#0C447C"/><circle cx="54.25" cy="43.5" r="1.6" fill="#0C447C"/><circle cx="58.75" cy="43.5" r="1.6" fill="#0C447C"/><circle cx="63.25" cy="43.5" r="1.6" fill="#0C447C"/><circle cx="52.0" cy="48.0" r="1.6" fill="#0C447C"/><circle cx="56.5" cy="48.0" r="1.6" fill="#0C447C"/><circle cx="61.0" cy="48.0" r="1.6" fill="#0C447C"/><circle cx="65.5" cy="48.0" r="1.6" fill="#0C447C"/><text x="40" y="62" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">1, 3, 6, 10, &#8230;</text><text x="40" y="74" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">n(n + 1)/2</text></svg>`,
}


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/triangular-numbers')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/algebra/sequences/triangular-numbers')

  const keyWords = [
  "triangular numbers",
  "triangular number sequence",
  "triangular number formula",
  "nth triangular number",
  "sum of natural numbers",
  "figurate numbers",
  "triangular vs square numbers",
  "tetrahedral numbers",
  "binomial coefficient triangular",
  "triangular number test",
  "triangular numbers list",
  "Gauss summation formula",
  "triangular number recursion",
  "triangular numbers properties",
  "triangular numbers examples",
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

//   const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `The $n$-th triangular number $T_n$ is the sum of the first $n$ positive integers:

// $$T_n = 1 + 2 + 3 + \\cdots + n = \\frac{n(n+1)}{2}$$

// The name comes from a geometric construction: arrange dots in rows of increasing length to form an equilateral triangle. Row $1$ has $1$ dot, row $2$ has $2$, row $3$ has $3$, and the total count after $n$ rows is $T_n$.

// The first triangular numbers are:

// $$1, 3, 6, 10, 15, 21, 28, 36, 45, 55, \\ldots$$

// The closed form $\\frac{n(n+1)}{2}$ follows from the [arithmetic series](!/algebra/sequences/arithmetic#5) formula with $a_1 = 1$ and $d = 1$. The Gauss pairing argument applies directly: $T_n = \\frac{n}{2}(1 + n)$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Recursive Form`,
//     content: `Each triangular number is the previous one plus a new row of $n$ dots:

// $$T_1 = 1, \\quad T_n = T_{n-1} + n$$

// This recursive definition makes the growth pattern visible — the increments $1, 2, 3, 4, 5, \\ldots$ are themselves the natural numbers. The triangular numbers grow faster than a linear sequence (where increments are constant) but slower than an exponential one.

// The increments form an [arithmetic sequence](!/algebra/sequences/arithmetic) with common difference $1$. The triangular numbers are therefore the partial sums of an arithmetic sequence — they accumulate linearly growing additions.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Derivation of the Closed Form`,
//     content: `The formula $T_n = \\frac{n(n+1)}{2}$ can be derived by the pairing method. Write the sum forwards and backwards:

// $$S = 1 + 2 + 3 + \\cdots + n$$

// $$S = n + (n-1) + (n-2) + \\cdots + 1$$

// Adding term by term: each pair sums to $n + 1$, and there are $n$ pairs, giving $2S = n(n+1)$ and $S = \\frac{n(n+1)}{2}$.

// An alternative perspective: $T_n = \\binom{n+1}{2}$, the number of ways to choose $2$ items from a set of $n+1$. The binomial coefficient $\\binom{n+1}{2} = \\frac{(n+1)!}{2!(n-1)!} = \\frac{(n+1)n}{2}$ yields the same formula. This connection places triangular numbers inside **combinatorics** — they count unordered pairs. For example, $T_4 = 10$ equals the number of handshakes among $5$ people.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Properties`,
//     content: `The parity of triangular numbers follows a repeating cycle. $T_n$ is odd when $n \\equiv 1$ or $2 \\pmod{4}$, and even when $n \\equiv 0$ or $3 \\pmod{4}$. The pattern of parities is odd, odd, even, even, odd, odd, even, even, $\\ldots$.

// The sum of two consecutive triangular numbers is a perfect square:

// $$T_n + T_{n-1} = \\frac{n(n+1)}{2} + \\frac{(n-1)n}{2} = n^2$$

// Geometrically, two triangles of consecutive sizes fit together to form a [square](!/algebra/sequences/square-numbers). This identity connects the two simplest figurate number sequences.

// A number $m$ is triangular if and only if $8m + 1$ is a perfect square. Solving $m = \\frac{n(n+1)}{2}$ for $n$ gives $n = \\frac{-1 + \\sqrt{1 + 8m}}{2}$, which is a positive integer precisely when $8m + 1$ is a perfect square. This provides a direct test: $m = 15$ gives $8(15) + 1 = 121 = 11^2$, so $15$ is triangular ($T_5 = 15$).

// The sum of the first $n$ triangular numbers produces the tetrahedral numbers:

// $$\\sum_{k=1}^{n} T_k = \\frac{n(n+1)(n+2)}{6}$$

// This extends the figurate number idea from two dimensions (triangles) to three (tetrahedra).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// }

// /algebra/sequences/triangular-numbers — sectionsContent v2
// 5 callouts: obj1 (1), obj2 (1), obj3 (1), obj4 (2). All prose preserved exactly.

// Concept introduction (section 1, "Definition") — template A, definition
// last. Running instance: ten bowling pins in rows of 1, 2, 3, 4 = T4; picture:
// dot triangles for T1 to T4. Old obj1 text is kept in sectionsContent.obj1,
// unused; its two formula boxes, formulas link and five passages are carried
// in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRowsTable = ciTableOpen(['rows', 'new row adds', 'total objects']) +
  ciRow(['1', '1', '1']) +
  ciRow(['2', '2', '1 + 2 = 3'], { shade: true }) +
  ciRow(['3', '3', '3 + 3 = 6']) +
  ciRow(['4', '4', '6 + 4 = 10 — the bowling pins'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['5', '5', '10 + 5 = 15'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `The $n$-th triangular number $T_n$ is the sum of the first $n$ positive integers:

@academic[formula_callout:Triangular Number Formula
$$T_n = 1 + 2 + 3 + \\cdots + n = \\frac{n(n+1)}{2}$$
/algebra/formulas#triangular_number_formula]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The name comes from a geometric construction: arrange dots in rows of increasing length to form an equilateral triangle. Row $1$ has $1$ dot, row $2$ has $2$, row $3$ has $3$, and the total count after $n$ rows is $T_n$.

The first triangular numbers are:

@academic[formula_callout:Definition
$$1, 3, 6, 10, 15, 21, 28, 36, 45, 55, \\ldots$$]@

The closed form $\\frac{n(n+1)}{2}$ follows from the [arithmetic series](!/algebra/sequences/arithmetic#5) formula with $a_1 = 1$ and $d = 1$. The Gauss pairing argument applies directly: $T_n = \\frac{n}{2}(1 + n)$.

To compute any triangular number with each step shown, use the [triangular numbers calculator](!/algebra/calculators/sequences/triangular-numbers).`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Triangular Number Notation`,
      lead:`One letter for the n-th triangle, a rule that names its neighbour, and the same number written as a count of pairs.`,
      inherited:`The subscript as position, the brace form and sigma are set out at [sequence notation](!/algebra/sequences/arithmetic#notation); the binomial coefficient follows [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation).`,
      entries:[
        {
          id:'triangular-term',
          tex:`$T_n = \\dfrac{n(n+1)}{2}$`,
          read:`T sub n — the n-th triangular number`,
          means:`The dots in a triangle of $n$ rows, which is also the sum $1 + 2 + \\cdots + n$. The subscript is both the position and the number of rows.`,
          cases:`Starts at $T_1 = 1$; some lists add $T_0 = 0$, the empty triangle. Its square counts cubes: $1^3 + \\cdots + n^3 = T_n^2$.`,
          alsoWritten:`$\\sum_{k=1}^{n} k$ — the sum it stands for.`,
          confusedWith:`$T_n^2$ — the square of the n-th triangular number, not a new sequence.`,
        },
        {
          id:'triangular-recursion',
          tex:`$T_n = T_{n-1} + n$`,
          read:`each triangle is the one before plus a row of n dots`,
          means:`The new row holds as many dots as the index. The rule needs its anchor $T_1 = 1$ ([section 2](!#2)).`,
          cases:`Two neighbours add up to a square: $T_{n-1} + T_n = n^2$, as in $6 + 10 = 16$.`,
          confusedWith:`$T_n - 1$. The subscript carries the arithmetic: $T_{4-1} = T_3 = 6$, while $T_4 - 1 = 9$.`,
        },
        {
          id:'pairs-count',
          tex:`$\\dbinom{n+1}{2}$`,
          read:`n plus one choose two`,
          means:`$T_n$ counted another way: the number of pairs that can be picked from $n + 1$ objects. Same value, as a count of handshakes rather than dots.`,
          cases:`$\\binom{5}{2} = 10 = T_4$ — five people, ten handshakes.`,
          confusedWith:`$\\binom{n}{2} = T_{n-1}$ — one object fewer moves one place back in the sequence.`,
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
    title: `Recursive Form`,
    content: `@fact[five-cuts-sixteen-pieces]@

Each triangular number is the previous one plus a new row of $n$ dots:

@academic[formula_callout:Recursive Form (Triangular Numbers)
$$T_1 = 1, \\quad T_n = T_{n-1} + n$$
/algebra/formulas#recursive_form_triangular_numbers]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@


This recursive definition makes the growth pattern visible — the increments $1, 2, 3, 4, 5, \\ldots$ are themselves the natural numbers. The triangular numbers grow faster than a linear sequence (where increments are constant) but slower than an exponential one.

The increments form an [arithmetic sequence](!/algebra/sequences/arithmetic) with common difference $1$. The triangular numbers are therefore the partial sums of an arithmetic sequence — they accumulate linearly growing additions.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Derivation of the Closed Form`,
    content: `The formula $T_n = \\frac{n(n+1)}{2}$ can be derived by the pairing method. Write the sum forwards and backwards:

@academic[formula_callout:Derivation of the Closed Form
$$S = 1 + 2 + 3 + \\cdots + n$$]@

@academic[formula_callout:Derivation of the Closed Form
$$S = n + (n-1) + (n-2) + \\cdots + 1$$]@

Adding term by term: each pair sums to $n + 1$, and there are $n$ pairs, giving $2S = n(n+1)$ and $S = \\frac{n(n+1)}{2}$.`,
    afterProof: `An alternative perspective: $T_n = \\binom{n+1}{2}$, the number of ways to choose $2$ items from a set of $n+1$. The binomial coefficient $\\binom{n+1}{2} = \\frac{(n+1)!}{2!(n-1)!} = \\frac{(n+1)n}{2}$ yields the same formula. This connection places triangular numbers inside **combinatorics** — they count unordered pairs. For example, $T_4 = 10$ equals the number of handshakes among $5$ people.


@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Using the group size as the index
Taking $T_5 = 15$ as the number of handshakes among $5$ people counts $5$ as the index. Five people give $\\binom{5}{2} = T_4 = 10$ handshakes: $n$ people make $T_{n-1}$.
[Read more](!#pitfall-using-the-group-size-as-the-index)]@

In counting problems the binomial form is usually where the work starts: a group of objects is given, and every unordered pair is counted once. The size of the group goes into the top of $\\binom{n+1}{2}$, and the triangular number is read off from there.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Properties`,
    content: `The parity of triangular numbers follows a repeating cycle. $T_n$ is odd when $n \\equiv 1$ or $2 \\pmod{4}$, and even when $n \\equiv 0$ or $3 \\pmod{4}$. The pattern of parities is odd, odd, even, even, odd, odd, even, even, $\\ldots$.

The sum of two consecutive triangular numbers is a perfect square:`,
  contentAfterRule1: `
Geometrically, two triangles of consecutive sizes fit together to form a [square](!/algebra/sequences/square-numbers). This identity connects the two simplest figurate number sequences.

`,
  contentAfterRule1AfterRule2: `

Solving $m = \\frac{n(n+1)}{2}$ for $n$ gives $n = \\frac{-1 + \\sqrt{1 + 8m}}{2}$, which is a positive integer precisely when $8m + 1$ is a perfect square. This provides a direct test: $m = 15$ gives $8(15) + 1 = 121 = 11^2$, so $15$ is triangular ($T_5 = 15$).

@academic[pitfall,aside:true,width:35%:Reading the square root as the index
For $m = 15$, taking $\\sqrt{121} = 11$ as the position gives $T_{11} = 66$, not $15$. The position is $n = \\frac{-1 + 11}{2} = 5$, and $T_5 = 15$.
[Read more](!#pitfall-reading-the-square-root-as-the-index)]@

The same formula answers a second question: which triangular number $m$ is.

@academic[example:Example
For $m = 55$, $8(55) + 1 = 441 = 21^2$, so $55$ is triangular, and its position is $n = \\frac{-1 + 21}{2} = 10$: indeed $T_{10} = 55$.]@

The sum of the first $n$ triangular numbers produces the tetrahedral numbers:`,
  contentAfterRule1AfterRule2AfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This extends the figurate number idea from two dimensions (triangles) to three (tetrahedra).

To compute tetrahedral numbers directly, use the [tetrahedral numbers calculator](!/algebra/calculators/sequences/tetrahedral-numbers).


A different question asks which whole numbers are sums of a few triangular numbers, with repeats allowed and $T_0 = 0$ counted. Two are not always enough: the triangular numbers up to $5$ are $0$, $1$ and $3$, and no two of them add up to $5$. The numbers $8$, $14$ and $17$ fail in the same way. Checking a number by hand means subtracting each triangular number below it in turn and asking whether what is left is triangular too.`,
    before: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page on one set of cards. Each card gives the formula's name, the formula and a note on what it means, with a link to the section that explains it.

The first card is the closed form, the sum of the first natural numbers. The second builds each triangular number from the previous one by adding a row, and the third writes the closed form as a binomial coefficient. The last two are properties: two neighbouring triangular numbers make a square, and adding up the first triangular numbers gives a tetrahedral number.`,
    before: ``,
    after: `The closed form is the card to reach for when a single triangular number is needed, since it skips the addition entirely. The other cards explain where that formula comes from and how triangular numbers tie in with squares, choices of two items and stacked triangles.`,
    link: '',
  },
  obj5: {
    title: `Common Pitfalls`,
    content: `Two mistakes come up again and again with triangular numbers, and both put the wrong number in place of the index $n$. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Both slips put the wrong number in the index: $n$ people make $T_{n-1}$ handshakes, and the square root of $8m + 1$ is $2n + 1$, not $n$. Putting the index back into $T_n = \\frac{n(n + 1)}{2}$ and comparing with the original number catches either slip at once.`,
    link: '',
  },
}



 const introContent = {
  id: 'intro',
  title: `Dots Arranged in Triangles`,
  content: `The triangular numbers count objects arranged in growing equilateral triangles: one in the first row, two in the second, three in the third. Each triangular number is a partial sum of the natural numbers, giving them a direct connection to arithmetic series. They appear throughout mathematics — in binomial coefficients, in the relationship between consecutive squares, and in counting problems.`,
}

// FAQ pass 2026-10-31: kept the three properties questions. Added the sum
// of cubes (fact box under "Recursive Form"), handshakes as T_(n-1)
// (pitfall under "Derivation of the Closed Form") and Gauss's three
// triangular numbers (fact box under "Properties").
const faqQuestions = {
  obj1: {
    question: "How do you test whether a number is triangular?",
    answer: "Check whether $8m + 1$ is a perfect square. Solving $m = \\frac{n(n+1)}{2}$ for $n$ gives $n = \\frac{-1 + \\sqrt{1 + 8m}}{2}$, which lands on a positive integer exactly when $8m + 1$ is a square. Take $m = 15$: then $8(15) + 1 = 121 = 11^2$, so $15$ is triangular, and indeed $T_5 = 15$.",
    sectionId: "4"
  },
  obj2: {
    question: "Are triangular numbers odd or even?",
    answer: "They alternate in pairs rather than one by one. $T_n$ is odd when $n$ leaves remainder $1$ or $2$ on division by $4$, and even when the remainder is $0$ or $3$. The parity therefore runs odd, odd, even, even, odd, odd, even, even, and repeats with period four rather than switching every term.",
    sectionId: "4"
  },
  obj3: {
    question: "What do you get by adding up triangular numbers?",
    answer: "The tetrahedral numbers, given by $\\sum_{k=1}^{n} T_k = \\frac{n(n+1)(n+2)}{6}$. Where a triangular number counts dots in a flat triangle, stacking those triangles gives a tetrahedron, so the sum extends the figurate idea from two dimensions into three. The formula mirrors the triangular one with an extra factor.",
    sectionId: "4"
  },
  obj4: {
    question: "What is the sum of the first $n$ cubes?",
    answer: "The square of the $n$-th triangular number: $1^3 + 2^3 + \\cdots + n^3 = T_n^2$. For $n = 4$, $1 + 8 + 27 + 64 = 100 = 10^2$. Each step adds exactly one cube, because $T_n^2 - T_{n-1}^2 = (T_n - T_{n-1})(T_n + T_{n-1})$ and the two factors are $n$ and $n^2$. So the sum of the first $n$ cubes equals the square of $1 + 2 + \\cdots + n$.",
    sectionId: "2"
  },
  obj5: {
    question: "How many handshakes are there when $n$ people all shake hands?",
    answer: "$\\frac{n(n-1)}{2}$, which is $\\binom{n}{2} = T_{n-1}$, not $T_n$. Each handshake is an unordered pair of people, and $T_n = \\binom{n+1}{2}$ counts the pairs among $n + 1$ objects, one more than the group. Five people make $\\binom{5}{2} = 10 = T_4$ handshakes: the first shakes $4$ hands, the next $3$ new ones, then $2$, then $1$.",
    sectionId: "3"
  },
  obj6: {
    question: "Is every number a sum of three triangular numbers?",
    answer: "Yes, counting $0$ as triangular and allowing repeats, as in $17 = 1 + 1 + 15$. Gauss found this in 1796 and wrote 'Eureka' in his diary. Since $8T_k + 1 = (2k + 1)^2$, the statement amounts to writing $8m + 3$ as a sum of three odd squares. Two triangular numbers are not always enough: $5$, $8$, $14$ and $17$ cannot be written that way.",
    sectionId: "4"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Triangular Numbers Sequence",
    "description": "Learn triangular numbers: definition, closed-form formula n(n+1)/2, recursive form, derivation, properties, and connections to square numbers and combinatorics.",
    "url": "https://www.learnmathclass.com/algebra/sequences/triangular-numbers",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "Middle School, High School, College",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Triangular Numbers"
    },
    "teaches": [
      "Definition of triangular numbers and their geometric construction",
      "Closed-form formula T_n = n(n+1)/2 for the n-th triangular number",
      "Recursive form T_n = T_(n-1) + n and connection to arithmetic series",
      "Derivation by Gauss-style pairing and the binomial coefficient identity",
      "Parity pattern, perfect-square test, and the relationship T_n + T_(n-1) = n squared",
      "Connection to tetrahedral numbers and to combinatorial counting problems"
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
        "name": "Triangular Numbers",
        "item": "https://www.learnmathclass.com/algebra/sequences/triangular-numbers"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const trRows = (n) => { const out = []; for (let k = 1; k <= n; k++) for (let i = 1; i <= k; i++) out.push({ fn: () => k, from: i, to: i, ends: ['closed', 'closed'], color: k === n ? 'r' : 'f' }); return out; };
  const fpTriRows = { kind: 'pieces', svgTitle: 'Triangle of dots with rows of 1, 2, 3, 4 and a new row of 5: T5 = T4 + 5 = 15', xRange: [0, 7], yRange: [0, 6], xLetter: 'i', yLetter: 'k',
    pieces: trRows(5),
    notes: [{ x: 3.3, y: 2.5, text: 'rows 1 to 4: T₄ = 10', pos: 'e', color: 'f' }, { x: 5.3, y: 5, text: '+5', pos: 'e', color: 'r' },
      { x: 1.6, y: 5.6, text: 'new row of 5: T₅ = 10 + 5 = 15', pos: 'e', color: 'r' }],
    caption: 'Tₙ = Tₙ₋₁ + n: each triangle is the last one plus a row of n dots' };
  const ciTriDots = (n, cx) => { const out = []; for (let r = 1; r <= n; r++) for (let i = 1; i <= r; i++) out.push({ fn: () => 4.4 - (r - 1) * 0.8, from: cx + (i - (r + 1) / 2) * 0.8, to: cx + (i - (r + 1) / 2) * 0.8, ends: ['closed', 'closed'], color: n === 4 ? 'r' : 'f' }); return out; };
  const fpCiTriangles = { kind: 'pieces', svgTitle: 'Dots in triangles of 1, 2, 3 and 4 rows: 1, 3, 6 and 10 dots', xRange: [0, 11.2], yRange: [0, 5], xStep: 20, yStep: 20, xLetter: ' ', yLetter: ' ',
    pieces: [].concat(ciTriDots(1, 1), ciTriDots(2, 3), ciTriDots(3, 5.8), ciTriDots(4, 9.4)),
    notes: [{ x: 1, y: 1.2, text: 'T₁ = 1', pos: 'n' }, { x: 3, y: 1.2, text: 'T₂ = 3', pos: 'n' }, { x: 5.8, y: 1.2, text: 'T₃ = 6', pos: 'n' }, { x: 9.4, y: 1.2, text: 'T₄ = 10', pos: 'n', color: 'r' }],
    caption: 'Triangles of 1, 2, 3 and 4 rows' };
  const conceptIntroFigures = {
    rowsTable: ciRowsTable,
    triangles: renderFunctionPlotV4(fpCiTriangles),
  };

  const demoUnits = {
    binomial: demoUnitFrame({
      svg: binomialCoefficientDiagrams['pascal-n5'],
      caption: 'T&#8324; = C(5, 2) = 10',
      text: 'The closed form n(n + 1)/2 is the binomial coefficient C(n + 1, 2), and Pascal&#8217;s triangle shows it: the highlighted entry C(5, 2) is reached by 10 paths, and 10 is the fourth triangular number. The pairing argument of the text and the path count are two derivations of one number. Walk the second diagonal of the triangle on the',
      href: '/algebra/visual-tools/binomial-coefficient',
      linkText: 'binomial coefficient visualizer',
    }),
    triRows: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTriRows),
      caption: 'Adding a row',
      text: 'Row k of the triangle holds k dots. The blue rows 1 to 4 make T&#8324; = 1 + 2 + 3 + 4 = 10. The amber row on top is the new row of 5 dots, so T&#8325; = T&#8324; + 5 = 15. Each step adds one more dot than the step before, which is why the increments 1, 2, 3, 4, 5 run through the natural numbers.',
    }),
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj5 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-the-group-size-as-the-index', name: `Using the group size as the index`, errorAt: 1,
        what: `In a pairing problem the number of objects is used as the index of the triangular number. But $T_n = \\binom{n+1}{2}$ counts the pairs among $n + 1$ objects, so a group of $n$ objects gives $T_{n-1}$ pairs.`,
        wrong: [`Handshakes among $5$ people,`, `$$T_5 = \\frac{5 \\cdot 6}{2} = 15$$`],
        right: [`Handshakes among $5$ people,`, `$$\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10 = T_4$$`, `The first person shakes $4$ hands, the next $3$ new ones, then $2$, then $1$: $4 + 3 + 2 + 1 = 10$.`],
        why: `The formula $\\frac{n(n+1)}{2}$ is remembered with $n$ as "the number in the problem", and the shift by one between $\\binom{n+1}{2}$ and $T_n$ is easy to overlook.`,
        check: `Try $2$ people. They make $1$ handshake, which is $T_1$, while $T_2 = 3$. In general $n$ people make $\\frac{n(n-1)}{2}$ handshakes.` },
      { id: 'reading-the-square-root-as-the-index', name: `Reading the square root as the index`, errorAt: 2,
        what: `In the test for triangular numbers, $\\sqrt{8m + 1}$ is taken as the position $n$ of $m$ in the sequence. The square root only decides whether $m$ is triangular; the position needs one more step.`,
        wrong: [`For $m = 15$,`, `$$8(15) + 1 = 121 = 11^2$$`, `$$\\implies n = 11$$`, `But $T_{11} = \\frac{11 \\cdot 12}{2} = 66$, not $15$.`],
        right: [`For $m = 15$,`, `$$8(15) + 1 = 121 = 11^2$$`, `$$n = \\frac{-1 + \\sqrt{8m + 1}}{2} = \\frac{-1 + 11}{2} = 5$$`, `And $T_5 = \\frac{5 \\cdot 6}{2} = 15$.`],
        why: `The test and the formula for $n$ come out of the same calculation, and once the square root turns out to be a whole number, it looks like the answer.`,
        check: `Put the index back in; $T_n$ must equal $m$. Also, $8T_n + 1 = (2n + 1)^2$ for every $n$, so the square root is always odd and a little more than twice the index.` },
    ],
  };

  // Formula Summary 2026-11-05: the page's own formula boxes, unchanged.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Triangular number', formula: '$\\displaystyle T_n = 1 + 2 + 3 + \\cdots + n = \\frac{n(n+1)}{2}$',
        text: 'The sum of the first $n$ natural numbers, the dots in a triangle with $n$ rows, from [the definition](!#1).' },
      { name: 'Recursive form', formula: '$T_1 = 1, \\quad T_n = T_{n-1} + n$',
        text: 'Each triangle adds a new row of $n$ dots to the one before, as [recursive form](!#2) shows.' },
      { name: 'As a binomial coefficient', formula: '$\\displaystyle T_n = \\binom{n+1}{2}$',
        text: 'The number of ways to choose $2$ items from $n + 1$, from [derivation of the closed form](!#3).' },
      { name: 'Two triangles make a square', formula: '$\\displaystyle T_n + T_{n-1} = \\frac{n(n+1)}{2} + \\frac{(n-1)n}{2} = n^2$',
        text: 'Two consecutive triangular numbers add up to a perfect square, one of the [properties](!#4).' },
      { name: 'Sum of triangular numbers', formula: '$\\displaystyle \\sum_{k=1}^{n} T_k = \\frac{n(n+1)(n+2)}{6}$',
        text: 'Stacking the first $n$ triangles gives a tetrahedral number, also in [properties](!#4).' },
    ],
  };

  // ProofSteps pilot 2026-11-08: the align layout of the section "The pairing method", from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    align: {
      rows: [
        { label: '$S$ =', cells: ['$1$', '$2$', '$\\cdots$', '$n$'] },
        { label: '$S$ =', cells: ['$n$', '$n-1$', '$\\cdots$', '$1$'] },
      ],
      sum: { label: '$2S$ =', cells: ['$n+1$', '$n+1$', '$\\cdots$', '$n+1$'] },
      result: [
        { text: 'Each pair sums to $n + 1$, and there are $n$ pairs:' },
        { math: '$2S = n(n+1)$' },
        { text: '→' },
        { math: '$S = \\dfrac{n(n+1)}{2}$' },
      ],
    },
  };

   return {
  props:{
    pageFactData,
    pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
     sectionsContent,
     introContent,
     faqQuestions,
     schemas,
     seoData: {
       title: "Triangular Numbers: Formula & Properties | Learn Math Class",
       description: "Learn triangular numbers: definition, closed-form formula n(n+1)/2, recursive form, derivation, properties, and connections to square numbers and combinatorics.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences/triangular-numbers",
       name: "Triangular Numbers Sequence"
     },
   }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function TriangularNumbersPage({ pageTheorems, pageFactData, proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Bowling pins stand in a triangle: 1 pin at the front, then rows of 2, 3 and 4 — ten pins in all.`,
        content: [
          `Cans stacked in a triangle on a shelf, or snooker balls in their rack, follow the same plan. How many objects fit in a triangle with a given number of rows?`,
        ],
        visual: ciSvg('triangles'),
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each new row is one longer than the last, so the totals go 1, 3, 6, 10, 15.`,
        content: [
          ciTable('rowsTable'),
        ],
      },
      {
        id: 'pattern',
        lead: `A triangle with n rows holds 1 + 2 + 3 + ⋯ + n objects.`,
        content: [
          `The name comes from a geometric construction: arrange dots in rows of increasing length to form an equilateral triangle. Row $1$ has $1$ dot, row $2$ has $2$, row $3$ has $3$, and the total count after $n$ rows is $T_n$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The $n$-th **triangular number** $T_n$ is the number of dots in a triangle with $n$ rows: the sum $1 + 2 + \\cdots + n$.`,
        formula: [
          `The $n$-th triangular number $T_n$ is the sum of the first $n$ positive integers:`,
          <Theorem key={'thm-triangular-number-formula'} id="triangular-number-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
        ],
        footer: `So the ten bowling pins are $T_4 = 10$, and a triangle with $10$ rows holds $T_{10} = \\frac{10 \\cdot 11}{2} = 55$.`,
      },
      {
        id: 'kind',
        lead: `The triangular numbers form a sequence that grows by one more at every step.`,
        content: [
          `The first triangular numbers are:`,
          `@academic[formula_callout:Definition
$$1, 3, 6, 10, 15, 21, 28, 36, 45, 55, \\ldots$$]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Adding 1 + 2 + ⋯ + n term by term is slow for large n; the formula gives the answer in one step.`,
        content: [
          `The closed form $\\frac{n(n+1)}{2}$ follows from the [arithmetic series](!/algebra/sequences/arithmetic#5) formula with $a_1 = 1$ and $d = 1$. The Gauss pairing argument applies directly: $T_n = \\frac{n}{2}(1 + n)$.`,
          `To compute any triangular number with each step shown, use the [triangular numbers calculator](!/algebra/calculators/sequences/triangular-numbers).`,
          `Why the formula works, step by step, is shown in [derivation of the closed form](!/algebra/sequences/triangular-numbers#3).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the recursive form, the derivation of the closed form, and the properties of triangular numbers.`,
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
            current={'/algebra/sequences/triangular-numbers'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-triRows'} dangerouslySetInnerHTML={{ __html: demoUnits.triRows }} />,
          `Two copies of this staircase, one turned over, make an n × (n + 1) rectangle: 2Tₙ = n(n + 1).`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'proof-steps'}
            id="triangular-number-pairing-proof"
            title="The pairing method"
            source="/algebra/sequences/triangular-numbers"
            related={false}
            before={"The two sums lined up term by term. Each column adds to the same value, which is the whole idea of the pairing method."}
            after={"The method works for any sum whose terms rise by a fixed step, which is why the same pairing gives the sum of an arithmetic sequence."}
          >
            <ProofSteps data={proofStepsData} variant="align" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
                  <div key={'unit-binomial'} dangerouslySetInnerHTML={{ __html: demoUnits.binomial }} />,
          `Choosing 2 of n + 1 objects and stacking n rows of dots count the same thing.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-consecutive-triangular-sum'} id="consecutive-triangular-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <Theorem key={'thm-triangular-number-test'} id="triangular-number-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1AfterRule2,
          <Theorem key={'thm-sum-of-triangular-numbers'} id="sum-of-triangular-numbers" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1AfterRule2AfterRule3,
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
            id="triangular-number-formula-summary"
            title="Triangular number formulas"
            source="/algebra/sequences/triangular-numbers"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-mistakes'}
            id="triangular-number-pitfalls"
            title="Common pitfalls with triangular numbers"
            source="/algebra/sequences/triangular-numbers"
            after={sectionsContent.obj5.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Triangular Numbers FAQ`,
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Triangular Numbers Sequence</h1>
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
