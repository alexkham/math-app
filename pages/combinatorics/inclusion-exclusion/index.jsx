
// // tables-optimized: v4 | 2026-06-03 | 2 tables (obj6 aggregation, obj8 summary capstone)

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords = [
//     'inclusion exclusion principle',
//     'inclusion exclusion formula',
//     'principle of inclusion and exclusion',
//     'inclusion exclusion combinatorics',
//     'union of sets formula',
//     'counting union of sets',
//     'derangement formula',
//     'inclusion exclusion examples',
//     'set union cardinality',
//     'inclusion exclusion proof',
//     'surjective functions count',
//     'inclusion exclusion three sets',
//     'PIE formula combinatorics',
//     'counting with overlaps'
//   ]

//   // •

// //   \u2022 First item
// // \u2022 Second item

  
// // <hr style="border-width:1px;"></hr>

// // <hr style="color:blue;" />

// // <hr style="border-color:#3498db; border-width:1px;" />



// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
//         //     {processContent(sectionsContent.normal.notation)}
//         // </div>,


// //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// //     {processContent(sectionsContent.normal.parameters)}
// // </div>,
        
// //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// //                   {processContent(sectionsContent.obj4.content)}
// //                   </div>,


// //  <div key={'dist'} style={{
// //                     textAlign: 'center',
// //                     transform: 'scale(0.98)',
// //                     transformOrigin: 'center',
// //                     marginTop:'50px',
// //                     marginLeft:'-150px'
// //                   }} dangerouslySetInnerHTML={{ 
// //                     __html:   sectionContent.distributions.svg,
// //                   }} />

//  // URL: /combinatorics/inclusion-exclusion

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj6 — aggregation: parallel structure of the four standard inclusion-exclusion applications
//   const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Problem type</th>
//       <th style="${tableHeaders.aggregation}">What to count</th>
//       <th style="${tableHeaders.aggregation}">Define A<sub>i</sub> as</th>
//       <th style="${tableHeaders.aggregation}">Final formula</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Divisibility / coprimality</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integers in 1..N divisible by none of given primes</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integers in 1..N divisible by the i-th prime</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">N − |A₁ ∪ A₂ ∪ … ∪ A<sub>n</sub>|</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Surjective functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">surjections from an n-set to a k-set</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">functions missing codomain element i; |j-fold intersection| = (k − j)<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>j=0</sub><sup>k</sup> (−1)<sup>j</sup> C(k, j) (k − j)<sup>n</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/combinatorics/permutations#derangement" style="${linkStyle}">Derangements</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">permutations of 1..n with no fixed point</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">permutations fixing position i; |k-fold intersection| = (n − k)!</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">!n = n! · Σ<sub>k=0</sub><sup>n</sup> (−1)<sup>k</sup> ⁄ k!</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Forbidden positions</td>
//       <td style="padding: 12px 15px; color: #34495e;">arrangements of n items avoiding specified forbidden positions</td>
//       <td style="padding: 12px 15px; color: #34495e;">arrangements with item i in its forbidden position</td>
//       <td style="padding: 12px 15px; color: #34495e;">n! − |A₁ ∪ … ∪ A<sub>n</sub>| via inclusion–exclusion (derangements are the special case)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — summary capstone: the five formula variants in one reference card
//   const capstoneTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Form</th>
//       <th style="${tableHeaders.summary}">Formula</th>
//       <th style="${tableHeaders.summary}">When to use</th>
//       <th style="${tableHeaders.summary}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|A ∪ B| = |A| + |B| − |A ∩ B|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two overlapping groups; correct for the double-count once</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">18 French + 15 Spanish − 7 both = 26</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Three sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">singles − pairs + triple</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three overlapping conditions; one over-correction needs adding back</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiples of 2, 3, or 5 in 1..100: 74</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n sets (union form)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=1</sub><sup>n</sup> (−1)<sup>k+1</sup> Σ |k-fold intersections|; 2<sup>n</sup> − 1 terms total</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general count of a union of n overlapping sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any union problem with explicit intersection sizes</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n sets (complementary form)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|U| − Σ |A<sub>i</sub>| + Σ |A<sub>i</sub> ∩ A<sub>j</sub>| − … + (−1)<sup>n</sup> |A₁ ∩ … ∩ A<sub>n</sub>|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;satisfy NONE of the conditions&quot; / &quot;avoid all forbidden cases&quot;</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integers in 1..100 coprime to 30: 26</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Derangement specialization</td>
//       <td style="padding: 12px 15px; color: #34495e;">!n = n! · Σ<sub>k=0</sub><sup>n</sup> (−1)<sup>k</sup> ⁄ k! ≈ n! ⁄ e</td>
//       <td style="padding: 12px 15px; color: #34495e;">no item lands in its own original position</td>
//       <td style="padding: 12px 15px; color: #34495e;">shuffled hats: probability no one gets own hat → 1⁄e</td>
//     </tr>
//   </tbody>
// </table>
// `

// // const sectionsContent = {
// //   obj1: {
// //     title: `Two Sets`,
// //     content: `
// // For two sets $A$ and $B$, the size of the union is

// // $$|A \\cup B| = |A| + |B| - |A \\cap B|.$$

// // Every element of $A \\cup B$ should be counted once on the left side. On the right, an element belonging to only $A$ is counted once (by $|A|$), an element belonging to only $B$ is counted once (by $|B|$), and an element in both is counted twice — once by $|A|$ and once by $|B|$. Subtracting $|A \\cap B|$ removes that extra count, restoring the correct total.

// // ## Example

// // In a group of 30 students, 18 take French and 15 take Spanish, with 7 taking both. The number taking at least one of the two languages is

// // $$18 + 15 - 7 = 26.$$

// // The remaining 4 students take neither.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `Three Sets`,
// //     content: `
// // For three sets, the same logic extends with one more correction:

// // $$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|.$$

// // An element belonging to exactly one of the three sets is counted once on the right. An element in exactly two is counted twice by the singles and subtracted once by its single pairwise intersection — net count $1$. An element in all three is counted three times by the singles, subtracted three times by the pairwise intersections, and added back once by the triple intersection — net count $3 - 3 + 1 = 1$. Every element ends up counted exactly once.

// // ## Example

// // Among the integers from 1 to 100, the number divisible by 2, 3, or 5 is computed by applying the three-set formula to the divisibility sets. With $|A| = 50$ (multiples of 2), $|B| = 33$ (multiples of 3), $|C| = 20$ (multiples of 5), and the pairwise and triple intersections counting multiples of $6$, $10$, $15$, and $30$:

// // $$50 + 33 + 20 - 16 - 10 - 6 + 3 = 74.$$
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `The General Formula`,
// //     content: `
// // For $n$ sets $A_1, A_2, \\ldots, A_n$:

// // $$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{i} |A_i| - \\sum_{i<j} |A_i \\cap A_j| + \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| - \\cdots + (-1)^{n+1} |A_1 \\cap A_2 \\cap \\cdots \\cap A_n|.$$

// // In compact form,

// // $$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{k=1}^{n} (-1)^{k+1} \\sum_{1 \\le i_1 < i_2 < \\cdots < i_k \\le n} |A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}|.$$

// // ## Structure of the Formula

// // The number of terms at level $k$ — meaning the number of $k$-fold intersections being summed — is the [binomial coefficient](!/combinatorics/binomial-coefficient#notation) $\\binom{n}{k}$, one term for each $k$-subset of the $n$ sets. The total number of terms across all levels is

// // $$\\sum_{k=1}^{n} \\binom{n}{k} = 2^n - 1,$$

// // which is the number of non-empty subsets of the $n$ sets. Every non-empty subset contributes exactly one term to the formula.

// // ## Why the Alternating Signs Work

// // An element belonging to exactly $m$ of the $n$ sets is counted

// // $$\\binom{m}{1} - \\binom{m}{2} + \\binom{m}{3} - \\cdots + (-1)^{m+1} \\binom{m}{m}$$

// // times by the right-hand side. By the [binomial theorem](!/combinatorics/binomial-theorem) with $a = 1$ and $b = -1$,

// // $$\\sum_{k=0}^{m} (-1)^k \\binom{m}{k} = 0,$$

// // so $\\binom{m}{0} = 1$ minus the alternating sum from $k=1$ to $m$ gives $1$. Every element in the union is counted exactly once, as required.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `The Complementary Form`,
// //     content: `
// // Often the question is not how many elements belong to some of the $A_i$, but how many belong to none of them. If $U$ is a universal set containing all candidate elements, the elements outside every $A_i$ form the intersection of the complements:

// // $$\\left| \\overline{A_1} \\cap \\overline{A_2} \\cap \\cdots \\cap \\overline{A_n} \\right| = |U| - \\left| A_1 \\cup A_2 \\cup \\cdots \\cup A_n \\right|.$$

// // Expanding the right side using the general formula gives a direct expression for the count of elements satisfying none of the conditions defined by $A_1, \\ldots, A_n$:

// // $$|U| - \\sum_{i} |A_i| + \\sum_{i<j} |A_i \\cap A_j| - \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| + \\cdots + (-1)^n |A_1 \\cap \\cdots \\cap A_n|.$$

// // This is the natural form for problems phrased as "how many elements avoid all of the following conditions" — derangements, surjective functions, arrangements with forbidden positions, and divisibility problems requiring relative primality to several primes.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Application: Counting Derangements`,
// //     content: `
// // A [derangement](!/combinatorics/permutations#derangement) of $\\{1, 2, \\ldots, n\\}$ is a permutation in which no element appears in its original position. The derangement formula is derived by applying the complementary form of inclusion–exclusion to the set of all permutations.

// // ## Setup

// // For each $i$, let $A_i$ denote the set of permutations of $\\{1, \\ldots, n\\}$ in which position $i$ is fixed (the element $i$ remains in its original position). The derangements are the permutations belonging to none of $A_1, A_2, \\ldots, A_n$.

// // ## Intersection Sizes

// // The size of any $k$-fold intersection $A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}$ equals $(n-k)!$ — fixing $k$ specific positions leaves the remaining $n-k$ positions to be permuted freely. The size depends only on $k$, not on which $k$ positions are chosen.

// // ## Derivation

// // The total number of permutations is $n!$. Applying the complementary form of inclusion–exclusion:

// // $$!n = n! - \\binom{n}{1}(n-1)! + \\binom{n}{2}(n-2)! - \\cdots + (-1)^n \\binom{n}{n} \\cdot 0!.$$

// // Simplifying each term using $\\binom{n}{k}(n-k)! = \\frac{n!}{k!}$ gives the explicit derangement formula:

// // $$!n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}.$$

// // The permutations page states this formula and applies it. The derivation above is what justifies it.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Worked Examples`,
// //     content: `
// // Three standard problem types beyond derangements.

// // ## Divisibility

// // How many integers from 1 to 100 are divisible by none of 2, 3, or 5?

// // Let $A_i$ be the set of integers divisible by the $i$-th prime in the list. From the three-set example above, $|A \\cup B \\cup C| = 74$. The complementary count is

// // $$100 - 74 = 26.$$

// // These are the integers from 1 to 100 that share no prime factor with 30.

// // ## Surjective Functions

// // How many functions from a set of size $n$ to a set of size $k$ are surjective (every element of the codomain has at least one preimage)?

// // For each element $i$ of the codomain, let $A_i$ be the set of functions that miss $i$ — that is, no element of the domain maps to $i$. A surjective function avoids every $A_i$. The size of any $j$-fold intersection $A_{i_1} \\cap \\cdots \\cap A_{i_j}$ is $(k-j)^n$, since the domain elements may map freely to the remaining $k-j$ codomain elements. The total count of functions is $k^n$. By inclusion–exclusion:

// // $$\\text{Surjective count} = \\sum_{j=0}^{k} (-1)^j \\binom{k}{j} (k-j)^n.$$

// // ## Arrangements With Forbidden Positions

// // In how many ways can $n$ items be arranged so that none of them occupies a specified set of $m$ forbidden positions? Define $A_i$ as the set of arrangements where item $i$ does occupy its forbidden position. The complementary count, computed via inclusion–exclusion on the $A_i$, gives the answer. The derangement formula is the special case where each of the $n$ items has exactly one forbidden position and the forbidden positions are all distinct.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Related Concepts`,
// //     content: `
// // • [Set Theory](!/set-theory) — unions, intersections, complements, and the cardinality identities are the formal structure inclusion–exclusion operates on.

// // • [Probability](!/probability) — the probabilistic version of inclusion–exclusion is the standard tool for computing the probability of a union of non-disjoint events.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj8: {
// //     title: `Inclusion–Exclusion at a Glance`,
// //     content: `
// // The page built the principle from two sets to the general n-set formula, derived its complementary form, and applied that form to derangements and several other standard problems. The table below collects the formula variants alongside the situations each one solves.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };

// // URL: /combinatorics/inclusion-exclusion


// // formulas-optimized: v1 | 2026-06-11 | 5 callouts (obj1, obj2, obj3 compact-form, obj4 canonical, obj6)
// const sectionsContent = {
//   obj1: {
//     title: `Two Sets`,
//     content: `
// For two sets $A$ and $B$, the size of the union is

// @academic[formula_callout:Inclusion-Exclusion Principle (Two Sets)
// $$|A \\cup B| = |A| + |B| - |A \\cap B|.$$
// /combinatorics/formulas#inclusion_exclusion_principle_two_sets]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// The [set symbols](!/math-symbols/set-theory) in the formula read naturally: $\\cup$ is union, $\\cap$ is intersection, and $|A|$ is the number of elements in $A$.

// Every element of $A \\cup B$ should be counted once on the left side. On the right, an element belonging to only $A$ is counted once (by $|A|$), an element belonging to only $B$ is counted once (by $|B|$), and an element in both is counted twice — once by $|A|$ and once by $|B|$. Subtracting $|A \\cap B|$ removes that extra count, restoring the correct total.

// ## Example

// In a group of 30 students, 18 take French and 15 take Spanish, with 7 taking both. The number taking at least one of the two languages is

// $$18 + 15 - 7 = 26.$$

// The remaining 4 students take neither.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Three Sets`,
//     content: `
// For three sets, the same logic extends with one more correction:

// @academic[formula_callout:Inclusion-Exclusion Principle (Three Sets)
// $$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|.$$
// /combinatorics/formulas#inclusion_exclusion_principle_three_sets]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// An element belonging to exactly one of the three sets is counted once on the right. An element in exactly two is counted twice by the singles and subtracted once by its single pairwise intersection — net count $1$. An element in all three is counted three times by the singles, subtracted three times by the pairwise intersections, and added back once by the triple intersection — net count $3 - 3 + 1 = 1$. Every element ends up counted exactly once.

// ## Example

// Among the integers from 1 to 100, the number divisible by 2, 3, or 5 is computed by applying the three-set formula to the divisibility sets. With $|A| = 50$ (multiples of 2), $|B| = 33$ (multiples of 3), $|C| = 20$ (multiples of 5), and the pairwise and triple intersections counting multiples of $6$, $10$, $15$, and $30$:

// $$50 + 33 + 20 - 16 - 10 - 6 + 3 = 74.$$
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `The General Formula`,
//     content: `
// For $n$ sets $A_1, A_2, \\ldots, A_n$:

// $$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{i} |A_i| - \\sum_{i<j} |A_i \\cap A_j| + \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| - \\cdots + (-1)^{n+1} |A_1 \\cap A_2 \\cap \\cdots \\cap A_n|.$$

// In compact form,

// @academic[formula_callout:Inclusion-Exclusion Principle (General)
// $$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{k=1}^{n} (-1)^{k+1} \\sum_{1 \\le i_1 < i_2 < \\cdots < i_k \\le n} |A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}|.$$
// /combinatorics/formulas#inclusion_exclusion_principle_general]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// ## Structure of the Formula

// The number of terms at level $k$ — meaning the number of $k$-fold intersections being summed — is the [binomial coefficient](!/combinatorics/binomial-coefficient#notation) $\\binom{n}{k}$, one term for each $k$-subset of the $n$ sets. The total number of terms across all levels is

// $$\\sum_{k=1}^{n} \\binom{n}{k} = 2^n - 1,$$

// which is the number of non-empty subsets of the $n$ sets. Every non-empty subset contributes exactly one term to the formula.

// ## Why the Alternating Signs Work

// An element belonging to exactly $m$ of the $n$ sets is counted

// $$\\binom{m}{1} - \\binom{m}{2} + \\binom{m}{3} - \\cdots + (-1)^{m+1} \\binom{m}{m}$$

// times by the right-hand side. By the [binomial theorem](!/combinatorics/binomial-theorem) with $a = 1$ and $b = -1$,

// $$\\sum_{k=0}^{m} (-1)^k \\binom{m}{k} = 0,$$

// so $\\binom{m}{0} = 1$ minus the alternating sum from $k=1$ to $m$ gives $1$. Every element in the union is counted exactly once, as required.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `The Complementary Form`,
//     content: `
// Often the question is not how many elements belong to some of the $A_i$, but how many belong to none of them. If $U$ is a universal set containing all candidate elements, the elements outside every $A_i$ form the intersection of the complements:

// @academic[formula_callout:Inclusion-Exclusion Complementary Form
// $$\\left| \\overline{A_1} \\cap \\overline{A_2} \\cap \\cdots \\cap \\overline{A_n} \\right| = |U| - \\left| A_1 \\cup A_2 \\cup \\cdots \\cup A_n \\right|.$$
// /combinatorics/formulas#inclusion_exclusion_complementary_form]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// Expanding the right side using the general formula gives a direct expression for the count of elements satisfying none of the conditions defined by $A_1, \\ldots, A_n$:

// $$|U| - \\sum_{i} |A_i| + \\sum_{i<j} |A_i \\cap A_j| - \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| + \\cdots + (-1)^n |A_1 \\cap \\cdots \\cap A_n|.$$

// This is the natural form for problems phrased as "how many elements avoid all of the following conditions" — derangements, surjective functions, arrangements with forbidden positions, and divisibility problems requiring relative primality to several primes.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Application: Counting Derangements`,
//     content: `
// A [derangement](!/combinatorics/permutations#derangement) of $\\{1, 2, \\ldots, n\\}$ is a permutation in which no element appears in its original position. The derangement formula is derived by applying the complementary form of inclusion–exclusion to the set of all permutations.

// ## Setup

// For each $i$, let $A_i$ denote the set of permutations of $\\{1, \\ldots, n\\}$ in which position $i$ is fixed (the element $i$ remains in its original position). The derangements are the permutations belonging to none of $A_1, A_2, \\ldots, A_n$.

// ## Intersection Sizes

// The size of any $k$-fold intersection $A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}$ equals $(n-k)!$ — fixing $k$ specific positions leaves the remaining $n-k$ positions to be permuted freely. The size depends only on $k$, not on which $k$ positions are chosen.

// ## Derivation

// The total number of permutations is $n!$. Applying the complementary form of inclusion–exclusion:

// $$!n = n! - \\binom{n}{1}(n-1)! + \\binom{n}{2}(n-2)! - \\cdots + (-1)^n \\binom{n}{n} \\cdot 0!.$$

// Simplifying each term using $\\binom{n}{k}(n-k)! = \\frac{n!}{k!}$ gives the explicit derangement formula:

// $$!n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}.$$

// The permutations page states this formula and applies it. The derivation above is what justifies it.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Worked Examples`,
//     content: `
// Three standard problem types beyond derangements.

// ## Divisibility

// How many integers from 1 to 100 are divisible by none of 2, 3, or 5?

// Let $A_i$ be the set of integers divisible by the $i$-th prime in the list. From the three-set example above, $|A \\cup B \\cup C| = 74$. The complementary count is

// $$100 - 74 = 26.$$

// These are the integers from 1 to 100 that share no prime factor with 30.

// ## Surjective Functions

// How many functions from a set of size $n$ to a set of size $k$ are surjective (every element of the codomain has at least one preimage)?

// For each element $i$ of the codomain, let $A_i$ be the set of functions that miss $i$ — that is, no element of the domain maps to $i$. A surjective function avoids every $A_i$. The size of any $j$-fold intersection $A_{i_1} \\cap \\cdots \\cap A_{i_j}$ is $(k-j)^n$, since the domain elements may map freely to the remaining $k-j$ codomain elements. The total count of functions is $k^n$. By inclusion–exclusion:

// @academic[formula_callout:Surjective Functions Count
// $$\\#\\{\\text{surjections } [n] \\to [k]\\} = \\sum_{j=0}^{k} (-1)^j \\binom{k}{j} (k-j)^n.$$
// /combinatorics/formulas#surjective_functions_count]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// ## Arrangements With Forbidden Positions

// In how many ways can $n$ items be arranged so that none of them occupies a specified set of $m$ forbidden positions? Define $A_i$ as the set of arrangements where item $i$ does occupy its forbidden position. The complementary count, computed via inclusion–exclusion on the $A_i$, gives the answer. The derangement formula is the special case where each of the $n$ items has exactly one forbidden position and the forbidden positions are all distinct.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Related Concepts`,
//     content: `
// • [Set Theory](!/set-theory) — unions, intersections, complements, and the cardinality identities are the formal structure inclusion–exclusion operates on.

// • [Probability](!/probability) — the probabilistic version of inclusion–exclusion is the standard tool for computing the probability of a union of non-disjoint events.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Inclusion–Exclusion at a Glance`,
//     content: `
// The page built the principle from two sets to the general n-set formula, derived its complementary form, and applied that form to derangements and several other standard problems. The table below collects the formula variants alongside the situations each one solves.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },
// };


// const introContent = {
//   id: 'intro',
//   title: `The Overlap Problem`,
//   content: `
// The [addition rule](!/combinatorics/counting-principles#addition) computes the size of a union by adding the sizes of its pieces — but only when those pieces are mutually exclusive. The moment two sets share elements, simply adding their sizes counts the shared elements twice.

// The inclusion–exclusion principle is the systematic correction. Add the sizes of individual sets, subtract the sizes of pairwise intersections to remove the double-counting, add back the sizes of triple intersections to compensate for the over-correction, and continue with alternating signs until all intersections are accounted for.

// This page builds the principle from the two-set case to the general formula, then turns to its complementary form — counting elements that belong to none of the listed sets. That complementary form produces the derangement count and other "none" results.
// `,
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is the inclusion-exclusion principle?",
//     answer: "The inclusion-exclusion principle is a counting technique for finding the size of a union of overlapping sets. It adds the sizes of individual sets, subtracts pairwise intersections to correct double-counting, adds back triple intersections, and continues with alternating signs until all intersections are accounted for."
//   },
//   obj2: {
//     question: "What is the inclusion-exclusion formula for two sets?",
//     answer: "For two sets A and B, the formula is |A ∪ B| = |A| + |B| - |A ∩ B|. Elements in both sets are counted twice when adding |A| and |B|, so subtracting |A ∩ B| removes the extra count and gives the correct size of the union."
//   },
//   obj3: {
//     question: "How does inclusion-exclusion extend to n sets?",
//     answer: "For n sets, the formula sums |A_i| over singles, subtracts |A_i ∩ A_j| over pairs, adds triple intersections, and continues with alternating signs through the n-fold intersection. The total number of terms is 2^n - 1, one for each non-empty subset of the n sets."
//   },
//   obj4: {
//     question: "What is the complementary form of inclusion-exclusion?",
//     answer: "The complementary form counts elements belonging to none of the sets A_1, ..., A_n inside a universal set U. It equals |U| minus the inclusion-exclusion expansion of the union. This form solves problems like derangements, surjective function counting, and arrangements with forbidden positions."
//   },
//   obj5: {
//     question: "When is inclusion-exclusion used?",
//     answer: "Inclusion-exclusion is used whenever counting requires correcting for overlap. Common applications include counting derangements, surjective functions, integers coprime to a set of primes, arrangements avoiding forbidden positions, and probabilities of unions of non-disjoint events."
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Inclusion-Exclusion Principle",
//     "description": "Inclusion-exclusion principle for counting unions of overlapping sets. Two-set, three-set, and general n-set formulas with derangement and surjection examples.",
//     "url": "https://www.learnmathclass.com/combinatorics/inclusion-exclusion",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "High School, College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Inclusion-Exclusion Principle"
//     },
//     "teaches": [
//       "Inclusion-exclusion formula for two and three sets",
//       "General n-set inclusion-exclusion formula with alternating signs",
//       "Why the alternating-sign sum counts each element exactly once",
//       "Complementary form for counting elements satisfying no condition",
//       "Derangement formula derivation via inclusion-exclusion",
//       "Counting surjective functions and arrangements with forbidden positions"
//     ],
//     "keywords": keyWords.join(", "),
//     "author": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "publisher": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "datePublished": "2024-01-15",
//     "dateModified": new Date().toISOString()
//   },

//   breadcrumb: {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     "itemListElement": [
//       {
//         "@type": "ListItem",
//         "position": 1,
//         "name": "Home",
//         "item": "https://www.learnmathclass.com"
//       },
//       {
//         "@type": "ListItem",
//         "position": 2,
//         "name": "Combinatorics",
//         "item": "https://www.learnmathclass.com/combinatorics"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Inclusion-Exclusion Principle",
//         "item": "https://www.learnmathclass.com/combinatorics/inclusion-exclusion"
//       }
//     ]
//   },

//   faq: {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     "mainEntity": Object.keys(faqQuestions).map(key => ({
//       "@type": "Question",
//       "name": faqQuestions[key].question,
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": faqQuestions[key].answer
//       }
//     }))
//   }
// }


//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj6Table,
//          capstoneTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Inclusion-Exclusion Formula & Examples | Learn Math Class",
//         description: "Inclusion-exclusion principle for counting unions of overlapping sets. Two-set, three-set, and general n-set formulas with derangement and surjection examples.",
//         keywords: keyWords.join(", "),
//         url: "/combinatorics/inclusion-exclusion",
//          name: "Inclusion-Exclusion Principle"
//       },
        
//        }
//     }
//    }

// export default function InclusionExclusionPage({seoData, sectionsContent, introContent, obj6Table, capstoneTable, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//     // {
//     //     id:'0',
//     //     title:sectionsContent.obj0.title,
//     //     link:sectionsContent.obj0.link,
//     //     content:[
//     //       sectionsContent.obj0.content,
//     //     ]
//     // },
//     {
//         id:'1',
//         title:sectionsContent.obj1.title,
//         link:sectionsContent.obj1.link,
//         content:[
//           sectionsContent.obj1.content,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//           sectionsContent.obj2.content,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//           <div key={'obj6-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj6Table }} />,
//         ]
//     },
//     {
//         id:'7',
//         title:sectionsContent.obj7.title,
//         link:sectionsContent.obj7.link,
//         content:[
//           sectionsContent.obj7.content,
//         ]
//     },
//     {
//         id:'8',
//         title:sectionsContent.obj8.title,
//         link:sectionsContent.obj8.link,
//         content:[
//           sectionsContent.obj8.content,
//           <div key={'capstone-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: capstoneTable }} />,
//         ]
//     },
//     // {
//     //     id:'9',
//     //     title:sectionsContent.obj9.title,
//     //     link:sectionsContent.obj9.link,
//     //     content:[
//     //       sectionsContent.obj9.content,
//     //     ]
//     // },
//     // {
//     //     id:'10',
//     //     title:sectionsContent.obj10.title,
//     //     link:sectionsContent.obj10.link,
//     //     content:[
//     //       sectionsContent.obj10.content,
//     //     ]
//     // },
//     // {
//     //     id:'11',
//     //     title:sectionsContent.obj11.title,
//     //     link:sectionsContent.obj11.link,
//     //     content:[
//     //       sectionsContent.obj11.content,
//     //     ]
//     // },
//     // {
//     //     id:'12',
//     //     title:sectionsContent.obj12.title,
//     //     link:sectionsContent.obj12.link,
//     //     content:[
//     //       sectionsContent.obj12.content,
//     //     ]
//     // },
//     // {
//     //     id:'13',
//     //     title:sectionsContent.obj13.title,
//     //     link:sectionsContent.obj13.link,
//     //     content:[
//     //       sectionsContent.obj13.content,
//     //     ]
//     // },
//     // {
//     //     id:'14',
//     //     title:sectionsContent.obj14.title,
//     //     link:sectionsContent.obj14.link,
//     //     content:[
//     //       sectionsContent.obj14.content,
//     //     ]
//     // },
//     // {
//     //     id:'15',
//     //     title:sectionsContent.obj15.title,
//     //     link:sectionsContent.obj15.link,
//     //     content:[
//     //       sectionsContent.obj15.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
//     // {
//     //     id:'1',
//     //     title:sectionsContent.obj1.title,
//     //     link:sectionsContent.obj1.link,
//     //     content:[
//     //       sectionsContent.obj1.content,
//     //     ]
//     // },
    
// ]

//   return (
//    <>
//    <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
//   <meta name="viewport" content="width=device-width, initial-scale=1" />
//   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
//   <meta property="og:title" content={seoData.title} />
//   <meta property="og:description" content={seoData.description} />
//   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
//   <meta property="og:type" content="article" />
//   <meta property="og:site_name" content="Learn Math Class" />
  
//   <meta name="twitter:card" content="summary" />
//   <meta name="twitter:title" content={seoData.title} />
//   <meta name="twitter:description" content={seoData.description} />
  
//   <meta name="robots" content="index, follow" />
  
//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.learningResource)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.breadcrumb)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.faq)
//     }}
//   />
// </Head>
//    {/* <GenericNavbar/> */}
//    <br/>
//    <br/>
//    <br/>
//    <br/>
//     <OperaSidebar 
//            side='right'
//            // topOffset='65px' 
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          /> 
//    <Breadcrumb/>
//    <br/>
//    <br/>
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Inclusion-Exclusion</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "children"
//          secondaryNavTitle="More in this Section"
   
//    />
//    <br/>
//    <br/>
//    <br/>
//     <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           //  "#f2f2f2"
//           textColor="#06357a"
//         />
//    <br/>
//     {/* <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    /> */}
//    <br/>
//    <Sections sections={genericSections}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


// tables-optimized: v4 | 2026-06-03 | 2 tables (obj6 aggregation, obj8 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import inclusionExclusionDiagrams from '@/app/components/diagrams/set-theory/inclusionExclusionDiagrams'
import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
import renderFixedPoints from '@/app/utils/illustrations/combinatorics/permutations/fixedPoints'
import renderVennCount from '@/app/utils/illustrations/combinatorics/counting/vennCount'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the /combinatorics hub via buildSectionData extraction.
// First match wins: keep this above every other name / hubDescription.
const hubMeta = {
  name: "Inclusion-Exclusion Principle",
  hubDescription: "How to count the union of overlapping sets without counting anything twice. The page builds the formula from two sets to three sets and then to the general n-set case, shows the complementary form for counting elements in none of the sets, and applies it to derangements and other worked examples, with the common pitfalls flagged.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="34" r="20" fill="#85B7EB" fill-opacity="0.35" stroke="#0C447C" stroke-width="1.2"/><circle cx="50" cy="34" r="20" fill="#97C459" fill-opacity="0.35" stroke="#27500A" stroke-width="1.2"/><path d="M40 16.7 A20 20 0 0 1 40 51.3 A20 20 0 0 1 40 16.7 Z" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><text x="22" y="38" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="58" y="38" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">B</text><text x="40" y="72" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">|A|+|B|&#8722;|A&#8745;B|</text></svg>`,
}

// SetDiagram (count) 2026-11-15: the Three Sets example, integers 1 to 100 divisible by 2, 3, 5.
// Term values are the page's (50, 33, 20, 16, 10, 6, 3); region sizes follow from them and add up to 100.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const threeSetCountDiagram = {
  sets: [{ id: 'A' }, { id: 'B' }, { id: 'C' }],
  regions: { A: 27, B: 14, C: 7, AB: 13, AC: 7, BC: 3, ABC: 3, '': 26 },
  regionNames: { A: 'only $A$', B: 'only $B$', C: 'only $C$', AB: '$A$ and $B$ only', AC: '$A$ and $C$ only', BC: '$B$ and $C$ only', ABC: '$A \\cap B \\cap C$' },
  terms: [
    { label: '$|A|$', sign: 1, sets: ['A'], value: 50 },
    { label: '$|B|$', sign: 1, sets: ['B'], value: 33 },
    { label: '$|C|$', sign: 1, sets: ['C'], value: 20 },
    { label: '$|A \\cap B|$', sign: -1, sets: ['A', 'B'], value: 16 },
    { label: '$|A \\cap C|$', sign: -1, sets: ['A', 'C'], value: 10 },
    { label: '$|B \\cap C|$', sign: -1, sets: ['B', 'C'], value: 6 },
    { label: '$|A \\cap B \\cap C|$', sign: 1, sets: ['A', 'B', 'C'], value: 3 },
  ],
  notes: {
    3: { label: 'After the singles', text: 'The singles give $50 + 33 + 20 = 103$ for only $100$ integers: every multiple of $6$, $10$ or $15$ has been counted more than once.' },
    6: { label: 'Forgetting the triple intersection', warn: true, text: 'Stopping after the pairs gives $50 + 33 + 20 - 16 - 10 - 6 = 71$: the multiples of 30 are added three times and subtracted three times, so they are not counted at all.' },
    7: { label: 'Every element counted once', text: 'Adding $|A \\cap B \\cap C| = 3$ back gives $74$.' },
  },
};
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Worked Examples"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Problem type","features":[{"id":"c1","name":"What to count","type":"text"},{"id":"c2","name":"Define Aᵢ as","type":"text"},{"id":"c3","name":"Final formula","type":"text"}],"items":[{"id":"r1","name":"Divisibility / coprimality","values":{"c1":"integers in 1..N divisible by none of given primes","c2":"integers in 1..N divisible by the i-th prime","c3":"N − |A₁ ∪ A₂ ∪ … ∪ Aₙ|"}},{"id":"r2","name":"Surjective functions","values":{"c1":"surjections from an n-set to a k-set","c2":"functions missing codomain element i; |j-fold intersection| = (k − j)ⁿ","c3":"Σⱼ₌₀ᵏ (−1)$^{j}$ C(k, j) (k − j)ⁿ"}},{"id":"r3","name":"[Derangements](!/combinatorics/permutations#derangement)","values":{"c1":"permutations of 1..n with no fixed point","c2":"permutations fixing position i; |k-fold intersection| = (n − k)!","c3":"!n = n! · Σₖ₌₀ⁿ (−1)ᵏ ⁄ k!"}},{"id":"r4","name":"Forbidden positions","values":{"c1":"arrangements of n items avoiding specified forbidden positions","c2":"arrangements with item i in its forbidden position","c3":"n! − |A₁ ∪ … ∪ Aₙ| via inclusion–exclusion (derangements are the special case)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Use inclusion-exclusion for two sets", href: "/combinatorics/methods/inclusion-exclusion-two-sets", desc: "Count the items in A or B: add the two sizes and subtract the overlap once, $|A \\cup B| = |A| + |B| - |A \\cap B|$.", level: "composite", here: "#1" },
      { skill: "Use inclusion-exclusion for three sets", href: "/combinatorics/methods/inclusion-exclusion-three-sets", desc: "Count the items in at least one of three sets: add the three sizes, subtract the three pairwise overlaps, add back the triple overlap.", level: "composite", here: "#2" },
    ] },
    { title: "More combinatorics methods", items: [
      { skill: "Use complementary counting", href: "/combinatorics/methods/complementary-counting", desc: "Count the outcomes you do not want and subtract them from the total; the standard route for \"at least one\" questions.", level: "composite" },
      { skill: "Count derangements", href: "/combinatorics/methods/derangements", desc: "Count the orders in which no item stays in its own place: the alternating sum $!n = n!\\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$ or the recurrence.", level: "composite" },
    ] },
  ],
  hub: { href: "/combinatorics/methods", label: "All combinatorics methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/combinatorics/inclusion-exclusion')

  const keyWords = [
    'inclusion exclusion principle',
    'inclusion exclusion formula',
    'principle of inclusion and exclusion',
    'inclusion exclusion combinatorics',
    'union of sets formula',
    'counting union of sets',
    'derangement formula',
    'inclusion exclusion examples',
    'set union cardinality',
    'inclusion exclusion proof',
    'surjective functions count',
    'inclusion exclusion three sets',
    'PIE formula combinatorics',
    'counting with overlaps'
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

 // URL: /combinatorics/inclusion-exclusion

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — aggregation: parallel structure of the four standard inclusion-exclusion applications
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Problem type</th>
      <th style="${tableHeaders.aggregation}">What to count</th>
      <th style="${tableHeaders.aggregation}">Define A<sub>i</sub> as</th>
      <th style="${tableHeaders.aggregation}">Final formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Divisibility / coprimality</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integers in 1..N divisible by none of given primes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integers in 1..N divisible by the i-th prime</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">N − |A₁ ∪ A₂ ∪ … ∪ A<sub>n</sub>|</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Surjective functions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">surjections from an n-set to a k-set</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">functions missing codomain element i; |j-fold intersection| = (k − j)<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>j=0</sub><sup>k</sup> (−1)<sup>j</sup> C(k, j) (k − j)<sup>n</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/combinatorics/permutations#derangement" style="${linkStyle}">Derangements</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">permutations of 1..n with no fixed point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">permutations fixing position i; |k-fold intersection| = (n − k)!</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">!n = n! · Σ<sub>k=0</sub><sup>n</sup> (−1)<sup>k</sup> ⁄ k!</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Forbidden positions</td>
      <td style="padding: 12px 15px; color: #34495e;">arrangements of n items avoiding specified forbidden positions</td>
      <td style="padding: 12px 15px; color: #34495e;">arrangements with item i in its forbidden position</td>
      <td style="padding: 12px 15px; color: #34495e;">n! − |A₁ ∪ … ∪ A<sub>n</sub>| via inclusion–exclusion (derangements are the special case)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: the five formula variants in one reference card
  const capstoneTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">When to use</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|A ∪ B| = |A| + |B| − |A ∩ B|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two overlapping groups; correct for the double-count once</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">18 French + 15 Spanish − 7 both = 26</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Three sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">singles − pairs + triple</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three overlapping conditions; one over-correction needs adding back</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiples of 2, 3, or 5 in 1..100: 74</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n sets (union form)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=1</sub><sup>n</sup> (−1)<sup>k+1</sup> Σ |k-fold intersections|; 2<sup>n</sup> − 1 terms total</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general count of a union of n overlapping sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any union problem with explicit intersection sizes</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n sets (complementary form)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|U| − Σ |A<sub>i</sub>| + Σ |A<sub>i</sub> ∩ A<sub>j</sub>| − … + (−1)<sup>n</sup> |A₁ ∩ … ∩ A<sub>n</sub>|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;satisfy NONE of the conditions&quot; / &quot;avoid all forbidden cases&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integers in 1..100 coprime to 30: 26</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Derangement specialization</td>
      <td style="padding: 12px 15px; color: #34495e;">!n = n! · Σ<sub>k=0</sub><sup>n</sup> (−1)<sup>k</sup> ⁄ k! ≈ n! ⁄ e</td>
      <td style="padding: 12px 15px; color: #34495e;">no item lands in its own original position</td>
      <td style="padding: 12px 15px; color: #34495e;">shuffled hats: probability no one gets own hat → 1⁄e</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   obj1: {
//     title: `Two Sets`,
//     content: `
// For two sets $A$ and $B$, the size of the union is

// $$|A \\cup B| = |A| + |B| - |A \\cap B|.$$

// Every element of $A \\cup B$ should be counted once on the left side. On the right, an element belonging to only $A$ is counted once (by $|A|$), an element belonging to only $B$ is counted once (by $|B|$), and an element in both is counted twice — once by $|A|$ and once by $|B|$. Subtracting $|A \\cap B|$ removes that extra count, restoring the correct total.

// ## Example

// In a group of 30 students, 18 take French and 15 take Spanish, with 7 taking both. The number taking at least one of the two languages is

// $$18 + 15 - 7 = 26.$$

// The remaining 4 students take neither.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Three Sets`,
//     content: `
// For three sets, the same logic extends with one more correction:

// $$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|.$$

// An element belonging to exactly one of the three sets is counted once on the right. An element in exactly two is counted twice by the singles and subtracted once by its single pairwise intersection — net count $1$. An element in all three is counted three times by the singles, subtracted three times by the pairwise intersections, and added back once by the triple intersection — net count $3 - 3 + 1 = 1$. Every element ends up counted exactly once.

// ## Example

// Among the integers from 1 to 100, the number divisible by 2, 3, or 5 is computed by applying the three-set formula to the divisibility sets. With $|A| = 50$ (multiples of 2), $|B| = 33$ (multiples of 3), $|C| = 20$ (multiples of 5), and the pairwise and triple intersections counting multiples of $6$, $10$, $15$, and $30$:

// $$50 + 33 + 20 - 16 - 10 - 6 + 3 = 74.$$
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `The General Formula`,
//     content: `
// For $n$ sets $A_1, A_2, \\ldots, A_n$:

// $$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{i} |A_i| - \\sum_{i<j} |A_i \\cap A_j| + \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| - \\cdots + (-1)^{n+1} |A_1 \\cap A_2 \\cap \\cdots \\cap A_n|.$$

// In compact form,

// $$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{k=1}^{n} (-1)^{k+1} \\sum_{1 \\le i_1 < i_2 < \\cdots < i_k \\le n} |A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}|.$$

// ## Structure of the Formula

// The number of terms at level $k$ — meaning the number of $k$-fold intersections being summed — is the [binomial coefficient](!/combinatorics/binomial-coefficient#notation) $\\binom{n}{k}$, one term for each $k$-subset of the $n$ sets. The total number of terms across all levels is

// $$\\sum_{k=1}^{n} \\binom{n}{k} = 2^n - 1,$$

// which is the number of non-empty subsets of the $n$ sets. Every non-empty subset contributes exactly one term to the formula.

// ## Why the Alternating Signs Work

// An element belonging to exactly $m$ of the $n$ sets is counted

// $$\\binom{m}{1} - \\binom{m}{2} + \\binom{m}{3} - \\cdots + (-1)^{m+1} \\binom{m}{m}$$

// times by the right-hand side. By the [binomial theorem](!/combinatorics/binomial-theorem) with $a = 1$ and $b = -1$,

// $$\\sum_{k=0}^{m} (-1)^k \\binom{m}{k} = 0,$$

// so $\\binom{m}{0} = 1$ minus the alternating sum from $k=1$ to $m$ gives $1$. Every element in the union is counted exactly once, as required.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `The Complementary Form`,
//     content: `
// Often the question is not how many elements belong to some of the $A_i$, but how many belong to none of them. If $U$ is a universal set containing all candidate elements, the elements outside every $A_i$ form the intersection of the complements:

// $$\\left| \\overline{A_1} \\cap \\overline{A_2} \\cap \\cdots \\cap \\overline{A_n} \\right| = |U| - \\left| A_1 \\cup A_2 \\cup \\cdots \\cup A_n \\right|.$$

// Expanding the right side using the general formula gives a direct expression for the count of elements satisfying none of the conditions defined by $A_1, \\ldots, A_n$:

// $$|U| - \\sum_{i} |A_i| + \\sum_{i<j} |A_i \\cap A_j| - \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| + \\cdots + (-1)^n |A_1 \\cap \\cdots \\cap A_n|.$$

// This is the natural form for problems phrased as "how many elements avoid all of the following conditions" — derangements, surjective functions, arrangements with forbidden positions, and divisibility problems requiring relative primality to several primes.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Application: Counting Derangements`,
//     content: `
// A [derangement](!/combinatorics/permutations#derangement) of $\\{1, 2, \\ldots, n\\}$ is a permutation in which no element appears in its original position. The derangement formula is derived by applying the complementary form of inclusion–exclusion to the set of all permutations.

// ## Setup

// For each $i$, let $A_i$ denote the set of permutations of $\\{1, \\ldots, n\\}$ in which position $i$ is fixed (the element $i$ remains in its original position). The derangements are the permutations belonging to none of $A_1, A_2, \\ldots, A_n$.

// ## Intersection Sizes

// The size of any $k$-fold intersection $A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}$ equals $(n-k)!$ — fixing $k$ specific positions leaves the remaining $n-k$ positions to be permuted freely. The size depends only on $k$, not on which $k$ positions are chosen.

// ## Derivation

// The total number of permutations is $n!$. Applying the complementary form of inclusion–exclusion:

// $$!n = n! - \\binom{n}{1}(n-1)! + \\binom{n}{2}(n-2)! - \\cdots + (-1)^n \\binom{n}{n} \\cdot 0!.$$

// Simplifying each term using $\\binom{n}{k}(n-k)! = \\frac{n!}{k!}$ gives the explicit derangement formula:

// $$!n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}.$$

// The permutations page states this formula and applies it. The derivation above is what justifies it.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Worked Examples`,
//     content: `
// Three standard problem types beyond derangements.

// ## Divisibility

// How many integers from 1 to 100 are divisible by none of 2, 3, or 5?

// Let $A_i$ be the set of integers divisible by the $i$-th prime in the list. From the three-set example above, $|A \\cup B \\cup C| = 74$. The complementary count is

// $$100 - 74 = 26.$$

// These are the integers from 1 to 100 that share no prime factor with 30.

// ## Surjective Functions

// How many functions from a set of size $n$ to a set of size $k$ are surjective (every element of the codomain has at least one preimage)?

// For each element $i$ of the codomain, let $A_i$ be the set of functions that miss $i$ — that is, no element of the domain maps to $i$. A surjective function avoids every $A_i$. The size of any $j$-fold intersection $A_{i_1} \\cap \\cdots \\cap A_{i_j}$ is $(k-j)^n$, since the domain elements may map freely to the remaining $k-j$ codomain elements. The total count of functions is $k^n$. By inclusion–exclusion:

// $$\\text{Surjective count} = \\sum_{j=0}^{k} (-1)^j \\binom{k}{j} (k-j)^n.$$

// ## Arrangements With Forbidden Positions

// In how many ways can $n$ items be arranged so that none of them occupies a specified set of $m$ forbidden positions? Define $A_i$ as the set of arrangements where item $i$ does occupy its forbidden position. The complementary count, computed via inclusion–exclusion on the $A_i$, gives the answer. The derangement formula is the special case where each of the $n$ items has exactly one forbidden position and the forbidden positions are all distinct.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Related Concepts`,
//     content: `
// • [Set Theory](!/set-theory) — unions, intersections, complements, and the cardinality identities are the formal structure inclusion–exclusion operates on.

// • [Probability](!/probability) — the probabilistic version of inclusion–exclusion is the standard tool for computing the probability of a union of non-disjoint events.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Inclusion–Exclusion at a Glance`,
//     content: `
// The page built the principle from two sets to the general n-set formula, derived its complementary form, and applied that form to derangements and several other standard problems. The table below collects the formula variants alongside the situations each one solves.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },
// };

// URL: /combinatorics/inclusion-exclusion


// formulas-optimized: v1 | 2026-06-11 | 5 callouts (obj1, obj2, obj3 compact-form, obj4 canonical, obj6)
// Concept introduction (section 1, "Two Sets") — template C, failure first.
// Running instance: the section's 30 students, 18 French, 15 Spanish, 7 both;
// adding the lists gives 33, more than the class. Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box, formulas link, example box,
// pitfall aside, three passages, the languages demo frame, its line and the
// punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciListTable = ciTableOpen(['count', 'value', 'what it counts']) +
  ciRow(['French list', '18', 'everyone taking French']) +
  ciRow(['Spanish list', '15', 'everyone taking Spanish'], { shade: true }) +
  ciRow(['18 + 15', '33', 'more than the 30 students in the class'], { color: '#a4243b', cols: [1, 2] }) +
  ciRow(['on both lists', '7', 'counted once in 18 and again in 15'], { shade: true }) +
  ciRow(['33 − 7', '26', 'each student taking a language, once'], { last: true, color: '#2563EB', cols: [1, 2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Two Sets`,
    content: `
For two sets $A$ and $B$, the size of the union is

@academic[formula_callout:Inclusion-Exclusion Principle (Two Sets)
$$|A \\cup B| = |A| + |B| - |A \\cap B|.$$
/combinatorics/formulas#inclusion-exclusion_principle_two_sets]@

@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

The [set symbols](!/math-symbols/set-theory) in the formula read naturally: $\\cup$ is union, $\\cap$ is intersection, and $|A|$ is the number of elements in $A$.

Every element of $A \\cup B$ should be counted once on the left side. On the right, an element belonging to only $A$ is counted once (by $|A|$), an element belonging to only $B$ is counted once (by $|B|$), and an element in both is counted twice — once by $|A|$ and once by $|B|$. Subtracting $|A \\cap B|$ removes that extra count, restoring the correct total.

@academic[example:Example

In a group of 30 students, 18 take French and 15 take Spanish, with 7 taking both. The number taking at least one of the two languages is

$$18 + 15 - 7 = 26.$$

The remaining 4 students take neither.]@

@academic[pitfall,aside:true,width:35%:Subtracting the overlap twice
Writing $18 + 15 - 7 - 7 = 19$ drops the 7 students who take both languages altogether: 19 is the number taking exactly one ($11 + 8$). The 7 are counted twice in $18 + 15$, so subtracting them once gives $26$.
[Read more](!#pitfall-subtracting-the-overlap-twice)]@

Each number in the calculation describes a different group of students. The 18 and the 15 are full class lists, and the 7 students who take both languages appear on each of them. The 26 is the number of different names across the two lists, which is what taking at least one of the two languages means. The 4 students who take neither language appear on no list at all.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Three Sets`,
    content: `
For three sets, the same logic extends with one more correction:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

An element belonging to exactly one of the three sets is counted once on the right. An element in exactly two is counted twice by the singles and subtracted once by its single pairwise intersection — net count $1$. An element in all three is counted three times by the singles, subtracted three times by the pairwise intersections, and added back once by the triple intersection — net count $3 - 3 + 1 = 1$. Every element ends up counted exactly once.

@academic[example:Example

Among the integers from 1 to 100, the number divisible by 2, 3, or 5 is computed by applying the three-set formula to the divisibility sets. With $|A| = 50$ (multiples of 2), $|B| = 33$ (multiples of 3), $|C| = 20$ (multiples of 5), and the pairwise and triple intersections counting multiples of $6$, $10$, $15$, and $30$:

$$50 + 33 + 20 - 16 - 10 - 6 + 3 = 74.$$]@

@academic[pitfall,aside:true,width:35%:Forgetting the triple intersection
Stopping after the pairs gives $50 + 33 + 20 - 16 - 10 - 6 = 71$: the multiples of 30 are added three times and subtracted three times, so they are not counted at all. Adding $|A \\cap B \\cap C| = 3$ back gives $74$.
[Read more](!#pitfall-forgetting-the-triple-intersection)]@

Each term in the example is a count of multiples. Among the integers from 1 to 100 there are $16$ multiples of 6, $10$ multiples of 10 and $6$ multiples of 15, one count for each pair of primes, and $3$ multiples of 30, the numbers 30, 60 and 90 that are divisible by all three primes. The seven terms of the formula use each of these counts once, with a sign set by how many of the sets meet in that term.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `The General Formula`,
    content: `
For $n$ sets $A_1, A_2, \\ldots, A_n$:

@academic[formula_callout:The General Formula
$$\\left| \\bigcup_{i=1}^{n} A_i \\right| = \\sum_{i} |A_i| - \\sum_{i<j} |A_i \\cap A_j| + \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| - \\cdots + (-1)^{n+1} |A_1 \\cap A_2 \\cap \\cdots \\cap A_n|.$$]@

In compact form,`,
  contentAfterRule3: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

@academic[pitfall,aside:true,width:35%:Giving the last term a plus sign
With $n = 4$, an element in all four sets is counted $4 - 6 + 4 + 1 = 3$ times when the four-fold term is added. Its sign is $(-1)^{4+1} = -1$, and $4 - 6 + 4 - 1 = 1$.
[Read more](!#pitfall-giving-the-last-term-a-plus-sign)]@

The sign of each level depends only on how many sets meet in its intersections. Single sets enter with a plus, pairs with a minus, triples with a plus, and the pattern continues up to the one term that intersects all $n$ sets. In the compact form this is the factor $(-1)^{k+1}$, which is $+1$ when $k$ is odd and $-1$ when $k$ is even; the expanded form writes the same factor as $(-1)^{n+1}$ on its last term.

## Structure of the Formula

The number of terms at level $k$ — meaning the number of $k$-fold intersections being summed — is the [binomial coefficient](!/combinatorics/binomial-coefficient#notation) $\\binom{n}{k}$, one term for each $k$-subset of the $n$ sets. The total number of terms across all levels is

@academic[formula_callout:The General Formula
$$\\sum_{k=1}^{n} \\binom{n}{k} = 2^n - 1,$$]@

which is the number of non-empty subsets of the $n$ sets. Every non-empty subset contributes exactly one term to the formula.

## Why the Alternating Signs Work

An element belonging to exactly $m$ of the $n$ sets is counted

@academic[formula_callout:The General Formula
$$\\binom{m}{1} - \\binom{m}{2} + \\binom{m}{3} - \\cdots + (-1)^{m+1} \\binom{m}{m}$$]@

times by the right-hand side. By the [binomial theorem](!/combinatorics/binomial-theorem) with $a = 1$ and $b = -1$,

@academic[formula_callout:The General Formula
$$\\sum_{k=0}^{m} (-1)^k \\binom{m}{k} = 0,$$]@

so $\\binom{m}{0} = 1$ minus the alternating sum from $k=1$ to $m$ gives $1$. Every element in the union is counted exactly once, as required.`,
    afterProof: `
With many sets the full formula is long: ten sets already give $2^{10} - 1 = 1023$ terms. In practice the sum is often cut off after the first few levels, keeping only the singles, or the singles and the pairs, and dropping the rest. For the integers from 1 to 100 and the primes 2, 3 and 5, the singles alone give $50 + 33 + 20 = 103$, the singles and the pairs give $103 - 32 = 71$, and only the full sum gives the true count $74$.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `The Complementary Form`,
    content: `
Often the question is not how many elements belong to some of the $A_i$, but how many belong to none of them. If $U$ is a universal set containing all candidate elements, the elements outside every $A_i$ form the intersection of the complements:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

Expanding the right side using the general formula gives a direct expression for the count of elements satisfying none of the conditions defined by $A_1, \\ldots, A_n$:

@academic[formula_callout:The Complementary Form
$$|U| - \\sum_{i} |A_i| + \\sum_{i<j} |A_i \\cap A_j| - \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| + \\cdots + (-1)^n |A_1 \\cap \\cdots \\cap A_n|.$$]@

This is the natural form for problems phrased as "how many elements avoid all of the following conditions" — derangements, surjective functions, arrangements with forbidden positions, and divisibility problems requiring relative primality to several primes.

@academic[pitfall,aside:true,width:35%:Subtracting the sets one by one
Taking $30 - 18 - 15 = -3$ for the students who take neither language removes the 7 who take both twice. Adding the overlap back gives $30 - 18 - 15 + 7 = 4$.
[Read more](!#pitfall-subtracting-the-sets-one-by-one)]@

The language example from the two-set section is the smallest case. The universal set $U$ is the class of 30 students, $A_1$ is the set of students taking French and $A_2$ the set taking Spanish. The students who avoid both conditions lie outside $A_1 \\cup A_2$, and with $n = 2$ the complementary form has four terms: $|U|$, $|A_1|$, $|A_2|$ and $|A_1 \\cap A_2|$.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Application: Counting Derangements`,
    content: `
A [derangement](!/combinatorics/permutations#derangement) of $\\{1, 2, \\ldots, n\\}$ is a permutation in which no element appears in its original position. The derangement formula is derived by applying the complementary form of inclusion–exclusion to the set of all permutations.

## Setup

For each $i$, let $A_i$ denote the set of permutations of $\\{1, \\ldots, n\\}$ in which position $i$ is fixed (the element $i$ remains in its original position). The derangements are the permutations belonging to none of $A_1, A_2, \\ldots, A_n$.

## Intersection Sizes

The size of any $k$-fold intersection $A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}$ equals $(n-k)!$ — fixing $k$ specific positions leaves the remaining $n-k$ positions to be permuted freely. The size depends only on $k$, not on which $k$ positions are chosen.

## Derivation

The total number of permutations is $n!$. Applying the complementary form of inclusion–exclusion:

@academic[formula_callout:Application: Counting Derangements
$$!n = n! - \\binom{n}{1}(n-1)! + \\binom{n}{2}(n-2)! - \\cdots + (-1)^n \\binom{n}{n} \\cdot 0!.$$]@

Simplifying each term using $\\binom{n}{k}(n-k)! = \\frac{n!}{k!}$ gives the explicit derangement formula:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

The permutations page states this formula and applies it. The derivation above is what justifies it.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Worked Examples`,
    content: `
Three standard problem types beyond derangements.

## Divisibility

How many integers from 1 to 100 are divisible by none of 2, 3, or 5?

Let $A_i$ be the set of integers divisible by the $i$-th prime in the list. From the three-set example above, $|A \\cup B \\cup C| = 74$. The complementary count is

@academic[formula_callout:Worked Examples
$$100 - 74 = 26.$$]@

These are the integers from 1 to 100 that share no prime factor with 30.

## Surjective Functions

How many functions from a set of size $n$ to a set of size $k$ are surjective (every element of the codomain has at least one preimage)?


For each element $i$ of the codomain, let $A_i$ be the set of functions that miss $i$ — that is, no element of the domain maps to $i$. A surjective function avoids every $A_i$. The size of any $j$-fold intersection $A_{i_1} \\cap \\cdots \\cap A_{i_j}$ is $(k-j)^n$, since the domain elements may map freely to the remaining $k-j$ codomain elements. The total count of functions is $k^n$. By inclusion–exclusion:`,
  contentAfterRule5: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

@academic[pitfall,aside:true,width:35%:Swapping n and k in the total
Writing the number of functions as $4^3 = 64$ for $n = 4$, $k = 3$ counts maps from the 3-set into the 4-set. Each of the 4 domain elements has 3 possible images, so there are $3^4 = 81$ functions, and the sum starts from $81$.
[Read more](!#pitfall-swapping-n-and-k-in-the-total)]@

For a concrete case, take a domain of $n = 4$ elements and a codomain of $k = 3$ elements. The sum then has four terms, for $j = 0, 1, 2, 3$, and gives $81 - 48 + 3 - 0 = 36$. These $36$ surjections are the functions that use every one of the three codomain elements at least once. The term for $j = 3$ is $0$, because no function can miss the whole codomain.

## Arrangements With Forbidden Positions

In how many ways can $n$ items be arranged so that none of $m$ specified items occupies its own forbidden position? Define $A_i$ ($i = 1, \\ldots, m$) as the set of arrangements where item $i$ does occupy its forbidden position. The complementary count, computed via inclusion–exclusion on the $A_i$, gives the answer. The derangement formula is the special case where each of the $n$ items has exactly one forbidden position and the forbidden positions are all distinct.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when inclusion–exclusion is applied. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    between: ``,
    after: `Four of the five slips break the pattern of the formula: the overlap is subtracted once, the triple intersection is added back, the signs alternate all the way to the last term, and the union is found before it is subtracted from the total. The fifth swaps base and exponent in the total $k^n$, which has one factor for each of the $n$ domain elements. Adding up the regions, tracing one element through every term, or building the count as a product of choices catches each slip.`,
    link: '',
  },

  obj7: {
    title: `Related Concepts`,
    content: `
• [Set Theory](!/set-theory) — unions, intersections, complements, and the cardinality identities are the formal structure inclusion–exclusion operates on.

• [Probability](!/probability) — the probabilistic version of inclusion–exclusion is the standard tool for computing the probability of a union of non-disjoint events.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Inclusion–Exclusion at a Glance`,
    content: `This summary sets out the five forms of inclusion-exclusion from the page, one card each. Every card names the form, states its formula, says when to use it and links to the section that explains it, with a worked example underneath.

The two-set and three-set forms correct the double counting of overlapping groups, the second adding back the triple overlap. The general form handles any number of sets with alternating signs and has one term for each non-empty group of the sets. The complementary form counts what lies outside every set, and the last card applies it to derangements, the orders in which no item keeps its place, whose share of all orders comes close to one in e.`,
    formulaSheetAfter: `Every form rests on one check: an element that lies in several sets must end up counted exactly once. When a problem asks for none, for avoiding every condition or for no item in its place, start from the complementary form; when it asks for at least one, the union form answers directly.`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },
  faq: {
    title: `Inclusion-Exclusion FAQ`,
  },
};


const introContent = {
  id: 'intro',
  title: `The Overlap Problem`,
  content: `
The [addition rule](!/combinatorics/counting-principles#addition) computes the size of a union by adding the sizes of its pieces — but only when those pieces are mutually exclusive. The moment two sets share elements, simply adding their sizes counts the shared elements twice.

The inclusion–exclusion principle is the systematic correction. Add the sizes of individual sets, subtract the sizes of pairwise intersections to remove the double-counting, add back the sizes of triple intersections to compensate for the over-correction, and continue with alternating signs until all intersections are accounted for.

This page builds the principle from the two-set case to the general formula, then turns to its complementary form — counting elements that belong to none of the listed sets. That complementary form produces the derangement count and other "none" results.
`,
};

// FAQ pass 2026-10-31: cut "Why do the signs alternate in the general
// formula?" (restates the h2 "Why the Alternating Signs Work") and "How are
// derangements counted using inclusion-exclusion?" (restates the h2
// "Application: Counting Derangements"); kept the other two, renumbered. Added
// stopping early (only in the cut-off fact box), the 2^n - 1 term count (under
// "Structure of the Formula") and the onto-function count (the surjection
// example and its fact box).
const faqQuestions = {
  obj1: {
    question: "Why do you subtract the overlap when counting two sets?",
    answer: "Because adding the two totals counts everything in both sets twice, once from each. Subtracting the overlap once removes the duplicate and leaves each item counted exactly once. When the sets share nothing there is no overlap to remove and the two totals simply add.",
    sectionId: "1"
  },
  obj2: {
    question: "When should you use the complementary form instead?",
    answer: "When the question asks how many items satisfy none of the conditions. Counting the total and subtracting everything that satisfies at least one is usually shorter than counting the exceptions directly. Problems phrased with none, no, or not any are the signal that this version fits better.",
    sectionId: "4"
  },
  obj3: {
    question: "What happens if you stop inclusion-exclusion early?",
    answer: "You get a bound instead of the answer. Stopping after an odd level, such as the singles, can only overcount the union, and stopping after an even level, such as the pairs, can only undercount it. For the integers from 1 to 100 divisible by 2, 3 or 5, the singles give $103$, the singles and pairs give $71$, and only the full sum gives $74$. The error comes only from elements lying in more sets than the last level kept.",
    sectionId: "3"
  },
  obj4: {
    question: "How many terms does the inclusion-exclusion formula have?",
    answer: "$2^n - 1$ for $n$ sets, one for each non-empty subset of the sets. Level $k$ has $\\binom{n}{k}$ terms, one per $k$-fold intersection, so three sets give $3 + 3 + 1 = 7$ terms and ten sets already give $1023$. The complementary form adds one more term, $|U|$, for $2^n$ in all.",
    sectionId: "3"
  },
  obj5: {
    question: "How many onto functions are there from a 4-element set to a 3-element set?",
    answer: "$36$. Of the $3^4 = 81$ functions, inclusion-exclusion removes those that miss some element of the codomain: $81 - \\binom{3}{1} 2^4 + \\binom{3}{2} 1^4 - \\binom{3}{3} 0^4 = 81 - 48 + 3 - 0 = 36$. The general count is $\\sum_{j=0}^{k} (-1)^j \\binom{k}{j} (k-j)^n$. With $n = k$ it gives $k!$, the bijections, and with $n < k$ it gives $0$.",
    sectionId: "6"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Inclusion-Exclusion Principle",
    "description": "Inclusion-exclusion principle for counting unions of overlapping sets. Two-set, three-set, and general n-set formulas with derangement and surjection examples.",
    "url": "https://www.learnmathclass.com/combinatorics/inclusion-exclusion",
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
      "name": "Inclusion-Exclusion Principle"
    },
    "teaches": [
      "Inclusion-exclusion formula for two and three sets",
      "General n-set inclusion-exclusion formula with alternating signs",
      "Why the alternating-sign sum counts each element exactly once",
      "Complementary form for counting elements satisfying no condition",
      "Derangement formula derivation via inclusion-exclusion",
      "Counting surjective functions and arrangements with forbidden positions"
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
        "name": "Combinatorics",
        "item": "https://www.learnmathclass.com/combinatorics"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Inclusion-Exclusion Principle",
        "item": "https://www.learnmathclass.com/combinatorics/inclusion-exclusion"
      }
    ]
  },

}


  const fpPositions = {
    kind: 'derangements',
    svgTitle: 'The six permutations of 1, 2, 3 and how many of the sets A1, A2, A3 each one is in',
    items: ['1', '2', '3'],
    placeName: 'position', rowName: 'perm.', countName: 'in how many Aᵢ', ownNote: 'element i in position i: the permutation is in Aᵢ',
    caption: 'In none of A₁, A₂, A₃: 6 − 3·2! + 3·1! − 0! = 2',
  };

  const vcLanguages = {
    kind: 'twoSets', idPrefix: 'v2c-ie',
    svgTitle: '30 students: 18 take French, 15 take Spanish, 7 take both',
    a: { name: 'French', letter: 'F', size: 18 }, b: { name: 'Spanish', letter: 'S', size: 15 },
    both: 7, total: 30, unit: 'students', neitherNote: 'take neither',
  };

  const conceptIntroFigures = {
    listTable: ciListTable,
  };

  const demoUnits = {
    centreEmptied: demoUnitFrame({
      svg: inclusionExclusionDiagrams['centre-emptied'],
      caption: 'After the three subtractions',
      text: 'Each region shows how many times its elements have been counted so far (large number) and how many elements it holds (small number). The three singles counted the centre three times; the three pairwise subtractions each took it back once, so the centre now reads 0 while every other region reads 1. Adding |A &#8745; B &#8745; C| back is the last correction. Step through all seven terms on the',
      href: '/set-theory/visual-tools/inclusion-exclusion',
      linkText: 'inclusion-exclusion explorer',
    }),
    complementUnion: demoUnitFrame({
      svg: twoSetsVennDiagrams.complementUnion,
      caption: 'Outside every set',
      text: 'The shaded region is everything in U that lies in neither A nor B: the universe with the union removed, which is also the overlap of the two complements. Its size is |U| &#8722; |A &#8746; B|, so counting the elements that avoid every condition comes down to one union count. Compare it with the other two-set regions on the',
      href: '/set-theory/visual-tools/two-sets-basic-venn',
      linkText: 'two-set Venn diagram tool',
    }),
    derangeSets: demoUnitFrame({
      svg: renderFixedPoints(fpPositions),
      caption: 'Permutations of 1, 2, 3 and the sets Aᵢ',
      text: 'A permutation is in A&#7522; when element i stays in position i, so the last column is how many of the sets it belongs to. The identity is in all three, three permutations are in exactly one, and two are in none. Adding the column gives 6 = 3&#183;2!, the sum of the |A&#7522;|, and the complementary form removes everything that is in at least one set, leaving the 2 derangements.',
    }),
    languages: demoUnitFrame({
      svg: renderVennCount(vcLanguages),
      caption: 'The overlap, counted twice',
      text: 'The example from the text, region by region: 11 students take only French, 8 only Spanish, 7 both, and 4 neither. The 18 French students include the 7, and so do the 15 Spanish students, so 18 + 15 = 33 counts those 7 twice. Subtracting |F &#8745; S| once gives 26, the same as adding the three inner regions directly.',
    }),
  };

  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'subtracting-the-overlap-twice', name: `Subtracting the overlap twice`, errorAt: 0,
        what: `The overlap is removed from each of the two sets before they are added, as if both $|A|$ and $|B|$ had to be cleaned of it. The elements in both sets then drop out of the count completely.`,
        wrong: [`With 18 students taking French, 15 taking Spanish and 7 taking both, the number taking at least one language is given as $18 + 15 - 7 - 7 = 19$.`],
        right: [`$18 + 15$ counts the 7 twice, once on each list, so one subtraction leaves them counted once: $18 + 15 - 7 = 26$. By regions: $11$ take only French, $8$ only Spanish and $7$ both, and $11 + 8 + 7 = 26$.`],
        why: `The count for "only $A$", $|A| - |A \\cap B|$, is mixed up with the count for the union. Subtracting the overlap from each set gives the elements in exactly one set, which answers a different question.`,
        check: `Add up the regions. Every element of the union is in exactly one of "only $A$", "only $B$" and "both", so the three region counts must add up to the answer; here they give $26$, not $19$.` },
      { id: 'forgetting-the-triple-intersection', name: `Forgetting the triple intersection`, errorAt: 0,
        what: `For three sets, the singles and the pairs are written down and the count stops there. The elements in all three sets are then added three times and subtracted three times, so they are lost.`,
        wrong: [`The integers from 1 to 100 divisible by 2, 3 or 5 are counted as $50 + 33 + 20 - 16 - 10 - 6 = 71$.`],
        right: [`Add back the $3$ multiples of 30: $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$.`],
        why: `The two-set formula ends with a subtraction, and subtracting the overlaps feels like the complete correction. The over-correction at the centre stays hidden until one element is traced through every term.`,
        check: `Trace an element that is in all three sets, such as $30$. It is counted by $|A|$, $|B|$ and $|C|$ and removed by all three pairwise terms, so without the triple term it is counted $3 - 3 = 0$ times.` },
      { id: 'giving-the-last-term-a-plus-sign', name: `Giving the last term a plus sign`, errorAt: 0,
        what: `For four or more sets, the term that intersects all $n$ sets is added, as in the three-set formula. Its sign is $(-1)^{n+1}$, which is a minus whenever $n$ is even.`,
        wrong: [`For four sets, an element in all four is counted $\\binom{4}{1} - \\binom{4}{2} + \\binom{4}{3} + \\binom{4}{4} = 4 - 6 + 4 + 1 = 3$ times.`],
        right: [`The four-fold term has the sign $(-1)^{4+1} = -1$, so the element is counted $4 - 6 + 4 - 1 = 1$ time, as required.`],
        why: `The three-set formula is the one most often memorized, and it ends with a plus. The habit carries over to larger $n$.`,
        check: `Apply the formula to $n$ copies of the same one-element set. Their union has $1$ element, so the signed sum must come out as $1$; with a wrong last sign it does not.` },
      { id: 'subtracting-the-sets-one-by-one', name: `Subtracting the sets one by one`, errorAt: 0,
        what: `To count the elements in none of the sets, each set is subtracted from the universal set separately. Elements that belong to more than one set are then removed more than once.`,
        wrong: [`The students taking neither French nor Spanish are counted as $30 - 18 - 15 = -3$.`],
        right: [`Subtract the union, not the separate sets: $30 - (18 + 15 - 7) = 30 - 18 - 15 + 7 = 4$.`],
        why: `"not French and not Spanish" sounds like two separate removals, and the overlap is easy to forget once the question is about the outside of the sets.`,
        check: `The answer can be at most the size of the smallest complement, here $30 - 18 = 12$, and it can never be negative. With other numbers the wrong answer may land inside these limits, so the reliable habit is to compute the union first and then subtract it from $|U|$.` },
      { id: 'swapping-n-and-k-in-the-total', name: `Swapping n and k in the total`, errorAt: 1,
        what: `In the surjection count, the number of all functions from an $n$-set to a $k$-set is written as $n^k$ instead of $k^n$, and the whole sum is built on the wrong total.`,
        wrong: [`For $n = 4$ and $k = 3$,`, `The number of functions is given as $4^3 = 64$. That is the number of functions from a 3-element set into a 4-element set.`],
        right: [`For $n = 4$ and $k = 3$,`, `Each of the $4$ domain elements picks one of $3$ images independently, so there are $3 \\cdot 3 \\cdot 3 \\cdot 3 = 3^4 = 81$ functions. The sum is $81 - 3 \\cdot 2^4 + 3 \\cdot 1^4 - 0^4 = 81 - 48 + 3 - 0 = 36$.`],
        why: `Both expressions are one size raised to the other, and $k^n$ is remembered as a pattern without the choices behind it.`,
        check: `Build the count as a product of choices, one factor for each domain element; the number of factors is the exponent. For a single domain element mapped into 3 elements there are $3 = 3^1$ functions, not $1^3 = 1$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table capstoneTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Two sets', formula: '$|A \\cup B| = |A| + |B| - |A \\cap B|$', example: '18 French plus 15 Spanish minus 7 taking both: $18 + 15 - 7 = 26$',
        text: 'For two overlapping groups: the double count is corrected once, as [two sets](!#1) shows.' },
      { name: 'Three sets', formula: '$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$', example: 'multiples of $2$, $3$ or $5$ in $1$ to $100$: $74$',
        text: 'Singles minus pairs plus the triple: with three overlapping conditions, one over-correction is added back ([three sets](!#2)).' },
      { name: 'n sets, union form', formula: '$\\displaystyle \\left| \\bigcup_{i=1}^{n} A_i \\right|$ $\\displaystyle = \\sum_{k=1}^{n} (-1)^{k+1}$ $\\displaystyle \\sum_{1 \\le i_1 < \\cdots < i_k \\le n} |A_{i_1} \\cap \\cdots \\cap A_{i_k}|$', example: 'any union problem with explicit intersection sizes',
        text: 'The general count of a union of $n$ overlapping sets, with $2^n - 1$ terms in total, from [the general formula](!#3).' },
      { name: 'n sets, complementary form', formula: '$\\displaystyle |U| - \\sum_{i} |A_i| + \\sum_{i<j} |A_i \\cap A_j| - \\sum_{i<j<k} |A_i \\cap A_j \\cap A_k| + \\cdots + (-1)^n |A_1 \\cap \\cdots \\cap A_n|$', example: 'integers in $1$ to $100$ coprime to $30$: $26$',
        text: 'Counts the elements that satisfy none of the conditions, for problems that ask to avoid all forbidden cases ([the complementary form](!#4)).' },
      { name: 'Derangement specialization', formula: '$\\displaystyle !n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!} \\approx \\frac{n!}{e}$', example: 'shuffled hats: the chance that no one gets their own hat tends to $1/e$',
        text: 'No item lands in its own original position; [counting derangements](!#5) derives it from the complementary form.' },
    ],
  };

  // ProofSteps 2026-11-08: "Why the alternating signs work" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: 'Every element in the union is counted exactly once' },
    steps: [
      { math: '$\\binom{m}{1} - \\binom{m}{2} + \\binom{m}{3} - \\cdots + (-1)^{m+1} \\binom{m}{m}$', tag: 'count', why: 'The number of times the right-hand side counts an element belonging to exactly $m$ of the $n$ sets' },
      { math: '$\\sum_{k=0}^{m} (-1)^k \\binom{m}{k} = 0$', tag: 'key step', key: true, why: 'The binomial theorem with $a = 1$ and $b = -1$' },
      { math: '$\\binom{m}{0} = 1$', tag: 'rearrange', why: 'Split off the $k = 0$ term: $\\binom{m}{0} = 1$ minus the alternating sum from $k = 1$ to $m$ gives $1$' },
    ],
    conclusion: { text: 'Every element in the union is counted exactly once' },
  };

  // ProofSteps 2026-11-08: "Deriving the derangement formula" (stepper), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Derive', text: '$!n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$' },
    steps: [
      { action: 'Name the sets to avoid', math: '$A_1, A_2, \\ldots, A_n$', why: 'For each $i$, $A_i$ is the set of permutations in which position $i$ is fixed. The derangements are the permutations belonging to none of $A_1, A_2, \\ldots, A_n$.' },
      { action: 'Count each intersection', math: '$\\displaystyle |A_{i_1} \\cap A_{i_2} \\cap \\cdots \\cap A_{i_k}| = (n-k)!$', why: 'Fixing $k$ specific positions leaves the remaining $n-k$ positions to be permuted freely. The size depends only on $k$, not on which $k$ positions are chosen.' },
      { action: 'Apply the complementary form', math: '$\\displaystyle !n = n! - \\binom{n}{1}(n-1)! + \\binom{n}{2}(n-2)! - \\cdots + (-1)^n \\binom{n}{n} \\cdot 0!$', why: 'The total number of permutations is $n!$.' },
      { action: 'Simplify each term', math: '$\\displaystyle \\binom{n}{k}(n-k)! = \\frac{n!}{k!}$' },
      { action: 'Collect the sum', math: '$\\displaystyle !n = n! \\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$', why: 'The explicit derangement formula.' },
    ],
  };

   return {
      props:{
        pageTheorems,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
         sectionsContent,
         introContent,
         obj6Table,
         capstoneTable,
         faqQuestions,
         schemas,
         demoUnits,
         conceptIntroFigures,
          seoData: {
        title: "Inclusion-Exclusion Formula & Examples | Learn Math Class",
        description: "Inclusion-exclusion principle for counting unions of overlapping sets. Two-set, three-set, and general n-set formulas with derangement and surjection examples.",
        keywords: keyWords.join(", "),
        url: "/combinatorics/inclusion-exclusion",
         name: "Inclusion-Exclusion Principle"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { MatrixSteps, VennRegions }

export default function InclusionExclusionPage({ pageTheorems,  proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj6Table, capstoneTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `In a class of 30, 18 take French and 15 take Spanish. How many take at least one language? Adding the two lists seems the obvious way.`,
        content: [
          `Two class lists, two numbers: put them together and count.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Adding gives 33 — more students than the class has.`,
        content: [
          ciTable('listTable'),
          `The $7$ students on both lists were counted twice. Taking them off once gives $26$, and the other $4$ students take neither language.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Adding the sizes counts every element of the overlap twice; one subtraction puts it right.`,
        content: [
          `Every element of $A \\cup B$ should be counted once on the left side. On the right, an element belonging to only $A$ is counted once (by $|A|$), an element belonging to only $B$ is counted once (by $|B|$), and an element in both is counted twice — once by $|A|$ and once by $|B|$. Subtracting $|A \\cap B|$ removes that extra count, restoring the correct total.`,
          `Each number in the calculation describes a different group of students. The 18 and the 15 are full class lists, and the 7 students who take both languages appear on each of them. The 26 is the number of different names across the two lists, which is what taking at least one of the two languages means. The 4 students who take neither language appear on no list at all.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [inclusion-exclusion principle](!/combinatorics/definitions#inclusion_exclusion_principle) counts a union by adding the sizes of the sets and correcting for the overlaps; for two sets, $|A \\cup B| = |A| + |B| - |A \\cap B|$.`,
        formula: [
          `For two sets $A$ and $B$, the size of the union is`,
          <Theorem key={'thm-ie-two-sets'} id="ie-two-sets" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@`,
          `The [set symbols](!/math-symbols/set-theory) in the formula read naturally: $\\cup$ is union, $\\cap$ is intersection, and $|A|$ is the number of elements in $A$.`,
        ],
        footer: `So the number of students taking at least one language is $18 + 15 - 7 = 26$.`,
      },
      {
        id: 'kind',
        lead: `It is a counting rule: include every set, exclude what was counted too often.`,
        content: [
          `@academic[example:Example

In a group of 30 students, 18 take French and 15 take Spanish, with 7 taking both. The number taking at least one of the two languages is

$$18 + 15 - 7 = 26.$$

The remaining 4 students take neither.]@`,
          <div key={'unit-languages'} dangerouslySetInnerHTML={{ __html: demoUnits.languages }} />,
          `The 4 outside both circles are 30 - 26: the complementary count, taken up again in the complementary form below.`,
          `@academic[punchline:Adding the sizes counts the overlap twice; subtracting it once leaves every element counted exactly once.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Subtract the overlap once, not twice — and with three or more sets, the corrections keep alternating.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Subtracting the overlap twice
Writing $18 + 15 - 7 - 7 = 19$ drops the 7 students who take both languages altogether: 19 is the number taking exactly one ($11 + 8$). The 7 are counted twice in $18 + 15$, so subtracting them once gives $26$.
[Read more](!#pitfall-subtracting-the-overlap-twice)]@`,
          `With three sets, subtracting the pairwise overlaps takes the triple overlap away too often, so it has to be added back, as [three sets](!/combinatorics/inclusion-exclusion#2) shows.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers three sets, the general formula, the complementary form, counting derangements, and worked examples.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use inclusion-exclusion for two sets](!/combinatorics/methods/inclusion-exclusion-two-sets) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-ie-three-sets'} id="ie-three-sets" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2,
          <div key={'unit-centreEmptied'} dangerouslySetInnerHTML={{ __html: demoUnits.centreEmptied }} />,
          `Add the triple intersection back and every region reads exactly 1: each element of the union is counted once.`,
          <DiagramFrame
            key={'set-diagram-three-set-count'}
            id="inclusion-exclusion-three-sets-term-by-term"
            title="Three sets, one term at a time"
            source="/combinatorics/inclusion-exclusion"
            before={'The same example, the integers from 1 to 100 with $A$, $B$, $C$ = multiples of $2$, $3$, $5$, one term at a time. Each region shows how many integers it holds and how many times they have been counted so far.'}
          >
            <SetDiagram data={threeSetCountDiagram} variant="count" theme={setDiagramTheme} options={{ startAt: 'start' }} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use inclusion-exclusion for three sets](!/combinatorics/methods/inclusion-exclusion-three-sets) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-ie-general'} id="ie-general" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <DiagramFrame
            key={'proof-steps-inclusion-exclusion-signs-proof'}
            id="inclusion-exclusion-signs-proof"
            title="Why the alternating signs work"
            source="/combinatorics/inclusion-exclusion"
            related={false}
            before={"The counting argument above as a chain: how often the formula counts one element, and why that number is always $1$."}
            after={"The binomial theorem with $a = 1$ and $b = -1$ is the key step: it turns the alternating count of a single element into exactly $1$."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-ie-complementary'} id="ie-complementary" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule4,
          <div key={'unit-complementUnion'} dangerouslySetInnerHTML={{ __html: demoUnits.complementUnion }} />,
          `With more sets the picture is the same: the region outside all the circles, found by subtracting the union from U.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-derangement-formula'} id="derangement-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-derangement-formula-steps'}
            id="derangement-formula-steps"
            title="Deriving the derangement formula"
            source="/combinatorics/inclusion-exclusion"
            related={false}
            before={"The derivation above in five steps, one at a time; use Next and Back to move through it."}
            after={"The intersection count in the second step does the work: multiplied by $\\binom{n}{k}$, it simplifies to $\\frac{n!}{k!}$ in every term."}
          >
            <ProofSteps data={proofStepsData2} variant="stepper" />
          </DiagramFrame>,
          <div key={'unit-derangeSets'} dangerouslySetInnerHTML={{ __html: demoUnits.derangeSets }} />,
          `Each k-fold intersection has (3 − k)! permutations, which is why the terms are 3!, 3·2!, 3·1! and 0!.`,
          `@academic[punchline:When every k-fold intersection has the same size, inclusion–exclusion shrinks to a single sum over k.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-surjections-count'} id="surjections-count" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule5,
          <DiagramFrame
            key={'feature-matrix-inclusion-exclusion-worked-examples-matrix'}
            id="inclusion-exclusion-worked-examples-matrix"
            title="Worked Examples"
            source="/combinatorics/inclusion-exclusion"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="inclusion-exclusion-pitfalls"
            title="Common pitfalls with inclusion–exclusion"
            source="/combinatorics/inclusion-exclusion"
            after={sectionsContent.obj9.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'formula-summary'}
            id="combinatorics-inclusion-exclusion-formula-summary"
            title="Inclusion-exclusion formulas"
            source="/combinatorics/inclusion-exclusion"
            related={{ href: '/combinatorics/formulas', label: 'All combinatorics formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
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
        title:sectionsContent.faq.title,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Inclusion-Exclusion</h1>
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