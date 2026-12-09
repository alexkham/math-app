import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import binomialCoefficientDiagrams from '@/app/components/algebra/visualizers/binomial/binomialCoefficientDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Sequences and the patterns behind them. The page covers notation, explicit and recursive definitions, then the main families: arithmetic, geometric and harmonic sequences, Fibonacci numbers, triangular and square numbers and prime numbers, with a formula summary.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="58" x2="70" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="11.0" y="54.61538461538461" width="6.571428571428571" height="3.384615384615385" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="19.57142857142857" y="54.61538461538461" width="6.571428571428571" height="3.384615384615385" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="28.142857142857142" y="51.230769230769226" width="6.571428571428571" height="6.76923076923077" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="36.714285714285715" y="47.84615384615385" width="6.571428571428571" height="10.153846153846155" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="45.285714285714285" y="41.07692307692308" width="6.571428571428571" height="16.923076923076923" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="53.857142857142854" y="30.92307692307692" width="6.571428571428571" height="27.07692307692308" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="62.42857142857143" y="14.0" width="6.571428571428571" height="44.0" rx="1" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="40" y="72" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">a&#8321;, a&#8322;, a&#8323;, &#8230;</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Convert a recursive formula to an explicit one", href: "/algebra/methods/recursive-to-explicit", desc: "Read the step rule, decide arithmetic or geometric, write the closed form, check it.", level: "composite", here: "#2" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Find the nth term of an arithmetic sequence", href: "/algebra/methods/arithmetic-sequence-nth-term", desc: "Find the common difference, then $a_n = a_1 + (n - 1)d$; also from two given terms.", level: "composite" },
      { skill: "Find the nth term of a geometric sequence", href: "/algebra/methods/geometric-sequence-nth-term", desc: "Find the common ratio, then $a_n = a_1 r^{\\,n-1}$; also from two given terms.", level: "composite" },
      { skill: "Sum a finite geometric series", href: "/algebra/methods/geometric-series-sum", desc: "Count the terms, then $S_n = a_1\\frac{1 - r^n}{1 - r}$.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/sequences')

 const keyWords = [
  "sequences",
  "mathematical sequences",
  "arithmetic sequence",
  "geometric sequence",
  "harmonic sequence",
  "fibonacci sequence",
  "triangular numbers",
  "square numbers",
  "prime numbers",
  "common difference",
  "common ratio",
  "explicit formula sequence",
  "recursive sequence",
  "sequence general term",
  "types of sequences",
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

// Concept introduction (section 1, "Definition and Notation") — template H,
// open question. Running instance: 1, 2, 4, 8, 16, continued as doubling
// (32) or as regions of a circle cut by chords (31), the section's fact box.
// Old obj1 text is kept in sectionsContent.obj1, unused; its fact aside and
// four passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTwoRulesTable = ciTableOpen(['position n', 'rule 1: double each time', 'rule 2: regions of a circle cut by chords']) +
  ciRow(['1', '1', '1']) +
  ciRow(['2', '2', '2'], { shade: true }) +
  ciRow(['3', '4', '4']) +
  ciRow(['4', '8', '8'], { shade: true }) +
  ciRow(['5', '16', '16']) +
  ciRow(['6', '32', '31'], { shade: true, last: true, color: '#2563EB', cols: [1, 2] }) +
  '</tbody></table>'

 const sectionsContent = {
  obj1: {
    title: `Definition and Notation`,
    content: `A sequence assigns a number to each positive integer. The input is the **index** $n$, the output is the **term** $a_n$. Writing $a_1, a_2, a_3, \\ldots$ lists the terms in order; the subscript tells you where each term sits.

Formally, a sequence is a function $f: \\mathbb{N} \\to \\mathbb{R}$ — it takes a natural number and returns a real number. The function viewpoint makes precise what "ordered list" means: two sequences are equal exactly when $a_n = b_n$ for every index $n$.


A sequence can be **finite** (a fixed number of terms, such as $3, 7, 11, 15$) or **infinite** (continuing without end, such as $1, 4, 9, 16, \\ldots$). The ellipsis signals that the pattern continues, though what "the pattern" is must be stated explicitly — the sequence $1, 2, 4, \\ldots$ could be [powers](!/algebra/powers) of $2$, or the start of something else entirely.

Two notations are standard. The brace form $\\{a_n\\}_{n=1}^{\\infty}$ names the entire sequence as a single object. The listing form $a_1, a_2, a_3, \\ldots$ displays individual terms. Both are used interchangeably throughout this section.`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Sequence Notation`,
      lead:`A subscript for position, braces for the whole, an ellipsis for the rest — three ways of writing one ordered list. All are catalogued among the [algebra symbols](!/math-symbols/algebra).`,
      inherited:`The subscripted term $a_n$, the brace form and summation are set out in full at [arithmetic sequence notation](!/algebra/sequences/arithmetic#notation).`,
      entries:[
        {
          id:'term',
          tex:`$a_n$`,
          read:`a sub n — the nth term`,
          means:`The term in position $n$: the input is the index $n$, the output is the term $a_n$. The subscript tells where each term sits.`,
          cases:`Formally a sequence is a function $f: \\mathbb{N} \\to \\mathbb{R}$, so two sequences are equal exactly when $a_n = b_n$ for every index $n$.`,
        },
        {
          id:'listing',
          tex:`$a_1, a_2, a_3, \\ldots$`,
          read:`a one, a two, a three, and so on`,
          means:`The listing form: individual terms displayed in order. The ellipsis signals that the pattern continues.`,
          confusedWith:`A pattern that states itself. $1, 2, 4, \\ldots$ could be powers of $2$ or the start of something else entirely — the rule must be given explicitly.`,
        },
        {
          id:'brace',
          tex:`$\\{a_n\\}_{n=1}^{\\infty}$`,
          read:`the sequence a sub n, n from one to infinity`,
          means:`The brace form: names the entire sequence as a single object rather than listing its terms.`,
          cases:`Used interchangeably with the listing form throughout this section.`,
        },
      ],
      symbolsHref:`/math-symbols/algebra`,
      symbolsLabel:`All algebra symbols`,
      parentHref:`/algebra`,
      parentLabel:`Algebra`,
      before:``,
      after:``,
    },

  obj2: {
    title: `Explicit and Recursive Definitions`,
    content: `There are two ways to specify a sequence. An **explicit** (closed-form) definition provides a formula that computes $a_n$ directly from $n$. Given the index, you get the term in one step — no need to know any other terms. The sequence $1, 4, 9, 16, 25, \\ldots$ has the explicit definition $a_n = n^2$.

A **recursive** definition computes each term from one or more previous terms, together with enough initial values to get started. The same sequence of perfect squares can be defined recursively as $a_1 = 1$, $a_n = a_{n-1} + 2n - 1$. To find the $50$th term, you would need to compute all $49$ terms before it.

The trade-off is direct access versus structural transparency. An explicit formula lets you jump to any term instantly. A recursive rule reveals how the sequence builds on itself — each term emerges from the ones before it — but forces you to compute terms in order.


Some sequences admit both forms. The [arithmetic sequence](!/algebra/sequences/arithmetic) $2, 5, 8, 11, \\ldots$ can be written explicitly as $a_n = 3n - 1$ or recursively as $a_1 = 2$, $a_n = a_{n-1} + 3$. Others, like the sequence of [prime numbers](!/algebra/sequences/prime-numbers), have no known closed-form expression and resist explicit formulation entirely.

@academic[punchline:A formula reaches any term in one step; a recurrence reaches it only by building every term before it.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Arithmetic Sequences`,
    content: `An arithmetic sequence is built by adding the same fixed value — the **common difference** $d$ — to each term to produce the next. Starting from an initial term $a_1$, the sequence unfolds as $a_1, a_1 + d, a_1 + 2d, a_1 + 3d, \\ldots$, and the general term is:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Counting n steps instead of n − 1
Writing $a_n = a_1 + nd$ for $7, 3, -1, -5, \\ldots$ gives $a_4 = 7 + 4 \\cdot (-4) = -9$, but the fourth term is $-5$. Place $4$ is three steps from $a_1$: $a_4 = 7 + 3 \\cdot (-4) = -5$.
[Read more](!#pitfall-counting-n-steps-instead-of-n-1)]@

The common difference governs direction and spacing. When $d > 0$, the sequence increases; when $d < 0$, it decreases; when $d = 0$, every term is identical. The sequence $7, 3, -1, -5, \\ldots$ has $d = -4$, each term falling four units below the previous.

Arithmetic sequences produce the simplest summation formula in all of mathematics. The sum of the first $n$ terms — the arithmetic series — is:`,
  contentAfterRule1AfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The idea behind the formula is credited to Gauss: pair the first term with the last, the second with the second-to-last, and so on. Each pair sums to $a_1 + a_n$, and there are $\\frac{n}{2}$ such pairs.

To find a term, a sum or a missing value for a specific sequence, use the [arithmetic sequence calculator](!/algebra/calculators/sequences/arithmetic-sequence).`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Arithmetic Sequences](!/algebra/sequences/arithmetic) →@`,
    link: '',
  },
  obj4: {
    title: `Geometric Sequences`,
    content: `A geometric sequence is built by multiplying each term by a fixed value — the **common ratio** $r$ — to produce the next. Starting from $a_1$, the terms are $a_1, a_1 r, a_1 r^2, a_1 r^3, \\ldots$, and the general term is:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Where arithmetic sequences grow (or shrink) by equal steps, geometric sequences grow (or shrink) by equal factors. The sequence $3, 12, 48, 192, \\ldots$ has $r = 4$; the sequence $100, -50, 25, -12.5, \\ldots$ has $r = -\\frac{1}{2}$, alternating in sign with each term.

The sum of a finite geometric series has its own closed form:`,
  contentAfterRule3AfterRule4: `
`,
  contentAfterRule3AfterRule4AfterRule5: `

@academic[pitfall,aside:true,width:35%:Summing a series that diverges
Applying $\\frac{a_1}{1 - r}$ to $3 + 12 + 48 + 192 + \\cdots$ gives $\\frac{3}{1 - 4} = -1$, a negative total for positive terms. With $r = 4$ the partial sums $3, 15, 63, 255, \\ldots$ grow without bound, so there is no sum.
[Read more](!#pitfall-summing-a-series-that-diverges)]@

The two sum formulas are built from the same two numbers, $a_1$ and $r$. The finite formula adds a fixed number of terms and holds for every ratio except $r = 1$. The infinite formula is the value that the partial sums $S_n$ settle on as $n$ grows, and it carries a condition on $r$ that the finite formula does not. Whether that condition holds is read from the ratio alone, before any sum is computed.`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Geometric Sequences](!/algebra/sequences/geometric) →@`,
    link: '',
  },
  obj5: {
    title: `Harmonic Sequences`,
    content: `A harmonic sequence is formed by taking the reciprocals of an arithmetic sequence. If the arithmetic progression has first term $b_1$ and common difference $d$, the harmonic sequence is:

@academic[formula_callout:General Term (Harmonic Sequence)
$$a_n = \\frac{1}{b_1 + (n-1)d}$$
/algebra/formulas#general_term_harmonic_sequence]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The simplest example is $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\ldots$ — the reciprocals of the natural numbers. The terms decrease toward zero, but they do so slowly. Unlike arithmetic and geometric sequences, harmonic sequences have no closed-form expression for their partial sums.

The harmonic series $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ diverges, even though its terms approach zero. This stands in sharp contrast to the geometric series $\\sum \\frac{1}{2^n}$, which converges. Approaching zero is necessary for convergence but not sufficient — the harmonic series is the most important illustration of this distinction.

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Harmonic Sequences](!/algebra/sequences/harmonic) →@`,
    link: '',
  },
  obj6: {
    title: `Fibonacci Numbers`,
    content: `The Fibonacci sequence is defined by a two-term recurrence: each term is the sum of its two immediate predecessors.

@academic[formula_callout:Fibonacci Numbers
$$F_1 = 1, \\quad F_2 = 1, \\quad F_n = F_{n-1} + F_{n-2} \\quad (n \\geq 3)$$]@

This produces the sequence $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, \\ldots$, where growth accelerates because each new term inherits the size of both its parents.

`,
  contentAfterRule7: `

Despite its recursive definition, the Fibonacci sequence has a closed-form expression known as Binet's formula:`,
  contentAfterRule7AfterRule8: `
where $\\psi = \\frac{1 - \\sqrt{5}}{2}$. The formula involves irrational numbers yet always yields an integer — a striking consequence of the algebraic relationship between $\\phi$ and $\\psi$.`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Fibonacci Numbers](!/algebra/sequences/fibonacci) →@`,
    link: '',
  },
  obj7: {
    title: `Triangular Numbers`,
    content: `The triangular numbers count dots arranged in successively larger equilateral triangles: one dot in the first row, two in the second, three in the third, and so on. The $n$-th triangular number is the sum of the first $n$ natural numbers:`,
  contentAfterRule12: `
The first terms are $1, 3, 6, 10, 15, 21, 28, 36, \\ldots$. Recursively, $T_n = T_{n-1} + n$ — each triangular number is built from the previous one by adding a new row.

The formula $T_n = \\frac{n(n+1)}{2}$ also equals the binomial coefficient $\\binom{n+1}{2}$, the number of ways to choose $2$ items from $n + 1$. This connection places triangular numbers at the intersection of summation, geometry, and **combinatorics**.

`,
  contentAfterRule12AfterRule13: `

Geometrically, two triangles of consecutive sizes fit together to form a square.`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Triangular Numbers](!/algebra/sequences/triangular-numbers) →@`,
    link: '',
  },
  obj8: {
    title: `Square Numbers`,
    content: `The square numbers are the perfect squares $1, 4, 9, 16, 25, 36, \\ldots$, given by $S_n = n^2$. Each can be visualized as dots filling a square grid with $n$ rows and $n$ columns.

Recursively, the sequence satisfies $S_n = S_{n-1} + (2n - 1)$. Each new square is built from the previous one by adding an L-shaped border of $2n - 1$ dots. This means every perfect square is a sum of consecutive odd numbers:`,
  contentAfterRule10: `
@academic[fact,id:consecutive-squares-difference:Consecutive squares differ by an odd number
Squares look irregularly spaced: $1, 4, 9, 16, 25$. $n^2 - (n - 1)^2 = 2n - 1$, the $n$-th odd number. So the gaps between squares are $1, 3, 5, 7, \\ldots$ and grow by $2$ each time.
---
builton: Square number | /algebra/definitions#square_number
summary: $n^2 - (n - 1)^2 = 2n - 1$.]@

This connects square numbers to [arithmetic sequences](!/algebra/sequences/arithmetic), since the odd numbers $1, 3, 5, 7, \\ldots$ form an arithmetic progression with common difference $2$.

The sum of the first $n$ squares has its own closed form:`,
  contentAfterRule10AfterRule11: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

This formula appears throughout mathematics — in variance calculations, area approximations, and [polynomial](!/algebra/polynomials) identities.

The [square numbers calculator](!/algebra/calculators/sequences/square-numbers) lists square numbers and tests whether a given number is a perfect square.

@academic[punchline:Each square grows from the one before by the next odd number, so the squares are running totals of the odd numbers.]@`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Square Numbers](!/algebra/sequences/square-numbers) →@`,
    link: '',
  },
  obj9: {
    title: `Prime Numbers`,
    content: `A prime number is an integer greater than $1$ whose only positive [divisors](!/arithmetic/divisibility) are $1$ and itself. The first primes are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\ldots$. The number $1$ is excluded by convention — it has only one divisor, not two.

Unlike every other sequence on this page, the primes follow no algebraic pattern. There is no formula that generates the $n$-th prime from $n$, no common difference, no common ratio, and no recurrence relation. Each prime must be discovered individually, typically by verifying that no integer from $2$ to $\\sqrt{p}$ divides it.

Euclid proved that the primes are infinite: no finite list can contain them all. The argument assumes finitely many primes $p_1, p_2, \\ldots, p_k$, forms the product $N = p_1 p_2 \\cdots p_k + 1$, and observes that $N$ is not divisible by any prime on the list — so either $N$ itself is prime or it has a prime factor missing from the list.

@academic[pitfall,aside:true,width:35%:Reading N as always prime
Taking $N = p_1 p_2 \\cdots p_k + 1$ to be a new prime fails for the list $2, 3, 5, 7, 11, 13$: $N = 30031 = 59 \\cdot 509$. The proof only needs a prime factor of $N$ outside the list, here $59$ or $509$.
[Read more](!#pitfall-reading-n-as-always-prime)]@

The construction works for any finite list of primes. For the list $2, 3, 5$ it gives $N = 31$, and for $2, 3, 5, 7$ it gives $N = 211$. In every case $N$ leaves remainder $1$ when divided by each prime on the list, so none of them can be a factor of $N$. That remainder is the only property of $N$ the argument uses.

Although primes never run out, they do thin out.

`,
  contentAfterRule9: `

The primes become sparser as numbers grow, but they never vanish entirely.

The [prime numbers calculator](!/algebra/calculators/sequences/prime-numbers) lists the first 10,000 primes, tests whether a number is prime and finds the $n$-th prime.`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Prime Numbers](!/algebra/sequences/prime-numbers) →@`,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page, one card per family of sequences: the general term on the left, and the sum or a second form on the right. Each card says how its terms are built and links to the section that explains it, and the buttons above the cards show one family at a time.

Arithmetic and geometric sequences each have a term formula and a sum formula; the geometric sum holds for every ratio except one. A harmonic sequence has only a term formula, since its partial sums have no closed form. The Fibonacci card sets the defining recurrence next to Binet's formula, and the last card holds the triangular and square numbers together with the sum of the first squares.`,
    before: ``,
    after: `The cards repeat one pattern. Once the first term and the rule that builds the next one are known, the general term gives any term straight from its position, without listing the terms before it, and where a sum formula exists it adds up a whole stretch of terms in one step.`,
    link: '',
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up often with the sequences on this page. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `The three slips come from three different topics on this page, but each one takes a formula or an argument beyond what it says. The $n$-th term formula counts $n - 1$ steps from the first term, the sum $\\frac{a_1}{1 - r}$ holds only when $|r| < 1$, and Euclid's proof shows that a list of primes always misses one, not that $N$ itself is prime. Putting $n = 1$ into the formula, comparing with the first partial sums, and factoring $30031$ settle the three cases.`,
    link: '',
  },
}

  const introContent = {
  id: 'intro',
  title: `Terms, Indices, and Patterns`,
  content: `A sequence is an ordered list of numbers where each element occupies a definite position. The position is the index, the element at that position is the term, and the rule connecting indices to terms — whether a formula, a recurrence, or an observed pattern — is the sequence's defining characteristic. Some sequences arise from repeated addition, others from repeated multiplication, and others from rules that resist any simple algebraic description. This page introduces the common language and notation, then maps out the principal families: progressions, figurate numbers, recursive sequences, and primes.`,
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Sequences in Mathematics",
    "description": "Learn about sequences: arithmetic, geometric, harmonic, Fibonacci, triangular, square, and prime numbers. Definitions, formulas, and recursive vs explicit forms.",
    "url": "https://www.learnmathclass.com/algebra/sequences",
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
      "name": "Mathematical Sequences"
    },
    "teaches": [
      "Definition and notation of sequences as functions on the natural numbers",
      "Explicit closed-form definitions versus recursive definitions",
      "Arithmetic sequences, common difference, and the arithmetic series formula",
      "Geometric sequences, common ratio, and finite and infinite geometric series",
      "Harmonic sequences and the divergence of the harmonic series",
      "Fibonacci numbers, triangular numbers, square numbers, and prime numbers"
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
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const seqArith = (n) => 3 * n - 1, seqGeo = (n) => 2 ** (n - 1);
  const seqDots = (fn, color) => [1, 2, 3, 4, 5, 6].map((n) => ({ fn, from: n, to: n, ends: ['closed', 'closed'], color }));
  const fpStepsFactors = { kind: 'pieces', svgTitle: 'Arithmetic 2, 5, 8, ... adds 3; geometric 1, 2, 4, ... doubles and overtakes at n = 5', xRange: [0, 7], yRange: [-2, 34], yStep: 4, xLetter: 'n',
    pieces: [
      { fn: seqArith, from: 99, to: 99, ends: [null, null], color: 'f', ghost: [[1, 6]] },
      { fn: seqGeo, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[1, 6]] },
      ...seqDots(seqArith, 'f'), ...seqDots(seqGeo, 'r'),
    ],
    notes: [{ x: 0.3, y: 30, text: 'add 3: 2, 5, 8, 11, 14, 17', pos: 'e', color: 'f' }, { x: 0.3, y: 26.5, text: 'double: 1, 2, 4, 8, 16, 32', pos: 'e', color: 'r' }, { x: 0.3, y: 23, text: 'doubling passes adding 3 at n = 5', pos: 'e' }],
    caption: 'Arithmetic grows by equal steps, geometric by equal factors' };
  const conceptIntroFigures = {
    twoRulesTable: ciTwoRulesTable,
  };

  const demoUnits = {
    triangular: demoUnitFrame({
      svg: binomialCoefficientDiagrams['pascal-n5'],
      caption: 'C(5, 2) = 10 is the fourth triangular number',
      text: 'The highlighted entry of Pascal&#8217;s triangle, C(5, 2), is reached by 10 downward paths, and 10 = 1 + 2 + 3 + 4 is a triangular number: the second diagonal of the triangle lists exactly the triangular numbers, because T&#8345; = C(n + 1, 2). Counting dots in a triangle and choosing 2 objects from n + 1 are the same count. Follow the diagonal down on the',
      href: '/algebra/visual-tools/binomial-coefficient',
      linkText: 'binomial coefficient visualizer',
    }),
    stepsFactors: demoUnitFrame({
      svg: renderFunctionPlotV4(fpStepsFactors),
      caption: 'Equal steps against equal factors',
      text: 'The first six terms of two sequences, plotted against their index n. The arithmetic 2, 5, 8, 11, &#8230; adds 3 each time, so its dots climb a straight line. The geometric 1, 2, 4, 8, &#8230; doubles each time, so its dots start lower and bend upward. Doubling overtakes adding 3 at n = 5, where 16 passes 14, and the gap then widens with every term.',
    }),
  };

  const arithmeticDiffCases = {
    prefaceTitle: 'What the common difference decides',
    preface: 'Each term of an arithmetic sequence is the previous one plus the same fixed value $d$. The sign of $d$ governs the direction of the whole sequence.',
    conclusionTitle: 'Takeaway',
    conclusion: 'The size of $d$ sets the spacing; its sign sets the direction. The sequence $7, 3, -1, -5, \\ldots$ has $d = -4$, each term falling four units below the previous.',
    parent: {
      kicker: 'Arithmetic sequence',
      formula: '$a_n = a_1 + (n - 1)d$',
      splitBy: 'the sign of $d$',
    },
    cases: [
      {
        id: 'up', condition: '$d > 0$',
        count: { n: '↑' },
        headline: 'Increases',
        desc: 'each term is larger than the one before',
      },
      {
        id: 'down', condition: '$d < 0$',
        count: { n: '↓' },
        headline: 'Decreases',
        desc: 'each term is smaller than the one before',
        example: '$7, 3, -1, -5, \\ldots$ with $d = -4$',
      },
      {
        id: 'flat', condition: '$d = 0$',
        count: { n: '=' },
        headline: 'Constant',
        desc: 'every term is identical',
      },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Overview-only
  // questions: the 1, 2, 4, 8, 16 table and fact box (Definition and
  // Notation), the halve-or-triple fact box (Explicit and Recursive), the
  // equal-steps-against-equal-factors figure (Geometric), how the harmonic,
  // triangular and square numbers are built from arithmetic sequences, and
  // the missing formula for the primes.
  const faqQuestions = {
    obj1: {
      question: "What comes after $1, 2, 4, 8, 16$?",
      answer: "It depends on the rule, not on the list. Doubling gives $32$, from $a_n = 2^{n-1}$. But the same five numbers count the regions a circle falls into when $n$ points on it are joined by every chord, with no three chords meeting at one point, and that count continues with $31$. Its rule is $\\binom{n}{4} + \\binom{n}{2} + 1$, which agrees with $2^{n-1}$ for $n = 1$ to $5$ and then falls behind. A few terms never fix a sequence; only its rule does.",
      sectionId: "1"
    },
    obj2: {
      question: "Does every starting number reach $1$ under the halve-or-triple-plus-one rule?",
      answer: "No one knows. The rule halves an even term and turns an odd term $t$ into $3t + 1$. Every starting value tried so far reaches $1$, but no proof exists that all of them do; the question is known as the Collatz conjecture. Even small starts can wander far: from $27$ the sequence climbs as high as $9232$ and needs $111$ steps to reach $1$. A recursive rule this short can still be beyond anyone's power to predict.",
      sectionId: "2"
    },
    obj3: {
      question: "Does a geometric sequence always overtake an arithmetic one?",
      answer: "Yes, when the geometric sequence has $a_1 > 0$ and $r > 1$. An arithmetic sequence moves by equal steps $d$, while a geometric one moves by equal factors, so its steps grow with every term and eventually outrun any fixed $d$. Compare $2, 5, 8, 11, \\ldots$, adding $3$, with $1, 2, 4, 8, \\ldots$, doubling: at $n = 4$ the terms are $11$ and $8$, but at $n = 5$ they are $14$ and $16$, and from then on the gap only widens.",
      sectionId: "4"
    },
    obj4: {
      question: "Which other sequences are built from arithmetic sequences?",
      answer: "At least three on this page. A harmonic sequence is the reciprocals of an arithmetic one: $1, \\frac{1}{2}, \\frac{1}{3}, \\ldots$ comes from $1, 2, 3, \\ldots$. The triangular numbers are running totals of $1, 2, 3, \\ldots$ (common difference $1$): $T_n = 1 + 2 + \\cdots + n$. The square numbers are running totals of the odd numbers $1, 3, 5, \\ldots$ (common difference $2$): $n^2 = 1 + 3 + \\cdots + (2n - 1)$.",
      sectionId: "8"
    },
    obj5: {
      question: "Is there a formula for the $n$th prime?",
      answer: "No practical one is known. Unlike the other sequences on this page, the primes have no common difference, no common ratio and no recurrence, so each prime is found on its own, usually by checking that no integer from $2$ up to $\\sqrt{p}$ divides it. What is known is how they thin out: by the prime number theorem, roughly one integer in every $\\ln n$ near $n$ is prime, so about one in $14$ near a million.",
      sectionId: "9"
    }
  }

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'counting-n-steps-instead-of-n-1', name: `Counting n steps instead of n − 1`, errorAt: 1,
        what: `In the general term of an arithmetic sequence, $d$ is multiplied by the position $n$ instead of by $n - 1$, the number of steps from the first term.`,
        wrong: [`For $7, 3, -1, -5, \\ldots$ with $a_1 = 7$ and $d = -4$,`, `$$a_4 = 7 + 4 \\cdot (-4) = -9$$`],
        right: [`For $7, 3, -1, -5, \\ldots$ with $a_1 = 7$ and $d = -4$,`, `From place $1$ to place $4$ there are $3$ steps.`, `$$a_4 = 7 + (4 - 1) \\cdot (-4) = 7 - 12 = -5$$`, `This matches the fourth term of the listed sequence.`],
        why: `The formula is remembered as "first term plus $n$ times $d$", and the fact that $a_1$ already occupies the first place, before any $d$ is added, gets lost.`,
        check: `Put $n = 1$ into the formula; it must return $a_1$. The wrong version gives $7 + 1 \\cdot (-4) = 3$, which is the second term, while $7 + 0 \\cdot (-4) = 7$.` },
      { id: 'summing-a-series-that-diverges', name: `Summing a series that diverges`, errorAt: 1,
        what: `The infinite-sum formula $S = \\frac{a_1}{1 - r}$ is applied to a geometric series whose ratio has size $1$ or more.`,
        wrong: [`For $3 + 12 + 48 + 192 + \\cdots$ with $a_1 = 3$ and $r = 4$,`, `$$S = \\frac{3}{1 - 4} = \\frac{3}{-3} = -1$$`],
        right: [`For $3 + 12 + 48 + 192 + \\cdots$ with $a_1 = 3$ and $r = 4$,`, `$|r| = 4 \\geq 1$, so the terms do not shrink. The partial sums are $3, 15, 63, 255, \\ldots$, and they grow without bound. The series diverges and has no sum.`],
        why: `The formula needs only $a_1$ and $r$ and returns a number for every ratio except $r = 1$. The condition $|r| < 1$ is written beside it, not inside it, and is easy to leave behind.`,
        check: `Compare the answer with the first few partial sums. A series of positive terms cannot add up to a negative number: here every partial sum is positive and larger than the one before, so the sums cannot be approaching $-1$. Checking $|r| < 1$ first avoids the problem.` },
      { id: 'reading-n-as-always-prime', name: `Reading N as always prime`, errorAt: 0,
        what: `In Euclid's proof, the number $N = p_1 p_2 \\cdots p_k + 1$ is taken to be a new prime, as if the construction always produced primes.`,
        wrong: [`The lists $2$, then $2, 3$, then $2, 3, 5$, then $2, 3, 5, 7$, then $2, 3, 5, 7, 11$ give $N = 3, 7, 31, 211, 2311$, all prime, so the next list should give a prime too:
$$N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 \\text{ is prime}$$`],
        right: [`$30031 = 59 \\cdot 509$, so $N$ is not prime. Neither $59$ nor $509$ is on the list $2, 3, 5, 7, 11, 13$, so the list still misses a prime, which is all the proof claims.`],
        why: `The first five cases are all prime, and the proof is often summarised as "multiply the primes and add one to get a new prime", which drops the second branch of the argument.`,
        check: `The proof ends in two cases, "$N$ is prime" or "$N$ has a prime factor missing from the list". Either way a prime is missing, and the argument never needs to know which case holds. Dividing $30031$ by $59$ gives exactly $509$.` },
    ],
  };

  // FormulaSheet pilot 2026-11-05: the page's own formula boxes, unchanged, grouped by family.
  // A family with an odd number of formulas leaves its last slot empty ('').
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'arithmetic', name: 'Arithmetic', sub: 'Each term adds the same common difference $d$ to the one before; [arithmetic sequences](!#3) derives both formulas.', pairs: [
        [{ formula: '$a_n = a_1 + (n - 1)d$', text: 'The $n$-th term: start at $a_1$ and add $d$ once for each of the $n - 1$ steps.' },
         { formula: '$\\displaystyle S_n = \\frac{n}{2}(a_1 + a_n)$', text: 'The sum of the first $n$ terms: the number of terms times the average of the first and the last.' }],
      ] },
      { id: 'geometric', name: 'Geometric', sub: 'Each term multiplies the one before by the same common ratio $r$; the formulas come from [geometric sequences](!#4).', pairs: [
        [{ formula: '$a_n = a_1 \\cdot r^{n-1}$', text: 'The $n$-th term: start at $a_1$ and multiply by $r$ once for each of the $n - 1$ steps.' },
         { formula: '$\\displaystyle S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r} \\quad (r \\neq 1)$', text: 'The sum of the first $n$ terms, for every ratio except $r = 1$.' }],
      ] },
      { id: 'harmonic', name: 'Harmonic', sub: 'The reciprocals of an arithmetic sequence, as [harmonic sequences](!#5) shows.', pairs: [
        [{ formula: '$\\displaystyle a_n = \\frac{1}{b_1 + (n-1)d}$', text: 'One over the $n$-th term of the arithmetic sequence with first term $b_1$ and difference $d$. There is no sum formula: the partial sums have no closed form.' }, ''],
      ] },
      { id: 'fibonacci', name: 'Fibonacci', sub: 'Each term is the sum of the two before it; [Fibonacci numbers](!#6) gives both forms.', pairs: [
        [{ formula: '$F_1 = 1, \\quad F_2 = 1, \\quad F_n = F_{n-1} + F_{n-2} \\quad (n \\geq 3)$', text: 'The definition: two starting ones, then each term adds its two predecessors.' },
         { formula: '$\\displaystyle F_n = \\frac{\\phi^n - \\psi^n}{\\sqrt{5}}$', text: "Binet's formula gives $F_n$ directly from the golden ratio $\\phi$ and $\\psi = \\frac{1 - \\sqrt{5}}{2}$, and always returns a whole number." }],
      ] },
      { id: 'figurate', name: 'Triangular and square', sub: 'Numbers that count dots in triangles and squares, from [triangular numbers](!#7) and [square numbers](!#8).', pairs: [
        [{ formula: '$\\displaystyle T_n = 1 + 2 + 3 + \\cdots + n = \\frac{n(n+1)}{2}$', text: 'The $n$-th triangular number is the sum of the first $n$ natural numbers.' },
         { formula: '$n^2 = 1 + 3 + 5 + \\cdots + (2n - 1)$', text: 'Every perfect square is a sum of consecutive odd numbers.' }],
        [{ formula: '$\\displaystyle \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$', text: 'The sum of the first $n$ square numbers.' }, ''],
      ] },
    ],
  };

   return {
  props:{
    pageTheorems,
    pitfallData,
    formulaSummaryData,
    faqQuestions,
    arithmeticDiffCases,
    demoUnits,
    conceptIntroFigures,
     sectionsContent,
     introContent,
     schemas,
     seoData: {
       title: "Sequences: Arithmetic, Geometric & More | Learn Math Class",
       description: "Learn about sequences: arithmetic, geometric, harmonic, Fibonacci, triangular, square, and prime numbers. Definitions, formulas, and recursive vs explicit forms.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences",
       name: "Sequences in Mathematics"
     },
   }
}
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function SequencesPage({ pageTheorems,  pitfallData,formulaSummaryData,faqQuestions, arithmeticDiffCases, seoData, sectionsContent, introContent, schemas, demoUnits, conceptIntroFigures}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `What comes after 1, 2, 4, 8, 16?`,
        content: [
          `Most people answer $32$: each number doubles the one before. But the same five numbers also count the regions a circle falls into when points on it are joined by chords — and that count continues with $31$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Two rules agree on the first five positions and part at the sixth.`,
        content: [
          ciTable('twoRulesTable'),
          `The first five numbers cannot tell the two apart. What decides the sixth is the rule, not the list.`,
        ],
      },
      {
        id: 'pattern',
        lead: `A sequence is fixed by its rule: for every position, the rule says which number stands there.`,
        content: [
          `A sequence assigns a number to each positive integer. The input is the **index** $n$, the output is the **term** $a_n$. Writing $a_1, a_2, a_3, \\ldots$ lists the terms in order; the subscript tells you where each term sits.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **sequence** is a function that assigns a number $a_n$ to each positive integer $n$; $a_n$ is the term in position $n$.`,
        formula: [
          `Formally, a sequence is a function $f: \\mathbb{N} \\to \\mathbb{R}$ — it takes a natural number and returns a real number. The function viewpoint makes precise what "ordered list" means: two sequences are equal exactly when $a_n = b_n$ for every index $n$.`,
          `Two notations are standard. The brace form $\\{a_n\\}_{n=1}^{\\infty}$ names the entire sequence as a single object. The listing form $a_1, a_2, a_3, \\ldots$ displays individual terms. Both are used interchangeably throughout this section.`,
        ],
        footer: `So doubling, $a_n = 2^{n-1}$, and the circle-region count are two different sequences, even though their first five terms are the same.`,
      },
      {
        id: 'kind',
        lead: `A sequence can stop after finitely many terms or go on forever — and "…" only works once the rule is known.`,
        content: [
          `A sequence can be **finite** (a fixed number of terms, such as $3, 7, 11, 15$) or **infinite** (continuing without end, such as $1, 4, 9, 16, \\ldots$). The ellipsis signals that the pattern continues, though what "the pattern" is must be stated explicitly — the sequence $1, 2, 4, \\ldots$ could be [powers](!/algebra/powers) of $2$, or the start of something else entirely.`,
        ],
      },
      {
        id: 'caveat',
        lead: `A rule can be given as a formula for each term, or as a recipe that builds each term from earlier ones.`,
        content: `Doubling can be written $a_n = 2^{n-1}$ or as "start at $1$, then double". The two styles are compared in [explicit and recursive definitions](!/algebra/sequences#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers explicit and recursive definitions, arithmetic, geometric and harmonic sequences, and the Fibonacci, triangular, square and prime numbers.`,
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
            current={'/algebra/sequences'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to convert a recursive formula to an explicit one](!/algebra/methods/recursive-to-explicit) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-arithmetic-general-term'} id="arithmetic-general-term" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <Theorem key={'thm-arithmetic-series-sum'} id="arithmetic-series-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1AfterRule2,
          <DiagramFrame
            key={'obj3-diagram'}
            id="arithmetic-sequence-difference-cases"
            title="The sign of the common difference"
            source="/algebra/sequences"
          >
            <CaseSplit data={arithmeticDiffCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-geometric-general-term'} id="geometric-general-term" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3,
          <Theorem key={'thm-geometric-series-sum'} id="geometric-series-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3AfterRule4,
          <Theorem key={'thm-infinite-geometric-series'} id="infinite-geometric-series" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule3AfterRule4AfterRule5,
          <div key={'unit-stepsFactors'} dangerouslySetInnerHTML={{ __html: demoUnits.stepsFactors }} />,
          `Any geometric sequence with a₁ > 0 and r > 1 eventually passes any arithmetic one, whatever its d.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-am-gm-hm'} id="am-gm-hm" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-golden-ratio-limit'} id="golden-ratio-limit" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule7,
          <Theorem key={'thm-binet-formula'} id="binet-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule7AfterRule8,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-triangular-number-formula'} id="triangular-number-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule12,
          <Theorem key={'thm-consecutive-triangular-sum'} id="consecutive-triangular-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule12AfterRule13,
                  <div key={'unit-triangular'} dangerouslySetInnerHTML={{ __html: demoUnits.triangular }} />,
          `The square numbers, treated next, are sums of two consecutive triangular numbers.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-sum-of-odd-numbers'} id="sum-of-odd-numbers" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule10,
          <Theorem key={'thm-sum-of-squares-formula'} id="sum-of-squares-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule10AfterRule11,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-prime-number-theorem'} id="prime-number-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule9,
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
            id="sequence-formula-summary"
            title="Sequence formulas"
            source="/algebra/sequences"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
          
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="sequence-pitfalls"
            title="Common pitfalls with sequences"
            source="/algebra/sequences"
            after={sectionsContent.obj10.after}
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
        title:`Sequences FAQ`,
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Sequences</h1>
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
