// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj8 comparison, obj9 aggregation, obj11 summary capstone)

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){
// const keyWords = [
//   "vector space axioms",
//   "ten axioms vector space",
//   "vector space definition",
//   "closure addition scalar multiplication",
//   "field of scalars",
//   "polynomial vector space",
//   "matrix vector space",
//   "function space",
//   "vector space non-examples",
//   "consequences axioms",
//   "real complex vector space",
//   "Rn vector space axioms",
//   "zero vector axiom",
//   "additive inverse axiom"
// ]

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


// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj2 — aggregation: the ten axioms (reference card)
// const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">#</th>
//       <th style="${tableHeaders.aggregation}">Axiom</th>
//       <th style="${tableHeaders.aggregation}">Statement</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Closure under addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>u</b> + <b>v</b> ∈ V</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Commutativity of addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>u</b> + <b>v</b> = <b>v</b> + <b>u</b></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Associativity of addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(<b>u</b> + <b>v</b>) + <b>w</b> = <b>u</b> + (<b>v</b> + <b>w</b>)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Zero vector exists</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">there exists <b>0</b> ∈ V such that <b>v</b> + <b>0</b> = <b>v</b> for every <b>v</b></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Additive inverse exists</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">for every <b>v</b>, there exists −<b>v</b> ∈ V such that <b>v</b> + (−<b>v</b>) = <b>0</b></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">6</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Closure under scalar multiplication</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>v</b> ∈ V</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">7</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Associativity of scalars</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(d<b>v</b>) = (cd)<b>v</b></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">8</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Distributivity over vector addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c(<b>u</b> + <b>v</b>) = c<b>u</b> + c<b>v</b></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">9</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Distributivity over scalar addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(c + d)<b>v</b> = c<b>v</b> + d<b>v</b></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">10</td>
//       <td style="padding: 12px 15px; color: #34495e;">Multiplicative identity</td>
//       <td style="padding: 12px 15px; color: #34495e;">1<b>v</b> = <b>v</b></td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — comparison: non-examples and which axiom each one violates
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Candidate set &amp; operations</th>
//       <th style="${tableHeaders.comparison}">Axiom(s) that fail</th>
//       <th style="${tableHeaders.comparison}">Why</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomials of degree exactly n; usual addition and scaling</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closure under addition (axiom 1)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">leading terms can cancel: (x² + x) + (−x² + 3) = x + 3, which has degree 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive real numbers; ordinary addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero vector (axiom 4)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no positive z satisfies x + z = x for all positive x</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝ² with (u₁, u₂) ⊕ (v₁, v₂) = (u₁ + v₁, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distributivity over vector addition (axiom 8)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the second component is always destroyed; c(<b>u</b> + <b>v</b>) ≠ c<b>u</b> + c<b>v</b> in general</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A line in ℝ² that does not pass through the origin; usual operations</td>
//       <td style="padding: 12px 15px; color: #34495e;">zero vector (axiom 4) and closure under addition (axiom 1)</td>
//       <td style="padding: 12px 15px; color: #34495e;">the line excludes <b>0</b>, and the sum of two points on the line generally falls off the line</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — aggregation: consequences provable from the axioms
// const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Consequence</th>
//       <th style="${tableHeaders.aggregation}">Statement</th>
//       <th style="${tableHeaders.aggregation}">Proof sketch</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero scalar annihilates</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0<b>v</b> = <b>0</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0<b>v</b> = (0 + 0)<b>v</b> = 0<b>v</b> + 0<b>v</b>; add −(0<b>v</b>) to both sides</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero vector annihilates</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>0</b> = <b>0</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>0</b> = c(<b>0</b> + <b>0</b>) = c<b>0</b> + c<b>0</b>; cancel one copy</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negation by −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1)<b>v</b> = −<b>v</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>v</b> + (−1)<b>v</b> = 1<b>v</b> + (−1)<b>v</b> = (1 + (−1))<b>v</b> = 0<b>v</b> = <b>0</b></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">No zero divisors</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>v</b> = <b>0</b> ⟹ c = 0 or <b>v</b> = <b>0</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if c ≠ 0, multiply both sides by 1/c to get <b>v</b> = <b>0</b></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Uniqueness</td>
//       <td style="padding: 12px 15px; color: #34495e;">the zero vector and each additive inverse are unique</td>
//       <td style="padding: 12px 15px; color: #34495e;">assume two candidates exist; the axioms force them to coincide</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary capstone: how the axioms instantiate in each canonical space
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Vector space</th>
//       <th style="${tableHeaders.summary}">What &quot;vectors&quot; are</th>
//       <th style="${tableHeaders.summary}">Operations</th>
//       <th style="${tableHeaders.summary}">Zero vector</th>
//       <th style="${tableHeaders.summary}">Additive inverse of <b>v</b></th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ordered n-tuples (v₁, …, vₙ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry-by-entry addition and scaling</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 0, …, 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−v₁, …, −vₙ)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫ₙ (polynomials of degree ≤ n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₀ + a₁x + ⋯ + aₙxⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combine like terms; scale every coefficient</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero polynomial (all coefficients 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negate every coefficient</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝᵐˣⁿ (real m × n matrices)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n grids of real entries</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry-by-entry addition and scaling</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero matrix O (every entry 0)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negate every entry</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">C[a, b] (continuous functions on [a, b])</td>
//       <td style="padding: 12px 15px; color: #34495e;">continuous functions f : [a, b] → ℝ</td>
//       <td style="padding: 12px 15px; color: #34495e;">pointwise: (f + g)(x) = f(x) + g(x), (cf)(x) = c · f(x)</td>
//       <td style="padding: 12px 15px; color: #34495e;">the function z(x) = 0 for all x</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−f)(x) = −f(x)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Idea of Abstraction`,
// //     content: `[Vectors](!/linear-algebra/vectors) in $\\mathbb{R}^n$ can be added entry by entry and scaled by real numbers. Polynomials can be added and scaled. [Matrices](!/linear-algebra/matrix) can be added and scaled. Continuous functions on an interval can be added and scaled. In each case, the same algebraic patterns appear: addition is commutative and associative, scaling distributes over sums, a zero element absorbs addition, and scaling by $1$ leaves every object unchanged.

// // A vector space is the formal extraction of these patterns. Rather than proving results separately for columns, polynomials, matrices, and functions, the axioms identify the common thread. Anything proved from the axioms alone — and that includes the entire theory of [linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), [basis](!/linear-algebra/vector-spaces), and [dimension](!/linear-algebra/vector-spaces/dimension) — holds in every setting where the axioms are satisfied.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The Ten Axioms`,
// //     content: `A vector space over a field $\\mathbb{F}$ is a set $V$ together with two operations — vector addition ($\\mathbf{u} + \\mathbf{v}$) and scalar multiplication ($c\\mathbf{v}$) — satisfying the following ten axioms. For all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ and all scalars $c, d \\in \\mathbb{F}$:

// // ## Addition Axioms

// // Closure under addition: $\\mathbf{u} + \\mathbf{v} \\in V$.

// // Commutativity: $\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$.

// // Associativity: $(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$.

// // Zero vector: there exists an element $\\mathbf{0} \\in V$ such that $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$ for every $\\mathbf{v} \\in V$.

// // Additive inverse: for every $\\mathbf{v} \\in V$, there exists $-\\mathbf{v} \\in V$ such that $\\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$.

// // ## Scalar Multiplication Axioms

// // Closure under scalar multiplication: $c\\mathbf{v} \\in V$.

// // Associativity of scalars: $c(d\\mathbf{v}) = (cd)\\mathbf{v}$.

// // Distributivity over vector addition: $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$.

// // Distributivity over scalar addition: $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$.

// // Multiplicative identity: $1\\mathbf{v} = \\mathbf{v}$.

// // A set satisfying all ten is a vector space. A set violating even one is not.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `The Field of Scalars`,
// //     content: `The scalars in a vector space come from a field — a set where addition, subtraction, multiplication, and division (by nonzero elements) all work and satisfy the standard arithmetic laws. The real numbers $\\mathbb{R}$ and the [complex numbers](!/complex-numbers) $\\mathbb{C}$ are the two fields that appear most often in linear algebra.

// // A vector space over $\\mathbb{R}$ is called a real vector space. A vector space over $\\mathbb{C}$ is called a complex vector space. The choice of field determines what scalars are available for multiplication, and this affects the structure of the space. For instance, every real [symmetric](!/linear-algebra/matrix/types) matrix has real [eigenvalues](!/linear-algebra/eigen), but a general real matrix may have complex eigenvalues — a phenomenon visible only when the scalar field extends from $\\mathbb{R}$ to $\\mathbb{C}$.

// // On this site, the scalar field is $\\mathbb{R}$ unless explicitly stated otherwise. The axioms and definitions carry over to $\\mathbb{C}$ without modification.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `The Standard Example: Rⁿ`,
// //     content: `The most concrete vector space is $\\mathbb{R}^n$, the set of all ordered $n$-tuples of real numbers:

// // $$\\mathbb{R}^n = \\{(v_1, v_2, \\dots, v_n) : v_i \\in \\mathbb{R}\\}$$

// // Addition and scalar multiplication are defined entry by entry:

// // $$(u_1, \\dots, u_n) + (v_1, \\dots, v_n) = (u_1 + v_1, \\dots, u_n + v_n)$$

// // $$c(v_1, \\dots, v_n) = (cv_1, \\dots, cv_n)$$

// // All ten axioms hold. Closure is immediate — sums and scalar products of $n$-tuples are $n$-tuples. Commutativity and associativity of vector addition follow from commutativity and associativity of real number addition applied to each component. The zero vector is $(0, 0, \\dots, 0)$, and the additive inverse of $(v_1, \\dots, v_n)$ is $(-v_1, \\dots, -v_n)$. The scalar multiplication axioms all reduce to properties of real number arithmetic applied entry by entry.

// // This is the vector space that underlies coordinate geometry, [matrix](!/linear-algebra/matrix) algebra, and nearly every computational method in linear algebra. Every finite-dimensional real vector space is isomorphic to $\\mathbb{R}^n$ for some $n$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Polynomial Spaces`,
// //     content: `The set $\\mathcal{P}_n$ of all polynomials of degree at most $n$ is a vector space under ordinary polynomial addition and scalar multiplication. A typical element is $a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$ with real coefficients.

// // Addition combines like terms: $(a_0 + a_1 x) + (b_0 + b_1 x) = (a_0 + b_0) + (a_1 + b_1)x$. Scalar multiplication scales every coefficient: $c(a_0 + a_1 x) = ca_0 + ca_1 x$. The zero vector is the zero polynomial (all coefficients zero). The additive inverse of $p(x) = a_0 + a_1 x + \\cdots + a_n x^n$ is $-p(x) = -a_0 - a_1 x - \\cdots - a_n x^n$.

// // Closure under addition holds because adding two polynomials of degree at most $n$ produces a polynomial of degree at most $n$ — the degree cannot increase beyond $n$. All other axioms follow from the corresponding properties of real number arithmetic applied to coefficients. The space has [dimension](!/linear-algebra/vector-spaces/dimension) $n + 1$, with the monomial [basis](!/linear-algebra/vector-spaces) $\\{1, x, x^2, \\dots, x^n\\}$.

// // The set $\\mathcal{P}$ of all polynomials (with no degree restriction) is also a vector space, but it is infinite-dimensional: no finite set of polynomials can span it, because any finite set has a maximum degree that limits which polynomials are reachable.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Matrix Spaces`,
// //     content: `The set $\\mathbb{R}^{m \\times n}$ of all $m \\times n$ real [matrices](!/linear-algebra/matrix) is a vector space with entry-by-entry [operations](!/linear-algebra/matrix/operations). Addition adds corresponding entries, and scalar multiplication scales every entry by the same scalar.

// // The zero vector is the $m \\times n$ zero matrix $O$. The additive inverse of $A = (a_{ij})$ is $-A = (-a_{ij})$. All ten axioms reduce to the corresponding properties of real number arithmetic applied to each of the $mn$ entries independently.

// // This space has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, each with a single $1$ in position $(i,j)$ and zeros elsewhere. Every matrix is a unique linear combination of these basis elements, with the matrix entries as coefficients.

// // The fact that matrices form a vector space means that the concepts of linear independence, span, and basis apply to sets of matrices — not just to column vectors. For example, the set $\\{I, A, A^2\\}$ might be independent or dependent in $\\mathbb{R}^{n \\times n}$, depending on the specific matrix $A$, and answering this question uses exactly the same abstract framework as for vectors in $\\mathbb{R}^n$.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Function Spaces`,
// //     content: `The set $C[a, b]$ of all continuous real-valued functions on the interval $[a, b]$ is a vector space with pointwise operations:

// // $$(f + g)(x) = f(x) + g(x), \\qquad (cf)(x) = c \\cdot f(x)$$

// // The zero vector is the function that is identically zero: $z(x) = 0$ for all $x \\in [a, b]$. The additive inverse of $f$ is $-f$, defined by $(-f)(x) = -f(x)$.

// // The axioms hold because the sum of two continuous functions is continuous (closure), real-number addition is commutative and associative (so pointwise addition inherits these properties), and the distributive laws follow from ordinary scalar arithmetic applied at each point $x$.

// // This space is infinite-dimensional. A more structured example is the solution space of a homogeneous linear ordinary differential equation. The set of all solutions to $y'' + py' + qy = 0$ (with continuous coefficients $p, q$) forms a vector space of dimension $2$: the superposition principle guarantees that any linear combination of solutions is again a solution, and the existence-uniqueness theorem guarantees that two independent solutions suffice to generate every solution.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Non-Examples`,
// //     content: `The axioms are genuine constraints, not automatic properties. Several natural-looking sets fail them.

// // The set of polynomials of degree exactly $n$ is not a vector space. Adding two polynomials of degree $n$ can cancel the leading terms — for instance, $(x^2 + x) + (-x^2 + 3) = x + 3$, which has degree $1$, not $2$. Closure under addition fails.

// // The set of positive real numbers with ordinary addition is not a vector space. There is no zero element: no positive real number $z$ satisfies $x + z = x$ for all positive $x$.

// // The set $\\mathbb{R}^2$ can be equipped with non-standard operations that violate the axioms. Defining "addition" by $(u_1, u_2) \\oplus (v_1, v_2) = (u_1 + v_1, 0)$ fails to produce a vector space — the second component is always destroyed, and the distributive law $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$ breaks.

// // A line in $\\mathbb{R}^2$ that does not pass through the origin is not a [subspace](!/linear-algebra/vector-spaces/subspaces): it does not contain $\\mathbf{0}$, and adding two points on the line generally produces a point not on the line. These failures are useful — they confirm that the axioms distinguish genuine vector spaces from imposters.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Immediate Consequences of the Axioms`,
// //     content: `Several useful facts follow from the ten axioms alone. They are not additional assumptions but provable theorems.

// // Scaling any vector by zero gives the zero vector: $0\\mathbf{v} = \\mathbf{0}$. The proof uses distributivity: $0\\mathbf{v} = (0 + 0)\\mathbf{v} = 0\\mathbf{v} + 0\\mathbf{v}$, and adding $-(0\\mathbf{v})$ to both sides gives $\\mathbf{0} = 0\\mathbf{v}$.

// // Scaling the zero vector by any scalar gives the zero vector: $c\\mathbf{0} = \\mathbf{0}$. The argument is similar: $c\\mathbf{0} = c(\\mathbf{0} + \\mathbf{0}) = c\\mathbf{0} + c\\mathbf{0}$.

// // Scaling by $-1$ produces the additive inverse: $(-1)\\mathbf{v} = -\\mathbf{v}$. This follows from $\\mathbf{v} + (-1)\\mathbf{v} = 1\\mathbf{v} + (-1)\\mathbf{v} = (1 + (-1))\\mathbf{v} = 0\\mathbf{v} = \\mathbf{0}$.

// // If $c\\mathbf{v} = \\mathbf{0}$, then $c = 0$ or $\\mathbf{v} = \\mathbf{0}$. A nonzero scalar cannot annihilate a nonzero vector — there are no zero divisors in a vector space.

// // The zero vector is unique, and the additive inverse of each vector is unique. Both proofs are short exercises from the axioms. These facts ensure that the algebraic structure is well-defined and free of ambiguity.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Why Axioms Matter`,
// //     content: `Working from axioms rather than from specific examples is the mechanism that makes linear algebra so broadly applicable.

// // Every theorem about [linear independence](!/linear-algebra/vector-spaces/linear-independence) applies to vectors in $\\mathbb{R}^n$, to polynomials in $\\mathcal{P}_n$, to matrices in $\\mathbb{R}^{m \\times n}$, and to functions in $C[a, b]$. Every theorem about [span](!/linear-algebra/vector-spaces/span) and [basis](!/linear-algebra/vector-spaces) applies identically in all these settings. The rank-nullity theorem, the theory of [subspaces](!/linear-algebra/vector-spaces/subspaces), the classification by [dimension](!/linear-algebra/vector-spaces/dimension) — none of these need to be reproved when the objects change from column vectors to polynomials.

// // The axioms also make clear what is not a vector space. Attempting to apply basis theory, dimension counting, or rank arguments to a set that fails the axioms produces nonsense. Checking the axioms first is a prerequisite for using any of the tools of linear algebra.

// // The ten axioms are not arbitrary — they are the minimal set of conditions that support the concepts of independence, span, and basis. Every axiom is used in at least one proof along the way from the definition of a vector space to the classification theorem that says two spaces are isomorphic if and only if they have the same dimension.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj11: {
// //     title: `Summary: How the Axioms Instantiate`,
// //     content: `The ten axioms describe an abstract structure; the canonical examples make that structure concrete. The table below collects the four standard vector spaces side by side, naming what the role of "vector" is in each, the addition and scaling rules that satisfy the axioms, the specific element that serves as the zero vector, and the recipe for the additive inverse. Reading across each row instantiates the abstract axioms in a single specific space; reading down each column shows the same axiomatic ingredient taking different concrete forms.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj8 comparison, obj9 aggregation, obj11 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Idea of Abstraction`,
//     content: `[Vectors](!/linear-algebra/vectors) in $\\mathbb{R}^n$ can be added entry by entry and scaled by real numbers. Polynomials can be added and scaled. [Matrices](!/linear-algebra/matrix) can be added and scaled. Continuous functions on an interval can be added and scaled. In each case, the same algebraic patterns appear: addition is commutative and associative, scaling distributes over sums, a zero element absorbs addition, and scaling by $1$ leaves every object unchanged.

// A vector space is the formal extraction of these patterns. Rather than proving results separately for columns, polynomials, matrices, and functions, the axioms identify the common thread. Anything proved from the axioms alone — and that includes the entire theory of [linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), [basis](!/linear-algebra/vector-spaces), and [dimension](!/linear-algebra/vector-spaces/dimension) — holds in every setting where the axioms are satisfied.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Ten Axioms`,
//     content: `A vector space over a field $\\mathbb{F}$ is a set $V$ together with two operations — vector addition ($\\mathbf{u} + \\mathbf{v}$) and scalar multiplication ($c\\mathbf{v}$) — satisfying the following ten axioms. For all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ and all scalars $c, d \\in \\mathbb{F}$:

// @academic[formula_callout:Vector Space Axioms
// $$\\begin{aligned}
// &\\text{For all } \\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V \\text{ and all } c, d \\in \\mathbb{F}: \\\\
// &(1)\\ \\mathbf{u} + \\mathbf{v} \\in V \\quad (2)\\ \\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u} \\\\
// &(3)\\ (\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w}) \\\\
// &(4)\\ \\exists\\, \\mathbf{0} \\in V: \\mathbf{v} + \\mathbf{0} = \\mathbf{v} \\\\
// &(5)\\ \\exists\\, -\\mathbf{v} \\in V: \\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0} \\\\
// &(6)\\ c\\mathbf{v} \\in V \\quad (7)\\ c(d\\mathbf{v}) = (cd)\\mathbf{v} \\\\
// &(8)\\ c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v} \\\\
// &(9)\\ (c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v} \\quad (10)\\ 1\\mathbf{v} = \\mathbf{v}
// \\end{aligned}$$
// /linear-algebra/formulas#vector_space_axioms]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// ## Addition Axioms

// Closure under addition: $\\mathbf{u} + \\mathbf{v} \\in V$.

// Commutativity: $\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$.

// Associativity: $(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$.

// Zero vector: there exists an element $\\mathbf{0} \\in V$ such that $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$ for every $\\mathbf{v} \\in V$.

// Additive inverse: for every $\\mathbf{v} \\in V$, there exists $-\\mathbf{v} \\in V$ such that $\\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$.

// ## Scalar Multiplication Axioms

// Closure under scalar multiplication: $c\\mathbf{v} \\in V$.

// Associativity of scalars: $c(d\\mathbf{v}) = (cd)\\mathbf{v}$.

// Distributivity over vector addition: $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$.

// Distributivity over scalar addition: $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$.

// Multiplicative identity: $1\\mathbf{v} = \\mathbf{v}$.

// A set satisfying all ten is a vector space. A set violating even one is not.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Field of Scalars`,
//     content: `The scalars in a vector space come from a field — a set where addition, subtraction, multiplication, and division (by nonzero elements) all work and satisfy the standard arithmetic laws. The real numbers $\\mathbb{R}$ and the [complex numbers](!/complex-numbers) $\\mathbb{C}$ are the two fields that appear most often in linear algebra.

// A vector space over $\\mathbb{R}$ is called a real vector space. A vector space over $\\mathbb{C}$ is called a complex vector space. The choice of field determines what scalars are available for multiplication, and this affects the structure of the space. For instance, every real [symmetric](!/linear-algebra/matrix/types) matrix has real [eigenvalues](!/linear-algebra/eigen), but a general real matrix may have complex eigenvalues — a phenomenon visible only when the scalar field extends from $\\mathbb{R}$ to $\\mathbb{C}$.

// On this site, the scalar field is $\\mathbb{R}$ unless explicitly stated otherwise. The axioms and definitions carry over to $\\mathbb{C}$ without modification.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Standard Example: Rⁿ`,
//     content: `The most concrete vector space is $\\mathbb{R}^n$, the set of all ordered $n$-tuples of real numbers:

// $$\\mathbb{R}^n = \\{(v_1, v_2, \\dots, v_n) : v_i \\in \\mathbb{R}\\}$$

// Addition and scalar multiplication are defined entry by entry:

// $$(u_1, \\dots, u_n) + (v_1, \\dots, v_n) = (u_1 + v_1, \\dots, u_n + v_n)$$

// $$c(v_1, \\dots, v_n) = (cv_1, \\dots, cv_n)$$

// All ten axioms hold. Closure is immediate — sums and scalar products of $n$-tuples are $n$-tuples. Commutativity and associativity of vector addition follow from commutativity and associativity of real number addition applied to each component. The zero vector is $(0, 0, \\dots, 0)$, and the additive inverse of $(v_1, \\dots, v_n)$ is $(-v_1, \\dots, -v_n)$. The scalar multiplication axioms all reduce to properties of real number arithmetic applied entry by entry.

// This is the vector space that underlies coordinate geometry, [matrix](!/linear-algebra/matrix) algebra, and nearly every computational method in linear algebra. Every finite-dimensional real vector space is isomorphic to $\\mathbb{R}^n$ for some $n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Polynomial Spaces`,
//     content: `The set $\\mathcal{P}_n$ of all polynomials of degree at most $n$ is a vector space under ordinary polynomial addition and scalar multiplication. A typical element is $a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$ with real coefficients.

// Addition combines like terms: $(a_0 + a_1 x) + (b_0 + b_1 x) = (a_0 + b_0) + (a_1 + b_1)x$. Scalar multiplication scales every coefficient: $c(a_0 + a_1 x) = ca_0 + ca_1 x$. The zero vector is the zero polynomial (all coefficients zero). The additive inverse of $p(x) = a_0 + a_1 x + \\cdots + a_n x^n$ is $-p(x) = -a_0 - a_1 x - \\cdots - a_n x^n$.

// Closure under addition holds because adding two polynomials of degree at most $n$ produces a polynomial of degree at most $n$ — the degree cannot increase beyond $n$. All other axioms follow from the corresponding properties of real number arithmetic applied to coefficients. The space has [dimension](!/linear-algebra/vector-spaces/dimension) $n + 1$, with the monomial [basis](!/linear-algebra/vector-spaces) $\\{1, x, x^2, \\dots, x^n\\}$.

// The set $\\mathcal{P}$ of all polynomials (with no degree restriction) is also a vector space, but it is infinite-dimensional: no finite set of polynomials can span it, because any finite set has a maximum degree that limits which polynomials are reachable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Matrix Spaces`,
//     content: `The set $\\mathbb{R}^{m \\times n}$ of all $m \\times n$ real [matrices](!/linear-algebra/matrix) is a vector space with entry-by-entry [operations](!/linear-algebra/matrix/operations). Addition adds corresponding entries, and scalar multiplication scales every entry by the same scalar.

// The zero vector is the $m \\times n$ zero matrix $O$. The additive inverse of $A = (a_{ij})$ is $-A = (-a_{ij})$. All ten axioms reduce to the corresponding properties of real number arithmetic applied to each of the $mn$ entries independently.

// This space has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, each with a single $1$ in position $(i,j)$ and zeros elsewhere. Every matrix is a unique linear combination of these basis elements, with the matrix entries as coefficients.

// The fact that matrices form a vector space means that the concepts of linear independence, span, and basis apply to sets of matrices — not just to column vectors. For example, the set $\\{I, A, A^2\\}$ might be independent or dependent in $\\mathbb{R}^{n \\times n}$, depending on the specific matrix $A$, and answering this question uses exactly the same abstract framework as for vectors in $\\mathbb{R}^n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Function Spaces`,
//     content: `The set $C[a, b]$ of all continuous real-valued functions on the interval $[a, b]$ is a vector space with pointwise operations:

// $$(f + g)(x) = f(x) + g(x), \\qquad (cf)(x) = c \\cdot f(x)$$

// The zero vector is the function that is identically zero: $z(x) = 0$ for all $x \\in [a, b]$. The additive inverse of $f$ is $-f$, defined by $(-f)(x) = -f(x)$.

// The axioms hold because the sum of two continuous functions is continuous (closure), real-number addition is commutative and associative (so pointwise addition inherits these properties), and the distributive laws follow from ordinary scalar arithmetic applied at each point $x$.

// This space is infinite-dimensional. A more structured example is the solution space of a homogeneous linear ordinary differential equation. The set of all solutions to $y'' + py' + qy = 0$ (with continuous coefficients $p, q$) forms a vector space of dimension $2$: the superposition principle guarantees that any linear combination of solutions is again a solution, and the existence-uniqueness theorem guarantees that two independent solutions suffice to generate every solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Non-Examples`,
//     content: `The axioms are genuine constraints, not automatic properties. Several natural-looking sets fail them.

// The set of polynomials of degree exactly $n$ is not a vector space. Adding two polynomials of degree $n$ can cancel the leading terms — for instance, $(x^2 + x) + (-x^2 + 3) = x + 3$, which has degree $1$, not $2$. Closure under addition fails.

// The set of positive real numbers with ordinary addition is not a vector space. There is no zero element: no positive real number $z$ satisfies $x + z = x$ for all positive $x$.

// The set $\\mathbb{R}^2$ can be equipped with non-standard operations that violate the axioms. Defining "addition" by $(u_1, u_2) \\oplus (v_1, v_2) = (u_1 + v_1, 0)$ fails to produce a vector space — the second component is always destroyed, and the distributive law $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$ breaks.

// A line in $\\mathbb{R}^2$ that does not pass through the origin is not a [subspace](!/linear-algebra/vector-spaces/subspaces): it does not contain $\\mathbf{0}$, and adding two points on the line generally produces a point not on the line. These failures are useful — they confirm that the axioms distinguish genuine vector spaces from imposters.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Immediate Consequences of the Axioms`,
//     content: `Several useful facts follow from the ten axioms alone. They are not additional assumptions but provable theorems.

// The scalar zero and the zero vector both annihilate under scalar multiplication:

// @academic[formula_callout:Scalar-Zero Property
// $$0\\mathbf{v} = \\mathbf{0}, \\quad c\\mathbf{0} = \\mathbf{0}$$
// /linear-algebra/formulas#scalar_zero_property]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The proof of the first uses distributivity: $0\\mathbf{v} = (0 + 0)\\mathbf{v} = 0\\mathbf{v} + 0\\mathbf{v}$, and adding $-(0\\mathbf{v})$ to both sides gives $\\mathbf{0} = 0\\mathbf{v}$. The second is similar: $c\\mathbf{0} = c(\\mathbf{0} + \\mathbf{0}) = c\\mathbf{0} + c\\mathbf{0}$.

// Scaling by $-1$ produces the additive inverse:

// @academic[formula_callout:Negative One Scalar
// $$(-1)\\mathbf{v} = -\\mathbf{v}$$
// /linear-algebra/formulas#negative_one_scalar]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This follows from $\\mathbf{v} + (-1)\\mathbf{v} = 1\\mathbf{v} + (-1)\\mathbf{v} = (1 + (-1))\\mathbf{v} = 0\\mathbf{v} = \\mathbf{0}$.

// If $c\\mathbf{v} = \\mathbf{0}$, then $c = 0$ or $\\mathbf{v} = \\mathbf{0}$. A nonzero scalar cannot annihilate a nonzero vector — there are no zero divisors in a vector space.

// The zero vector is unique, and the additive inverse of each vector is unique. Both proofs are short exercises from the axioms. These facts ensure that the algebraic structure is well-defined and free of ambiguity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Why Axioms Matter`,
//     content: `Working from axioms rather than from specific examples is the mechanism that makes linear algebra so broadly applicable.

// Every theorem about [linear independence](!/linear-algebra/vector-spaces/linear-independence) applies to vectors in $\\mathbb{R}^n$, to polynomials in $\\mathcal{P}_n$, to matrices in $\\mathbb{R}^{m \\times n}$, and to functions in $C[a, b]$. Every theorem about [span](!/linear-algebra/vector-spaces/span) and [basis](!/linear-algebra/vector-spaces) applies identically in all these settings. The rank-nullity theorem, the theory of [subspaces](!/linear-algebra/vector-spaces/subspaces), the classification by [dimension](!/linear-algebra/vector-spaces/dimension) — none of these need to be reproved when the objects change from column vectors to polynomials.

// The axioms also make clear what is not a vector space. Attempting to apply basis theory, dimension counting, or rank arguments to a set that fails the axioms produces nonsense. Checking the axioms first is a prerequisite for using any of the tools of linear algebra.

// The ten axioms are not arbitrary — they are the minimal set of conditions that support the concepts of independence, span, and basis. Every axiom is used in at least one proof along the way from the definition of a vector space to the classification theorem that says two spaces are isomorphic if and only if they have the same dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: How the Axioms Instantiate`,
//     content: `The ten axioms describe an abstract structure; the canonical examples make that structure concrete. The table below collects the four standard vector spaces side by side, naming what the role of "vector" is in each, the addition and scaling rules that satisfy the axioms, the specific element that serves as the zero vector, and the recipe for the additive inverse. Reading across each row instantiates the abstract axioms in a single specific space; reading down each column shows the same axiomatic ingredient taking different concrete forms.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }



//  const introContent = {
//   title: `The Ten Rules That Define the Structure`,
//   content: `A vector space is any set equipped with addition and scalar multiplication that satisfy ten axioms. These axioms capture the common algebraic behavior of Rⁿ, polynomial spaces, matrix spaces, and function spaces. By working from the axioms alone, every theorem applies to all of these settings at once.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What are the ten axioms of a vector space?",
//     answer: "The ten axioms split into five for addition (closure, commutativity, associativity, zero vector, additive inverse) and five for scalar multiplication (closure, scalar associativity, two distributive laws, multiplicative identity 1·v = v). Any set satisfying all ten with two operations is a vector space.",
//     sectionId: "2"
//   },
//   obj2: {
//     question: "What are examples of vector spaces besides Rⁿ?",
//     answer: "Polynomials of degree at most n (dimension n+1), the set of all m×n matrices (dimension mn), continuous functions on an interval (infinite-dimensional), and solution sets of homogeneous linear ODEs are all vector spaces. Each satisfies the ten axioms under its natural addition and scaling.",
//     sectionId: "5"
//   },
//   obj3: {
//     question: "What are common non-examples of vector spaces?",
//     answer: "Polynomials of degree exactly n fail closure under addition (leading terms can cancel). Positive reals with ordinary addition lack a zero element. A line not through the origin in R² fails to contain the zero vector. Affine maps T(v) = Av + b with b ≠ 0 break the axioms.",
//     sectionId: "8"
//   },
//   obj4: {
//     question: "What follows automatically from the axioms?",
//     answer: "Several facts are provable from the axioms alone: 0·v = 0, c·0 = 0, (−1)·v = −v, and if c·v = 0 then c = 0 or v = 0. The zero vector and each additive inverse are unique. These are theorems, not additional assumptions.",
//     sectionId: "9"
//   },
//   obj5: {
//     question: "Why do vector space axioms matter?",
//     answer: "Working from axioms means every theorem proved abstractly — about independence, span, basis, dimension — applies simultaneously to Rⁿ, polynomial spaces, matrix spaces, and function spaces. The axioms are the minimal conditions supporting the entire framework of linear algebra.",
//     sectionId: "10"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Vector Space Axioms",
//     "description": "The ten vector space axioms: addition and scalar multiplication rules, Rⁿ and abstract examples, polynomial and matrix spaces, non-examples, consequences of axioms, and why abstraction matters.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/axioms",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Vector Space Axioms"
//     },
//     "teaches": [
//       "The ten axioms defining a vector space",
//       "The field of scalars: real and complex",
//       "Rⁿ as the standard vector space",
//       "Polynomial, matrix, and function space examples",
//       "Non-examples and axiom failures",
//       "Consequences provable from axioms alone",
//       "Why axiomatic abstraction powers linear algebra",
//       "How the axioms instantiate across the canonical vector spaces"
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
//         "name": "Linear Algebra",
//         "item": "https://www.learnmathclass.com/linear-algebra"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Vector Spaces",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Axioms",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/axioms"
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



// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj2Table,
//     obj8Table,
//     obj9Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Vector Space Axioms: The Ten Rules | Learn Math Class",
//       description: "The ten vector space axioms: addition and scalar multiplication rules, Rⁿ and abstract examples, polynomial and matrix spaces, non-examples, consequences of axioms, and why abstraction matters.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vector-spaces/axioms",
//       name: "Vector Space Axioms"
//     },
//   }
// }
//    }

// export default function VectorSpaceAxiomsPage({seoData, sectionsContent, introContent, obj2Table, obj8Table, obj9Table, summaryTable, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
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
//           <div
//             key={'obj2-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj2Table }}
//           />,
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
//           <div
//             key={'obj8-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj8Table }}
//           />,
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//           <div
//             key={'obj9-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj9Table }}
//           />,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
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
//    {/* <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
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
//       __html: JSON.stringify({
//         "@context": "https://schema.org",
//         "@type": "WebPage",
//         "name": seoData.name,
//         "description": seoData.description,
//         "keywords": seoData.keywords,
//         "url": `https://www.learnmathclass.com${seoData.url}`,
//         "dateModified": new Date().toISOString(),
//         "inLanguage": "en-US",
//         "mainEntity": {
//           "@type": "Article",
//           "name": seoData.name,
//           "dateModified": new Date().toISOString(),
//           "author": {
//             "@type": "Organization",
//             "name": "Learn Math Class"
//           }
//         }
//       })
//     }}
//   />
// </Head> */}
// <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Axioms related to Vector Spaces</h1>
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
//    <br/>
//    <Sections sections={genericSections}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj8 comparison, obj9 aggregation, obj11 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages.css'
import Head from 'next/head'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import IdentitySheet from '@/app/components/infographics/linear-algebra/IdentitySheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The ten axioms every vector space must satisfy, for addition and for scalar multiplication. The page explains the idea of abstraction and the field of scalars, checks the axioms on Rⁿ, polynomial, matrix and function spaces, gives non-examples, and derives the immediate consequences of the axioms.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="4" height="64" fill="#185FA5"/><rect x="16" y="13" width="27.6" height="8" rx="2" fill="#185FA5"/><text x="29.8" y="19" font-family="Georgia,serif" font-size="4.8" fill="#ffffff" text-anchor="middle" font-weight="700">AXIOMS</text><text x="42" y="36" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">u + v = v + u</text><text x="42" y="50" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="middle" font-style="italic">c(u + v) = cu + cv</text><line x1="16" y1="58" x2="66" y2="58" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><text x="41" y="67" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">ten rules</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: How the Axioms Instantiate"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Vector space","features":[{"id":"c1","name":"What \"vectors\" are","type":"text"},{"id":"c2","name":"Operations","type":"text"},{"id":"c3","name":"Zero vector","type":"text"},{"id":"c4","name":"Additive inverse of **v**","type":"text"}],"items":[{"id":"r1","name":"ℝⁿ","values":{"c1":"ordered n-tuples (v₁, …, vₙ)","c2":"entry-by-entry addition and scaling","c3":"(0, 0, …, 0)","c4":"(−v₁, …, −vₙ)"}},{"id":"r2","name":"𝒫ₙ (polynomials of degree ≤ n)","values":{"c1":"a₀ + a₁x + ⋯ + aₙxⁿ","c2":"combine like terms; scale every coefficient","c3":"the zero polynomial (all coefficients 0)","c4":"negate every coefficient"}},{"id":"r3","name":"ℝᵐˣⁿ (real m × n matrices)","values":{"c1":"m × n grids of real entries","c2":"entry-by-entry addition and scaling","c3":"the zero matrix O (every entry 0)","c4":"negate every entry"}},{"id":"r4","name":"C[a, b] (continuous functions on [a, b])","values":{"c1":"continuous functions f : [a, b] → ℝ","c2":"pointwise: (f + g)(x) = f(x) + g(x), (cf)(x) = c · f(x)","c3":"the function z(x) = 0 for all x","c4":"(−f)(x) = −f(x)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Immediate Consequences of the Axioms"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Consequence","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Proof sketch","type":"text"}],"items":[{"id":"r1","name":"Zero scalar annihilates","values":{"c1":"0**v** = **0**","c2":"0**v** = (0 + 0)**v** = 0**v** + 0**v**; add −(0**v**) to both sides"}},{"id":"r2","name":"Zero vector annihilates","values":{"c1":"c**0** = **0**","c2":"c**0** = c(**0** + **0**) = c**0** + c**0**; cancel one copy"}},{"id":"r3","name":"Negation by −1","values":{"c1":"(−1)**v** = −**v**","c2":"**v** + (−1)**v** = 1**v** + (−1)**v** = (1 + (−1))**v** = 0**v** = **0**"}},{"id":"r4","name":"No zero divisors","values":{"c1":"c**v** = **0** ⟹ c = 0 or **v** = **0**","c2":"if c ≠ 0, multiply both sides by 1/c to get **v** = **0**"}},{"id":"r5","name":"Uniqueness","values":{"c1":"the zero vector and each additive inverse are unique","c2":"assume two candidates exist; the axioms force them to coincide"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Non-Examples"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Candidate set & operations","features":[{"id":"c1","name":"Axiom(s) that fail","type":"text"},{"id":"c2","name":"Why","type":"text"}],"items":[{"id":"r1","name":"Polynomials of degree exactly n; usual addition and scaling","values":{"c1":"closure under addition (axiom 1)","c2":"leading terms can cancel: (x² + x) + (−x² + 3) = x + 3, which has degree 1"}},{"id":"r2","name":"Positive real numbers; ordinary addition","values":{"c1":"zero vector (axiom 4)","c2":"no positive z satisfies x + z = x for all positive x"}},{"id":"r3","name":"ℝ² with (u₁, u₂) ⊕ (v₁, v₂) = (u₁ + v₁, 0)","values":{"c1":"zero vector (axiom 4) and distributivity over scalar addition (axiom 9)","c2":"the second component is always destroyed, so no zero vector exists, and (c + d)**v** ≠ c**v** ⊕ d**v** whenever v₂ ≠ 0"}},{"id":"r4","name":"A line in ℝ² that does not pass through the origin; usual operations","values":{"c1":"zero vector (axiom 4) and closure under addition (axiom 1)","c2":"the line excludes **0**, and the sum of two points on the line generally falls off the line"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Vector space methods", items: [
      { skill: "Test whether a set is a subspace", href: "/linear-algebra/vector-spaces/methods/subspace-test", desc: "Check the zero vector, closure under addition and closure under scalar multiplication.", level: "composite" },
      { skill: "Test whether a vector is in a span", href: "/linear-algebra/vector-spaces/methods/span-test", desc: "Row reduce the augmented matrix: consistent means yes. A pivot in every row means the set spans Rⁿ.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/axioms')
const keyWords = [
  "vector space axioms",
  "ten axioms vector space",
  "vector space definition",
  "closure addition scalar multiplication",
  "field of scalars",
  "polynomial vector space",
  "matrix vector space",
  "function space",
  "vector space non-examples",
  "consequences axioms",
  "real complex vector space",
  "Rn vector space axioms",
  "zero vector axiom",
  "additive inverse axiom"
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

// obj2 — aggregation: the ten axioms (reference card)
// obj2 — the ten axioms, grouped by what each one governs
const vectorSpaceAxioms = {
  kicker: 'Vector spaces \u00B7 definition',
  title: 'The ten axioms',
  tallyLabel: 'axioms',
  intro: 'Five govern addition, four govern scalar multiplication, and one ties the scalar field to the vectors. Nothing here mentions arrows, coordinates or dimension \u2014 that is the point of the list.',
  footnote: 'A set satisfying all ten is a vector space whatever its elements are \u2014 polynomials, matrices, functions, sequences. Everything proved from these applies to all of them at once, which is the whole return on stating them abstractly.',
  groups: [
    {
      heading: 'Addition',
      identities: [
        {
          name: 'Closure',
          anchor: '#8',
          anchorLabel: 'Non-examples',
          formula: '$\\mathbf{u} + \\mathbf{v} \\in V$',
          condition: 'for all $\\mathbf{u}, \\mathbf{v} \\in V$',
          strict: true,
          note: 'Addition may not leave the set. The most frequently violated axiom in practice \u2014 a set can look like a vector space and fail here alone, which is what disqualifies most of the non-examples.',
        },
        {
          name: 'Commutativity',
          formula: '$\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$',
          condition: 'for all $\\mathbf{u}, \\mathbf{v} \\in V$',
          note: 'Order does not matter. Worth noticing this is assumed rather than derived \u2014 [matrix multiplication](!/linear-algebra/matrix/operations) shows what an operation without it looks like.',
        },
        {
          name: 'Associativity',
          formula: '$(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$',
          condition: 'for all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$',
          note: 'Grouping does not matter, so a sum of many vectors needs no parentheses at all. This is what makes [linear combinations](!/linear-algebra/vectors/linear-combinations) well defined as written.',
        },
        {
          name: 'Zero vector',
          anchor: '#9',
          anchorLabel: 'Consequences',
          formula: '$\\exists\\, \\mathbf{0} \\in V : \\mathbf{v} + \\mathbf{0} = \\mathbf{v}$',
          condition: 'one such element, for every $\\mathbf{v}$',
          note: 'An additive identity. The axiom asserts existence only \u2014 uniqueness is a consequence, proved in two lines by assuming two zeros and adding them to each other.',
        },
        {
          name: 'Additive inverse',
          anchor: '#9',
          anchorLabel: 'Consequences',
          formula: '$\\forall\\, \\mathbf{v} \\;\\exists\\, -\\mathbf{v} : \\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$',
          condition: 'one inverse per element',
          note: 'Every vector can be undone. Together with the four above this makes $V$ an abelian group under addition \u2014 the scalar axioms are what turn a group into a vector space.',
        },
      ],
    },
    {
      heading: 'Scalar multiplication',
      identities: [
        {
          name: 'Closure',
          anchor: '#8',
          anchorLabel: 'Non-examples',
          formula: '$c\\mathbf{v} \\in V$',
          condition: 'for all scalars $c$ and $\\mathbf{v} \\in V$',
          strict: true,
          note: 'Scaling may not leave the set either. Checking this and closure under addition is the whole test for whether a subset is a [subspace](!/linear-algebra/vector-spaces/subspaces) \u2014 the other eight are inherited.',
        },
        {
          name: 'Associativity of scalars',
          formula: '$c(d\\mathbf{v}) = (cd)\\mathbf{v}$',
          condition: 'for all scalars $c, d$',
          note: 'Scaling twice equals scaling once by the product. The two multiplications are different operations \u2014 $cd$ happens in the field, $c(d\\mathbf{v})$ happens in $V$ \u2014 and the axiom is the claim that they agree.',
        },
        {
          name: 'Distributivity over vectors',
          formula: '$c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$',
          condition: 'for all scalars $c$',
          note: 'Scaling spreads over a sum of vectors. This and the next axiom are exactly what [linearity](!/linear-algebra/transformations/properties) demands of a transformation \u2014 the definition is these two conditions and nothing more.',
        },
        {
          name: 'Distributivity over scalars',
          formula: '$(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$',
          condition: 'for all scalars $c, d$',
          note: 'The mirror of the axiom above, spreading over a sum of scalars instead. Both are needed and neither implies the other.',
        },
      ],
    },
    {
      heading: 'Tying the two together',
      identities: [
        {
          name: 'Multiplicative identity',
          anchor: '#3',
          anchorLabel: 'Scalar field',
          formula: '$1\\mathbf{v} = \\mathbf{v}$',
          condition: '$1$ the identity of the scalar field',
          strict: true,
          key: true,
          note: 'The one that looks redundant and is not. Define scaling so that every $c\\mathbf{v}$ equals $\\mathbf{0}$ and the other nine axioms all hold \u2014 this axiom is the only thing ruling that out, and it is what ties $V$ to its field of scalars.',
        },
      ],
    },
  ],
}

// obj8 — comparison: non-examples and which axiom each one violates
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Candidate set &amp; operations</th>
      <th style="${tableHeaders.comparison}">Axiom(s) that fail</th>
      <th style="${tableHeaders.comparison}">Why</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomials of degree exactly n; usual addition and scaling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">closure under addition (axiom 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">leading terms can cancel: (x² + x) + (−x² + 3) = x + 3, which has degree 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive real numbers; ordinary addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero vector (axiom 4)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no positive z satisfies x + z = x for all positive x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝ² with (u₁, u₂) ⊕ (v₁, v₂) = (u₁ + v₁, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero vector (axiom 4) and distributivity over scalar addition (axiom 9)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the second component is always destroyed, so no zero vector exists, and (c + d)<b>v</b> ≠ c<b>v</b> ⊕ d<b>v</b> whenever v₂ ≠ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A line in ℝ² that does not pass through the origin; usual operations</td>
      <td style="padding: 12px 15px; color: #34495e;">zero vector (axiom 4) and closure under addition (axiom 1)</td>
      <td style="padding: 12px 15px; color: #34495e;">the line excludes <b>0</b>, and the sum of two points on the line generally falls off the line</td>
    </tr>
  </tbody>
</table>
`

// obj9 — aggregation: consequences provable from the axioms
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Consequence</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Proof sketch</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero scalar annihilates</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0<b>v</b> = <b>0</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0<b>v</b> = (0 + 0)<b>v</b> = 0<b>v</b> + 0<b>v</b>; add −(0<b>v</b>) to both sides</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero vector annihilates</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>0</b> = <b>0</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>0</b> = c(<b>0</b> + <b>0</b>) = c<b>0</b> + c<b>0</b>; cancel one copy</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negation by −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1)<b>v</b> = −<b>v</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>v</b> + (−1)<b>v</b> = 1<b>v</b> + (−1)<b>v</b> = (1 + (−1))<b>v</b> = 0<b>v</b> = <b>0</b></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">No zero divisors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>v</b> = <b>0</b> ⟹ c = 0 or <b>v</b> = <b>0</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if c ≠ 0, multiply both sides by 1/c to get <b>v</b> = <b>0</b></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Uniqueness</td>
      <td style="padding: 12px 15px; color: #34495e;">the zero vector and each additive inverse are unique</td>
      <td style="padding: 12px 15px; color: #34495e;">assume two candidates exist; the axioms force them to coincide</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: how the axioms instantiate in each canonical space
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Vector space</th>
      <th style="${tableHeaders.summary}">What &quot;vectors&quot; are</th>
      <th style="${tableHeaders.summary}">Operations</th>
      <th style="${tableHeaders.summary}">Zero vector</th>
      <th style="${tableHeaders.summary}">Additive inverse of <b>v</b></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ordered n-tuples (v₁, …, vₙ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry-by-entry addition and scaling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 0, …, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−v₁, …, −vₙ)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫ₙ (polynomials of degree ≤ n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a₀ + a₁x + ⋯ + aₙxⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combine like terms; scale every coefficient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero polynomial (all coefficients 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negate every coefficient</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ℝᵐˣⁿ (real m × n matrices)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n grids of real entries</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">entry-by-entry addition and scaling</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero matrix O (every entry 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negate every entry</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">C[a, b] (continuous functions on [a, b])</td>
      <td style="padding: 12px 15px; color: #34495e;">continuous functions f : [a, b] → ℝ</td>
      <td style="padding: 12px 15px; color: #34495e;">pointwise: (f + g)(x) = f(x) + g(x), (cf)(x) = c · f(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">the function z(x) = 0 for all x</td>
      <td style="padding: 12px 15px; color: #34495e;">(−f)(x) = −f(x)</td>
    </tr>
  </tbody>
</table>
`

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Idea of Abstraction`,
//     content: `[Vectors](!/linear-algebra/vectors) in $\\mathbb{R}^n$ can be added entry by entry and scaled by real numbers. Polynomials can be added and scaled. [Matrices](!/linear-algebra/matrix) can be added and scaled. Continuous functions on an interval can be added and scaled. In each case, the same algebraic patterns appear: addition is commutative and associative, scaling distributes over sums, a zero element absorbs addition, and scaling by $1$ leaves every object unchanged.

// A vector space is the formal extraction of these patterns. Rather than proving results separately for columns, polynomials, matrices, and functions, the axioms identify the common thread. Anything proved from the axioms alone — and that includes the entire theory of [linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), [basis](!/linear-algebra/vector-spaces), and [dimension](!/linear-algebra/vector-spaces/dimension) — holds in every setting where the axioms are satisfied.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The Ten Axioms`,
//     content: `A vector space over a field $\\mathbb{F}$ is a set $V$ together with two operations — vector addition ($\\mathbf{u} + \\mathbf{v}$) and scalar multiplication ($c\\mathbf{v}$) — satisfying the following ten axioms. For all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ and all scalars $c, d \\in \\mathbb{F}$:

// ## Addition Axioms

// Closure under addition: $\\mathbf{u} + \\mathbf{v} \\in V$.

// Commutativity: $\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$.

// Associativity: $(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$.

// Zero vector: there exists an element $\\mathbf{0} \\in V$ such that $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$ for every $\\mathbf{v} \\in V$.

// Additive inverse: for every $\\mathbf{v} \\in V$, there exists $-\\mathbf{v} \\in V$ such that $\\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$.

// ## Scalar Multiplication Axioms

// Closure under scalar multiplication: $c\\mathbf{v} \\in V$.

// Associativity of scalars: $c(d\\mathbf{v}) = (cd)\\mathbf{v}$.

// Distributivity over vector addition: $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$.

// Distributivity over scalar addition: $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$.

// Multiplicative identity: $1\\mathbf{v} = \\mathbf{v}$.

// A set satisfying all ten is a vector space. A set violating even one is not.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `The Field of Scalars`,
//     content: `The scalars in a vector space come from a field — a set where addition, subtraction, multiplication, and division (by nonzero elements) all work and satisfy the standard arithmetic laws. The real numbers $\\mathbb{R}$ and the [complex numbers](!/complex-numbers) $\\mathbb{C}$ are the two fields that appear most often in linear algebra.

// A vector space over $\\mathbb{R}$ is called a real vector space. A vector space over $\\mathbb{C}$ is called a complex vector space. The choice of field determines what scalars are available for multiplication, and this affects the structure of the space. For instance, every real [symmetric](!/linear-algebra/matrix/types) matrix has real [eigenvalues](!/linear-algebra/eigen), but a general real matrix may have complex eigenvalues — a phenomenon visible only when the scalar field extends from $\\mathbb{R}$ to $\\mathbb{C}$.

// On this site, the scalar field is $\\mathbb{R}$ unless explicitly stated otherwise. The axioms and definitions carry over to $\\mathbb{C}$ without modification.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `The Standard Example: Rⁿ`,
//     content: `The most concrete vector space is $\\mathbb{R}^n$, the set of all ordered $n$-tuples of real numbers:

// $$\\mathbb{R}^n = \\{(v_1, v_2, \\dots, v_n) : v_i \\in \\mathbb{R}\\}$$

// Addition and scalar multiplication are defined entry by entry:

// $$(u_1, \\dots, u_n) + (v_1, \\dots, v_n) = (u_1 + v_1, \\dots, u_n + v_n)$$

// $$c(v_1, \\dots, v_n) = (cv_1, \\dots, cv_n)$$

// All ten axioms hold. Closure is immediate — sums and scalar products of $n$-tuples are $n$-tuples. Commutativity and associativity of vector addition follow from commutativity and associativity of real number addition applied to each component. The zero vector is $(0, 0, \\dots, 0)$, and the additive inverse of $(v_1, \\dots, v_n)$ is $(-v_1, \\dots, -v_n)$. The scalar multiplication axioms all reduce to properties of real number arithmetic applied entry by entry.

// This is the vector space that underlies coordinate geometry, [matrix](!/linear-algebra/matrix) algebra, and nearly every computational method in linear algebra. Every finite-dimensional real vector space is isomorphic to $\\mathbb{R}^n$ for some $n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Polynomial Spaces`,
//     content: `The set $\\mathcal{P}_n$ of all polynomials of degree at most $n$ is a vector space under ordinary polynomial addition and scalar multiplication. A typical element is $a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$ with real coefficients.

// Addition combines like terms: $(a_0 + a_1 x) + (b_0 + b_1 x) = (a_0 + b_0) + (a_1 + b_1)x$. Scalar multiplication scales every coefficient: $c(a_0 + a_1 x) = ca_0 + ca_1 x$. The zero vector is the zero polynomial (all coefficients zero). The additive inverse of $p(x) = a_0 + a_1 x + \\cdots + a_n x^n$ is $-p(x) = -a_0 - a_1 x - \\cdots - a_n x^n$.

// Closure under addition holds because adding two polynomials of degree at most $n$ produces a polynomial of degree at most $n$ — the degree cannot increase beyond $n$. All other axioms follow from the corresponding properties of real number arithmetic applied to coefficients. The space has [dimension](!/linear-algebra/vector-spaces/dimension) $n + 1$, with the monomial [basis](!/linear-algebra/vector-spaces) $\\{1, x, x^2, \\dots, x^n\\}$.

// The set $\\mathcal{P}$ of all polynomials (with no degree restriction) is also a vector space, but it is infinite-dimensional: no finite set of polynomials can span it, because any finite set has a maximum degree that limits which polynomials are reachable.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Matrix Spaces`,
//     content: `The set $\\mathbb{R}^{m \\times n}$ of all $m \\times n$ real [matrices](!/linear-algebra/matrix) is a vector space with entry-by-entry [operations](!/linear-algebra/matrix/operations). Addition adds corresponding entries, and scalar multiplication scales every entry by the same scalar.

// The zero vector is the $m \\times n$ zero matrix $O$. The additive inverse of $A = (a_{ij})$ is $-A = (-a_{ij})$. All ten axioms reduce to the corresponding properties of real number arithmetic applied to each of the $mn$ entries independently.

// This space has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, each with a single $1$ in position $(i,j)$ and zeros elsewhere. Every matrix is a unique linear combination of these basis elements, with the matrix entries as coefficients.

// The fact that matrices form a vector space means that the concepts of linear independence, span, and basis apply to sets of matrices — not just to column vectors. For example, the set $\\{I, A, A^2\\}$ might be independent or dependent in $\\mathbb{R}^{n \\times n}$, depending on the specific matrix $A$, and answering this question uses exactly the same abstract framework as for vectors in $\\mathbb{R}^n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Function Spaces`,
//     content: `The set $C[a, b]$ of all continuous real-valued functions on the interval $[a, b]$ is a vector space with pointwise operations:

// $$(f + g)(x) = f(x) + g(x), \\qquad (cf)(x) = c \\cdot f(x)$$

// The zero vector is the function that is identically zero: $z(x) = 0$ for all $x \\in [a, b]$. The additive inverse of $f$ is $-f$, defined by $(-f)(x) = -f(x)$.

// The axioms hold because the sum of two continuous functions is continuous (closure), real-number addition is commutative and associative (so pointwise addition inherits these properties), and the distributive laws follow from ordinary scalar arithmetic applied at each point $x$.

// This space is infinite-dimensional. A more structured example is the solution space of a homogeneous linear ordinary differential equation. The set of all solutions to $y'' + py' + qy = 0$ (with continuous coefficients $p, q$) forms a vector space of dimension $2$: the superposition principle guarantees that any linear combination of solutions is again a solution, and the existence-uniqueness theorem guarantees that two independent solutions suffice to generate every solution.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Non-Examples`,
//     content: `The axioms are genuine constraints, not automatic properties. Several natural-looking sets fail them.

// The set of polynomials of degree exactly $n$ is not a vector space. Adding two polynomials of degree $n$ can cancel the leading terms — for instance, $(x^2 + x) + (-x^2 + 3) = x + 3$, which has degree $1$, not $2$. Closure under addition fails.

// The set of positive real numbers with ordinary addition is not a vector space. There is no zero element: no positive real number $z$ satisfies $x + z = x$ for all positive $x$.

// The set $\\mathbb{R}^2$ can be equipped with non-standard operations that violate the axioms. Defining "addition" by $(u_1, u_2) \\oplus (v_1, v_2) = (u_1 + v_1, 0)$ fails to produce a vector space — the second component is always destroyed, and the distributive law $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$ breaks.

// A line in $\\mathbb{R}^2$ that does not pass through the origin is not a [subspace](!/linear-algebra/vector-spaces/subspaces): it does not contain $\\mathbf{0}$, and adding two points on the line generally produces a point not on the line. These failures are useful — they confirm that the axioms distinguish genuine vector spaces from imposters.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Immediate Consequences of the Axioms`,
//     content: `Several useful facts follow from the ten axioms alone. They are not additional assumptions but provable theorems.

// Scaling any vector by zero gives the zero vector: $0\\mathbf{v} = \\mathbf{0}$. The proof uses distributivity: $0\\mathbf{v} = (0 + 0)\\mathbf{v} = 0\\mathbf{v} + 0\\mathbf{v}$, and adding $-(0\\mathbf{v})$ to both sides gives $\\mathbf{0} = 0\\mathbf{v}$.

// Scaling the zero vector by any scalar gives the zero vector: $c\\mathbf{0} = \\mathbf{0}$. The argument is similar: $c\\mathbf{0} = c(\\mathbf{0} + \\mathbf{0}) = c\\mathbf{0} + c\\mathbf{0}$.

// Scaling by $-1$ produces the additive inverse: $(-1)\\mathbf{v} = -\\mathbf{v}$. This follows from $\\mathbf{v} + (-1)\\mathbf{v} = 1\\mathbf{v} + (-1)\\mathbf{v} = (1 + (-1))\\mathbf{v} = 0\\mathbf{v} = \\mathbf{0}$.

// If $c\\mathbf{v} = \\mathbf{0}$, then $c = 0$ or $\\mathbf{v} = \\mathbf{0}$. A nonzero scalar cannot annihilate a nonzero vector — there are no zero divisors in a vector space.

// The zero vector is unique, and the additive inverse of each vector is unique. Both proofs are short exercises from the axioms. These facts ensure that the algebraic structure is well-defined and free of ambiguity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Why Axioms Matter`,
//     content: `Working from axioms rather than from specific examples is the mechanism that makes linear algebra so broadly applicable.

// Every theorem about [linear independence](!/linear-algebra/vector-spaces/linear-independence) applies to vectors in $\\mathbb{R}^n$, to polynomials in $\\mathcal{P}_n$, to matrices in $\\mathbb{R}^{m \\times n}$, and to functions in $C[a, b]$. Every theorem about [span](!/linear-algebra/vector-spaces/span) and [basis](!/linear-algebra/vector-spaces) applies identically in all these settings. The rank-nullity theorem, the theory of [subspaces](!/linear-algebra/vector-spaces/subspaces), the classification by [dimension](!/linear-algebra/vector-spaces/dimension) — none of these need to be reproved when the objects change from column vectors to polynomials.

// The axioms also make clear what is not a vector space. Attempting to apply basis theory, dimension counting, or rank arguments to a set that fails the axioms produces nonsense. Checking the axioms first is a prerequisite for using any of the tools of linear algebra.

// The ten axioms are not arbitrary — they are the minimal set of conditions that support the concepts of independence, span, and basis. Every axiom is used in at least one proof along the way from the definition of a vector space to the classification theorem that says two spaces are isomorphic if and only if they have the same dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj11: {
//     title: `Summary: How the Axioms Instantiate`,
//     content: `The ten axioms describe an abstract structure; the canonical examples make that structure concrete. The table below collects the four standard vector spaces side by side, naming what the role of "vector" is in each, the addition and scaling rules that satisfy the axioms, the specific element that serves as the zero vector, and the recipe for the additive inverse. Reading across each row instantiates the abstract axioms in a single specific space; reading down each column shows the same axiomatic ingredient taking different concrete forms.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 4 tables (obj2 aggregation, obj8 comparison, obj9 aggregation, obj11 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "The Idea of Abstraction") — template F,
// several descriptions shown to agree. Running instance: adding, scaling and
// the zero element in R², polynomials, 2 × 2 matrices and functions. Old obj1
// text is kept in sectionsContent.obj1, unused; its two passages are carried
// in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciKindsTable = ciTableOpen(['kind of object', 'u + v', '3u', 'zero element']) +
  ciRow(['vectors in R²', '(1, 2) + (3, −1) = (4, 1)', '(3, 6)', '(0, 0)']) +
  ciRow(['polynomials', '(1 + x) + (x² − x) = 1 + x²', '3 + 3x', 'the zero polynomial'], { shade: true }) +
  ciRow(['2 × 2 matrices', 'add entry by entry', 'triple every entry', 'the zero matrix']) +
  ciRow(['functions on [0, 1]', 'sin x + x²', '3 sin x', 'f(x) = 0 for every x'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Idea of Abstraction`,
    content: `[Vectors](!/linear-algebra/vectors) in $\\mathbb{R}^n$ can be added entry by entry and scaled by real numbers. Polynomials can be added and scaled. [Matrices](!/linear-algebra/matrix) can be added and scaled. Continuous functions on an interval can be added and scaled. In each case, the same algebraic patterns appear: addition is commutative and associative, scaling distributes over sums, adding a zero element changes nothing, and scaling by $1$ leaves every object unchanged.

A vector space is the formal extraction of these patterns. Rather than proving results separately for columns, polynomials, matrices, and functions, the axioms identify the common thread. [Anything proved from the axioms alone](https://linearalgebranotes.com/spaces/vector-space#facts) — and that includes the entire theory of [linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), [basis](!/linear-algebra/vector-spaces), and [dimension](!/linear-algebra/vector-spaces/dimension) — holds in every setting where the axioms are satisfied.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The Ten Axioms`,
    content: `A vector space over a field $\\mathbb{F}$ is a set $V$ together with two operations — vector addition ($\\mathbf{u} + \\mathbf{v}$) and scalar multiplication ($c\\mathbf{v}$) — satisfying the following ten axioms. For all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ and all scalars $c, d \\in \\mathbb{F}$:

@academic[formula_callout:Vector Space Axioms
$$\\begin{aligned}
&\\text{For all } \\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V \\text{ and all } c, d \\in \\mathbb{F}: \\\\
&(1)\\ \\mathbf{u} + \\mathbf{v} \\in V \\quad (2)\\ \\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u} \\\\
&(3)\\ (\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w}) \\\\
&(4)\\ \\exists\\, \\mathbf{0} \\in V: \\mathbf{v} + \\mathbf{0} = \\mathbf{v} \\\\
&(5)\\ \\exists\\, -\\mathbf{v} \\in V: \\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0} \\\\
&(6)\\ c\\mathbf{v} \\in V \\quad (7)\\ c(d\\mathbf{v}) = (cd)\\mathbf{v} \\\\
&(8)\\ c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v} \\\\
&(9)\\ (c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v} \\quad (10)\\ 1\\mathbf{v} = \\mathbf{v}
\\end{aligned}$$
/linear-algebra/formulas#vector_space_axioms]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

## Addition Axioms

Closure under addition: $\\mathbf{u} + \\mathbf{v} \\in V$.

Commutativity: $\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$.

Associativity: $(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$.

Zero vector: there exists an element $\\mathbf{0} \\in V$ such that $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$ for every $\\mathbf{v} \\in V$.

Additive inverse: for every $\\mathbf{v} \\in V$, there exists $-\\mathbf{v} \\in V$ such that $\\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$.

## Scalar Multiplication Axioms

Closure under scalar multiplication: $c\\mathbf{v} \\in V$.

Associativity of scalars: $c(d\\mathbf{v}) = (cd)\\mathbf{v}$.

Distributivity over vector addition: $c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$.

Distributivity over scalar addition: $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$.

Multiplicative identity: $1\\mathbf{v} = \\mathbf{v}$.

A set satisfying all ten is a vector space. A set violating even one is not.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Vector Space Axiom Notation`,
    lead: `The axioms are written almost entirely in reused symbols. A digit stands for two objects, juxtaposition stands for two multiplications, and one plus sign is being defined by another.`,
    inherited: `The script letters $\\mathcal{P}_n$ and $\\mathcal{B}$ and their calligraphic convention are set out at [basis](!/linear-algebra/vector-spaces/basis); the braces in $\\{\\mathbf{0}\\}$ and what separates a set from its element at [subspaces](!/linear-algebra/vector-spaces/subspaces); $\\dim$ with its field subscript, where the choice of $\\mathbb{F}$ changes the answer, at [dimension](!/linear-algebra/vector-spaces/dimension).`,
    entries: [
      {
        id: `one-digit-two-objects`,
        tex: `$0\\mathbf{v} = \\mathbf{0}, \\qquad c\\mathbf{0} = \\mathbf{0}$`,
        read: `the scalar zero times v is the zero vector; c times the zero vector is the zero vector`,
        means: `Two different objects are written with the same digit, and only the weight of the type separates them. The upright $0$ is a number in the field; the bold $\\mathbf{0}$ is an element of $V$, which might be a tuple, a matrix or the function that is zero everywhere. The line is worth stating precisely because the two are not the same thing.`,
        cases: `Neither statement is an axiom. Both are proved from the ten, and the proof of the first turns on reading $(0 + 0)$ as addition in the field and $0\\mathbf{v} + 0\\mathbf{v}$ as addition in the space — the same argument written without the weight distinction says nothing at all.`,
        alsoWritten: `Some texts use $\\vec{0}$ or an underlined zero, and handwriting has no bold at all, which is where the distinction is most often lost.`,
        confusedWith: `Reading the equations as trivial. They assert that a scalar and a vector, both called zero, interact in the expected way, which is a claim about the two operations rather than about arithmetic.`,
        sameGlyphElsewhere: `The zero vector inside braces, $\\{\\mathbf{0}\\}$, is a set rather than an element, and the difference is set out at [subspaces](!/linear-algebra/vector-spaces/subspaces).`,
      },
      {
        id: `juxtaposition-two-multiplications`,
        tex: `$c(d\\mathbf{v}) = (cd)\\mathbf{v}$`,
        read: `c times the quantity d times v equals the quantity c d, times v`,
        means: `Neither multiplication is written with a symbol, and they are not the same operation. Inside the right-hand parentheses, $cd$ is multiplication of two scalars within the field. Everywhere else, juxtaposition means scaling a vector — an operation that takes one scalar and one vector and returns a vector. The axiom claims the two agree, and it has to be assumed because nothing forces it.`,
        cases: `The same doubling appears in $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$, where the plus on the left is addition in $\\mathbb{F}$ and the plus on the right is addition in $V$. Both distributive axioms are statements that a field operation and a space operation line up.`,
        alsoWritten: `Written with an explicit dot, $c \\cdot (d \\cdot \\mathbf{v})$, in treatments that want the two multiplications visibly separated. The dot does not distinguish them either.`,
        confusedWith: `Treating the parentheses as removable, as they would be for ordinary numbers. Here they record which operation runs first, and the axiom exists precisely because dropping them assumes the answer.`,
        sameGlyphElsewhere: `The same reuse of one glyph for operations in two different spaces governs the definition of a linear map at [transformation properties](!/linear-algebra/transformations/properties).`,
      },
      {
        id: `pointwise-definition`,
        tex: `$(f + g)(x) = f(x) + g(x)$`,
        read: `the function f plus g, evaluated at x, equals f of x plus g of x`,
        means: `The two plus signs are not doing the same work. The one on the left is being **defined**; there is no prior meaning to adding two functions. The one on the right is ordinary addition of real numbers, already available. The line is a definition disguised as an identity, and it reads as an identity only if the difference is missed.`,
        cases: `The parentheses on the left group $f + g$ into a single function, which is then applied to $x$. Reading them as multiplication or as $f + g(x)$ changes the statement into something false.`,
        alsoWritten: `Called **pointwise** addition, the word recording that the definition is made one input at a time and inherits its properties from the numbers.`,
        confusedWith: `Assuming a definition of this shape always produces a vector space. It supplies the operations; closure still has to be checked separately, which is what makes continuity a genuine hypothesis in $C[a, b]$.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `circled-operation`,
        tex: `$(u_1, u_2) \\oplus (v_1, v_2) = (u_1 + v_1, 0)$`,
        read: `u circle-plus v is defined as the pair u one plus v one, zero`,
        means: `The circle is a warning. It marks an operation that has been stipulated for the occasion and is not the addition the reader already knows, so the axioms have to be checked against the definition rather than against habit.`,
        cases: `An ordinary $+$ still appears on the right, inside the definition, doing its usual job on real numbers. One line therefore holds both a stipulated operation and a familiar one, distinguished only by the circle.`,
        alsoWritten: `Any decorated symbol serves — $\\boxplus$, $*$, or an explicitly named operation. The convention is that decoration means **do not assume the usual rules**.`,
        confusedWith: `Reading $\\oplus$ as a fixed standard operation. It has no meaning beyond the definition given alongside it, and a different page may use the same circle for something unrelated.`,
        sameGlyphElsewhere: `In logic, $\\oplus$ is the fixed symbol for exclusive or, with a settled truth table. Nothing carries over: here the circle announces a local definition, there it names a specific connective.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector spaces`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `The Field of Scalars`,
    content: `

The scalars in a vector space come from a field — a set where addition, subtraction, multiplication, and division (by nonzero elements) all work and satisfy the standard arithmetic laws. The real numbers $\\mathbb{R}$ and the [complex numbers](!/complex-numbers) $\\mathbb{C}$ are the two fields that appear most often in linear algebra.

A vector space over $\\mathbb{R}$ is called a real vector space. A vector space over $\\mathbb{C}$ is called a [complex vector space](https://linearalgebranotes.com/spaces/complex-vector-space#definition). The choice of field determines what scalars are available for multiplication, and this affects the structure of the space. For instance, every real [symmetric](!/linear-algebra/matrix/types) matrix has real [eigenvalues](!/linear-algebra/eigen), but a general real matrix may have complex eigenvalues — a phenomenon visible only when the scalar field extends from $\\mathbb{R}$ to $\\mathbb{C}$.

On this site, the scalar field is $\\mathbb{R}$ unless explicitly stated otherwise. The axioms and definitions carry over to $\\mathbb{C}$ without modification.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `The Standard Example: Rⁿ`,
    content: `The most concrete vector space is $\\mathbb{R}^n$, the set of all ordered $n$-tuples of real numbers:

@academic[formula_callout:The Standard Example: Rⁿ
$$\\mathbb{R}^n = \\{(v_1, v_2, \\dots, v_n) : v_i \\in \\mathbb{R}\\}$$]@

[Addition and scalar multiplication are defined entry by entry](https://calculatematrix.com/vector-calculators/vector-addition-subtraction#about):

@academic[formula_callout:The Standard Example: Rⁿ
$$(u_1, \\dots, u_n) + (v_1, \\dots, v_n) = (u_1 + v_1, \\dots, u_n + v_n)$$]@

@academic[formula_callout:The Standard Example: Rⁿ
$$c(v_1, \\dots, v_n) = (cv_1, \\dots, cv_n)$$]@

All ten axioms hold. Closure is immediate — sums and scalar products of $n$-tuples are $n$-tuples. Commutativity and associativity of vector addition follow from commutativity and associativity of real number addition applied to each component. The zero vector is $(0, 0, \\dots, 0)$, and the additive inverse of $(v_1, \\dots, v_n)$ is $(-v_1, \\dots, -v_n)$. The scalar multiplication axioms all reduce to properties of real number arithmetic applied entry by entry.

This is the vector space that underlies coordinate geometry, [matrix](!/linear-algebra/matrix) algebra, and nearly every computational method in linear algebra.

`,
    contentAfterRule1: ``,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Polynomial Spaces`,
    content: `The set $\\mathcal{P}_n$ of all polynomials of degree at most $n$ is a vector space under ordinary polynomial addition and scalar multiplication. A typical element is $a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$ with real coefficients.

Addition combines like terms: $(a_0 + a_1 x) + (b_0 + b_1 x) = (a_0 + b_0) + (a_1 + b_1)x$. Scalar multiplication scales every coefficient: $c(a_0 + a_1 x) = ca_0 + ca_1 x$. The zero vector is the zero polynomial (all coefficients zero). The additive inverse of $p(x) = a_0 + a_1 x + \\cdots + a_n x^n$ is $-p(x) = -a_0 - a_1 x - \\cdots - a_n x^n$.

Closure under addition holds because adding two polynomials of degree at most $n$ produces a polynomial of degree at most $n$ — the degree cannot increase beyond $n$. All other axioms follow from the corresponding properties of real number arithmetic applied to coefficients. The space has [dimension](!/linear-algebra/vector-spaces/dimension) $n + 1$, with the monomial [basis](!/linear-algebra/vector-spaces) $\\{1, x, x^2, \\dots, x^n\\}$.

The set $\\mathcal{P}$ of all polynomials (with no degree restriction) is also a vector space, but it is infinite-dimensional: no finite set of polynomials can span it, because any finite set has a maximum degree that limits which polynomials are reachable.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Matrix Spaces`,
    content: `The set $\\mathbb{R}^{m \\times n}$ of all $m \\times n$ real [matrices](!/linear-algebra/matrix) is a vector space with entry-by-entry [operations](!/linear-algebra/matrix/operations). [Addition adds corresponding entries](https://calculatematrix.com/matrix-calculators/matrix-addition#about), and scalar multiplication scales every entry by the same scalar.

The zero vector is the $m \\times n$ zero matrix $O$. The additive inverse of $A = (a_{ij})$ is $-A = (-a_{ij})$. All ten axioms reduce to the corresponding properties of real number arithmetic applied to each of the $mn$ entries independently.

This space has dimension $mn$. The standard basis consists of the $mn$ matrix units $E_{ij}$, each with a single $1$ in position $(i,j)$ and zeros elsewhere. Every matrix is a unique linear combination of these basis elements, with the matrix entries as coefficients.

The fact that matrices form a vector space means that the concepts of linear independence, span, and basis apply to sets of matrices — not just to column vectors. For example, the set $\\{I, A, A^2\\}$ might be independent or dependent in $\\mathbb{R}^{n \\times n}$, depending on the specific matrix $A$, and [answering this question uses exactly the same abstract framework](https://linearalgebranotes.com/spaces/coordinates-in-a-basis#rule-test-in-coordinates) as for vectors in $\\mathbb{R}^n$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Function Spaces`,
    content: `The set $C[a, b]$ of all continuous real-valued functions on the interval $[a, b]$ is a vector space with pointwise operations:

@academic[formula_callout:Function Spaces
$$(f + g)(x) = f(x) + g(x), \\qquad (cf)(x) = c \\cdot f(x)$$]@

The zero vector is the function that is identically zero: $z(x) = 0$ for all $x \\in [a, b]$. The additive inverse of $f$ is $-f$, defined by $(-f)(x) = -f(x)$.

The axioms hold because the sum of two continuous functions is continuous (closure), real-number addition is commutative and associative (so pointwise addition inherits these properties), and the distributive laws follow from ordinary scalar arithmetic applied at each point $x$.

This space is infinite-dimensional. A more structured example is the solution space of a homogeneous linear ordinary differential equation.

`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Non-Examples`,
    content: `The axioms are genuine constraints, not automatic properties. [Several natural-looking sets fail them](https://linearalgebranotes.com/spaces/vector-space#examples).

The set of polynomials of degree exactly $n$ is not a vector space. Adding two polynomials of degree $n$ can cancel the leading terms — for instance, $(x^2 + x) + (-x^2 + 3) = x + 3$, which has degree $1$, not $2$. Closure under addition fails.

The set of positive real numbers with ordinary addition is not a vector space. There is no zero element: no positive real number $z$ satisfies $x + z = x$ for all positive $x$.

@academic[pitfall,aside:true,width:35%:Trying only positive scalars
Testing scalar closure with $c = 2$ or $c = \\frac{1}{2}$ keeps $x = 3$ positive, so the test seems to pass. But $(-1) \\cdot 3 = -3$ and $0 \\cdot 3 = 0$ are not positive: the positive reals fail closure under scalar multiplication as well.
[Read more](!#pitfall-trying-only-positive-scalars)]@

Scaling on this set is the ordinary product $cx$ of a scalar and a positive number. The scalars come from the field and the vectors from the set, and here the two are different: the field is all of $\\mathbb{R}$, while the set is only its positive part. Each scaling axiom pairs one element of the field with one element of the set.

The set $\\mathbb{R}^2$ can be equipped with non-standard operations that violate the axioms. Defining "addition" by $(u_1, u_2) \\oplus (v_1, v_2) = (u_1 + v_1, 0)$ fails to produce a vector space — the second component is always destroyed, so there is no zero vector, and with ordinary scaling the distributive law $(c + d)\\mathbf{v} = c\\mathbf{v} \\oplus d\\mathbf{v}$ breaks whenever $v_2 \\neq 0$ and $c + d \\neq 0$.

@academic[pitfall,aside:true,width:35%:Using the subspace test on new operations
Testing only the two closure axioms, as for a subspace, passes $\\oplus$: every $(u_1 + v_1, 0)$ and every $c\\mathbf{v}$ lies in $\\mathbb{R}^2$. Yet $(1, 2) \\oplus \\mathbf{z} = (1 + z_1, 0)$ never equals $(1, 2)$, so there is no zero vector and this is not a vector space.
[Read more](!#pitfall-using-the-subspace-test-on-new-operations)]@

The points here are those of the whole plane, which is a vector space under the usual operations. Replacing the addition creates a new candidate, and the question is no longer which points belong to the set but how the new operation behaves on them. The same set can be a vector space under one pair of operations and fail to be one under another.

A line in $\\mathbb{R}^2$ that does not pass through the origin is not a [subspace](!/linear-algebra/vector-spaces/subspaces): it does not contain $\\mathbf{0}$, and adding two points on the line generally produces a point not on the line. These failures are useful — they confirm that the axioms distinguish genuine vector spaces from imposters.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Immediate Consequences of the Axioms`,
    content: `Several useful facts follow from the ten axioms alone. They are not additional assumptions but provable theorems.

The scalar zero and the zero vector both annihilate under scalar multiplication:

@academic[formula_callout:Scalar-Zero Property
$$0\\mathbf{v} = \\mathbf{0}, \\quad c\\mathbf{0} = \\mathbf{0}$$
/linear-algebra/formulas#scalar-zero_property]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

[The proof of the first uses distributivity](https://linearalgebranotes.com/spaces/vector-space#rule-zero-products): $0\\mathbf{v} = (0 + 0)\\mathbf{v} = 0\\mathbf{v} + 0\\mathbf{v}$, and adding $-(0\\mathbf{v})$ to both sides gives $\\mathbf{0} = 0\\mathbf{v}$. The second is similar: $c\\mathbf{0} = c(\\mathbf{0} + \\mathbf{0}) = c\\mathbf{0} + c\\mathbf{0}$.

Scaling by $-1$ produces the additive inverse:

@academic[formula_callout:Negative One Scalar
$$(-1)\\mathbf{v} = -\\mathbf{v}$$
/linear-algebra/formulas#negative_one_scalar]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This follows from $\\mathbf{v} + (-1)\\mathbf{v} = 1\\mathbf{v} + (-1)\\mathbf{v} = (1 + (-1))\\mathbf{v} = 0\\mathbf{v} = \\mathbf{0}$.`,
    afterProof: `If $c\\mathbf{v} = \\mathbf{0}$, then $c = 0$ or $\\mathbf{v} = \\mathbf{0}$. A nonzero scalar cannot annihilate a nonzero vector — [there are no zero divisors in a vector space](https://linearalgebranotes.com/spaces/vector-space#rule-no-zero-divisors).

@academic[pitfall,aside:true,width:35%:Dividing by a vector
Dividing both sides of $c\\mathbf{v} = d\\mathbf{v}$ by $\\mathbf{v}$ to get $c = d$ uses an operation the axioms never define, and it fails for $\\mathbf{v} = \\mathbf{0}$: $2 \\cdot \\mathbf{0} = 5 \\cdot \\mathbf{0}$ although $2 \\neq 5$. The correct conclusion is $c = d$ or $\\mathbf{v} = \\mathbf{0}$.
[Read more](!#pitfall-dividing-by-a-vector)]@

This fact is what takes the place of cancellation in equations between vectors. An equation of the form $c\\mathbf{v} = d\\mathbf{v}$ is first collected on one side with the distributive axiom, giving $(c - d)\\mathbf{v} = \\mathbf{0}$, and the rule above then splits it into two cases.

The zero vector is unique, and the additive inverse of each vector is unique. Both proofs are short exercises from the axioms. These facts ensure that the algebraic structure is well-defined and free of ambiguity.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Why Axioms Matter`,
    content: `Working from axioms rather than from specific examples is the mechanism that makes linear algebra so broadly applicable.

Every theorem about [linear independence](!/linear-algebra/vector-spaces/linear-independence) applies to vectors in $\\mathbb{R}^n$, to polynomials in $\\mathcal{P}_n$, to matrices in $\\mathbb{R}^{m \\times n}$, and to functions in $C[a, b]$. Every theorem about [span](!/linear-algebra/vector-spaces/span) and [basis](!/linear-algebra/vector-spaces) applies identically in all these settings. The rank-nullity theorem, the theory of [subspaces](!/linear-algebra/vector-spaces/subspaces), the classification by [dimension](!/linear-algebra/vector-spaces/dimension) — none of these need to be reproved when the objects change from column vectors to polynomials.



The axioms also make clear what is not a vector space. Attempting to apply basis theory, dimension counting, or rank arguments to a set that fails the axioms produces nonsense. Checking the axioms first is a prerequisite for using any of the tools of linear algebra.

The ten axioms are not arbitrary — they are a compact set of conditions that support the concepts of independence, span, and basis. Every axiom is used in at least one proof along the way from the definition of a vector space to [the classification theorem](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-classification) that says two spaces are isomorphic if and only if they have the same dimension.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Summary: How the Axioms Instantiate`,
    content: `The ten axioms describe an abstract structure; the canonical examples make that structure concrete. The table below collects the four standard vector spaces side by side, naming what the role of "vector" is in each, the addition and scaling rules that satisfy the axioms, the specific element that serves as the zero vector, and the recipe for the additive inverse. Reading across each row instantiates the abstract axioms in a single specific space; reading down each column shows the same axiomatic ingredient taking different concrete forms.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary sets out the ten vector space axioms of the page with the standard example and the first consequences, in four families. Each family opens with a line linking to its section, and each formula carries a sentence on what it requires or says. The buttons above the cards show one family at a time.

The first five axioms govern addition: closure, order, grouping, a zero vector and inverses. The next five govern scaling: closure, scaling twice, the two distributive laws and the scalar one. The standard example works the operations entry by entry on lists of numbers, and the consequences show that zero and minus one behave as expected.`,
    before: ``,
    after: `To check whether a set is a vector space, test closure first, since a sum or a multiple that leaves the set settles the question at once. Most of the other axioms are inherited from ordinary arithmetic, but the zero vector must lie in the set itself.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again when the axioms are checked by hand. Each is marked with a box where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip tests a vector space too lightly. Closure under scaling must hold for negative scalars and for $0$ too, new operations need all ten axioms and not just the two closures, and $c\\mathbf{v} = d\\mathbf{v}$ gives $c = d$ only when $\\mathbf{v} \\neq \\mathbf{0}$. Trying $c = -1$ and $c = 0$, or substituting $\\mathbf{v} = \\mathbf{0}$, catches each slip.`,
    link: ``,
  },
}



 const introContent = {
  title: `The Ten Rules That Define the Structure`,
  content: `A vector space is any set equipped with addition and scalar multiplication that satisfy ten axioms. These axioms capture the common algebraic behavior of Rⁿ, polynomial spaces, matrix spaces, and function spaces. By working from the axioms alone, every theorem applies to all of these settings at once.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added the 1v = v
// axiom (fact box under "Why Axioms Matter"), cancelling v from cv = dv
// (pitfall under "Immediate Consequences"), the positive reals (non-example
// and pitfall box) and subsets over {0, 1} (fact box under "The Field of
// Scalars"). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Is $0\\mathbf{v} = \\mathbf{0}$ one of the axioms?",
    answer: "No, it is a theorem proved from the ten. The proof hinges on the two zeros being different objects: the scalar zero on the left and the zero vector on the right. Writing $(0 + 0)\\mathbf{v} = 0\\mathbf{v} + 0\\mathbf{v}$ uses field addition inside the bracket and space addition outside it, and without that distinction the argument says nothing.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why do the distributive axioms bother with parentheses?",
    answer: "Because the two plus signs are different operations. In $(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$, the left one adds scalars in the field and the right one adds vectors in the space. The parentheses record which runs first, and the axiom exists precisely to assert that the two operations line up rather than assuming it.",
    sectionId: "notation"
  },
  obj3: {
    question: "Does defining addition and scaling on a set make it a vector space?",
    answer: "Not on its own. Supplying the operations is only the first step, since closure still has to be verified: the result of adding or scaling must land back inside the set. That is why continuity is a genuine hypothesis for $C[a,b]$ rather than decoration, and why the non-examples fail despite having perfectly sensible operations.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is the axiom $1\\mathbf{v} = \\mathbf{v}$ redundant?",
    answer: "No, it is the one axiom the other nine cannot replace. Keep ordinary addition and define scaling so that $c\\mathbf{v} = \\mathbf{0}$ for every scalar and every vector: closure, both distributive laws and $c(d\\mathbf{v}) = (cd)\\mathbf{v}$ all still hold, and only $1\\mathbf{v} = \\mathbf{v}$ fails. Without it, $2\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$, and the rule that $c\\mathbf{v} = \\mathbf{0}$ forces $c = 0$ or $\\mathbf{v} = \\mathbf{0}$ breaks.",
    sectionId: "10"
  },
  obj5: {
    question: "Can you cancel $\\mathbf{v}$ from both sides of $c\\mathbf{v} = d\\mathbf{v}$?",
    answer: "Only when $\\mathbf{v} \\neq \\mathbf{0}$. The axioms never define division by a vector, and the step loses a case: $2 \\cdot \\mathbf{0} = 5 \\cdot \\mathbf{0}$ although $2 \\neq 5$. The correct route collects everything on one side as $(c - d)\\mathbf{v} = \\mathbf{0}$ and then uses the fact that a vector space has no zero divisors, so either $c = d$ or $\\mathbf{v} = \\mathbf{0}$.",
    sectionId: "9"
  },
  obj6: {
    question: "Are the positive real numbers a vector space?",
    answer: "Not under ordinary addition and scaling. There is no zero vector, since no positive $z$ satisfies $x + z = x$, and scaling leaves the set as well: $(-1) \\cdot 3 = -3$ and $0 \\cdot 3 = 0$ are not positive. Testing closure with $c = 2$ or $c = \\frac{1}{2}$ hides this, because the scalars are all of $\\mathbb{R}$, not only its positive part. Always try $c = -1$ and $c = 0$.",
    sectionId: "8"
  },
  obj7: {
    question: "Can the subsets of a set form a vector space?",
    answer: "Yes, over the field $\\{0, 1\\}$ in which $1 + 1 = 0$. The sum $A + B$ keeps the elements that lie in exactly one of the two sets, the empty set is the zero vector, and scaling by $0$ or $1$ gives $\\varnothing$ or the set itself. Every vector is then its own negative, since $A + A = \\varnothing$, which over $\\mathbb{R}$ only the zero vector can do.",
    sectionId: "3"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Vector Space Axioms",
    "description": "The ten vector space axioms: addition and scalar multiplication rules, Rⁿ and abstract examples, polynomial and matrix spaces, non-examples, consequences of axioms, and why abstraction matters.",
    "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/axioms",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "College",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Vector Space Axioms"
    },
    "teaches": [
      "The ten axioms defining a vector space",
      "The field of scalars: real and complex",
      "Rⁿ as the standard vector space",
      "Polynomial, matrix, and function space examples",
      "Non-examples and axiom failures",
      "Consequences provable from axioms alone",
      "Why axiomatic abstraction powers linear algebra",
      "How the axioms instantiate across the canonical vector spaces"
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
        "name": "Linear Algebra",
        "item": "https://www.learnmathclass.com/linear-algebra"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Vector Spaces",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Axioms",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/axioms"
      }
    ]
  },
}



const conceptIntroFigures = {
    kindsTable: ciKindsTable,
  };

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'trying-only-positive-scalars', name: `Trying only positive scalars`, errorAt: 0,
        what: `Closure under scalar multiplication is tested with a few convenient scalars, usually positive ones, and the set passes. The scalars of a real vector space are all real numbers, and the negative scalars and $0$ are where such a test most often fails.`,
        wrong: [`For the positive real numbers with ordinary operations, $2 \\cdot 3 = 6$ and $\\frac{1}{2} \\cdot 3 = \\frac{3}{2}$ are positive, so the set is declared closed under scaling.`],
        right: [`The axiom demands $cx > 0$ for every real $c$ and every $x > 0$. Taking $c = -1$ and $x = 3$ gives $(-1) \\cdot 3 = -3$, which is not positive. Scalar closure fails, in addition to the missing zero vector.`],
        why: `In pictures and examples, scaling usually means stretching by a positive factor, and the scalars are thought of as sizes rather than as all the elements of the field.`,
        check: `Always try $c = -1$ and $c = 0$. Scaling by $-1$ must give the additive inverse and scaling by $0$ must give the zero vector, so both results have to lie in the set.` },
      { id: 'using-the-subspace-test-on-new-operations', name: `Using the subspace test on new operations`, errorAt: 0,
        what: `For a subset of a known vector space with the same operations, closure under addition and under scaling is enough, because the other eight axioms are inherited. With operations defined from scratch nothing is inherited, and checking only the two closures proves nothing.`,
        wrong: [`On $\\mathbb{R}^2$ with $(u_1, u_2) \\oplus (v_1, v_2) = (u_1 + v_1, 0)$ and ordinary scaling, the result $(u_1 + v_1, 0)$ is a point of $\\mathbb{R}^2$, and so is $c\\mathbf{v}$. Both closures hold, so the set is declared a vector space.`],
        right: [`Test the other axioms too. A zero vector $\\mathbf{z}$ would need $(1, 2) \\oplus \\mathbf{z} = (1 + z_1, 0) = (1, 2)$, which is impossible because $0 \\neq 2$. The distributive law fails as well: with $c = 2$, $d = 3$ and $\\mathbf{v} = (1, 2)$, $(c + d)\\mathbf{v} = 5(1, 2) = (5, 10)$, while $c\\mathbf{v} \\oplus d\\mathbf{v} = (2, 4) \\oplus (3, 6) = (5, 0)$. The set is not a vector space.`],
        why: `The subspace test is the version of the check that comes up most often, and its shortcut is carried over to settings where the eight inherited axioms were never established.`,
        check: `Ask whether the operations are the usual ones of a larger vector space. If they are not, all ten axioms have to be verified, and the zero vector is a good place to start.` },
      { id: 'dividing-by-a-vector', name: `Dividing by a vector`, errorAt: 0,
        what: `An equation such as $c\\mathbf{v} = d\\mathbf{v}$ is simplified by cancelling $\\mathbf{v}$ on both sides, as if $\\mathbf{v}$ were a nonzero number. A vector space has no division by vectors, and the cancellation loses a case.`,
        wrong: [`From $c\\mathbf{v} = d\\mathbf{v}$, divide both sides by $\\mathbf{v}$ and conclude $c = d$.`],
        right: [`Add $-(d\\mathbf{v})$ to both sides and use distributivity over scalars: $(c - d)\\mathbf{v} = \\mathbf{0}$. Since a vector space has no zero divisors, $c - d = 0$ or $\\mathbf{v} = \\mathbf{0}$, so $c = d$ or $\\mathbf{v} = \\mathbf{0}$.`],
        why: `With real numbers, $ca = da$ and $a \\neq 0$ give $c = d$ by dividing, and the same step looks natural with a bold letter in place of $a$.`,
        check: `Substitute $\\mathbf{v} = \\mathbf{0}$. Then $2 \\cdot \\mathbf{0} = \\mathbf{0} = 5 \\cdot \\mathbf{0}$, so the equation holds with $c = 2$ and $d = 5$, and any argument that concluded $c = d$ has missed this case.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'addition', name: 'Addition axioms', sub: 'Axioms 1 to 5 of [the ten axioms](!#2), for all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w}$ in $V$.', pairs: [
        [{ formula: '$\\mathbf{u} + \\mathbf{v} \\in V$', text: 'Axiom 1, closure: the sum of two vectors stays in the space, as [the ten axioms](!#2) require.' },
         { formula: '$\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$', text: 'Axiom 2: the order of the two vectors does not change the sum, from [the ten axioms](!#2).' }],
        [{ formula: '$(\\mathbf{u} + \\mathbf{v}) + \\mathbf{w} = \\mathbf{u} + (\\mathbf{v} + \\mathbf{w})$', text: 'Axiom 3: the grouping of three vectors does not change the sum, from [the ten axioms](!#2).' },
         { formula: '$\\exists\\, \\mathbf{0} \\in V: \\mathbf{v} + \\mathbf{0} = \\mathbf{v}$', text: 'Axiom 4: the space holds a zero vector that changes nothing when added, as [the ten axioms](!#2) state.' }],
        [{ formula: '$\\exists\\, -\\mathbf{v} \\in V: \\mathbf{v} + (-\\mathbf{v}) = \\mathbf{0}$', text: 'Axiom 5: every vector has an additive inverse in the space, from [the ten axioms](!#2).' }, ''],
      ] },
      { id: 'scaling', name: 'Scalar multiplication axioms', sub: 'Axioms 6 to 10 of [the ten axioms](!#2), for all scalars $c, d$ in the field $\\mathbb{F}$.', pairs: [
        [{ formula: '$c\\mathbf{v} \\in V$', text: 'Axiom 6, closure: a scalar multiple of a vector stays in the space, as [the ten axioms](!#2) require.' },
         { formula: '$c(d\\mathbf{v}) = (cd)\\mathbf{v}$', text: 'Axiom 7: scaling twice is the same as scaling once by the product, from [the ten axioms](!#2).' }],
        [{ formula: '$c(\\mathbf{u} + \\mathbf{v}) = c\\mathbf{u} + c\\mathbf{v}$', text: 'Axiom 8: a scalar distributes over a sum of vectors, from [the ten axioms](!#2).' },
         { formula: '$(c + d)\\mathbf{v} = c\\mathbf{v} + d\\mathbf{v}$', text: 'Axiom 9: a vector distributes over a sum of scalars, from [the ten axioms](!#2).' }],
        [{ formula: '$1\\mathbf{v} = \\mathbf{v}$', text: 'Axiom 10: the scalar 1 leaves every vector unchanged, as [the ten axioms](!#2) state.' }, ''],
      ] },
      { id: 'rn', name: 'The standard example', sub: 'Ordered lists of real numbers with entry-by-entry operations, from [the standard example](!#4).', pairs: [
        [{ formula: '$\\mathbb{R}^n = \\{(v_1, v_2, \\dots, v_n) : v_i \\in \\mathbb{R}\\}$', text: 'The set of all ordered $n$-tuples of real numbers, the most concrete space in [the standard example](!#4).' }, ''],
        [{ formula: '$(u_1, \\dots, u_n) + (v_1, \\dots, v_n) = (u_1 + v_1, \\dots, u_n + v_n)$', text: 'Addition entry by entry, so closure is immediate, as [the standard example](!#4) shows.' },
         { formula: '$c(v_1, \\dots, v_n) = (cv_1, \\dots, cv_n)$', text: 'Scaling multiplies every entry by $c$, from [the standard example](!#4).' }],
      ] },
      { id: 'consequences', name: 'Consequences', sub: 'Facts proved from the ten axioms alone, in [immediate consequences of the axioms](!#9).', pairs: [
        [{ formula: '$0\\mathbf{v} = \\mathbf{0}, \\quad c\\mathbf{0} = \\mathbf{0}$', text: 'The scalar zero and the zero vector both give the zero vector; [the consequences](!#9) prove it with distributivity.' },
         { formula: '$(-1)\\mathbf{v} = -\\mathbf{v}$', text: 'Scaling by $-1$ gives the additive inverse, as [the consequences](!#9) show.' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Scaling by minus one gives the additive inverse" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$(-1)\\mathbf{v} = -\\mathbf{v}$' },
    steps: [
      { math: '$\\mathbf{v} + (-1)\\mathbf{v} = 1\\mathbf{v} + (-1)\\mathbf{v}$', tag: 'identity', why: 'Scaling by $1$ changes nothing' },
      { math: '$= (1 + (-1))\\mathbf{v}$', tag: 'key step', key: true, why: 'Distributivity over the sum of scalars' },
      { math: '$= 0\\mathbf{v}$', tag: 'arithmetic', why: '$1 + (-1) = 0$' },
      { math: '$= \\mathbf{0}$', tag: 'scalar zero', why: 'The scalar-zero property $0\\mathbf{v} = \\mathbf{0}$' },
    ],
    conclusion: { text: '$(-1)\\mathbf{v} = -\\mathbf{v}$', say: 'Added to $\\mathbf{v}$ it gives $\\mathbf{0}$, which is what the additive inverse does.' },
  };

return {
  props:{
    pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    sectionsContent,
    introContent,
    vectorSpaceAxioms,
    obj8Table,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    conceptIntroFigures,
    seoData: {
      title: "Vector Space Axioms: The Ten Rules | Learn Math Class",
      description: "The ten vector space axioms: addition and scalar multiplication rules, Rⁿ and abstract examples, polynomial and matrix spaces, non-examples, consequences of axioms, and why abstraction matters.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vector-spaces/axioms",
      name: "Vector Space Axioms"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function VectorSpaceAxiomsPage({ pageTheorems, proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, vectorSpaceAxioms, obj8Table, obj9Table, summaryTable, faqQuestions, schemas, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Columns of numbers, polynomials, matrices and functions look like different kinds of object.`,
        content: [
          `Yet each can be added to another of its kind and multiplied by a number, and the result is again of the same kind.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The same two moves work on all four, and each has a zero that changes nothing.`,
        content: [
          ciTable('kindsTable'),
          `In every row, adding the zero element leaves an object as it was, and scaling by $1$ does too.`,
        ],
      },
      {
        id: 'agree',
        lead: `The rules of adding and scaling are identical in all four.`,
        content: [
          `[Vectors](!/linear-algebra/vectors) in $\\mathbb{R}^n$ can be added entry by entry and scaled by real numbers. Polynomials can be added and scaled. [Matrices](!/linear-algebra/matrix) can be added and scaled. Continuous functions on an interval can be added and scaled. In each case, the same algebraic patterns appear: addition is commutative and associative, scaling distributes over sums, adding a zero element changes nothing, and scaling by $1$ leaves every object unchanged.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [vector space](!/linear-algebra/definitions#vector_space) is a set of objects that can be added and multiplied by scalars, with the two operations obeying ten axioms.`,
        formula: [
          `A vector space is the formal extraction of these patterns. Rather than proving results separately for columns, polynomials, matrices, and functions, the axioms identify the common thread. Anything proved from the axioms alone — and that includes the entire theory of [linear independence](!/linear-algebra/vector-spaces/linear-independence), [span](!/linear-algebra/vector-spaces/span), [basis](!/linear-algebra/vector-spaces), and [dimension](!/linear-algebra/vector-spaces/dimension) — holds in every setting where the axioms are satisfied.`,
        ],
        footer: `So $\\mathbb{R}^2$, the polynomials, the $2 \\times 2$ matrices and the functions on $[0, 1]$ are all vector spaces.`,
      },
      {
        id: 'kind',
        lead: `Prove a result once from the axioms, and it holds in every vector space.`,
        content: [
          `Facts about independence, span, basis and dimension never need to be proved again for polynomials or functions. The axioms themselves are listed in [the ten axioms](!/linear-algebra/vector-spaces/axioms#2).`,
        ],
      },
      {
        id: 'caveat',
        lead: `Having an addition and a scaling is not enough.`,
        content: [
          `The positive real numbers can be added, but they contain no zero element, and $-1 \\cdot 2$ falls outside the set. With the ordinary operations they are not a vector space. More cases are in [non-examples](!/linear-algebra/vector-spaces/axioms#8).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the ten axioms, notation, the field of scalars, the standard example Rⁿ, polynomial, matrix and function spaces, non-examples, immediate consequences, why axioms matter, a summary and common pitfalls.`,
      },
    ],
  }

  const genericSections=[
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
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-vector-space-axioms-addition'} id="vector-space-axioms-addition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-vector-space-axioms-scalar'} id="vector-space-axioms-scalar" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj2-diagram'}
            id="vector-space-axioms"
            title="The ten axioms"
            source="/linear-algebra/vector-spaces/axioms"
          >
            <IdentitySheet data={vectorSpaceAxioms} theme="navy" variant="sheet" />
          </DiagramFrame>,
        ]
    },
    {
        id:'notation',
        title:sectionsContent.notation.title,
        link:'',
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
            sheet={laSpacesNotationSheet}
            current={'/linear-algebra/vector-spaces/axioms'}
          />,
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
          <Theorem key={'thm-isomorphic-to-fn'} id="isomorphic-to-fn" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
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
          <Theorem key={'thm-ode-solution-space-dimension-two'} id="ode-solution-space-dimension-two" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-axioms-non-examples-matrix'}
            id="axioms-non-examples-matrix"
            title="Non-Examples"
            source="/linear-algebra/vector-spaces/axioms"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:A single failed axiom rules a set out, and closure and the zero vector are where natural candidates usually fail.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-general-distributivity'} id="general-distributivity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-zero-and-opposite-unique'} id="zero-and-opposite-unique" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-zero-rules'} id="zero-rules" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-opposite-rules'} id="opposite-rules" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-vector-space-negative-one-scalar-proof'}
            id="vector-space-negative-one-scalar-proof"
            title="Scaling by minus one gives the additive inverse"
            source="/linear-algebra/vector-spaces/axioms"
            related={false}
            before={"The chain above, one axiom or rule per line."}
            after={"The last line uses the scalar-zero property proved just before, so the two rules come as a pair."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj9.afterProof,
          <DiagramFrame
            key={'feature-matrix-axioms-immediate-consequences-axioms-matrix'}
            id="axioms-immediate-consequences-axioms-matrix"
            title="Immediate Consequences of the Axioms"
            source="/linear-algebra/vector-spaces/axioms"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@academic[punchline:Rules such as $0\\mathbf{v} = \\mathbf{0}$ and $(-1)\\mathbf{v} = -\\mathbf{v}$ are not extra assumptions: the ten axioms already force them.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-axioms-summary-how-axioms-instantiate-matrix'}
            id="axioms-summary-how-axioms-instantiate-matrix"
            title="Summary: How the Axioms Instantiate"
            source="/linear-algebra/vector-spaces/axioms"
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
            id="vector-space-axiom-formula-summary"
            title="Vector space axioms"
            source="/linear-algebra/vector-spaces/axioms"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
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
            id="vector-space-axiom-pitfalls"
            title="Common pitfalls with the vector space axioms"
            source="/linear-algebra/vector-spaces/axioms"
            after={sectionsContent.pitfalls.after}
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
        title:`Vector Space Axioms FAQ`,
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
   {/* <Head>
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
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": seoData.name,
        "description": seoData.description,
        "keywords": seoData.keywords,
        "url": `https://www.learnmathclass.com${seoData.url}`,
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "mainEntity": {
          "@type": "Article",
          "name": seoData.name,
          "dateModified": new Date().toISOString(),
          "author": {
            "@type": "Organization",
            "name": "Learn Math Class"
          }
        }
      })
    }}
  />
</Head> */}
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Axioms related to Vector Spaces</h1>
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
   <br/>
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}