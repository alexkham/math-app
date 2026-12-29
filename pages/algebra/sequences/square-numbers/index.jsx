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
  hubDescription: "Square numbers 1, 4, 9, 16 as a sequence. The page covers the definition and notation, the recursive form and the sums of consecutive odd numbers, divisibility properties, the formula for the sum of squares, and the connections to triangular numbers.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="10.0" cy="46.0" r="1.6" fill="#185FA5"/><circle cx="20.0" cy="46.0" r="1.6" fill="#854F0B"/><circle cx="24.5" cy="46.0" r="1.6" fill="#854F0B"/><circle cx="20.0" cy="41.5" r="1.6" fill="#854F0B"/><circle cx="24.5" cy="41.5" r="1.6" fill="#854F0B"/><circle cx="36.0" cy="46.0" r="1.6" fill="#27500A"/><circle cx="40.5" cy="46.0" r="1.6" fill="#27500A"/><circle cx="45.0" cy="46.0" r="1.6" fill="#27500A"/><circle cx="36.0" cy="41.5" r="1.6" fill="#27500A"/><circle cx="40.5" cy="41.5" r="1.6" fill="#27500A"/><circle cx="45.0" cy="41.5" r="1.6" fill="#27500A"/><circle cx="36.0" cy="37.0" r="1.6" fill="#27500A"/><circle cx="40.5" cy="37.0" r="1.6" fill="#27500A"/><circle cx="45.0" cy="37.0" r="1.6" fill="#27500A"/><circle cx="56.0" cy="46.0" r="1.6" fill="#0C447C"/><circle cx="60.5" cy="46.0" r="1.6" fill="#0C447C"/><circle cx="65.0" cy="46.0" r="1.6" fill="#0C447C"/><circle cx="69.5" cy="46.0" r="1.6" fill="#0C447C"/><circle cx="56.0" cy="41.5" r="1.6" fill="#0C447C"/><circle cx="60.5" cy="41.5" r="1.6" fill="#0C447C"/><circle cx="65.0" cy="41.5" r="1.6" fill="#0C447C"/><circle cx="69.5" cy="41.5" r="1.6" fill="#0C447C"/><circle cx="56.0" cy="37.0" r="1.6" fill="#0C447C"/><circle cx="60.5" cy="37.0" r="1.6" fill="#0C447C"/><circle cx="65.0" cy="37.0" r="1.6" fill="#0C447C"/><circle cx="69.5" cy="37.0" r="1.6" fill="#0C447C"/><circle cx="56.0" cy="32.5" r="1.6" fill="#0C447C"/><circle cx="60.5" cy="32.5" r="1.6" fill="#0C447C"/><circle cx="65.0" cy="32.5" r="1.6" fill="#0C447C"/><circle cx="69.5" cy="32.5" r="1.6" fill="#0C447C"/><text x="40" y="62" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">1, 4, 9, 16, &#8230;</text><text x="40" y="74" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">n&#178;</text></svg>`,
}


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/square-numbers')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/algebra/sequences/square-numbers')

  const keyWords = [
    "square numbers",
    "perfect squares",
    "square number sequence",
    "sum of squares formula",
    "sum of consecutive odd numbers",
    "perfect square test",
    "figurate numbers",
    "square numbers properties",
    "gnomon square numbers",
    "Pythagorean triples",
    "square vs triangular numbers",
    "perfect square last digit",
    "perfect square modulo",
    "nth square number",
    "square numbers examples",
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
//     content: `The $n$-th square number is:

// $$S_n = n^2$$

// The name reflects the geometric construction: arrange $n^2$ dots in a square grid with $n$ rows and $n$ columns. The first square numbers are:

// $$1, 4, 9, 16, 25, 36, 49, 64, 81, 100, \\ldots$$

// A positive integer is called a **perfect square** if it equals $n^2$ for some integer $n$. Testing whether a number is a perfect square amounts to checking whether its [square root](!/algebra/roots) is an integer.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Recursive Form and Odd Number Sums`,
//     content: `Each square number can be built from the previous one by adding an L-shaped border — a **gnomon** — containing $2n - 1$ dots:

// $$S_1 = 1, \\quad S_n = S_{n-1} + (2n - 1)$$

// The increments $1, 3, 5, 7, 9, \\ldots$ are the odd numbers, which form an [arithmetic sequence](!/algebra/sequences/arithmetic) with first term $1$ and common difference $2$. Summing all the increments gives:

// $$n^2 = 1 + 3 + 5 + \\cdots + (2n - 1)$$

// Every perfect square is a sum of consecutive odd numbers starting from $1$. This identity can be verified by the arithmetic series formula: the sum of the first $n$ odd numbers is $\\frac{n}{2}(1 + (2n-1)) = n^2$.

// The difference between consecutive squares is always odd: $S_n - S_{n-1} = 2n - 1$. This means no two consecutive integers are both perfect squares — there is always an odd gap between neighboring squares, and that gap widens as $n$ grows.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Properties`,
//     content: `Perfect squares have distinctive divisibility patterns. A perfect square modulo $4$ is always $0$ or $1$ — never $2$ or $3$. This is because even numbers squared give multiples of $4$, and odd numbers squared give $1$ more than a multiple of $4$. Similarly, a perfect square modulo $3$ is always $0$ or $1$ — never $2$.

// The last digit of a perfect square can only be $0, 1, 4, 5, 6,$ or $9$. Any integer ending in $2, 3, 7,$ or $8$ is immediately ruled out as a perfect square, without computing any square root.

// Consecutive perfect squares are always [coprime](!/arithmetic/divisibility): $\\gcd(n^2, (n+1)^2) = 1$, because $\\gcd(n, n+1) = 1$ and the GCD of squares equals the square of the GCD.

// The number of perfect squares up to $N$ is $\\lfloor \\sqrt{N} \\rfloor$. Perfect squares become increasingly sparse — the gap between $n^2$ and $(n+1)^2$ is $2n + 1$, which grows linearly. Among the first $100$ integers, $10$ are perfect squares; among the first $10{,}000$, only $100$ are.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Sum of Squares`,
//     content: `The sum of the first $n$ square numbers is:

// $$\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$$

// One derivation uses the telescoping identity $(k+1)^3 - k^3 = 3k^2 + 3k + 1$. Summing both sides from $k = 1$ to $n$:

// $$(n+1)^3 - 1 = 3\\sum k^2 + 3\\sum k + n$$

// Substituting $\\sum k = \\frac{n(n+1)}{2}$ and solving for $\\sum k^2$ gives the result.

// For example, the sum of the first $5$ squares is $1 + 4 + 9 + 16 + 25 = 55$, which matches $\\frac{5 \\cdot 6 \\cdot 11}{6} = 55$.

// This formula contrasts with the [triangular number](!/algebra/sequences/triangular-numbers) sum $\\sum k = \\frac{n(n+1)}{2}$, which is quadratic in $n$. The sum of squares is cubic — each additional term contributes a squared value, making the total grow faster.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Connections to Triangular Numbers`,
//     content: `Square numbers and [triangular numbers](!/algebra/sequences/triangular-numbers) are linked by the identity:

// $$S_n = T_n + T_{n-1}$$

// Every perfect square is the sum of two consecutive triangular numbers. For $n = 4$: $16 = T_4 + T_3 = 10 + 6$. The geometric proof is direct: cut a square grid of $n^2$ dots along the diagonal staircase. The dots on and above the staircase form a triangle with $n$ rows ($T_n$ dots), and the dots below form a triangle with $n-1$ rows ($T_{n-1}$ dots).

// Another connection runs through Pythagorean triples — sets of three positive integers $(a, b, c)$ satisfying $a^2 + b^2 = c^2$. Every primitive Pythagorean triple can be generated by choosing integers $m > n > 0$ with $\\gcd(m, n) = 1$ and opposite parity, then setting:

// $$a = m^2 - n^2, \\quad b = 2mn, \\quad c = m^2 + n^2$$

// The triple $(3, 4, 5)$ comes from $m = 2, n = 1$; the triple $(5, 12, 13)$ from $m = 3, n = 2$. Pythagorean triples connect square numbers to geometry — each triple defines a right triangle with integer side lengths.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// }


// /algebra/sequences/square-numbers — sectionsContent v2
// 5 callouts: obj1 (1), obj2 (2), obj4 (1), obj5 (1). obj3 untouched.

// Concept introduction (section 1, "Definition") — template G, exclusion.
// Running instance: piles of 12, 16, 20, 25, 30 and 36 tiles, three of which
// lay out as full squares; picture: dot squares 1 to 4. Old obj1 text is kept
// in sectionsContent.obj1, unused; its two formula boxes, formulas link and
// four passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTilesTable = ciTableOpen(['tiles', 'closest layout', 'full square?']) +
  ciRow(['12', '3 rows of 4', 'no']) +
  ciRow(['16', '4 rows of 4', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['20', '4 rows of 5', 'no']) +
  ciRow(['25', '5 rows of 5', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['30', '5 rows of 6', 'no']) +
  ciRow(['36', '6 rows of 6', 'yes'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `The $n$-th square number is:

@academic[formula_callout:Square Number Formula
$$S_n = n^2$$
/algebra/formulas#square_number_formula]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The name reflects the geometric construction: arrange $n^2$ dots in a square grid with $n$ rows and $n$ columns. The first square numbers are:

@academic[formula_callout:Definition
$$1, 4, 9, 16, 25, 36, 49, 64, 81, 100, \\ldots$$]@

A positive integer is called a **perfect square** if it equals $n^2$ for some integer $n$. Testing whether a number is a perfect square amounts to checking whether its [square root](!/algebra/roots) is an integer.

To list square numbers or test whether a number is a perfect square, use the [square numbers calculator](!/algebra/calculators/sequences/square-numbers).`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Square Number Notation`,
      lead:`A subscripted letter for the n-th square, a rule that adds the next odd number, and sigma for the running total.`,
      inherited:`The subscript as position, the brace form and sigma are set out at [sequence notation](!/algebra/sequences/arithmetic#notation); $n^2$ is read as in [exponent notation](!/algebra/powers#2).`,
      entries:[
        {
          id:'square-term',
          tex:`$S_n = n^2$`,
          read:`S sub n — the n-th square number`,
          means:`One term, not a sum: $S_5 = 25$. The page's letter for $1, 4, 9, 16, \\ldots$, the dots in an $n \\times n$ grid.`,
          cases:`Starts at $S_1 = 1$. A perfect square is any integer equal to some $n^2$; $0$ counts when the list starts at $S_0$.`,
          alsoWritten:`$n^2$ alone — most texts skip the letter.`,
          sameGlyphElsewhere:`On the [arithmetic](!/algebra/sequences/arithmetic#5) and [geometric](!/algebra/sequences/geometric#notation) pages $S_n$ is a partial sum. Here it is a single term.`,
        },
        {
          id:'square-recursion',
          tex:`$S_n = S_{n-1} + (2n - 1)$`,
          read:`each square is the one before plus the n-th odd number`,
          means:`Going from $(n-1)^2$ to $n^2$ adds an L-shaped border of $2n - 1$ dots. Unrolled, the rule says the first $n$ odd numbers add up to $n^2$ ([section 2](!#2)).`,
          cases:`Needs the anchor $S_1 = 1$.`,
          confusedWith:`$2n + 1$ — the odd number after the n-th one; it builds $S_{n+1}$ from $S_n$.`,
        },
        {
          id:'sum-of-squares',
          tex:`$\\sum_{k=1}^{n} k^2$`,
          read:`the sum of k squared, for k from one to n`,
          means:`Square each term, then add: $1 + 4 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}$ ([section 4](!#4)).`,
          alsoWritten:`$1^2 + 2^2 + \\cdots + n^2$; $\\sum k^2$ with the bounds understood.`,
          confusedWith:`$\\left(\\sum_{k=1}^{n} k\\right)^2$ — add first, then square. For $n = 5$: $55$ against $225$.`,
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
    title: `Recursive Form and Odd Number Sums`,
    content: `@fact[odd-number-is-difference-of-squares]@

Each square number can be built from the previous one by adding an L-shaped border — a **gnomon** — containing $2n - 1$ dots:

@academic[formula_callout:Recursive Form (Square Numbers)
$$S_1 = 1, \\quad S_n = S_{n-1} + (2n - 1)$$
/algebra/formulas#recursive_form_square_numbers]@

The increments $1, 3, 5, 7, 9, \\ldots$ are the odd numbers, which form an [arithmetic sequence](!/algebra/sequences/arithmetic) with first term $1$ and common difference $2$. Summing all the increments gives:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Using the last odd number as n
Taking $1 + 3 + 5 + \\cdots + 99$ as $99^2 = 9801$ squares the last term. The last term is $2n - 1 = 99$, so $n = 50$ and the sum is $50^2 = 2500$.
[Read more](!#pitfall-using-the-last-odd-number-as-n)]@

Every perfect square is a sum of consecutive odd numbers starting from $1$. This identity can be verified by the arithmetic series formula: the sum of the first $n$ odd numbers is $\\frac{n}{2}(1 + (2n-1)) = n^2$.

The difference between consecutive squares is always odd: $S_n - S_{n-1} = 2n - 1$. This means no two consecutive integers are both perfect squares — there is always an odd gap between neighboring squares, and that gap widens as $n$ grows.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Properties`,
    content: `Perfect squares have distinctive divisibility patterns. A perfect square modulo $4$ is always $0$ or $1$ — never $2$ or $3$. This is because even numbers squared give multiples of $4$, and odd numbers squared give $1$ more than a multiple of $4$. Similarly, a perfect square modulo $3$ is always $0$ or $1$ — never $2$.

The last digit of a perfect square can only be $0, 1, 4, 5, 6,$ or $9$. Any integer ending in $2, 3, 7,$ or $8$ is immediately ruled out as a perfect square, without computing any square root.

@academic[pitfall,aside:true,width:35%:Reading the last-digit test backwards
Calling $26$ a square because it ends in $6$: $5^2 = 25$ and $6^2 = 36$, so $26$ lies between two squares. A good last digit only keeps a number possible; $\\sqrt{N}$ must still be a whole number.
[Read more](!#pitfall-reading-the-last-digit-test-backwards)]@

Both tests are quick filters: each looks at one feature of the number, its remainder or its last digit, and needs no root at all. A number that fails either one is ruled out at once, which makes them useful for large candidates such as $7{,}382$, which ends in $2$, or $15{,}643$, which leaves remainder $3$ on division by $4$.

Consecutive perfect squares are always [coprime](!/arithmetic/divisibility): $\\gcd(n^2, (n+1)^2) = 1$, because $\\gcd(n, n+1) = 1$ and the GCD of squares equals the square of the GCD.

The number of perfect squares up to $N$ is $\\lfloor \\sqrt{N} \\rfloor$. Perfect squares become increasingly sparse — the gap between $n^2$ and $(n+1)^2$ is $2n + 1$, which grows linearly. Among the first $100$ integers, $10$ are perfect squares; among the first $10{,}000$, only $100$ are.


The last two digits are restricted as well. A number and the number $50$ larger have squares ending in the same two digits, since $(n + 50)^2 = n^2 + 100n + 2500$, and the same holds for $n$ and $50 - n$. The squares of $0$ to $25$ therefore produce every possible ending, and only $22$ of the $100$ endings from $00$ to $99$ ever occur: $00, 01, 04, 09, 16, 21, 24, 25, 29, 36, \\ldots$`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Sum of Squares`,
    content: `The sum of the first $n$ square numbers is:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

One derivation uses the telescoping identity $(k+1)^3 - k^3 = 3k^2 + 3k + 1$. Summing both sides from $k = 1$ to $n$:

@academic[formula_callout:Sum of Squares
$$(n+1)^3 - 1 = 3\\sum k^2 + 3\\sum k + n$$]@

Substituting $\\sum k = \\frac{n(n+1)}{2}$ and solving for $\\sum k^2$ gives the result.`,
    afterProof: `For example, the sum of the first $5$ squares is $1 + 4 + 9 + 16 + 25 = 55$, which matches $\\frac{5 \\cdot 6 \\cdot 11}{6} = 55$.

@academic[pitfall,aside:true,width:35%:Squaring the sum instead of summing the squares
Writing $1^2 + 2^2 + \\cdots + 5^2$ as $(1 + 2 + \\cdots + 5)^2$ gives $15^2 = 225$. Each term is squared separately: $1 + 4 + 9 + 16 + 25 = 55$.
[Read more](!#pitfall-squaring-the-sum-instead-of-summing-the-squares)]@

This formula contrasts with the [triangular number](!/algebra/sequences/triangular-numbers) sum $\\sum k = \\frac{n(n+1)}{2}$, which is quadratic in $n$. The sum of squares is cubic — each additional term contributes a squared value, making the total grow faster.

Stacked cannonballs show the sum in solid form. A square pyramid of balls with an $n \\times n$ layer at the bottom, an $(n-1) \\times (n-1)$ layer above it, and so on up to a single ball at the top holds exactly $1^2 + 2^2 + \\cdots + n^2$ balls: $55$ for a pyramid $5$ layers high and $385$ for one $10$ layers high.


For large $n$ the count is close to $\\frac{n^3}{3}$, because the formula expands to $\\frac{n(n+1)(2n+1)}{6} = \\frac{n^3}{3} + \\frac{n^2}{2} + \\frac{n}{6}$. The leading term $\\frac{n^3}{3}$ is the volume of a solid pyramid with an $n \\times n$ base and height $n$, and the balls overshoot it by $\\frac{n^2}{2} + \\frac{n}{6}$: for $n = 10$, that is $385 - 333\\frac{1}{3} = 51\\frac{2}{3}$.

@academic[punchline:Summing squares raises the degree by one: the first $n$ squares add up to a cubic in $n$, close to $\\frac{n^3}{3}$.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Connections to Triangular Numbers`,
    content: `Square numbers and [triangular numbers](!/algebra/sequences/triangular-numbers) are linked by the identity:`,
  contentAfterRule3: `
Every perfect square is the sum of two consecutive triangular numbers. For $n = 4$: $16 = T_4 + T_3 = 10 + 6$. The geometric proof is direct: cut a square grid of $n^2$ dots along the diagonal staircase. The dots on and above the staircase form a triangle with $n$ rows ($T_n$ dots), and the dots below form a triangle with $n-1$ rows ($T_{n-1}$ dots).

Another connection runs through Pythagorean triples — sets of three positive integers $(a, b, c)$ satisfying $a^2 + b^2 = c^2$. Every primitive Pythagorean triple, with its legs in either order, can be generated by choosing integers $m > n > 0$ with $\\gcd(m, n) = 1$ and opposite parity, then setting:`,
  contentAfterRule3AfterRule4: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

The triple $(3, 4, 5)$ comes from $m = 2, n = 1$; the triple $(5, 12, 13)$ from $m = 3, n = 2$. Pythagorean triples connect square numbers to geometry — each triple defines a right triangle with integer side lengths.`,
    before: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page on one set of cards. Each card gives the formula's name, the formula and a note on what it means, with a link to the section that explains it.

The first three cards describe a square number three ways: directly from its position, by adding one L-shaped border at a time, and as a sum of consecutive odd numbers. The fourth adds up the first squares. The last two connect squares to other numbers: two neighbouring triangular numbers make a square, and differences and sums of squares generate Pythagorean triples.`,
    before: ``,
    after: `The cards show the same object from several sides. The direct formula is the fastest way to a single square, the recursive form and the odd-number sum explain why squares grow the way they do, and the last two cards are where squares meet triangles and right triangles.`,
    link: '',
  },
  obj6: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again with square numbers. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Two of the slips put the wrong number into a formula: the sum of the first $n$ odd numbers is $n^2$, where $n$ counts the terms rather than naming the last one, and a sum of squares is not the square of a sum. The third reads a test that can only rule numbers out as if it could confirm them. A short case such as $1 + 3 + 5 = 9$, or the two squares on either side of a number, settles each of them.`,
    link: '',
  },
}


  const introContent = {
  id: 'intro',
  title: `Perfect Squares as a Sequence`,
  content: `The square numbers $1, 4, 9, 16, 25, \\ldots$ are among the most recognizable sequences in mathematics. Each is the product of an integer with itself, each can be visualized as dots filling a square grid, and each is a sum of consecutive odd numbers. Their properties connect to arithmetic sequences, triangular numbers, and divisibility.`,
}

  // FAQ pass 2026-10-31: kept obj2 and obj3; rewrote the end of obj1 (the
  // remainder test is a second filter, not a stronger one: 26 passes the
  // digit test and fails mod 4, 13 the other way round). Added two-digit
  // endings (paragraph and fact box under "Properties"), the cannonball
  // pyramid (fact box under "Sum of Squares") and which Pythagorean triples
  // the generator gives (one sentence under "Connections to Triangular
  // Numbers").
  const faqQuestions = {
    obj1: {
      question: "How can you tell at a glance that a number is not a perfect square?",
      answer: "Check its last digit. Perfect squares can only end in $0, 1, 4, 5, 6$ or $9$, so anything ending in $2, 3, 7$ or $8$ is ruled out immediately without computing a root. A second test uses remainders: a perfect square is always $0$ or $1$ modulo $4$, never $2$ or $3$, which catches $26$ even though it ends in $6$.",
      sectionId: "3"
    },
    obj2: {
      question: "How rare are perfect squares among the integers?",
      answer: "They thin out steadily, because the gap between $n^2$ and $(n+1)^2$ is $2n + 1$ and grows without limit. The count up to $N$ is $\\lfloor \\sqrt{N} \\rfloor$, so ten of the first hundred integers are perfect squares, but only a hundred of the first ten thousand. The proportion keeps falling.",
      sectionId: "3"
    },
    obj3: {
      question: "Can two consecutive perfect squares share a common factor?",
      answer: "Never, other than $1$. Consecutive squares are always coprime: $\\gcd(n^2, (n+1)^2) = 1$. It follows from the fact that $n$ and $n + 1$ are themselves coprime, since consecutive integers share no factor, and squaring preserves that because the GCD of squares is the square of the GCD.",
      sectionId: "3"
    },
    obj4: {
      question: "Can a perfect square end in any two digits?",
      answer: "No: only $22$ of the $100$ endings from $00$ to $99$ ever occur. Since $(n + 50)^2 = n^2 + 100n + 2500$, a number and the number $50$ larger have squares with the same last two digits, and so do $n$ and $50 - n$, so the squares of $0$ to $25$ already show every ending. One pattern stands out: a square with an odd tens digit always ends in $6$, as $16$, $196$ and $576$ do.",
      sectionId: "3"
    },
    obj5: {
      question: "Can a pyramid of cannonballs be laid out as a square?",
      answer: "Only one can, apart from a single ball. A square pyramid $n$ layers high holds $1^2 + 2^2 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}$ balls, and for $n = 24$ that is $\\frac{24 \\cdot 25 \\cdot 49}{6} = 4900 = 70^2$, so the pyramid flattens into a $70 \\times 70$ square. G. N. Watson proved in 1918 that no other height above $1$ works.",
      sectionId: "4"
    },
    obj6: {
      question: "Does $m^2 - n^2$, $2mn$, $m^2 + n^2$ give every Pythagorean triple?",
      answer: "No, only the primitive ones, when $m > n > 0$ are coprime and of opposite parity: $m = 2$, $n = 1$ gives $(3, 4, 5)$ and $m = 3$, $n = 2$ gives $(5, 12, 13)$. Multiples can be missed. The triple $(9, 12, 15)$ is $3 \\cdot (3, 4, 5)$, yet no $m$ and $n$ produce it, since $15$ is not a sum of two squares. Multiplying a primitive triple by a whole number $k$ covers the rest.",
      sectionId: "5"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Square Numbers Sequence",
      "description": "Learn square numbers: perfect squares, sum of consecutive odd numbers, sum of squares formula, divisibility properties, and connections to triangular numbers.",
      "url": "https://www.learnmathclass.com/algebra/sequences/square-numbers",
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
        "name": "Square Numbers"
      },
      "teaches": [
        "Definition of square numbers and perfect squares",
        "Recursive form using gnomons and the sum of consecutive odd numbers",
        "Divisibility patterns, last-digit rule, and modular constraints on perfect squares",
        "Closed-form formula for the sum of the first n square numbers",
        "Connection between square numbers and consecutive triangular numbers",
        "Pythagorean triples and how square numbers parameterize integer right triangles"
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
          "name": "Square Numbers",
          "item": "https://www.learnmathclass.com/algebra/sequences/square-numbers"
        }
      ]
    },
  }


  const sqDot = (i, j, color) => ({ fn: () => j, from: i, to: i, ends: ['closed', 'closed'], color });
  const sqGrid = (n, pick) => { const out = []; for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) out.push(sqDot(i, j, pick(i, j))); return out; };
  const fpGnomons = { kind: 'pieces', svgTitle: 'A 5 by 5 square of dots built from L-shaped layers of 1, 3, 5, 7, 9 dots', xRange: [0, 6.5], yRange: [0, 6.2], xLetter: 'n', yLetter: 'n',
    pieces: sqGrid(5, (i, j) => (Math.max(i, j) % 2 ? 'f' : 'r')),
    notes: [1, 2, 3, 4, 5].map((k) => ({ x: k + 0.12, y: k + 0.28, text: k === 1 ? '1' : '+' + (2 * k - 1), pos: 'e', color: k % 2 ? 'f' : 'r' })),
    caption: '1 + 3 + 5 + 7 + 9 = 25: each L-shaped layer adds the next odd number' };
  const fpTwoTriangles = { kind: 'pieces', svgTitle: 'A 4 by 4 square of dots cut along the staircase into 10 dots and 6 dots', xRange: [0, 5.5], yRange: [0, 5.2], xLetter: 'n', yLetter: 'n',
    pieces: [{ fn: (x) => x - 0.5, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.6, 4.6]] }, ...sqGrid(4, (i, j) => (j >= i ? 'f' : 'r'))],
    notes: [{ x: 0.3, y: 4.75, text: 'blue: T₄ = 1 + 2 + 3 + 4 = 10', pos: 'e', color: 'f' }, { x: 2.6, y: 0.45, text: 'amber: T₃ = 6', pos: 'e', color: 'r' }],
    caption: '4² = 16 = T₄ + T₃ = 10 + 6: a square is two staircase triangles' };
  const ciSqDots = (n, x0) => { const out = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out.push({ fn: () => 4.4 - r * 0.8, from: x0 + c * 0.8, to: x0 + c * 0.8, ends: ['closed', 'closed'], color: n === 4 ? 'r' : 'f' }); return out; };
  const fpCiSquares = { kind: 'pieces', svgTitle: 'Dots in squares of side 1, 2, 3 and 4: 1, 4, 9 and 16 dots', xRange: [0, 11.6], yRange: [0, 5], xStep: 20, yStep: 20, xLetter: ' ', yLetter: ' ',
    pieces: [].concat(ciSqDots(1, 0.8), ciSqDots(2, 2.2), ciSqDots(3, 4.4), ciSqDots(4, 7.4)),
    notes: [{ x: 0.8, y: 1.2, text: '1', pos: 'n' }, { x: 2.6, y: 1.2, text: '4', pos: 'n' }, { x: 5.2, y: 1.2, text: '9', pos: 'n' }, { x: 8.6, y: 1.2, text: '16', pos: 'n', color: 'r' }],
    caption: 'Squares of side 1, 2, 3 and 4' };
  const conceptIntroFigures = {
    tilesTable: ciTilesTable,
    squares: renderFunctionPlotV4(fpCiSquares),
  };

  const demoUnits = {
    gnomons: demoUnitFrame({
      svg: renderFunctionPlotV4(fpGnomons),
      caption: 'A square built from odd layers',
      text: 'A 5 &#215; 5 square of dots, coloured by layer. The corner dot is 1. Each next layer is an L-shape wrapped around the square before it: 3 dots to make 2 &#215; 2, then 5, 7 and 9. A layer around an (n &#8722; 1) &#215; (n &#8722; 1) square needs n dots along the top and n &#8722; 1 down the side, which is 2n &#8722; 1, so 1 + 3 + 5 + 7 + 9 = 5&#178; = 25.',
    }),
    twoTriangles: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTwoTriangles),
      caption: 'A square cut into two triangles',
      text: 'The section&#8217;s n = 4. The dashed staircase line splits the 4 &#215; 4 square of dots in two. The blue dots on and above it come in columns of 4, 3, 2 and 1, the triangular number T&#8324; = 10. The amber dots below come in columns of 3, 2 and 1, which is T&#8323; = 6. Together they fill the square: 10 + 6 = 16.',
    }),
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-the-last-odd-number-as-n', name: `Using the last odd number as n`, errorAt: 1,
        what: `In the identity $n^2 = 1 + 3 + 5 + \\cdots + (2n - 1)$, $n$ is the number of odd terms, not the last term. Squaring the last odd number counts far too many terms.`,
        wrong: [`$$1 + 3 + 5 + \\cdots + 99$$`, `$$= 99^2 = 9801$$`],
        right: [`$$1 + 3 + 5 + \\cdots + 99$$`, `The last term is $2n - 1$, so $2n - 1 = 99$ gives $n = 50$ terms.
$$= 50^2 = 2500$$`],
        why: `In the sum of the first $n$ positive integers the last term is $n$ itself, and that habit carries over to the odd numbers, where the last term is $2n - 1$.`,
        check: `Try a short case. $1 + 3 + 5 = 9 = 3^2$, with $3$ terms, while squaring the last term would give $5^2 = 25$. Also, $50$ terms that are each below $100$ add up to less than $50 \\cdot 100 = 5000$, so $9801$ is too large.` },
      { id: 'reading-the-last-digit-test-backwards', name: `Reading the last-digit test backwards`, errorAt: 0,
        what: `The last-digit rule and the remainder rules say what a square cannot look like. They are used the other way round, as if every number with an allowed last digit or remainder were a square.`,
        wrong: [`$26$ ends in $6$, an allowed last digit, and $13$ leaves remainder $1$ on division by $4$, an allowed remainder, so both are taken to be perfect squares.`],
        right: [`The tests can only rule numbers out. To confirm a square, its square root must be a whole number:
$$5^2 = 25 < 26 < 36 = 6^2,$$
$$3^2 = 9 < 13 < 16 = 4^2$$`, `So neither $26$ nor $13$ is a perfect square. A number that passes, such as $676$, needs the same check: $26^2 = 676$, so it is a square.`],
        why: `The tests are quick and look like a full answer, and the difference between "every square ends in $0, 1, 4, 5, 6$ or $9$" and "every number ending in those digits is a square" is easy to miss.`,
        check: `Find the two consecutive squares around the number. If it equals neither, it is not a square, whatever its last digit. Most numbers pass the digit test: $6$ of the $10$ possible last digits are allowed, while only $10$ of the first $100$ integers are squares.` },
      { id: 'squaring-the-sum-instead-of-summing-the-squares', name: `Squaring the sum instead of summing the squares`, errorAt: 1,
        what: `The sum $\\sum k^2$ is read as $\\left(\\sum k\\right)^2$: the numbers are added first and the total is squared, instead of each number being squared first.`,
        wrong: [`$$1^2 + 2^2 + 3^2 + 4^2 + 5^2$$`, `$$= (1 + 2 + 3 + 4 + 5)^2 = 15^2 = 225$$`],
        right: [`$$1^2 + 2^2 + 3^2 + 4^2 + 5^2$$`, `$$= 1 + 4 + 9 + 16 + 25 = 55$$`, `Which matches $\\frac{5 \\cdot 6 \\cdot 11}{6} = 55$.`],
        why: `Squaring looks as if it should pass through a sum, the way multiplication by a constant does. It does not: $(a + b)^2 = a^2 + 2ab + b^2$, and the cross terms $2ab$ are what make $225$ so much larger than $55$.`,
        check: `Use $n = 2$. $1^2 + 2^2 = 5$, while $(1 + 2)^2 = 9$. The formula gives $\\frac{2 \\cdot 3 \\cdot 5}{6} = 5$.` },
    ],
  };

  // Formula Summary 2026-11-05: the page's own formula boxes, unchanged.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Square number', formula: '$S_n = n^2$',
        text: 'The number of dots in a square grid with $n$ rows and $n$ columns, from [the definition](!#1).' },
      { name: 'Recursive form', formula: '$S_1 = 1, \\quad S_n = S_{n-1} + (2n - 1)$',
        text: 'Each square adds an L-shaped border of $2n - 1$ dots to the one before, as [recursive form](!#2) shows.' },
      { name: 'Sum of odd numbers', formula: '$n^2 = 1 + 3 + 5 + \\cdots + (2n - 1)$',
        text: 'Stacking those borders: every perfect square is a sum of consecutive odd numbers ([odd number sums](!#2)).' },
      { name: 'Sum of squares', formula: '$\\displaystyle \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$',
        text: 'The total of the first $n$ squares, derived in [sum of squares](!#4).' },
      { name: 'Two triangles make a square', formula: '$S_n = T_n + T_{n-1}$',
        text: 'Two consecutive triangular numbers fit together into a square, as [connections to triangular numbers](!#5) shows.' },
      { name: 'Pythagorean triples', formula: '$a = m^2 - n^2, \\quad b = 2mn, \\quad c = m^2 + n^2$',
        text: 'Squares of two whole numbers give a right triangle with whole sides, from [the same section](!#5).' },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the sum of squares" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '$\\displaystyle \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$' },
    steps: [
      { action: 'Start from the telescoping identity', math: '$(k+1)^3 - k^3 = 3k^2 + 3k + 1$' },
      { action: 'Sum both sides from $k = 1$ to $n$', math: '$\\displaystyle (n+1)^3 - 1 = 3\\sum k^2 + 3\\sum k + n$' },
      { action: 'Substitute the sum of the first $n$ integers', math: '$\\displaystyle \\sum k = \\frac{n(n+1)}{2}$', why: 'The triangular number sum.' },
      { action: 'Solve for the sum of squares', math: '$\\displaystyle \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$' },
    ],
  };

   return {
      props:{
        pageFactData,
        pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
         sectionsContent,
         introContent,
         faqQuestions,
         schemas,
         demoUnits,
         conceptIntroFigures,
          seoData: {
        title: "Square Numbers: Perfect Squares Formula | Learn Math Class",
        description: "Learn square numbers: perfect squares, sum of consecutive odd numbers, sum of squares formula, divisibility properties, and connections to triangular numbers.",
        keywords: keyWords.join(", "),
        url: "/algebra/sequences/square-numbers",
         name: "Square Numbers Sequence"
      },

       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function SquareNumbersPage({ pageFactData, pageTheorems,  proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six piles of square tiles: 12, 16, 20, 25, 30 and 36. Which piles can be laid out as one complete square, with no tile left over?`,
        content: [
          `Every pile can be laid in rows of some length; the question is whether the rows can be exactly as long as there are rows.`,
        ],
        visual: ciSvg('squares'),
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Laying them out settles it: 16, 25 and 36 make full squares; 12, 20 and 30 do not.`,
        content: [
          ciTable('tilesTable'),
        ],
      },
      {
        id: 'fault',
        lead: `12, 20 and 30 make rectangles but never squares: a square needs as many rows as columns.`,
        content: [
          `$12 = 3 \\cdot 4$, $20 = 4 \\cdot 5$ and $30 = 5 \\cdot 6$ are each one column too wide. The piles that work are $4 \\cdot 4$, $5 \\cdot 5$ and $6 \\cdot 6$ — a whole number times itself.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The $n$-th **square number** is $S_n = n^2$, the number of dots in a square with $n$ rows and $n$ columns; a number of this form is called a [perfect square](!/algebra/definitions#perfect_square).`,
        formula: [
          `The $n$-th square number is:`,
          `@academic[formula_callout:Square Number Formula
$$S_n = n^2$$
/algebra/formulas#square_number_formula]@`,
          `@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@`,
        ],
        footer: `So $16$, $25$ and $36$ are square numbers; $12$, $20$ and $30$ are not.`,
      },
      {
        id: 'kind',
        lead: `The square numbers form a sequence: 1, 4, 9, 16, 25, …`,
        content: [
          `The name reflects the geometric construction: arrange $n^2$ dots in a square grid with $n$ rows and $n$ columns. The first square numbers are:`,
          `@academic[formula_callout:Definition
$$1, 4, 9, 16, 25, 36, 49, 64, 81, 100, \\ldots$$]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `For a large number, building squares is impractical; the square root does the test in one step.`,
        content: [
          `A positive integer is called a **perfect square** if it equals $n^2$ for some integer $n$. Testing whether a number is a perfect square amounts to checking whether its [square root](!/algebra/roots) is an integer.`,
          `To list square numbers or test whether a number is a perfect square, use the [square numbers calculator](!/algebra/calculators/sequences/square-numbers).`,
          `How each square grows from the one before — by an odd number of dots — is shown in [recursive form and odd number sums](!/algebra/sequences/square-numbers#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the recursive form and odd number sums, the properties of square numbers, the sum of squares, and the connection to triangular numbers.`,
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
            current={'/algebra/sequences/square-numbers'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-sum-of-odd-numbers'} id="sum-of-odd-numbers" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <div key={'unit-gnomons'} dangerouslySetInnerHTML={{ __html: demoUnits.gnomons }} />,
          `The layers grow by 2 each time, so the gaps between consecutive squares are the odd numbers.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-sum-of-squares-formula'} id="sum-of-squares-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-sum-of-squares-telescoping-steps'}
            id="sum-of-squares-telescoping-steps"
            title="Deriving the sum of squares"
            source="/algebra/sequences/square-numbers"
            related={false}
            before={"The telescoping derivation above, one step per screen: press Next to go from the cube identity to the closed form."}
            after={"Summing the identity leaves only $(n+1)^3 - 1$ on the left, which is why the sum of the first $n$ squares is a cubic in $n$."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.obj4.afterProof,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-consecutive-triangular-sum'} id="consecutive-triangular-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
          <Theorem key={'thm-pythagorean-triple-generator'} id="pythagorean-triple-generator" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3AfterRule4,
          <div key={'unit-twoTriangles'} dangerouslySetInnerHTML={{ __html: demoUnits.twoTriangles }} />,
          `The same cut works for every n: n² = Tₙ + Tₙ₋₁.`,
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
            id="square-number-formula-summary"
            title="Square number formulas"
            source="/algebra/sequences/square-numbers"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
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
            id="square-number-pitfalls"
            title="Common pitfalls with square numbers"
            source="/algebra/sequences/square-numbers"
            after={sectionsContent.obj6.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Square Numbers FAQ`,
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Square Numbers</h1>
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