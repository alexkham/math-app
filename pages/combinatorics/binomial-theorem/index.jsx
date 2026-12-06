
// // tables-optimized: v4 | 2026-05-26 | 3 tables (obj3 aggregation, obj5 aggregation, obj7 summary capstone)
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords = [
//     'binomial theorem',
//     'binomial expansion',
//     'binomial theorem formula',
//     '(a+b)^n expansion',
//     'binomial coefficient',
//     'binomial series',
//     'general term binomial',
//     'multinomial theorem',
//     'binomial theorem proof',
//     'Pascal triangle',
//     'binomial identities',
//     'binomial expansion examples',
//     'middle term binomial',
//     'multinomial expansion'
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

//   // URL: /combinatorics/binomial-theorem

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj3 — aggregation: substitutions into (a+b)^n and the identities they produce
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Substitution</th>
//       <th style="${tableHeaders.aggregation}">Identity produced</th>
//       <th style="${tableHeaders.aggregation}">Combinatorial meaning</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1, b = 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=0</sub><sup>n</sup> C(n, k) = 2<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row sum = total number of subsets of an n-set</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1, b = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=0</sub><sup>n</sup> (−1)<sup>k</sup> C(n, k) = 0 for n ≥ 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even-sized subsets are as numerous as odd-sized ones</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1, b = x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1 + x)<sup>n</sup> = Σ<sub>k=0</sub><sup>n</sup> C(n, k) x<sup>k</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">generating function for row n of Pascal&apos;s triangle</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Differentiate, then x = 1</td>
//       <td style="padding: 12px 15px; color: #34495e;">Σ<sub>k=1</sub><sup>n</sup> k · C(n, k) = n · 2<sup>n−1</sup></td>
//       <td style="padding: 12px 15px; color: #34495e;">weighted row sum; combinatorial proofs by double counting also work</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: the five standard binomial-expansion problem types
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Problem type</th>
//       <th style="${tableHeaders.aggregation}">Setup</th>
//       <th style="${tableHeaders.aggregation}">Key step</th>
//       <th style="${tableHeaders.aggregation}">Answer</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Full expansion</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + 2)<sup>4</sup>; row 4 = 1, 4, 6, 4, 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute b = 2 into each term</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>4</sup> + 8x<sup>3</sup> + 24x<sup>2</sup> + 32x + 16</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Expansion with signs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2a − 3b)<sup>3</sup>; row 3 = 1, 3, 3, 1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">track the sign of (−3b)<sup>k</sup> in each term</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8a<sup>3</sup> − 36a<sup>2</sup>b + 54ab<sup>2</sup> − 27b<sup>3</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One specific coefficient</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coefficient of x<sup>5</sup> in (1 + x)<sup>8</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general term gives k = 5; compute C(8, 5)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">56</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Term independent of x</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + 1⁄x)<sup>10</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve 10 − 2k = 0 → k = 5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C(10, 5) = 252</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multinomial expansion</td>
//       <td style="padding: 12px 15px; color: #34495e;">(a + b + c)<sup>3</sup></td>
//       <td style="padding: 12px 15px; color: #34495e;">enumerate all (k₁, k₂, k₃) with k₁+k₂+k₃ = 3</td>
//       <td style="padding: 12px 15px; color: #34495e;">10 distinct monomials including 6abc</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj7 — summary capstone: theorem, structural facts, and generalizations in one card
//   const capstoneTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Concept</th>
//       <th style="${tableHeaders.summary}">Statement</th>
//       <th style="${tableHeaders.summary}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">The theorem</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>n</sup> = Σ<sub>k=0</sub><sup>n</sup> C(n, k) · a<sup>n−k</sup> · b<sup>k</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + y)<sup>3</sup> = x<sup>3</sup> + 3x<sup>2</sup>y + 3xy<sup>2</sup> + y<sup>3</sup></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Number of terms</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n + 1, one for each k from 0 to n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>5</sup> has 6 terms</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General term</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T<sub>k+1</sub> = C(n, k) · a<sup>n−k</sup> · b<sup>k</sup>; indexing starts at T<sub>1</sub> = a<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T<sub>3</sub> in (a + b)<sup>4</sup> is C(4, 2) a<sup>2</sup>b<sup>2</sup> = 6a<sup>2</sup>b<sup>2</sup></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficients = Pascal row</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the n+1 coefficients are row n of <a href="/combinatorics/binomial-coefficient" style="${linkStyle}">Pascal&apos;s triangle</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>4</sup>: 1, 4, 6, 4, 1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient symmetry</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C(n, k) = C(n, n − k) — each row reads the same forwards and backwards</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, 4, 6, 4, 1 is palindromic</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Middle term (n even)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one middle term T<sub>n/2 + 1</sub> with the largest coefficient C(n, n/2)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>6</sup>: T<sub>4</sub> = 20 a<sup>3</sup>b<sup>3</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Middle terms (n odd)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two middle terms T<sub>(n+1)/2</sub> and T<sub>(n+3)/2</sub> with equal coefficients</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>5</sup>: T<sub>3</sub> and T<sub>4</sub>, both coefficient 10</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multinomial generalization</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x₁ + … + x<sub>r</sub>)<sup>n</sup> = Σ C(n; k₁, …, k<sub>r</sub>) · x₁<sup>k₁</sup>…x<sub>r</sub><sup>k<sub>r</sub></sup> with k₁ + … + k<sub>r</sub> = n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b + c)<sup>3</sup>: 10 distinct monomials</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multinomial term count</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct monomials = C(n + r − 1, r − 1) — a weak-composition count</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a+b+c)<sup>3</sup>: C(5, 2) = 10</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Where it appears</td>
//       <td style="padding: 12px 15px; color: #34495e;">polynomial expansions, binomial distribution (substitute a = p, b = 1−p), Newton&apos;s generalized binomial series for non-integer n</td>
//       <td style="padding: 12px 15px; color: #34495e;">(p + (1−p))<sup>n</sup> = 1 sums all binomial probabilities</td>
//     </tr>
//   </tbody>
// </table>
// `

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Theorem`,
// //     content: `
// // For any non-negative integer $n$ and any values $a$ and $b$,

// // $$(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\, a^{n-k} b^k.$$

// // The expansion has exactly $n+1$ terms, indexed by $k$ from $0$ through $n$. The coefficients $\\binom{n}{0}, \\binom{n}{1}, \\ldots, \\binom{n}{n}$ are precisely the entries of row $n$ of Pascal's triangle — so the row of the triangle reads as the row of coefficients in the expansion.

// // ## Combinatorial Proof

// // Write $(a+b)^n$ as the product

// // $$\\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n \\text{ factors}}.$$

// // Expanding the product means forming every possible term by choosing either $a$ or $b$ from each factor and multiplying the selections. A term equal to $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and there are $\\binom{n}{k}$ ways to make that selection. Summing over all $k$ gives the theorem.

// // This is a [double counting](!/combinatorics/counting-principles#double) argument in its purest form: the product $(a+b)^n$, viewed both as an algebraic expression and as an enumeration of choice-sequences, has the same value either way.

// // ## Algebraic Proof

// // An induction on $n$ also works, using Pascal's rule to advance from row $n$ to row $n+1$. Both proofs are standard; the combinatorial one is the more direct explanation of why binomial coefficients appear.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj2: {
// //     title: `The General Term`,
// //     content: `
// // The term corresponding to a specific power of $b$ in the expansion appears often enough to deserve its own formula. The $(k+1)$-th term is

// // $$T_{k+1} = \\binom{n}{k} \\, a^{n-k} b^k.$$

// // ## Index Convention

// // The terms are numbered starting from $T_1 = \\binom{n}{0} a^n$ — the term with no $b$. Under this convention, the term containing $b^k$ is $T_{k+1}$, not $T_k$.

// // ## Uses

// // The general term is the tool for problems that ask about one specific term rather than the whole expansion. Three standard problem types use it directly:

// // • Finding the coefficient of a specific power of one variable
// // • Identifying the middle term of the expansion
// // • Finding the term independent of a variable (when one of $a$ or $b$ involves that variable in the numerator and the other in the denominator)

// // ## The Middle Term

// // When $n$ is even, the expansion has $n+1$ terms with a unique middle term

// // $$T_{n/2 + 1} = \\binom{n}{n/2} a^{n/2} b^{n/2}.$$

// // Its coefficient $\\binom{n}{n/2}$ is the maximum binomial coefficient in row $n$ — the entries grow from the edges toward the middle of each row of Pascal's triangle.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj3: {
// //     title: `Special Cases`,
// //     content: `
// // Specific substitutions for $a$ and $b$ convert the theorem into useful identities.

// // ## Setting $a = 1, b = 1$

// // $$(1+1)^n = 2^n = \\sum_{k=0}^{n} \\binom{n}{k}.$$

// // This is the algebraic counterpart of the row-sum identity from Pascal's triangle: the entries of row $n$ sum to $2^n$, which is also the number of subsets of an $n$-set.

// // ## Setting $a = 1, b = -1$

// // $$(1-1)^n = 0 = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} \\quad \\text{for } n \\ge 1.$$

// // The alternating row sum is zero, which means the number of even-sized subsets of an $n$-set equals the number of odd-sized subsets.

// // ## Setting $a = 1, b = x$

// // $$(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k.$$

// // This is the form most commonly encountered in algebra. The right side is the generating function for the binomial coefficients of row $n$ — a polynomial whose coefficients encode the entire row.

// // ## Derived Identities

// // Operations on the polynomial form produce further identities. Differentiating $(1+x)^n$ with respect to $x$ and substituting $x = 1$ gives

// // $$\\sum_{k=1}^{n} k \\binom{n}{k} = n \\cdot 2^{n-1}.$$

// // Multiplying by $x$ and differentiating again, or integrating and substituting, produces a family of related sums. These substitutions are the standard route for converting algebraic facts about $(a+b)^n$ into combinatorial identities about binomial coefficients.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj4: {
// //     title: `The Multinomial Theorem`,
// //     content: `
// // The binomial theorem expands a sum of two terms raised to a power. When the base has more than two terms, the generalization is the multinomial theorem.

// // ## Statement

// // For a non-negative integer $n$ and any values $x_1, x_2, \\ldots, x_r$,

// // $$(x_1 + x_2 + \\cdots + x_r)^n = \\sum \\binom{n}{k_1, k_2, \\ldots, k_r} \\, x_1^{k_1} x_2^{k_2} \\cdots x_r^{k_r},$$

// // where the sum runs over all tuples $(k_1, k_2, \\ldots, k_r)$ of non-negative integers with $k_1 + k_2 + \\cdots + k_r = n$.

// // ## The Coefficient

// // The coefficient is the [multinomial coefficient](!/combinatorics/binomial-coefficient#multinomial)

// // $$\\binom{n}{k_1, k_2, \\ldots, k_r} = \\frac{n!}{k_1! \\, k_2! \\, \\cdots \\, k_r!},$$

// // which counts the number of ways to partition $n$ items into $r$ labeled groups of the specified sizes. The binomial theorem is the case $r = 2$: the coefficient $\\binom{n}{k, \\, n-k}$ collapses to the ordinary binomial coefficient $\\binom{n}{k}$.

// // ## Number of Terms

// // The number of distinct terms in the multinomial expansion equals the number of tuples of non-negative integers summing to $n$, which is a [weak composition](!/combinatorics/combinations#weak) count:

// // $$\\binom{n+r-1}{r-1}.$$

// // For the binomial case $r = 2$ this gives $\\binom{n+1}{1} = n+1$, matching the count from the binomial theorem.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj5: {
// //     title: `Worked Expansions`,
// //     content: `
// // Four worked examples covering the standard problem types.

// // ## Full Expansion: $(x+2)^4$

// // Substitute $a = x$ and $b = 2$. The coefficients are row 4 of Pascal's triangle: $1, 4, 6, 4, 1$. The expansion is

// // $$(x+2)^4 = x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16.$$

// // ## Expansion with Signs: $(2a - 3b)^3$

// // Substitute the first base as $2a$ and the second as $-3b$. Row 3 coefficients are $1, 3, 3, 1$:

// // $$(2a - 3b)^3 = (2a)^3 + 3(2a)^2(-3b) + 3(2a)(-3b)^2 + (-3b)^3.$$

// // Simplifying each term:

// // $$(2a - 3b)^3 = 8a^3 - 36a^2 b + 54a b^2 - 27 b^3.$$

// // The alternating signs come directly from the powers of $-3b$.

// // ## Single Coefficient: $x^5$ in $(1+x)^8$

// // The general term of $(1+x)^8$ is $T_{k+1} = \\binom{8}{k} x^k$. The coefficient of $x^5$ comes from $k = 5$:

// // $$\\binom{8}{5} = 56.$$

// // No need to expand the full polynomial.

// // ## Term Independent of $x$ in $\\left(x + \\frac{1}{x}\\right)^{10}$

// // The general term is

// // $$T_{k+1} = \\binom{10}{k} x^{10-k} \\left(\\frac{1}{x}\\right)^k = \\binom{10}{k} x^{10 - 2k}.$$

// // The term is independent of $x$ when $10 - 2k = 0$, i.e. $k = 5$. The constant term is

// // $$\\binom{10}{5} = 252.$$

// // ## Multinomial Expansion: $(a+b+c)^3$

// // The tuples $(k_1, k_2, k_3)$ of non-negative integers summing to 3 are: $(3,0,0)$, $(0,3,0)$, $(0,0,3)$, $(2,1,0)$, $(2,0,1)$, $(1,2,0)$, $(0,2,1)$, $(1,0,2)$, $(0,1,2)$, $(1,1,1)$. The corresponding coefficients are $1, 1, 1, 3, 3, 3, 3, 3, 3, 6$:

// // $$(a+b+c)^3 = a^3 + b^3 + c^3 + 3a^2 b + 3a^2 c + 3a b^2 + 3 b^2 c + 3a c^2 + 3 b c^2 + 6abc.$$

// // The number of terms, $\\binom{3+3-1}{3-1} = \\binom{5}{2} = 10$, matches the count of distinct monomials above.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj6: {
// //     title: `Related Concepts`,
// //     content: `
// // • [Polynomials](!/algebra/polynomials) — polynomial identities, factoring, and the structure of expansions in algebra rest on the binomial theorem and its generalizations.

// // • [Binomial Distribution](!/probability/distributions/discrete/binomial) — the binomial distribution in probability is constructed directly from the binomial theorem; the probabilities of all possible outcome counts sum to $1$ by the substitution $a = p$, $b = 1-p$.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   obj7: {
// //     title: `Binomial Theorem at a Glance`,
// //     content: `
// // The page covered the theorem statement, the general-term formula, useful substitutions that yield combinatorial identities, the multinomial generalization, and the standard problem types. The table below collects the structural facts about (a+b)<sup>n</sup> in one reference card.
// // `,
// //     before: ``,
// //     between: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };

//  // URL: /combinatorics/binomial-theorem

// // formulas-optimized: v1 | 2026-06-11 | 5 callouts (obj1, obj2 ×2, obj3, obj4)
// const sectionsContent = {
//   obj1: {
//     title: `The Theorem`,
//     content: `
// For any non-negative integer $n$ and any values $a$ and $b$,

// @academic[formula_callout:Binomial Theorem
// $$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k.$$
// /combinatorics/formulas#binomial_theorem]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// The expansion has exactly $n+1$ terms, indexed by $k$ from $0$ through $n$. The coefficients $\\binom{n}{0}, \\binom{n}{1}, \\ldots, \\binom{n}{n}$ are precisely the entries of row $n$ of Pascal's triangle — so the row of the triangle reads as the row of coefficients in the expansion. The $\\sum$ summation sign and the rest of the theorem's notation are collected among the [combinatorics symbols](!/math-symbols/combinatorics).

// ## Combinatorial Proof

// Write $(a+b)^n$ as the product

// $$\\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n \\text{ factors}}.$$

// Expanding the product means forming every possible term by choosing either $a$ or $b$ from each factor and multiplying the selections. A term equal to $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and there are $\\binom{n}{k}$ ways to make that selection. Summing over all $k$ gives the theorem.

// This is a [double counting](!/combinatorics/counting-principles#double) argument in its purest form: the product $(a+b)^n$, viewed both as an algebraic expression and as an enumeration of choice-sequences, has the same value either way.

// ## Algebraic Proof

// An induction on $n$ also works, using Pascal's rule to advance from row $n$ to row $n+1$. Both proofs are standard; the combinatorial one is the more direct explanation of why binomial coefficients appear.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `The General Term`,
//     content: `
// The term corresponding to a specific power of $b$ in the expansion appears often enough to deserve its own formula. The $(k+1)$-th term is

// @academic[formula_callout:General Term in Binomial Expansion
// $$T_{k+1} = \\binom{n}{k} a^{n-k} b^k.$$
// /combinatorics/formulas#general_term_in_binomial_expansion]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// ## Index Convention

// The terms are numbered starting from $T_1 = \\binom{n}{0} a^n$ — the term with no $b$. Under this convention, the term containing $b^k$ is $T_{k+1}$, not $T_k$.

// ## Uses

// The general term is the tool for problems that ask about one specific term rather than the whole expansion. Three standard problem types use it directly:

// • Finding the coefficient of a specific power of one variable
// • Identifying the middle term of the expansion
// • Finding the term independent of a variable (when one of $a$ or $b$ involves that variable in the numerator and the other in the denominator)

// ## The Middle Term

// When $n$ is even, the expansion has $n+1$ terms with a unique middle term

// @academic[formula_callout:Middle Term in Binomial Expansion
// $$T_{n/2 + 1} = \\binom{n}{n/2} a^{n/2} b^{n/2}, \\quad n \\text{ even}.$$
// /combinatorics/formulas#middle_term_in_binomial_expansion]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// Its coefficient $\\binom{n}{n/2}$ is the maximum binomial coefficient in row $n$ — the entries grow from the edges toward the middle of each row of Pascal's triangle.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Special Cases`,
//     content: `
// Specific substitutions for $a$ and $b$ convert the theorem into useful identities.

// ## Setting $a = 1, b = 1$

// $$(1+1)^n = 2^n = \\sum_{k=0}^{n} \\binom{n}{k}.$$

// This is the algebraic counterpart of the row-sum identity from Pascal's triangle: the entries of row $n$ sum to $2^n$, which is also the number of subsets of an $n$-set.

// ## Setting $a = 1, b = -1$

// $$(1-1)^n = 0 = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} \\quad \\text{for } n \\ge 1.$$

// The alternating row sum is zero, which means the number of even-sized subsets of an $n$-set equals the number of odd-sized subsets.

// ## Setting $a = 1, b = x$

// $$(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k.$$

// This is the form most commonly encountered in algebra. The right side is the generating function for the binomial coefficients of row $n$ — a polynomial whose coefficients encode the entire row.

// ## Derived Identities

// Operations on the polynomial form produce further identities. Differentiating $(1+x)^n$ with respect to $x$ and substituting $x = 1$ gives

// @academic[formula_callout:Weighted Binomial Sum
// $$\\sum_{k=1}^{n} k \\binom{n}{k} = n \\cdot 2^{n-1}.$$
// /combinatorics/formulas#weighted_binomial_sum]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// Multiplying by $x$ and differentiating again, or integrating and substituting, produces a family of related sums. These substitutions are the standard route for converting algebraic facts about $(a+b)^n$ into combinatorial identities about binomial coefficients.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Binomial Expansion Notation`,
//     lead: `The theorem's machinery in three marks: the sigma that folds an expansion into one expression, the term labels with their built-in shift, and the sum whose subscript is an equation.`,
//     inherited: `$\\binom{n}{k}$ and the multinomial coefficient are owned by [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation), $n!$ by [permutation notation](!/combinatorics/permutations#notation); the alternating $(-1)^k$ of **Special Cases** above is the device [solution sets](!/trigonometry/equations#notation) formalize.`,
//     entries: [
//       {
//         id: 'sigma-bounds',
//         tex: `$\\sum_{k=0}^{n}$`,
//         read: `the sum as k runs from zero to n`,
//         means: `The expansion compressor: capital sigma with its counter declared below and its stopping point above — $n + 1$ terms folded into one expression in **The Theorem** above. The letter is an operator, not a quantity.`,
//         cases: `The counter $k$ is a bound (dummy) variable — the sum's value never mentions it, the same disappearing act as the [dummy variable of integration](!/calculus/integrals/definite#2); renaming $k$ to $j$ changes nothing.`,
//         confusedWith: `A product of sigma and its neighbors. Nothing multiplies — everything to the right of the sigma sits inside its scope; how far the scope reaches is convention, and brackets settle any dispute.`,
//       },
//       {
//         id: 'term-labels',
//         tex: `$T_{k+1}$`,
//         read: `the k-plus-first term`,
//         means: `Term labels with a built-in shift: numbering starts at $T_1$ — the term with no $b$ — so the term containing $b^k$ is $T_{k+1}$, never $T_k$; the **Index Convention** of **The General Term** above.`,
//         cases: `The middle term inherits the shift — even $n$ puts it at $T_{n/2+1}$; every "find the 7th term" problem is really a $k = 6$ computation, and writing that translation down first prevents the classic slip.`,
//         confusedWith: `Zero-based counting. The exponent $k$ runs from $0$, the label $T$ from $1$ — two counters one step apart riding the same term; conflating them is the standard error of expansion problems.`,
//       },
//       {
//         id: 'constrained-sum',
//         tex: `$\\sum_{k_1 + \\cdots + k_r = n}$`,
//         read: `the sum over all splittings of n`,
//         means: `Summation with an equation for a subscript: the index set is every non-negative solution of $k_1 + \\cdots + k_r = n$ — one term per way of splitting $n$, as **The Multinomial Theorem** above deploys it.`,
//         cases: `The constraint replaces bounds entirely — no corners, just a membership condition under the sigma, with extra conditions stacked beneath ($k_i \\geq 0$): a miniature [set-builder](!/set-theory/basics#2) doing index duty.`,
//         confusedWith: `A single running index. No one counter exists here — the sum ranges over tuples; expanding it as if one $k$ walks from somewhere to $n$ produces phantom terms and misses most of the real ones.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/combinatorics`,
//     symbolsLabel: `All combinatorics symbols`,
//     parentHref: `/combinatorics`,
//     parentLabel: `Combinatorics`,
//   },

//   obj4: {
//     title: `The Multinomial Theorem`,
//     content: `
// The binomial theorem expands a sum of two terms raised to a power. When the base has more than two terms, the generalization is the multinomial theorem.

// ## Statement

// For a non-negative integer $n$ and any values $x_1, x_2, \\ldots, x_r$,

// @academic[formula_callout:Multinomial Theorem
// $$(x_1 + x_2 + \\cdots + x_r)^n = \\sum_{\\substack{k_1 + k_2 + \\cdots + k_r = n \\\\ k_i \\ge 0}} \\binom{n}{k_1, k_2, \\ldots, k_r} x_1^{k_1} x_2^{k_2} \\cdots x_r^{k_r}.$$
// /combinatorics/formulas#multinomial_theorem]@

// @academic[formulas_link:Browse all combinatorics formulas
// /combinatorics/formulas]@

// where the sum runs over all tuples $(k_1, k_2, \\ldots, k_r)$ of non-negative integers with $k_1 + k_2 + \\cdots + k_r = n$.

// ## The Coefficient

// The coefficient is the [multinomial coefficient](!/combinatorics/binomial-coefficient#multinomial)

// $$\\binom{n}{k_1, k_2, \\ldots, k_r} = \\frac{n!}{k_1! \\, k_2! \\, \\cdots \\, k_r!},$$

// which counts the number of ways to partition $n$ items into $r$ labeled groups of the specified sizes. The binomial theorem is the case $r = 2$: the coefficient $\\binom{n}{k, \\, n-k}$ collapses to the ordinary binomial coefficient $\\binom{n}{k}$.

// ## Number of Terms

// The number of distinct terms in the multinomial expansion equals the number of tuples of non-negative integers summing to $n$, which is a [weak composition](!/combinatorics/combinations#weak) count:

// $$\\binom{n+r-1}{r-1}.$$

// For the binomial case $r = 2$ this gives $\\binom{n+1}{1} = n+1$, matching the count from the binomial theorem.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Worked Expansions`,
//     content: `
// Four worked examples covering the standard problem types.

// ## Full Expansion: $(x+2)^4$

// Substitute $a = x$ and $b = 2$. The coefficients are row 4 of Pascal's triangle: $1, 4, 6, 4, 1$. The expansion is

// $$(x+2)^4 = x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16.$$

// ## Expansion with Signs: $(2a - 3b)^3$

// Substitute the first base as $2a$ and the second as $-3b$. Row 3 coefficients are $1, 3, 3, 1$:

// $$(2a - 3b)^3 = (2a)^3 + 3(2a)^2(-3b) + 3(2a)(-3b)^2 + (-3b)^3.$$

// Simplifying each term:

// $$(2a - 3b)^3 = 8a^3 - 36a^2 b + 54a b^2 - 27 b^3.$$

// The alternating signs come directly from the powers of $-3b$.

// ## Single Coefficient: $x^5$ in $(1+x)^8$

// The general term of $(1+x)^8$ is $T_{k+1} = \\binom{8}{k} x^k$. The coefficient of $x^5$ comes from $k = 5$:

// $$\\binom{8}{5} = 56.$$

// No need to expand the full polynomial.

// ## Term Independent of $x$ in $\\left(x + \\frac{1}{x}\\right)^{10}$

// The general term is

// $$T_{k+1} = \\binom{10}{k} x^{10-k} \\left(\\frac{1}{x}\\right)^k = \\binom{10}{k} x^{10 - 2k}.$$

// The term is independent of $x$ when $10 - 2k = 0$, i.e. $k = 5$. The constant term is

// $$\\binom{10}{5} = 252.$$

// ## Multinomial Expansion: $(a+b+c)^3$

// The tuples $(k_1, k_2, k_3)$ of non-negative integers summing to 3 are: $(3,0,0)$, $(0,3,0)$, $(0,0,3)$, $(2,1,0)$, $(2,0,1)$, $(1,2,0)$, $(0,2,1)$, $(1,0,2)$, $(0,1,2)$, $(1,1,1)$. The corresponding coefficients are $1, 1, 1, 3, 3, 3, 3, 3, 3, 6$:

// $$(a+b+c)^3 = a^3 + b^3 + c^3 + 3a^2 b + 3a^2 c + 3a b^2 + 3 b^2 c + 3a c^2 + 3 b c^2 + 6abc.$$

// The number of terms, $\\binom{3+3-1}{3-1} = \\binom{5}{2} = 10$, matches the count of distinct monomials above.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Related Concepts`,
//     content: `
// • [Polynomials](!/algebra/polynomials) — polynomial identities, factoring, and the structure of expansions in algebra rest on the binomial theorem and its generalizations.

// • [Binomial Distribution](!/probability/distributions/discrete/binomial) — the binomial distribution in probability is constructed directly from the binomial theorem; the probabilities of all possible outcome counts sum to $1$ by the substitution $a = p$, $b = 1-p$.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Binomial Theorem at a Glance`,
//     content: `
// The page covered the theorem statement, the general-term formula, useful substitutions that yield combinatorial identities, the multinomial generalization, and the standard problem types. The table below collects the structural facts about (a+b)<sup>n</sup> in one reference card.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },
// };


//  const introContent = {
//   id: 'intro',
//   title: `Where Counting Meets Algebra`,
//   content: `
// The [binomial coefficient](!/combinatorics/binomial-coefficient) was defined to count subsets — the number of $k$-element selections from an $n$-element set. The same coefficient also organizes the algebraic expansion of $(a+b)^n$, and the binomial theorem makes that organization explicit.

// The connection is not a coincidence. When $(a+b)^n$ is written out as the product of $n$ copies of $(a+b)$, each term in the expansion is built by choosing either $a$ or $b$ from each factor and multiplying the choices together. A term of the form $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and the number of ways to make that choice is $\\binom{n}{k}$.

// Counting subsets and expanding powers turn out to be the same problem viewed from two sides.
// `,
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is the binomial theorem?",
//     answer: "The binomial theorem states that for any non-negative integer n, the expansion of (a+b)^n is the sum from k=0 to n of C(n,k)·a^(n-k)·b^k. The coefficients are the binomial coefficients, which are exactly the entries of row n of Pascal's triangle."
//   },
//   obj2: {
//     question: "What is the general term in a binomial expansion?",
//     answer: "The general term, also called the (k+1)-th term, is T_(k+1) = C(n,k)·a^(n-k)·b^k. Indexing starts at T_1 = a^n. The general term is used to find a specific coefficient, the middle term, or the term independent of a variable without expanding the full polynomial."
//   },
//   obj3: {
//     question: "How many terms does (a+b)^n have?",
//     answer: "The expansion of (a+b)^n has exactly n+1 terms, one for each value of k from 0 to n. When n is even, there is a unique middle term T_(n/2+1) with the maximum coefficient C(n, n/2)."
//   },
//   obj4: {
//     question: "What is the multinomial theorem?",
//     answer: "The multinomial theorem generalizes the binomial theorem to sums of more than two terms. It expands (x_1 + x_2 + ... + x_r)^n as a sum over all tuples (k_1, ..., k_r) of non-negative integers summing to n, with multinomial coefficients n!/(k_1!·k_2!·...·k_r!)."
//   },
//   obj5: {
//     question: "How do you find the middle term of a binomial expansion?",
//     answer: "When n is even, the middle term of (a+b)^n is the (n/2 + 1)-th term: T_(n/2+1) = C(n, n/2)·a^(n/2)·b^(n/2). Its coefficient C(n, n/2) is the largest in row n of Pascal's triangle. When n is odd, there are two middle terms with equal coefficients."
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Binomial Theorem",
//     "description": "Binomial theorem for expanding (a+b)^n: general term formula, special cases, multinomial generalization, combinatorial proof, and worked example expansions.",
//     "url": "https://www.learnmathclass.com/combinatorics/binomial-theorem",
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
//       "name": "Binomial Theorem"
//     },
//     "teaches": [
//       "Binomial theorem statement for (a+b)^n",
//       "Combinatorial and algebraic proofs of the binomial theorem",
//       "General term formula for binomial expansions",
//       "Special cases of the binomial theorem and derived identities",
//       "Multinomial theorem as a generalization to multiple terms",
//       "Finding specific coefficients, middle terms, and constant terms"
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
//         "name": "Binomial Theorem",
//         "item": "https://www.learnmathclass.com/combinatorics/binomial-theorem"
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
//          obj3Table,
//          obj5Table,
//          capstoneTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Binomial Theorem Formula, Proof, Examples | Learn Math Class",
//         description: "Binomial theorem for expanding (a+b)^n: general term formula, special cases, multinomial generalization, combinatorial proof, and worked example expansions.",
//         keywords: keyWords.join(", "),
//         url: "/combinatorics/binomial-theorem",
//          name: "Binomial Theorem"
//       },
        
//        }
//     }
//    }

// export default function BinomialTheoremPage({seoData, sectionsContent, introContent, obj3Table, obj5Table, capstoneTable, faqQuestions, schemas}) {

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
//           <div key={'obj3-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj3Table }} />,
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
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:``,
//         content:[
//           <NotationSection
//             key={'notation'}
//             title={sectionsContent.notation.title}
//             lead={sectionsContent.notation.lead}
//             inherited={sectionsContent.notation.inherited}
//             entries={sectionsContent.notation.entries}
//             symbolsHref={sectionsContent.notation.symbolsHref}
//             symbolsLabel={sectionsContent.notation.symbolsLabel}
//             parentHref={sectionsContent.notation.parentHref}
//             parentLabel={sectionsContent.notation.parentLabel}
//             theme={'navy'}
//           />,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <div key={'obj5-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj5Table }} />,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//         ]
//     },
//     {
//         id:'7',
//         title:sectionsContent.obj7.title,
//         link:sectionsContent.obj7.link,
//         content:[
//           sectionsContent.obj7.content,
//           <div key={'capstone-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: capstoneTable }} />,
//         ]
//     },
//     // {
//     //     id:'8',
//     //     title:sectionsContent.obj8.title,
//     //     link:sectionsContent.obj8.link,
//     //     content:[
//     //       sectionsContent.obj8.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Binomial Theorem</h1>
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


// tables-optimized: v4 | 2026-05-26 | 3 tables (obj3 aggregation, obj5 aggregation, obj7 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import pascalTriangleDiagrams from '@/app/components/combinatorics/new-visualizers/general/pascalTriangleDiagrams'
import partitionIntoGroupsDiagrams from '@/app/components/combinatorics/new-visualizers/scenes/partitionIntoGroupsDiagrams'
import renderBinomialExpansion from '@/app/utils/illustrations/combinatorics/binomial/binomialExpansion'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import combinatoricsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/combinatorics'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'

// Surfaced on the /combinatorics hub via buildSectionData extraction.
// First match wins: keep this above every other name / hubDescription.
const hubMeta = {
  name: "Binomial Theorem",
  hubDescription: "How to expand (a + b)^n without multiplying it out. The page states the theorem, builds the general term that picks out any single term, and covers special cases such as (1 + x)^n and powers of a difference. It then extends to the multinomial theorem, gives a combinatorial proof, and works through full expansions with the common pitfalls flagged.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="16" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">(a + b)<tspan dy="-4" font-size="6">3</tspan></text><line x1="40" y1="21" x2="40" y2="30" stroke="#185FA5" stroke-width="1.2"/><path d="M37 30 L43 30 L40 34 Z" fill="#185FA5"/><rect x="6" y="39" width="14" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="13" y="48" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">1</text><text x="13" y="63" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">a&#179;</text><rect x="24" y="39" width="14" height="12" rx="2" fill="#FAC775" stroke="#854F0B" stroke-width="0.9"/><text x="31" y="48" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">3</text><text x="31" y="63" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">a&#178;b</text><rect x="42" y="39" width="14" height="12" rx="2" fill="#FAC775" stroke="#854F0B" stroke-width="0.9"/><text x="49" y="48" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">3</text><text x="49" y="63" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">ab&#178;</text><rect x="60" y="39" width="14" height="12" rx="2" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="67" y="48" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">1</text><text x="67" y="63" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">b&#179;</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle" font-style="italic">coefficients from Pascal</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Special Cases"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Substitution","features":[{"id":"c1","name":"Identity produced","type":"text"},{"id":"c2","name":"Combinatorial meaning","type":"text"}],"items":[{"id":"r1","name":"a = 1, b = 1","values":{"c1":"Σₖ₌₀ⁿ C(n, k) = 2ⁿ","c2":"row sum = total number of subsets of an n-set"}},{"id":"r2","name":"a = 1, b = −1","values":{"c1":"Σₖ₌₀ⁿ (−1)ᵏ C(n, k) = 0 for n ≥ 1","c2":"even-sized subsets are as numerous as odd-sized ones"}},{"id":"r3","name":"a = 1, b = x","values":{"c1":"(1 + x)ⁿ = Σₖ₌₀ⁿ C(n, k) xᵏ","c2":"generating function for row n of Pascal's triangle"}},{"id":"r4","name":"Differentiate, then x = 1","values":{"c1":"Σₖ₌₁ⁿ k · C(n, k) = n · 2ⁿ⁻¹","c2":"weighted row sum; combinatorial proofs by double counting also work"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Worked Expansions"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Problem type","features":[{"id":"c1","name":"Setup","type":"text"},{"id":"c2","name":"Key step","type":"text"},{"id":"c3","name":"Answer","type":"text"}],"items":[{"id":"r1","name":"Full expansion","values":{"c1":"(x + 2)⁴; row 4 = 1, 4, 6, 4, 1","c2":"substitute b = 2 into each term","c3":"x⁴ + 8x³ + 24x² + 32x + 16"}},{"id":"r2","name":"Expansion with signs","values":{"c1":"(2a − 3b)³; row 3 = 1, 3, 3, 1","c2":"track the sign of (−3b)ᵏ in each term","c3":"8a³ − 36a²b + 54ab² − 27b³"}},{"id":"r3","name":"One specific coefficient","values":{"c1":"coefficient of x⁵ in (1 + x)⁸","c2":"general term gives k = 5; compute C(8, 5)","c3":"56"}},{"id":"r4","name":"Term independent of x","values":{"c1":"(x + 1⁄x)¹⁰","c2":"solve 10 − 2k = 0 → k = 5","c3":"C(10, 5) = 252"}},{"id":"r5","name":"Multinomial expansion","values":{"c1":"(a + b + c)³","c2":"enumerate all (k₁, k₂, k₃) with k₁+k₂+k₃ = 3","c3":"10 distinct monomials including 6abc"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a specific term in a binomial expansion", href: "/combinatorics/methods/specific-binomial-term", desc: "Find one term or coefficient of $(a + b)^n$ without expanding: write the general term $\\binom{n}{k}a^{n-k}b^k$ and solve for $k$.", level: "composite", here: "#2" },
      { skill: "Expand a binomial power", href: "/combinatorics/methods/binomial-expansion", desc: "Expand $(a + b)^n$ with the binomial theorem: coefficients from row $n$ of Pascal's triangle, powers of $a$ falling and powers of $b$ rising.", level: "composite", here: "#5" },
    ] },
    { title: "More combinatorics methods", items: [
      { skill: "Compute binomial coefficients", href: "/combinatorics/methods/binomial-coefficients", desc: "Evaluate $\\binom{n}{k}$ by hand: switch to the smaller $k$ by symmetry, write $k$ falling factors over $k!$, and cancel before you multiply.", level: "composite" },
    ] },
  ],
  hub: { href: "/combinatorics/methods", label: "All combinatorics methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/combinatorics/binomial-theorem')

  const keyWords = [
    'binomial theorem',
    'binomial expansion',
    'binomial theorem formula',
    '(a+b)^n expansion',
    'binomial coefficient',
    'binomial series',
    'general term binomial',
    'multinomial theorem',
    'binomial theorem proof',
    'Pascal triangle',
    'binomial identities',
    'binomial expansion examples',
    'middle term binomial',
    'multinomial expansion'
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

  // URL: /combinatorics/binomial-theorem

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj3 — aggregation: substitutions into (a+b)^n and the identities they produce
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Substitution</th>
      <th style="${tableHeaders.aggregation}">Identity produced</th>
      <th style="${tableHeaders.aggregation}">Combinatorial meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1, b = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=0</sub><sup>n</sup> C(n, k) = 2<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row sum = total number of subsets of an n-set</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1, b = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ<sub>k=0</sub><sup>n</sup> (−1)<sup>k</sup> C(n, k) = 0 for n ≥ 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even-sized subsets are as numerous as odd-sized ones</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a = 1, b = x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1 + x)<sup>n</sup> = Σ<sub>k=0</sub><sup>n</sup> C(n, k) x<sup>k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">generating function for row n of Pascal&apos;s triangle</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Differentiate, then x = 1</td>
      <td style="padding: 12px 15px; color: #34495e;">Σ<sub>k=1</sub><sup>n</sup> k · C(n, k) = n · 2<sup>n−1</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">weighted row sum; combinatorial proofs by double counting also work</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: the five standard binomial-expansion problem types
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Problem type</th>
      <th style="${tableHeaders.aggregation}">Setup</th>
      <th style="${tableHeaders.aggregation}">Key step</th>
      <th style="${tableHeaders.aggregation}">Answer</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Full expansion</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + 2)<sup>4</sup>; row 4 = 1, 4, 6, 4, 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute b = 2 into each term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>4</sup> + 8x<sup>3</sup> + 24x<sup>2</sup> + 32x + 16</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Expansion with signs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2a − 3b)<sup>3</sup>; row 3 = 1, 3, 3, 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">track the sign of (−3b)<sup>k</sup> in each term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8a<sup>3</sup> − 36a<sup>2</sup>b + 54ab<sup>2</sup> − 27b<sup>3</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One specific coefficient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">coefficient of x<sup>5</sup> in (1 + x)<sup>8</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">general term gives k = 5; compute C(8, 5)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">56</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Term independent of x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + 1⁄x)<sup>10</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve 10 − 2k = 0 → k = 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C(10, 5) = 252</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multinomial expansion</td>
      <td style="padding: 12px 15px; color: #34495e;">(a + b + c)<sup>3</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">enumerate all (k₁, k₂, k₃) with k₁+k₂+k₃ = 3</td>
      <td style="padding: 12px 15px; color: #34495e;">10 distinct monomials including 6abc</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — summary capstone: theorem, structural facts, and generalizations in one card
  const capstoneTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">The theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>n</sup> = Σ<sub>k=0</sub><sup>n</sup> C(n, k) · a<sup>n−k</sup> · b<sup>k</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x + y)<sup>3</sup> = x<sup>3</sup> + 3x<sup>2</sup>y + 3xy<sup>2</sup> + y<sup>3</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Number of terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n + 1, one for each k from 0 to n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>5</sup> has 6 terms</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T<sub>k+1</sub> = C(n, k) · a<sup>n−k</sup> · b<sup>k</sup>; indexing starts at T<sub>1</sub> = a<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T<sub>3</sub> in (a + b)<sup>4</sup> is C(4, 2) a<sup>2</sup>b<sup>2</sup> = 6a<sup>2</sup>b<sup>2</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficients = Pascal row</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the n+1 coefficients are row n of <a href="/combinatorics/binomial-coefficient" style="${linkStyle}">Pascal&apos;s triangle</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>4</sup>: 1, 4, 6, 4, 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Coefficient symmetry</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C(n, k) = C(n, n − k) — each row reads the same forwards and backwards</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, 4, 6, 4, 1 is palindromic</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Middle term (n even)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one middle term T<sub>n/2 + 1</sub> with the largest coefficient C(n, n/2)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>6</sup>: T<sub>4</sub> = 20 a<sup>3</sup>b<sup>3</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Middle terms (n odd)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two middle terms T<sub>(n+1)/2</sub> and T<sub>(n+3)/2</sub> with equal coefficients</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>5</sup>: T<sub>3</sub> and T<sub>4</sub>, both coefficient 10</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multinomial generalization</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(x₁ + … + x<sub>r</sub>)<sup>n</sup> = Σ C(n; k₁, …, k<sub>r</sub>) · x₁<sup>k₁</sup>…x<sub>r</sub><sup>k<sub>r</sub></sup> with k₁ + … + k<sub>r</sub> = n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b + c)<sup>3</sup>: 10 distinct monomials</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multinomial term count</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distinct monomials = C(n + r − 1, r − 1) — a weak-composition count</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a+b+c)<sup>3</sup>: C(5, 2) = 10</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Where it appears</td>
      <td style="padding: 12px 15px; color: #34495e;">polynomial expansions, binomial distribution (substitute a = p, b = 1−p), Newton&apos;s generalized binomial series for non-integer n</td>
      <td style="padding: 12px 15px; color: #34495e;">(p + (1−p))<sup>n</sup> = 1 sums all binomial probabilities</td>
    </tr>
  </tbody>
</table>
`

// const sectionsContent = {
//   obj1: {
//     title: `The Theorem`,
//     content: `
// For any non-negative integer $n$ and any values $a$ and $b$,

// $$(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\, a^{n-k} b^k.$$

// The expansion has exactly $n+1$ terms, indexed by $k$ from $0$ through $n$. The coefficients $\\binom{n}{0}, \\binom{n}{1}, \\ldots, \\binom{n}{n}$ are precisely the entries of row $n$ of Pascal's triangle — so the row of the triangle reads as the row of coefficients in the expansion.

// ## Combinatorial Proof

// Write $(a+b)^n$ as the product

// $$\\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n \\text{ factors}}.$$

// Expanding the product means forming every possible term by choosing either $a$ or $b$ from each factor and multiplying the selections. A term equal to $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and there are $\\binom{n}{k}$ ways to make that selection. Summing over all $k$ gives the theorem.

// This is a [double counting](!/combinatorics/counting-principles#double) argument in its purest form: the product $(a+b)^n$, viewed both as an algebraic expression and as an enumeration of choice-sequences, has the same value either way.

// ## Algebraic Proof

// An induction on $n$ also works, using Pascal's rule to advance from row $n$ to row $n+1$. Both proofs are standard; the combinatorial one is the more direct explanation of why binomial coefficients appear.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `The General Term`,
//     content: `
// The term corresponding to a specific power of $b$ in the expansion appears often enough to deserve its own formula. The $(k+1)$-th term is

// $$T_{k+1} = \\binom{n}{k} \\, a^{n-k} b^k.$$

// ## Index Convention

// The terms are numbered starting from $T_1 = \\binom{n}{0} a^n$ — the term with no $b$. Under this convention, the term containing $b^k$ is $T_{k+1}$, not $T_k$.

// ## Uses

// The general term is the tool for problems that ask about one specific term rather than the whole expansion. Three standard problem types use it directly:

// • Finding the coefficient of a specific power of one variable
// • Identifying the middle term of the expansion
// • Finding the term independent of a variable (when one of $a$ or $b$ involves that variable in the numerator and the other in the denominator)

// ## The Middle Term

// When $n$ is even, the expansion has $n+1$ terms with a unique middle term

// $$T_{n/2 + 1} = \\binom{n}{n/2} a^{n/2} b^{n/2}.$$

// Its coefficient $\\binom{n}{n/2}$ is the maximum binomial coefficient in row $n$ — the entries grow from the edges toward the middle of each row of Pascal's triangle.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Special Cases`,
//     content: `
// Specific substitutions for $a$ and $b$ convert the theorem into useful identities.

// ## Setting $a = 1, b = 1$

// $$(1+1)^n = 2^n = \\sum_{k=0}^{n} \\binom{n}{k}.$$

// This is the algebraic counterpart of the row-sum identity from Pascal's triangle: the entries of row $n$ sum to $2^n$, which is also the number of subsets of an $n$-set.

// ## Setting $a = 1, b = -1$

// $$(1-1)^n = 0 = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} \\quad \\text{for } n \\ge 1.$$

// The alternating row sum is zero, which means the number of even-sized subsets of an $n$-set equals the number of odd-sized subsets.

// ## Setting $a = 1, b = x$

// $$(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k.$$

// This is the form most commonly encountered in algebra. The right side is the generating function for the binomial coefficients of row $n$ — a polynomial whose coefficients encode the entire row.

// ## Derived Identities

// Operations on the polynomial form produce further identities. Differentiating $(1+x)^n$ with respect to $x$ and substituting $x = 1$ gives

// $$\\sum_{k=1}^{n} k \\binom{n}{k} = n \\cdot 2^{n-1}.$$

// Multiplying by $x$ and differentiating again, or integrating and substituting, produces a family of related sums. These substitutions are the standard route for converting algebraic facts about $(a+b)^n$ into combinatorial identities about binomial coefficients.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `The Multinomial Theorem`,
//     content: `
// The binomial theorem expands a sum of two terms raised to a power. When the base has more than two terms, the generalization is the multinomial theorem.

// ## Statement

// For a non-negative integer $n$ and any values $x_1, x_2, \\ldots, x_r$,

// $$(x_1 + x_2 + \\cdots + x_r)^n = \\sum \\binom{n}{k_1, k_2, \\ldots, k_r} \\, x_1^{k_1} x_2^{k_2} \\cdots x_r^{k_r},$$

// where the sum runs over all tuples $(k_1, k_2, \\ldots, k_r)$ of non-negative integers with $k_1 + k_2 + \\cdots + k_r = n$.

// ## The Coefficient

// The coefficient is the [multinomial coefficient](!/combinatorics/binomial-coefficient#multinomial)

// $$\\binom{n}{k_1, k_2, \\ldots, k_r} = \\frac{n!}{k_1! \\, k_2! \\, \\cdots \\, k_r!},$$

// which counts the number of ways to partition $n$ items into $r$ labeled groups of the specified sizes. The binomial theorem is the case $r = 2$: the coefficient $\\binom{n}{k, \\, n-k}$ collapses to the ordinary binomial coefficient $\\binom{n}{k}$.

// ## Number of Terms

// The number of distinct terms in the multinomial expansion equals the number of tuples of non-negative integers summing to $n$, which is a [weak composition](!/combinatorics/combinations#weak) count:

// $$\\binom{n+r-1}{r-1}.$$

// For the binomial case $r = 2$ this gives $\\binom{n+1}{1} = n+1$, matching the count from the binomial theorem.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Worked Expansions`,
//     content: `
// Four worked examples covering the standard problem types.

// ## Full Expansion: $(x+2)^4$

// Substitute $a = x$ and $b = 2$. The coefficients are row 4 of Pascal's triangle: $1, 4, 6, 4, 1$. The expansion is

// $$(x+2)^4 = x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16.$$

// ## Expansion with Signs: $(2a - 3b)^3$

// Substitute the first base as $2a$ and the second as $-3b$. Row 3 coefficients are $1, 3, 3, 1$:

// $$(2a - 3b)^3 = (2a)^3 + 3(2a)^2(-3b) + 3(2a)(-3b)^2 + (-3b)^3.$$

// Simplifying each term:

// $$(2a - 3b)^3 = 8a^3 - 36a^2 b + 54a b^2 - 27 b^3.$$

// The alternating signs come directly from the powers of $-3b$.

// ## Single Coefficient: $x^5$ in $(1+x)^8$

// The general term of $(1+x)^8$ is $T_{k+1} = \\binom{8}{k} x^k$. The coefficient of $x^5$ comes from $k = 5$:

// $$\\binom{8}{5} = 56.$$

// No need to expand the full polynomial.

// ## Term Independent of $x$ in $\\left(x + \\frac{1}{x}\\right)^{10}$

// The general term is

// $$T_{k+1} = \\binom{10}{k} x^{10-k} \\left(\\frac{1}{x}\\right)^k = \\binom{10}{k} x^{10 - 2k}.$$

// The term is independent of $x$ when $10 - 2k = 0$, i.e. $k = 5$. The constant term is

// $$\\binom{10}{5} = 252.$$

// ## Multinomial Expansion: $(a+b+c)^3$

// The tuples $(k_1, k_2, k_3)$ of non-negative integers summing to 3 are: $(3,0,0)$, $(0,3,0)$, $(0,0,3)$, $(2,1,0)$, $(2,0,1)$, $(1,2,0)$, $(0,2,1)$, $(1,0,2)$, $(0,1,2)$, $(1,1,1)$. The corresponding coefficients are $1, 1, 1, 3, 3, 3, 3, 3, 3, 6$:

// $$(a+b+c)^3 = a^3 + b^3 + c^3 + 3a^2 b + 3a^2 c + 3a b^2 + 3 b^2 c + 3a c^2 + 3 b c^2 + 6abc.$$

// The number of terms, $\\binom{3+3-1}{3-1} = \\binom{5}{2} = 10$, matches the count of distinct monomials above.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Related Concepts`,
//     content: `
// • [Polynomials](!/algebra/polynomials) — polynomial identities, factoring, and the structure of expansions in algebra rest on the binomial theorem and its generalizations.

// • [Binomial Distribution](!/probability/distributions/discrete/binomial) — the binomial distribution in probability is constructed directly from the binomial theorem; the probabilities of all possible outcome counts sum to $1$ by the substitution $a = p$, $b = 1-p$.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Binomial Theorem at a Glance`,
//     content: `
// The page covered the theorem statement, the general-term formula, useful substitutions that yield combinatorial identities, the multinomial generalization, and the standard problem types. The table below collects the structural facts about (a+b)<sup>n</sup> in one reference card.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },
// };

 // URL: /combinatorics/binomial-theorem

// formulas-optimized: v1 | 2026-06-11 | 5 callouts (obj1, obj2 ×2, obj3, obj4)
// Concept introduction (section 1, "The Theorem") — template A, definition
// last. Running instance: (a + b)^n expanded for n = 1 to 4. Old obj1 text is
// kept in sectionsContent.obj1, unused; its two headings, six passages, the
// formula boxes and link, the corollary, pitfall and fact, the choicesN3 demo
// frame, its line and the punchline are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPowersTable = ciTableOpen(['n', '(a + b)ⁿ expanded', 'coefficients']) +
  ciRow(['1', 'a + b', '1, 1']) +
  ciRow(['2', 'a² + 2ab + b²', '1, 2, 1'], { shade: true }) +
  ciRow(['3', 'a³ + 3a²b + 3ab² + b³', '1, 3, 3, 1']) +
  ciRow(['4', 'a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴', '1, 4, 6, 4, 1'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Theorem`,
    content: `
For any non-negative integer $n$ and any values $a$ and $b$,

@academic[formula_callout:Binomial Theorem
$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k.$$
/combinatorics/formulas#binomial_theorem]@

@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the middle terms
Writing $(a + b)^2$ as $a^2 + b^2$ keeps only the two end terms. With $a = 2$ and $b = 3$ that gives $4 + 9 = 13$, but $(2 + 3)^2 = 25$; the missing middle term is $2ab = 12$.
[Read more](!#pitfall-dropping-the-middle-terms)]@

The coefficients $\\binom{n}{0}, \\binom{n}{1}, \\ldots, \\binom{n}{n}$ are precisely the entries of row $n$ of Pascal's triangle — so the row of the triangle reads as the row of coefficients in the expansion. The $\\sum$ summation sign and the rest of the theorem's notation are collected among the [combinatorics symbols](!/math-symbols/combinatorics).

## Combinatorial Proof

Write $(a+b)^n$ as the product

@academic[formula_callout:The Theorem
$$\\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n \\text{ factors}}.$$]@


Expanding the product means forming every possible term by choosing either $a$ or $b$ from each factor and multiplying the selections. A term equal to $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and there are $\\binom{n}{k}$ ways to make that selection. Summing over all $k$ gives the theorem.

This is a [double counting](!/combinatorics/counting-principles#double) argument in its purest form: the product $(a+b)^n$, viewed both as an algebraic expression and as an enumeration of choice-sequences, has the same value either way.

## Algebraic Proof

An induction on $n$ also works, using Pascal's rule to advance from row $n$ to row $n+1$. Both proofs are standard; the combinatorial one is the more direct explanation of why binomial coefficients appear.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `The General Term`,
    content: `
The term corresponding to a specific power of $b$ in the expansion appears often enough to deserve its own formula. The $(k+1)$-th term is`,
  contentAfterRule1: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

## Index Convention

The terms are numbered starting from $T_1 = \\binom{n}{0} a^n$ — the term with no $b$. Under this convention, the term containing $b^k$ is $T_{k+1}$, not $T_k$.

## Uses

The general term is the tool for problems that ask about one specific term rather than the whole expansion. Three standard problem types use it directly:

• Finding the coefficient of a specific power of one variable
• Identifying the middle term of the expansion
• Finding the term independent of a variable (when one of $a$ or $b$ involves that variable in the numerator and the other in the denominator)

## The Middle Term

When $n$ is even, the expansion has $n+1$ terms with a unique middle term`,
  contentAfterRule1AfterRule2: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

Its coefficient $\\binom{n}{n/2}$ is the maximum binomial coefficient in row $n$ — the entries grow from the edges toward the middle of each row of Pascal's triangle.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Special Cases`,
    content: `
Specific substitutions for $a$ and $b$ convert the theorem into useful identities.

## Setting $a = 1, b = 1$

@academic[formula_callout:Special Cases
$$(1+1)^n = 2^n = \\sum_{k=0}^{n} \\binom{n}{k}.$$]@

This is the algebraic counterpart of the row-sum identity from Pascal's triangle: the entries of row $n$ sum to $2^n$, which is also the number of subsets of an $n$-set.

## Setting $a = 1, b = -1$

@academic[formula_callout:Special Cases
$$(1-1)^n = 0 = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} \\quad \\text{for } n \\ge 1.$$]@

The alternating row sum is zero, which means the number of even-sized subsets of an $n$-set equals the number of odd-sized subsets.

## Setting $a = 1, b = x$

@academic[formula_callout:Special Cases
$$(1+x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k.$$]@


This is the form most commonly encountered in algebra. The right side is the generating function for the binomial coefficients of row $n$ — a polynomial whose coefficients encode the entire row.

Substituting a number for $x$ adds up the whole row with weights. With $x = 2$ the entries of row $n$ are weighted by $1, 2, 4, \\ldots$ and the total is $3^n$. With $x = 10$ they are weighted by $1, 10, 100, \\ldots$, the place values of decimal digits.

## Derived Identities

Operations on the polynomial form produce further identities. Differentiating $(1+x)^n$ with respect to $x$ and substituting $x = 1$ gives`,
  contentAfterRule3: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

Multiplying by $x$ and differentiating again, or integrating and substituting, produces a family of related sums. These substitutions are the standard route for converting algebraic facts about $(a+b)^n$ into combinatorial identities about binomial coefficients.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Binomial Expansion Notation`,
    lead: `The theorem's machinery in three marks: the sigma that folds an expansion into one expression, the term labels with their built-in shift, and the sum whose subscript is an equation.`,
    inherited: `$\\binom{n}{k}$ and the multinomial coefficient are owned by [binomial coefficient notation](!/combinatorics/binomial-coefficient#notation), $n!$ by [permutation notation](!/combinatorics/permutations#notation); the alternating $(-1)^k$ of **Special Cases** above is the device [solution sets](!/trigonometry/equations#notation) formalize.`,
    entries: [
      {
        id: 'sigma-bounds',
        tex: `$\\sum_{k=0}^{n}$`,
        read: `the sum as k runs from zero to n`,
        means: `The expansion compressor: capital sigma with its counter declared below and its stopping point above — $n + 1$ terms folded into one expression in **The Theorem** above. The letter is an operator, not a quantity.`,
        cases: `The counter $k$ is a bound (dummy) variable — the sum's value never mentions it, the same disappearing act as the [dummy variable of integration](!/calculus/integrals/definite#2); renaming $k$ to $j$ changes nothing.`,
        confusedWith: `A product of sigma and its neighbors. Nothing multiplies — everything to the right of the sigma sits inside its scope; how far the scope reaches is convention, and brackets settle any dispute.`,
      },
      {
        id: 'term-labels',
        tex: `$T_{k+1}$`,
        read: `the k-plus-first term`,
        means: `Term labels with a built-in shift: numbering starts at $T_1$ — the term with no $b$ — so the term containing $b^k$ is $T_{k+1}$, never $T_k$; the **Index Convention** of **The General Term** above.`,
        cases: `The middle term inherits the shift — even $n$ puts it at $T_{n/2+1}$; every "find the 7th term" problem is really a $k = 6$ computation, and writing that translation down first prevents the classic slip.`,
        confusedWith: `Zero-based counting. The exponent $k$ runs from $0$, the label $T$ from $1$ — two counters one step apart riding the same term; conflating them is the standard error of expansion problems.`,
      },
      {
        id: 'constrained-sum',
        tex: `$\\sum_{k_1 + \\cdots + k_r = n}$`,
        read: `the sum over all splittings of n`,
        means: `Summation with an equation for a subscript: the index set is every non-negative solution of $k_1 + \\cdots + k_r = n$ — one term per way of splitting $n$, as **The Multinomial Theorem** above deploys it.`,
        cases: `The constraint replaces bounds entirely — no corners, just a membership condition under the sigma, with extra conditions stacked beneath ($k_i \\geq 0$): a miniature [set-builder](!/set-theory/basics#2) doing index duty.`,
        confusedWith: `A single running index. No one counter exists here — the sum ranges over tuples; expanding it as if one $k$ walks from somewhere to $n$ produces phantom terms and misses most of the real ones.`,
      },
    ],
    symbolsHref: `/math-symbols/combinatorics`,
    symbolsLabel: `All combinatorics symbols`,
    parentHref: `/combinatorics`,
    parentLabel: `Combinatorics`,
  },

  obj4: {
    title: `The Multinomial Theorem`,
    content: `
The binomial theorem expands a sum of two terms raised to a power. When the base has more than two terms, the generalization is the multinomial theorem.

## Statement

For a non-negative integer $n$ and any values $x_1, x_2, \\ldots, x_r$,`,
  contentAfterRule4: `
@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

where the sum runs over all tuples $(k_1, k_2, \\ldots, k_r)$ of non-negative integers with $k_1 + k_2 + \\cdots + k_r = n$.

## The Coefficient

The coefficient is the [multinomial coefficient](!/combinatorics/binomial-coefficient#multinomial)

@academic[formula_callout:The Multinomial Theorem
$$\\binom{n}{k_1, k_2, \\ldots, k_r} = \\frac{n!}{k_1! \\, k_2! \\, \\cdots \\, k_r!},$$]@

which counts the number of ways to partition $n$ items into $r$ labeled groups of the specified sizes. The binomial theorem is the case $r = 2$: the coefficient $\\binom{n}{k, \\, n-k}$ collapses to the ordinary binomial coefficient $\\binom{n}{k}$.

## Number of Terms

The number of distinct terms in the multinomial expansion equals the number of tuples of non-negative integers summing to $n$, which is a [weak composition](!/combinatorics/combinations#weak) count:

@academic[formula_callout:The Multinomial Theorem
$$\\binom{n+r-1}{r-1}.$$]@

For the binomial case $r = 2$ this gives $\\binom{n+1}{1} = n+1$, matching the count from the binomial theorem.

@academic[pitfall,aside:true,width:35%:Counting n + 1 terms for three summands
Counting the terms of $(a + b + c)^3$ as $3 + 1 = 4$ carries the binomial count over to a base with three summands. With $r = 3$ the count is $\\binom{3 + 2}{2} = \\binom{5}{2} = 10$.
[Read more](!#pitfall-counting-n-1-terms-for-three-summands)]@

The count grows with both numbers in the problem: the exponent $n$ and the number of summands $r$. Each extra summand is one more letter that can take a share of the exponent, so the list of possible monomials lengthens quickly even for small powers. Collecting the terms of an expansion therefore starts with knowing how many distinct monomials to expect.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Worked Expansions`,
    content: `
Five worked examples covering the standard problem types.

## Full Expansion: $(x+2)^4$

Substitute $a = x$ and $b = 2$. The coefficients are row 4 of Pascal's triangle: $1, 4, 6, 4, 1$. The expansion is

@academic[formula_callout:Worked Expansions
$$(x+2)^4 = x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16.$$]@

@academic[pitfall,aside:true,width:35%:Writing b instead of its power
Using $2$ in every term instead of $2^k$ gives $x^4 + 8x^3 + 12x^2 + 8x + 2$. The term with $x^2$ takes $2^2 = 4$, so it is $6x^2(4) = 24x^2$, and the last term is $2^4 = 16$.
[Read more](!#pitfall-writing-b-instead-of-its-power)]@

Each term of the expansion is a product of three parts: a coefficient from row $4$, a power of $x$ that falls from $x^4$ to $x^0$, and a power of the second summand. In every term the two exponents add up to $4$. Checking that sum term by term is a quick way to confirm that no part of a term was left out.

## Expansion with Signs: $(2a - 3b)^3$

Substitute the first base as $2a$ and the second as $-3b$. Row 3 coefficients are $1, 3, 3, 1$:

@academic[formula_callout:Worked Expansions
$$(2a - 3b)^3 = (2a)^3 + 3(2a)^2(-3b) + 3(2a)(-3b)^2 + (-3b)^3.$$]@

Simplifying each term:

@academic[formula_callout:Worked Expansions
$$(2a - 3b)^3 = 8a^3 - 36a^2 b + 54a b^2 - 27 b^3.$$]@

The alternating signs come directly from the powers of $-3b$.

@academic[pitfall,aside:true,width:35%:Making every term after the first negative
Writing a minus before each later term gives $8a^3 - 36a^2 b - 54ab^2 - 27b^3$. The third term holds $(-3b)^2 = 9b^2$, which is positive, so it is $+54ab^2$.
[Read more](!#pitfall-making-every-term-after-the-first-negative)]@

The same approach works for any difference $(a - b)^n$: it is the sum $(a + (-b))^n$, so the coefficients are still row $n$ of Pascal's triangle. The second summand is carried into every term together with its sign, and each power of it is worked out before the term is simplified. Only the signs of the terms can differ from those of $(a + b)^n$.

## Single Coefficient: $x^5$ in $(1+x)^8$

The general term of $(1+x)^8$ is $T_{k+1} = \\binom{8}{k} x^k$. The coefficient of $x^5$ comes from $k = 5$:

@academic[formula_callout:Worked Expansions
$$\\binom{8}{5} = 56.$$]@

No need to expand the full polynomial.

## Term Independent of $x$ in $\\left(x + \\frac{1}{x}\\right)^{10}$

The general term is

@academic[formula_callout:Worked Expansions
$$T_{k+1} = \\binom{10}{k} x^{10-k} \\left(\\frac{1}{x}\\right)^k = \\binom{10}{k} x^{10 - 2k}.$$]@

The term is independent of $x$ when $10 - 2k = 0$, i.e. $k = 5$. The constant term is

@academic[formula_callout:Worked Expansions
$$\\binom{10}{5} = 252.$$]@

@academic[pitfall,aside:true,width:35%:Ignoring the power from 1/x
Solving $10 - k = 0$, from the first summand alone, gives $k = 10$ and the answer $1$; that term is $\\binom{10}{10} x^{-10}$, not a constant. With $\\left(\\frac{1}{x}\\right)^k$ included, $10 - 2k = 0$ gives $k = 5$ and $252$.
[Read more](!#pitfall-ignoring-the-power-from-1-x)]@

The same method finds the term with any chosen power of $x$. The exponent of $x$ in the general term, here $10 - 2k$, is set equal to the target power and solved for $k$. A solution that is not a whole number from $0$ to $10$ means that power does not appear in the expansion at all; for example, $x^3$ would need $k = 3.5$.

## Multinomial Expansion: $(a+b+c)^3$

The tuples $(k_1, k_2, k_3)$ of non-negative integers summing to 3 are: $(3,0,0)$, $(0,3,0)$, $(0,0,3)$, $(2,1,0)$, $(2,0,1)$, $(1,2,0)$, $(0,2,1)$, $(1,0,2)$, $(0,1,2)$, $(1,1,1)$. The corresponding coefficients are $1, 1, 1, 3, 3, 3, 3, 3, 3, 6$:

@academic[formula_callout:Worked Expansions
$$(a+b+c)^3 = a^3 + b^3 + c^3 + 3a^2 b + 3a^2 c + 3a b^2 + 3 b^2 c + 3a c^2 + 3 b c^2 + 6abc.$$]@

The number of terms, $\\binom{3+3-1}{3-1} = \\binom{5}{2} = 10$, matches the count of distinct monomials above.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Related Concepts`,
    content: `
• [Polynomials](!/algebra/polynomials) — polynomial identities, factoring, and the structure of expansions in algebra rest on the binomial theorem and its generalizations.

• [Binomial Distribution](!/probability/distributions/discrete/binomial) — the binomial distribution in probability is constructed directly from the binomial theorem; the probabilities of all possible outcome counts sum to $1$ by the substitution $a = p$, $b = 1-p$.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Binomial Theorem at a Glance`,
    content: `This summary gathers the structural facts about a power of a sum in ten rows. Each row names a fact with a line on where it comes from and a link to its section, states it, and gives an example.

It opens with the theorem, the number of terms in the expansion and the formula for a single term, counted from the term with no second variable. The coefficients are a row of Pascal's triangle and read the same in both directions, so an even power has one middle term with the largest coefficient and an odd power has two. The multinomial theorem extends all this to more than two summands and counts its terms, and a last row lists where the theorem appears.`,
    formulaSheetAfter: `Problems about one term need only the general term: fix the power asked for, solve for the index and evaluate a single coefficient. The whole expansion is needed only when every term is wanted, and then the row of Pascal's triangle supplies the coefficients.`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Six mistakes come up again and again when expanding powers with the binomial theorem. Five are marked where they happen in the sections above; the sixth, numbering the terms by the power of $b$, is the one the index convention in **The General Term** guards against. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    between: ``,
    after: `Each slip loses part of the general term $\\binom{n}{k} a^{n-k} b^k$. A squared sum keeps its middle terms, the $(k + 1)$-th term carries $b^k$, $b$ brings its own power and its own sign into every term, a summand such as $\\frac{1}{x}$ adds its power to the exponent, and three summands give $\\binom{n + 2}{2}$ terms, not $n + 1$. Substituting simple values, listing the first terms or the monomials, or putting $k$ back into the term catches each slip.`,
    link: '',
  },
  faq: {
    title: `Binomial Theorem FAQ`,
  },
};


 const introContent = {
  id: 'intro',
  title: `Where Counting Meets Algebra`,
  content: `
The [binomial coefficient](!/combinatorics/binomial-coefficient) was defined to count subsets — the number of $k$-element selections from an $n$-element set. The same coefficient also organizes the algebraic expansion of $(a+b)^n$, and the binomial theorem makes that organization explicit.

The connection is not a coincidence. When $(a+b)^n$ is written out as the product of $n$ copies of $(a+b)$, each term in the expansion is built by choosing either $a$ or $b$ from each factor and multiplying the choices together. A term of the form $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and the number of ways to make that choice is $\\binom{n}{k}$.

Counting subsets and expanding powers turn out to be the same problem viewed from two sides.
`,
};

// FAQ pass 2026-10-31: kept obj1. Rewrote obj2 to the page's T_{k+1}
// notation (it used r), obj3 from the even middle term (restated the h2 "The
// Middle Term") to the odd case (only in the at-a-glance table), and obj4 to
// say (-b)^k plainly, sectionId 3 -> 5 (Worked Expansions). Added the prime
// exponent and the powers of 11 (both only in fact boxes) and a missing power
// (one sentence under the term-independent-of-x example). The multinomial term
// count was left out: the h2 "Number of Terms" answers it.
const faqQuestions = {
  obj1: {
    question: "How many terms does the expansion of (a + b) to the n have?",
    answer: "One more than the exponent. The powers of the first term run from n down to zero, giving n plus one values in total, and each contributes exactly one term. Squaring gives three terms, cubing gives four. Terms only merge if the two parts happen to be equal, which the general form does not assume.",
    sectionId: "1"
  },
  obj2: {
    question: "How do you find one specific term without expanding everything?",
    answer: "Use the general term $T_{k+1} = \\binom{n}{k} a^{n-k} b^k$, which gives any term directly from its position. Be careful with indexing: term number $k + 1$ carries $b^k$, so asking for the fifth term means setting $k = 4$. Off-by-one errors here are among the most common mistakes in the topic.",
    sectionId: "2"
  },
  obj3: {
    question: "Does an expansion with an odd power have a middle term?",
    answer: "It has two. An odd $n$ gives an even number of terms, $n + 1$, so no single term sits in the middle; the two central ones are $T_{(n+1)/2}$ and $T_{(n+3)/2}$, and their coefficients are equal by symmetry. In $(a + b)^5$ they are $T_3 = 10a^3b^2$ and $T_4 = 10a^2b^3$. Only an even $n$ has one middle term, $T_{n/2+1}$.",
    sectionId: "7"
  },
  obj4: {
    question: "What happens to the signs when you expand (a − b) to the n?",
    answer: "They alternate, starting positive. Treating $a - b$ as $a + (-b)$ means each term carries $(-b)^k$, so the terms with odd powers of $b$ come out negative. The coefficients themselves are unchanged; only the signs differ from the sum case.",
    sectionId: "5"
  },
  obj5: {
    question: "Why are the middle coefficients of $(a + b)^p$ multiples of $p$ when $p$ is prime?",
    answer: "Because turning the $p$ factors around a circle sorts the choices into groups of exactly $p$. The coefficient $\\binom{p}{k}$ counts the ways to choose which $k$ factors supply a $b$. For $0 < k < p$ no choice is unchanged by a turn, and with $p$ prime each choice returns only after all $p$ turns, so the count is a multiple of $p$. Row $7$ reads $1, 7, 21, 35, 35, 21, 7, 1$; for $n = 4$ it fails, as $\\binom{4}{2} = 6$.",
    sectionId: "1"
  },
  obj6: {
    question: "Why do powers of 11 look like rows of Pascal's triangle?",
    answer: "Because $11^n = (1 + 10)^n$, which is row $n$ weighted by $1, 10, 100, \\ldots$, the place values of decimal digits. While every entry is a single digit, the row shows directly: $11^4 = 14641$ reads $1, 4, 6, 4, 1$. From row $5$ on, entries of $10$ or more carry into the next digit, so $11^5 = 161051$ hides the row $1, 5, 10, 10, 5, 1$.",
    sectionId: "3"
  },
  obj7: {
    question: "Can a power of x be missing from a binomial expansion?",
    answer: "Yes. In $\\left(x + \\frac{1}{x}\\right)^{10}$ the general term is $\\binom{10}{k} x^{10-2k}$, so only even powers from $x^{10}$ down to $x^{-10}$ occur. To test a power, set the exponent of $x$ equal to it and solve for $k$: $x^3$ needs $10 - 2k = 3$, so $k = 3.5$, which is not a whole number from $0$ to $10$. That power does not appear, so its coefficient is $0$.",
    sectionId: "5"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Binomial Theorem",
    "description": "Binomial theorem for expanding (a+b)^n: general term formula, special cases, multinomial generalization, combinatorial proof, and worked example expansions.",
    "url": "https://www.learnmathclass.com/combinatorics/binomial-theorem",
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
      "name": "Binomial Theorem"
    },
    "teaches": [
      "Binomial theorem statement for (a+b)^n",
      "Combinatorial and algebraic proofs of the binomial theorem",
      "General term formula for binomial expansions",
      "Special cases of the binomial theorem and derived identities",
      "Multinomial theorem as a generalization to multiple terms",
      "Finding specific coefficients, middle terms, and constant terms"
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
        "name": "Binomial Theorem",
        "item": "https://www.learnmathclass.com/combinatorics/binomial-theorem"
      }
    ]
  },

}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const beChoices = {
    kind: 'choices', n: 3,
    svgTitle: 'The 8 picks from (a + b)(a + b)(a + b), grouped by the number of b’s',
  };

  const conceptIntroFigures = {
    powersTable: ciPowersTable,
  };

  const demoUnits = {
    rowsum: demoUnitFrame({
      svg: pascalTriangleDiagrams.rowsum,
      caption: 'Row 4 sums to 16 = 2&#8308;',
      text: 'The whole of row 4 is highlighted and its entries total 16, which is the substitution a = b = 1 carried out in the array instead of in the algebra. Reading the same row as a count of subsets explains why the total is a power of two: each of the 4 items is independently either in or out. Highlight any row and watch its total double on the',
      href: '/combinatorics/visual-tools/pascal-triangle',
      linkText: 'Pascal&#8217;s triangle visualizer',
    }),
    multinomialP211: demoUnitFrame({
      svg: partitionIntoGroupsDiagrams.p211,
      caption: 'Four items into boxes of 2, 1 and 1',
      text: 'The coefficient of x&#8321;&#178;x&#8322;x&#8323; in (x&#8321; + x&#8322; + x&#8323;)&#8308; counts the ways to hand the 4 factors to three labelled groups: two factors give x&#8321;, one gives x&#8322;, one gives x&#8323;. Filling Box A with 2 of the 4 items, then Box B and Box C with 1 each, gives 4!/(2!&#183;1!&#183;1!) = 12 partitions, so the term is 12x&#8321;&#178;x&#8322;x&#8323;. Try other group sizes on the',
      href: '/combinatorics/visual-tools/partition',
      linkText: 'partition into groups visualizer',
    }),
    choicesN3: demoUnitFrame({
      svg: renderBinomialExpansion(beChoices),
      caption: 'Every pick, sorted by its b\'s',
      text: 'Multiplying out (a + b)(a + b)(a + b) means taking a or b from each of the three factors, 2 &#215; 2 &#215; 2 = 8 picks in all. Sort the picks by how many b&#8217;s they take: one pick has none, three have one, three have two, one has three. Each column is a set of positions chosen for the b&#8217;s, so its size is C(3, k), and all its picks multiply to the same a&#179;&#8315;&#7503;b&#7503; &#8212; which is why that binomial coefficient becomes the term&#8217;s coefficient.',
    }),
  };

  // BeforeAfter (obj5): the section's second worked example, a power of a difference expanded with its signs
  const differenceExpansionSteps = {
    header: {
      kicker: 'Binomial theorem',
      title: 'Expanding a power of a difference',
      lede: 'A difference is a sum with a negative second summand: the coefficients are still a row of Pascal\'s triangle, and the signs come from the powers of $-3b$.',
    },
    steps: [
      { id: 'power', label: 'Power of a difference', stamp: 'Before', expr: '$(2a - 3b)^3$',
        move: { label: 'Substitute into row 3', note: 'bases 2a and −3b, coefficients 1, 3, 3, 1' } },
      { id: 'terms', label: 'Term by term', expr: '$(2a)^3 + 3(2a)^2(-3b) + 3(2a)(-3b)^2 + (-3b)^3$',
        move: { label: 'Simplify each term', note: 'work out each power of −3b, sign included, before multiplying' } },
      { id: 'expanded', label: 'Expanded polynomial', stamp: 'After', expr: '$8a^3 - 36a^2 b + 54ab^2 - 27b^3$',
        detailsLabel: 'Why +54ab²?',
        detailsTitle: '',
        details: 'The third term holds $(-3b)^2 = 9b^2$, which is positive, so it is $+54ab^2$. Writing a minus before every term after the first gives the wrong $-54ab^2$.' },
    ],
  };
  // TheoremCard data (binomial-theorem-apply); every fact is from the section text
  const binomialApply = {
    header: { kicker: 'Binomial theorem', title: 'The Binomial Theorem, applied', lede: 'The statement, then the steps on $(a + b)^2$.' },
    theorem: {
      statement: 'For any non-negative integer $n$ and any values $a$ and $b$: $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$.',
      steps: [
        { label: 'Count the terms', text: '$n = 2$, so the expansion has $n + 1 = 3$ terms, indexed by $k = 0, 1, 2$.' },
        { label: 'Coefficients', text: 'Row $2$ of Pascal’s triangle: $\\binom{2}{0}, \\binom{2}{1}, \\binom{2}{2} = 1, 2, 1$.' },
        { label: 'Terms', hit: true, text: '$(a + b)^2 = a^2 + 2ab + b^2$.' },
        { label: 'Check', text: 'With $a = 2$ and $b = 3$: $4 + 12 + 9 = 25 = (2 + 3)^2$.' },
      ],
      misuse: { label: 'Dropping the middle terms',
        text: 'Writing $(a + b)^2$ as $a^2 + b^2$ keeps only the two end terms. With $a = 2$ and $b = 3$ that gives $4 + 9 = 13$, but $(2 + 3)^2 = 25$; the missing middle term is $2ab = 12$.' },
    },
  };
  // TheoremCard data (multinomial-theorem-apply); every fact is from the section text
  const multinomialApply = {
    header: { kicker: 'Multinomial theorem', title: 'The Multinomial Theorem', lede: 'The binomial theorem for a base with $r$ summands.' },
    theorem: {
      statement: '$(x_1 + \\cdots + x_r)^n = \\sum \\binom{n}{k_1, \\ldots, k_r} x_1^{k_1} \\cdots x_r^{k_r}$, the sum over all non-negative $k_1 + \\cdots + k_r = n$.',
      steps: [
        { label: 'The coefficient', text: '$\\binom{n}{k_1, \\ldots, k_r} = \\dfrac{n!}{k_1! \\cdots k_r!}$: the ways to partition $n$ items into $r$ labelled groups of the given sizes.' },
        { label: 'Binomial case', text: '$r = 2$: $\\binom{n}{k, \\, n-k}$ collapses to $\\binom{n}{k}$.' },
        { label: 'Number of terms', hit: true, text: '$\\binom{n + r - 1}{r - 1}$, the number of weak compositions of $n$ into $r$ parts; for $r = 2$ this is $n + 1$.' },
        { label: 'Example', text: '$(a + b + c)^3$: $r = 3$, so $\\binom{5}{2} = 10$ distinct terms.' },
      ],
      misuse: { label: 'Counting $n + 1$ terms for three summands',
        text: 'Counting the terms of $(a + b + c)^3$ as $3 + 1 = 4$ carries the binomial count over to a base with three summands. With $r = 3$ the count is $\\binom{3 + 2}{2} = \\binom{5}{2} = 10$.' },
    },
  };



  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-middle-terms', name: `Dropping the middle terms`, errorAt: 0,
        what: `The power of a sum is expanded as the sum of the powers, $(a + b)^n = a^n + b^n$. Only the two end terms of the expansion survive, and the $n - 1$ terms that mix $a$ and $b$ are lost.`,
        wrong: [`$(x + 3)^2 = x^2 + 9$.`],
        right: [`$(x + 3)^2 = \\binom{2}{0} x^2 + \\binom{2}{1} x \\cdot 3 + \\binom{2}{2} 3^2 = x^2 + 6x + 9$.`],
        why: `Powers do spread over products, $(ab)^n = a^n b^n$, and the same move looks just as natural for sums.`,
        check: `Substitute a number. With $x = 1$, $(1 + 3)^2 = 16$, while $1 + 9 = 10$ and $1 + 6 + 9 = 16$. Counting terms also catches it: the theorem gives $n + 1$ terms, and $a^n + b^n$ has only two.` },
      { id: 'using-the-power-of-b-as-the-term-number', name: `Using the power of b as the term number`, errorAt: 0,
        what: `A term asked for by its position is computed with $k$ equal to that position. Terms are numbered from $T_1$, the term with $b^0$, so the term number is always one more than the power of $b$.`,
        wrong: [`The 4th term of $(a + b)^{10}$ is taken as $\\binom{10}{4} a^6 b^4 = 210 a^6 b^4$.`],
        right: [`$T_4 = T_{3+1}$, so $k = 3$ and $T_4 = \\binom{10}{3} a^7 b^3 = 120 a^7 b^3$.`],
        why: `Two counters run side by side, the power $k$ starting from $0$ and the term number starting from $1$, and the formula $T_{k+1}$ hides the shift in a subscript.`,
        check: `List the first terms by their powers of $b$: $T_1$ has $b^0$, $T_2$ has $b^1$, $T_3$ has $b^2$ and $T_4$ has $b^3$.` },
      { id: 'counting-n-1-terms-for-three-summands', name: `Counting n + 1 terms for three summands`, errorAt: 0,
        what: `The number of terms of a multinomial expansion is taken from the binomial rule, $n + 1$, or from the number of products before like terms are collected, $r^n$.`,
        wrong: [`$(a + b + c)^3$ is said to have $3 + 1 = 4$ terms, or $3^3 = 27$ terms.`],
        right: [`The distinct monomials match the tuples $(k_1, k_2, k_3)$ of non-negative integers with $k_1 + k_2 + k_3 = 3$, and there are $\\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10$ of them. The $27$ products collect into these $10$ terms, as the coefficients show: $3 \\cdot 1 + 6 \\cdot 3 + 1 \\cdot 6 = 27$.`],
        why: `The rule $n + 1$ is learned first, for two summands, and is easy to reuse without asking where it came from. The count $r^n$ counts the choices from the factors before equal monomials are combined.`,
        check: `List the monomials by their exponent patterns. For $(a + b + c)^3$ the pattern $(3, 0, 0)$ can be arranged in $3$ ways, $(2, 1, 0)$ in $6$ ways and $(1, 1, 1)$ in $1$ way: $3 + 6 + 1 = 10$.` },
      { id: 'writing-b-instead-of-its-power', name: `Writing b instead of its power`, errorAt: 0,
        what: `In each term, the second summand is written once instead of being raised to the power $k$. The coefficients from Pascal's triangle are right, but every term from the third one on comes out wrong.`,
        wrong: [`$(x + 2)^4 = x^4 + 4x^3(2) + 6x^2(2) + 4x(2) + 2 = x^4 + 8x^3 + 12x^2 + 8x + 2$.`],
        right: [`$(x + 2)^4 = x^4 + 4x^3(2) + 6x^2(2^2) + 4x(2^3) + 2^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$.`],
        why: `When the second summand is a plain number, it is easy to treat it as part of the coefficient and copy it instead of raising it to a power.`,
        check: `The exponents in every term must add up to $n$. In $6x^2(2)$ they add up to $2 + 1 = 3$, not $4$. Substituting $x = 1$ also works: $(1 + 2)^4 = 81$, and $1 + 8 + 24 + 32 + 16 = 81$, while $1 + 8 + 12 + 8 + 2 = 31$.` },
      { id: 'making-every-term-after-the-first-negative', name: `Making every term after the first negative`, errorAt: 0,
        what: `In the expansion of a difference, a minus sign is written before every term after the first. The sign belongs to the second summand, so it is raised to the power $k$ along with it, and every even power makes it positive.`,
        wrong: [`$(2a - 3b)^3 = 8a^3 - 36a^2 b - 54ab^2 - 27b^3$.`],
        right: [`The terms carry $(-3b)^0 = 1$, $(-3b)^1 = -3b$, $(-3b)^2 = 9b^2$ and $(-3b)^3 = -27b^3$, so $(2a - 3b)^3 = 8a^3 - 36a^2 b + 54ab^2 - 27b^3$.`],
        why: `The minus sign in the base is read as an operation between terms rather than as part of the second summand $-3b$.`,
        check: `Substitute values. With $a = b = 1$, $(2 - 3)^3 = -1$. The correct expansion gives $8 - 36 + 54 - 27 = -1$, while the all-minus version gives $8 - 36 - 54 - 27 = -109$.` },
      { id: 'ignoring-the-power-from-1-x', name: `Ignoring the power from 1/x`, errorAt: 0,
        what: `To find the term independent of $x$, only the power of $x$ from the first summand is set to zero. The second summand $\\frac{1}{x}$ contributes a power of $x$ as well, namely $x^{-k}$.`,
        wrong: [`In $\\left(x + \\frac{1}{x}\\right)^{10}$, the condition $10 - k = 0$ gives $k = 10$, and the constant term is reported as $\\binom{10}{10} = 1$.`],
        right: [`The general term is $\\binom{10}{k} x^{10-k} x^{-k} = \\binom{10}{k} x^{10-2k}$. Setting $10 - 2k = 0$ gives $k = 5$, and the constant term is $\\binom{10}{5} = 252$.`],
        why: `The power of $x$ in $a^{n-k}$ is the visible one, and $\\left(\\frac{1}{x}\\right)^k$ does not look like a power of $x$ until it is rewritten as $x^{-k}$.`,
        check: `Put the $k$ found back into the term. For $k = 10$ the term is $x^0 \\cdot x^{-10} = x^{-10}$, which still depends on $x$; for $k = 5$ it is $x^5 \\cdot x^{-5} = 1$, times $\\binom{10}{5} = 252$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table capstoneTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Concept', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'example', label: 'Example', kind: 'example' },
    ],
    rows: [
      { name: 'The theorem', formula: '$\\displaystyle (a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$', example: '$(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3$',
        sub: 'Each term counts the ways to take $b$ from $k$ of the $n$ factors, as [the theorem](!#1) proves.' },
      { name: 'Number of terms', formula: 'exactly $n + 1$, one for each $k$ from $0$ to $n$', example: '$(a + b)^5$ has $6$ terms',
        sub: 'The index $k$ runs from $0$ through $n$, as [the theorem](!#1) notes.' },
      { name: 'General term', formula: '$\\displaystyle T_{k+1} = \\binom{n}{k} a^{n-k} b^k$; indexing starts at $T_1 = a^n$', example: '$T_3$ in $(a + b)^4$ is $\\displaystyle \\binom{4}{2} a^2b^2 = 6a^2b^2$',
        sub: 'The term with $b^k$ is $T_{k+1}$, not $T_k$, as [the general term](!#2) explains.' },
      { name: 'Coefficients = Pascal row', formula: "the $n + 1$ coefficients are row $n$ of [Pascal's triangle](!/combinatorics/binomial-coefficient)", example: '$(a + b)^4$: $1, 4, 6, 4, 1$',
        sub: 'A row of the triangle reads as the row of coefficients of the expansion ([the theorem](!#1)).' },
      { name: 'Coefficient symmetry', formula: '$\\displaystyle \\binom{n}{k} = \\binom{n}{n-k}$; each row reads the same forwards and backwards', example: '$1, 4, 6, 4, 1$ is palindromic',
        sub: 'Each coefficient equals its partner the same distance from the other end of [the coefficient row](!#1).' },
      { name: 'Middle term (n even)', formula: '$\\displaystyle T_{n/2 + 1} = \\binom{n}{n/2} a^{n/2} b^{n/2}$, one middle term with the largest coefficient', example: '$(a + b)^6$: $T_4 = 20a^3b^3$',
        sub: 'The coefficients grow from the edges toward the middle, as [the middle term](!#2) explains.' },
      { name: 'Middle terms (n odd)', formula: 'two middle terms $T_{(n+1)/2}$ and $T_{(n+3)/2}$ with equal coefficients', example: '$(a + b)^5$: $T_3$ and $T_4$, both with coefficient $10$',
        sub: 'An odd power gives an even number of terms, so two share the middle; see [the general term](!#2).' },
      { name: 'Multinomial generalization', formula: '$\\displaystyle (x_1 + x_2 + \\cdots + x_r)^n$ $\\displaystyle = \\sum_{\\substack{k_1 + \\cdots + k_r = n \\\\ k_i \\ge 0}} \\binom{n}{k_1, \\ldots, k_r}$ $x_1^{k_1} x_2^{k_2} \\cdots x_r^{k_r}$', example: '$(a + b + c)^3$: $10$ distinct monomials',
        sub: 'The sum runs over every way to share the exponent $n$ among the $r$ summands, as [the multinomial theorem](!#4) states.' },
      { name: 'Multinomial term count', formula: '$\\displaystyle \\binom{n+r-1}{r-1}$ distinct monomials, a weak-composition count', example: '$(a + b + c)^3$: $\\displaystyle \\binom{5}{2} = 10$',
        sub: 'For $r = 2$ it gives $n + 1$, matching the binomial count ([the multinomial theorem](!#4)).' },
      { name: 'Where it appears', formula: "polynomial expansions, the binomial distribution with $a = p$ and $b = 1 - p$, and Newton's generalized binomial series for non-integer $n$", example: '$(p + (1 - p))^n = 1$ sums all binomial probabilities',
        sub: 'Algebra and probability both build on the theorem, as [related concepts](!#6) shows.' },
    ],
  };

   return {
      props:{
        pageTheorems,
    formulaSummaryData,
    pitfallData,
      multinomialApply,
      binomialApply,
    demoUnits,
    conceptIntroFigures,
    differenceExpansionSteps,
         sectionsContent,
         introContent,
         obj3Table,
         obj5Table,
         capstoneTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Binomial Theorem Formula, Proof, Examples | Learn Math Class",
        description: "Binomial theorem for expanding (a+b)^n: general term formula, special cases, multinomial generalization, combinatorial proof, and worked example expansions.",
        keywords: keyWords.join(", "),
        url: "/combinatorics/binomial-theorem",
         name: "Binomial Theorem"
      },
        
       }
    }
   }

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, VennRegions }

export default function BinomialTheoremPage({ pageTheorems,  formulaSummaryData, pitfallData,multinomialApply, binomialApply, seoData, sectionsContent, introContent, obj3Table, obj5Table, capstoneTable, faqQuestions, schemas, demoUnits, differenceExpansionSteps, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Multiplying out (a + b)² is quick; (a + b)¹⁰ by hand is not. Is there a pattern?`,
        content: [
          `Expand the first few powers and look only at the numbers in front of each term.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The coefficients of the first few powers form the rows of Pascal's triangle.`,
        content: [
          ciTable('powersTable'),
          `Each row of coefficients comes from the row above by adding neighbours: $1, 3, 3, 1$ gives $1, 4, 6, 4, 1$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The coefficient of aⁿ⁻ᵏbᵏ counts the ways to pick the k factors that supply a b.`,
        content: [
          `## Combinatorial Proof`,
          `Write $(a+b)^n$ as the product`,
          `@academic[formula_callout:The Theorem
$$\\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n \\text{ factors}}.$$]@`,
          `Expanding the product means forming every possible term by choosing either $a$ or $b$ from each factor and multiplying the selections. A term equal to $a^{n-k} b^k$ arises whenever exactly $k$ of the $n$ factors contribute a $b$, and there are $\\binom{n}{k}$ ways to make that selection. Summing over all $k$ gives the theorem.`,
          <div key={'unit-choicesN3'} dangerouslySetInnerHTML={{ __html: demoUnits.choicesN3 }} />,
          `The coefficients 1, 3, 3, 1 are row 3 of Pascal's triangle; with four factors the same sorting gives 1, 4, 6, 4, 1.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **binomial theorem** expands any whole-number power of a sum, with [binomial coefficients](!/combinatorics/definitions#binomial_coefficient) as the coefficients: $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$.`,
        formula: [
          `For any non-negative integer $n$ and any values $a$ and $b$,`,
          <Theorem key={'thm-binomial-theorem'} id="binomial-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@`,
          <Theorem key={'thm-binomial-expansion-term-count'} id="binomial-expansion-term-count" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ],
        footer: `So $(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$, with coefficients $\\binom{4}{0}, \\ldots, \\binom{4}{4} = 1, 4, 6, 4, 1$.`,
      },
      {
        id: 'kind',
        lead: `The theorem joins algebra and counting.`,
        content: [
          `The coefficients $\\binom{n}{0}, \\binom{n}{1}, \\ldots, \\binom{n}{n}$ are precisely the entries of row $n$ of Pascal's triangle — so the row of the triangle reads as the row of coefficients in the expansion. The $\\sum$ summation sign and the rest of the theorem's notation are collected among the [combinatorics symbols](!/math-symbols/combinatorics).`,
          `This is a [double counting](!/combinatorics/counting-principles#double) argument in its purest form: the product $(a+b)^n$, viewed both as an algebraic expression and as an enumeration of choice-sequences, has the same value either way.`,
          `@academic[punchline:Each coefficient of $(a + b)^n$ counts the ways to choose which factors supply the $b$'s.]@`,
          `## Algebraic Proof`,
          `An induction on $n$ also works, using Pascal's rule to advance from row $n$ to row $n+1$. Both proofs are standard; the combinatorial one is the more direct explanation of why binomial coefficients appear.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The middle terms are the heart of the expansion, not a detail.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Dropping the middle terms
Writing $(a + b)^2$ as $a^2 + b^2$ keeps only the two end terms. With $a = 2$ and $b = 3$ that gives $4 + 9 = 13$, but $(2 + 3)^2 = 25$; the missing middle term is $2ab = 12$.
[Read more](!#pitfall-dropping-the-middle-terms)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the general term, special cases, notation, the multinomial theorem, worked expansions and related concepts.`,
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
          <DiagramFrame
            key={'obj1-theorem'}
            id="binomial-theorem-apply"
            title="The Binomial Theorem, applied"
            source="/combinatorics/binomial-theorem"
            before={`The theorem used as a procedure, on the smallest case that already shows the trap.`}
            after={`Row $n$ of Pascal’s triangle supplies the coefficients; the exponents of $a$ fall as those of $b$ rise.`}
          >
            <TheoremCard data={binomialApply} variant="apply" theme={theoremTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-binomial-general-term'} id="binomial-general-term" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <Theorem key={'thm-binomial-middle-term'} id="binomial-middle-term" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1AfterRule2,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a specific term in a binomial expansion](!/combinatorics/methods/specific-binomial-term) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-weighted-binomial-sum'} id="weighted-binomial-sum" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule3,
          <DiagramFrame
            key={'feature-matrix-binomial-theorem-special-cases-matrix'}
            id="binomial-theorem-special-cases-matrix"
            title="Special Cases"
            source="/combinatorics/binomial-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
                  <div key={'unit-rowsum'} dangerouslySetInnerHTML={{ __html: demoUnits.rowsum }} />,
          `The other substitutions work the same way: each one turns a free choice of a and b into a statement about the coefficients themselves.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-multinomial-theorem'} id="multinomial-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule4,
          <div key={'unit-multinomialP211'} dangerouslySetInnerHTML={{ __html: demoUnits.multinomialP211 }} />,
          `With only two boxes, of sizes k and n - k, the same count is the binomial coefficient: the binomial theorem is the two-group case.`,
          <DiagramFrame
            key={'obj4-theorem'}
            id="multinomial-theorem-apply"
            title="The Multinomial Theorem, applied"
            source="/combinatorics/binomial-theorem"
            before={`The theorem as a procedure: read the coefficient, count the terms, and check the binomial case falls out.`}
            after={`Each extra summand is one more letter that can take a share of the exponent, so the number of terms grows with $r$ as well as with $n$.`}
          >
            <TheoremCard data={multinomialApply} variant="apply" theme={theoremTheme} />
          </DiagramFrame>,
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
            sheet={combinatoricsNotationSheet}
            current={'/combinatorics/binomial-theorem'}
          />,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-binomial-theorem-worked-expansions-matrix'}
            id="binomial-theorem-worked-expansions-matrix"
            title="Worked Expansions"
            source="/combinatorics/binomial-theorem"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj5-diagram'}
            id="difference-expansion-steps"
            title="Expanding (2a − 3b)³"
            source="/combinatorics/binomial-theorem"
            before={"The second worked example of this section, (2a − 3b)³, one move at a time. Watch where each sign comes from."}
            after={"Odd powers of $-3b$ are negative and even powers positive, so the signs alternate. Any $(a - b)^n$ works the same way: it is $(a + (-b))^n$, with the coefficients from row $n$."}
          >
            <BeforeAfter
              data={differenceExpansionSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to expand a binomial power](!/combinatorics/methods/binomial-expansion) →@`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="binomial-theorem-pitfalls"
            title="Common pitfalls with the binomial theorem"
            source="/combinatorics/binomial-theorem"
            after={sectionsContent.pitfalls.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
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
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'formula-summary'}
            id="binomial-theorem-formula-summary"
            title="Binomial theorem formulas"
            source="/combinatorics/binomial-theorem"
            related={{ href: '/combinatorics/formulas', label: 'All combinatorics formulas' }}
            after={sectionsContent.obj7.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Binomial Theorem</h1>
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