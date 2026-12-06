// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj5 aggregation, obj8 aggregation, obj9 summary capstone)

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
//   "linear independence",
//   "linearly independent vectors",
//   "linearly dependent",
//   "dependence relation",
//   "independence test row reduction",
//   "determinant independence test",
//   "homogeneous system independence",
//   "Wronskian test functions",
//   "independent set properties",
//   "geometric interpretation independence",
//   "trivial solution only",
//   "free variables dependent",
//   "linear independence abstract spaces",
//   "maximum independent vectors"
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

// //     const sectionsContent={

// //     obj1:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
  
// //     },
// //     obj2:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
  
// //     obj3:{
  
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj4:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj5:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj6:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj7:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj8:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj9:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj10:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj11:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj12:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj13:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',
  
// //     },
// //     obj14:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',
  
// //     },


// //     obj15:{
  
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     }
  
// //   }

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj5 — aggregation: behavior of independence under set operations
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation on the set</th>
//       <th style="${tableHeaders.aggregation}">Effect on independence</th>
//       <th style="${tableHeaders.aggregation}">Reasoning</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Take any subset of an independent set</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fewer vectors cannot create a new nontrivial combination equal to <b>0</b></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Add <b>w</b> with <b>w</b> ∉ <a href="/linear-algebra/vector-spaces/span" style="${linkStyle}">Span</a> of the set</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>w</b> contributes a direction not covered by the existing vectors</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Add <b>w</b> with <b>w</b> ∈ Span of the set</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independence lost &mdash; set becomes dependent</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>w</b> can already be written as a combination of the existing vectors</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reach n independent vectors in an n-dimensional space</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">automatically a <a href="/linear-algebra/vector-spaces/basis" style="${linkStyle}">basis</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spanning comes free at the maximum independent size; no further check needed</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Remove a vector from a dependent set</td>
//       <td style="padding: 12px 15px; color: #34495e;">may or may not restore independence</td>
//       <td style="padding: 12px 15px; color: #34495e;">depends on which vector is removed and how the dependence relation is structured</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj8 — aggregation: independence in two abstract vector spaces
// const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Vector space</th>
//       <th style="${tableHeaders.aggregation}">Independent set</th>
//       <th style="${tableHeaders.aggregation}">Why independent</th>
//       <th style="${tableHeaders.aggregation}">Note</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫ₙ (polynomials of degree ≤ n)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, x, x², …, xⁿ}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c₀ + c₁x + ⋯ + cₙxⁿ = 0 must hold for every real x; a nonzero polynomial of degree ≤ n has at most n roots, so every coefficient must vanish</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n + 1 vectors, exactly dim(𝒫ₙ) &mdash; standard basis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">ℝ²ˣ² (2×2 real <a href="/linear-algebra/matrix" style="${linkStyle}">matrices</a>)</td>
//       <td style="padding: 12px 15px; color: #34495e;">{E₁₁, E₁₂, E₂₁, E₂₂}</td>
//       <td style="padding: 12px 15px; color: #34495e;">c₁E₁₁ + c₂E₁₂ + c₃E₂₁ + c₄E₂₂ = O reads entry-by-entry as c₁ = c₂ = c₃ = c₄ = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">4 vectors, exactly dim(ℝ²ˣ²) &mdash; standard basis</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj9 — summary capstone: independence tests and inspection shortcuts
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Context</th>
//       <th style="${tableHeaders.summary}">Method</th>
//       <th style="${tableHeaders.summary}">What to check</th>
//       <th style="${tableHeaders.summary}">Conclusion</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set contains <b>0</b></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspection (no computation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is the zero vector in the set?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dependent &mdash; 1·<b>0</b> = <b>0</b> is a nontrivial relation</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single nonzero vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspection (no computation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is <b>v</b> ≠ <b>0</b>?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent &mdash; c<b>v</b> = <b>0</b> forces c = 0</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">More than n vectors in ℝⁿ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspection (no computation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count exceeds dimension?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dependent &mdash; no independent set in ℝⁿ exceeds n</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k vectors in ℝᵐ (general)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row-reduce the m × k <a href="/linear-algebra/matrix" style="${linkStyle}">matrix</a> A = [<b>v</b>₁ ⋯ <b>v</b>ₖ]</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">does every column contain a pivot?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent iff yes (no free variables in A<b>c</b> = <b>0</b>)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n vectors in ℝⁿ (square case)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/determinants" style="${linkStyle}">determinant</a> of the n × n matrix A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is det A ≠ 0?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent iff yes (equivalent to A invertible)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n differentiable functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/determinants/applications" style="${linkStyle}">Wronskian</a> determinant W(x)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is W(x₀) ≠ 0 at some single point x₀?</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if yes, independent; if W ≡ 0, no conclusion in general (only when the functions solve a common linear ODE)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Vectors in an abstract space</td>
//       <td style="padding: 12px 15px; color: #34495e;">apply the definition directly</td>
//       <td style="padding: 12px 15px; color: #34495e;">does c₁<b>v</b>₁ + ⋯ + cₖ<b>v</b>ₖ = <b>0</b> force every cᵢ = 0?</td>
//       <td style="padding: 12px 15px; color: #34495e;">independent iff yes; use the algebraic structure of the space (polynomial coefficients, matrix entries, etc.) to reduce to scalar equations</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `Definition`,
// //     content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in a vector space $V$ is linearly independent if the equation

// // $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$$

// // has only the trivial solution $c_1 = c_2 = \\cdots = c_k = 0$. If a nontrivial solution exists — any assignment of scalars, not all zero, that produces $\\mathbf{0}$ — the set is linearly dependent.

// // Dependence means at least one vector in the set can be expressed as a linear combination of the others. If $c_j \\neq 0$ in a nontrivial relation, then dividing by $c_j$ isolates $\\mathbf{v}_j$:

// // $$\\mathbf{v}_j = -\\frac{c_1}{c_j}\\mathbf{v}_1 - \\cdots - \\frac{c_{j-1}}{c_j}\\mathbf{v}_{j-1} - \\frac{c_{j+1}}{c_j}\\mathbf{v}_{j+1} - \\cdots - \\frac{c_k}{c_j}\\mathbf{v}_k$$

// // A single nonzero vector is always independent — the equation $c\\mathbf{v} = \\mathbf{0}$ with $\\mathbf{v} \\neq \\mathbf{0}$ forces $c = 0$. The zero vector, by contrast, is always dependent: $1 \\cdot \\mathbf{0} = \\mathbf{0}$ is a nontrivial relation. Any set containing the zero vector is therefore dependent.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `Geometric Interpretation in Rⁿ`,
// //     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, independence has clean geometric meaning.

// // Two vectors in $\\mathbb{R}^2$ are dependent if and only if they are parallel — one is a scalar multiple of the other. They point along the same line through the origin, so neither adds a direction that the other does not already cover. Two non-parallel vectors are independent and [span](!/linear-algebra/vector-spaces/span) all of $\\mathbb{R}^2$.

// // Three vectors in $\\mathbb{R}^3$ are dependent if and only if they are coplanar — all three lie in a single plane through the origin. The third vector can be written as a combination of the first two, so it provides no new reach. Three non-coplanar vectors are independent and span all of $\\mathbb{R}^3$.

// // In $\\mathbb{R}^n$, at most $n$ vectors can be independent. A set of $n + 1$ or more vectors in $\\mathbb{R}^n$ is automatically dependent, regardless of what the vectors are. This is because $\\mathbb{R}^n$ has [dimension](!/linear-algebra/vector-spaces/dimension) $n$, and no independent set can exceed the dimension.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Testing Independence: The Homogeneous System`,
// //     content: `For vectors in $\\mathbb{R}^m$, independence can be tested by row reduction. Arrange $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ as columns of an $m \\times k$ [matrix](!/linear-algebra/matrix) $A$. The independence equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is equivalent to the homogeneous system $A\\mathbf{c} = \\mathbf{0}$.

// // Row reduce $A$. The vectors are independent if and only if every column contains a pivot — that is, there are no free variables. If any column lacks a pivot, the corresponding variable is free, a nontrivial solution exists, and the set is dependent.

// // ## Worked Example: Independent Set

// // Test whether $\\mathbf{v}_1 = (1, 2, -1)$, $\\mathbf{v}_2 = (0, 1, 3)$, $\\mathbf{v}_3 = (2, 0, 1)$ are independent. Form the matrix and reduce:

// // $$A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ -1 & 3 & 1 \\end{pmatrix} \\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 3 & 3 \\end{pmatrix} \\xrightarrow{R_3 - 3R_2} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 15 \\end{pmatrix}$$

// // Three pivots in three columns — no free variables. The set is independent.

// // ## Worked Example: Dependent Set

// // Test $\\mathbf{v}_1 = (1, 0, 2)$, $\\mathbf{v}_2 = (3, 1, 4)$, $\\mathbf{v}_3 = (5, 2, 6)$, $\\mathbf{v}_4 = (0, 1, -2)$ in $\\mathbb{R}^3$. The matrix is $3 \\times 4$ — four columns but only three rows, so at most three pivots. At least one column must be free. The set is dependent without any computation, simply because four vectors in $\\mathbb{R}^3$ cannot be independent.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Testing Independence: The Determinant`,
// //     content: `When the number of vectors equals the dimension of the space, the independence question reduces to a single number. Arrange $n$ vectors in $\\mathbb{R}^n$ as columns of an $n \\times n$ matrix $A$. The set is independent if and only if

// // $$\\det(A) \\neq 0$$

// // This follows from the [invertibility equivalence](!/linear-algebra/determinants/properties): $A$ is invertible if and only if its columns are independent, and $A$ is invertible if and only if $\\det(A) \\neq 0$.

// // ## Worked Example

// // Test whether $(1, 3)$ and $(2, 5)$ are independent in $\\mathbb{R}^2$:

// // $$\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 5 \\end{pmatrix} = 5 - 6 = -1 \\neq 0$$

// // The vectors are independent.

// // The determinant test applies only to the square case — exactly $n$ vectors in $\\mathbb{R}^n$. For fewer than $n$ vectors, or for vectors in an abstract vector space, the row-reduction approach or the definition itself must be used.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Properties of Independent Sets`,
// //     content: `Several structural facts constrain how independence behaves under set operations.

// // Every subset of an independent set is independent. If no nontrivial combination of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ gives $\\mathbf{0}$, then no nontrivial combination of a subset can either — fewer vectors means fewer coefficients, all of which must still be zero.

// // Adding a vector $\\mathbf{w}$ to an independent set $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ preserves independence if and only if $\\mathbf{w} \\notin \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$. If $\\mathbf{w}$ is already in the span, it can be written as a combination of the existing vectors, creating a dependence relation. If it is outside the span, no such relation exists.

// // In an $n$-dimensional space, any independent set has at most $n$ elements. An independent set with exactly $n$ elements is automatically a [basis](!/linear-algebra/vector-spaces/basis) — the spanning condition comes for free once the count reaches the dimension. An independent set with fewer than $n$ elements can always be extended to a basis by adding more vectors.

// // Removing a vector from a dependent set may or may not restore independence. It depends on which vector is removed and which vectors participate in the dependence relation.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Dependence Relations`,
// //     content: `When a set is dependent, the nontrivial solution $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is called a dependence relation. It identifies which vectors participate in the redundancy: those with nonzero coefficients.

// // A common misconception is that dependence means every vector in the set is a combination of the others. This is false. Consider $\\{(1, 0), (0, 1), (2, 3)\\}$ in $\\mathbb{R}^2$. The set is dependent because $(2, 3) = 2(1, 0) + 3(0, 1)$, but neither $(1, 0)$ nor $(0, 1)$ is a combination of the other two alone — removing either of the first two would make the remaining pair independent.

// // The dependence relation $2(1, 0) + 3(0, 1) + (-1)(2, 3) = (0, 0)$ has all three coefficients nonzero, so all three vectors participate. But the vector that can be "removed" without shrinking the span is $(2, 3)$, because it is the one that lies in the span of the other two — not because it has the largest coefficient.

// // When the null space of the column matrix has dimension greater than $1$, there are multiple linearly independent dependence relations, and different vectors can be expressed in terms of different subsets. The pivot/free column structure from row reduction clarifies which vectors are redundant.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `The Wronskian Test for Functions`,
// //     content: `In function spaces, the column-matrix test does not apply directly because the vectors are functions, not finite tuples. The Wronskian provides an alternative.

// // Given $n$ functions $f_1, \\dots, f_n$, each differentiable at least $n - 1$ times, the [Wronskian](!/linear-algebra/determinants/applications) is the [determinant](!/linear-algebra/determinants) of the matrix whose rows are successive derivatives:

// // $$W(f_1, \\dots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & f_2(x) & \\cdots & f_n(x) \\\\ f_1'(x) & f_2'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$

// // If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at any single point $x_0$, the functions are linearly independent.

// // The converse requires caution. A Wronskian that vanishes identically does not always imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation with continuous coefficients. Without that structural guarantee, counterexamples exist where the Wronskian is zero everywhere yet the functions are independent.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Independence in Abstract Vector Spaces`,
// //     content: `The definition of independence — the only combination giving $\\mathbf{0}$ is the trivial one — applies in any vector space, not just $\\mathbb{R}^n$.

// // In the polynomial space $\\mathcal{P}_n$, the set $\\{1, x, x^2, \\dots, x^n\\}$ is independent. The equation $c_0 + c_1 x + c_2 x^2 + \\cdots + c_n x^n = 0$ for all $x$ forces every coefficient to be zero, because a nonzero polynomial of degree at most $n$ can have at most $n$ roots, but this equation must hold for every real number. Since there are $n + 1$ vectors and $\\dim(\\mathcal{P}_n) = n + 1$, this independent set is a [basis](!/linear-algebra/vector-spaces/basis).

// // In the [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{2 \\times 2}$, the four matrices

// // $$E_{11} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{12} = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{21} = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}, \\quad E_{22} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$$

// // are independent. The equation $c_1 E_{11} + c_2 E_{12} + c_3 E_{21} + c_4 E_{22} = O$ gives $\\begin{pmatrix} c_1 & c_2 \\\\ c_3 & c_4 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$, which forces all four scalars to zero.

// // In abstract spaces where vectors are not columns of numbers, the row-reduction shortcut is unavailable. Verification returns to the definition: write down the combination equal to $\\mathbf{0}$ and show that all coefficients must vanish.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Summary: Tests and Shortcuts for Independence`,
// //     content: `Determining independence rarely requires the full computation. Several no-computation shortcuts settle the question immediately for common configurations — a set containing $\\mathbf{0}$, a single nonzero vector, or more than $n$ vectors in $\\mathbb{R}^n$. When inspection alone is not enough, three distinct tests cover the remaining cases: row reduction for general vectors in $\\mathbb{R}^m$, the determinant for the square case, and the Wronskian for functions; abstract spaces fall back on the definition itself. The table below collects the full toolkit, grouped from inspection-only shortcuts down to computational tests, and notes which method applies to which context.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj5 aggregation, obj8 aggregation, obj9 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in a vector space $V$ is linearly independent when the only linear combination producing the zero vector is the trivial one:

// @academic[formula_callout:Linear Independence Equation
// $$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\text{ is independent} \\iff \\bigl(c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0} \\Rightarrow c_1 = \\cdots = c_k = 0\\bigr)$$
// /linear-algebra/formulas#linear_independence_equation]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// If a nontrivial solution exists — any assignment of scalars, not all zero, that produces $\\mathbf{0}$ — the set is linearly dependent.

// Dependence means at least one vector in the set can be expressed as a linear combination of the others. If $c_j \\neq 0$ in a nontrivial relation, then dividing by $c_j$ isolates $\\mathbf{v}_j$:

// $$\\mathbf{v}_j = -\\frac{c_1}{c_j}\\mathbf{v}_1 - \\cdots - \\frac{c_{j-1}}{c_j}\\mathbf{v}_{j-1} - \\frac{c_{j+1}}{c_j}\\mathbf{v}_{j+1} - \\cdots - \\frac{c_k}{c_j}\\mathbf{v}_k$$

// A single nonzero vector is always independent — the equation $c\\mathbf{v} = \\mathbf{0}$ with $\\mathbf{v} \\neq \\mathbf{0}$ forces $c = 0$. The zero vector, by contrast, is always dependent: $1 \\cdot \\mathbf{0} = \\mathbf{0}$ is a nontrivial relation. Any set containing the zero vector is therefore dependent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Geometric Interpretation in Rⁿ`,
//     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, independence has clean geometric meaning.

// Two vectors in $\\mathbb{R}^2$ are dependent if and only if they are parallel — one is a scalar multiple of the other. They point along the same line through the origin, so neither adds a direction that the other does not already cover. Two non-parallel vectors are independent and [span](!/linear-algebra/vector-spaces/span) all of $\\mathbb{R}^2$.

// Three vectors in $\\mathbb{R}^3$ are dependent if and only if they are coplanar — all three lie in a single plane through the origin. The third vector can be written as a combination of the first two, so it provides no new reach. Three non-coplanar vectors are independent and span all of $\\mathbb{R}^3$.

// In $\\mathbb{R}^n$, at most $n$ vectors can be independent. A set of $n + 1$ or more vectors in $\\mathbb{R}^n$ is automatically dependent, regardless of what the vectors are. This is because $\\mathbb{R}^n$ has [dimension](!/linear-algebra/vector-spaces/dimension) $n$, and no independent set can exceed the dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Testing Independence: The Homogeneous System`,
//     content: `For vectors in $\\mathbb{R}^m$, independence can be tested by row reduction. Arrange $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ as columns of an $m \\times k$ [matrix](!/linear-algebra/matrix) $A$. The independence equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is equivalent to the homogeneous system $A\\mathbf{c} = \\mathbf{0}$:

// @academic[formula_callout:Linear Independence Matrix Test
// $$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\subset \\mathbb{R}^m \\text{ is independent} \\iff A\\mathbf{c} = \\mathbf{0} \\text{ has only the trivial solution}$$
// /linear-algebra/formulas#linear_independence_matrix_test]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Row reduce $A$. The vectors are independent if and only if every column contains a pivot — that is, there are no free variables. If any column lacks a pivot, the corresponding variable is free, a nontrivial solution exists, and the set is dependent.

// ## Worked Example: Independent Set

// Test whether $\\mathbf{v}_1 = (1, 2, -1)$, $\\mathbf{v}_2 = (0, 1, 3)$, $\\mathbf{v}_3 = (2, 0, 1)$ are independent. Form the matrix and reduce:

// $$A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ -1 & 3 & 1 \\end{pmatrix} \\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 3 & 3 \\end{pmatrix} \\xrightarrow{R_3 - 3R_2} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 15 \\end{pmatrix}$$

// Three pivots in three columns — no free variables. The set is independent.

// ## Worked Example: Dependent Set

// Test $\\mathbf{v}_1 = (1, 0, 2)$, $\\mathbf{v}_2 = (3, 1, 4)$, $\\mathbf{v}_3 = (5, 2, 6)$, $\\mathbf{v}_4 = (0, 1, -2)$ in $\\mathbb{R}^3$. The matrix is $3 \\times 4$ — four columns but only three rows, so at most three pivots. At least one column must be free. The set is dependent without any computation, simply because four vectors in $\\mathbb{R}^3$ cannot be independent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Testing Independence: The Determinant`,
//     content: `When the number of vectors equals the dimension of the space, the independence question reduces to a single number. Arrange $n$ vectors in $\\mathbb{R}^n$ as columns of an $n \\times n$ matrix $A$. The set is independent precisely when this matrix has nonzero determinant:

// @academic[formula_callout:Linear Independence Determinant Test
// $$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\subset \\mathbb{R}^n \\text{ is independent} \\iff \\det[\\mathbf{v}_1\\ \\cdots\\ \\mathbf{v}_n] \\neq 0$$
// /linear-algebra/formulas#linear_independence_determinant_test]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// This follows from the [invertibility equivalence](!/linear-algebra/determinants/properties): $A$ is invertible if and only if its columns are independent, and $A$ is invertible if and only if $\\det(A) \\neq 0$.

// ## Worked Example

// Test whether $(1, 3)$ and $(2, 5)$ are independent in $\\mathbb{R}^2$:

// $$\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 5 \\end{pmatrix} = 5 - 6 = -1 \\neq 0$$

// The vectors are independent.

// The determinant test applies only to the square case — exactly $n$ vectors in $\\mathbb{R}^n$. For fewer than $n$ vectors, or for vectors in an abstract vector space, the row-reduction approach or the definition itself must be used.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Properties of Independent Sets`,
//     content: `Several structural facts constrain how independence behaves under set operations.

// Every subset of an independent set is independent. If no nontrivial combination of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ gives $\\mathbf{0}$, then no nontrivial combination of a subset can either — fewer vectors means fewer coefficients, all of which must still be zero.

// Adding a vector $\\mathbf{w}$ to an independent set $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ preserves independence if and only if $\\mathbf{w} \\notin \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$. If $\\mathbf{w}$ is already in the span, it can be written as a combination of the existing vectors, creating a dependence relation. If it is outside the span, no such relation exists.

// In an $n$-dimensional space, any independent set has at most $n$ elements. An independent set with exactly $n$ elements is automatically a [basis](!/linear-algebra/vector-spaces/basis) — the spanning condition comes for free once the count reaches the dimension. An independent set with fewer than $n$ elements can always be extended to a basis by adding more vectors.

// Removing a vector from a dependent set may or may not restore independence. It depends on which vector is removed and which vectors participate in the dependence relation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Dependence Relations`,
//     content: `When a set is dependent, the nontrivial solution $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is called a dependence relation. It identifies which vectors participate in the redundancy: those with nonzero coefficients.

// A common misconception is that dependence means every vector in the set is a combination of the others. This is false. Consider $\\{(1, 0), (0, 1), (2, 3)\\}$ in $\\mathbb{R}^2$. The set is dependent because $(2, 3) = 2(1, 0) + 3(0, 1)$, but neither $(1, 0)$ nor $(0, 1)$ is a combination of the other two alone — removing either of the first two would make the remaining pair independent.

// The dependence relation $2(1, 0) + 3(0, 1) + (-1)(2, 3) = (0, 0)$ has all three coefficients nonzero, so all three vectors participate. But the vector that can be "removed" without shrinking the span is $(2, 3)$, because it is the one that lies in the span of the other two — not because it has the largest coefficient.

// When the null space of the column matrix has dimension greater than $1$, there are multiple linearly independent dependence relations, and different vectors can be expressed in terms of different subsets. The pivot/free column structure from row reduction clarifies which vectors are redundant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Wronskian Test for Functions`,
//     content: `In function spaces, the column-matrix test does not apply directly because the vectors are functions, not finite tuples. The Wronskian provides an alternative.

// Given $n$ functions $f_1, \\dots, f_n$, each differentiable at least $n - 1$ times, the [Wronskian](!/linear-algebra/determinants/applications) is the [determinant](!/linear-algebra/determinants) of the matrix whose rows are successive derivatives:

// @academic[formula_callout:Wronskian Test
// $$W(f_1, \\ldots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & \\cdots & f_n(x) \\\\ f_1'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$
// /linear-algebra/formulas#wronskian_test]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at any single point $x_0$, the functions are linearly independent.

// The converse requires caution. A Wronskian that vanishes identically does not always imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation with continuous coefficients. Without that structural guarantee, counterexamples exist where the Wronskian is zero everywhere yet the functions are independent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Independence in Abstract Vector Spaces`,
//     content: `The definition of independence — the only combination giving $\\mathbf{0}$ is the trivial one — applies in any vector space, not just $\\mathbb{R}^n$.

// In the polynomial space $\\mathcal{P}_n$, the set $\\{1, x, x^2, \\dots, x^n\\}$ is independent. The equation $c_0 + c_1 x + c_2 x^2 + \\cdots + c_n x^n = 0$ for all $x$ forces every coefficient to be zero, because a nonzero polynomial of degree at most $n$ can have at most $n$ roots, but this equation must hold for every real number. Since there are $n + 1$ vectors and $\\dim(\\mathcal{P}_n) = n + 1$, this independent set is a [basis](!/linear-algebra/vector-spaces/basis).

// In the [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{2 \\times 2}$, the four matrices

// $$E_{11} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{12} = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{21} = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}, \\quad E_{22} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$$

// are independent. The equation $c_1 E_{11} + c_2 E_{12} + c_3 E_{21} + c_4 E_{22} = O$ gives $\\begin{pmatrix} c_1 & c_2 \\\\ c_3 & c_4 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$, which forces all four scalars to zero.

// In abstract spaces where vectors are not columns of numbers, the row-reduction shortcut is unavailable. Verification returns to the definition: write down the combination equal to $\\mathbf{0}$ and show that all coefficients must vanish.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Tests and Shortcuts for Independence`,
//     content: `Determining independence rarely requires the full computation. Several no-computation shortcuts settle the question immediately for common configurations — a set containing $\\mathbf{0}$, a single nonzero vector, or more than $n$ vectors in $\\mathbb{R}^n$. When inspection alone is not enough, three distinct tests cover the remaining cases: row reduction for general vectors in $\\mathbb{R}^m$, the determinant for the square case, and the Wronskian for functions; abstract spaces fall back on the definition itself. The table below collects the full toolkit, grouped from inspection-only shortcuts down to computational tests, and notes which method applies to which context.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


//  const introContent = {
//   title: `When No Vector Is Redundant`,
//   content: `A set of vectors is linearly independent if none of them can be built from the others. This is the formal way of saying that every vector in the set contributes something genuinely new — remove any one of them and the span shrinks. Independence is one half of what makes a basis: the half that eliminates waste.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What does linearly independent mean?",
//     answer: "A set of vectors is linearly independent if the only linear combination that produces the zero vector is the trivial one where all coefficients are zero. Equivalently, no vector in the set can be written as a combination of the others. Every vector contributes a direction that the rest cannot replicate.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you test if vectors are linearly independent?",
//     answer: "Arrange the vectors as columns of a matrix and row reduce. The vectors are independent if and only if every column contains a pivot (no free variables). For exactly n vectors in Rⁿ, the determinant test also works: independent if and only if the determinant is nonzero.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "What is a dependence relation?",
//     answer: "A dependence relation is a nontrivial linear combination c₁v₁ + ⋯ + cₖvₖ = 0 where not all coefficients are zero. It identifies which vectors are redundant: any vector with a nonzero coefficient can be expressed as a combination of the others by rearranging the equation.",
//     sectionId: "6"
//   },
//   obj4: {
//     question: "How many vectors can be independent in Rⁿ?",
//     answer: "At most n vectors can be independent in Rⁿ. Any set of n+1 or more vectors is automatically dependent, regardless of the specific vectors. An independent set of exactly n vectors in Rⁿ is automatically a basis — it spans the entire space.",
//     sectionId: "2"
//   },
//   obj5: {
//     question: "What is the Wronskian test for functions?",
//     answer: "The Wronskian is the determinant of the matrix whose rows are successive derivatives of the functions. If the Wronskian is nonzero at any single point, the functions are linearly independent. A vanishing Wronskian implies dependence only when the functions are solutions of the same linear ODE.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Linear Independence",
//     "description": "Linear independence in linear algebra: definition, geometric interpretation, row reduction and determinant tests, dependence relations, Wronskian for functions, and abstract vector spaces.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/linear-independence",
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
//       "name": "Linear Independence"
//     },
//     "teaches": [
//       "Definition of linear independence and dependence",
//       "Geometric interpretation in R² and R³",
//       "Testing independence via row reduction",
//       "Determinant test for square case",
//       "Properties of independent sets",
//       "Dependence relations and redundant vectors",
//       "Wronskian test for function spaces",
//       "Independence in abstract vector spaces",
//       "Test selection and inspection shortcuts for independence"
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
//         "name": "Linear Independence",
//         "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/linear-independence"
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

// //    return {
// //       props:{
// //          sectionsContent,
// //          introContent,
// //           seoData: {
// //         title: "Title | Learn Math Class",
// //         description: "Metadescription",
// //         keywords: keyWords.join(", "),
// //         url: "/linear-algebra/vector-spaces/linear-independence",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj5Table,
//     obj8Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Linear Independence: Definition & Tests | Learn Math Class",
//       description: "Linear independence in linear algebra: definition, geometric interpretation, row reduction and determinant tests, dependence relations, Wronskian for functions, and abstract vector spaces.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vector-spaces/linear-independence",
//       name: "Linear Independence"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {

// export default function LinearIndependencePage({seoData, sectionsContent, introContent, obj5Table, obj8Table, summaryTable, faqQuestions, schemas}) {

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
//           <div
//             key={'obj5-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj5Table }}
//           />,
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
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Independence</h1>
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



// tables-optimized: v4 | 2026-05-22 | 3 tables (obj5 aggregation, obj8 aggregation, obj9 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import TestSelector from '@/app/components/infographics/linear-algebra/TestSelector'
import RowOperationTrace from '@/app/components/infographics/linear-algebra/RowOperationTrace'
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
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import spanIndependenceDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/span-independence/spanIndependenceDiagrams'
import spanMembershipDiagrams from '@/app/components/linear-algebra copy/matrix/spanMembershipDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laSpacesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vector-spaces'
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A set of vectors is linearly independent when none of them is a combination of the others. The page gives the definition and its geometric meaning, tests independence with a homogeneous system and with the determinant, covers dependence relations, the properties of independent sets and the Wronskian test for functions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="10" y1="40" x2="28.658359213500127" y2="30.670820393249937" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="30.0,30.0 27.4,33.3 25.8,30.1" fill="#185FA5"/><line x1="10" y1="40" x2="15.662710739951862" y2="15.46158679354193" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="16.0,14.0 16.9,18.1 13.4,17.3" fill="#854F0B"/><text x="21" y="56" font-family="Georgia,serif" font-size="5.8" fill="#27500A" text-anchor="middle">independent</text><rect x="42" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="48" y1="40" x2="60.69763528681331" y2="32.744208407535254" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="62.0,32.0 59.6,35.5 57.8,32.3" fill="#185FA5"/><line x1="48" y1="40" x2="70.70433164865236" y2="26.75580653828613" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round"/><polygon points="72.0,26.0 69.7,29.5 67.8,26.3" fill="#854F0B"/><text x="59" y="56" font-family="Georgia,serif" font-size="5.8" fill="#854F0B" text-anchor="middle">dependent</text><text x="40" y="72" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">c&#8321;v&#8321; + c&#8322;v&#8322; = 0</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Tests and Shortcuts for Independence"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Context","features":[{"id":"c1","name":"Method","type":"text"},{"id":"c2","name":"What to check","type":"text"},{"id":"c3","name":"Conclusion","type":"text"}],"items":[{"id":"r1","name":"Set contains **0**","values":{"c1":"inspection (no computation)","c2":"is the zero vector in the set?","c3":"dependent — 1·**0** = **0** is a nontrivial relation"}},{"id":"r2","name":"Single nonzero vector","values":{"c1":"inspection (no computation)","c2":"is **v** ≠ **0**?","c3":"independent — c**v** = **0** forces c = 0"}},{"id":"r3","name":"More than n vectors in ℝⁿ","values":{"c1":"inspection (no computation)","c2":"count exceeds dimension?","c3":"dependent — no independent set in ℝⁿ exceeds n"}},{"id":"r4","name":"k vectors in ℝᵐ (general)","values":{"c1":"row-reduce the m × k [matrix](!/linear-algebra/matrix) A = [**v**₁ ⋯ **v**ₖ]","c2":"does every column contain a pivot?","c3":"independent iff yes (no free variables in A**c** = **0**)"}},{"id":"r5","name":"n vectors in ℝⁿ (square case)","values":{"c1":"[determinant](!/linear-algebra/determinants) of the n × n matrix A","c2":"is det A ≠ 0?","c3":"independent iff yes (equivalent to A invertible)"}},{"id":"r6","name":"n differentiable functions","values":{"c1":"[Wronskian](!/linear-algebra/determinants/applications) determinant W(x)","c2":"is W(x₀) ≠ 0 at some single point x₀?","c3":"if yes, independent; if W ≡ 0, no conclusion in general (only when the functions solve a common linear ODE)"}},{"id":"r7","name":"Vectors in an abstract space","values":{"c1":"apply the definition directly","c2":"does c₁**v**₁ + ⋯ + cₖ**v**ₖ = **0** force every cᵢ = 0?","c3":"independent iff yes; use the algebraic structure of the space (polynomial coefficients, matrix entries, etc.) to reduce to scalar equations"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Independence in Abstract Vector Spaces"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Vector space","features":[{"id":"c1","name":"Independent set","type":"text"},{"id":"c2","name":"Why independent","type":"text"},{"id":"c3","name":"Note","type":"text"}],"items":[{"id":"r1","name":"𝒫ₙ (polynomials of degree ≤ n)","values":{"c1":"{1, x, x², …, xⁿ}","c2":"c₀ + c₁x + ⋯ + cₙxⁿ = 0 must hold for every real x; a nonzero polynomial of degree ≤ n has at most n roots, so every coefficient must vanish","c3":"n + 1 vectors, exactly dim(𝒫ₙ) — standard basis"}},{"id":"r2","name":"ℝ²ˣ² (2×2 real [matrices](!/linear-algebra/matrix))","values":{"c1":"{E₁₁, E₁₂, E₂₁, E₂₂}","c2":"c₁E₁₁ + c₂E₁₂ + c₃E₂₁ + c₄E₂₂ = O reads entry-by-entry as c₁ = c₂ = c₃ = c₄ = 0","c3":"4 vectors, exactly dim(ℝ²ˣ²) — standard basis"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Test vectors for linear independence", href: "/linear-algebra/vector-spaces/methods/linear-independence-test", desc: "Put the vectors in the columns of a matrix and count pivots, or use the determinant.", level: "composite", here: "#3" },
    ] },
    { title: "More vector space methods", items: [
      { skill: "Test whether a vector is in a span", href: "/linear-algebra/vector-spaces/methods/span-test", desc: "Row reduce the augmented matrix: consistent means yes. A pivot in every row means the set spans Rⁿ.", level: "composite" },
      { skill: "Find a basis", href: "/linear-algebra/vector-spaces/methods/find-basis", desc: "Row reduce once: the pivot columns of the original matrix, or one vector per free variable.", level: "composite" },
      { skill: "Find the dimension of a subspace", href: "/linear-algebra/vector-spaces/methods/dimension", desc: "Count the vectors in a basis: the rank for a span, n minus the rank for a solution set.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system by Gaussian elimination", href: "/linear-algebra/linear-systems/methods/gaussian-elimination", desc: "Reduce the augmented matrix to echelon form, then back-substitute from the bottom row up.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vector-spaces/methods", label: "All vector space methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/vector-spaces/linear-independence')
const keyWords = [
  "linear independence",
  "linearly independent vectors",
  "linearly dependent",
  "dependence relation",
  "independence test row reduction",
  "determinant independence test",
  "homogeneous system independence",
  "Wronskian test functions",
  "independent set properties",
  "geometric interpretation independence",
  "trivial solution only",
  "free variables dependent",
  "linear independence abstract spaces",
  "maximum independent vectors"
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

//     const sectionsContent={

//     obj1:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj8:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj10:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj11:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj12:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj13:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },
//     obj14:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },


//     obj15:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     }
  
//   }

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj5 — aggregation: behavior of independence under set operations
// obj5 — what survives an operation on an independent set, and what does not
const independenceProperties = {
  kicker: 'Vector spaces \u00B7 independence',
  title: 'What operations do to an independent set',
  tallyLabel: 'operations',
  intro: 'Independence is fragile in one direction and robust in the other: removing vectors can never break it, adding them usually does. The two entries that read &quot;may or may not&quot; are the ones worth reading closely.',
  footnote: 'The asymmetry has a single source. Independence is a statement that no nontrivial combination gives $\\mathbf{0}$, so a smaller set has fewer combinations to worry about and cannot acquire a relation it did not have. Adding a vector adds combinations, and only one of them needs to vanish for the property to be lost.',
  laws: [
    {
      name: 'Any subset',
      anchor: '#5',
      statement: '$S$ independent $\\Rightarrow$ every $T \\subseteq S$ independent',
      verdict: 'holds',
      requires: 'any subset, including the empty one',
      note: 'Removing vectors can never create a dependence. A nontrivial combination among the survivors would have been a nontrivial combination in the original set, with zero coefficients on the removed vectors \u2014 so the original was never independent to begin with.',
    },
    {
      name: 'Adding a vector outside the span',
      anchor: '#5',
      statement: '$\\mathbf{v} \\notin \\operatorname{span}(S) \\Rightarrow S \\cup \\{\\mathbf{v}\\}$ independent',
      verdict: 'conditional',
      holdsWhen: '$\\mathbf{v}$ lies outside $\\operatorname{span}(S)$',
      note: 'A genuinely new direction extends the set safely. This is the step that builds a [basis](!/linear-algebra/vector-spaces/basis) one vector at a time \u2014 keep adding from outside the current span until the span is everything.',
    },
    {
      name: 'Adding a vector inside the span',
      anchor: '#5',
      statement: '$\\mathbf{v} \\in \\operatorname{span}(S) \\Rightarrow S \\cup \\{\\mathbf{v}\\}$ dependent',
      verdict: 'fails',
      failsWhen: '$\\mathbf{v}$ is any combination of $S$',
      note: 'The new vector is already expressible, and writing it as a combination and moving everything to one side gives a nontrivial relation immediately. Note this includes $\\mathbf{v} = \\mathbf{0}$, which lies in every span \u2014 which is why no independent set can contain the zero vector.',
    },
    {
      name: 'Exceeding the dimension',
      anchor: '#5',
      statement: '$|S| > n$ in an $n$-dimensional space $\\Rightarrow$ dependent',
      verdict: 'fails',
      failsWhen: 'more vectors than dimensions',
      note: 'No counting or computation required \u2014 the conclusion follows from the size alone. This is the fastest of all the [independence tests](#9), and the reason a homogeneous system with more unknowns than equations always has a nontrivial solution.',
    },
    {
      name: 'Reaching the dimension',
      anchor: '#5',
      statement: '$|S| = n$ and $S$ independent $\\Rightarrow S$ is a basis',
      verdict: 'conditional',
      holdsWhen: 'the space has dimension exactly $n$',
      note: 'Spanning comes free at the maximum independent size \u2014 no separate check needed. The converse shortcut also holds: $n$ vectors that span are automatically independent. Either property plus the right count gives the other.',
    },
    {
      name: 'Removing from a dependent set',
      anchor: '#6',
      statement: 'dependence may or may not be repaired',
      verdict: 'conditional',
      verdictLabel: 'Depends which',
      holdsWhen: 'the removed vector participates in every dependence relation',
      failsWhen: 'other relations survive without it',
      commonError: 'assuming any removal restores independence',
      note: 'Removing a vector that appears in the only relation repairs the set; removing one that does not leaves the relation intact. Which vectors are candidates is read off the [dependence relation](#6) itself, not guessed.',
      witness: {
        label: 'Both outcomes',
        lines: [
          'S = {(1,0), (2,0), (0,1)} \u2014 dependent, one relation',
          'remove (2,0)  \u2192 independent',
          'remove (0,1)  \u2192 still dependent: (2,0) = 2(1,0)',
        ],
      },
    },
  ],
}

// obj8 — aggregation: independence in two abstract vector spaces
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Vector space</th>
      <th style="${tableHeaders.aggregation}">Independent set</th>
      <th style="${tableHeaders.aggregation}">Why independent</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">𝒫ₙ (polynomials of degree ≤ n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, x, x², …, xⁿ}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c₀ + c₁x + ⋯ + cₙxⁿ = 0 must hold for every real x; a nonzero polynomial of degree ≤ n has at most n roots, so every coefficient must vanish</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n + 1 vectors, exactly dim(𝒫ₙ) &mdash; standard basis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">ℝ²ˣ² (2×2 real <a href="/linear-algebra/matrix" style="${linkStyle}">matrices</a>)</td>
      <td style="padding: 12px 15px; color: #34495e;">{E₁₁, E₁₂, E₂₁, E₂₂}</td>
      <td style="padding: 12px 15px; color: #34495e;">c₁E₁₁ + c₂E₁₂ + c₃E₂₁ + c₄E₂₂ = O reads entry-by-entry as c₁ = c₂ = c₃ = c₄ = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">4 vectors, exactly dim(ℝ²ˣ²) &mdash; standard basis</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: independence tests and inspection shortcuts
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Context</th>
      <th style="${tableHeaders.summary}">Method</th>
      <th style="${tableHeaders.summary}">What to check</th>
      <th style="${tableHeaders.summary}">Conclusion</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set contains <b>0</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspection (no computation)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is the zero vector in the set?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dependent &mdash; 1·<b>0</b> = <b>0</b> is a nontrivial relation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single nonzero vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspection (no computation)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is <b>v</b> ≠ <b>0</b>?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent &mdash; c<b>v</b> = <b>0</b> forces c = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">More than n vectors in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inspection (no computation)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">count exceeds dimension?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dependent &mdash; no independent set in ℝⁿ exceeds n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">k vectors in ℝᵐ (general)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">row-reduce the m × k <a href="/linear-algebra/matrix" style="${linkStyle}">matrix</a> A = [<b>v</b>₁ ⋯ <b>v</b>ₖ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">does every column contain a pivot?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent iff yes (no free variables in A<b>c</b> = <b>0</b>)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n vectors in ℝⁿ (square case)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/determinants" style="${linkStyle}">determinant</a> of the n × n matrix A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is det A ≠ 0?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">independent iff yes (equivalent to A invertible)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n differentiable functions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/determinants/applications" style="${linkStyle}">Wronskian</a> determinant W(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">is W(x₀) ≠ 0 at some single point x₀?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if yes, independent; if W ≡ 0, no conclusion in general (only when the functions solve a common linear ODE)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Vectors in an abstract space</td>
      <td style="padding: 12px 15px; color: #34495e;">apply the definition directly</td>
      <td style="padding: 12px 15px; color: #34495e;">does c₁<b>v</b>₁ + ⋯ + cₖ<b>v</b>ₖ = <b>0</b> force every cᵢ = 0?</td>
      <td style="padding: 12px 15px; color: #34495e;">independent iff yes; use the algebraic structure of the space (polynomial coefficients, matrix entries, etc.) to reduce to scalar equations</td>
    </tr>
  </tbody>
</table>
`

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `Definition`,
//     content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in a vector space $V$ is linearly independent if the equation

// $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$$

// has only the trivial solution $c_1 = c_2 = \\cdots = c_k = 0$. If a nontrivial solution exists — any assignment of scalars, not all zero, that produces $\\mathbf{0}$ — the set is linearly dependent.

// Dependence means at least one vector in the set can be expressed as a linear combination of the others. If $c_j \\neq 0$ in a nontrivial relation, then dividing by $c_j$ isolates $\\mathbf{v}_j$:

// $$\\mathbf{v}_j = -\\frac{c_1}{c_j}\\mathbf{v}_1 - \\cdots - \\frac{c_{j-1}}{c_j}\\mathbf{v}_{j-1} - \\frac{c_{j+1}}{c_j}\\mathbf{v}_{j+1} - \\cdots - \\frac{c_k}{c_j}\\mathbf{v}_k$$

// A single nonzero vector is always independent — the equation $c\\mathbf{v} = \\mathbf{0}$ with $\\mathbf{v} \\neq \\mathbf{0}$ forces $c = 0$. The zero vector, by contrast, is always dependent: $1 \\cdot \\mathbf{0} = \\mathbf{0}$ is a nontrivial relation. Any set containing the zero vector is therefore dependent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Geometric Interpretation in Rⁿ`,
//     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, independence has clean geometric meaning.

// Two vectors in $\\mathbb{R}^2$ are dependent if and only if they are parallel — one is a scalar multiple of the other. They point along the same line through the origin, so neither adds a direction that the other does not already cover. Two non-parallel vectors are independent and [span](!/linear-algebra/vector-spaces/span) all of $\\mathbb{R}^2$.

// Three vectors in $\\mathbb{R}^3$ are dependent if and only if they are coplanar — all three lie in a single plane through the origin. The third vector can be written as a combination of the first two, so it provides no new reach. Three non-coplanar vectors are independent and span all of $\\mathbb{R}^3$.

// In $\\mathbb{R}^n$, at most $n$ vectors can be independent. A set of $n + 1$ or more vectors in $\\mathbb{R}^n$ is automatically dependent, regardless of what the vectors are. This is because $\\mathbb{R}^n$ has [dimension](!/linear-algebra/vector-spaces/dimension) $n$, and no independent set can exceed the dimension.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Testing Independence: The Homogeneous System`,
//     content: `For vectors in $\\mathbb{R}^m$, independence can be tested by row reduction. Arrange $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ as columns of an $m \\times k$ [matrix](!/linear-algebra/matrix) $A$. The independence equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is equivalent to the homogeneous system $A\\mathbf{c} = \\mathbf{0}$.

// Row reduce $A$. The vectors are independent if and only if every column contains a pivot — that is, there are no free variables. If any column lacks a pivot, the corresponding variable is free, a nontrivial solution exists, and the set is dependent.

// ## Worked Example: Independent Set

// Test whether $\\mathbf{v}_1 = (1, 2, -1)$, $\\mathbf{v}_2 = (0, 1, 3)$, $\\mathbf{v}_3 = (2, 0, 1)$ are independent. Form the matrix and reduce:

// $$A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ -1 & 3 & 1 \\end{pmatrix} \\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 3 & 3 \\end{pmatrix} \\xrightarrow{R_3 - 3R_2} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 15 \\end{pmatrix}$$

// Three pivots in three columns — no free variables. The set is independent.

// ## Worked Example: Dependent Set

// Test $\\mathbf{v}_1 = (1, 0, 2)$, $\\mathbf{v}_2 = (3, 1, 4)$, $\\mathbf{v}_3 = (5, 2, 6)$, $\\mathbf{v}_4 = (0, 1, -2)$ in $\\mathbb{R}^3$. The matrix is $3 \\times 4$ — four columns but only three rows, so at most three pivots. At least one column must be free. The set is dependent without any computation, simply because four vectors in $\\mathbb{R}^3$ cannot be independent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Testing Independence: The Determinant`,
//     content: `When the number of vectors equals the dimension of the space, the independence question reduces to a single number. Arrange $n$ vectors in $\\mathbb{R}^n$ as columns of an $n \\times n$ matrix $A$. The set is independent if and only if

// $$\\det(A) \\neq 0$$

// This follows from the [invertibility equivalence](!/linear-algebra/determinants/properties): $A$ is invertible if and only if its columns are independent, and $A$ is invertible if and only if $\\det(A) \\neq 0$.

// ## Worked Example

// Test whether $(1, 3)$ and $(2, 5)$ are independent in $\\mathbb{R}^2$:

// $$\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 5 \\end{pmatrix} = 5 - 6 = -1 \\neq 0$$

// The vectors are independent.

// The determinant test applies only to the square case — exactly $n$ vectors in $\\mathbb{R}^n$. For fewer than $n$ vectors, or for vectors in an abstract vector space, the row-reduction approach or the definition itself must be used.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Properties of Independent Sets`,
//     content: `Several structural facts constrain how independence behaves under set operations.

// Every subset of an independent set is independent. If no nontrivial combination of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ gives $\\mathbf{0}$, then no nontrivial combination of a subset can either — fewer vectors means fewer coefficients, all of which must still be zero.

// Adding a vector $\\mathbf{w}$ to an independent set $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ preserves independence if and only if $\\mathbf{w} \\notin \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$. If $\\mathbf{w}$ is already in the span, it can be written as a combination of the existing vectors, creating a dependence relation. If it is outside the span, no such relation exists.

// In an $n$-dimensional space, any independent set has at most $n$ elements. An independent set with exactly $n$ elements is automatically a [basis](!/linear-algebra/vector-spaces/basis) — the spanning condition comes for free once the count reaches the dimension. An independent set with fewer than $n$ elements can always be extended to a basis by adding more vectors.

// Removing a vector from a dependent set may or may not restore independence. It depends on which vector is removed and which vectors participate in the dependence relation.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Dependence Relations`,
//     content: `When a set is dependent, the nontrivial solution $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is called a dependence relation. It identifies which vectors participate in the redundancy: those with nonzero coefficients.

// A common misconception is that dependence means every vector in the set is a combination of the others. This is false. Consider $\\{(1, 0), (0, 1), (2, 3)\\}$ in $\\mathbb{R}^2$. The set is dependent because $(2, 3) = 2(1, 0) + 3(0, 1)$, but neither $(1, 0)$ nor $(0, 1)$ is a combination of the other two alone — removing either of the first two would make the remaining pair independent.

// The dependence relation $2(1, 0) + 3(0, 1) + (-1)(2, 3) = (0, 0)$ has all three coefficients nonzero, so all three vectors participate. But the vector that can be "removed" without shrinking the span is $(2, 3)$, because it is the one that lies in the span of the other two — not because it has the largest coefficient.

// When the null space of the column matrix has dimension greater than $1$, there are multiple linearly independent dependence relations, and different vectors can be expressed in terms of different subsets. The pivot/free column structure from row reduction clarifies which vectors are redundant.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Wronskian Test for Functions`,
//     content: `In function spaces, the column-matrix test does not apply directly because the vectors are functions, not finite tuples. The Wronskian provides an alternative.

// Given $n$ functions $f_1, \\dots, f_n$, each differentiable at least $n - 1$ times, the [Wronskian](!/linear-algebra/determinants/applications) is the [determinant](!/linear-algebra/determinants) of the matrix whose rows are successive derivatives:

// $$W(f_1, \\dots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & f_2(x) & \\cdots & f_n(x) \\\\ f_1'(x) & f_2'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$

// If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at any single point $x_0$, the functions are linearly independent.

// The converse requires caution. A Wronskian that vanishes identically does not always imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation with continuous coefficients. Without that structural guarantee, counterexamples exist where the Wronskian is zero everywhere yet the functions are independent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Independence in Abstract Vector Spaces`,
//     content: `The definition of independence — the only combination giving $\\mathbf{0}$ is the trivial one — applies in any vector space, not just $\\mathbb{R}^n$.

// In the polynomial space $\\mathcal{P}_n$, the set $\\{1, x, x^2, \\dots, x^n\\}$ is independent. The equation $c_0 + c_1 x + c_2 x^2 + \\cdots + c_n x^n = 0$ for all $x$ forces every coefficient to be zero, because a nonzero polynomial of degree at most $n$ can have at most $n$ roots, but this equation must hold for every real number. Since there are $n + 1$ vectors and $\\dim(\\mathcal{P}_n) = n + 1$, this independent set is a [basis](!/linear-algebra/vector-spaces/basis).

// In the [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{2 \\times 2}$, the four matrices

// $$E_{11} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{12} = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{21} = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}, \\quad E_{22} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$$

// are independent. The equation $c_1 E_{11} + c_2 E_{12} + c_3 E_{21} + c_4 E_{22} = O$ gives $\\begin{pmatrix} c_1 & c_2 \\\\ c_3 & c_4 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$, which forces all four scalars to zero.

// In abstract spaces where vectors are not columns of numbers, the row-reduction shortcut is unavailable. Verification returns to the definition: write down the combination equal to $\\mathbf{0}$ and show that all coefficients must vanish.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Summary: Tests and Shortcuts for Independence`,
//     content: `Determining independence rarely requires the full computation. Several no-computation shortcuts settle the question immediately for common configurations — a set containing $\\mathbf{0}$, a single nonzero vector, or more than $n$ vectors in $\\mathbb{R}^n$. When inspection alone is not enough, three distinct tests cover the remaining cases: row reduction for general vectors in $\\mathbb{R}^m$, the determinant for the square case, and the Wronskian for functions; abstract spaces fall back on the definition itself. The table below collects the full toolkit, grouped from inspection-only shortcuts down to computational tests, and notes which method applies to which context.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj5 aggregation, obj8 aggregation, obj9 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "Definition") — template F, two
// descriptions shown to agree. Running instance: {(1, 0), (0, 1), (1, 1)}
// against {(1, 2), (3, 1)}. Old obj1 text is kept in sectionsContent.obj1,
// unused; its two formula boxes with link, corollary box and four passages
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBothTable = ciTableOpen(['set', 'a redundant vector?', 'a combination with weights not all 0 that gives 0?', 'verdict']) +
  ciRow(['{(1, 0), (0, 1), (1, 1)}', 'yes: (1, 1) = (1, 0) + (0, 1)', 'yes: 1·(1, 0) + 1·(0, 1) − 1·(1, 1) = 0', 'dependent'], { color: '#a4243b', cols: [3] }) +
  ciRow(['{(1, 2), (3, 1)}', 'no: neither is a multiple of the other', 'no: only 0·(1, 2) + 0·(3, 1)', 'independent'], { shade: true, last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Definition`,
    content: `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in a vector space $V$ is linearly independent when the only linear combination producing the zero vector is the trivial one:

@academic[formula_callout:Linear Independence Equation
$$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\text{ is independent} \\iff \\bigl(c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0} \\Rightarrow c_1 = \\cdots = c_k = 0\\bigr)$$
/linear-algebra/formulas#linear_independence_equation]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

If a nontrivial solution exists — any assignment of scalars, not all zero, that produces $\\mathbf{0}$ — the set is linearly dependent.

Dependence means at least one vector in the set can be expressed as a linear combination of the others. If $c_j \\neq 0$ in a nontrivial relation, then dividing by $c_j$ isolates $\\mathbf{v}_j$:

@academic[formula_callout:Definition
$$\\mathbf{v}_j = -\\frac{c_1}{c_j}\\mathbf{v}_1 - \\cdots - \\frac{c_{j-1}}{c_j}\\mathbf{v}_{j-1} - \\frac{c_{j+1}}{c_j}\\mathbf{v}_{j+1} - \\cdots - \\frac{c_k}{c_j}\\mathbf{v}_k$$]@

The zero vector, by contrast, is always dependent: $1 \\cdot \\mathbf{0} = \\mathbf{0}$ is a nontrivial relation. Any set containing the zero vector is therefore dependent.`,
    before: ``,
    after: ``,
    link: ``,
  },

  notation: {
    title: `Linear Independence Notation`,
    lead: `A property defined by an arrow rather than a formula — what is written is not an equation to solve but an implication that must hold — plus a named witness for when it fails, and a determinant wearing a different letter because its entries are functions. All catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited: `$\\mathbf{0}$ and the bold-vector convention come from [vector notation](!/linear-algebra/vectors/basic-operations#notation); set braces and the subscripted list from [span notation](!/linear-algebra/vector-spaces/span#notation); $A\\mathbf{x} = \\mathbf{0}$ and the trivial solution from [homogeneous system notation](!/linear-algebra/linear-systems/homogeneous#notation); $\\det$ from [determinant notation](!/linear-algebra/determinants/properties#notation).`,
    entries: [
      {
        id: 'implication-definition',
        tex: `$c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0} \\;\\Rightarrow\\; c_1 = \\cdots = c_k = 0$`,
        read: `if a combination vanishes, then every coefficient was zero`,
        means: `The arrow is the definition. What is written is not an equation to be solved but a **conditional that must hold for all coefficients**: whenever the combination collapses to $\\mathbf{0}$, the only way it happened was trivially. **Definition** above states it in exactly this shape.`,
        cases: `Note which side is bold: the left $\\mathbf{0}$ is the zero **vector**, the right zeros are **scalars** — the same equation carries both, and the [bold-zero convention](!/linear-algebra/linear-systems/homogeneous#notation) is what keeps them apart.`,
        confusedWith: `Reading it as a system to solve. $c_1\\mathbf{v}_1 + \\cdots = \\mathbf{0}$ always has the trivial solution, so finding it proves nothing; independence is the claim that **no other** solution exists, which is why the statement needs an implication rather than an equation.`,
      },
      {
        id: 'dependence-relation',
        tex: `$c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ with some $c_i \\neq 0$`,
        read: `a dependence relation — an explicit witness to dependence`,
        means: `Dependence gets a named object rather than a mere negation: a **dependence relation** is one specific combination with at least one nonzero coefficient, and exhibiting it settles the question — **Dependence Relations** below works with them directly.`,
        cases: `Any single nonzero coefficient lets that vector be solved for in terms of the others, which is the sense in which one of them is redundant; a set can carry many different dependence relations, and the notation names an individual witness, not the whole failure.`,
        confusedWith: `"Dependent" as a claim about every vector. A dependent set need not have every vector redundant — the list $(\\mathbf{v}, \\mathbf{v}, \\mathbf{w})$ is dependent while $\\mathbf{w}$ may be unrelated to the rest; the relation identifies which vectors participate.`,
      },
      {
        id: 'wronskian',
        tex: `$W(f_1, \\ldots, f_n)(x)$`,
        read: `the Wronskian of the functions, evaluated at x`,
        means: `A determinant with its own letter because its entries are **functions and their derivatives**, so the value varies with $x$ — hence the second argument list. **The Wronskian Test for Functions** below builds it; it is the independence test transplanted from vectors to function spaces.`,
        cases: `The test is one-directional in a way the notation hides: $W \\neq 0$ at a single point **proves** independence, while $W \\equiv 0$ proves nothing in general — a genuinely one-way implication, unlike the determinant test for vectors in $\\mathbb{R}^n$, which decides both ways.`,
        confusedWith: `An ordinary [determinant](!/linear-algebra/determinants/properties#notation) of numbers. $W$ is a **function** of $x$, so asking whether "the Wronskian is zero" needs a point or an interval attached before it means anything.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/vector-spaces`,
    parentLabel: `Vector Spaces`,
    before: ``,
    after: ``,
    link: ``,
  },

  obj2: {
    title: `Geometric Interpretation in Rⁿ`,
    content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, independence has clean geometric meaning.

Two vectors in $\\mathbb{R}^2$ [are dependent if and only if they are parallel](https://linearalgebranotes.com/vectors/linear-independence#rule-two-vectors) — one is a scalar multiple of the other. They point along the same line through the origin, so neither adds a direction that the other does not already cover. Two non-parallel vectors are independent and [span](!/linear-algebra/vector-spaces/span) all of $\\mathbb{R}^2$.

@academic[pitfall,aside:true,width:35%:Checking only pairs
Calling $(1, 0, 0)$, $(0, 1, 0)$, $(1, 1, 0)$ independent because no two are parallel misses $(1, 1, 0) = (1, 0, 0) + (0, 1, 0)$. All three lie in the plane $z = 0$, so the set is dependent.
[Read more](!#pitfall-checking-only-pairs)]@

Three vectors in $\\mathbb{R}^3$ are dependent if and only if they are coplanar — all three lie in a single plane through the origin. The third vector can be written as a combination of the first two, so it provides no new reach. Three non-coplanar vectors are independent and span all of $\\mathbb{R}^3$.

`,
    contentAfterRule1: `

This is because $\\mathbb{R}^n$ has [dimension](!/linear-algebra/vector-spaces/dimension) $n$, and [no independent set can exceed the dimension](https://linearalgebranotes.com/vectors/linear-independence#rule-too-many).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Testing Independence: The Homogeneous System`,
    content: `For vectors in $\\mathbb{R}^m$, [independence can be tested by row reduction](https://calculatematrix.com/vector-calculators/linear-independence#algorithm). Arrange $\\mathbf{v}_1, \\dots, \\mathbf{v}_k$ as columns of an $m \\times k$ [matrix](!/linear-algebra/matrix) $A$. The independence equation $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is equivalent to the homogeneous system $A\\mathbf{c} = \\mathbf{0}$:

@academic[formula_callout:Linear Independence Matrix Test
$$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\subset \\mathbb{R}^m \\text{ is independent} \\iff A\\mathbf{c} = \\mathbf{0} \\text{ has only the trivial solution}$$
/linear-algebra/formulas#linear_independence_matrix_test]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Row reduce $A$. The vectors are independent if and only if every column contains a pivot — that is, there are no free variables. If any column lacks a pivot, the corresponding variable is free, [a nontrivial solution exists](https://linearalgebranotes.com/systems/homogeneous-systems#rule-nontrivial-iff), and the set is dependent.

## Worked Example: Independent Set

Test whether $\\mathbf{v}_1 = (1, 2, -1)$, $\\mathbf{v}_2 = (0, 1, 3)$, $\\mathbf{v}_3 = (2, 0, 1)$ are independent. Form the matrix and reduce:

@academic[formula_callout:Testing Independence: The Homogeneous System
$$A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ -1 & 3 & 1 \\end{pmatrix} \\xrightarrow{R_2 - 2R_1,\\; R_3 + R_1} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 3 & 3 \\end{pmatrix} \\xrightarrow{R_3 - 3R_2} \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 15 \\end{pmatrix}$$]@

Three pivots in three columns — no free variables. The set is independent.

@academic[pitfall,aside:true,width:35%:Reading a zero row as dependence
Calling $(1, 0, 1)$, $(0, 1, 2)$ dependent because their $3 \\times 2$ matrix reduces to $\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ reads the wrong part. Both columns hold a pivot, so the set is independent.
[Read more](!#pitfall-reading-a-zero-row-as-dependence)]@

The pivots are read column by column, one column for each vector. Here the matrix is square, so three pivot columns also fill all three rows of the echelon form. With fewer vectors than entries the matrix is taller than it is wide: two vectors in $\\mathbb{R}^3$ give a $3 \\times 2$ matrix, and at most two of its three rows can hold a pivot. Whether every column still has one is what decides independence.

@academic[example:Worked Example: Dependent Set

Test $\\mathbf{v}_1 = (1, 0, 2)$, $\\mathbf{v}_2 = (3, 1, 4)$, $\\mathbf{v}_3 = (5, 2, 6)$, $\\mathbf{v}_4 = (0, 1, -2)$ in $\\mathbb{R}^3$. The matrix is $3 \\times 4$ — four columns but only three rows, so at most three pivots. At least one column must be free. The set is dependent without any computation, simply because four vectors in $\\mathbb{R}^3$ cannot be independent.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Testing Independence: The Determinant`,
    content: `When the number of vectors equals the dimension of the space, the independence question reduces to a single number. Arrange $n$ vectors in $\\mathbb{R}^n$ as columns of an $n \\times n$ matrix $A$. The set is independent precisely when [this matrix has nonzero determinant](https://calculatematrix.com/matrix-calculators/determinant#about):

@academic[formula_callout:Linear Independence Determinant Test
$$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\subset \\mathbb{R}^n \\text{ is independent} \\iff \\det[\\mathbf{v}_1\\ \\cdots\\ \\mathbf{v}_n] \\neq 0$$
/linear-algebra/formulas#linear_independence_determinant_test]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This follows from the [invertibility equivalence](!/linear-algebra/determinants/properties): $A$ is invertible if and only if its columns are independent, and $A$ is invertible if and only if $\\det(A) \\neq 0$.

## Worked Example

Test whether $(1, 3)$ and $(2, 5)$ are independent in $\\mathbb{R}^2$:

@academic[formula_callout:Testing Independence: The Determinant
$$\\det\\begin{pmatrix} 1 & 2 \\\\ 3 & 5 \\end{pmatrix} = 5 - 6 = -1 \\neq 0$$]@

The vectors are independent.

The determinant test applies only to the square case — exactly $n$ vectors in $\\mathbb{R}^n$. For fewer than $n$ vectors, or for vectors in an abstract vector space, the row-reduction approach or the definition itself must be used.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Properties of Independent Sets`,
    content: `Several structural facts constrain how independence behaves under set operations.

[Every subset of an independent set is independent](https://linearalgebranotes.com/vectors/linear-independence#rule-subsets). If no nontrivial combination of $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ gives $\\mathbf{0}$, then no nontrivial combination of a subset can either — fewer vectors means fewer coefficients, all of which must still be zero.

Adding a vector $\\mathbf{w}$ to an independent set $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ [preserves independence if and only if](https://linearalgebranotes.com/vectors/linear-independence#rule-adding-vector) $\\mathbf{w} \\notin \\text{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$. If $\\mathbf{w}$ is already in the span, it can be written as a combination of the existing vectors, creating a dependence relation. If it is outside the span, no such relation exists.


In an $n$-dimensional space, any independent set has at most $n$ elements. An independent set with exactly $n$ elements is automatically a [basis](!/linear-algebra/vector-spaces/basis) — the spanning condition comes for free once the count reaches the dimension. An independent set with fewer than $n$ elements [can always be extended to a basis](https://calculatematrix.com/vector-calculators/extend-to-basis#algorithm) by adding more vectors.

Removing a vector from a dependent set may or may not restore independence. It depends on which vector is removed and which vectors participate in the dependence relation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Dependence Relations`,
    content: `When a set is dependent, the nontrivial solution $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ is called a dependence relation. It identifies which vectors participate in the redundancy: those with nonzero coefficients.

[A common misconception](https://linearalgebranotes.com/vectors/linear-independence#rule-one-is-combination) is that dependence means every vector in the set is a combination of the others. This is false. Consider $\\{(1, 0), (2, 0), (0, 1)\\}$ in $\\mathbb{R}^2$. The set is dependent because $(2, 0) = 2(1, 0)$, but $(0, 1)$ is not a combination of the other two — every combination of $(1, 0)$ and $(2, 0)$ has second entry $0$.

The dependence relation $2(1, 0) + (-1)(2, 0) + 0(0, 1) = (0, 0)$ gives $(0, 1)$ the coefficient $0$, so it does not participate. Only a participating vector can be "removed" without shrinking the span: here $(1, 0)$ or $(2, 0)$, but never $(0, 1)$, whose removal shrinks the span to the $x$-axis.

When the null space of the column matrix has dimension greater than $1$, there are multiple linearly independent dependence relations, and different vectors can be expressed in terms of different subsets. The pivot/free column structure from row reduction clarifies which vectors are redundant.

@academic[punchline:A dependence relation names the redundant vectors: any vector with a nonzero coefficient can go without shrinking the span.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Wronskian Test for Functions`,
    content: `In function spaces, the column-matrix test does not apply directly because the vectors are functions, not finite tuples. The Wronskian provides an alternative.

Given $n$ functions $f_1, \\dots, f_n$, each differentiable at least $n - 1$ times, the [Wronskian](!/linear-algebra/determinants/applications) is the [determinant](!/linear-algebra/determinants) of the matrix whose rows are successive derivatives:

@academic[formula_callout:Wronskian Test
$$W(f_1, \\ldots, f_n)(x) = \\det\\begin{pmatrix} f_1(x) & \\cdots & f_n(x) \\\\ f_1'(x) & \\cdots & f_n'(x) \\\\ \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)}(x) & \\cdots & f_n^{(n-1)}(x) \\end{pmatrix}$$
/linear-algebra/formulas#wronskian_test]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

`,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Testing the Wronskian at one point
Calling $x$ and $x^2$ dependent because $W(x) = x \\cdot 2x - x^2 \\cdot 1 = x^2$ is $0$ at $x = 0$ reads one point as all of them. At $x = 1$, $W = 1 \\neq 0$, so the functions are independent.
[Read more](!#pitfall-testing-the-wronskian-at-one-point)]@

The converse requires caution. A Wronskian that vanishes identically does not always imply dependence unless the functions are known to be solutions of a single linear ordinary differential equation with continuous coefficients. Without that structural guarantee, counterexamples exist where the Wronskian is zero everywhere yet the functions are independent.

@academic[punchline:A Wronskian that is nonzero at one point proves independence; one that is zero everywhere does not, by itself, prove dependence.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Independence in Abstract Vector Spaces`,
    content: `The definition of independence — the only combination giving $\\mathbf{0}$ is the trivial one — applies in any vector space, not just $\\mathbb{R}^n$.


In the polynomial space $\\mathcal{P}_n$, the set $\\{1, x, x^2, \\dots, x^n\\}$ is independent. The equation $c_0 + c_1 x + c_2 x^2 + \\cdots + c_n x^n = 0$ for all $x$ forces every coefficient to be zero, because a nonzero polynomial of degree at most $n$ can have at most $n$ roots, but this equation must hold for every real number. Since there are $n + 1$ vectors and $\\dim(\\mathcal{P}_n) = n + 1$, this independent set is a [basis](!/linear-algebra/vector-spaces/basis).

In the [matrix](!/linear-algebra/matrix) space $\\mathbb{R}^{2 \\times 2}$, the four matrices

@academic[formula_callout:Independence in Abstract Vector Spaces
$$E_{11} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{12} = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}, \\quad E_{21} = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}, \\quad E_{22} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$$]@

are independent. The equation $c_1 E_{11} + c_2 E_{12} + c_3 E_{21} + c_4 E_{22} = O$ gives $\\begin{pmatrix} c_1 & c_2 \\\\ c_3 & c_4 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$, which forces all four scalars to zero.

In abstract spaces where vectors are not columns of numbers, the row-reduction shortcut is unavailable. Verification returns to the definition: write down the combination equal to $\\mathbf{0}$ and show that all coefficients must vanish.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: Tests and Shortcuts for Independence`,
    content: `Determining independence rarely requires the full computation. Several no-computation shortcuts settle the question immediately for common configurations — a set containing $\\mathbf{0}$, a single nonzero vector, or more than $n$ vectors in $\\mathbb{R}^n$. When inspection alone is not enough, three distinct tests cover the remaining cases: row reduction for general vectors in $\\mathbb{R}^m$, the determinant for the square case, and the Wronskian for functions; abstract spaces fall back on the definition itself. The table below collects the full toolkit, grouped from inspection-only shortcuts down to computational tests, and notes which method applies to which context.`,
    before: ``,
    after: ``,
    link: ``,
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for many wrong answers when testing independence. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip tests independence with too little. No two vectors being parallel does not make three of them independent, a zero row in the echelon form says nothing about the columns, and a Wronskian equal to $0$ at one point does not prove dependence. Comparing the number of pivots with the number of vectors, or working the Wronskian out as an expression in $x$, catches each slip.`,
    link: ``,
  },
}


 const introContent = {
  title: `When No Vector Is Redundant`,
  content: `A set of vectors is linearly independent if none of them can be built from the others. This is the formal way of saying that every vector in the set contributes something genuinely new — remove any one of them and the span shrinks. Independence is one half of what makes a basis: the half that eliminates waste.

For step-by-step results on your own numbers, use the [linear independence](https://calculatematrix.com/vector-calculators/linear-independence) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added the zero
// vector in a set (corollary under "Definition"), checking only pairs
// (pitfall box under "Geometric Interpretation"), a zero row after
// reduction (pitfall box under the independent-set worked example) and
// exponentials (fact box under "Independence in Abstract Vector Spaces").
// Wronskian questions not added: determinants/applications already asks
// whether a zero Wronskian proves dependence.
const faqQuestions = {
  obj1: {
    question: "Why is independence stated as an implication rather than an equation?",
    answer: "Because the equation alone proves nothing. Setting every coefficient to zero always satisfies $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$, whatever the vectors are, so finding that solution is no evidence. Independence is the stronger claim that no other solution exists, and only an implication can say that.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does a dependent set mean every vector in it is redundant?",
    answer: "No. Dependence is a property of the whole collection, and it only requires that some non-trivial relation exists. In the list $(\\mathbf{v}, \\mathbf{v}, \\mathbf{w})$ the repetition creates dependence while $\\mathbf{w}$ may be entirely unrelated to the others. A dependence relation identifies which vectors take part, and the rest are untouched by it.",
    sectionId: "notation"
  },
  obj3: {
    question: "Is the Wronskian a number or a function?",
    answer: "A function of $x$, which is easy to miss because it is written as a determinant. Asking whether the Wronskian is zero therefore has no meaning until you attach a point or an interval. That differs from the determinant test for vectors in $\\mathbb{R}^n$, where the entries are constants and the answer is a single number.",
    sectionId: "notation"
  },
  obj4: {
    question: "Can a set containing the zero vector be linearly independent?",
    answer: "No. The combination $1 \\cdot \\mathbf{0}$, with weight $0$ on every other vector, equals $\\mathbf{0}$ and has a nonzero weight, so it is a nontrivial relation whatever the other vectors are. That is why the zero vector can never belong to a basis. A single nonzero vector, by contrast, is always independent, since $c\\mathbf{v} = \\mathbf{0}$ with $\\mathbf{v} \\neq \\mathbf{0}$ forces $c = 0$.",
    sectionId: "1"
  },
  obj5: {
    question: "If no two vectors are parallel, is the set independent?",
    answer: "Only when there are just two vectors. With three or more, a dependence can involve several vectors at once while no pair is parallel: $(1, 0, 0)$, $(0, 1, 0)$ and $(1, 1, 0)$ are pairwise non-parallel, yet the third is the sum of the first two and all three lie in the plane $z = 0$. Test the whole set by row reduction, or by the determinant when there are $n$ vectors in $\\mathbb{R}^n$.",
    sectionId: "2"
  },
  obj6: {
    question: "Does a zero row after row reduction mean the vectors are dependent?",
    answer: "No. Independence is read from the columns: the vectors are independent exactly when every column holds a pivot. The vectors $(1, 0, 1)$ and $(0, 1, 2)$ reduce to a $3 \\times 2$ echelon form with a zero last row, yet both columns have pivots, so they are independent. The zero row says something else, that the two vectors do not span $\\mathbb{R}^3$. Only for a square matrix do the two signals always come together.",
    sectionId: "3"
  },
  obj7: {
    question: "Are exponential functions with different rates linearly independent?",
    answer: "Yes. For rates $a_1 < \\cdots < a_n$, divide a relation $c_1 e^{a_1 x} + \\cdots + c_n e^{a_n x} = 0$ by $e^{a_n x}$ and let $x \\to \\infty$: every other term tends to $0$, which forces $c_n = 0$, and the remaining coefficients vanish in turn. Since there are infinitely many such functions, the continuous functions on the real line have no finite basis.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Linear Independence",
    "description": "Linear independence in linear algebra: definition, geometric interpretation, row reduction and determinant tests, dependence relations, Wronskian for functions, and abstract vector spaces.",
    "url": "https://www.learnmathclass.com/linear-algebra/vector-spaces/linear-independence",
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
      "name": "Linear Independence"
    },
    "teaches": [
      "Definition of linear independence and dependence",
      "Geometric interpretation in R² and R³",
      "Testing independence via row reduction",
      "Determinant test for square case",
      "Properties of independent sets",
      "Dependence relations and redundant vectors",
      "Wronskian test for function spaces",
      "Independence in abstract vector spaces",
      "Test selection and inspection shortcuts for independence"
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
        "name": "Linear Independence",
        "item": "https://www.learnmathclass.com/linear-algebra/vector-spaces/linear-independence"
      }
    ]
  },
}

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//           seoData: {
//         title: "Title | Learn Math Class",
//         description: "Metadescription",
//         keywords: keyWords.join(", "),
//         url: "/linear-algebra/vector-spaces/linear-independence",
//          name: "name"
//       },
        
//        }
//     }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    bothTable: ciBothTable,
  };

  const demoUnits = {
    geometry: demoUnitFrame({
      svg: [spanIndependenceDiagrams.independent, spanIndependenceDiagrams.nearDependent],
      caption: 'Independent, then very nearly dependent',
      text: 'The lower pair still spans the plane, but only barely: the arrows have swung close together and the region they reach is stretched thin. Independence is not a yes-or-no fact about a picture, it is a fact about whether any direction is genuinely new, and the near case shows how little room can be left. Push the arrows together until the span collapses on the',
      href: '/linear-algebra/visual-tools/span-independence-2d',
      linkText: 'span and independence explorer',
    }),
    homogeneous: demoUnitFrame({
      svg: spanMembershipDiagrams.dependent,
      caption: 'A dependence relation found among the columns',
      text: 'The elimination has produced a free column, and with it a set of weights, not all zero, that combine the vectors to give zero. That is precisely the definition failing: independence asks that the only such combination be the trivial one. Feed in your own vectors and see whether a relation appears on the',
      href: '/linear-algebra/visual-tools/span-membership',
      linkText: 'span membership tester',
    }),
  };
  // TheoremCard data (wronskian-test-converse); every fact is from the section text
  const wronskianConverse = {
    header: { kicker: 'Linear independence', title: 'The Wronskian Test', lede: 'Nonzero at one point proves independence; zero everywhere proves nothing by itself.' },
    theorem: {
      says: 'If $W(f_1, \\dots, f_n)(x_0) \\neq 0$ at any single point $x_0$, the functions are linearly independent.',
      not: 'If the Wronskian is $0$ at a point, or even everywhere, the functions are dependent.',
      counter: {
        label: 'Testing the Wronskian at one point',
        wrong: '$x$ and $x^2$ are dependent, because $W = x \\cdot 2x - x^2 \\cdot 1 = x^2$ is $0$ at $x = 0$.',
        right: 'At $x = 1$, $W = 1 \\neq 0$, so the functions are independent. One point with $W \\neq 0$ is enough; one zero is not.',
      },
      scope: '**Converse with a condition:** a Wronskian that vanishes identically implies dependence only when the functions solve one linear ODE with continuous coefficients.',
    },
  };



  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'checking-only-pairs', name: `Checking only pairs`, errorAt: 1,
        what: `To test three or more vectors, each pair is checked for being parallel. When no vector is a multiple of another, the whole set is declared independent.`,
        wrong: [`Take $\\mathbf{v}_1 = (1, 0, 0)$, $\\mathbf{v}_2 = (0, 1, 0)$, $\\mathbf{v}_3 = (1, 1, 0)$.`, `No two of them are parallel, so the set is called independent.`],
        right: [`Take $\\mathbf{v}_1 = (1, 0, 0)$, $\\mathbf{v}_2 = (0, 1, 0)$, $\\mathbf{v}_3 = (1, 1, 0)$.`, `The third vector is the sum of the first two, $\\mathbf{v}_3 = \\mathbf{v}_1 + \\mathbf{v}_2$, which gives the nontrivial relation
$$1 \\cdot \\mathbf{v}_1 + 1 \\cdot \\mathbf{v}_2 + (-1)\\mathbf{v}_3 = \\mathbf{0}$$`, `Row reduction agrees: the matrix with these columns is already in echelon form,
$$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$$`, `With only two pivots for three columns. All three vectors lie in the plane $z = 0$, so the set is dependent.`],
        why: `For two vectors, being parallel is exactly the same as being dependent, and that test is carried over to larger sets. With three or more vectors, a dependence can involve several vectors at once while no single pair is parallel.`,
        check: `Test the whole set, never pairs. For $n$ vectors in $\\mathbb{R}^n$ the determinant does it in one step: here $\\det\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix} = 0$.` },
      { id: 'reading-a-zero-row-as-dependence', name: `Reading a zero row as dependence`, errorAt: 0,
        what: `After row reduction, a row of zeros in the echelon form is taken as a sign that the vectors are dependent. A zero row is about the rows of the matrix, while independence is decided by its columns.`,
        wrong: [`Take $\\mathbf{v}_1 = (1, 0, 1)$ and $\\mathbf{v}_2 = (0, 1, 2)$ as the columns of a $3 \\times 2$ matrix and reduce:
$$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 2 \\end{pmatrix}$$
$$\\xrightarrow{R_3 - R_1} \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 2 \\end{pmatrix}$$
$$\\xrightarrow{R_3 - 2R_2} \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$$`, `The last row is zero, so the set is called dependent.`],
        right: [`Both columns contain a pivot, so there are no free variables and $A\\mathbf{c} = \\mathbf{0}$ has only the solution $c_1 = c_2 = 0$. The set is independent. The zero row says something else: the two vectors do not span $\\mathbb{R}^3$.`],
        why: `In the square case a zero row and a column without a pivot always come together, so the two are taken as the same signal. For a matrix that is taller than it is wide they part ways: rows decide spanning, columns decide independence.`,
        check: `Compare the number of pivots with the number of vectors, not with the number of rows. Or go back to the definition: $c_1(1, 0, 1) + c_2(0, 1, 2) = (c_1, c_2, c_1 + 2c_2)$, and setting this to $\\mathbf{0}$ forces $c_1 = c_2 = 0$ from the first two entries.` },
      { id: 'testing-the-wronskian-at-one-point', name: `Testing the Wronskian at one point`, errorAt: 1,
        what: `The Wronskian is evaluated at one convenient point, often $x = 0$, and a zero value there is taken as proof that the functions are dependent.`,
        wrong: [`For $f_1 = x$ and $f_2 = x^2$,`, `$$W(x) = \\det\\begin{pmatrix} x & x^2 \\\\ 1 & 2x \\end{pmatrix}$$
$$= x \\cdot 2x - x^2 \\cdot 1$$
$$= x^2$$`, `So $W(0) = 0$, and the functions are called dependent.`],
        right: [`For $f_1 = x$ and $f_2 = x^2$,`, `The test needs a nonzero value at a single point, and $W(1) = 1 \\neq 0$. So $x$ and $x^2$ are independent. The definition confirms it: if $c_1 x + c_2 x^2 = 0$ for every $x$, then $x = 1$ gives $c_1 + c_2 = 0$ and $x = -1$ gives $-c_1 + c_2 = 0$, so $c_1 = c_2 = 0$.`],
        why: `The test is stated in one direction only, and a zero at the chosen point seems to settle the question the other way. But $W$ is a function of $x$, and its value at one point says nothing about the others.`,
        check: `Work out $W$ as an expression in $x$ before substituting anything. If it is not zero for every $x$, any point where it is nonzero proves independence.` },
    ],
  };

  // RowOperationTrace 2026-11-14: The independence test, row operation by row operation (obj3).
  const independenceTrace = {
    goal: 'Put $\\mathbf{v}_1 = (1, 2, -1)$, $\\mathbf{v}_2 = (0, 1, 3)$, $\\mathbf{v}_3 = (2, 0, 1)$ in the columns of $A$ and row reduce.',
    reading: 'Three pivots in three columns, so there are no free variables and the set is independent.',
    steps: [
      { id: 's0', label: 'Start', matrix: [[1, 0, 2], [2, 1, 0], [-1, 3, 1]], pivots: [[0, 0]],
        why: 'The three vectors as the columns of $A$.', note: 'Vectors as columns' },
      { id: 's1', label: 'Column 1', matrix: [[1, 0, 2], [0, 1, -4], [0, 3, 3]], pivots: [[0, 0], [1, 1]],
        changed: [[1, 0], [1, 2], [2, 0], [2, 2]],
        operation: ['R2 − 2·R1', 'R3 + R1'], why: 'Clears the two entries below the first pivot.', note: 'Column 1 cleared' },
      { id: 's2', label: 'Column 2', matrix: [[1, 0, 2], [0, 1, -4], [0, 0, 15]], pivots: [[0, 0], [1, 1], [2, 2]],
        changed: [[2, 1], [2, 2]],
        operation: 'R3 − 3·R2', why: 'Clears the entry below the second pivot. Every column now holds a pivot.', note: 'Echelon form', final: true },
    ],
  };

  // TestSelector 2026-11-14: Which independence test to use (obj4).
  const independenceTestSelector = {
    question: 'Which test shows that a set of vectors is independent?',
    intro: 'Count the vectors first. If that settles nothing, follow the branch that matches the set.',
    shortcutsLabel: 'Check first',
    shortcuts: [
      { when: 'More vectors than the dimension of the space, such as four vectors in $\\mathbb{R}^3$', then: 'Dependent. Stop.' },
    ],
    branches: [
      { condition: 'Exactly $n$ vectors in $\\mathbb{R}^n$',
        test: {
          name: 'Determinant',
          doThis: 'Put the vectors in the columns of a square matrix and compute its determinant.',
          why: 'The columns of a square matrix are independent exactly when it is invertible, and it is invertible exactly when $\\det(A) \\neq 0$.',
          needs: 'A square matrix',
          verdict: 'Independent exactly when the determinant is not $0$.',
          limit: 'Applies only to the square case.',
        } },
      { condition: 'Any other number of vectors in $\\mathbb{R}^m$',
        test: {
          name: 'Row reduction',
          doThis: 'Put the vectors in the columns of a matrix $A$ and row reduce it.',
          why: 'The independence equation is the homogeneous system $A\\mathbf{c} = \\mathbf{0}$.',
          needs: 'Vectors given by their entries',
          verdict: 'Independent exactly when every column holds a pivot.',
          limit: 'Only the columns are read. A zero row at the bottom does not mean dependence.',
        } },
      { condition: 'Vectors in an abstract vector space',
        test: {
          name: 'The definition',
          doThis: 'Set a combination of the vectors equal to the zero vector and solve for the coefficients.',
          verdict: 'Independent exactly when every coefficient has to be $0$.',
          limit: 'No matrix shortcut: the equation has to be solved in that space.',
        } },
    ],
  };

return {
  props:{
    pageTheorems,
    independenceTestSelector,
    independenceTrace,
    pitfallData,
      wronskianConverse,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    independenceProperties,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Linear Independence: Definition & Tests | Learn Math Class",
      description: "Linear independence in linear algebra: definition, geometric interpretation, row reduction and determinant tests, dependence relations, Wronskian for functions, and abstract vector spaces.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vector-spaces/linear-independence",
      name: "Linear Independence"
    },
  }
}
   }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {

const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function LinearIndependencePage({ pageTheorems, independenceTestSelector, independenceTrace, pitfallData,wronskianConverse, seoData, sectionsContent, introContent, independenceProperties, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One way to judge a set of vectors: is any of them redundant — already buildable from the others?`,
        content: [
          `In $\\{(1, 0), (0, 1), (1, 1)\\}$ the third vector adds nothing new: it is the sum of the first two. A set with no such spare vector is the kind worth naming.`,
        ],
      },
      {
        id: 'second',
        lead: `Another way: ask whether some mix of the vectors, not all with weight zero, cancels out to the zero vector.`,
        content: [
          `Weights of zero always give the zero vector; that tells nothing. The question is whether any other choice of weights also lands on $\\mathbf{0}$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `On both sets the two questions get the same answer.`,
        content: [
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: a cancelling combination can be solved for one of its vectors, and a redundant vector gives a cancelling combination.`,
        content: [
          `Dependence means at least one vector in the set can be expressed as a linear combination of the others. If $c_j \\neq 0$ in a nontrivial relation, then dividing by $c_j$ isolates $\\mathbf{v}_j$:`,
          `@academic[formula_callout:Definition
$$\\mathbf{v}_j = -\\frac{c_1}{c_j}\\mathbf{v}_1 - \\cdots - \\frac{c_{j-1}}{c_j}\\mathbf{v}_{j-1} - \\frac{c_{j+1}}{c_j}\\mathbf{v}_{j+1} - \\cdots - \\frac{c_k}{c_j}\\mathbf{v}_k$$]@`,
          `In the other direction, $\\mathbf{v}_j = a_1\\mathbf{v}_1 + \\cdots$ rearranges to $a_1\\mathbf{v}_1 + \\cdots - \\mathbf{v}_j = \\mathbf{0}$, a combination whose weight on $\\mathbf{v}_j$ is $-1$, not zero.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A set of vectors is [linearly independent](!/linear-algebra/definitions#linear_independence) when the only linear combination equal to the zero vector is the one with every weight zero; otherwise it is linearly dependent.`,
        formula: [
          `A set of vectors $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ in a vector space $V$ is linearly independent when the only linear combination producing the zero vector is the trivial one:`,
          `@academic[formula_callout:Linear Independence Equation
$$\\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_k\\} \\text{ is independent} \\iff \\bigl(c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0} \\Rightarrow c_1 = \\cdots = c_k = 0\\bigr)$$
/linear-algebra/formulas#linear_independence_equation]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
          `If a nontrivial solution exists — any assignment of scalars, not all zero, that produces $\\mathbf{0}$ — the set is linearly dependent.`,
        ],
        footer: `So $\\{(1, 2), (3, 1)\\}$ is independent and $\\{(1, 0), (0, 1), (1, 1)\\}$ is dependent.`,
      },
      {
        id: 'kind',
        lead: `Independence is a property of the set as a whole, not of any single vector in it.`,
        content: [
          `@academic[fact,id:single-nonzero-vector-independent:A single nonzero vector is independent
Independence is a property of sets, and the smallest sets already show it. For one vector $\\mathbf{v} \\neq \\mathbf{0}$, the equation $c\\mathbf{v} = \\mathbf{0}$ forces $c = 0$, so $\\{\\mathbf{v}\\}$ is independent.
---
builton: Linear independence | /linear-algebra/definitions#linear_independence
summary: $\\{\\mathbf{v}\\}$ is independent exactly when $\\mathbf{v} \\neq \\mathbf{0}$.
===
The zero vector, by contrast, is always dependent: $1 \\cdot \\mathbf{0} = \\mathbf{0}$ is a nontrivial relation. Any set containing the zero vector is therefore dependent.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to use: redundancy for intuition, the zero-combination test for computing.`,
        content: `Spotting a redundant vector by eye works for small sets; for larger ones the zero-combination test turns into a system of equations that can be solved mechanically, as the section on [testing with the homogeneous system](!/linear-algebra/vector-spaces/linear-independence#3) shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the geometric picture, testing by the homogeneous system and by the determinant, properties of independent sets, dependence relations and the Wronskian test.`,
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
            current={'/linear-algebra/vector-spaces/linear-independence'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-more-than-n-dependent'} id="more-than-n-dependent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
                  <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `The algebraic tests in the next two sections are simply ways of detecting this same collapse without having to draw it.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-independence-by-homogeneous-system'} id="independence-by-homogeneous-system" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj3-row-trace'}
            id="independence-row-trace"
            title="The independence test, row operation by row operation"
            source="/linear-algebra/vector-spaces/linear-independence"
            before={"The reduction of the independent set, with each row operation beside the matrix it produces. Pivots are filled in, and the entries changed at each step are underlined."}
          >
            <div style={{ overflowX: 'auto' }}>
              <RowOperationTrace data={independenceTrace} theme="navy" variant="ledger" />
            </div>
          </DiagramFrame>,
                  <div key={'unit-homogeneous'} dangerouslySetInnerHTML={{ __html: demoUnits.homogeneous }} />,
          `A non-trivial solution is therefore not just evidence of dependence — it is the dependence relation itself, written out.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to test vectors for linear independence](!/linear-algebra/vector-spaces/methods/linear-independence-test) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-test-selector'}
            id="independence-test-selector"
            title="Which independence test to use"
            source="/linear-algebra/vector-spaces/linear-independence"
            before={"The tests of this page in one place: a check by counting first, then the test that fits the set."}
          >
            <div style={{ overflowX: 'auto' }}>
              <TestSelector data={independenceTestSelector} theme="navy" variant="tree" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-dependence-and-subsets'} id="dependence-and-subsets" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-independent-at-most-n'} id="independent-at-most-n" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-exchange-lemma'} id="exchange-lemma" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-dependence-by-coordinates'} id="dependence-by-coordinates" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj5-diagram'}
            id="independence-properties"
            title="What operations do to an independent set"
            source="/linear-algebra/vector-spaces/linear-independence"
          >
            <PropertyLawCard data={independenceProperties} theme="navy" />
          </DiagramFrame>,
          `@academic[punchline:Independence survives dropping vectors and adding genuinely new directions, but no independent set can outgrow the dimension.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-dependent-iff-combination'} id="dependent-iff-combination" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-dependent-iff-combination-general'} id="dependent-iff-combination-general" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-wronskian-test'} id="wronskian-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <DiagramFrame
            key={'obj7-theorem'}
            id="wronskian-test-converse"
            title="The Wronskian test: what it does not say"
            source="/linear-algebra/vector-spaces/linear-independence"
            before={`The test runs one way. The card separates the statement from the reading that fails.`}
            after={`A zero Wronskian proves dependence only for solutions of one linear differential equation with continuous coefficients.`}
          >
            <TheoremCard data={wronskianConverse} variant="converse" theme={theoremTheme} />
          </DiagramFrame>,

        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-linear-independence-independence-abstract-vector-matrix'}
            id="linear-independence-independence-abstract-vector-matrix"
            title="Independence in Abstract Vector Spaces"
            source="/linear-algebra/vector-spaces/linear-independence"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-linear-independence-summary-tests-shortcuts-matrix'}
            id="linear-independence-summary-tests-shortcuts-matrix"
            title="Summary: Tests and Shortcuts for Independence"
            source="/linear-algebra/vector-spaces/linear-independence"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
            id="linear-independence-pitfalls"
            title="Common pitfalls with linear independence"
            source="/linear-algebra/vector-spaces/linear-independence"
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
        title:`Linear Independence FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Independence</h1>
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