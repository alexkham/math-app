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
import eratosthenesSieveDiagrams from '@/app/components/visualizations/arithmetic/eratosthenesSieveDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { renderFactorSet } from '@/app/utils/illustrations/arithmetic/divisibility/factorSet'
import { renderPrimeFactorization } from '@/app/utils/illustrations/arithmetic/divisibility/primeFactorization'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import sequencesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-sequences'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Prime numbers are the integers with exactly two factors. The page covers the definition and notation, Euclid's proof that there are infinitely many primes, the sieve of Eratosthenes, primality testing, prime factorization, the prime number theorem and the types of primes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="30" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="11" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">2</text><rect x="15" y="30" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="18" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">3</text><rect x="22" y="30" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="25" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">4</text><rect x="29" y="30" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="32" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">5</text><rect x="36" y="30" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="39" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">6</text><rect x="43" y="30" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="46" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">7</text><rect x="50" y="30" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="53" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">8</text><rect x="57" y="30" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="60" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">9</text><rect x="64" y="30" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="67" y="34.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">10</text><rect x="8" y="38" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="11" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">11</text><rect x="15" y="38" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="18" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">12</text><rect x="22" y="38" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="25" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">13</text><rect x="29" y="38" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="32" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">14</text><rect x="36" y="38" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="39" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">15</text><rect x="43" y="38" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="46" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">16</text><rect x="50" y="38" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="53" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">17</text><rect x="57" y="38" width="6" height="6" rx="1" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.7"/><text x="60" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">18</text><rect x="64" y="38" width="6" height="6" rx="1" fill="#E9F3DD" stroke="#27500A" stroke-width="0.7"/><text x="67" y="42.6" font-family="Georgia,serif" font-size="3.6" fill="#042C53" text-anchor="middle">19</text><text x="40" y="22" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">2, 3, 5, 7, 11, &#8230;</text><text x="40" y="62" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">exactly two factors</text></svg>`,
}


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/sequences/prime-numbers')

  const keyWords = [
  "prime numbers",
  "prime number sequence",
  "composite numbers",
  "infinitude of primes",
  "Euclid proof primes",
  "sieve of Eratosthenes",
  "primality testing",
  "trial division",
  "prime factorization",
  "fundamental theorem of arithmetic",
  "prime number theorem",
  "Mersenne primes",
  "Fermat primes",
  "twin primes",
  "Sophie Germain primes",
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
//     content: `A **prime number** is an integer greater than $1$ whose only positive [divisors](!/arithmetic/divisibility) are $1$ and itself. A **composite number** is an integer greater than $1$ that has at least one positive divisor other than $1$ and itself. Every integer greater than $1$ is exactly one of these two types.

// The first primes are:

// $$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, \\ldots$$

// The number $2$ is the only even prime — every other even number is divisible by $2$ and therefore composite. The number $1$ is neither prime nor composite: it has exactly one positive divisor (itself), while primes are required to have exactly two.

// The exclusion of $1$ is not arbitrary. If $1$ were prime, the fundamental theorem of arithmetic would fail: $12$ could be factored as $2^2 \\cdot 3$ or $1 \\cdot 2^2 \\cdot 3$ or $1^5 \\cdot 2^2 \\cdot 3$, and uniqueness of prime factorization would be lost.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Infinitude of Primes`,
//     content: `There are infinitely many prime numbers. Euclid's proof, over two thousand years old, is one of the most celebrated arguments in all of mathematics.

// Assume, for contradiction, that only finitely many primes exist: $p_1, p_2, \\ldots, p_k$. Form the number:

// $$N = p_1 \\cdot p_2 \\cdot p_3 \\cdots p_k + 1$$

// Dividing $N$ by any prime $p_i$ on the list leaves a remainder of $1$, so $N$ is not divisible by any of the listed primes. Either $N$ is itself prime (a prime missing from the list) or $N$ has a prime factor not on the list. In either case, the original list is incomplete.

// The argument does not claim that $N$ is prime — it claims that $N$ has a prime factor outside the assumed list. For instance, $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 = 59 \\cdot 509$, which is composite, but its factors $59$ and $509$ are primes not in the original set.

// No finite collection of primes can account for all of them. New primes always exist beyond any boundary.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `The Sieve of Eratosthenes`,
//     content: `The sieve of Eratosthenes is a systematic algorithm for finding all primes up to a given limit $n$.

// Start with a list of integers from $2$ to $n$. The smallest unmarked number is $2$ — it is prime. Cross out every multiple of $2$ (i.e., $4, 6, 8, 10, \\ldots$). The next unmarked number is $3$ — it is prime. Cross out every multiple of $3$ that has not already been crossed out ($9, 15, 21, \\ldots$; note $6, 12, 18$ are already gone). Continue: the next unmarked number is $5$, cross out its multiples, and so on.

// The process stops once the current prime exceeds $\\sqrt{n}$. Any composite number $\\leq n$ must have a factor $\\leq \\sqrt{n}$, so if it were not already eliminated, one of its factors would have crossed it out in an earlier pass.

// For $n = 30$: start with $2, 3, 4, 5, \\ldots, 30$. After sieving by $2$: all even numbers $> 2$ are removed. After $3$: $9, 15, 21, 27$ are removed. After $5$: $25$ is removed. Since $\\sqrt{30} < 6$, the process ends. The surviving numbers $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$ are all primes up to $30$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Primality Testing`,
//     content: `To determine whether a single integer $n$ is prime, the most direct method is **trial division**: test whether $n$ is divisible by any integer from $2$ to $\\lfloor \\sqrt{n} \\rfloor$.

// The bound $\\sqrt{n}$ is sufficient because if $n = ab$ with $a \\leq b$, then $a \\leq \\sqrt{n}$. Any factor at or below the square root will be caught; any factor above it has a complementary factor below it.

// Efficiency improves by skipping even numbers after checking $2$: if $n$ is not divisible by $2$, it cannot be divisible by $4, 6, 8, \\ldots$. Checking only $2$ and odd numbers up to $\\sqrt{n}$ cuts the work roughly in half. Further savings come from checking only $2, 3$, and numbers of the form $6k \\pm 1$, since every prime greater than $3$ has this form.

// Is $97$ prime? $\\sqrt{97} < 10$, so check divisibility by $2, 3, 5, 7$. None divide $97$, so it is prime.

// Is $91$ prime? Check $2$ (no), $3$ (no), $5$ (no), $7$: $91 = 7 \\times 13$. It is composite.

// Trial division works well for numbers up to several digits. For very large numbers — the kind used in cryptography — more advanced methods exist, but they are beyond the scope of this page.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Prime Factorization`,
//     content: `The **fundamental theorem of arithmetic** states that every integer greater than $1$ can be expressed as a product of prime numbers, and this factorization is unique up to the order of the factors.

// $$60 = 2^2 \\cdot 3 \\cdot 5, \\quad 360 = 2^3 \\cdot 3^2 \\cdot 5, \\quad 1001 = 7 \\cdot 11 \\cdot 13$$

// No matter how the factorization is carried out — whether starting by dividing out $2$s or by noticing that $1001 = 7 \\times 143$ — the final set of prime factors and their multiplicities is always the same.

// Finding the factorization uses repeated division by the smallest available prime. Divide $n$ by $2$ as many times as possible, then by $3$, then by $5$, and so on. For $252$: $252 \\div 2 = 126$, $126 \\div 2 = 63$, $63 \\div 3 = 21$, $21 \\div 3 = 7$, and $7$ is prime. So $252 = 2^2 \\cdot 3^2 \\cdot 7$.

// Prime factorization connects directly to the [GCD](!/arithmetic/divisibility/gcd) and [LCM](!/arithmetic/divisibility/lcm). Given the factorizations of two numbers, the GCD takes the minimum [power](!/algebra/powers) of each shared prime, and the LCM takes the maximum power of each prime that appears in either factorization.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `The Prime Number Theorem`,
//     content: `Although primes are infinite, they become rarer among larger integers. Among the first $100$ integers, $25$ are prime. Among the first $1{,}000$, only $168$. Among the first $1{,}000{,}000$, only $78{,}498$.

// The **prime number theorem** makes this thinning precise. Let $\\pi(n)$ denote the number of primes less than or equal to $n$. Then:

// $$\\pi(n) \\approx \\frac{n}{\\ln n}$$

// as $n$ grows large. The approximation improves in relative terms: the ratio $\\frac{\\pi(n)}{n / \\ln n}$ approaches $1$.

// The practical interpretation is that near a large number $n$, roughly one in every $\\ln n$ integers is prime. Near $n = 1{,}000{,}000$, the average gap between consecutive primes is about $\\ln(10^6) \\approx 13.8$. Near $n = 10^{12}$, it is about $27.6$. Primes spread further apart on average but never disappear.

// The prime number theorem was conjectured by Gauss and Legendre in the late 18th century and proved independently by Hadamard and de la Vallée-Poussin in 1896.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj7: {
//     title: `Types of Primes`,
//     content: `Certain primes satisfy additional structural constraints, leading to named families.

// **Mersenne primes** have the form $2^p - 1$, where $p$ itself must be prime (though not every prime $p$ produces a Mersenne prime). The first Mersenne primes are $3, 7, 31, 127$ (corresponding to $p = 2, 3, 5, 7$). The exponent $p = 11$ gives $2^{11} - 1 = 2047 = 23 \\times 89$, which is composite. The largest known primes are typically Mersenne primes, found by specialized search algorithms.

// **Fermat primes** have the form $2^{2^n} + 1$. Only five are known: $3, 5, 17, 257, 65537$ (for $n = 0, 1, 2, 3, 4$). Fermat conjectured that all numbers of this form are prime; Euler disproved this by showing $2^{2^5} + 1 = 4294967297 = 641 \\times 6700417$.

// **Twin primes** are pairs of primes that differ by $2$: $(3, 5)$, $(5, 7)$, $(11, 13)$, $(17, 19)$, $(29, 31)$. Whether infinitely many twin prime pairs exist remains one of the oldest open problems in mathematics — the twin prime conjecture is widely believed true but unproven.

// **Sophie Germain primes** are primes $p$ for which $2p + 1$ is also prime. The first examples are $2, 3, 5, 11, 23, 29, 41$. These primes play a role in primality testing algorithms and in the theory of safe primes used in cryptography.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// }


// /algebra/sequences/prime-numbers — sectionsContent v2
// 1 callout: obj6 (1). All other sections untouched.

// Concept introduction (section 1, "Definition") — template G, exclusion.
// Running instance: piles of 1, 2, 4, 7, 9, 11 and 12 tiles, sorted by
// whether they can be laid out in a rectangle of two or more rows. Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box, theorem box
// and four passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTilesTable = ciTableOpen(['tiles', 'rectangle layouts', 'positive divisors', 'only a single row?']) +
  ciRow(['1', '1 × 1', '1', 'one tile — a special case']) +
  ciRow(['2', '1 × 2', '1, 2', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['4', '1 × 4, 2 × 2', '1, 2, 4', 'no']) +
  ciRow(['7', '1 × 7', '1, 7', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['9', '1 × 9, 3 × 3', '1, 3, 9', 'no']) +
  ciRow(['11', '1 × 11', '1, 11', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['12', '1 × 12, 2 × 6, 3 × 4', '1, 2, 3, 4, 6, 12', 'no'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `A **prime number** is an integer greater than $1$ whose only positive [divisors](!/arithmetic/divisibility) are $1$ and itself. A **composite number** is an integer greater than $1$ that has at least one positive divisor other than $1$ and itself. Every integer greater than $1$ is exactly one of these two types.

The first primes are:

@academic[formula_callout:Definition
$$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, \\ldots$$]@

The number $1$ is neither prime nor composite: it has exactly one positive divisor (itself), while primes are required to have exactly two.

The exclusion of $1$ is not arbitrary. If $1$ were prime, the fundamental theorem of arithmetic would fail: $12$ could be factored as $2^2 \\cdot 3$ or $1 \\cdot 2^2 \\cdot 3$ or $1^5 \\cdot 2^2 \\cdot 3$, and uniqueness of prime factorization would be lost.`,
    before: ``,
    after: ``,
    link: '',
  },
    notation:{
      title:`Prime Number Notation`,
      lead:`A letter that promises a prime, subscripts that list primes in two different senses, and a function named like the constant it is not.`,
      inherited:`Divisibility and $\\gcd$ follow [divisibility notation](!/arithmetic/divisibility#2) and [GCD notation](!/arithmetic/divisibility/gcd#notation); $\\ln n$ follows [logarithm notation](!/algebra/logarithms/common-natural#notation).`,
      entries:[
        {
          id:'prime-letter',
          tex:`$p$`,
          read:`p — a prime`,
          means:`The standing letter for a prime: in a statement about $p$, only primes are meant. Composite numbers usually get $n$ or $m$.`,
          cases:`$2$ is the only even value $p$ can take; $1$ is never a $p$.`,
          confusedWith:`$p$ as a probability or a polynomial — outside number theory, the letter promises nothing.`,
        },
        {
          id:'prime-list',
          tex:`$p_1, p_2, \\ldots, p_k$`,
          read:`p sub one up to p sub k`,
          means:`Subscripts name primes in order. In [Euclid's proof](!#2) the list is every prime there is, assumed finite: $N = p_1 p_2 \\cdots p_k + 1$.`,
          cases:`In a factorization $n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$ the same letters list only the primes of $n$, each with its exponent ([section 5](!#5)).`,
          confusedWith:`The two readings. In a factorization $p_1$ is the smallest prime of $n$, not necessarily $2$: for $1001 = 7 \\cdot 11 \\cdot 13$, $p_1 = 7$.`,
        },
        {
          id:'prime-counting',
          tex:`$\\pi(n)$`,
          read:`pi of n — the number of primes up to n`,
          means:`The prime-counting function: $\\pi(10) = 4$, $\\pi(100) = 25$. The [prime number theorem](!#6) says $\\pi(n) \\approx \\frac{n}{\\ln n}$.`,
          cases:`Counts primes less than or equal to $n$: $\\pi(7) = 4$ includes $7$ itself.`,
          alsoWritten:`$\\pi(x)$ — with a real input, a step function that jumps by $1$ at each prime.`,
          sameGlyphElsewhere:`$\\pi \\approx 3.14159$, the circle constant — unrelated. The parentheses are the only signal: $\\pi(n)$ is a count, $\\pi n$ a product.`,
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
    title: `Infinitude of Primes`,
    content: ``,
  contentAfterRule2: `

Euclid's proof, over two thousand years old, is one of the most celebrated arguments in all of mathematics.

Assume, for contradiction, that only finitely many primes exist: $p_1, p_2, \\ldots, p_k$. Form the number:

@academic[formula_callout:Infinitude of Primes
$$N = p_1 \\cdot p_2 \\cdot p_3 \\cdots p_k + 1$$]@

Dividing $N$ by any prime $p_i$ on the list leaves a remainder of $1$, so $N$ is not divisible by any of the listed primes. Either $N$ is itself prime (a prime missing from the list) or $N$ has a prime factor not on the list. In either case, the original list is incomplete.`,
    afterProof: `The argument does not claim that $N$ is prime — it claims that $N$ has a prime factor outside the assumed list. For instance, $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 = 59 \\cdot 509$, which is composite, but its factors $59$ and $509$ are primes not in the original set.

No finite collection of primes can account for all of them. New primes always exist beyond any boundary.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `The Sieve of Eratosthenes`,
    content: `The sieve of Eratosthenes is a systematic algorithm for finding all primes up to a given limit $n$.

Start with a list of integers from $2$ to $n$. The smallest unmarked number is $2$ — it is prime. Cross out every multiple of $2$ (i.e., $4, 6, 8, 10, \\ldots$). The next unmarked number is $3$ — it is prime. Cross out every multiple of $3$ that has not already been crossed out ($9, 15, 21, \\ldots$; note $6, 12, 18$ are already gone). Continue: the next unmarked number is $5$, cross out its multiples, and so on.

The process stops once the current prime exceeds $\\sqrt{n}$. Any composite number $\\leq n$ must have a factor $\\leq \\sqrt{n}$, so if it were not already eliminated, one of its factors would have crossed it out in an earlier pass.

@academic[pitfall,aside:true,width:35%:Counting 1 as a prime
Starting the list at $1$ leaves $1$ standing, since it is not a multiple of any prime, and the count up to $30$ comes out as $11$. The list starts at $2$ because $1$ is not prime: there are $10$ primes up to $30$.
[Read more](!#pitfall-counting-1-as-a-prime)]@

@academic[example:Example
For $n = 30$: start with $2, 3, 4, 5, \\ldots, 30$. After sieving by $2$: all even numbers $> 2$ are removed. After $3$: $9, 15, 21, 27$ are removed. After $5$: $25$ is removed. Since $\\sqrt{30} < 6$, the process ends. The surviving numbers $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$ are all primes up to $30$.]@

To list primes in any range up to 104,729, use the [prime numbers calculator](!/algebra/calculators/sequences/prime-numbers).`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Primality Testing`,
    content: `To determine whether a single integer $n$ is prime, the most direct method is **trial division**: test whether $n$ is divisible by any integer from $2$ to $\\lfloor \\sqrt{n} \\rfloor$.

The bound $\\sqrt{n}$ is sufficient because if $n = ab$ with $a \\leq b$, then $a \\leq \\sqrt{n}$. Any factor at or below the square root will be caught; any factor above it has a complementary factor below it.

Efficiency improves by skipping even numbers after checking $2$: if $n$ is not divisible by $2$, it cannot be divisible by $4, 6, 8, \\ldots$. Checking only $2$ and odd numbers up to $\\sqrt{n}$ cuts the work roughly in half. Further savings come from checking only $2, 3$, and numbers of the form $6k \\pm 1$, since every prime greater than $3$ has this form.

@academic[example:Example
Is $97$ prime? $\\sqrt{97} < 10$, so check divisibility by $2, 3, 5, 7$. None divide $97$, so it is prime.]@

@academic[example:Example
Is $91$ prime? Check $2$ (no), $3$ (no), $5$ (no), $7$: $91 = 7 \\times 13$. It is composite.]@

@academic[pitfall,aside:true,width:35%:Stopping the trial division too early
Testing only $2, 3, 5, 7$ and calling $143$ prime stops short of $\\sqrt{143} \\approx 11.96$. Testing $11$ as well gives $143 = 11 \\cdot 13$, composite.
[Read more](!#pitfall-stopping-the-trial-division-too-early)]@

Both checks end at the same place: the largest prime that does not exceed $\\sqrt{n}$. For $91$ and for $97$ that prime is $7$, because the next prime, $11$, already has $11^2 = 121 > 97$.

Trial division works well for numbers up to several digits. For very large numbers — the kind used in cryptography — more advanced methods exist, but they are beyond the scope of this page.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Prime Factorization`,
    content: `The **fundamental theorem of arithmetic** states that every integer greater than $1$ can be expressed as a product of prime numbers, and this factorization is unique up to the order of the factors.`,
  contentAfterRule3: `
No matter how the factorization is carried out — whether starting by dividing out $2$s or by noticing that $1001 = 7 \\times 143$ — the final set of prime factors and their multiplicities is always the same.

Finding the factorization uses repeated division by the smallest available prime. Divide $n$ by $2$ as many times as possible, then by $3$, then by $5$, and so on.

@academic[example:Example
For $252$: $252 \\div 2 = 126$, $126 \\div 2 = 63$, $63 \\div 3 = 21$, $21 \\div 3 = 7$, and $7$ is prime. So $252 = 2^2 \\cdot 3^2 \\cdot 7$.]@

Prime factorization connects directly to the [GCD](!/arithmetic/divisibility/gcd) and [LCM](!/arithmetic/divisibility/lcm).

`,
  contentAfterRule3AfterRule4: `

@academic[pitfall,aside:true,width:35%:Using the larger powers for the GCD
Taking the larger exponents of the shared primes gives $\\gcd(60, 252) = 2^2 \\cdot 3^2 = 36$, which does not even divide $60$. The GCD takes the smaller ones, $2^2 \\cdot 3 = 12$; the larger powers of all primes give the LCM, $1260$.
[Read more](!#pitfall-using-the-larger-powers-for-the-gcd)]@

With two factorizations side by side, the work is a comparison prime by prime: write each prime with its exponent in both numbers, using $0$ where a prime is missing, and keep one exponent per prime. For $60 = 2^2 \\cdot 3 \\cdot 5$ and $252 = 2^2 \\cdot 3^2 \\cdot 7$ the exponent pairs are $(2, 2)$ for $2$, $(1, 2)$ for $3$, $(1, 0)$ for $5$ and $(0, 1)$ for $7$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `The Prime Number Theorem`,
    content: `Although primes are infinite, they become rarer among larger integers. Among the first $100$ integers, $25$ are prime. Among the first $1{,}000$, only $168$. Among the first $1{,}000{,}000$, only $78{,}498$.

The **prime number theorem** makes this thinning precise. Let $\\pi(n)$ denote the number of primes less than or equal to $n$. Then:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

as $n$ grows large. The approximation improves in relative terms: the ratio $\\frac{\\pi(n)}{n / \\ln n}$ approaches $1$.


The practical interpretation is that near a large number $n$, roughly one in every $\\ln n$ integers is prime. Near $n = 1{,}000{,}000$, the average gap between consecutive primes is about $\\ln(10^6) \\approx 13.8$. Near $n = 10^{12}$, it is about $27.6$. Primes spread further apart on average but never disappear.

The prime number theorem was conjectured by Gauss and Legendre in the late 18th century and proved independently by Hadamard and de la Vallée-Poussin in 1896.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Types of Primes`,
    content: `Certain primes satisfy additional structural constraints, leading to named families.

**Mersenne primes** have the form $2^p - 1$, where $p$ itself must be prime (though not every prime $p$ produces a Mersenne prime). The first Mersenne primes are $3, 7, 31, 127$ (corresponding to $p = 2, 3, 5, 7$). The exponent $p = 11$ gives $2^{11} - 1 = 2047 = 23 \\times 89$, which is composite. The largest known primes are typically Mersenne primes, found by specialized search algorithms.


**Fermat primes** have the form $2^{2^n} + 1$. Only five are known: $3, 5, 17, 257, 65537$ (for $n = 0, 1, 2, 3, 4$). Fermat conjectured that all numbers of this form are prime; Euler disproved this by showing $2^{2^5} + 1 = 4294967297 = 641 \\times 6700417$.

**Twin primes** are pairs of primes that differ by $2$: $(3, 5)$, $(5, 7)$, $(11, 13)$, $(17, 19)$, $(29, 31)$. Whether infinitely many twin prime pairs exist remains one of the oldest open problems in mathematics — the twin prime conjecture is widely believed true but unproven.

**Sophie Germain primes** are primes $p$ for which $2p + 1$ is also prime. The first examples are $2, 3, 5, 11, 23, 29, 41$. These primes play a role in primality testing algorithms and in the theory of safe primes used in cryptography.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again with prime numbers. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip loosens a definition. A prime has exactly two divisors, so $1$ is not one; trial division must reach the largest prime whose square does not exceed the number; and the GCD takes the smaller exponent of each shared prime, the LCM the larger. A small test settles each case: count the divisors, square the last prime tested, or check that the GCD divides both numbers.`,
    link: '',
  },
}


  const introContent = {
  id: 'intro',
  title: `Integers with Exactly Two Factors`,
  content: `The prime numbers are the building blocks of the integers: every integer greater than $1$ is either prime or can be expressed as a product of primes. Unlike every other sequence in this section, the primes obey no algebraic formula — there is no expression that computes the $n$-th prime from $n$. What is known about their distribution comes from deep results in number theory rather than from explicit pattern recognition.`,
}

// FAQ pass 2026-10-31: kept the three types-of-primes questions. Added
// Euclid's N not always prime (the 30031 paragraph under "Infinitude of
// Primes"), the 6k ± 1 form (one sentence under "Primality Testing"), long
// prime gaps (fact box under "The Prime Number Theorem") and the 17-gon
// (fact box under "Types of Primes").
const faqQuestions = {
  obj1: {
    question: "Is $2^p - 1$ prime whenever $p$ is prime?",
    answer: "No, and this is the standard trap with Mersenne numbers. A prime exponent is necessary but not sufficient: $p = 2, 3, 5, 7$ give the primes $3, 7, 31, 127$, but $p = 11$ gives $2^{11} - 1 = 2047$, which factors as $23 \\times 89$. Mersenne primes still supply the largest primes known, found by dedicated search.",
    sectionId: "7"
  },
  obj2: {
    question: "Was Fermat right that every $2^{2^n} + 1$ is prime?",
    answer: "No. Fermat conjectured it after checking $n = 0$ through $4$, which give $3, 5, 17, 257$ and $65537$. Euler then factored the next one: $2^{2^5} + 1 = 4294967297 = 641 \\times 6700417$. Those five remain the only Fermat primes anyone has found, so the conjecture failed at the first case beyond hand computation.",
    sectionId: "7"
  },
  obj3: {
    question: "Are there infinitely many twin primes?",
    answer: "Nobody knows, and it is one of the oldest open problems in mathematics. Twin primes are pairs differing by $2$, such as $(11, 13)$ and $(29, 31)$, and they keep appearing as far as anyone has searched. That contrasts sharply with primes themselves, where infinitude was proved in antiquity. The twin prime conjecture is widely believed but unproven.",
    sectionId: "7"
  },
  obj4: {
    question: "Is $p_1 p_2 \\cdots p_k + 1$ always prime?",
    answer: "No, and Euclid's proof never claims it is. The number $N = p_1 p_2 \\cdots p_k + 1$ leaves remainder $1$ on division by each listed prime, so its prime factors lie outside the list, but $N$ itself can be composite. The primes up to $13$ give $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 = 59 \\cdot 509$. The smaller cases $3, 7, 31, 211, 2311$ happen to be prime, which is why the claim looks plausible.",
    sectionId: "2"
  },
  obj5: {
    question: "Is every number of the form $6k \\pm 1$ prime?",
    answer: "No; the rule only runs one way. Every prime greater than $3$ has the form $6k \\pm 1$, because $6k$, $6k + 2$ and $6k + 4$ are even and $6k + 3$ is a multiple of $3$. But many numbers of that form are composite, such as $25 = 6 \\cdot 4 + 1$ and $35 = 6 \\cdot 6 - 1$. The form shortens the list of trial divisors; it does not replace trial division.",
    sectionId: "4"
  },
  obj6: {
    question: "Can gaps between primes be as long as you like?",
    answer: "Yes. The numbers $101! + 2, 101! + 3, \\ldots, 101! + 101$ are $100$ consecutive composites, because each $k$ from $2$ to $101$ divides both $101!$ and $k$, and therefore divides $101! + k$. Replacing $101$ by a larger number gives a longer run. This fits the prime number theorem: near $n$ the average gap between primes is about $\\ln n$, which grows without bound.",
    sectionId: "6"
  },
  obj7: {
    question: "Why can a regular 17-gon be drawn with ruler and compass but not a 7-gon?",
    answer: "Because $17$ is a Fermat prime and $7$ is not. A regular polygon with a prime number $p$ of sides can be constructed with ruler and compass exactly when $p - 1$ is a power of $2$, which makes $p$ a Fermat prime $2^{2^n} + 1$. Here $17 - 1 = 16 = 2^4$, while $7 - 1 = 6$ is not a power of $2$. Gauss found the $17$-gon construction at $18$.",
    sectionId: "7"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Prime Numbers",
    "description": "Learn prime numbers: definition, Euclid's infinitude proof, sieve of Eratosthenes, primality testing, prime factorization, prime number theorem, and named families.",
    "url": "https://www.learnmathclass.com/algebra/sequences/prime-numbers",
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
      "name": "Prime Numbers"
    },
    "teaches": [
      "Definition of prime and composite numbers and the role of 1",
      "Euclid's proof that there are infinitely many primes",
      "Sieve of Eratosthenes algorithm for listing primes up to a limit",
      "Trial division and the square-root bound for primality testing",
      "Prime factorization and the fundamental theorem of arithmetic",
      "Prime number theorem and named families: Mersenne, Fermat, twin, and Sophie Germain primes"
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
        "name": "Prime Numbers",
        "item": "https://www.learnmathclass.com/algebra/sequences/prime-numbers"
      }
    ]
  },
}


  const prPrimes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const prSteps = prPrimes.map((p, i) => ({ fn: () => i + 1, from: p, to: prPrimes[i + 1] || 100, ends: [null, null], color: 'f' }));
  const prStyle = { primary: '#06357A', secondary: '#2563EB', result: '#FDE7C8', resultStroke: '#B45309', fill: '#FDE7C8', stroke: '#B45309', text: '#1E3A5F', textMuted: '#64748B', neutral: '#64748B', border: '#5A7299', negation: '#C0392B' };
  const fpPrimeCount = { kind: 'pieces', svgTitle: 'pi(n), the number of primes up to n, against n / ln n for n up to 100', xRange: [0, 100], yRange: [0, 30], xStep: 10, yStep: 5, xLetter: 'n',
      pieces: [{ fn: (x) => x / Math.log(x), from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[3, 100]], label: { text: 'n / ln n', x: 96, y: 96 / Math.log(96), pos: 's' } }, ...prSteps],
      points: [{ x: 100, y: 25, label: 'π(100) = 25', pos: 'nw' }],
      notes: [{ x: 3, y: 27.5, text: 'blue steps: π(n) climbs by 1 at each prime', pos: 'e', color: 'f' }, { x: 3, y: 24.5, text: 'n / ln n ≈ 21.7 at n = 100: the estimate', pos: 'e', color: 'r' }],
      caption: 'The prime count π(n) rises ever more slowly, close to n / ln n' };
  const pfPairs91 = { kind: 'pairs', of: 91, style: prStyle, info: { lines: [
    { kind: 'formula', text: '91 = 7 \u00B7 13', role: 'primary' }, { kind: 'separator' },
    { kind: 'note', text: '\u221A91 \u2248 9.5' }, { kind: 'note', text: 'test 2, 3, 5, 7 only:' }, { kind: 'note', text: '7 divides, so 91 is composite' },
    { kind: 'note', text: 'its partner 13 sits above \u221A91', italic: true }] } };
  const pfTree252 = { kind: 'tree', n: 252, style: prStyle, info: { lines: [
    { kind: 'formula', text: '252 = 2\u00B2 \u00B7 3\u00B2 \u00B7 7', role: 'primary' }, { kind: 'separator' },
    { kind: 'note', text: 'every branch ends in a prime' }, { kind: 'note', text: 'any splitting order gives' }, { kind: 'note', text: 'the same leaves' }] } };

  const conceptIntroFigures = {
    tilesTable: ciTilesTable,
  };

  const demoUnits = {
    trialPairs: demoUnitFrame({
      svg: renderFactorSet(pfPairs91),
      caption: 'Why trial division stops at &#8730;n',
      text: 'The section&#8217;s 91 with its divisors paired off: 1 with 91 and 7 with 13. In every pair one partner is at most &#8730;91 &#8776; 9.5 and the other at least, so testing 2, 3, 5 and 7 is enough to meet every pair from its small end. 7 divides 91, which settles it: composite. For 97 the tests 2, 3, 5, 7 all fail, so the only pair is 1 &#183; 97 and 97 is prime.',
    }),
    factorTree: demoUnitFrame({
      svg: renderPrimeFactorization(pfTree252),
      caption: 'The factor tree of 252',
      text: 'The section&#8217;s repeated division drawn as a tree: 252 splits off a 2 to leave 126, then another 2 to leave 63, then a 3 to leave 21, which is 3 &#183; 7. Every branch ends in a prime leaf, and the leaves read 2, 2, 3, 3, 7, so 252 = 2&#178; &#183; 3&#178; &#183; 7. Starting with 252 = 4 &#183; 63 or 12 &#183; 21 would grow a different tree with the same leaves.',
    }),
    primeCount: demoUnitFrame({
      svg: renderFunctionPlotV4(fpPrimeCount),
      caption: 'Counting primes up to 100',
      text: 'The blue steps are &#960;(n): the count goes up by 1 at each prime 2, 3, 5, 7, &#8230;, 97 and reaches 25 at n = 100. The dashed curve is the estimate n / ln n, which gives about 21.7 there. The steps get longer as n grows because primes spread out; the curve follows that bend, and the ratio of the two tends to 1 as n grows without bound.',
    }),
    sieveLastPass: demoUnitFrame({
      svg: eratosthenesSieveDiagrams.sieve7,
      caption: 'The sieve after the sweep of 7',
      text: 'The numbers up to 100 after the multiples of 2, 3, 5 and 7 have been crossed out. The sweep of 7 removes only 49, 77 and 91, because every smaller multiple of 7 was already gone. No further sweep is needed: 11 &#215; 11 = 121 is beyond 100, so every number still standing is prime. Step through the sweeps one prime at a time on the',
      href: '/arithmetic/visual-tools/eratosthenes-sieve',
      linkText: 'sieve of Eratosthenes tool',
    }),
  };

  const primeTypeTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Named families of primes',
    preface: 'Some primes follow a pattern special enough to earn a name. Four families come up again and again.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Patterns, not guarantees',
    conclusion: 'A formula that produces primes for small inputs can fail later: $2^{11} - 1$ is composite, and Euler disproved the Fermat conjecture.',
    root: { name: 'Types of primes', sub: '4 families' },
    children: [
      { id: 'mers', name: 'Mersenne', symbol: '$2^p - 1$, $p$ prime', items: [
        { label: 'Examples', text: '3, 7, 31, 127' }, { label: 'Note', text: 'the largest known primes' } ], flag: true, warn: '$2^{11} - 1$ is composite' },
      { id: 'ferm', name: 'Fermat', symbol: '$2^{2^n} + 1$', items: [
        { label: 'Known', text: 'only five: 3 up to 65537' } ], flag: true, warn: 'Euler disproved the conjecture' },
      { id: 'twin', name: 'Twin', symbol: '$p$, $p + 2$', items: [
        { label: 'Open question', text: 'are there infinitely many?' } ] },
      { id: 'sg', name: 'Sophie Germain', symbol: '$p$ and $2p + 1$ prime', items: [
        { label: 'Used in', text: 'cryptography (safe primes)' } ] },
    ],
  };

  // MistakeFix batch 4, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'counting-1-as-a-prime', name: `Counting 1 as a prime`, errorAt: 0,
        what: `When primes are listed or counted, $1$ is included with them. In the sieve this happens when the list starts at $1$ instead of $2$: $1$ is not a multiple of any prime, so no pass ever crosses it out.`,
        wrong: [`Sieve the list $1, 2, 3, \\ldots, 30$ by $2$, $3$ and $5$. The survivors are
$$1, 2, 3, 5, 7, 11, 13, 17, 19, 23, 29$$`, `And the count of primes up to $30$ comes out as $11$.`],
        right: [`A prime has exactly two positive divisors, and $1$ has only one, so the list starts at $2$. The survivors are
$$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$$`, `Which is $10$ primes. In the same way $\\pi(100) = 25$, not $26$.`],
        why: `The short form of the definition, "divisible only by $1$ and itself", seems to fit $1$, since its only divisor is both $1$ and itself. The requirement of two different divisors gets lost.`,
        check: `Count the divisors. A prime has exactly two; $1$ has one. A count can be tested on a small case: $\\pi(10) = 4$, for the primes $2, 3, 5, 7$.` },
      { id: 'stopping-the-trial-division-too-early', name: `Stopping the trial division too early`, errorAt: 0,
        what: `Trial division stops at a fixed list of small primes, often $2, 3, 5, 7$ from familiar examples, instead of running through every prime up to $\\sqrt{n}$. A number with no small factor is then declared prime.`,
        wrong: [`$143$ is odd, its digit sum $8$ is not a multiple of $3$, it does not end in $0$ or $5$, and $143 = 7 \\cdot 20 + 3$. No divisor among $2, 3, 5, 7$, so $143$ is called prime.`],
        right: [`$\\sqrt{143} \\approx 11.96$, so the primes to test are $2, 3, 5, 7, 11$. The last one divides:
$$143 = 11 \\cdot 13$$`, `And $143$ is composite.`],
        why: `The examples with $91$ and $97$ end at $7$, and that list is easy to reuse without working out the bound again. The same slip appears at a perfect square: for $49$, testing only the primes below $7$ misses $7 = \\sqrt{49}$, and $49 = 7 \\cdot 7$.`,
        check: `Find the bound first. The last prime to test is the largest prime $p$ with $p^2 \\leq n$. For $143$, $11^2 = 121 \\leq 143$ while $13^2 = 169 > 143$, so $11$ must be on the list.` },
      { id: 'using-the-larger-powers-for-the-gcd', name: `Using the larger powers for the GCD`, errorAt: 1,
        what: `When the GCD and LCM are read from prime factorizations, the two rules are swapped: the GCD gets the larger power of each shared prime, or the LCM gets the smaller ones.`,
        wrong: [`For $60 = 2^2 \\cdot 3 \\cdot 5$ and $252 = 2^2 \\cdot 3^2 \\cdot 7$,`, `$$\\gcd(60, 252) = 2^2 \\cdot 3^2 = 36$$`],
        right: [`For $60 = 2^2 \\cdot 3 \\cdot 5$ and $252 = 2^2 \\cdot 3^2 \\cdot 7$,`, `The GCD takes the smaller exponent of each shared prime, and the LCM takes the larger exponent of every prime that appears in either number.`, `$$\\gcd(60, 252) = 2^2 \\cdot 3 = 12,$$
$$\\text{lcm}(60, 252) = 2^2 \\cdot 3^2 \\cdot 5 \\cdot 7 = 1260$$`],
        why: `The word "greatest" in greatest common divisor suggests taking the greatest exponents. But a divisor of both numbers cannot hold more copies of a prime than the number that has the fewest.`,
        check: `The GCD must divide both numbers. $60 \\div 36$ is not a whole number, while $60 \\div 12 = 5$ and $252 \\div 12 = 21$. A second check: the GCD times the LCM equals the product of the two numbers, $12 \\cdot 1260 = 15120 = 60 \\cdot 252$.` },
    ],
  };
  // TheoremCard data (prime-number-theorem-apply); every fact is from the section text
  const primeNumberApply = {
    header: { kicker: 'Prime numbers', title: 'The Prime Number Theorem', lede: 'Primes become rarer among larger integers, and the theorem says precisely how.' },
    theorem: {
      statement: 'With $\\pi(n)$ the number of primes up to $n$: $\\pi(n) \\approx \\dfrac{n}{\\ln n}$ as $n$ grows large.',
      steps: [
        { label: 'Count', text: 'Among the first $100$ integers, $25$ are prime; among the first $1{,}000$, $168$; among the first $1{,}000{,}000$, $78{,}498$.' },
        { label: 'Approximate', text: '$\\pi(n) \\approx n / \\ln n$.' },
        { label: 'Relative accuracy', hit: true, text: 'The ratio $\\dfrac{\\pi(n)}{n / \\ln n}$ approaches $1$.' },
        { label: 'Average gap', text: 'Near $n$, roughly one in every $\\ln n$ integers is prime: about $13.8$ near $10^6$, about $27.6$ near $10^{12}$.' },
      ],
    },
  };


  // ProofSteps 2026-11-08: "Euclid's proof that there are infinitely many primes" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'There are infinitely many prime numbers' },
    steps: [
      { math: '$p_1, p_2, \\ldots, p_k$', tag: 'assume', why: 'Assume, for contradiction, that these are the only primes' },
      { math: '$N = p_1 \\cdot p_2 \\cdot p_3 \\cdots p_k + 1$', tag: 'build', why: 'Form the product of all of them, plus $1$' },
      { math: 'Remainder $1$ for every $p_i$', tag: 'key step', key: true, why: 'So $N$ is not divisible by any of the listed primes' },
      { math: '$N$ is prime, or has a prime factor not on the list', tag: 'either way', why: 'In either case, the original list is incomplete' },
    ],
    conclusion: { text: 'There are infinitely many prime numbers', say: 'No finite collection of primes can account for all of them.' },
  };

  const sieveSteps = {
    loop: {
      label: 'Sieve of Eratosthenes',
      repeat: 'until the prime exceeds √n',
      steps: [
        { text: 'List the integers from $2$ to $n$' },
        { text: 'Take the smallest unmarked number: it is prime', repeat: true },
        { text: 'Cross out its multiples', repeat: true },
        { text: 'Stop once the current prime exceeds $\\sqrt{n}$', repeat: true, test: true },
        { text: 'The surviving numbers are the primes up to $n$', output: true },
      ],
    },
    run: {
      label: 'Primes up to $30$',
      vars: [{ key: 'p', label: 'prime' }],
      start: {},
      startNote: 'Start with $2, 3, 4, 5, \\ldots, 30$.',
      passes: [
        {
          steps: [
            { set: { p: '$2$' }, note: 'The smallest unmarked number is $2$, so it is prime.' },
            { note: 'All even numbers greater than $2$ are removed.' },
            { note: '$2$ does not exceed $\\sqrt{30}$, so go on.' },
          ],
          row: ['$2$', 'all even numbers greater than $2$'],
        },
        {
          steps: [
            { set: { p: '$3$' }, note: 'The next unmarked number is $3$, so it is prime.' },
            { note: '$9, 15, 21, 27$ are removed. The other multiples of $3$ are already gone.' },
            { note: '$3$ does not exceed $\\sqrt{30}$, so go on.' },
          ],
          row: ['$3$', '$9, 15, 21, 27$'],
        },
        {
          steps: [
            { set: { p: '$5$' }, note: 'The next unmarked number is $5$, so it is prime.' },
            { note: '$25$ is removed.' },
            { note: 'Since $\\sqrt{30} < 6$, the next prime would exceed it, so the process ends.' },
          ],
          row: ['$5$', '$25$'],
        },
      ],
      tableLabel: 'One row per pass',
      columns: ['Prime', 'Crossed out'],
      eqCol: 1,
      result: '$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$',
      resultNote: 'The surviving numbers are all the primes up to $30$.',
    },
  };

  const trialDivisionSteps = {
    loop: {
      label: 'Trial division',
      repeat: 'until a divisor is found',
      steps: [
        { text: 'Find the bound $\\lfloor \\sqrt{n} \\rfloor$' },
        { text: 'Take the next candidate divisor', repeat: true },
        { text: 'Test whether it divides $n$', repeat: true },
        { text: 'Stop at a divisor, or when the candidates run out', repeat: true, test: true },
        { text: 'A divisor means composite; no divisor means prime', output: true },
      ],
    },
    run: {
      label: 'Is $91$ prime?',
      vars: [{ key: 'd', label: 'divisor' }],
      start: {},
      startNote: '$\\sqrt{91} < 10$, so the candidates are $2, 3, 5, 7$.',
      passes: [
        {
          steps: [
            { set: { d: '$2$' }, note: 'The first candidate is $2$.' },
            { note: '$2$ does not divide $91$.' },
            { note: 'No divisor yet, and candidates remain.' },
          ],
          row: ['$2$', 'no'],
        },
        {
          steps: [
            { set: { d: '$3$' }, note: 'The next candidate is $3$.' },
            { note: '$3$ does not divide $91$.' },
            { note: 'No divisor yet, and candidates remain.' },
          ],
          row: ['$3$', 'no'],
        },
        {
          steps: [
            { set: { d: '$5$' }, note: 'The next candidate is $5$.' },
            { note: '$5$ does not divide $91$.' },
            { note: 'No divisor yet, and one candidate remains.' },
          ],
          row: ['$5$', 'no'],
        },
        {
          steps: [
            { set: { d: '$7$' }, note: 'The last candidate is $7$.' },
            { note: '$91 = 7 \\times 13$, so $7$ divides $91$.' },
            { note: 'A divisor is found, so stop.' },
          ],
          row: ['$7$', '$91 = 7 \\times 13$'],
        },
      ],
      tableLabel: 'One row per divisor',
      columns: ['Divisor', 'Divides $91$?'],
      eqCol: 1,
      result: '$91$ is composite',
      resultNote: '$91 = 7 \\times 13$, so it is composite.',
    },
  };

  const repeatedDivisionSteps = {
    loop: {
      label: 'Repeated division',
      repeat: 'until the quotient is prime',
      steps: [
        { text: 'Start with $n$' },
        { text: 'Take the smallest prime that divides the current number', repeat: true },
        { text: 'Divide by it', repeat: true },
        { text: 'Repeat until the quotient is prime', repeat: true, test: true },
        { text: 'The divisors and the last quotient are the prime factors', output: true },
      ],
    },
    run: {
      label: 'Factor $252$',
      vars: [
        { key: 'n', label: 'number' },
        { key: 'p', label: 'prime' },
      ],
      start: { n: '$252$' },
      startNote: 'Start with $252$.',
      passes: [
        {
          steps: [
            { set: { p: '$2$' }, note: '$2$ divides $252$.' },
            { set: { n: '$126$' }, note: '$252 \\div 2 = 126$.' },
            { note: '$126$ is not prime, so divide again.' },
          ],
          row: ['$252 \\div 2 = 126$', '$2$'],
        },
        {
          steps: [
            { set: { p: '$2$' }, note: '$2$ divides $126$.' },
            { set: { n: '$63$' }, note: '$126 \\div 2 = 63$.' },
            { note: '$63$ is not prime, so divide again.' },
          ],
          row: ['$126 \\div 2 = 63$', '$2$'],
        },
        {
          steps: [
            { set: { p: '$3$' }, note: '$2$ does not divide $63$; the smallest prime that does is $3$.' },
            { set: { n: '$21$' }, note: '$63 \\div 3 = 21$.' },
            { note: '$21$ is not prime, so divide again.' },
          ],
          row: ['$63 \\div 3 = 21$', '$3$'],
        },
        {
          steps: [
            { set: { p: '$3$' }, note: '$3$ divides $21$.' },
            { set: { n: '$7$' }, note: '$21 \\div 3 = 7$.' },
            { note: '$7$ is prime, so stop.' },
          ],
          row: ['$21 \\div 3 = 7$', '$3$'],
        },
      ],
      tableLabel: 'One row per division',
      columns: ['Division', 'Prime factor'],
      eqCol: 0,
      result: '$252 = 2^2 \\cdot 3^2 \\cdot 7$',
      resultNote: 'The divisors were $2, 2, 3, 3$, and the last quotient $7$ is prime.',
    },
  };

   return {
  props:{
    pageTheorems,
    repeatedDivisionSteps,
    trialDivisionSteps,
    sieveSteps,
    proofStepsData,
      primeNumberApply,
    pitfallData,
    primeTypeTree,
     sectionsContent,
     introContent,
     faqQuestions,
     schemas,
     demoUnits,
     conceptIntroFigures,
     seoData: {
       title: "Prime Numbers: Sieve, Factorization & PNT | Learn Math Class",
description: "Learn prime numbers: definition, Euclid's infinitude proof, sieve of Eratosthenes, primality testing, prime factorization, and the prime number theorem.",
       keywords: keyWords.join(", "),
       url: "/algebra/sequences/prime-numbers",
       name: "Prime Numbers"
     },
   }
}
   }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function PrimeNumbersPage({ pageTheorems,  repeatedDivisionSteps, trialDivisionSteps, sieveSteps, proofStepsData,primeNumberApply,  pitfallData,primeTypeTree, seoData, sectionsContent, introContent, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Seven piles of tiles: 1, 2, 4, 7, 9, 11 and 12. Which of them can only be laid out as a single row?`,
        content: [
          `Every pile can be laid as one long line. Some can also be arranged as a rectangle with two or more rows; others refuse.`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Trying every rectangle settles it: 2, 7 and 11 allow only a single row; 4, 9 and 12 allow more.`,
        content: [
          ciTable('tilesTable'),
        ],
      },
      {
        id: 'fault',
        lead: `4, 9 and 12 have extra layouts because they split into smaller factors: 4 = 2 · 2, 9 = 3 · 3, 12 = 3 · 4.`,
        content: [
          `Each extra rectangle is an extra pair of divisors. The single-row piles have exactly two divisors, $1$ and the number itself — while $1$ is the odd one out, with only one divisor.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [prime number](!/arithmetic/definitions#prime_number) is an integer greater than $1$ whose only positive divisors are $1$ and itself; an integer greater than $1$ with more divisors is composite.`,
        formula: [
          `A **prime number** is an integer greater than $1$ whose only positive [divisors](!/arithmetic/divisibility) are $1$ and itself. A **composite number** is an integer greater than $1$ that has at least one positive divisor other than $1$ and itself. Every integer greater than $1$ is exactly one of these two types.`,
        ],
        footer: `So $2$, $7$ and $11$ are prime; $4$, $9$ and $12$ are composite; and $1$ is neither.`,
      },
      {
        id: 'kind',
        lead: `The primes form a sequence of their own, with no simple formula for the next one.`,
        content: [
          `The first primes are:`,
          `@academic[formula_callout:Definition
$$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, \\ldots$$]@`,
          `@academic[fact,id:two-only-even-prime:2 is the only even prime
Primes seem to have no special connection to parity. An even number $n > 2$ has the divisor $2$ besides $1$ and $n$, so it is not prime. That leaves $2$ as the only even prime.
---
builton: Prime number | /algebra/definitions#prime_number
summary: Every even number above $2$ is composite.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `1 is not a prime — and that is a deliberate choice.`,
        content: [
          `The number $1$ is neither prime nor composite: it has exactly one positive divisor (itself), while primes are required to have exactly two.`,
          `The exclusion of $1$ is not arbitrary. If $1$ were prime, the fundamental theorem of arithmetic would fail: $12$ could be factored as $2^2 \\cdot 3$ or $1 \\cdot 2^2 \\cdot 3$ or $1^5 \\cdot 2^2 \\cdot 3$, and uniqueness of prime factorization would be lost.`,
          `Whether the primes ever run out is answered in [infinitude of primes](!/algebra/sequences/prime-numbers#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers why there are infinitely many primes, the sieve of Eratosthenes, primality testing, prime factorization, the prime number theorem, and types of primes.`,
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
            current={'/algebra/sequences/prime-numbers'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-infinitely-many-primes'} id="infinitely-many-primes" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2,
          <DiagramFrame
            key={'proof-steps-infinitude-of-primes-proof'}
            id="infinitude-of-primes-proof"
            title="Euclid's proof that there are infinitely many primes"
            source="/algebra/sequences/prime-numbers"
            related={false}
            before={"Euclid's argument as a chain of four steps, each with its reason. The gold line is where the assumed list breaks down."}
            after={"Adding $1$ is the whole trick: it leaves remainder $1$ for every listed prime, so any prime factor of $N$ must be a new one."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj2.afterProof,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-sieveLastPass'} dangerouslySetInnerHTML={{ __html: demoUnits.sieveLastPass }} />,
          `Sieving up to n only needs the primes up to √n.`,
          <DiagramFrame key={'obj3-procedure'} id="sieve-of-eratosthenes-steps" title="The sieve up to 30, pass by pass"
            source="/algebra/sequences/prime-numbers" related={false}
            before={"The example of this section, one pass at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={sieveSteps} variant="loop" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-trialPairs'} dangerouslySetInnerHTML={{ __html: demoUnits.trialPairs }} />,
          `For a perfect square such as 49 the pair 7 · 7 sits exactly at √n.`,
          `@academic[punchline:Factors come in pairs on either side of $\\sqrt{n}$, so a number with no prime factor up to $\\sqrt{n}$ is prime.]@`,
          <DiagramFrame key={'obj4-procedure'} id="trial-division-steps" title="Trial division on 91"
            source="/algebra/sequences/prime-numbers" related={false}
            before={"The second example of this section, one divisor at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={trialDivisionSteps} variant="loop" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-fundamental-theorem-of-arithmetic'} id="fundamental-theorem-of-arithmetic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
          <Theorem key={'thm-gcd-by-exponents'} id="gcd-by-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3AfterRule4,
          <div key={'unit-factorTree'} dangerouslySetInnerHTML={{ __html: demoUnits.factorTree }} />,
          `Uniqueness is why 1 is not prime: a leaf 1 could be added any number of times.`,
          <DiagramFrame key={'obj5-procedure'} id="prime-factorization-steps" title="Factoring 252 by repeated division"
            source="/algebra/sequences/prime-numbers" related={false}
            before={"The example of this section, one division at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={repeatedDivisionSteps} variant="loop" />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-prime-number-theorem'} id="prime-number-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <div key={'unit-primeCount'} dangerouslySetInnerHTML={{ __html: demoUnits.primeCount }} />,
          `Below 100 the estimate runs low by about 3; in relative terms the gap shrinks as n grows.`,
          `@academic[punchline:Primes never run out, but they thin out at a steady rate: near $n$, about one integer in $\\ln n$ is prime.]@`,
          <DiagramFrame
            key={'obj6-theorem'}
            id="prime-number-theorem-apply"
            title="The prime number theorem, read off"
            source="/algebra/sequences/prime-numbers"
            before={`The theorem as a reading of the counts on this page: how the primes thin out, and how fast.`}
            after={`Primes spread further apart on average but never disappear.`}
          >
            <TheoremCard data={primeNumberApply} variant="apply" theme={theoremTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-diagram'}
            id="prime-types-tree"
            title="Named families of primes"
            source="/algebra/sequences/prime-numbers"
          >
            <TopDownTree data={primeTypeTree} />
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
            id="prime-number-pitfalls"
            title="Common pitfalls with prime numbers"
            source="/algebra/sequences/prime-numbers"
            after={sectionsContent.obj8.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Prime Numbers FAQ`,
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Prime Numbers</h1>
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
